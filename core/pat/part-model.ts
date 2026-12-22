// Machined-part model for View Recognition: a base block plus a list of features.
// Plain data, so a generator can mutate one feature to make a near-miss distractor
// and rebuild the SolidSpec. Original shapes only; nothing is taken from ADA items.
//
// World: X right (width W), Y depth (D, away from the viewer), Z up (height H).
import type { SolidSpec, V2, V3 } from '../../geometry/types';
import { snap, type Rng } from '../rng';

export type BaseKind = 'box' | 'step' | 'channel' | 'taper' | 'roundEnd' | 'wedge';

export interface Base {
  kind: BaseKind;
  W: number; D: number; H: number;
  /** step: x where the high part starts and the low height. channel: slot x range and floor. taper/wedge: low height. */
  a?: number; b?: number; c?: number;
}

export type Feature =
  | { t: 'vhole'; x: number; y: number; r: number; depth: number | null }
  | { t: 'cbore'; x: number; y: number; r: number; R: number; depth: number }
  | { t: 'yhole'; x: number; z: number; r: number }
  | { t: 'xhole'; y: number; z: number; r: number }
  | { t: 'boss'; x: number; y: number; r: number; h: number; r2: number }
  | { t: 'notch'; x0: number; x1: number; y0: number; y1: number; z0: number }
  | { t: 'slot'; x: number; y: number; len: number; r: number }
  | { t: 'chamfer'; side: 'front' | 'back' | 'left' | 'right'; s: number };

export interface Part { base: Base; features: Feature[] }

export const CURVED = new Set<Feature['t']>(['vhole', 'cbore', 'yhole', 'xhole', 'boss', 'slot']);

/** Height of the base top at (x, y). */
export function topAt(b: Base, x: number, _y: number): number {
  switch (b.kind) {
    case 'step': return x >= b.a! ? b.H : b.b!;
    case 'channel': return x > b.a! && x < b.b! ? b.c! : b.H;
    case 'taper': {
      const run = b.a!;
      const d = Math.min(x, b.W - x);
      return d >= run ? b.H : b.c! + (b.H - b.c!) * (d / run);
    }
    case 'wedge': return b.c! + (b.H - b.c!) * (1 - x / b.W);
    default: return b.H;
  }
}

/** Does a circle of radius r at (x, y) stay inside the base outline seen from above (with a 3 unit wall)? */
export function insideXY(b: Base, x: number, y: number, r: number): boolean {
  if (y - r < 3 || y + r > b.D - 3 || x - r < 3) return false;
  if (b.kind === 'roundEnd' && x > b.W) return Math.hypot(x - b.W, y - b.D / 2) + r + 3 <= b.D / 2;
  return x + r <= maxX(b) - 3;
}

/** Is (x, y) on a flat part of the top at full height of its region? Used to place bosses. */
function flatTop(b: Base, x: number, r: number): boolean {
  if (b.kind === 'taper') return x - r >= b.a! && x + r <= b.W - b.a!;
  if (b.kind === 'wedge') return false;
  if (x - r < 0 || x + r > maxX(b)) return false;
  if (b.kind === 'step') return x - r >= b.a! || x + r <= b.a!;
  if (b.kind === 'channel') return x + r <= b.a! || x - r >= b.b! || (x - r >= b.a! && x + r <= b.b!);
  return true;
}

function baseSpec(b: Base): SolidSpec {
  const { W, D, H } = b;
  switch (b.kind) {
    case 'box': return { kind: 'box', size: [W, D, H] };
    case 'step':
      return { kind: 'extrude', plane: 'XZ', depth: D, profile: [[0, 0], [W, 0], [W, H], [b.a!, H], [b.a!, b.b!], [0, b.b!]] };
    case 'channel':
      return { kind: 'extrude', plane: 'XZ', depth: D, profile: [[0, 0], [W, 0], [W, H], [b.b!, H], [b.b!, b.c!], [b.a!, b.c!], [b.a!, H], [0, H]] };
    case 'taper':
      return { kind: 'extrude', plane: 'XZ', depth: D, profile: [[0, 0], [W, 0], [W, b.c!], [W - b.a!, H], [b.a!, H], [0, b.c!]] };
    case 'wedge':
      return { kind: 'extrude', plane: 'XZ', depth: D, profile: [[0, 0], [W, 0], [W, b.c!], [0, H]] };
    case 'roundEnd':
      return { kind: 'union', parts: [{ kind: 'box', size: [W, D, H] }, { kind: 'cylinder', radius: D / 2, height: H, base: [W, D / 2, 0], axis: [0, 0, 1] }] };
  }
}

/** Right edge of material (roundEnd sticks out past W). */
export const maxX = (b: Base) => (b.kind === 'roundEnd' ? b.W + b.D / 2 : b.W);

