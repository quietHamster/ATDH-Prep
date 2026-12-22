// Module 3: every Reading Comprehension passage and question follows the authoring rules
// in core/rc/types.ts, and ids round-trip.
// @vitest-environment jsdom
import { PASSAGES } from '../core/rc/bank';
import { choicesOf, formPassages, passageItemIds, rcItem, resolveRcItem, testOrder, uniqueForms } from '../core/rc/registry';
import { RC_INFO, RC_TYPES } from '../core/rc/topics';
import { isTfn, type RcChoiceQ } from '../core/rc/types';
import { resolveItem } from '../core/pat/registry';
import { sectionOfSubtest, subtestLabel, subtestsOf } from '../core/sections';
import { markSelection, clearHighlights } from '../ui/rc-tools';

const words = (t: string) => t.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').split(/\s+/).filter(Boolean).length;
const plain = (t: string) => t.replace(/<[^>]+>/g, '').replace(/[‘’]/g, "'").toLowerCase();

describe('passages', () => {
  it('have unique keys and titles', () => {
    expect(new Set(PASSAGES.map((p) => p.key)).size).toBe(PASSAGES.length);
    expect(new Set(PASSAGES.map((p) => p.title)).size).toBe(PASSAGES.length);
    PASSAGES.forEach((p) => expect(p.key).toMatch(/^p\d{2}$/));
  });
  it.each(PASSAGES.map((p) => [p.key, p] as const))('%s: 5-7 paragraphs, 450-500 words, 8 questions', (_k, p) => {
    expect(p.paras.length).toBeGreaterThanOrEqual(5);
    expect(p.paras.length).toBeLessThanOrEqual(7);
    const n = p.paras.reduce((a, t) => a + words(t), 0);
    expect(n).toBeGreaterThanOrEqual(450);
    expect(n).toBeLessThanOrEqual(500);
    expect(p.qs).toHaveLength(RC_INFO.questionsPerPassage);
  });
  it.each(PASSAGES.map((p) => [p.key, p] as const))('%s: questions cite real paragraphs and mix the types', (_k, p) => {
    for (const q of p.qs) {
      expect(q.cite.length).toBeGreaterThan(0);
      q.cite.forEach((c) => { expect(c).toBeGreaterThanOrEqual(1); expect(c).toBeLessThanOrEqual(p.paras.length); });
      expect(q.why.length).toBeGreaterThan(20);
    }
    // At least 3 of the 4 types per passage, and at least one main-idea question.
    expect(new Set(p.qs.map((q) => q.type)).size).toBeGreaterThanOrEqual(3);
    expect(p.qs.some((q) => q.type === 'rc-main')).toBe(true);
    expect(new Set(p.qs.map((q) => q.stem)).size).toBe(p.qs.length);
  });
  it.each(PASSAGES.map((p) => [p.key, p] as const))('%s: word questions quote words found in the cited paragraph', (_k, p) => {
    for (const q of p.qs.filter((x) => x.type === 'rc-word')) {
      const quoted = /<i>([^<]+)<\/i>/.exec(q.stem);
      expect(quoted, q.stem).not.toBeNull();
      const inCited = q.cite.some((c) => plain(p.paras[c - 1]).includes(plain(quoted![1])));
      expect(inCited, `"${quoted![1]}" not in paragraph ${q.cite}`).toBe(true);
      const m = /paragraph (\d)/.exec(q.stem);
      if (m) expect(q.cite).toContain(+m[1]);
    }
  });
  it.each(PASSAGES.map((p) => [p.key, p] as const))('%s: every wrong choice has a reason', (_k, p) => {
    for (const q of p.qs) {
      const ch = choicesOf(q);
      expect(ch.filter((c) => c.ok)).toHaveLength(1);
      ch.filter((c) => !c.ok).forEach((c) => expect((c.why ?? '').length, q.stem).toBeGreaterThan(15));
      expect(new Set(ch.map((c) => c.t)).size).toBe(ch.length);
      if (!isTfn(q)) ch.forEach((c) => expect(c.t).not.toMatch(/all of the above|none of the above/i));
    }
  });
});

describe('the whole bank', () => {
  const four = PASSAGES.flatMap((p) => p.qs.filter((q) => !isTfn(q))) as RcChoiceQ[];
  it('uses every answer letter (A-D at least 15% each once the bank is complete)', () => {
    const counts = [0, 1, 2, 3].map((k) => four.filter((q) => q.pos === k).length);
    counts.forEach((c) => expect(c / four.length).toBeGreaterThanOrEqual(PASSAGES.length >= 10 ? 0.15 : 0.1));
  });
  it('makes the right answer the longest choice neither too often (at most 40%) nor too rarely (at least 15%)', () => {
    const longest = four.filter((q) => q.right.length > Math.max(...q.wrong.map((w) => w.t.length))).length;
    expect(longest / four.length).toBeLessThanOrEqual(0.4);
    // ...nor too rarely, or "never pick the longest" becomes a trick (checked once the bank is complete).
    if (PASSAGES.length >= 30) expect(longest / four.length).toBeGreaterThanOrEqual(0.15);
  });
  it('has some three-choice true / false / not-enough-information questions, with all three answers used once the bank is complete', () => {
    const t = PASSAGES.flatMap((p) => p.qs.filter(isTfn));
    expect(t.length).toBeGreaterThanOrEqual(PASSAGES.length);
    if (PASSAGES.length >= 10) for (const k of ['T', 'F', 'N']) expect(t.filter((q) => q.tfn === k).length).toBeGreaterThanOrEqual(3);
  });
  it('covers every question type', () => {
    for (const t of RC_TYPES) expect(PASSAGES.some((p) => p.qs.some((q) => q.type === t.id))).toBe(true);
  });
});

