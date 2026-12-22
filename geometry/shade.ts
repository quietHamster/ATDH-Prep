// Face regions in a view: gray shading of chosen planar faces (Spatial Relations)
// and the outer silhouette of a solid (Apertures openings).
// Works on the OpenCascade triangulation; exact for planar faces up to the mesh of curves.
import * as R from 'replicad';
import pc from 'polygon-clipping';
import type { Region, ShadeRule, V2, V3 } from './types';
import type { Frame } from './views';
import { dot, len, norm, sub } from './vec';

type Solid = R.Shape3D;

/** A projected triangle: 2D points (u, v) and depth (larger = closer to the viewer). */
interface Tri { p: [V2, V2, V2]; d: [number, number, number]; box: [number, number, number, number] }

interface FaceTris {
  index: number;
  planar: boolean;
  normal: V3 | null;   // outward, planar faces only
  center: V3;
  tris: Tri[];         // front-facing triangles only
  all: Tri[];          // every triangle (for silhouettes)
}

const round = (v: number) => Math.round(v * 1e4) / 1e4;

function projectTris(shape: Solid, f: Frame): FaceTris[] {
  const bb = shape.boundingBox;
  const diag = Math.hypot(bb.width, bb.height, bb.depth);
  shape.mesh({ tolerance: diag * 0.001, angularTolerance: 0.15 });
  const out: FaceTris[] = [];
  shape.faces.forEach((face, index) => {
    const t = face.triangulation();
    const planar = face.geomType === 'PLANE';
    const nv = planar ? face.normalAt() : null;
    const normal: V3 | null = nv ? [nv.x, nv.y, nv.z] : null;
    const c = face.center;
    const center: V3 = [c.x, c.y, c.z];
    nv?.delete(); c.delete(); face.delete();
    if (!t) return;
    const V = (i: number): V3 => [t.vertices[3 * i], t.vertices[3 * i + 1], t.vertices[3 * i + 2]];
    const tris: Tri[] = [];
    const all: Tri[] = [];
    for (let k = 0; k < t.trianglesIndexes.length; k += 3) {
      const a = V(t.trianglesIndexes[k]), b = V(t.trianglesIndexes[k + 1]), cc = V(t.trianglesIndexes[k + 2]);
      const n = crossV(sub(b, a), sub(cc, a));
      const nl = len(n);
      if (nl < 1e-12) continue;
      const tri = toTri([a, b, cc], f);
      all.push(tri);
      if (dot(n, f.dir) / nl > 1e-4) tris.push(tri);
    }
    out.push({ index, planar, normal, center, tris, all });
  });
  return out;
}

const crossV = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

function toTri(pts: [V3, V3, V3], f: Frame): Tri {
  const p = pts.map((q) => [dot(q, f.x), dot(q, f.y)] as V2) as [V2, V2, V2];
  const d = pts.map((q) => dot(q, f.dir)) as [number, number, number];
  const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
  return { p, d, box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
}

const area2 = (poly: V2[]) => {
  let s = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    s += a[0] * b[1] - b[0] * a[1];
  }
  return s;
};

/** Sutherland-Hodgman: clip `subject` by convex triangle `clip`. */
function clipConvex(subject: V2[], clip: V2[]): V2[] {
  const ccw = area2(clip) > 0;
  let out = subject;
  for (let i = 0; i < clip.length && out.length; i++) {
    const a = clip[i], b = clip[(i + 1) % clip.length];
    const side = (q: V2) => {
      const s = (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]);
      return ccw ? s : -s;
    };
    const inp = out;
    out = [];
    for (let j = 0; j < inp.length; j++) {
      const cur = inp[j], prev = inp[(j + inp.length - 1) % inp.length];
      const sc = side(cur), sp = side(prev);
      if (sc >= 0) {
        if (sp < 0) out.push(lerp(prev, cur, sp / (sp - sc)));
        out.push(cur);
      } else if (sp >= 0) out.push(lerp(prev, cur, sp / (sp - sc)));
    }
  }
  return out;
}
const lerp = (a: V2, b: V2, t: number): V2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Depth of a triangle's plane at 2D point q (barycentric interpolation). */
function depthAt(t: Tri, q: V2): number {
  const [a, b, c] = t.p;
  const det = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
  const l1 = ((b[1] - c[1]) * (q[0] - c[0]) + (c[0] - b[0]) * (q[1] - c[1])) / det;
  const l2 = ((c[1] - a[1]) * (q[0] - c[0]) + (a[0] - c[0]) * (q[1] - c[1])) / det;
  return l1 * t.d[0] + l2 * t.d[1] + (1 - l1 - l2) * t.d[2];
}

