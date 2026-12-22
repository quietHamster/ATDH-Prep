// Apertures generator, version v1 (Phase 4).
//
// An irregular solid is drawn at a random oblique angle (line art, no hidden lines, no
// shading). Five openings are shown at the same scale as the object; exactly one is the
// object's outline along one of its three main axes.
//
// Objects are the intersection of up to three straight prisms, one along each axis, plus
// optional bevel cuts on corners that face the viewer. Every prism runs all the way
// through, so a notch seen on a visible face is mirrored on the hidden face, and nothing
// irregular hides at the back (official rule).
//
// Checker: an opening "passes" if some main-axis outline of the object, turned or flipped
// in the plane (8 ways) and slid anywhere, fits inside it. Exactly one opening may pass.
// Distractors are the right shape but too small, a squashed version, or the outline of a
// near-miss object. All openings must look different from each other, also when turned.
import pc from 'polygon-clipping';
import * as R from 'replicad';
import type { Drawing, SolidSpec, V2, V3, ViewSpec } from '../../geometry/types';
import { buildSolid, projectSolid } from '../../geometry/index';
import { silhouette } from '../../geometry/shade';
import { frameFor } from '../../geometry/views';
import { rng, snap, type Rng } from '../rng';

/** Time spent per step (ms), for tuning. */
export const APER_PROFILE = { outlines: 0, fits: 0, dist: 0, attempts: 0, draw: 0 };

export const APER_GEN = 'aper';
export const APER_VERSION = 'v1';

type Axis = 'x' | 'y' | 'z';
/** Profile plane per axis: the prism along that axis has this cross-section. */
const PLANE: Record<Axis, 'YZ' | 'XZ' | 'XY'> = { x: 'YZ', y: 'XZ', z: 'XY' };
/** The main view that looks along each axis. */
const AXIS_VIEW: Record<Axis, 'end' | 'front' | 'top'> = { x: 'end', y: 'front', z: 'top' };

export type Mod =
  | { k: 'corner'; c: 0 | 1 | 2 | 3; a: number; b: number }
  | { k: 'notch'; edge: 0 | 1 | 2 | 3; at: number; w: number; d: number }
  | { k: 'vee'; edge: 0 | 1 | 2 | 3; at: number; w: number; d: number }
  | { k: 'step'; c: 0 | 1 | 2 | 3; a: number; b: number };

export interface Profile { w: number; h: number; mods: Mod[] }
export interface Bevel { corner: V3; a: number; b: number; c: number }
export interface AperObject { size: V3; profiles: Partial<Record<Axis, Profile>>; bevels: Bevel[] }

export interface AperChoice { outline: V2[]; why: string }
export interface AperItemData {
  level: number;
  object: AperObject;
  view: { azimuth: number; elevation: number };
  axis: Axis;
  choices: AperChoice[];
  answer: number;
}
export interface AperDrawings { object: Drawing; openings: Drawing[]; scale: number }
export interface AperResult { data: AperItemData; drawings: AperDrawings; check: { fits: boolean[]; minArea: number; minDistinct: number } }

export const APER_LEVELS = {
  1: { profiles: [1, 1], mods: [1, 2], bevels: [0, 1], small: [0.78, 0.84], kinds: ['small', 'squash', 'alter', 'alter'] },
  2: { profiles: [2, 2], mods: [1, 2], bevels: [0, 1], small: [0.84, 0.89], kinds: ['small', 'squash', 'alter', 'alter', 'alter'] },
  3: { profiles: [2, 3], mods: [1, 2], bevels: [1, 2], small: [0.88, 0.92], kinds: ['small', 'alter', 'alter', 'alter', 'squash'] },
} as const;

export const APER_RULES = {
  choices: 5,
  /** An outline "fits" if at most this fraction of its area sticks out of the opening. */
  fitSlack: 0.002,
  /** Openings must differ by at least this fraction of area (after the best turn and slide) to count as different. */
  minDistinct: 0.09,
  /** No outline edge shorter than this (model units): avoids slivers that read as noise. */
  minEdge: 3.5,
  /** Object drawing: edges shorter than this fraction of the object's size count as clutter... */
  shortEdge: 0.07,
  /** ...and at most this many are allowed. */
  maxShortEdges: 3,
};

export function minEdge(p: V2[]): number {
  let m = Infinity;
  for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; m = Math.min(m, Math.hypot(b[0] - a[0], b[1] - a[1])); }
  return m;
}

