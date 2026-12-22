// Science items: id <-> question, and which questions make up a drill set or Full Test.
//
// Item ids (generator.version.seed, like the Perceptual Ability ids):
//   written question     bio.v1.cell-003            chem.v1.ls-002
//   generated question   chem.v1.gen-gas.L2.s12.q3  (template, level, set, position)
// The id alone rebuilds the exact question, so saved history and Review always show what
// the student saw.
import type { Item } from '../items';
import { rng } from '../rng';
import { BIO_BANK } from './bank/bio';
import { CHEM_BANK } from './bank/chem';
import { LU_BANK } from './bank/lu';
import { QR_BANK } from './bank/qr';
import { TEMPLATES, templateByKey } from './templates';
import { FULL_TEST_MIX, SCI_GEN, SECTION_INFO, topicById, topicsOf, type SciSection } from './topics';
import type { AuthoredQ, GenQ, Level } from './types';

export const SCI_VERSION = 'v1';
export const BANKS: Record<SciSection, AuthoredQ[]> = { BIO: BIO_BANK, CHEM: CHEM_BANK, LU: LU_BANK, QR: QR_BANK };
const L = 'ABCD';

export const isSciGenerator = (g: string) => g === 'bio' || g === 'chem' || g === 'lu' || g === 'qr';
const sectionOfGen = (g: string): SciSection => (g === 'bio' ? 'BIO' : g === 'lu' ? 'LU' : g === 'qr' ? 'QR' : 'CHEM');

/** Place the right answer and wrong answers; returns options and the right index. */
function arrange(right: { t: string; v?: number }, wrong: Array<{ t: string; v?: number }>, pos: number | 'sorted') {
  const all = [{ ...right, ok: true }, ...wrong.map((w) => ({ ...w, ok: false }))];
  let order: typeof all;
  if (pos === 'sorted') {
    const num = (x: { t: string; v?: number }) => x.v ?? parseFraction(x.t);
    order = all.slice().sort((a, b) => num(a) - num(b));
  } else {
    const rest = all.slice(1);
    order = [...rest.slice(0, pos), all[0], ...rest.slice(pos)];
  }
  return { order, answer: order.findIndex((o) => o.ok) };
}
/**
 * '1/4' -> 0.25, '+7' -> 7, '89%' -> 89, '1,080 g' -> 1080, '3.0 &times; 10<sup>23</sup>' -> 3e23
 * (for sorting written numeric choices).
 */
export function parseFraction(t: string): number {
  const s = t
    .replace(/\s*&times;\s*10<sup>(&minus;|-)?(\d+)<\/sup>/, (_m, neg, e) => `e${neg ? '-' : ''}${e}`)
    .replace(/<[^>]+>/g, '').replace('&minus;', '-').replace(/\$/g, '').replace(/(\d),(?=\d{3}\b)/g, '$1').trim();
  const f = /^([+-]?\d+)\/(\d+)$/.exec(s);
  if (f) return +f[1] / +f[2];
  const n = parseFloat(s);
  if (isNaN(n)) throw new Error(`choice "${t}" is not a number; remove sorted`);
  return n;
}

function explanation(why: string, order: Array<{ t: string; ok: boolean; why?: string }>, ref: string, lang = false): string {
  const right = order.findIndex((o) => o.ok);
  // Language Usage choices are often whole sentences, so the reasons name them by letter only.
  const lines = order.map((o, i) => (o.ok ? '' : `<li><b>${L[i]}</b>${lang ? '' : ` (${o.t.replace(/\.$/, '')})`}: ${o.why}</li>`)).filter(Boolean).join('');
  return `<b>${L[right]} is correct.</b> ${why}<ul class="whys">${lines}</ul><div class="ref">${lang ? 'Rule' : 'Read more'}: ${ref}</div>`;
}

export function authoredItem(section: SciSection, q: AuthoredQ): Item {
  const { order, answer } = arrange({ t: q.right }, q.wrong, q.sorted ? 'sorted' : (q.pos ?? 0));
  return {
    id: `${SCI_GEN[section]}.${SCI_VERSION}.${q.key}`,
    section, subtest: q.topic, difficulty: q.level,
    stem: q.stem, figure: q.fig ?? '', options: order.map((o) => o.t), layout: 'column', answer,
    explanation: explanation(q.why, order as Array<{ t: string; ok: boolean; why?: string }>, q.ref, section === 'LU'),
  };
}

