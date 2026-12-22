// View Recognition generator, version v1 (Phase 4).
//
// Two of the Top / Front / End views of a machined part are shown in the official cross
// layout; the student picks the missing one from 4 choices. Distractors are the same view
// of a near-miss part (one feature moved, resized, removed, added, ...) or the view from the
// opposite side. The checker proves exactly one choice can be the missing view:
//   - the correct choice is the true projection;
//   - every distractor's corner / curve-extreme positions along the axes it shares with
//     the shown views differ from the true view's (orthographic alignment), by a clear margin;
//   - all choices differ visibly from each other (line-by-line ink comparison).
import type { Drawing, ViewSpec } from '../../geometry/types';
import { drawViews, drawSolid } from '../../geometry/index';
import { coordGap, featureCoords, lineDiff } from '../../render/compare';
import { rng, snap, type Rng } from '../rng';
import {
  CURVED, clash, featureText, insideXY, maxX, partSpec, randomBase, randomFeature, topAt,
  type Feature, type Part,
} from './part-model';

export const VIEW_GEN = 'view';
export const VIEW_VERSION = 'v1';
export type Asked = 'top' | 'front' | 'end';

export interface ViewChoice { part: Part; view: ViewSpec; why: string }
export interface ViewItemData {
  level: number;
  part: Part;
  asked: Asked;
  choices: ViewChoice[];
  answer: number;
}
export interface ViewDrawings { shown: Record<Asked, Drawing>; choices: Drawing[]; choiceScale: number }
export interface ViewCheck { minGap: number; minDiffToAnswer: number; minDiffBetween: number }

/** Hand-set difficulty levels. */
export const VIEW_LEVELS = {
  1: { features: [1, 2], kinds: ['mirror', 'remove', 'add', 'move', 'base'], move: [0.25, 0.35] },
  2: { features: [2, 3], kinds: ['mirror', 'remove', 'add', 'move', 'resize', 'depth', 'taper', 'base'], move: [0.15, 0.25] },
  3: { features: [3, 4], kinds: ['mirror', 'move', 'move', 'resize', 'depth', 'taper', 'remove', 'add'], move: [0.1, 0.18] },
} as const;

/** Thresholds (px at choice scale, model units for alignment). */
export const VIEW_RULES = {
  choices: 4,
  minDiffToAnswerPx: 30,
  minDiffBetweenPx: 20,
  minGapUnits: 2,
  minGapPx: 4,
  /** Below this the positions count as equal; between this and the minimum the distractor is rejected as unclear. */
  sameGapUnits: 0.6,
};

const OPPOSITE: Record<Asked, ViewSpec> = { top: 'bottom', front: 'back', end: 'left' };
const NAME: Record<Asked, string> = { top: 'Top', front: 'Front', end: 'End' };

/** Pixel scale for the choices (the shown views use the same scale when it fits). */
export const CHOICE_BOX = { w: 200, h: 150, pad: 12 };
export const LAYOUT_BOX = { w: 520, h: 440 };

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x));

function addFeatures(r: Rng, p: Part, level: 1 | 2 | 3, n: number): void {
  for (let tries = 0; p.features.length < n && tries < 60; tries++) {
    const needCurve = !p.features.some((f) => CURVED.has(f.t)) && p.features.length === n - 1;
    const f = randomFeature(r, p, level, needCurve ? r.pick(['vhole', 'yhole', 'boss'] as const) : undefined);
    if (f && !p.features.some((g) => clash(f, g, p))) p.features.push(f);
  }
}

export function randomPart(r: Rng, level: 1 | 2 | 3): Part {
  const L = VIEW_LEVELS[level];
  const p: Part = { base: randomBase(r, level), features: [] };
  addFeatures(r, p, level, r.int(L.features[0], L.features[1]));
  return p;
}

/** Can feature f stay where it is on part p (inside, not crowding others)? */
function featureOk(p: Part, f: Feature, skip: number): boolean {
  const b = p.base;
  if (f.t === 'vhole' || f.t === 'boss' || f.t === 'cbore') {
    const R = f.t === 'cbore' ? f.R : f.r;
    if (!insideXY(b, f.x, f.y, R + 1)) return false;
  }
  if (f.t === 'slot' && (!insideXY(b, f.x - f.len / 2, f.y, f.r + 2) || !insideXY(b, f.x + f.len / 2, f.y, f.r + 2))) return false;
  if (f.t === 'yhole' && (f.x - f.r < 4 || f.x + f.r > maxX(b) - 4 || f.z - f.r < 3
    || f.z + f.r > Math.min(...[-1, 0, 1].map((k) => topAt(b, f.x + k * (f.r + 3), 0))) - 3)) return false;
  if (f.t === 'xhole' && (f.y - f.r < 4 || f.y + f.r > b.D - 4 || f.z - f.r < 3 || f.z + f.r > b.H * 0.5 + 4 && b.kind !== 'box' && b.kind !== 'roundEnd')) return false;
  if (f.t === 'xhole' && f.z + f.r > b.H - 3) return false;
  return !p.features.some((g, i) => i !== skip && clash(f, g, p));
}