// ------------------------------------------------------------------ profiles

const rect = (w: number, h: number): V2[] => [[0, 0], [w, 0], [w, h], [0, h]];

function modPoly(p: Profile, m: Mod): V2[] {
  const { w, h } = p;
  const corner = (c: number): V2 => [[0, 0], [w, 0], [w, h], [0, h]][c] as V2;
  switch (m.k) {
    case 'corner': {
      // Triangle whose inner side is the cut line; its third point lies outside the corner.
      const [cx, cy] = corner(m.c), sx = cx === 0 ? 1 : -1, sy = cy === 0 ? 1 : -1;
      return [[cx + sx * m.a, cy], [cx, cy + sy * m.b], [cx - sx * m.a, cy - sy * m.b]];
    }
    case 'step': {
      const [cx, cy] = corner(m.c), sx = cx === 0 ? 1 : -1, sy = cy === 0 ? 1 : -1;
      return [[cx - sx, cy - sy], [cx + sx * m.a, cy - sy], [cx + sx * m.a, cy + sy * m.b], [cx - sx, cy + sy * m.b]];
    }
    case 'notch': case 'vee': {
      // Edge 0 bottom, 1 right, 2 top, 3 left; `at` is the centre along the edge.
      const L = m.edge % 2 === 0 ? w : h;
      const t0 = Math.max(0, m.at - m.w / 2), t1 = Math.min(L, m.at + m.w / 2), tm = (t0 + t1) / 2;
      const pts: Array<[number, number]> = m.k === 'notch' ? [[t0, -1], [t1, -1], [t1, m.d], [t0, m.d]] : [[t0, -1], [t0, 0], [tm, m.d], [t1, 0], [t1, -1]];
      return pts.map(([t, d]) => {
        switch (m.edge) {
          case 0: return [t, d] as V2;
          case 1: return [w - d, t] as V2;
          case 2: return [w - t, h - d] as V2;
          default: return [d, h - t] as V2;
        }
      });
    }
  }
}

export function profilePolygon(p: Profile): V2[] {
  let poly: pc.MultiPolygon = [[[...rect(p.w, p.h), [0, 0]]]];
  for (const m of p.mods) {
    const bite = modPoly(p, m);
    poly = pc.difference(poly, [[[...bite, bite[0]]]]);
  }
  if (poly.length !== 1 || poly[0].length !== 1) throw new Error('profile split');
  return cleanRing(poly[0][0].slice(0, -1) as V2[]);
}

/** Drop repeated and collinear points. */
export function cleanRing(ring: V2[], tol = 0.02): V2[] {
  let pts = ring.filter((p, i) => Math.hypot(p[0] - ring[(i + 1) % ring.length][0], p[1] - ring[(i + 1) % ring.length][1]) > tol);
  let changed = true;
  while (changed && pts.length > 3) {
    changed = false;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[(i - 1 + pts.length) % pts.length], b = pts[i], c = pts[(i + 1) % pts.length];
      const cr = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if (Math.abs(cr) / Math.max(1e-9, Math.hypot(c[0] - a[0], c[1] - a[1])) < tol) { pts.splice(i, 1); changed = true; break; }
    }
  }
  return pts.map(([x, y]) => [Math.round(x * 1e3) / 1e3, Math.round(y * 1e3) / 1e3] as V2);
}

function randomMod(r: Rng, w: number, h: number): Mod {
  const k = r.pick(['corner', 'corner', 'notch', 'vee', 'step'] as const);
  const c = r.int(0, 3) as 0 | 1 | 2 | 3;
  if (k === 'corner') return { k, c, a: snap(w * r.real(0.2, 0.45), 1), b: snap(h * r.real(0.2, 0.5), 1) };
  if (k === 'step') return { k, c, a: snap(w * r.real(0.25, 0.45), 1), b: snap(h * r.real(0.25, 0.5), 1) };
  const edge = r.int(0, 3) as 0 | 1 | 2 | 3;
  const L = edge % 2 === 0 ? w : h, D = edge % 2 === 0 ? h : w;
  const ww = snap(L * r.real(0.2, 0.38), 1);
  return { k, edge, at: snap(r.real(ww / 2 + 3, L - ww / 2 - 3), 1), w: ww, d: snap(D * r.real(0.2, 0.4), 1) };
}

