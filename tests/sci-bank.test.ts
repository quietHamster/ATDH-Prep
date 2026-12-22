// Modules 2 and 4: checks on every written science and Language Usage question and on how
// sets and forms are chosen.
import { BANKS, authoredItem, parseFraction, pool, resolveSciItem, sciFormIds, sciSetIds } from '../core/sci/registry';
import { TEMPLATES } from '../core/sci/templates';
import { QR_VALUES } from '../core/sci/bank/qr-author';
import { FULL_TEST_MIX, SECTION_INFO, TOPICS, topicById, topicsOf, type SciSection } from '../core/sci/topics';
import { resolveItem } from '../core/pat/registry';
import type { AuthoredQ } from '../core/sci/types';

const plain = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const SECTIONS: SciSection[] = ['BIO', 'CHEM', 'LU', 'QR'];
/** Language Usage choices may differ only by case or punctuation, so compare them exactly. */
const exact = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

describe.each(SECTIONS)('%s written bank', (section) => {
  const bank = BANKS[section];

  it('has unique keys that are not template keys', () => {
    const keys = bank.map((q) => q.key);
    expect(new Set(keys).size).toBe(keys.length);
    keys.forEach((k) => { expect(k).toMatch(/^[a-z]+-\d{3}$/); expect(k.startsWith('gen-')).toBe(false); });
  });

  it.each(bank.map((q) => [q.key, q] as const))('%s is well formed', (_k, q) => {
    expect(topicById(q.topic)?.section).toBe(section);
    expect([1, 2, 3]).toContain(q.level);
    expect(q.wrong).toHaveLength(3);
    const texts = [q.right, ...q.wrong.map((w) => w.t)].map(plain);
    expect(new Set([q.right, ...q.wrong.map((w) => w.t)].map(exact)).size).toBe(4);
    // Language Usage and algebra choices may differ only in punctuation or a sign like < / >.
    if (section !== 'LU' && section !== 'QR') expect(new Set(texts).size).toBe(4);
    texts.forEach((t) => { expect(t).not.toMatch(/(all|none) of the above/); expect(t.length).toBeGreaterThan(0); });
    expect(plain(q.stem)).not.toMatch(/(all|none) of the above|except/);
    expect(q.why.length).toBeGreaterThan(20);
    q.wrong.forEach((w) => expect(w.why.length).toBeGreaterThan(10));
    if (section === 'LU') expect(q.ref.length).toBeGreaterThan(8); // the rule the question tests
    else if (section === 'QR') expect(q.ref).toMatch(/^OpenStax (Elementary Algebra 2e|Prealgebra 2e|Introductory Statistics 2e|Contemporary Mathematics), ch\. \d+ [A-Z]/);
    else expect(q.ref).toMatch(/^OpenStax (Biology|Chemistry) 2e, ch\. \d+/);
    if (q.sorted) [q.right, ...q.wrong.map((w) => w.t)].forEach((t) => expect(() => parseFraction(t)).not.toThrow());
    else expect(q.pos).toBeDefined();
    expect(q.stem + q.right + q.why).not.toMatch(/—/); // no em dashes in student-facing text
  });

  it('spreads the right answers evenly over A-D', () => {
    if (bank.length < 40) return; // a review sample is too small to judge
    const counts = [0, 0, 0, 0];
    bank.forEach((q) => counts[authoredItem(section, q).answer]++);
    counts.forEach((c) => { expect(c / bank.length).toBeGreaterThanOrEqual(0.15); expect(c / bank.length).toBeLessThanOrEqual(0.35); });
  });

  it('covers every topic (written questions or a calculation template)', () => {
    for (const t of topicsOf(section)) {
      expect(bank.some((q) => q.topic === t.id) || TEMPLATES.some((g) => g.topic === t.id)).toBe(true);
    }
  });

  it('rebuilds every item from its id, through the shared registry too', () => {
    for (const q of bank) {
      const it = authoredItem(section, q);
      expect(resolveSciItem(it.id)).toEqual(it);
      expect(resolveItem(it.id)).toEqual(it);
      expect(it.options).toHaveLength(4);
      expect(it.options[it.answer]).toBe(q.right);
      expect(it.explanation).toContain('ABCD'[it.answer] + ' is correct');
    }
  });

  it('drill sets have no repeats, and sets walk through the pool before repeating', () => {
    const p = pool(section, 'all');
    const n = Math.min(15, p.length);
    const seen = new Set<string>();
    const sets = Math.ceil(p.length / n);
    for (let s = 1; s <= sets; s++) {
      const ids = sciSetIds(section, 'all', s, 15);
      expect(new Set(ids).size).toBe(ids.length);
      ids.forEach((id) => seen.add(id.replace(/\.L\d\.s\d+\.q\d+$/, '')));
    }
    expect(seen.size).toBe(p.length);
    expect(sciSetIds(section, 'all', 7, 15)).toEqual(sciSetIds(section, 'all', 7, 15));
  });

  it('topic drills only use that topic', () => {
    for (const t of topicsOf(section)) {
      for (const id of sciSetIds(section, t.id, 3, 15)) expect(resolveSciItem(id).subtest).toBe(t.id);
    }
  });

  it('Full Test forms follow the topic mix (capped by the bank) and every id resolves', () => {
    const mix = topicsOf(section).map((t) => FULL_TEST_MIX[t.id]).reduce((a, b) => a + b, 0);
    const items0 = SECTION_INFO[section].items;
    expect(mix).toBe(items0);
    for (const form of [1, 2, 9]) {
      const ids = sciFormIds(section, form);
      expect(ids.length).toBeLessThanOrEqual(items0);
      expect(new Set(ids).size).toBe(ids.length);
      const items = ids.map(resolveSciItem);
      for (const t of topicsOf(section)) expect(items.filter((i) => i.subtest === t.id).length).toBeLessThanOrEqual(FULL_TEST_MIX[t.id]);
    }
  });
});