function featureSpec(p: Part, f: Feature): { add?: SolidSpec; cut?: SolidSpec; slice?: { point: V3; normal: V3 } } {
  const b = p.base;
  const big = 4 * (maxX(b) + b.D + b.H);
  switch (f.t) {
    case 'vhole': {
      const top = topAt(b, f.x, f.y);
      const z0 = f.depth == null ? -5 : top - f.depth;
      return { cut: { kind: 'cylinder', radius: f.r, height: top + 10 - z0 + b.H, base: [f.x, f.y, z0], axis: [0, 0, 1] } };
    }
    case 'cbore': {
      const top = topAt(b, f.x, f.y);
      return { cut: { kind: 'union', parts: [
        { kind: 'cylinder', radius: f.r, height: b.H * 3, base: [f.x, f.y, -5], axis: [0, 0, 1] },
        { kind: 'cylinder', radius: f.R, height: f.depth + b.H, base: [f.x, f.y, top - f.depth], axis: [0, 0, 1] },
      ] } };
    }
    case 'yhole': return { cut: { kind: 'cylinder', radius: f.r, height: b.D + 10, base: [f.x, -5, f.z], axis: [0, 1, 0] } };
    case 'xhole': return { cut: { kind: 'cylinder', radius: f.r, height: maxX(b) + 10, base: [-5, f.y, f.z], axis: [1, 0, 0] } };
    case 'boss': {
      const z = topAt(b, f.x, f.y);
      // Sink the boss 0.5 into the block so the union is clean.
      return f.r2 < f.r - 1e-6
        ? { add: { kind: 'frustum', r1: f.r, r2: f.r2, height: f.h + 0.5, base: [f.x, f.y, z - 0.5], axis: [0, 0, 1] } }
        : { add: { kind: 'cylinder', radius: f.r, height: f.h + 0.5, base: [f.x, f.y, z - 0.5], axis: [0, 0, 1] } };
    }
    case 'notch':
      return { cut: { kind: 'box', size: [f.x1 - f.x0, f.y1 - f.y0, big], at: [f.x0, f.y0, f.z0] } };
    case 'slot': {
      const h = b.H * 3;
      return { cut: { kind: 'union', parts: [
        { kind: 'box', size: [f.len, 2 * f.r, h], at: [f.x - f.len / 2, f.y - f.r, -5] },
        { kind: 'cylinder', radius: f.r, height: h, base: [f.x - f.len / 2, f.y, -5], axis: [0, 0, 1] },
        { kind: 'cylinder', radius: f.r, height: h, base: [f.x + f.len / 2, f.y, -5], axis: [0, 0, 1] },
      ] } };
    }
    case 'chamfer': {
      // 45 degree bevel along one top edge of the main block.
      const s = f.s, H = b.H, W = maxX(b), D = b.D;
      const P: Record<typeof f.side, { point: V3; normal: V3 }> = {
        front: { point: [0, s, H], normal: [0, -1, 1] },
        back: { point: [0, D - s, H], normal: [0, 1, 1] },
        left: { point: [s, 0, H], normal: [-1, 0, 1] },
        right: { point: [W - s, 0, H], normal: [1, 0, 1] },
      };
      return { slice: P[f.side] };
    }
  }
}

export function partSpec(p: Part): SolidSpec {
  let s: SolidSpec = baseSpec(p.base);
  // Chamfers first (they shape the block), then added bosses, then all cuts.
  for (const f of p.features) {
    const fs = featureSpec(p, f);
    if (fs.slice) s = { kind: 'slice', from: s, ...fs.slice };
  }
  const adds = p.features.map((f) => featureSpec(p, f).add).filter((x): x is SolidSpec => !!x);
  if (adds.length) s = { kind: 'union', parts: [s, ...adds] };
  const cuts = p.features.map((f) => featureSpec(p, f).cut).filter((x): x is SolidSpec => !!x);
  if (cuts.length) s = { kind: 'cut', from: s, remove: cuts };
  return s;
}

// ---------------------------------------------------------------- random parts

export function randomBase(r: Rng, level: number): Base {
  const kinds: BaseKind[] = level === 1 ? ['box', 'box', 'roundEnd', 'step'] : ['box', 'step', 'channel', 'taper', 'roundEnd', 'wedge'];
  const kind = r.pick(kinds);
  const W = snap(r.real(56, 80), 2), D = snap(r.real(30, 46), 2), H = snap(r.real(18, 32), 2);
  const b: Base = { kind, W, D, H };
  if (kind === 'step') { b.a = snap(W * r.real(0.35, 0.6), 2); b.b = snap(H * r.real(0.35, 0.55), 2); }
  if (kind === 'channel') { const w = snap(W * r.real(0.22, 0.34), 2); b.a = snap((W - w) / 2, 1); b.b = b.a + w; b.c = snap(H * r.real(0.3, 0.5), 2); }
  if (kind === 'taper') { b.a = snap(W * r.real(0.15, 0.25), 2); b.c = snap(H * r.real(0.35, 0.6), 2); }
  if (kind === 'wedge') { b.c = snap(H * r.real(0.35, 0.6), 2); }
  if (kind === 'roundEnd') { b.W = snap(W * 0.75, 2); }
  return b;
}