function profileDims(size: V3, axis: Axis): [number, number] {
  const [A, B, C] = size;
  return axis === 'x' ? [B, C] : axis === 'y' ? [A, C] : [A, B];
}

function randomProfile(r: Rng, size: V3, axis: Axis, nMods: number): Profile {
  const [w, h] = profileDims(size, axis);
  for (let t = 0; t < 30; t++) {
    const p: Profile = { w, h, mods: [] };
    for (let i = 0; i < nMods; i++) p.mods.push(randomMod(r, w, h));
    try {
      const poly = profilePolygon(p);
      const area = Math.abs(area2(poly)) / 2;
      if (area > 0.45 * w * h && area < 0.93 * w * h && minEdge(poly) >= APER_RULES.minEdge) return p;
    } catch { /* split; try again */ }
  }
  return { w, h, mods: [{ k: 'corner', c: 2, a: snap(w * 0.3, 1), b: snap(h * 0.3, 1) }] };
}

// ------------------------------------------------------------------ solid

export function objectSpec(o: AperObject): SolidSpec {
  const parts: SolidSpec[] = [];
  for (const ax of ['x', 'y', 'z'] as Axis[]) {
    const p = o.profiles[ax];
    if (!p) continue;
    const depth = ax === 'x' ? o.size[0] : ax === 'y' ? o.size[1] : o.size[2];
    parts.push({ kind: 'extrude', plane: PLANE[ax], profile: profilePolygon(p), depth });
  }
  let s: SolidSpec = parts.length === 0 ? { kind: 'box', size: o.size } : parts.length === 1 ? parts[0] : { kind: 'intersect', parts };
  if (parts.length && parts.length < 3) s = { kind: 'intersect', parts: [{ kind: 'box', size: o.size }, ...parts] };
  for (const b of o.bevels) {
    // Plane through the three points at distance a, b, c from the corner along the box edges.
    const [cx, cy, cz] = b.corner;
    const sx = cx === 0 ? 1 : -1, sy = cy === 0 ? 1 : -1, sz = cz === 0 ? 1 : -1;
    const P1: V3 = [cx + sx * b.a, cy, cz], P2: V3 = [cx, cy + sy * b.b, cz], P3: V3 = [cx, cy, cz + sz * b.c];
    const u: V3 = [P2[0] - P1[0], P2[1] - P1[1], P2[2] - P1[2]], v: V3 = [P3[0] - P1[0], P3[1] - P1[1], P3[2] - P1[2]];
    let n: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    // Point the normal toward the corner (the side that is removed).
    const toC: V3 = [cx - P1[0], cy - P1[1], cz - P1[2]];
    if (n[0] * toC[0] + n[1] * toC[1] + n[2] * toC[2] < 0) n = [-n[0], -n[1], -n[2]];
    s = { kind: 'slice', from: s, point: P1, normal: n };
  }
  return s;
}

// ------------------------------------------------------------------ 2D geometry

export const area2 = (poly: V2[]) => {
  let s = 0;
  for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; s += a[0] * b[1] - b[0] * a[1]; }
  return s;
};
const polyArea = (mp: pc.MultiPolygon) => mp.reduce((s, poly) => s + poly.reduce((t, ring, i) => t + (i === 0 ? 1 : -1) * Math.abs(area2(ring.slice(0, -1) as V2[])) / 2, 0), 0);
const asPc = (p: V2[]): pc.Polygon => [[...p, p[0]]];
const bbox = (p: V2[]) => {
  const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
};
const move = (p: V2[], dx: number, dy: number): V2[] => p.map(([x, y]) => [x + dx, y + dy]);

/** The 8 turns and flips of the plane. */
const D8: Array<(p: V2) => V2> = [
  ([x, y]) => [x, y], ([x, y]) => [-y, x], ([x, y]) => [-x, -y], ([x, y]) => [y, -x],
  ([x, y]) => [-x, y], ([x, y]) => [y, x], ([x, y]) => [x, -y], ([x, y]) => [-y, -x],
];

