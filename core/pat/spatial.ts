// Spatial Relations (3D form development) generator, version v1 (Phase 4).
//
// A flat pattern (net) with some faces shaded gray folds into a solid; the side shown is
// the outside. Four 3D figures are shown; exactly one can be made from the pattern.
// Solids are general convex polyhedra (prisms, pyramids, frustums, wedges, cut-corner
// blocks), not only cubes. Built here as exact polyhedra (no CAD engine needed), drawn in
// the shared official style (thin black edges, gray shaded faces).
//
// Checker: a choice shows a rotation of the solid with some faces visible. It could come
// from the pattern if some rotation symmetry g of the solid makes every visible face's
// shading equal the pattern's shading of g(face). The answer must pass; every distractor
// must fail for all g. Choices must look different from each other.
import pc from 'polygon-clipping';
import type { Drawing, V2, V3 } from '../../geometry/types';
import { add, cross, dot, len, norm, scale, sub } from '../../geometry/vec';
import { frameFor } from '../../geometry/views';
import { rng, snap, type Rng } from '../rng';

export const SPATIAL_GEN = 'spatial';
export const SPATIAL_VERSION = 'v1';

export interface Poly { verts: V3[]; faces: number[][]; name: string }

// ------------------------------------------------------------------ convex hull

/** Convex hull of up to ~24 points; faces are CCW seen from outside. */
export function hull(pts: V3[], name = 'solid'): Poly {
  const n = pts.length;
  const c = scale(pts.reduce((s, p) => add(s, p), [0, 0, 0] as V3), 1 / n);
  const size = Math.max(...pts.map((p) => len(sub(p, c))));
  const eps = 1e-6 * size;
  const planes: Array<{ n: V3; d: number }> = [];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) {
    let nn = cross(sub(pts[j], pts[i]), sub(pts[k], pts[i]));
    if (len(nn) < 1e-9 * size * size) continue;
    nn = norm(nn);
    let d = dot(nn, pts[i]);
    if (dot(nn, c) > d) { nn = scale(nn, -1); d = -d; }
    if (pts.every((p) => dot(nn, p) <= d + eps) && !planes.some((q) => dot(q.n, nn) > 1 - 1e-9 && Math.abs(q.d - d) < eps * 10)) planes.push({ n: nn, d });
  }
  const faces = planes.map(({ n: nn, d }) => {
    const on = pts.map((p, i) => i).filter((i) => Math.abs(dot(nn, pts[i]) - d) < eps * 10);
    const fc = scale(on.reduce((s, i) => add(s, pts[i]), [0, 0, 0] as V3), 1 / on.length);
    const u = norm(sub(pts[on[0]], fc)), w = cross(nn, u);
    return on.sort((a, b) => Math.atan2(dot(sub(pts[a], fc), w), dot(sub(pts[a], fc), u)) - Math.atan2(dot(sub(pts[b], fc), w), dot(sub(pts[b], fc), u)));
  });
  return { verts: pts, faces, name };
}

export const faceNormal = (P: Poly, f: number): V3 => {
  const F = P.faces[f].map((i) => P.verts[i]);
  return norm(cross(sub(F[1], F[0]), sub(F[2], F[0])));
};
const centroid = (pts: V3[]): V3 => scale(pts.reduce((s, p) => add(s, p), [0, 0, 0] as V3), 1 / pts.length);

// ------------------------------------------------------------------ catalogue

function prism(base: V2[], h: number, name: string): Poly {
  return hull([...base.map(([x, y]) => [x, y, 0] as V3), ...base.map(([x, y]) => [x, y, h] as V3)], name);
}
const regular = (k: number, r: number, rot = 0): V2[] =>
  Array.from({ length: k }, (_, i) => [r * Math.cos(rot + (2 * Math.PI * i) / k), r * Math.sin(rot + (2 * Math.PI * i) / k)] as V2);