interface Candidate { part: Part; view: ViewSpec; why: string; kind: string }

function* candidates(r: Rng, p: Part, asked: Asked, level: 1 | 2 | 3): Generator<Candidate> {
  const L = VIEW_LEVELS[level];
  const kinds = r.shuffle([...L.kinds, ...L.kinds]);
  for (const kind of kinds) {
    const q = clone(p);
    const i = r.int(0, Math.max(0, q.features.length - 1));
    const f = q.features[i];
    switch (kind) {
      case 'mirror':
        yield { part: p, view: OPPOSITE[asked], kind, why: `is the view from the opposite side, a mirror image of the ${NAME[asked]} view` };
        break;
      case 'remove':
        if (!f) break;
        q.features.splice(i, 1);
        yield { part: q, view: asked, kind, why: `leaves out ${featureText(f)}` };
        break;
      case 'add': {
        const g = randomFeature(r, q, level);
        if (!g || q.features.some((h) => clash(g, h, q))) break;
        q.features.push(g);
        yield { part: q, view: asked, kind, why: `adds ${featureText(g)} that the object does not have` };
        break;
      }
      case 'move': {
        if (!f) break;
        const keys = (['x', 'y', 'z'] as const).filter((k) => k in f && typeof (f as Record<string, unknown>)[k] === 'number');
        if (!keys.length) break;
        const k = r.pick(keys);
        const ext = k === 'x' ? maxX(q.base) : k === 'y' ? q.base.D : q.base.H;
        const d = Math.max(4, snap(ext * r.real(L.move[0], L.move[1]), 1)) * (r.chance(0.5) ? 1 : -1);
        for (const dd of [d, -d]) {
          const g = { ...f, [k]: (f as unknown as Record<string, number>)[k] + dd } as Feature;
          if (featureOk(q, g, i)) { q.features[i] = g; yield { part: q, view: asked, kind, why: `shows ${featureText(f)} in the wrong place` }; break; }
        }
        break;
      }
      case 'resize': {
        if (!f || !('r' in f)) break;
        const k = r.chance(0.5) ? 0.6 : 1.45;
        const g = { ...f, r: snap(f.r * k, 0.5) } as Feature;
        if (g.t === 'boss') g.r2 = f.t === 'boss' && f.r2 < f.r ? snap(f.r2 * k, 0.5) : g.r;
        if (g.t === 'cbore') g.R = Math.max(g.R, g.r + 2);
        if (featureOk(q, g, i)) { q.features[i] = g; yield { part: q, view: asked, kind, why: `draws ${featureText(f)} the wrong size` }; }
        break;
      }
      case 'depth': {
        const j = q.features.findIndex((g) => g.t === 'vhole' || g.t === 'cbore');
        if (j < 0) break;
        const h = q.features[j];
        if (h.t === 'vhole') {
          const top = topAt(q.base, h.x, h.y);
          q.features[j] = { ...h, depth: h.depth == null ? snap(top * 0.5, 1) : null };
          yield { part: q, view: asked, kind, why: h.depth == null ? `shows the through hole stopping partway` : `shows the blind hole going all the way through` };
        } else if (h.t === 'cbore') {
          q.features[j] = { ...h, depth: snap(h.depth * (r.chance(0.5) ? 1.8 : 0.5), 1) };
          yield { part: q, view: asked, kind, why: `draws the counterbore (wider top part of the hole) the wrong depth` };
        }
        break;
      }
      case 'taper': {
        const j = q.features.findIndex((g) => g.t === 'boss');
        if (j < 0) break;
        const h = q.features[j] as Extract<Feature, { t: 'boss' }>;
        q.features[j] = { ...h, r2: h.r2 < h.r ? h.r : snap(h.r * 0.5, 0.5) };
        yield { part: q, view: asked, kind, why: h.r2 < h.r ? 'draws the tapered boss as a straight cylinder' : 'draws the round boss as a cone' };
        break;
      }
      case 'base': {
        const b = q.base;
        if (b.kind === 'step') b.a = snap(b.a! + (r.chance(0.5) ? 1 : -1) * b.W * 0.2, 2);
        else if (b.kind === 'channel') { b.a = b.a! - 4; b.b = b.b! + 4; }
        else if (b.kind === 'taper') b.a = snap(b.a! * 1.7, 2);
        else if (b.kind === 'wedge') b.c = snap(b.c! * 0.55, 1);
        else break;
        if (q.features.every((g, k) => featureOk(q, g, k))) yield { part: q, view: asked, kind, why: 'has the wrong outline of the main block' };
        break;
      }
    }
  }
}

