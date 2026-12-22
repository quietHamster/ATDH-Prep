// Paper Folding (hole punching) generator, version v1 (Phase 5).
//
// A square sheet (4 x 4 units, holes on a 4 x 4 grid of positions) is folded 2 or more
// times, then punched. Folds may be off-centre or diagonal; the folded part always lands
// on the paper that stays put, so the paper never leaves the original square. Panels:
// Fold 1..n (dashed outline = original sheet) and Hole Punch. Five answer choices, each a
// 4 x 4 grid of empty circles with the holes filled black.
//
// Coordinates: x to the right, y DOWN (row), sheet = [0,4] x [0,4]; hole (row r, col c)
// sits at (c + 0.5, r + 0.5).
//
// Checker: the answer is found twice in different ways. (1) Backwards: start from the
// punches and unfold one fold at a time, mirroring every hole that lies on a layer that
// was folded over. (2) Forwards: push each of the 16 grid positions of the open sheet
// through the folds and keep the ones that land on a punch. Both must agree, exactly one
// choice must equal the result, and all five choices must differ.
import { rng, type Rng } from '../rng';
import type { Level } from './ids';

export const PAPER_GEN = 'paper';
export const PAPER_VERSION = 'v1';

export const PAPER_RULES = { choices: 5, minFolds: 2, grid: 4, minHoles: 2 };

/** Hand-set difficulty. */
export const PAPER_LEVELS: Record<Level, { folds: [number, number]; diagonals: number; punches: [number, number]; offCentre: number }> = {
  1: { folds: [2, 2], diagonals: 0, punches: [1, 1], offCentre: 0.5 },
  2: { folds: [2, 3], diagonals: 1, punches: [1, 2], offCentre: 0.5 },
  3: { folds: [3, 3], diagonals: 2, punches: [1, 2], offCentre: 0.6 },
};

export type P = [number, number];
export type Poly = P[];
/** Fold line n . p = b; points with sign(n . p - b) === flap are folded over. */
export interface Fold { kind: 'v' | 'h' | 'd1' | 'd2'; n: P; b: number; flap: 1 | -1; offCentre: boolean }
export interface PaperStage {
  /** Paper pieces after this fold, bottom layer first (each piece is one convex polygon). */
  pieces: Poly[];
  /** Outline of the folded paper. */
  outline: Poly;
}
export interface PaperChoice { holes: string[]; why: string }
export interface PaperData {
  level: Level;
  folds: Fold[];
  stages: PaperStage[];
  /** Punch positions as "row,col". */
  punches: string[];
  choices: PaperChoice[];
  answer: number;
}
export interface PaperCheck { backward: string[]; forward: string[]; matches: boolean[] }
export interface PaperResult { data: PaperData; check: PaperCheck }

const EPS = 1e-9;
const N = PAPER_RULES.grid;
const SHEET: Poly = [[0, 0], [N, 0], [N, N], [0, N]];
export const sheetOutline = () => SHEET.map((p) => [...p] as P);

const side = (f: Fold, p: P) => f.n[0] * p[0] + f.n[1] * p[1] - f.b;
export function reflect(f: Fold, p: P): P {
  const d = side(f, p), nn = f.n[0] ** 2 + f.n[1] ** 2;
  return [p[0] - (2 * d * f.n[0]) / nn, p[1] - (2 * d * f.n[1]) / nn];
}
const tidy = (v: number) => Math.round(v * 1e6) / 1e6;
const tidyP = (p: P): P => [tidy(p[0]), tidy(p[1])];