/** Feature types allowed per level (hand-set difficulty). */
const LEVEL_FEATURES: Record<number, Feature['t'][]> = {
  1: ['vhole', 'boss', 'yhole', 'notch'],
  2: ['vhole', 'boss', 'yhole', 'xhole', 'notch', 'slot', 'chamfer', 'cbore'],
  3: ['vhole', 'boss', 'yhole', 'xhole', 'notch', 'slot', 'chamfer', 'cbore'],
};

export function randomFeature(r: Rng, p: Part, level: number, only?: Feature['t']): Feature | null {
  const b = p.base, W = maxX(b), D = b.D, H = b.H;
  const t = only ?? r.pick(LEVEL_FEATURES[level]);
  const m = 4; // margin from edges
  const x = () => snap(r.real(m + 6, W - m - 6), 1);
  const y = () => snap(r.real(m + 6, D - m - 6), 1);
  switch (t) {
    case 'vhole': {
      const rr = snap(r.real(3, 7), 0.5);
      const xx = x(), yy = y();
      const top = topAt(b, xx, yy);
      if (b.kind !== 'wedge' && !flatTop(b, xx, rr + 1)) return null;
      if (!insideXY(b, xx, yy, rr + 1)) return null;
      const blind = level >= 2 && b.kind !== 'wedge' && r.chance(0.3) ? snap(top * r.real(0.4, 0.7), 1) : null;
      return { t: 'vhole', x: xx, y: yy, r: rr, depth: blind };
    }
    case 'cbore': {
      const rr = snap(r.real(3, 5), 0.5);
      const xx = x(), yy = y();
      if (!flatTop(b, xx, rr + 5)) return null;
      if (!insideXY(b, xx, yy, rr + 5)) return null;
      return { t: 'cbore', x: xx, y: yy, r: rr, R: rr + snap(r.real(2.5, 4), 0.5), depth: snap(topAt(b, xx, yy) * r.real(0.25, 0.45), 1) };
    }
    case 'yhole': {
      const rr = snap(r.real(3, 6), 0.5);
      const xx = x();
      // Lowest top over the hole's width (a hole must not straddle a step or a slope).
      const top = Math.min(...[-1, -0.5, 0, 0.5, 1].map((k) => topAt(b, xx + k * (rr + 3), 0)));
      if (top < 2 * rr + 6) return null;
      return { t: 'yhole', x: xx, z: snap(r.real(rr + 3, top - rr - 3), 1), r: rr };
    }
    case 'xhole': {
      const rr = snap(r.real(3, 5.5), 0.5);
      const minTop = Math.min(...[0.02, 0.25, 0.5, 0.75, 0.98].map((k) => topAt(b, W * k, 0)));
      if (minTop < 2 * rr + 6) return null;
      return { t: 'xhole', y: y(), z: snap(r.real(rr + 3, minTop - rr - 3), 1), r: rr };
    }
    case 'boss': {
      const rr = snap(r.real(5, 10), 1);
      const xx = snap(r.real(rr + 3, W - rr - 3), 1), yy = snap(r.real(rr + 3, D - rr - 3), 1);
      if (!flatTop(b, xx, rr) || !insideXY(b, xx, yy, rr - 1)) return null;
      const cone = level >= 2 && r.chance(0.45);
      return { t: 'boss', x: xx, y: yy, r: rr, h: snap(r.real(6, 14), 1), r2: cone ? snap(rr * r.real(0.4, 0.7), 0.5) : rr };
    }
    case 'notch': {
      // A rectangular step cut from one top edge or corner.
      const w = snap(W * r.real(0.2, 0.4), 1), d = snap(D * r.real(0.3, 0.55), 1);
      const z0 = snap(H * r.real(0.4, 0.75), 1);
      const atLeft = b.kind === 'roundEnd' || r.chance(0.5), atFront = r.chance(0.5), full = r.chance(0.35);
      const x0 = atLeft ? -5 : W - w, x1 = atLeft ? w : W + 5;
      const y0 = full ? -5 : atFront ? -5 : D - d, y1 = full ? D + 5 : atFront ? d : D + 5;
      return { t: 'notch', x0, x1, y0, y1, z0 };
    }
    case 'slot': {
      const rr = snap(r.real(3, 5), 0.5), len = snap(r.real(10, 20), 1);
      const xx = snap(r.real(len / 2 + rr + 5, W - len / 2 - rr - 5), 1), yy = snap(r.real(rr + 6, D - rr - 6), 1);
      if (!insideXY(b, xx - len / 2, yy, rr + 2) || !insideXY(b, xx + len / 2, yy, rr + 2)) return null;
      return { t: 'slot', x: xx, y: yy, len, r: rr };
    }
    case 'chamfer':
      if (b.kind !== 'box') return null;
      return { t: 'chamfer', side: r.pick(['front', 'back', 'left', 'right'] as const), s: snap(Math.min(H, D) * r.real(0.25, 0.4), 1) };
  }
}

