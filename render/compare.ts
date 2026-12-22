// Drawing comparison for answer checkers.
//  - lineDiff: how much ink differs between two drawings as the student sees them
//    (both centred in their panel, same scale), per line style.
//  - featureCoords / coordGap: positions of corners and curve extremes along each image
//    axis. Two views that share an axis with a shown view must have the same feature
//    positions along it (orthographic alignment), so a choice whose positions differ from
//    the true view's cannot be the missing view.
import type { Drawing, V2 } from '../geometry/types';
import { chain, cleanLines, polyLength, SegIndex, uncovered, type P } from './lines';

const center = (d: Drawing): V2 => [(d.bounds.minX + d.bounds.maxX) / 2, (d.bounds.minY + d.bounds.maxY) / 2];

function toPx(d: Drawing, scale: number) {
  const [cx, cy] = center(d);
  const f = (l: V2[]) => l.map(([x, y]) => [(x - cx) * scale, (cy - y) * scale] as P);
  return cleanLines(d.visible.map(f), d.hidden.map(f));
}

function notCovered(a: P[][], b: P[][], eps: number): number {
  const idx = new SegIndex(6);
  for (const l of b) idx.add(l);
  let s = 0;
  for (const l of a) for (const part of uncovered(l, idx, eps, 0.5, 0.2)) s += polyLength(part);
  return s;
}

/** Px of line (visible + hidden, each style separately) present in one drawing and not the other. */
export function lineDiff(a: Drawing, b: Drawing, scale: number, eps = 1.6): number {
  const A = toPx(a, scale), B = toPx(b, scale);
  return notCovered(A.visible, B.visible, eps) + notCovered(B.visible, A.visible, eps)
    + notCovered(A.hidden, B.hidden, eps) + notCovered(B.hidden, A.hidden, eps);
}

/** Corner points, open ends and curve extremes of all edges (visible and hidden), model units. */
export function featureCoords(d: Drawing): { u: number[]; v: number[] } {
  const lines = chain([...d.visible, ...d.hidden].map((l) => l.map((p) => [p[0], p[1]] as P)));
  const us: number[] = [], vs: number[] = [];
  // Positions are taken from the drawing's own lower-left corner: a choice sits alone in
  // its panel, so the student lines it up with the shown views by its outline.
  const { minX, minY } = d.bounds;
  const addPt = (p: P, axis: 'u' | 'v' | 'both') => {
    if (axis !== 'v') us.push(p[0] - minX);
    if (axis !== 'u') vs.push(p[1] - minY);
  };
  for (const l of lines) {
    if (l.length < 2) continue;
    const closed = l.length > 3 && Math.hypot(l[0][0] - l[l.length - 1][0], l[0][1] - l[l.length - 1][1]) < 1e-6;
    const pts = closed ? l.slice(0, -1) : l;
    const n = pts.length;
    if (!closed) { addPt(pts[0], 'both'); addPt(pts[n - 1], 'both'); }
    for (let i = closed ? 0 : 1; i < (closed ? n : n - 1); i++) {
      const prev = pts[(i - 1 + n) % n], p = pts[i], next = pts[(i + 1) % n];
      const d1: P = [p[0] - prev[0], p[1] - prev[1]], d2: P = [next[0] - p[0], next[1] - p[1]];
      const l1 = Math.hypot(d1[0], d1[1]), l2 = Math.hypot(d2[0], d2[1]);
      if (l1 < 1e-9 || l2 < 1e-9) continue;
      const cos = (d1[0] * d2[0] + d1[1] * d2[1]) / (l1 * l2);
      if (cos < Math.cos((20 * Math.PI) / 180)) { addPt(p, 'both'); continue; }
      // Smooth curve: local extreme along an axis.
      if (d1[0] * d2[0] < 0) addPt(p, 'u');
      if (d1[1] * d2[1] < 0) addPt(p, 'v');
    }
  }
  return { u: cluster(us), v: cluster(vs) };
}

function cluster(xs: number[], tol = 0.25): number[] {
  const s = xs.slice().sort((a, b) => a - b);
  const out: number[] = [];
  for (const x of s) if (!out.length || x - out[out.length - 1] > tol) out.push(x);
  return out;
}

/** Largest distance from a coordinate in one set to the nearest in the other (1D Hausdorff). */
export function coordGap(a: number[], b: number[]): number {
  const near = (x: number, set: number[]) => set.reduce((m, y) => Math.min(m, Math.abs(x - y)), Infinity);
  let g = 0;
  for (const x of a) g = Math.max(g, near(x, b));
  for (const x of b) g = Math.max(g, near(x, a));
  return g;
}