/** Does outline `s` fit inside opening `o` after some turn/flip and slide? */
export function fitsInside(s: V2[], o: V2[], slack = APER_RULES.fitSlack): boolean {
  const t0 = performance.now();
  try { return fitsInner(s, o, slack); } finally { APER_PROFILE.fits += performance.now() - t0; }
}
function fitsInner(s: V2[], o: V2[], slack: number): boolean {
  const ob = bbox(o), oa = Math.abs(area2(s)) / 2;
  if (oa > (Math.abs(area2(o)) / 2) * (1 + slack)) return false; // too much area to fit
  for (const T of D8) {
    const t = s.map(T);
    const tb = bbox(t);
    const fx = (ob.x1 - ob.x0) - (tb.x1 - tb.x0), fy = (ob.y1 - ob.y0) - (tb.y1 - tb.y0);
    if (fx < -0.05 || fy < -0.05) continue;
    const nx = fx < 0.05 ? 0 : Math.min(8, Math.ceil(fx / 0.5)), ny = fy < 0.05 ? 0 : Math.min(8, Math.ceil(fy / 0.5));
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) {
      const dx = ob.x0 - tb.x0 + (nx ? (fx * i) / nx : 0), dy = ob.y0 - tb.y0 + (ny ? (fy * j) / ny : 0);
      let out: number;
      // If the polygon library fails on awkward numbers, count it as fitting: the
      // opening is then rejected as a distractor, which is the safe side.
      try { out = polyArea(pc.difference(asPc(move(t, dx, dy)), asPc(o))); } catch { return true; }
      if (out <= slack * oa) return true;
    }
  }
  return false;
}

/** Smallest area difference between two outlines over turns/flips (centred boxes), as a fraction of a's area. */
export function shapeDistance(a: V2[], b: V2[]): number {
  const t0 = performance.now();
  try { return distInner(a, b); } finally { APER_PROFILE.dist += performance.now() - t0; }
}
function distInner(a: V2[], b: V2[]): number {
  const aa = Math.abs(area2(a)) / 2;
  const ab = bbox(a);
  const ac = move(a, -(ab.x0 + ab.x1) / 2, -(ab.y0 + ab.y1) / 2);
  let best = Infinity;
  for (const T of D8) {
    const t = b.map(T), tb = bbox(t);
    const tc = move(t, -(tb.x0 + tb.x1) / 2, -(tb.y0 + tb.y1) / 2);
    let x: number;
    try { x = polyArea(pc.xor(asPc(ac), asPc(tc))); } catch { return 0; } // safe side: "looks the same"
    best = Math.min(best, x / aa);
  }
  return best;
}

/** profile ∩ rest as one clean ring, or null if it splits. */
function intersectOutline(a: V2[], b: V2[]): V2[] | null {
  try {
    const mp = pc.intersection(asPc(a), asPc(b));
    if (mp.length !== 1 || mp[0].length !== 1) return null;
    return cleanRing(mp[0][0].slice(0, -1) as V2[]);
  } catch { return null; }
}

function scaleAbout(p: V2[], kx: number, ky: number): V2[] {
  const b = bbox(p), cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
  return p.map(([x, y]) => [cx + (x - cx) * kx, cy + (y - cy) * ky]);
}

export function outlineDrawing(o: V2[]): Drawing {
  const b = bbox(o);
  return { visible: [[...o, o[0]]], hidden: [], fills: [], bounds: { minX: b.x0, minY: b.y0, maxX: b.x1, maxY: b.y1 } };
}

// ------------------------------------------------------------------ generator

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x));

function outlines(o: AperObject, which: Axis[] = ['x', 'y', 'z']): Record<Axis, V2[]> | null {
  const t0 = performance.now();
  try { return outlinesInner(o, which); } finally { APER_PROFILE.outlines += performance.now() - t0; }
}
function outlinesInner(o: AperObject, which: Axis[]): Record<Axis, V2[]> | null {
  let shape: R.Shape3D;
  try { shape = buildSolid(objectSpec(o)); } catch { return null; }
  try {
    if ((shape as unknown as { solids: unknown[] }).solids.length !== 1) return null;
    const out = {} as Record<Axis, V2[]>;
    for (const ax of which) {
      const rings = silhouette(shape, frameFor(AXIS_VIEW[ax], true));
      if (rings.length !== 1) return null;
      out[ax] = cleanRing(rings[0]);
    }
    return out;
  } finally { shape.delete(); }
}

function randomObject(r: Rng, level: 1 | 2 | 3): AperObject {
  const L = APER_LEVELS[level];
  const size: V3 = [snap(r.real(36, 60), 2), snap(r.real(26, 46), 2), snap(r.real(26, 46), 2)];
  const axes = r.shuffle(['x', 'y', 'z'] as Axis[]).slice(0, r.int(L.profiles[0], L.profiles[1]));
  const o: AperObject = { size, profiles: {}, bevels: [] };
  for (const ax of axes) o.profiles[ax] = randomProfile(r, size, ax, r.int(L.mods[0], L.mods[1]));
  return o;
}