/** XY footprint of a feature on the top (for notch/chamfer clashes), or null. */
function footprint(f: Feature): { x0: number; x1: number; y0: number; y1: number } | null {
  switch (f.t) {
    case 'vhole': case 'boss': return { x0: f.x - f.r, x1: f.x + f.r, y0: f.y - f.r, y1: f.y + f.r };
    case 'cbore': return { x0: f.x - f.R, x1: f.x + f.R, y0: f.y - f.R, y1: f.y + f.R };
    case 'slot': return { x0: f.x - f.len / 2 - f.r, x1: f.x + f.len / 2 + f.r, y0: f.y - f.r, y1: f.y + f.r };
    default: return null;
  }
}

/** Do two features crowd each other (keeps drawings readable and solids in one piece)? */
export function clash(a: Feature, b: Feature, p: Part): boolean {
  if (a.t === b.t && (a.t === 'notch' || a.t === 'chamfer')) return true;
  const W = maxX(p.base), D = p.base.D, H = p.base.H, g = 4;
  for (const [u, v] of [[a, b], [b, a]] as const) {
    if (u.t === 'notch') {
      const fp = footprint(v);
      if (fp && fp.x1 > u.x0 - g && fp.x0 < u.x1 + g && fp.y1 > u.y0 - g && fp.y0 < u.y1 + g) return true;
      if (v.t === 'yhole' && v.x + v.r > u.x0 - g && v.x - v.r < u.x1 + g && v.z + v.r > u.z0 - g) return true;
      if (v.t === 'xhole' && v.y + v.r > u.y0 - g && v.y - v.r < u.y1 + g && v.z + v.r > u.z0 - g) return true;
      if (v.t === 'chamfer') return true;
    }
    if (u.t === 'chamfer') {
      const fp = footprint(v);
      const band = u.s + g;
      if (fp && ((u.side === 'front' && fp.y0 < band) || (u.side === 'back' && fp.y1 > D - band)
        || (u.side === 'left' && fp.x0 < band) || (u.side === 'right' && fp.x1 > W - band))) return true;
      if ((v.t === 'yhole' || v.t === 'xhole') && v.z + v.r > H - band) return true;
    }
  }
  const pos = (f: Feature): { x?: number; y?: number; z?: number; r: number } | null => {
    switch (f.t) {
      case 'vhole': case 'boss': return { x: f.x, y: f.y, r: f.r + 3 };
      case 'cbore': return { x: f.x, y: f.y, r: f.R + 3 };
      case 'slot': return { x: f.x, y: f.y, r: f.len / 2 + f.r + 3 };
      case 'yhole': return { x: f.x, z: f.z, r: f.r + 3 };
      case 'xhole': return { y: f.y, z: f.z, r: f.r + 3 };
      default: return null;
    }
  };
  const A = pos(a), B = pos(b);
  if (!A || !B) return false;
  let d2 = 0, shared = 0;
  for (const k of ['x', 'y', 'z'] as const) {
    if (A[k] !== undefined && B[k] !== undefined) { d2 += (A[k]! - B[k]!) ** 2; shared++; }
  }
  if (shared === 0) return false;
  // Holes in different directions may cross; keep them apart along their shared axes.
  return Math.sqrt(d2) < A.r + B.r;
}

export function featureText(f: Feature): string {
  switch (f.t) {
    case 'vhole': return f.depth == null ? 'a vertical hole' : 'a blind (not through) vertical hole';
    case 'cbore': return 'a counterbored hole';
    case 'yhole': return 'a hole running front to back';
    case 'xhole': return 'a hole running side to side';
    case 'boss': return f.r2 < f.r ? 'a tapered (cone-shaped) boss' : 'a round boss';
    case 'notch': return 'a rectangular notch';
    case 'slot': return 'a rounded slot';
    case 'chamfer': return 'a beveled edge';
  }
}

export const sizeOf = (p: Part): V3 => [maxX(p.base), p.base.D, p.base.H];
export type { V2 };
