// Dolphin Preparation, Phase 1 engine test.
// Builds curved test solids with replicad (OpenCascade WASM) and projects them
// to Top / Front / End / oblique line drawings with exact hidden-line removal.
// Visible edges are solid, hidden edges are dotted. Output: SVG files in ./out.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { performance } from "node:perf_hooks";
import opencascade from "replicad-opencascadejs";
import {
  setOC, drawRectangle, drawCircle, makeCylinder,
  ProjectionCamera,
} from "replicad";
import * as R from "replicad";

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(here, "out");
fs.mkdirSync(outDir, { recursive: true });
const timings = {};
const t = async (label, fn) => {
  const s = performance.now();
  const r = await fn();
  timings[label] = +(performance.now() - s).toFixed(1);
  return r;
};

// ---------- 1. Load OpenCascade WASM ----------
await t("wasm_init_ms", async () => {
  const wasmPath = path.join(here, "node_modules/replicad-opencascadejs/dist/replicad_single.wasm");
  const OC = await opencascade({ locateFile: () => wasmPath });
  setOC(OC);
});

// ---------- 2. Test solids ----------
// Part A: tapered block (frustum of a rectangular pyramid) with a vertical
// cylindrical through hole. Classic case: circle in Top, dotted hole walls in
// Front and End.
const partA = () => {
  const base = drawRectangle(60, 40).sketchOnPlane("XY", 0);
  const top = drawRectangle(30, 20).sketchOnPlane("XY", 40);
  const body = base.loftWith(top, { ruled: true });
  const hole = makeCylinder(7, 60, [0, 0, -10], [0, 0, 1]);
  return body.cut(hole);
};

// Part B: rounded-corner base plate, a tapered round boss (cone frustum) on
// top, a vertical through hole down the axis, and a horizontal cross hole
// through the cone. Tests cone silhouettes, cylinder-cone intersection curves
// (non-planar, shown as ellipse-like curves), fillets and hidden arcs.
const partB = () => {
  const plate = drawRectangle(70, 44, 6).sketchOnPlane("XY", 0).extrude(14);
  // Revolve a trapezoid profile: one conical face with a true seam edge.
  // (A ruled loft of two circles splits the cone into two faces; where the
  // cross hole hit that split line HLR drew a false edge and ran for 8 s.)
  const boss = R.draw([0, 14]).lineTo([18, 14]).lineTo([10, 46]).lineTo([0, 46]).close()
    .sketchOnPlane("XZ").revolve();
  let s = plate.fuse(boss);
  s = s.cut(makeCylinder(5, 80, [0, 0, -10], [0, 0, 1]));
  s = s.cut(makeCylinder(4, 80, [-40, 0, 32], [1, 0, 0]));
  return s;
};

// Part C: angled wedge (sloped face) with a horizontal through hole running
// front to back. Tests a hole whose axis is parallel to the view
// direction in Front (true circle) and edge-on in Top and End (hidden lines).
const partC = () => {
  const profile = R.draw([-30, 0]).lineTo([30, 0]).lineTo([30, 18])
    .lineTo([8, 40]).lineTo([-30, 40]).close();
  let s = profile.sketchOnPlane("XZ").extrude(-30);
  s = s.translate([0, -15, 0]);
  s = s.cut(makeCylinder(8, 80, [-8, -40, 20], [0, 1, 0]));
  return s;
};

// ---------- 3. Cameras ----------
// dir points from the object toward the viewer. Third-angle layout.
// Orthographic views are tilted by TILT (0.05 degrees). Visually identical,
// but it avoids an OpenCascade HLR slow path when a cylinder axis is exactly
// parallel to the line of sight (part B End view: 7.1 s exact vs 32 ms tilted).
const EXACT = process.argv.includes("--exact");
const TILT = EXACT ? 0 : Math.tan((0.05 * Math.PI) / 180);
const views = {
  top:     { dir: [TILT, TILT, 1],  x: [1, 0, 0] },
  front:   { dir: [TILT, -1, TILT], x: [1, 0, 0] },
  end:     { dir: [1, TILT, TILT],  x: [0, 1, 0] },
  oblique: { dir: [1.0, -1.4, 0.9], x: null },
};

