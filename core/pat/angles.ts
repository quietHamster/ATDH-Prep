// Angle Discrimination (Angle Ranking) generator, version v1 (Phase 5).
//
// Four thin angles, each in its own panel, with unequal arm lengths and random turns.
// The student ranks them from smallest to largest; choices read like "2-3-4-1".
// Data only: render/pat-items.ts draws the panels.
//
// Checker: the angles are measured again from the drawn arm end points, the true order
// is recomputed from those measurements, and exactly one choice must equal it. Every gap
// between neighbouring angles must be at least the level's minimum, and the arm lengths
// must not give the order away (ranking by arm length never equals the answer).
import { rng } from '../rng';
import type { Level } from './ids';

export const ANGLE_GEN = 'angle';
export const ANGLE_VERSION = 'v1';

export const ANGLE_RULES = {
  choices: 4,
  angles: 4,
  /** Shortest arm / longest arm of one angle must be at most this (unequal arms). */
  maxArmRatio: 0.82,
  /** Arm lengths in drawing units (panel is PANEL.w x PANEL.h). */
  arm: [42, 96] as const,
  /** Smallest and largest angle used, degrees. */
  range: [12, 150] as const,
};

/** Hand-set difficulty: gap between neighbouring angles (degrees) and distractor style. */
export const ANGLE_LEVELS: Record<Level, { gap: [number, number]; adjacentOnly: boolean }> = {
  1: { gap: [4, 6], adjacentOnly: false },
  2: { gap: [2.5, 4], adjacentOnly: false },
  3: { gap: [1.5, 2.5], adjacentOnly: true },
};

export const ANGLE_PANEL = { w: 130, h: 120, pad: 10 };

type P = [number, number];
export interface AngleFigure {
  /** Degrees, as generated. */
  degrees: number;
  vertex: P;
  /** End points of the two arms (panel units, y down). */
  arms: [P, P];
}
export interface AngleChoice { order: number[]; label: string; why: string }
export interface AngleData {
  level: Level;
  angles: AngleFigure[];
  choices: AngleChoice[];
  answer: number;
}
export interface AngleCheck { measured: number[]; trueOrder: number[]; minGap: number; matches: boolean[] }
export interface AngleResult { data: AngleData; check: AngleCheck }

const rad = (d: number) => (d * Math.PI) / 180;
const label = (order: number[]) => order.map((i) => i + 1).join('-');