const overlaps = (a: Tri['box'], b: Tri['box']) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
const centroid = (poly: V2[]): V2 => {
  const n = poly.length;
  return [poly.reduce((s, q) => s + q[0], 0) / n, poly.reduce((s, q) => s + q[1], 0) / n];
};
const asPoly = (t: Tri): pc.Polygon => [[...t.p, t.p[0]]];
const roundRegion = (mp: pc.MultiPolygon): Region[] =>
  mp.map((poly) => poly.map((ring) => ring.map(([x, y]) => [round(x), round(y)] as V2)));

function matches(face: FaceTris, rule: ShadeRule, tol: number): boolean {
  if (!face.planar || !face.normal) return false;
  return rule.faces.some((m) => {
    if (dot(norm(m.normal), face.normal!) < 0.999) return false;
    return !m.point || Math.abs(dot(sub(face.center, m.point), face.normal!)) < tol;
  });
}

/** Visible part of each planar face that matches the rule. */
export function shadeFaces(shape: Solid, f: Frame, rule: ShadeRule): Region[] {
  const faces = projectTris(shape, f);
  const bb = shape.boundingBox;
  const diag = Math.hypot(bb.width, bb.height, bb.depth);
  const tol = diag * 1e-4;
  const minArea = diag * diag * 1e-7;
  const occluders = faces.flatMap((g) => g.tris.map((t) => ({ face: g.index, t })));
  const regions: Region[] = [];
  for (const face of faces) {
    if (!face.tris.length || !matches(face, rule, tol)) continue;
    const covered: pc.Polygon[] = [];
    for (const tf of face.tris) {
      for (const { face: gi, t: tg } of occluders) {
        if (gi === face.index || !overlaps(tf.box, tg.box)) continue;
        const piece = clipConvex(tf.p, tg.p);
        if (piece.length < 3 || Math.abs(area2(piece)) / 2 < minArea) continue;
        const c = centroid(piece);
        if (depthAt(tg, c) > depthAt(tf, c) + tol) covered.push([[...piece, piece[0]]]);
      }
    }
    const whole = pc.union(asPoly(face.tris[0]), ...face.tris.slice(1).map(asPoly));
    const vis = covered.length ? pc.difference(whole, ...covered) : whole;
    regions.push(...roundRegion(vis).filter((r) => Math.abs(area2(r[0])) / 2 > minArea * 10));
  }
  return regions;
}

/** Outer outline(s) of the solid seen along the view direction (holes through it ignored). */
export function silhouette(shape: Solid, f: Frame): V2[][] {
  const faces = projectTris(shape, f);
  const tris = faces.flatMap((g) => g.all).filter((t) => Math.abs(area2(t.p)) > 1e-12);
  if (!tris.length) return [];
  // polygon-clipping can fail on nearly coincident floating-point edges; snapping the
  // triangle corners to a grid (far below drawing precision) makes the union robust.
  let err: unknown;
  for (const grid of [1e-4, 1e-3, 1e-2]) {
    const snapP = (q: V2): V2 => [Math.round(q[0] / grid) * grid, Math.round(q[1] / grid) * grid];
    const polys = tris
      .map((t) => t.p.map(snapP) as [V2, V2, V2])
      .filter((p) => Math.abs(area2(p)) > grid * grid)
      .map((p) => [[...p, p[0]]] as pc.Polygon);
    try {
      const u = pc.union(polys[0], ...polys.slice(1));
      return roundRegion(u).map((poly) => poly[0]);
    } catch (e) { err = e; }
  }
  throw err;
}
