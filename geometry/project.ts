// Exact hidden-line projection (OpenCascade HLRBRep_Algo) -> plain 2D polylines.
import * as R from 'replicad';
import type { Drawing, ProjectOptions, V2, ViewSpec } from './types';
import { frameFor, type Frame } from './views';
import { shadeFaces } from './shade';

type Solid = R.Shape3D;
type Edge = R.Edge;

/** Curves are sampled with this chord length relative to the part size. */
const CURVE_STEP = 0.004;

function hlr(shape: Solid, f: Frame, smooth: boolean) {
  const oc = R.getOC() as any;
  // Mark smooth (tangent) joins, e.g. where a fused box face meets a round end, so HLR
  // files them under Rg1Line (off by default) instead of drawing a false seam line.
  oc.BRepLib.EncodeRegularity(shape.wrapped, 1e-3);
  const algo = new oc.HLRBRep_Algo();
  algo.Add(shape.wrapped, 0);
  const cam = new R.ProjectionCamera([0, 0, 0], f.dir, f.x);
  const projector = new oc.HLRAlgo_Projector(cam.wrapped);
  algo.Projector(projector);
  algo.Update();
  algo.Hide();
  const h = new oc.HLRBRep_HLRToShape(algo);
  const grab = (c: any): Edge[] => (c.IsNull() ? [] : (R.castAndDelete(c) as any).edges);
  // Keep sharp edges (V/H) and silhouettes of curved faces (OutLine).
  // Rg1Line = tangent (G1) edges, e.g. fillet boundaries: off unless asked.
  const visible = [...grab(h.VCompound()), ...grab(h.OutLineVCompound()), ...(smooth ? grab(h.Rg1LineVCompound()) : [])];
  const hidden = [...grab(h.HCompound()), ...grab(h.OutLineHCompound()), ...(smooth ? grab(h.Rg1LineHCompound()) : [])];
  for (const e of [...visible, ...hidden]) oc.BRepLib.BuildCurves3d(e.wrapped);
  h.delete();
  projector.delete();
  algo.delete();
  cam.delete();
  return { visible, hidden };
}

function edgeToPolyline(e: Edge, step: number): V2[] {
  const P = (v: { x: number; y: number }): V2 => [round(v.x), round(v.y)];
  if (e.geomType === 'LINE') return [P(e.startPoint), P(e.endPoint)];
  const n = Math.max(8, Math.ceil(e.length / step));
  const pts: V2[] = [];
  for (let i = 0; i <= n; i++) pts.push(P(e.pointAt(i / n)));
  return pts;
}

const round = (v: number) => Math.round(v * 1e4) / 1e4;

function boundsOf(lines: V2[][]) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const l of lines) for (const [x, y] of l) {
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
  return { minX, minY, maxX, maxY };
}

/** Project a built solid. Output is in model units, image y up. */
export function projectSolid(shape: Solid, view: ViewSpec, opts: ProjectOptions = {}): Drawing {
  const f = frameFor(view, opts.exact);
  const { visible, hidden } = hlr(shape, f, !!opts.smooth);
  const bb = shape.boundingBox;
  const step = Math.max(CURVE_STEP * Math.hypot(bb.width, bb.height, bb.depth), 0.05);
  const vis = visible.map((e) => edgeToPolyline(e, step));
  const hid = opts.hidden === false ? [] : hidden.map((e) => edgeToPolyline(e, step));
  for (const e of [...visible, ...hidden]) e.delete();
  const fills = opts.shade ? shadeFaces(shape, f, opts.shade) : [];
  return { visible: vis, hidden: hid, fills, bounds: boundsOf([...vis, ...hid]) };
}
