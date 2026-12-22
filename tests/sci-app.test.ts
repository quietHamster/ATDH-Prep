// Module 2 app pieces: section bookkeeping, dashboard per section, calculator, periodic table.
// @vitest-environment jsdom
import { ELEMENTS, cell } from '../core/sci/elements';
import { forSection, missedItems, type HistoryLike } from '../core/progress';
import { sectionOfSubtest, subtestLabel, subtestsOf } from '../core/sections';
import { dashboardHtml } from '../ui/dashboard';
import { Calc, periodicTableHtml } from '../ui/sci-tools';
import { SessionRecorder } from '../ui/session-recorder';
import { sciSetIds, resolveSciItem } from '../core/sci/registry';
import { resolveItem } from '../core/pat/registry';

describe('sections', () => {
  it('maps subtests and topics to their section', () => {
    expect(sectionOfSubtest('aper')).toBe('PAT');
    expect(sectionOfSubtest('bio-gen')).toBe('BIO');
    expect(sectionOfSubtest('chem-all')).toBe('CHEM');
    expect(subtestsOf('BIO')).toHaveLength(5);
    expect(subtestsOf('CHEM')).toHaveLength(9);
    expect(subtestLabel('chem-ab')).toBe('Acids & bases');
    expect(subtestLabel(null)).toBe('Full Test');
  });
});

/** One PAT drill and one Biology drill, as the app would save them. */
function mixedHistory(): HistoryLike {
  const bioIds = sciSetIds('BIO', 'all', 1, 4);
  const bio = bioIds.map((id) => resolveSciItem(id));
  const at = (sessionId: number, i: number, itemId: string, subtest: string, choice: number, answer: number) =>
    ({ id: sessionId * 100 + i, sessionId, position: i + 1, itemId, subtest, choice, answer, msSpent: 30_000, timestamp: `2026-12-14T0${sessionId}:00:0${i}Z` });
  return {
    sessions: [
      { id: 1, kind: 'drill', section: 'PAT', subtest: 'angle', setNo: 1, startedAt: '2026-12-14T01:00:00Z', secondsUsed: 100 },
      { id: 2, kind: 'drill', section: 'BIO', subtest: 'bio-all', setNo: 1, startedAt: '2026-12-14T02:00:00Z', secondsUsed: 120 },
    ],
    attempts: [
      at(1, 0, 'angle.v1.L1.s1.q1', 'angle', 0, 1),
      ...bio.map((it, i) => at(2, i, it.id, it.subtest, i === 0 ? (it.answer + 1) % 4 : it.answer, it.answer)),
    ],
    reviews: [],
  };
}

describe('dashboard by section', () => {
  it('keeps each section apart', () => {
    const h = mixedHistory();
    expect(forSection(h, 'PAT').attempts).toHaveLength(1);
    expect(forSection(h, 'BIO').attempts).toHaveLength(4);
    expect(forSection(h, 'BIO').sessions.map((s) => s.id)).toEqual([2]);
    expect(forSection(h, 'CHEM').attempts).toHaveLength(0);
    expect(missedItems(forSection(h, 'BIO'))).toHaveLength(1);
  });
  it('shows topics, the 60 s target and the section picker', () => {
    const html = dashboardHtml(mixedHistory(), 'all', 'BIO');
    expect(html).toContain('By topic');
    expect(html).toContain('vs 60 s target');
    expect(html).toContain('data-sec="CHEM"');
    expect(html).toContain('3 of 4 correct');
    expect(dashboardHtml(mixedHistory(), 'all', 'CHEM')).toContain('Nothing saved yet for General Chemistry');
    expect(dashboardHtml(mixedHistory(), 'all', 'PAT')).toContain('vs 45 s target');
  });
  it('a science session saves with its section and topic per question', () => {
    const items = sciSetIds('CHEM', 'chem-gas', 2, 3).map((id) => resolveItem(id));
    const rec = new SessionRecorder(items.map((it) => ({ id: it.id, subtest: it.subtest, answer: it.answer })), { kind: 'drill', section: 'CHEM', subtest: 'chem-gas', setNo: 2, timeLimitS: null });
    const s = rec.finish({ 0: items[0].answer });
    expect(s.section).toBe('CHEM');
    expect(s.attempts.every((a) => a.subtest === 'chem-gas')).toBe(true);
  });
});

describe('calculator', () => {
  const run = (keys: string) => { const c = new Calc(); let d = ''; for (const k of keys.split(' ')) d = c.press(k); return d; };
  it('does basic arithmetic left to right, like a handheld calculator', () => {
    expect(run('1 2 + 3 0 =')).toBe('42');
    expect(run('2 + 3 * 4 =')).toBe('20');
    expect(run('1 0 / 4 =')).toBe('2.5');
    expect(run('0 . 1 + 0 . 2 =')).toBe('0.3');
    expect(run('9 sqrt')).toBe('3');
    expect(run('8 inv')).toBe('0.125');
    expect(run('5 neg * 2 =')).toBe('-10');
    expect(run('1 / 0 =')).toBe('Error');
    expect(run('1 / 0 = C 7')).toBe('7');
    expect(run('6 . 0 2 2 * 1 0 0 0 0 0 0 0 0 0 0 0 =')).toBe('6.022000e+11');
  });
});

describe('periodic table', () => {
  it('has all 118 elements with distinct places and sensible masses', () => {
    expect(ELEMENTS).toHaveLength(118);
    ELEMENTS.forEach((e, i) => expect(e.z).toBe(i + 1));
    const places = new Set(ELEMENTS.map((e) => { const c = cell(e.z); return `${c.row},${c.col}`; }));
    expect(places.size).toBe(118);
    expect(cell(1)).toEqual({ row: 1, col: 1 });
    expect(cell(2)).toEqual({ row: 1, col: 18 });
    expect(cell(5)).toEqual({ row: 2, col: 13 });
    expect(cell(26)).toEqual({ row: 4, col: 8 });   // Fe
    expect(cell(57)).toEqual({ row: 9, col: 3 });   // La below the table
    expect(cell(72)).toEqual({ row: 6, col: 4 });   // Hf
    expect(cell(118)).toEqual({ row: 7, col: 18 }); // Og
    for (let i = 1; i < ELEMENTS.length; i++) {
      // Masses rise with atomic number except the well-known swaps (Ar/K, Co/Ni, Te/I, Th/Pa, U/Np...).
      if (!ELEMENTS[i].synthetic && !ELEMENTS[i - 1].synthetic && ![19, 28, 53, 91].includes(ELEMENTS[i].z)) expect(ELEMENTS[i].mass).toBeGreaterThan(ELEMENTS[i - 1].mass);
    }
    expect(periodicTableHtml()).toContain('>Na<');
  });
});