/** Measure an angle from its drawing (degrees, 0-180). */
export function measure(a: AngleFigure): number {
  const [v, [p, q]] = [a.vertex, a.arms];
  const u = [p[0] - v[0], p[1] - v[1]], w = [q[0] - v[0], q[1] - v[1]];
  const c = (u[0] * w[0] + u[1] * w[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(w[0], w[1]));
  return (Math.acos(Math.max(-1, Math.min(1, c))) * 180) / Math.PI;
}

export function checkAngles(d: AngleData): AngleCheck {
  const measured = d.angles.map(measure);
  const trueOrder = [0, 1, 2, 3].sort((i, j) => measured[i] - measured[j]);
  const s = trueOrder.map((i) => measured[i]);
  const minGap = Math.min(s[1] - s[0], s[2] - s[1], s[3] - s[2]);
  const key = label(trueOrder);
  return { measured, trueOrder, minGap, matches: d.choices.map((c) => label(c.order) === key) };
}

/** Lay out one angle with its vertex placed so both arms fit the panel. */
function placeAngle(deg: number, a1: number, a2: number, phi: number): AngleFigure | null {
  const e1: P = [a1 * Math.cos(phi), -a1 * Math.sin(phi)];
  const e2: P = [a2 * Math.cos(phi + rad(deg)), -a2 * Math.sin(phi + rad(deg))];
  const xs = [0, e1[0], e2[0]], ys = [0, e1[1], e2[1]];
  const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
  const { w: W, h: H, pad } = ANGLE_PANEL;
  if (w > W - 2 * pad || h > H - 2 * pad) return null;
  const ox = (W - w) / 2 - Math.min(...xs), oy = (H - h) / 2 - Math.min(...ys);
  const r = (p: P): P => [Math.round((p[0] + ox) * 100) / 100, Math.round((p[1] + oy) * 100) / 100];
  return { degrees: deg, vertex: r([0, 0]), arms: [r(e1), r(e2)] };
}

/** Wrong rankings: swap neighbours (the usual slip) and, on easier levels, other near misses. */
function distractors(order: number[], adjacentOnly: boolean, pick: <T>(a: T[]) => T[]): number[][] {
  const swap = (o: number[], i: number, j: number) => { const x = o.slice(); [x[i], x[j]] = [x[j], x[i]]; return x; };
  const adjacent = [swap(order, 0, 1), swap(order, 1, 2), swap(order, 2, 3)];
  if (adjacentOnly) return adjacent;
  const others = [swap(order, 0, 2), swap(order, 1, 3), [order[1], order[2], order[0], order[3]], [order[0], order[2], order[3], order[1]], order.slice().reverse()];
  return [...pick(adjacent).slice(0, 2), pick(others)[0]];
}

export function generateAngles(seed: string, level: Level): AngleResult {
  const r = rng(seed);
  const cfg = ANGLE_LEVELS[level];
  for (let tries = 0; tries < 200; tries++) {
    const gaps = [0, 1, 2].map(() => Math.round(r.real(cfg.gap[0], cfg.gap[1]) * 10) / 10);
    const span = gaps.reduce((a, b) => a + b, 0);
    const base = Math.round(r.real(ANGLE_RULES.range[0], ANGLE_RULES.range[1] - span) * 10) / 10;
    const sizes = [base, base + gaps[0], base + gaps[0] + gaps[1], base + span].map((v) => Math.round(v * 10) / 10);
    const assign = r.shuffle(sizes); // panel i shows assign[i]
    const angles: AngleFigure[] = [];
    for (const deg of assign) {
      let fig: AngleFigure | null = null;
      for (let t = 0; t < 40 && !fig; t++) {
        const long = r.real(ANGLE_RULES.arm[0] + 18, ANGLE_RULES.arm[1]);
        const short = r.real(ANGLE_RULES.arm[0], long * ANGLE_RULES.maxArmRatio);
        const [a1, a2] = r.chance(0.5) ? [long, short] : [short, long];
        fig = placeAngle(deg, a1, a2, r.real(0, 2 * Math.PI));
      }
      if (!fig) break;
      angles.push(fig);
    }
    if (angles.length < 4) continue;
    const order = [0, 1, 2, 3].sort((i, j) => assign[i] - assign[j]);
    // Arm lengths must not give the order away.
    const armLen = (a: AngleFigure, k: number) => Math.hypot(a.arms[k][0] - a.vertex[0], a.arms[k][1] - a.vertex[1]);
    const byLong = [0, 1, 2, 3].sort((i, j) => Math.max(armLen(angles[i], 0), armLen(angles[i], 1)) - Math.max(armLen(angles[j], 0), armLen(angles[j], 1)));
    const byShort = [0, 1, 2, 3].sort((i, j) => Math.min(armLen(angles[i], 0), armLen(angles[i], 1)) - Math.min(armLen(angles[j], 0), armLen(angles[j], 1)));
    if (label(byLong) === label(order) || label(byShort) === label(order)) continue;
    const ds = distractors(order, cfg.adjacentOnly, (a) => r.shuffle(a));
    const all = [{ order, why: '' }, ...ds.map((o) => ({ order: o, why: '' }))];
    if (new Set(all.map((c) => label(c.order))).size !== 4) continue;
    const perm = r.shuffle([0, 1, 2, 3]);
    const choices: AngleChoice[] = perm.map((i) => {
      const o = all[i].order;
      let why = '';
      if (i > 0) {
        // Name the first pair that is out of order.
        const k = o.findIndex((x, j) => x !== order[j]);
        const a = o[k], b = order[k];
        why = `ranks angle ${a + 1} (${assign[a].toFixed(1)}°) before the smaller angle ${b + 1} (${assign[b].toFixed(1)}°)`;
      }
      return { order: o, label: label(o), why };
    });
    const data: AngleData = { level, angles, choices, answer: perm.indexOf(0) };
    const check = checkAngles(data);
    // Drawing is rounded to 0.01 units; measured angles still give the same order.
    if (check.matches.filter(Boolean).length !== 1 || !check.matches[data.answer]) continue;
    if (check.minGap < cfg.gap[0] - 0.2) continue;
    return { data, check };
  }
  throw new Error(`angle generator gave up on ${seed}`);
}