// ---------- 4. Hidden-line removal with line-type control ----------
// Same OpenCascade algorithm replicad uses (HLRBRep_Algo, exact B-rep HLR),
// but we pick which line classes to keep:
//   sharp  = real edges, outline = silhouettes of curved faces,
//   smooth = tangent (G1) edges such as fillet boundaries.
const projectHLR = (shape, camera, { smooth = false } = {}) => {
  const oc = R.getOC();
  const algo = new oc.HLRBRep_Algo();
  algo.Add(shape.wrapped, 0);
  const projector = new oc.HLRAlgo_Projector(camera.wrapped);
  algo.Projector(projector);
  algo.Update();
  algo.Hide();
  const h = new oc.HLRBRep_HLRToShape(algo);
  const grab = (c) => {
    if (c.IsNull()) return [];
    const comp = R.castAndDelete(c);
    const edges = comp.edges;
    return edges;
  };
  const visible = [...grab(h.VCompound()), ...grab(h.OutLineVCompound()), ...(smooth ? grab(h.Rg1LineVCompound()) : [])];
  const hidden = [...grab(h.HCompound()), ...grab(h.OutLineHCompound()), ...(smooth ? grab(h.Rg1LineHCompound()) : [])];
  for (const e of [...visible, ...hidden]) oc.BRepLib.BuildCurves3d(e.wrapped);
  h.delete(); projector.delete(); algo.delete();
  return { visible, hidden };
};

// Edge -> SVG path data. Lines stay exact; arcs, ellipses and B-splines are
// sampled finely (about 0.4 mm chord) which is invisible at screen sizes.
const edgeToPath = (e) => {
  const P = (v) => `${v.x.toFixed(3)} ${(-v.y).toFixed(3)}`;
  if (e.geomType === "LINE") return `M ${P(e.startPoint)} L ${P(e.endPoint)}`;
  const n = Math.max(8, Math.ceil(e.length / 0.4));
  const pts = [];
  for (let i = 0; i <= n; i++) pts.push(P(e.pointAt(i / n)));
  return `M ${pts[0]} L ${pts.slice(1).join(" ")}`;
};

const bboxOfEdges = (edges) => {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const e of edges) {
    const n = e.geomType === "LINE" ? 1 : 16;
    for (let i = 0; i <= n; i++) {
      const p = e.pointAt(i / n);
      minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
    }
  }
  return { minX, minY, maxX, maxY };
};

const toSVG = (visibleEdges, hiddenEdges, title) => {
  const { minX, minY, maxX, maxY } = bboxOfEdges([...visibleEdges, ...hiddenEdges]);
  const m = 6;
  const w = maxX - minX + 2 * m, h = maxY - minY + 2 * m;
  const vb = `${(minX - m).toFixed(3)} ${(-maxY - m).toFixed(3)} ${w.toFixed(3)} ${h.toFixed(3)}`;
  const vp = visibleEdges.map(edgeToPath);
  const hiddenPaths = hiddenEdges.map(edgeToPath);
  const px = 360; // rendered width in px
  const sw = (w / px) * 2.0; // ~2px line weight
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${px}" height="${((h / w) * px).toFixed(0)}">
  <title>${title}</title>
  <rect x="${minX - m}" y="${-maxY - m}" width="${w}" height="${h}" fill="white"/>
  <g fill="none" stroke="black" stroke-linecap="round" stroke-linejoin="round">
    <g id="hidden" stroke-width="${(sw * 0.8).toFixed(4)}" stroke-dasharray="${(sw * 1.6).toFixed(4)} ${(sw * 2.2).toFixed(4)}">
${hiddenPaths.map((d) => `      <path d="${d}"/>`).join("\n")}
    </g>
    <g id="visible" stroke-width="${sw.toFixed(4)}">
${vp.map((d) => `      <path d="${d}"/>`).join("\n")}
    </g>
  </g>
</svg>
`;
};

const SMOOTH = process.argv.includes("--smooth");
const report = { smoothEdges: SMOOTH, exactViews: EXACT, timings, parts: {} };
const parts = { A_tapered_block_vertical_hole: partA, B_plate_cone_boss_cross_hole: partB, C_angled_wedge_through_hole: partC };

for (const [name, build] of Object.entries(parts)) {
  const shape = await t(`${name}_build_ms`, () => build());
  report.parts[name] = { views: {} };
  for (const [vname, v] of Object.entries(views)) {
    const cam = new ProjectionCamera([0, 0, 0], v.dir, v.x ?? undefined);
    const { visible, hidden } = await t(`${name}_${vname}_hlr_ms`, () => projectHLR(shape, cam, { smooth: SMOOTH }));
    const edgeCounts = { visible: visible.length, hidden: hidden.length };
    const svg = await t(`${name}_${vname}_svg_ms`, () => toSVG(visible, hidden, `${name} ${vname}`));
    const file = path.join(outDir, `${name}__${vname}.svg`);
    fs.writeFileSync(file, svg);
    report.parts[name].views[vname] = { ...edgeCounts, svgBytes: svg.length };
  }
}

fs.writeFileSync(path.join(outDir, "report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
