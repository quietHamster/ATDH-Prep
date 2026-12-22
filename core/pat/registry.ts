// Generator registry (Phases 4-5): item id <-> generator version, levels, and item building.
//
// Item ids: `<subtest>.<version>.L<level>.s<set>.q<question>`, e.g. `view.v1.L2.s12.q3`.
// The id alone rebuilds the exact item, so saved history always points at what the
// student saw. Old versions stay registered when a generator is rebuilt:
//   - proto1: the prototype generators (core/prototype), ids `aper.proto1.s12.q3`;
//   - v1: the Phase 4 engine generators (view, aper, spatial) and the Phase 5 rebuilds
//     (angle, paper, cubes). Cube Counting ids name a figure and a question in it.
import type { Item } from '../items';
import { buildItems, parseItemId, PROTO_VERSION } from '../items';
import { SECTIONS } from '../prototype/generators.js';
import { generateView, VIEW_VERSION } from './view-recognition';
import { generateApertures, APER_VERSION } from './apertures';
import { generateSpatial, SPATIAL_VERSION } from './spatial';
import { generateAngles, ANGLE_VERSION } from './angles';
import { generatePaper, PAPER_VERSION } from './paper';
import { generateCubes, CUBES_VERSION } from './cubes';
import { isSciGenerator, resolveSciItem } from '../sci/registry';
import { isRcGenerator, resolveRcItem } from '../rc/registry';
import { angleItem, aperItem, cubesItem, paperItem, spatialItem, viewItem } from '../../render/pat-items';

export * from './ids';
import { isEngineSubtest, type EngineSubtest, type Level } from './ids';

/** Versions the generators report (must equal ids.ts CURRENT; checked by tests). */
export const GENERATOR_VERSIONS: Record<EngineSubtest, string> = {
  view: VIEW_VERSION, aper: APER_VERSION, spatial: SPATIAL_VERSION, angle: ANGLE_VERSION, paper: PAPER_VERSION, cubes: CUBES_VERSION,
};

/** Seeds may carry a `#2` fallback suffix; the item keeps the plain id. */
const plain = (seed: string) => seed.replace(/#.*$/, '');

/**
 * Small item spaces (easy Paper Folding, Cube Counting figures) can repeat inside one set.
 * Item k of a set is made different from items 1..k-1 of the same set and level by
 * re-seeding (`#r1`, `#r2`, ...). Only the id is needed, so history still resolves exactly.
 */
// Generators are deterministic, so finished results can be reused (bounded cache).
const memo = new Map<string, unknown>();
function cached<T>(key: string, make: () => T): T {
  if (memo.has(key)) return memo.get(key) as T;
  const v = make();
  if (memo.size > 400) memo.delete(memo.keys().next().value!);
  memo.set(key, v);
  return v;
}
function distinctInSet<T>(prefix: string, k: number, level: Level, gen: (seed: string, l: Level) => T, sig: (t: T) => string): T {
  const seen = new Set<string>();
  let res!: T;
  for (let j = 1; j <= k; j++) {
    res = cached(`${prefix}${j}|L${level}`, () => {
      let out!: T;
      for (let r = 0; ; r++) {
        const seed = `${prefix}${j}${r ? `#r${r}` : ''}`;
        try { out = gen(seed, level); } catch { out = gen(`${seed}#2`, level); }
        if (!seen.has(sig(out)) || r >= 20) return out;
      }
    });
    seen.add(sig(res));
  }
  return res;
}
const paperSig = (r: ReturnType<typeof generatePaper>) => JSON.stringify([r.data.folds, r.data.punches]);
const cubesSig = (r: ReturnType<typeof generateCubes>) => JSON.stringify(r.data.heights);
const BUILDERS: Record<EngineSubtest, Record<string, (seed: string, level: Level) => Item>> = {
  view: { v1: (seed, l) => viewItem(plain(seed), generateView(seed, l)) },
  aper: { v1: (seed, l) => aperItem(plain(seed), generateApertures(seed, l)) },
  spatial: { v1: (seed, l) => spatialItem(plain(seed), generateSpatial(seed, l)) },
  angle: { v1: (seed, l) => angleItem(plain(seed), generateAngles(seed, l)) },
  paper: {
    v1: (seed, l) => {
      const m = /^(.*\.q)(\d+)$/.exec(plain(seed));
      if (!m) throw new Error(`bad paper folding id ${seed}`);
      return paperItem(plain(seed), distinctInSet(m[1], +m[2], l, generatePaper, paperSig));
    },
  },
  cubes: {
    v1: (seed, l) => {
      // One figure per group: the figure seed is the id without the question part.
      const m = /^(.*\.f)(\d+)\.q(\d+)of(\d+)$/.exec(plain(seed));
      if (!m) throw new Error(`bad cube counting id ${seed}`);
      const q = +m[3], size = +m[4];
      if (size < 2 || size > 3 || q < 1 || q > size) throw new Error(`bad cube counting id ${seed}`);
      return cubesItem(plain(seed), distinctInSet(m[1], +m[2], l, generateCubes, cubesSig), q - 1, size);
    },
  },
};

/** Rebuild any saved item from its id (engine items need initEngine first). */
export function resolveItem(id: string): Item {
  const p = parseItemId(id);
  if (!p) throw new Error(`bad item id ${id}`);
  if (isSciGenerator(p.generator)) return resolveSciItem(id);
  if (isRcGenerator(p.generator)) return resolveRcItem(id);
  if (p.version === PROTO_VERSION) {
    const m = /^s(\d+)\.q(\d+)$/.exec(p.seed);
    const sec = SECTIONS.find((s) => s.id === p.generator);
    if (!m || !sec) throw new Error(`bad prototype id ${id}`);
    const q = +m[2];
    return buildItems(sec, +m[1], q)[q - 1];
  }
  if (!isEngineSubtest(p.generator)) throw new Error(`unknown generator ${p.generator}`);
  const build = BUILDERS[p.generator][p.version];
  if (!build) throw new Error(`unknown version ${p.version} of ${p.generator}`);
  const m = /^L([123])\.s\d+\.(q\d+|f\d+\.q\d+of\d+)$/.exec(p.seed);
  if (!m) throw new Error(`bad item id ${id}`);
  try {
    return build(id, +m[1] as Level);
  } catch {
    // A generator gives up after many tries on rare seeds; fall back to a fixed second
    // seed so the id still always gives the same item.
    return build(`${id}#2`, +m[1] as Level);
  }
}