export interface ViewResult { data: ViewItemData; drawings: ViewDrawings; check: ViewCheck }

/** Build a View Recognition item from a seed string (the item id) and a level. */
export function generateView(seed: string, level: 1 | 2 | 3): ViewResult {
  const r = rng(seed);
  for (let attempt = 0; attempt < 80; attempt++) {
    const part = randomPart(r, level);
    if (!part.features.some((f) => CURVED.has(f.t))) continue;
    const asked: Asked = r.pick(['top', 'front', 'end', 'front', 'top', 'end']);
    let shown: Record<Asked, Drawing>;
    try { shown = drawViews(partSpec(part), { top: 'top', front: 'front', end: 'end' }); } catch { continue; }
    const truth = shown[asked];
    // Official style: hidden edges are part of the reasoning from level 2.
    if (level >= 2 && !Object.values(shown).some((d) => d.hidden.length)) continue;
    const scale = choiceScale(shown);
    const minGap = Math.max(VIEW_RULES.minGapUnits, VIEW_RULES.minGapPx / scale);
    const tc = featureCoords(truth);
    const picked: Array<{ c: Candidate; d: Drawing; gap: number; diff: number }> = [];
    const usedKinds = new Set<string>();
    for (const c of candidates(r, part, asked, level)) {
      if (picked.length === 3) break;
      if (usedKinds.has(c.kind) && c.kind !== 'move') continue;
      let d: Drawing;
      try { d = drawSolid(partSpec(c.part), c.view); } catch { continue; }
      const fc = featureCoords(d);
      const gap = Math.max(coordGap(tc.u, fc.u), coordGap(tc.v, fc.v));
      if (gap < minGap) continue; // could match the shown views, or too subtle to see
      const diff = lineDiff(truth, d, scale);
      if (diff < VIEW_RULES.minDiffToAnswerPx) continue;
      if (picked.some((p) => lineDiff(p.d, d, scale) < VIEW_RULES.minDiffBetweenPx)) continue;
      picked.push({ c, d, gap, diff });
      usedKinds.add(c.kind);
    }
    if (picked.length < 3) continue;
    const answer = r.int(0, 3);
    const order = r.shuffle(picked);
    const choices: ViewChoice[] = [];
    const drawings: Drawing[] = [];
    let k = 0;
    for (let i = 0; i < 4; i++) {
      if (i === answer) { choices.push({ part, view: asked, why: '' }); drawings.push(truth); }
      else { const p = order[k++]; choices.push({ part: p.c.part, view: p.c.view, why: p.c.why }); drawings.push(p.d); }
    }
    let between = Infinity;
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (i !== answer && j !== answer) between = Math.min(between, lineDiff(drawings[i], drawings[j], scale));
    return {
      data: { level, part, asked, choices, answer },
      drawings: { shown, choices: drawings, choiceScale: scale },
      check: { minGap: Math.min(...picked.map((p) => p.gap)), minDiffToAnswer: Math.min(...picked.map((p) => p.diff)), minDiffBetween: between },
    };
  }
  throw new Error(`view generator: no valid item for seed ${seed}`);
}

/** Choices are drawn at one scale: the layout's, unless the widest view would not fit a choice panel. */
export function choiceScale(shown: Record<Asked, Drawing>): number {
  const w = (d: Drawing) => d.bounds.maxX - d.bounds.minX, h = (d: Drawing) => d.bounds.maxY - d.bounds.minY;
  const all = Object.values(shown);
  // A mirror view has the same size as the view it mirrors, so the three views bound every choice.
  const fit = Math.min(...all.map((d) => Math.min((CHOICE_BOX.w - 2 * CHOICE_BOX.pad) / w(d), (CHOICE_BOX.h - 2 * CHOICE_BOX.pad) / h(d))));
  return Math.min(fit, layoutScale(shown));
}

/** Same formula as orthoLayout's fitted scale. */
export function layoutScale(v: Record<Asked, Drawing>): number {
  const pad = 14, gap = 22, labelH = 11 + 6;
  const xMin = Math.min(v.top.bounds.minX, v.front.bounds.minX), xMax = Math.max(v.top.bounds.maxX, v.front.bounds.maxX);
  const zMin = Math.min(v.front.bounds.minY, v.end.bounds.minY), zMax = Math.max(v.front.bounds.maxY, v.end.bounds.maxY);
  const W1 = xMax - xMin, H2 = zMax - zMin, H1 = v.top.bounds.maxY - v.top.bounds.minY, W2 = v.end.bounds.maxX - v.end.bounds.minX;
  return Math.min((LAYOUT_BOX.w - 2 * pad - 2 * gap) / (W1 + W2), (LAYOUT_BOX.h - (2 * pad + 2 * gap + 2 * labelH)) / (H1 + H2));
}

export const VIEW_TEXT = { NAME };