export const SOLIDS: Record<string, (r: Rng) => Poly> = {
  box: (r) => { const w = snap(r.real(30, 48), 2), d = snap(r.real(18, 30), 2), h = snap(r.real(20, 36), 2); return prism([[0, 0], [w, 0], [w, d], [0, d]], h, 'rectangular block'); },
  cube: () => prism([[0, 0], [30, 0], [30, 30], [0, 30]], 30, 'cube'),
  triPrism: (r) => { const w = snap(r.real(28, 40), 2); return prism([[0, 0], [w, 0], [snap(w * r.real(0.3, 0.7), 1), snap(r.real(22, 32), 1)]], snap(r.real(30, 46), 2), 'triangular prism'); },
  housePrism: (r) => { const w = snap(r.real(26, 34), 2), h1 = snap(r.real(14, 22), 1); return prism([[0, 0], [w, 0], [w, h1], [w / 2, h1 + snap(r.real(8, 14), 1)], [0, h1]], snap(r.real(28, 40), 2), 'five-sided prism'); },
  hexPrism: (r) => prism(regular(6, 16), snap(r.real(22, 36), 2), 'six-sided prism'),
  wedge: (r) => { const w = snap(r.real(30, 44), 2), d = snap(r.real(22, 32), 2), h = snap(r.real(22, 32), 2), t = snap(h * r.real(0.3, 0.5), 1);
    return hull([[0, 0, 0], [w, 0, 0], [w, d, 0], [0, d, 0], [0, 0, h], [0, d, h], [w, 0, t], [w, d, t]], 'wedge block'); },
  pyramid: (r) => { const w = snap(r.real(30, 40), 2), d = snap(r.real(24, 36), 2); return hull([[0, 0, 0], [w, 0, 0], [w, d, 0], [0, d, 0], [w / 2, d / 2, snap(r.real(26, 36), 2)]], 'pyramid'); },
  frustum: (r) => { const w = snap(r.real(32, 42), 2), k = r.real(0.4, 0.6), h = snap(r.real(20, 30), 2), t = w * k, o = (w - t) / 2;
    return hull([[0, 0, 0], [w, 0, 0], [w, w, 0], [0, w, 0], [o, o, h], [o + t, o, h], [o + t, o + t, h], [o, o + t, h]], 'cut-off pyramid'); },
  cutCorner: (r) => { const w = snap(r.real(30, 40), 2), d = snap(r.real(26, 34), 2), h = snap(r.real(26, 34), 2), a = snap(w * r.real(0.35, 0.55), 1), b = snap(d * r.real(0.35, 0.55), 1), c = snap(h * r.real(0.35, 0.55), 1);
    return hull([[0, 0, 0], [w, 0, 0], [w, d, 0], [0, d, 0], [0, 0, h], [0, d, h], [w, d, h], [w - a, 0, h], [w, 0, h - c], [w, b, h]], 'block with one corner cut off'); },
  triPyramid: (r) => hull([[0, 0, 0], [snap(r.real(34, 42), 2), 0, 0], [snap(r.real(10, 22), 1), snap(r.real(28, 36), 2), 0], [snap(r.real(12, 20), 1), snap(r.real(8, 14), 1), snap(r.real(26, 34), 2)]], 'three-sided pyramid'),
};

/** Hand-set difficulty levels. */
export const SPATIAL_LEVELS = {
  1: { solids: ['box', 'triPrism', 'cube', 'pyramid'], shaded: [2, 2], kinds: ['move', 'extra', 'mirror', 'opposite'] },
  2: { solids: ['triPrism', 'housePrism', 'pyramid', 'frustum', 'wedge', 'box'], shaded: [2, 3], kinds: ['move', 'mirror', 'opposite', 'move'] },
  3: { solids: ['housePrism', 'hexPrism', 'cutCorner', 'wedge', 'frustum', 'triPyramid'], shaded: [3, 3], kinds: ['mirror', 'move', 'move', 'opposite'] },
} as const;

// ------------------------------------------------------------------ symmetries

export interface Sym { faceMap: number[]; proper: boolean }

/**
 * All rigid symmetries of a convex polyhedron, as face permutations. A symmetry is fixed by
 * where it sends one directed edge of face 0: rotations keep the face's turning direction,
 * reflections reverse it.
 */
