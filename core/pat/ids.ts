// Lightweight item-id helpers for the generated subtests (no engine imports, so the page
// bundle stays small; the drawing code lives in the worker).
//
// Item ids: `<subtest>.<version>.L<level>.s<set>.q<question>`, e.g. `view.v1.L2.s12.q3`.
// Cube Counting asks 2-3 questions per figure, so its ids also name the figure and the
// question within it: `cubes.v1.L2.s12.f3.q2of3` (figure 3 of set 12, question 2 of 3).
import { rng } from '../rng';

export type Level = 1 | 2 | 3;
export type LevelChoice = Level | 'mixed';
export type EngineSubtest = 'view' | 'aper' | 'spatial' | 'angle' | 'paper' | 'cubes';

/** Version new sets use for each subtest (tests check these match the generators). */
export const CURRENT: Record<EngineSubtest, string> = { view: 'v1', aper: 'v1', spatial: 'v1', angle: 'v1', paper: 'v1', cubes: 'v1' };
export const isEngineSubtest = (s: string): s is EngineSubtest => s in CURRENT;
/** Subtests whose questions come in groups sharing one figure. */
export const GROUPED: ReadonlySet<EngineSubtest> = new Set(['cubes']);
/** Subtests that need the CAD engine (WASM); the rest draw with plain geometry. */
export const NEEDS_ENGINE: Record<EngineSubtest, boolean> = { view: true, aper: true, spatial: false, angle: false, paper: false, cubes: false };

/** Fixed difficulty curve for "Mixed" sets and the Full Test: easy first, hard last. */
export function curveLevel(index: number, n: number): Level {
  const t = index / Math.max(1, n);
  return t < 1 / 3 ? 1 : t < 2 / 3 ? 2 : 3;
}

export function engineItemId(subtest: EngineSubtest, level: Level, setNo: number, q: number, version = CURRENT[subtest]): string {
  return `${subtest}.${version}.L${level}.s${setNo}.q${q}`;
}

/** Sizes (2 or 3) of the question groups that make up n questions; fixed per set number. */
export function groupSizes(subtest: EngineSubtest, setNo: number, n: number): number[] {
  const r = rng(`${subtest}.groups.s${setNo}`);
  const out: number[] = [];
  let left = n;
  while (left > 0) {
    const s = left <= 3 ? left : left === 4 ? 2 : r.chance(0.6) ? 3 : 2;
    out.push(s); left -= s;
  }
  return out;
}

export function groupItemId(subtest: EngineSubtest, level: Level, setNo: number, fig: number, q: number, size: number, version = CURRENT[subtest]): string {
  return `${subtest}.${version}.L${level}.s${setNo}.f${fig}.q${q}of${size}`;
}

export function setIds(subtest: EngineSubtest, setNo: number, n: number, level: LevelChoice): string[] {
  if (GROUPED.has(subtest)) {
    const ids: string[] = [];
    groupSizes(subtest, setNo, n).forEach((size, f) => {
      const lv = level === 'mixed' ? curveLevel(ids.length, n) : level;
      for (let q = 1; q <= size; q++) ids.push(groupItemId(subtest, lv, setNo, f + 1, q, size));
    });
    return ids;
  }
  return Array.from({ length: n }, (_, i) => engineItemId(subtest, level === 'mixed' ? curveLevel(i, n) : level, setNo, i + 1));
}

/** Does building this id need the CAD engine? (Old prototype ids never do.) */
export function idNeedsEngine(id: string): boolean {
  const [gen, version] = id.split('.');
  return version !== 'proto1' && isEngineSubtest(gen) && NEEDS_ENGINE[gen];
}