describe('items and forms', () => {
  it('round-trips every id through both resolvers', () => {
    for (const p of PASSAGES) passageItemIds(p).forEach((id, i) => {
      expect(id).toBe(`rc.v1.${p.key}.q${i + 1}`);
      const a = resolveRcItem(id), b = resolveItem(id);
      expect(b).toEqual(a);
      expect(a.section).toBe('RC');
      expect(a.group).toEqual({ key: p.key, index: i, size: 8 });
      expect(a.options[a.answer]).toBe(choicesOf(p.qs[i]).find((c) => c.ok)!.t);
      expect(a.figure).toContain('class="cite"');
      expect(a.explanation).toContain(`${'ABCD'[a.answer]} is correct`);
    });
    expect(() => resolveRcItem('rc.v1.p99.q1')).toThrow();
    expect(() => resolveRcItem('rc.v2.p01.q1')).toThrow();
  });
  it('keeps the answer key of shipped questions (sample passages)', () => {
    const key = (k: string) => PASSAGES.find((p) => p.key === k)!.qs.map((_q, i) => 'ABCD'[rcItem(PASSAGES.find((p) => p.key === k)!, i).answer]).join('');
    expect(key('p01')).toBe('CADBBCAD');
    expect(key('p02')).toBe('BDACBAAD');
  });
  it('builds Full Test forms of up to 5 passages from different subjects', () => {
    expect(testOrder()).toHaveLength(PASSAGES.length);
    const f1 = formPassages(1);
    expect(f1.length).toBe(Math.min(5, PASSAGES.length));
    expect(new Set(f1.map((p) => p.key)).size).toBe(f1.length);
    if (PASSAGES.length >= 30) {
      expect(uniqueForms()).toBe(6);
      const seen = new Set<string>();
      for (let f = 1; f <= 6; f++) {
        const ps = formPassages(f);
        expect(new Set(ps.map((p) => p.area)).size).toBe(5);
        ps.forEach((p) => seen.add(p.key));
      }
      expect(seen.size).toBe(30);
    }
  });
  it('maps question types to the Reading section', () => {
    expect(subtestsOf('RC')).toEqual(['rc-main', 'rc-infer', 'rc-rel', 'rc-word']);
    expect(sectionOfSubtest('rc-word')).toBe('RC');
    expect(sectionOfSubtest('rc-passage')).toBe('RC');
    expect(subtestLabel('rc-infer')).toBe('Inferences');
  });
});

describe('highlighter', () => {
  it('marks a selection inside one paragraph, never across paragraphs, and clears', () => {
    const root = document.createElement('div');
    root.innerHTML = '<p data-n="1"><span class="pn">1</span>Saliva is mostly water.</p><p data-n="2"><span class="pn">2</span>Enamel dissolves below 5.5.</p>';
    const t1 = root.querySelectorAll('p')[0].lastChild!, t2 = root.querySelectorAll('p')[1].lastChild!;
    const r = document.createRange(); r.setStart(t1, 0); r.setEnd(t1, 6);
    expect(markSelection(root, r)).toBe(true);
    expect(root.querySelector('mark.hl')!.textContent).toBe('Saliva');
    const across = document.createRange(); across.setStart(root.querySelectorAll('p')[0].lastChild!, 2); across.setEnd(t2, 4);
    expect(markSelection(root, across)).toBe(false);
    clearHighlights(root);
    expect(root.querySelector('mark')).toBeNull();
    expect(root.querySelectorAll('p')[0].textContent).toBe('1Saliva is mostly water.');
  });
});

describe('reading on the dashboard', () => {
  it('lists question types against the 75 s target', async () => {
    const { dashboardHtml } = await import('../ui/dashboard');
    const ids = passageItemIds(PASSAGES[0]);
    const items = ids.map((id) => resolveRcItem(id));
    const h = {
      sessions: [{ id: 1, kind: 'drill', section: 'RC', subtest: 'rc-passage', setNo: 1, startedAt: '2026-12-14T01:00:00Z', secondsUsed: 500 }],
      attempts: items.map((it, i) => ({ id: i + 1, sessionId: 1, position: i + 1, itemId: it.id, subtest: it.subtest, choice: i === 0 ? (it.answer + 1) % 3 : it.answer, answer: it.answer, msSpent: 60_000, timestamp: `2026-12-14T01:0${i}:00Z` })),
      reviews: [],
    };
    const html = dashboardHtml(h as never, 'all', 'RC');
    expect(html).toContain('By question type');
    expect(html).toContain('vs 75 s target');
    expect(html).toContain('7 of 8 correct');
    expect(html).toContain('Passage 1 drill');
  });
});