/** Bevel a top corner that faces the viewer. */
function randomBevel(r: Rng, o: AperObject, az: number): Bevel {
  const [A, B, C] = o.size;
  const corner: V3 = [az > 0 ? A : 0, 0, C];
  return { corner, a: snap(A * r.real(0.2, 0.4), 1), b: snap(B * r.real(0.25, 0.5), 1), c: snap(C * r.real(0.2, 0.4), 1) };
}

/**
 * Change the profile along `axis` (2D only). The object's outline along an axis is
 * profile ∩ (outline of everything else), so a changed profile gives the outline of a
 * near-miss object without building it in 3D.
 */
function mutate(r: Rng, o: AperObject, axis: Axis): { o: AperObject; why: string } | null {
  const q = clone(o);
  const ax = axis;
  if (!q.profiles[ax] || !q.profiles[ax]!.mods.length) {
    const [w, h] = profileDims(q.size, ax);
    q.profiles[ax] = { w, h, mods: [randomMod(r, w, h)] };
    return { o: q, why: 'has an extra cut the object does not have' };
  }
  const p = q.profiles[ax]!;
  const i = r.int(0, p.mods.length - 1);
  const m = p.mods[i];
  const op = r.int(0, 3);
  if (op === 0 && (m.k === 'notch' || m.k === 'vee')) {
    const L = m.edge % 2 === 0 ? p.w : p.h;
    m.at = snap(Math.min(L - m.w / 2 - 2, Math.max(m.w / 2 + 2, m.at + (r.chance(0.5) ? 1 : -1) * L * r.real(0.2, 0.35))), 1);
    return { o: q, why: 'has the notch in the wrong place' };
  }
  if (op === 1) {
    if (m.k === 'notch' || m.k === 'vee') m.d = snap(m.d * (r.chance(0.5) ? 0.5 : 1.6), 1);
    else { m.a = snap(m.a * (r.chance(0.5) ? 0.55 : 1.5), 1); }
    return { o: q, why: m.k === 'corner' ? 'has a cut corner of the wrong size' : m.k === 'step' ? 'has a step of the wrong size' : 'has a notch of the wrong depth' };
  }
  if (op === 2 && (m.k === 'corner' || m.k === 'step')) {
    m.c = ((m.c + (r.chance(0.5) ? 1 : 3)) % 4) as 0 | 1 | 2 | 3;
    return { o: q, why: m.k === 'corner' ? 'has the cut on the wrong corner' : 'has the step on the wrong corner' };
  }
  if (op === 3 && (m.k === 'notch' || m.k === 'vee')) {
    p.mods[i] = { ...m, k: m.k === 'notch' ? 'vee' : 'notch' };
    return { o: q, why: m.k === 'notch' ? 'has a V-shaped notch where the object has a square one' : 'has a square notch where the object has a V-shaped one' };
  }
  // Add an extra feature.
  p.mods.push(randomMod(r, p.w, p.h));
  return { o: q, why: 'has an extra cut the object does not have' };
}