export function symmetries(P: Poly): Sym[] {
  const size = Math.max(...P.verts.map((v) => len(sub(v, P.verts[0]))));
  const F0 = P.faces[0];
  const a0 = P.verts[F0[0]], b0 = P.verts[F0[1]];
  const X0 = norm(sub(b0, a0)), N0 = faceNormal(P, 0), Y0 = cross(N0, X0);
  const out: Sym[] = [];
  const seen = new Set<string>();
  for (const proper of [true, false]) {
    for (let f = 0; f < P.faces.length; f++) {
      const F = P.faces[f];
      if (F.length !== F0.length) continue;
      const N = faceNormal(P, f);
      for (let e = 0; e < F.length; e++) {
        const p = P.verts[F[proper ? e : (e + 1) % F.length]], q = P.verts[F[proper ? (e + 1) % F.length : e]];
        if (Math.abs(len(sub(q, p)) - len(sub(b0, a0))) > 1e-6 * size) continue;
        const X = norm(sub(q, p));
        const Y = proper ? cross(N, X) : scale(cross(N, X), -1);
        // M v = X (X0.v) + Y (Y0.v) + N (N0.v); then translate a0 -> p.
        const map = (v: V3): V3 => {
          const d = sub(v, a0);
          return add(p, add(add(scale(X, dot(X0, d)), scale(Y, dot(Y0, d))), scale(N, dot(N0, d))));
        };
        const vmap = P.verts.map((v) => { const w = map(v); return P.verts.findIndex((u) => len(sub(u, w)) < 1e-5 * size); });
        if (vmap.some((i) => i < 0) || new Set(vmap).size !== vmap.length) continue;
        const key = vmap.join(',');
        if (seen.has(key)) continue;
        seen.add(key);
        const faceMap = P.faces.map((fv) => {
          const img = new Set(fv.map((i) => vmap[i]));
          return P.faces.findIndex((g) => g.length === fv.length && g.every((i) => img.has(i)));
        });
        if (faceMap.some((i) => i < 0)) continue;
        out.push({ faceMap, proper });
      }
    }
  }
  return out;
}

// ------------------------------------------------------------------ net

export interface Net { faces2d: V2[][]; tree: Array<[number, number]> }

function faceLocal(P: Poly, f: number): V2[] {
  const F = P.faces[f].map((i) => P.verts[i]);
  const n = faceNormal(P, f);
  const u = norm(sub(F[1], F[0])), w = cross(n, u);
  return F.map((p) => [dot(sub(p, F[0]), u), dot(sub(p, F[0]), w)] as V2);
}

const area2 = (p: V2[]) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0);