it('topic ids are unique and every topic has a Full Test share', () => {
  expect(new Set(TOPICS.map((t) => t.id)).size).toBe(TOPICS.length);
  TOPICS.forEach((t) => expect(FULL_TEST_MIX[t.id]).toBeGreaterThan(0));
});

// ---------------------------------------------------------------- full bank checks (Phase 7)
const allText = (q: AuthoredQ) => [q.stem, q.right, q.why, ...q.wrong.flatMap((w) => [w.t, w.why])];
const MIN_PER_TOPIC: Record<SciSection, number> = { BIO: 40, CHEM: 12, LU: 50, QR: 60 };

describe.each(SECTIONS)('%s full bank quality', (section) => {
  const bank = BANKS[section];

  it('has no repeated stems (same question asked twice)', () => {
    // Language Usage reuses short stems ("Which sentence is punctuated correctly?"), so there
    // the stem and the right answer together must be new.
    const stems = bank.map((q) => plain(q.stem) + (section === 'LU' ? ' | ' + exact(q.right) : ''));
    const dup = stems.filter((s, i) => stems.indexOf(s) !== i);
    expect(dup).toEqual([]);
  });

  it.each(bank.map((q) => [q.key, q] as const))('%s: clean student-facing text', (_k, q) => {
    for (const t of allText(q)) {
      expect(t).not.toMatch(/—/);                   // no em dashes anywhere
      expect(t).not.toMatch(/\.\.\.|\bTODO\b|\?\?/); // no drafting leftovers
      for (const tag of ['sub', 'sup', 'i', 'b', 'u']) {
        expect((t.match(new RegExp(`<${tag}>`, 'g')) ?? []).length).toBe((t.match(new RegExp(`</${tag}>`, 'g')) ?? []).length);
      }
    }
  });

  it('numeric choices sort into four different values', () => {
    for (const q of bank.filter((x) => x.sorted)) {
      const v = [q.right, ...q.wrong.map((w) => w.t)].map(parseFraction);
      expect(new Set(v).size, q.key).toBe(4);
    }
  });

  it('every topic has enough questions at all three levels', () => {
    for (const t of topicsOf(section)) {
      const qs = bank.filter((q) => q.topic === t.id);
      expect(qs.length, t.id).toBeGreaterThanOrEqual(MIN_PER_TOPIC[section]);
      for (const lv of [1, 2, 3]) expect(qs.some((q) => q.level === lv), `${t.id} level ${lv}`).toBe(true);
    }
  });

  it('each topic spreads right answers over A-D (no letter under 10%)', () => {
    for (const t of topicsOf(section)) {
      const qs = bank.filter((q) => q.topic === t.id);
      if (qs.length < 20) continue; // a review sample is too small to judge
      const counts = [0, 0, 0, 0];
      qs.forEach((q) => counts[authoredItem(section, q).answer]++);
      counts.forEach((c) => expect(c / qs.length, t.id).toBeGreaterThanOrEqual(0.1));
    }
  });

  it('the right answer is not usually the longest choice (a test-taking giveaway)', () => {
    const len = (s: string) => plain(s).length;
    const worded = bank.filter((q) => !q.sorted);
    const longest = worded.filter((q) => q.wrong.every((w) => len(w.t) < len(q.right))).length;
    expect(longest / worded.length).toBeLessThanOrEqual(0.36);
  });
});

// ---------------------------------------------------------------- Quantitative Reasoning (Module 5)
describe('QR written bank: answers checked against values worked out in code', () => {
  /** Decimal places shown in a numeric answer ('7.6' -> 1, '45%' -> 0). */
  const places = (t: string) => (/\.(\d+)/.exec(t.replace(/<[^>]+>/g, ''))?.[1].length ?? 0);
  it.each(BANKS.QR.filter((q) => q.sorted).map((q) => [q.key, q] as const))('%s', (key, q) => {
    const v = QR_VALUES.get(key);
    expect(v, `${key} needs v (the right answer worked out in code)`).toBeDefined();
    const shown = parseFraction(q.right);
    if (/\//.test(q.right)) expect(shown).toBeCloseTo(v!, 9);
    else expect(Math.abs(shown - v!)).toBeLessThanOrEqual(0.5 * 10 ** -places(q.right) + 1e-9);
    // Wrong answers must differ from the right value as shown.
    q.wrong.forEach((w) => expect(parseFraction(w.t)).not.toBeCloseTo(shown, 9));
  });
  it('figures render as a table or an SVG graph', () => {
    for (const q of BANKS.QR.filter((x) => x.fig)) expect(q.fig).toMatch(/^<(table class="qtab"|svg class="qchart")/);
    expect(BANKS.QR.filter((x) => x.topic === 'qr-data').every((x) => x.fig), 'every table/graph question has a figure').toBe(true);
  });
});