/** Part of a convex polygon on one side of the fold line (sign s), Sutherland-Hodgman. */
function clip(poly: Poly, f: Fold, s: 1 | -1): Poly {
  const out: Poly = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const da = s * side(f, a), db = s * side(f, b);
    if (da >= -EPS) out.push(a);
    if ((da > EPS && db < -EPS) || (da < -EPS && db > EPS)) {
      const t = da / (da - db);
      out.push(tidyP([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]));
    }
  }
  // drop repeated points
  return out.filter((p, i) => { const q = out[(i + 1) % out.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-7; });
}
export const area = (poly: Poly) => Math.abs(poly.reduce((s, p, i) => { const q = poly[(i + 1) % poly.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
/** Point inside a convex polygon, at least `margin` from every edge. */
export function insideConvex(poly: Poly, p: P, margin = 0): boolean {
  let sgn = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const ex = b[0] - a[0], ey = b[1] - a[1], L = Math.hypot(ex, ey);
    const cr = (ex * (p[1] - a[1]) - ey * (p[0] - a[0])) / L;
    if (Math.abs(cr) < margin - 1e-9) return false;
    if (Math.abs(cr) < 1e-9) continue;
    if (sgn === 0) sgn = Math.sign(cr); else if (Math.sign(cr) !== sgn) return false;
  }
  return true;
}

const key = (r: number, c: number) => `${r},${c}`;
const centre = (k: string): P => { const [r, c] = k.split(',').map(Number); return [c + 0.5, r + 0.5]; };
const cell = (p: P): string | null => {
  const c = p[0] - 0.5, r = p[1] - 0.5;
  if (Math.abs(c - Math.round(c)) > 1e-6 || Math.abs(r - Math.round(r)) > 1e-6) return null;
  const R = Math.round(r), C = Math.round(c);
  return R >= 0 && R < N && C >= 0 && C < N ? key(R, C) : null;
};
const sortHoles = (h: Iterable<string>) => [...new Set(h)].sort((a, b) => { const [ra, ca] = a.split(',').map(Number), [rb, cb] = b.split(',').map(Number); return ra - rb || ca - cb; });

/** Every fold line that keeps holes on the grid: x = k, y = k, x - y = m, x + y = m. */
function candidateFolds(): Array<Omit<Fold, 'flap' | 'offCentre'>> {
  const out: Array<Omit<Fold, 'flap' | 'offCentre'>> = [];
  for (let k = 1; k < N; k++) { out.push({ kind: 'v', n: [1, 0], b: k }); out.push({ kind: 'h', n: [0, 1], b: k }); }
  for (let m = -(N - 1); m <= N - 1; m++) out.push({ kind: 'd1', n: [1, -1], b: m });
  for (let m = 1; m <= 2 * N - 1; m++) out.push({ kind: 'd2', n: [1, 1], b: m });
  return out;
}
const CANDIDATES = candidateFolds();

/** Apply one fold to the paper. Returns null if the folded part would not land on the paper. */
export function applyFold(stage: PaperStage, f: Fold): PaperStage | null {
  const keep = clip(stage.outline, f, (-f.flap) as 1 | -1);
  const gone = clip(stage.outline, f, f.flap);
  if (keep.length < 3 || gone.length < 3 || area(keep) < 0.49 || area(gone) < 0.49) return null;
  // The folded part must land inside what stays (so the paper stays in the original square).
  if (!gone.map((p) => reflect(f, p)).every((p) => insideConvex(keep, p))) return null;
  const stay: Poly[] = [], over: Poly[] = [];
  for (const pc of stage.pieces) {
    const a = clip(pc, f, (-f.flap) as 1 | -1);
    if (a.length >= 3 && area(a) > 1e-6) stay.push(a);
    const b = clip(pc, f, f.flap);
    if (b.length >= 3 && area(b) > 1e-6) over.push(b.map((p) => tidyP(reflect(f, p))).reverse());
  }
  // Folding over flips the stack: the top flap layer ends up at the very top, reversed.
  return { pieces: [...stay, ...over.reverse()], outline: keep };
}

/**
 * Holes after unfolding, worked backwards from the punches (method 1). `skip` leaves one
 * fold folded (used for the "forgot a fold" wrong answers and the every-fold-matters rule).
 */
export function unfoldBackward(stages: PaperStage[], folds: Fold[], punches: string[], skip = -1): { holes: string[]; onCrease: boolean } {
  let pts: P[] = punches.map(centre);
  let onCrease = false;
  for (let k = folds.length - 1; k >= 0; k--) {
    if (k === skip) continue;
    const f = folds[k];
    const pre = k === 0 ? sheetOutline() : stages[k - 1].outline;
    const next: P[] = [];
    for (const p of pts) {
      if (Math.abs(side(f, p)) < 1e-6) onCrease = true;
      next.push(p);
      const q = reflect(f, p);
      // A hole is copied if the layer under the punch at its mirror point was folded over.
      if (f.flap * side(f, q) > 1e-6 && insideConvex(pre, q)) next.push(tidyP(q));
    }
    pts = next;
  }
  const holes = pts.map(cell);
  if (holes.some((h) => h === null)) throw new Error('hole left the grid');
  return { holes: sortHoles(holes as string[]), onCrease };
}

/** Holes after unfolding, worked forwards from the open sheet (method 2). */
export function unfoldForward(folds: Fold[], punches: string[]): string[] {
  const target = new Set(punches);
  const out: string[] = [];
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    let p = centre(key(r, c));
    for (const f of folds) if (f.flap * side(f, p) > 1e-6) p = tidyP(reflect(f, p));
    const k = cell(p);
    if (k && target.has(k)) out.push(key(r, c));
  }
  return sortHoles(out);
}

export function checkPaper(d: PaperData): PaperCheck {
  const backward = unfoldBackward(d.stages, d.folds, d.punches).holes;
  const forward = unfoldForward(d.folds, d.punches);
  const k = forward.join('|');
  return { backward, forward, matches: d.choices.map((c) => sortHoles(c.holes).join('|') === k) };
}

// ------------------------------------------------------------------ distractors
const mapHoles = (h: string[], fn: (r: number, c: number) => [number, number]) => sortHoles(h.map((s) => { const [r, c] = s.split(',').map(Number); return key(...fn(r, c)); }));
const ALL = Array.from({ length: N * N }, (_, i) => key(Math.floor(i / N), i % N));

function distractorPool(r: Rng, d: Omit<PaperData, 'choices' | 'answer'>, correct: string[]): PaperChoice[] {
  const pool: PaperChoice[] = [];
  const M = N - 1;
  // Forgot to unfold one of the folds.
  d.folds.forEach((_f, j) => {
    try { pool.push({ holes: unfoldBackward(d.stages, d.folds, d.punches, j).holes, why: `leaves fold ${j + 1} folded` }); } catch { /* off grid */ }
  });
  // Unfolded across the wrong line (mirror of the right pattern).
  pool.push({ holes: mapHoles(correct, (a, c) => [a, M - c]), why: 'is the right pattern flipped left to right' });
  pool.push({ holes: mapHoles(correct, (a, c) => [M - a, c]), why: 'is the right pattern flipped top to bottom' });
  pool.push({ holes: mapHoles(correct, (a, c) => [c, M - a]), why: 'is the right pattern turned a quarter turn' });
  pool.push({ holes: mapHoles(correct, (a, c) => [c, a]), why: 'mirrors the holes across the wrong diagonal' });
  // Each off-centre fold unfolded as if it were through the middle.
  d.folds.forEach((f, j) => {
    if (!f.offCentre || (f.kind !== 'v' && f.kind !== 'h')) return;
    const mid: Fold = { ...f, b: N / 2 };
    const h = unfoldForward(d.folds.map((g, k) => (k === j ? mid : g)), d.punches);
    if (h.length) pool.push({ holes: h, why: `treats fold ${j + 1} as if it were through the middle` });
  });
  // One hole in the wrong place / missing / extra.
  for (let t = 0; t < 3; t++) {
    const c = correct.slice();
    const free = ALL.filter((x) => !c.includes(x));
    const i = r.int(0, c.length - 1);
    const [a, b] = c[i].split(',').map(Number);
    const near = free.filter((x) => { const [p, q] = x.split(',').map(Number); return Math.abs(p - a) + Math.abs(q - b) === 1; });
    if (near.length) { c.splice(i, 1, r.pick(near)); pool.push({ holes: sortHoles(c), why: 'has one hole one place off' }); }
  }
  if (correct.length > 2) { const c = correct.slice(); c.splice(r.int(0, c.length - 1), 1); pool.push({ holes: c, why: 'is missing a hole' }); }
  { const free = ALL.filter((x) => !correct.includes(x)); pool.push({ holes: sortHoles([...correct, r.pick(free)]), why: 'has an extra hole' }); }
  return pool;
}

// ------------------------------------------------------------------ generator
export function generatePaper(seed: string, level: Level): PaperResult {
  const r = rng(seed);
  const cfg = PAPER_LEVELS[level];
  for (let tries = 0; tries < 400; tries++) {
    const nFolds = r.int(cfg.folds[0], cfg.folds[1]);
    let stage: PaperStage = { pieces: [sheetOutline()], outline: sheetOutline() };
    const stages: PaperStage[] = [];
    const folds: Fold[] = [];
    let diag = 0;
    for (let k = 0; k < nFolds; k++) {
      const useDiag = diag < cfg.diagonals && r.chance(level === 3 ? 0.45 : 0.3);
      const wantOff = r.chance(cfg.offCentre);
      const opts = r.shuffle(CANDIDATES.filter((c) => (useDiag ? c.kind === 'd1' || c.kind === 'd2' : c.kind === 'v' || c.kind === 'h')));
      let done = false;
      for (const c of opts) {
        for (const flap of r.shuffle([1, -1] as const)) {
          const trial: Fold = { ...c, flap, offCentre: false };
          const next = applyFold(stage, trial);
          if (!next) continue;
          const keepA = area(next.outline), goneA = area(stage.outline) - keepA;
          trial.offCentre = Math.abs(keepA - goneA) > 1e-6;
          if (trial.offCentre !== wantOff && !useDiag) continue;
          folds.push(trial); stages.push(next); stage = next; done = true;
          if (useDiag) diag++;
          break;
        }
        if (done) break;
      }
      if (!done) break;
    }
    if (folds.length < Math.max(PAPER_RULES.minFolds, nFolds)) continue;
    // Punch at grid positions well inside the folded paper.
    const spots = ALL.filter((k) => insideConvex(stage.outline, centre(k), 0.3));
    if (!spots.length) continue;
    const punches = sortHoles(r.shuffle(spots).slice(0, r.int(cfg.punches[0], Math.min(cfg.punches[1], spots.length))));
    let back;
    try { back = unfoldBackward(stages, folds, punches); } catch { continue; }
    if (back.onCrease) continue;
    const correct = back.holes;
    if (correct.length < PAPER_RULES.minHoles || correct.length > 12) continue;
    // Every fold must matter: leaving any one fold folded gives fewer holes.
    if (folds.some((_f, j) => unfoldBackward(stages, folds, punches, j).holes.length >= correct.length)) continue;
    const base = { level, folds, stages, punches };
    const seen = new Set([correct.join('|')]);
    const ds: PaperChoice[] = [];
    const pool = distractorPool(r, base, correct);
    // Prefer the most tempting mistakes: forgetting a fold, wrong mirror line, off-centre as centre.
    const ranked = [...r.shuffle(pool.filter((p) => /fold|middle|flipped|turned|diagonal/.test(p.why))), ...r.shuffle(pool.filter((p) => !/fold|middle|flipped|turned|diagonal/.test(p.why)))];
    for (const c of ranked) {
      const k = c.holes.join('|');
      if (!c.holes.length || seen.has(k)) continue;
      seen.add(k); ds.push(c);
      if (ds.length === PAPER_RULES.choices - 1) break;
    }
    if (ds.length < PAPER_RULES.choices - 1) continue;
    const perm = r.shuffle([0, 1, 2, 3, 4]);
    const all: PaperChoice[] = [{ holes: correct, why: '' }, ...r.shuffle(ds)];
    const data: PaperData = { ...base, choices: perm.map((i) => all[i]), answer: perm.indexOf(0) };
    const check = checkPaper(data);
    if (check.forward.join('|') !== check.backward.join('|')) continue;
    if (check.matches.filter(Boolean).length !== 1 || !check.matches[data.answer]) continue;
    return { data, check };
  }
  throw new Error(`paper generator gave up on ${seed}`);
}