/** Unfold along a random spanning tree; retry until no faces overlap. Outside faces up. */
export function unfold(P: Poly, r: Rng): Net | null {
  const edgesOf = (f: number) => P.faces[f].map((v, i) => [v, P.faces[f][(i + 1) % P.faces[f].length]] as [number, number]);
  for (let attempt = 0; attempt < 60; attempt++) {
    const placed: (V2[] | null)[] = P.faces.map(() => null);
    const tree: Array<[number, number]> = [];
    const root = r.int(0, P.faces.length - 1);
    placed[root] = faceLocal(P, root);
    const frontier = [root];
    while (frontier.length) {
      const pf = frontier.splice(r.int(0, frontier.length - 1), 1)[0];
      for (const [a, b] of r.shuffle(edgesOf(pf))) {
        const cf = P.faces.findIndex((g, gi) => gi !== pf && g.includes(a) && g.includes(b));
        if (cf < 0 || placed[cf]) continue;
        if (r.chance(0.25) && frontier.length) { continue; } // vary tree shapes
        // Place child: its edge b->a must land on the parent's placed a->b.
        const pa = placed[pf]![P.faces[pf].indexOf(a)], pb = placed[pf]![P.faces[pf].indexOf(b)];
        const loc = faceLocal(P, cf);
        const la = loc[P.faces[cf].indexOf(a)], lb = loc[P.faces[cf].indexOf(b)];
        const ang = Math.atan2(pb[1] - pa[1], pb[0] - pa[0]) - Math.atan2(lb[1] - la[1], lb[0] - la[0]);
        const cs = Math.cos(ang), sn = Math.sin(ang);
        placed[cf] = loc.map(([x, y]) => {
          const dx = x - la[0], dy = y - la[1];
          return [pa[0] + cs * dx - sn * dy, pa[1] + sn * dx + cs * dy] as V2;
        });
        tree.push([pf, cf]);
        frontier.push(cf);
      }
      if (!frontier.length && placed.some((p) => !p)) {
        // Restart the frontier from any placed face that still has unplaced neighbours.
        const k = placed.findIndex((p, i) => p && edgesOf(i).some(([a, b]) => { const g = P.faces.findIndex((h, hi) => hi !== i && h.includes(a) && h.includes(b)); return g >= 0 && !placed[g]; }));
        if (k >= 0) frontier.push(k);
      }
    }
    if (placed.some((p) => !p)) continue;
    const faces2d = placed as V2[][];
    // No overlaps (touching edges are fine).
    let ok = true;
    for (let i = 0; i < faces2d.length && ok; i++) for (let j = i + 1; j < faces2d.length && ok; j++) {
      // Shrink both faces a little so shared fold edges do not count, and snap to a grid
      // so the polygon library sees clean numbers.
      const shrink = (p: V2[]): pc.Ring => {
        const cx = p.reduce((t, q) => t + q[0], 0) / p.length, cy = p.reduce((t, q) => t + q[1], 0) / p.length;
        const q = p.map(([x, y]) => [Math.round((cx + (x - cx) * 0.99) * 1e4) / 1e4, Math.round((cy + (y - cy) * 0.99) * 1e4) / 1e4] as [number, number]);
        return [...q, q[0]];
      };
      try {
        const inter = pc.intersection([shrink(faces2d[i])], [shrink(faces2d[j])]);
        const a = inter.reduce((t, poly) => t + Math.abs(area2(poly[0].slice(0, -1) as V2[])) / 2, 0);
        if (a > 1e-3) ok = false;
      } catch { ok = false; }
    }
    if (ok) return { faces2d, tree };
  }
  return null;
}

// ------------------------------------------------------------------ views of the solid

export interface Pose { bottom: number; spin: number; azimuth: number; elevation: number }

function rotTo(P: Poly, pose: Pose): (v: V3) => V3 {
  // Rest face `bottom` on the ground (normal -> -Z), then spin about Z.
  const n = faceNormal(P, pose.bottom);
  const target: V3 = [0, 0, -1];
  let ax = cross(n, target);
  const s = len(ax), c = dot(n, target);
  const ang = Math.atan2(s, c);
  ax = s < 1e-9 ? [1, 0, 0] : scale(ax, 1 / s);
  const rod = (v: V3, k: V3, t: number): V3 => add(add(scale(v, Math.cos(t)), scale(cross(k, v), Math.sin(t))), scale(k, dot(k, v) * (1 - Math.cos(t))));
  const sp = (pose.spin * Math.PI) / 180;
  const ctr = centroid(P.verts);
  return (v: V3) => rod(rod(sub(v, ctr), ax, ang), [0, 0, 1], sp);
}

export interface Shot { visible: number[]; poly2d: Map<number, V2[]>; minAbsDot: number }

export function shoot(P: Poly, pose: Pose): Shot {
  const R = rotTo(P, pose);
  const f = frameFor({ azimuth: pose.azimuth, elevation: pose.elevation });
  const visible: number[] = [];
  const poly2d = new Map<number, V2[]>();
  let minAbsDot = Infinity;
  P.faces.forEach((fv, i) => {
    const pts = fv.map((k) => R(P.verts[k]));
    const n = norm(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])));
    const d = dot(n, f.dir);
    minAbsDot = Math.min(minAbsDot, Math.abs(d));
    if (d > 1e-6) { visible.push(i); poly2d.set(i, pts.map((p) => [dot(p, f.x), dot(p, f.y)] as V2)); }
  });
  return { visible, poly2d, minAbsDot };
}