export function generateApertures(seed: string, level: 1 | 2 | 3): AperResult {
  const r = rng(seed);
  const L = APER_LEVELS[level];
  for (let attempt = 0; attempt < 80; attempt++) {
    APER_PROFILE.attempts++;
    const o = randomObject(r, level);
    const az = (r.chance(0.5) ? 1 : -1) * r.real(25, 62);
    const view = { azimuth: Math.round(az), elevation: Math.round(r.real(18, 36)) };
    const nb = r.int(L.bevels[0], L.bevels[1]);
    if (nb > 0) o.bevels.push(randomBevel(r, o, az));
    const sil = outlines(o);
    if (!sil) continue;
    const silList = Object.values(sil);
    // The answer is an irregular outline (not just the bounding rectangle) that looks
    // different from the outlines along the other two axes.
    const fill = (p: V2[]) => { const b = bbox(p); return Math.abs(area2(p)) / 2 / ((b.x1 - b.x0) * (b.y1 - b.y0)); };
    const axes = (['x', 'y', 'z'] as Axis[]).filter((a) => fill(sil[a]) < 0.9
      && (['x', 'y', 'z'] as Axis[]).every((b) => b === a || shapeDistance(sil[a], sil[b]) >= APER_RULES.minDistinct));
    if (!axes.length || silList.some((p) => minEdge(p) < APER_RULES.minEdge * 0.8)) continue;
    const axis = r.pick(axes);
    const truth = sil[axis];
    // Outline of everything except the profile along `axis` (see mutate).
    const restObj = clone(o);
    delete restObj.profiles[axis];
    const restSil = outlines(restObj, [axis]);
    if (!restSil) continue;
    const rest = restSil[axis];
    const own = o.profiles[axis] ? profilePolygon(o.profiles[axis]!) : rect(...profileDims(o.size, axis));
    const check2d = intersectOutline(own, rest);
    if (!check2d || shapeDistance(truth, check2d) > 0.01) continue;
    if (!fitsInside(truth, truth)) continue; // sanity: the outline fits itself
    const opts: Array<{ outline: V2[]; why: string }> = [];
    const accept = (outline: V2[], why: string) => {
      if (opts.length === 4) return;
      if (silList.some((s) => fitsInside(s, outline))) return;            // object would pass: not a distractor
      if (shapeDistance(truth, outline) < APER_RULES.minDistinct) return;  // too close to the answer to see
      if (opts.some((p) => shapeDistance(p.outline, outline) < APER_RULES.minDistinct)) return;
      if (minEdge(outline) < APER_RULES.minEdge * 0.8) return;
      opts.push({ outline, why });
      used.add(why);
    };
    const kinds = r.shuffle([...L.kinds, ...L.kinds, 'alter', 'alter', 'alter']);
    const used = new Set<string>();
    for (const kind of kinds) {
      if (opts.length === 4) break;
      // At most one "too small" and one "too narrow": the rest change the shape.
      if ((kind === 'small' && used.has('is the right shape but too small')) || (kind === 'squash' && used.has('is the right shape but too narrow in one direction'))) continue;
      if (kind === 'small') {
        const k = r.real(L.small[0], L.small[1]);
        accept(scaleAbout(truth, k, k), 'is the right shape but too small');
      } else if (kind === 'squash') {
        const k = r.real(L.small[0], L.small[1]);
        accept(r.chance(0.5) ? scaleAbout(truth, k, 1) : scaleAbout(truth, 1, k), 'is the right shape but too narrow in one direction');
      } else {
        const m = mutate(r, o, axis);
        if (!m) continue;
        let poly: V2[];
        try { poly = profilePolygon(m.o.profiles[axis]!); } catch { continue; }
        const out = intersectOutline(poly, rest);
        if (out) accept(out, m.why);
      }
    }
    if (opts.length < 4) continue;
    const answer = r.int(0, 4);
    const order = r.shuffle(opts);
    const choices: AperChoice[] = [];
    for (let i = 0, k = 0; i < 5; i++) choices.push(i === answer ? { outline: truth, why: '' } : order[k++]);
    const fits = choices.map((c) => silList.some((s) => fitsInside(s, c.outline)));
    if (fits.filter(Boolean).length !== 1 || !fits[answer]) continue;
    let minDistinct = Infinity;
    for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) minDistinct = Math.min(minDistinct, shapeDistance(choices[i].outline, choices[j].outline));
    // Drawing: line art at the chosen angle, no hidden lines.
    let shape: R.Shape3D;
    try { shape = buildSolid(objectSpec(o)); } catch { continue; }
    const obj = projectSolid(shape, view, { hidden: false });
    shape.delete();
    // Readability: no clutter of tiny facets (thin fins, slivers where cuts meet).
    const maxDim = Math.max(...o.size);
    const short = obj.visible.filter((l) => l.length === 2 && Math.hypot(l[1][0] - l[0][0], l[1][1] - l[0][1]) < APER_RULES.shortEdge * maxDim).length;
    if (short > APER_RULES.maxShortEdges) continue;
    const openings = choices.map((c) => outlineDrawing(c.outline));
    return {
      data: { level, object: o, view, axis, choices, answer },
      drawings: { object: obj, openings, scale: 0 },
      check: { fits, minArea: Math.min(...choices.map((c) => Math.abs(area2(c.outline)) / 2)), minDistinct },
    };
  }
  throw new Error(`apertures generator: no valid item for seed ${seed}`);
}

export const APER_TEXT = {
  dir: { x: 'from the side (end on)', y: 'from the front', z: 'from the top' } as Record<Axis, string>,
};
export type { ViewSpec };