export function generatedItem(id: string, templateKey: string, level: Level, seed: string): Item {
  const t = templateByKey(templateKey);
  if (!t) throw new Error(`unknown template ${templateKey}`);
  const g: GenQ = t.make(seed, level);
  const { order, answer } = arrange({ t: g.right, v: g.rightValue }, g.wrong, 'sorted');
  const section = topicById(t.topic)!.section;
  return {
    id, section, subtest: t.topic, difficulty: level,
    stem: g.stem, figure: g.figure ?? '', options: order.map((o) => o.t), layout: 'column', answer,
    explanation: explanation(g.why, order as Array<{ t: string; ok: boolean; why?: string }>, t.ref),
  };
}

/** Rebuild a science item from its saved id. */
export function resolveSciItem(id: string): Item {
  const m = /^(bio|chem|lu|qr)\.(v\d+)\.(.+)$/.exec(id);
  if (!m) throw new Error(`bad science item id ${id}`);
  const section = sectionOfGen(m[1]);
  if (m[2] !== SCI_VERSION) throw new Error(`unknown version ${m[2]} of ${m[1]}`);
  const g = /^(gen-[a-z0-9-]+)\.L([123])\.(s\d+\.q\d+)$/.exec(m[3]);
  if (g) return generatedItem(id, g[1], +g[2] as Level, `${g[3]}`);
  const q = BANKS[section].find((x) => x.key === m[3]);
  if (!q) throw new Error(`question ${m[3]} is not in the ${section} bank`);
  return authoredItem(section, q);
}

// ---------------------------------------------------------------- choosing questions
/** Pool entries for a topic: written question keys plus calculation template keys. */
export function pool(section: SciSection, topic: string | 'all'): string[] {
  const inTopic = (t: string) => topic === 'all' ? topicById(t)?.section === section : t === topic;
  const keys = [
    ...BANKS[section].filter((q) => inTopic(q.topic)).map((q) => q.key),
    ...TEMPLATES.filter((t) => inTopic(t.topic)).map((t) => t.key),
  ].sort();
  return rng(`${section}.${topic}.order`).shuffle(keys);
}

const genLevel = (setNo: number, q: number): Level => ((((setNo + q) % 3) + 3) % 3 + 1) as Level;
function idFor(section: SciSection, key: string, setNo: number, q: number): string {
  const gen = SCI_GEN[section];
  return key.startsWith('gen-') ? `${gen}.${SCI_VERSION}.${key}.L${genLevel(setNo, q)}.s${setNo}.q${q}` : `${gen}.${SCI_VERSION}.${key}`;
}
/** n consecutive entries of a pool, starting where set number `setNo` begins (wraps around). */
function ring(p: string[], setNo: number, n: number): string[] {
  const k = Math.min(n, p.length);
  const start = (((setNo - 1) * k) % p.length + p.length) % p.length;
  const out = Array.from({ length: k }, (_, i) => p[(start + i) % p.length]);
  // Calculation templates never run out, so they fill any places the written bank cannot.
  const gens = p.filter((key) => key.startsWith('gen-'));
  for (let i = 0; out.length < n && gens.length; i++) out.push(gens[i % gens.length]);
  return out;
}

/**
 * Drill set: up to n questions from one topic (or all topics). Successive set numbers walk
 * through the whole pool before any question repeats.
 */
export function sciSetIds(section: SciSection, topic: string | 'all', setNo: number, n: number): string[] {
  return ring(pool(section, topic), setNo, n).map((key, i) => idFor(section, key, setNo, i + 1));
}

/** Full Test form: FULL_TEST_MIX questions per topic (fewer while the bank is small), mixed order. */
export function sciFormIds(section: SciSection, form: number): string[] {
  const seedSet = form + SECTION_INFO[section].formSeedOffset;
  const keys: string[] = [];
  for (const t of topicsOf(section)) keys.push(...ring(pool(section, t.id), form, FULL_TEST_MIX[t.id]));
  return rng(`${section}.form${form}`).shuffle(keys).map((key, i) => idFor(section, key, seedSet, i + 1));
}