export function shotDrawing(s: Shot, shaded: Set<number>): Drawing {
  const edges = new Map<string, V2[]>();
  const k = (p: V2) => `${Math.round(p[0] * 100)},${Math.round(p[1] * 100)}`;
  for (const f of s.visible) {
    const p = s.poly2d.get(f)!;
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length];
      const key = [k(a), k(b)].sort().join('|');
      if (!edges.has(key)) edges.set(key, [a, b]);
    });
  }
  const visible = [...edges.values()];
  const fills = s.visible.filter((f) => shaded.has(f)).map((f) => [s.poly2d.get(f)!.map((q) => [q[0], q[1]] as V2)]);
  const paper = s.visible.map((f) => [s.poly2d.get(f)!.map((q) => [q[0], q[1]] as V2)]);
  return { visible, hidden: [], fills, paper, bounds: boundsOf(visible) };
}

export function netDrawing(net: Net, shaded: Set<number>): Drawing {
  const edges = new Map<string, V2[]>();
  const k = (p: V2) => `${Math.round(p[0] * 100)},${Math.round(p[1] * 100)}`;
  for (const p of net.faces2d) p.forEach((a, i) => {
    const b = p[(i + 1) % p.length];
    const key = [k(a), k(b)].sort().join('|');
    if (!edges.has(key)) edges.set(key, [a, b]);
  });
  const visible = [...edges.values()];
  const fills = net.faces2d.map((p, i) => (shaded.has(i) ? [p] : null)).filter((x): x is V2[][] => !!x);
  return { visible, hidden: [], fills, bounds: boundsOf(visible) };
}

function boundsOf(lines: V2[][]) {
  const xs = lines.flat().map((p) => p[0]), ys = lines.flat().map((p) => p[1]);
  return { minX: Math.min(...xs), minY: Math.min(...ys), maxX: Math.max(...xs), maxY: Math.max(...ys) };
}

// ------------------------------------------------------------------ checker

/** Could this view (pose + shading) be the folded pattern? */
export function consistent(syms: Sym[], truth: Set<number>, shot: Shot, shading: Set<number>): boolean {
  return syms.some((g) => g.proper && shot.visible.every((f) => shading.has(f) === truth.has(g.faceMap[f])));
}

/** A short text signature of what a choice shows, to spot identical choices. */
function imageKey(s: Shot, shaded: Set<number>): string {
  const all = s.visible.flatMap((f) => s.poly2d.get(f)!);
  const cx = all.reduce((t, p) => t + p[0], 0) / all.length, cy = all.reduce((t, p) => t + p[1], 0) / all.length;
  return s.visible.map((f) => `${shaded.has(f) ? 'G' : 'W'}:${s.poly2d.get(f)!.map((p) => `${Math.round(p[0] - cx)},${Math.round(p[1] - cy)}`).sort().join(';')}`).sort().join('|');
}

// ------------------------------------------------------------------ generator

export interface SpatialChoice { pose: Pose; shaded: number[]; why: string }
export interface SpatialItemData { level: number; solid: string; seedSolid: string; shaded: number[]; choices: SpatialChoice[]; answer: number }
export interface SpatialResult { data: SpatialItemData; poly: Poly; net: Net; drawings: { net: Drawing; choices: Drawing[] } }

export const SPATIAL_RULES = { choices: 4, minFaceTilt: 0.12, minVisible: 3 };

function randomPose(r: Rng, P: Poly): Pose {
  // Rest on one of the larger faces so the figure reads naturally.
  const areas = P.faces.map((_, i) => Math.abs(area2(faceLocal(P, i))) / 2);
  const big = areas.map((a, i) => [a, i] as const).sort((a, b) => b[0] - a[0]).slice(0, Math.max(2, Math.ceil(P.faces.length / 2))).map((x) => x[1]);
  return { bottom: r.pick(big), spin: Math.round(r.real(0, 360)), azimuth: Math.round((r.chance(0.5) ? 1 : -1) * r.real(22, 50)), elevation: Math.round(r.real(18, 34)) };
}

function goodShot(s: Shot): boolean {
  return s.visible.length >= SPATIAL_RULES.minVisible && s.minAbsDot >= SPATIAL_RULES.minFaceTilt;
}

