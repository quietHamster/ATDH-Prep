// Stress test: many random tapered solids with holes, projected in all four
// views. Checks for exceptions, empty outputs and slow cases.
// Usage: node stress-test.mjs [count] [seed]
import path from "node:path";
import { fileURLToPath } from "node:url";
import { performance } from "node:perf_hooks";
import opencascade from "replicad-opencascadejs";
import * as R from "replicad";

const here = path.dirname(fileURLToPath(import.meta.url));
const OC = await opencascade({
  locateFile: () => path.join(here, "node_modules/replicad-opencascadejs/dist/replicad_single.wasm"),
});
R.setOC(OC);

const N = +(process.argv[2] ?? 40);
let seed = +(process.argv[3] ?? 12345);
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const between = (a, b) => a + (b - a) * rnd();

const TILT = Math.tan((0.05 * Math.PI) / 180);
const views = {
  top: { dir: [TILT, TILT, 1], x: [1, 0, 0] },
  front: { dir: [TILT, -1, TILT], x: [1, 0, 0] },
  end: { dir: [1, TILT, TILT], x: [0, 1, 0] },
};

const project = (shape, cam) => {
  const algo = new OC.HLRBRep_Algo();
  algo.Add(shape.wrapped, 0);
  const pr = new OC.HLRAlgo_Projector(cam.wrapped);
  algo.Projector(pr); algo.Update(); algo.Hide();
  const h = new OC.HLRBRep_HLRToShape(algo);
  const n = (c) => (c.IsNull() ? 0 : R.castAndDelete(c).edges.length);
  const v = n(h.VCompound()) + n(h.OutLineVCompound());
  const hd = n(h.HCompound()) + n(h.OutLineHCompound());
  h.delete(); pr.delete(); algo.delete();
  return { v, hd };
};

const results = [];
for (let i = 0; i < N; i++) {
  const kind = i % 2 ? "round" : "rect";
  const H = between(25, 50);
  let body;
  if (kind === "rect") {
    const w = between(40, 70), d = between(25, 45);
    body = R.drawRectangle(w, d).sketchOnPlane("XY", 0)
      .loftWith(R.drawRectangle(w * between(0.3, 0.8), d * between(0.3, 0.8)).sketchOnPlane("XY", H), { ruled: true });
  } else {
    const r = between(15, 30);
    body = R.draw([0, 0]).lineTo([r, 0]).lineTo([r * between(0.3, 0.8), H]).lineTo([0, H]).close()
      .sketchOnPlane("XZ").revolve();
  }
  // 1 to 3 holes, vertical or horizontal (X or Y), random offsets
  const holes = 1 + Math.floor(rnd() * 3);
  for (let k = 0; k < holes; k++) {
    const axis = ["z", "x", "y"][Math.floor(rnd() * 3)];
    const r = between(3, 7);
    const z = between(H * 0.25, H * 0.6);
    const off = between(-5, 5);
    const c =
      axis === "z" ? R.makeCylinder(r, H + 20, [off, between(-4, 4), -10], [0, 0, 1])
      : axis === "x" ? R.makeCylinder(r, 120, [-60, off, z], [1, 0, 0])
      : R.makeCylinder(r, 120, [off, -60, z], [0, 1, 0]);
    body = body.cut(c);
  }
  // random viewing angle, like Apertures items
  const oblique = { dir: [between(-1, 1), between(-1.5, -0.5), between(0.4, 1.2)], x: null };
  const row = { i, kind, holes, ok: true, ms: {} };
  for (const [vn, v] of Object.entries({ ...views, oblique })) {
    const s = performance.now();
    try {
      const cam = new R.ProjectionCamera([0, 0, 0], v.dir, v.x ?? undefined);
      const { v: nv } = project(body, cam);
      if (nv < 3) { row.ok = false; row.err = `${vn}: only ${nv} visible edges`; }
    } catch (e) {
      row.ok = false; row.err = `${vn}: ${e.message ?? e}`;
    }
    row.ms[vn] = +(performance.now() - s).toFixed(1);
  }
  results.push(row);
}

const all = results.flatMap((r) => Object.values(r.ms)).sort((a, b) => a - b);
const fails = results.filter((r) => !r.ok);
console.log(JSON.stringify({
  solids: N, projections: all.length, failures: fails.length, failDetails: fails,
  ms: { median: all[Math.floor(all.length / 2)], p95: all[Math.floor(all.length * 0.95)], max: all[all.length - 1] },
}, null, 2));