export function generateSpatial(seed: string, level: 1 | 2 | 3): SpatialResult {
  const r = rng(seed);
  const L = SPATIAL_LEVELS[level];
  for (let attempt = 0; attempt < 80; attempt++) {
    const solidName = r.pick(L.solids);
    const solidSeed = `${seed}#${attempt}`;
    const P = SOLIDS[solidName](rng(solidSeed));
    const syms = symmetries(P);
    const proper = syms.filter((g) => g.proper);
    const mirrors = syms.filter((g) => !g.proper);
    const nShade = r.int(L.shaded[0], L.shaded[1]);
    const shaded = new Set(r.shuffle(P.faces.map((_, i) => i)).slice(0, nShade));
    // The pattern must not look the same under too many turns (keeps the item decidable).
    const net = unfold(P, r);
    if (!net) continue;
    // Correct choice: a pose that shows at least one gray and one white face.
    let ans: { pose: Pose; shot: Shot } | null = null;
    for (let t = 0; t < 40 && !ans; t++) {
      const pose = randomPose(r, P);
      const s = shoot(P, pose);
      if (!goodShot(s)) continue;
      const g = s.visible.filter((f) => shaded.has(f)).length;
      if (g >= 1 && g < s.visible.length) ans = { pose, shot: s };
    }
    if (!ans) continue;
    if (!consistent(syms, shaded, ans.shot, shaded)) continue; // sanity
    const keys = new Set([imageKey(ans.shot, shaded)]);
    const picked: Array<{ pose: Pose; shaded: Set<number>; why: string; shot: Shot }> = [];
    const kinds = r.shuffle([...L.kinds, ...L.kinds, 'move', 'move']);
    for (const kind of kinds) {
      if (picked.length === 3) break;
      let sh: Set<number> | null = null;
      let why = '';
      const gray = [...shaded], white = P.faces.map((_, i) => i).filter((i) => !shaded.has(i));
      const adj = (a: number, b: number) => P.faces[a].filter((v) => P.faces[b].includes(v)).length >= 2;
      if (kind === 'mirror' && mirrors.length) {
        const m = r.pick(mirrors);
        sh = new Set(gray.map((f) => m.faceMap[f]));
        why = 'is the mirror image: the gray faces are in the reverse order around the solid';
      } else if (kind === 'move') {
        const from = r.pick(gray), to = r.pick(white.filter((w) => adj(w, from)));
        if (to === undefined) continue;
        sh = new Set(gray.map((f) => (f === from ? to : f)));
        why = 'has a gray face in the wrong place';
      } else if (kind === 'opposite') {
        const from = r.pick(gray), to = r.pick(white.filter((w) => !adj(w, from)));
        if (to === undefined) continue;
        sh = new Set(gray.map((f) => (f === from ? to : f)));
        why = 'shades a face that is not gray in the pattern';
      } else if (kind === 'extra' && white.length > 1) {
        sh = new Set([...gray, r.pick(white)]);
        why = 'has one gray face too many';
      }
      if (!sh) continue;
      // Find a pose where the difference shows.
      for (let t = 0; t < 30; t++) {
        const pose = randomPose(r, P);
        const s = shoot(P, pose);
        if (!goodShot(s) || !s.visible.some((f) => sh!.has(f))) continue;
        if (consistent(syms, shaded, s, sh)) continue;
        const key = imageKey(s, sh);
        if (keys.has(key)) continue;
        keys.add(key);
        picked.push({ pose, shaded: sh, why, shot: s });
        break;
      }
    }
    if (picked.length < 3) continue;
    void proper;
    const answer = r.int(0, 3);
    const order = r.shuffle(picked);
    const choices: SpatialChoice[] = [];
    const drawings: Drawing[] = [];
    for (let i = 0, k = 0; i < 4; i++) {
      if (i === answer) { choices.push({ pose: ans.pose, shaded: [...shaded], why: '' }); drawings.push(shotDrawing(ans.shot, shaded)); }
      else { const p = order[k++]; choices.push({ pose: p.pose, shaded: [...p.shaded], why: p.why }); drawings.push(shotDrawing(p.shot, p.shaded)); }
    }
    return {
      data: { level, solid: solidName, seedSolid: solidSeed, shaded: [...shaded], choices, answer },
      poly: P, net,
      drawings: { net: netDrawing(net, shaded), choices: drawings },
    };
  }
  throw new Error(`spatial generator: no valid item for seed ${seed}`);
}
