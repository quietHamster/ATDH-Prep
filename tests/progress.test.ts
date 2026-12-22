import { counts, missedItems, overall, paceLabel, subtestStats, trend, type HistoryLike } from '../core/progress';

// Two drills and one Full Test, plus one retry.
const T = (m: number) => `2026-12-1${m}T10:00:00.000Z`;
function hist(): HistoryLike {
  return {
    sessions: [
      { id: 1, kind: 'drill', subtest: 'angle', setNo: 4, startedAt: T(1), secondsUsed: 120 },
      { id: 2, kind: 'full_test', subtest: null, setNo: 2, startedAt: T(2), secondsUsed: 200 },
      { id: 3, kind: 'drill', subtest: 'angle', setNo: 5, startedAt: T(3), secondsUsed: 60 },
    ],
    attempts: [
      // drill 1: right, wrong, blank (skipped, does not count)
      { id: 1, sessionId: 1, position: 1, itemId: 'angle.v1.L1.s4.q1', subtest: 'angle', choice: 0, answer: 0, msSpent: 30_000, timestamp: T(1) },
      { id: 2, sessionId: 1, position: 2, itemId: 'angle.v1.L1.s4.q2', subtest: 'angle', choice: 1, answer: 2, msSpent: 50_000, timestamp: T(1) },
      { id: 3, sessionId: 1, position: 3, itemId: 'angle.v1.L1.s4.q3', subtest: 'angle', choice: null, answer: 2, msSpent: null, timestamp: T(1) },
      // full test: angle right, cubes blank (counts as missed), cubes wrong with a 20 min gap (no timing)
      { id: 4, sessionId: 2, position: 1, itemId: 'angle.v1.L1.s1002.q1', subtest: 'angle', choice: 3, answer: 3, msSpent: 40_000, timestamp: T(2) },
      { id: 5, sessionId: 2, position: 2, itemId: 'cubes.v1.L1.s1002.f1.q1of2', subtest: 'cubes', choice: null, answer: 1, msSpent: null, timestamp: T(2) },
      { id: 6, sessionId: 2, position: 3, itemId: 'cubes.v1.L1.s1002.f1.q2of2', subtest: 'cubes', choice: 0, answer: 4, msSpent: 1_200_000, timestamp: T(2) },
      // drill 3: the item missed in drill 1 comes back and is answered right
      { id: 7, sessionId: 3, position: 1, itemId: 'angle.v1.L1.s4.q2', subtest: 'angle', choice: 2, answer: 2, msSpent: 60_000, timestamp: T(3) },
    ],
    reviews: [
      { itemId: 'cubes.v1.L1.s1002.f1.q2of2', choice: 4, answer: 4, timestamp: T(4) },
    ],
  };
}

describe('progress: counting rules', () => {
  it('drill blanks are skipped, Full Test blanks count as missed', () => {
    expect(counts({ choice: null } as never, 'drill')).toBe(false);
    expect(counts({ choice: null } as never, 'full_test')).toBe(true);
    expect(counts({ choice: 2 } as never, 'drill')).toBe(true);
  });

  it('per-subtest accuracy, recent accuracy and seconds (long breaks left out)', () => {
    const [angle, cubes] = subtestStats(hist(), ['angle', 'cubes']);
    expect(angle).toMatchObject({ answered: 4, correct: 3, accuracy: 0.75, timedCount: 4 });
    expect(angle.avgSeconds).toBeCloseTo((30 + 50 + 40 + 60) / 4);
    expect(cubes).toMatchObject({ answered: 2, correct: 0, accuracy: 0, avgSeconds: null, timedCount: 0 });
    const [none] = subtestStats(hist(), ['paper']);
    expect(none).toMatchObject({ answered: 0, accuracy: null, recentAccuracy: null, avgSeconds: null });
  });

  it('retries never change scores', () => {
    const h = hist();
    const before = overall(h);
    h.reviews.push({ itemId: 'angle.v1.L1.s4.q2', choice: 0, answer: 2, timestamp: T(5) });
    expect(overall(h)).toEqual(before);
    expect(before).toMatchObject({ answered: 6, correct: 3, sessions: 3, fullTests: 1 });
  });

  it('recent accuracy uses only the last 30 counted questions', () => {
    const h: HistoryLike = { sessions: [{ id: 1, kind: 'drill', subtest: 'paper', setNo: 1, startedAt: T(1), secondsUsed: 1 }], attempts: [], reviews: [] };
    for (let i = 0; i < 40; i++) h.attempts.push({ id: i, sessionId: 1, position: i + 1, itemId: `paper.v1.L1.s1.q${i}`, subtest: 'paper', choice: i < 10 ? 1 : 0, answer: 0, msSpent: 1000, timestamp: T(1) });
    const [s] = subtestStats(h, ['paper']);
    expect(s.accuracy).toBe(0.75);
    expect(s.recentAccuracy).toBe(1);
  });
});

describe('progress: score trend', () => {
  it('all sessions, oldest first', () => {
    const t = trend(hist());
    expect(t.map((p) => [p.sessionId, p.correct, p.counted, p.pct])).toEqual([[1, 1, 2, 50], [2, 1, 3, 33], [3, 1, 1, 100]]);
    expect(t[0].secondsPerQuestion).toBe(60);
  });
  it('Full Tests only', () => {
    expect(trend(hist(), 'full_test').map((p) => p.sessionId)).toEqual([2]);
  });
  it('one subtest: its drills plus its part of each Full Test', () => {
    const t = trend(hist(), 'cubes');
    expect(t.map((p) => [p.sessionId, p.pct])).toEqual([[2, 0]]);
    expect(trend(hist(), 'angle').map((p) => [p.sessionId, p.counted, p.pct])).toEqual([[1, 2, 50], [2, 1, 100], [3, 1, 100]]);
  });
});

describe('progress: missed questions', () => {
  it('one entry per item, newest miss first, fixed by a later right answer or retry', () => {
    const m = missedItems(hist());
    expect(m.map((x) => [x.itemId, x.choice, x.fixed])).toEqual([
      ['cubes.v1.L1.s1002.f1.q1of2', null, false],
      ['cubes.v1.L1.s1002.f1.q2of2', 0, true],
      ['angle.v1.L1.s4.q2', 1, true],
    ]);
    expect(m.find((x) => x.itemId.endsWith('q2of2'))!.retries).toBe(1);
    expect(m.every((x) => x.itemId !== 'angle.v1.L1.s4.q3')).toBe(true); // skipped drill blank
  });

  it('a wrong retry after a right one puts it back on the to-fix list; missing again counts', () => {
    const h = hist();
    h.reviews.push({ itemId: 'cubes.v1.L1.s1002.f1.q2of2', choice: 1, answer: 4, timestamp: T(5) });
    expect(missedItems(h).find((x) => x.itemId.endsWith('q2of2'))!.fixed).toBe(false);
    h.attempts.push({ id: 9, sessionId: 3, position: 2, itemId: 'angle.v1.L1.s4.q2', subtest: 'angle', choice: 0, answer: 2, msSpent: 1, timestamp: T(6) });
    const a = missedItems(h).find((x) => x.itemId === 'angle.v1.L1.s4.q2')!;
    expect([a.timesMissed, a.fixed, a.choice]).toEqual([2, false, 0]);
  });

  it('pace label against 45 s', () => {
    expect(paceLabel(null).onPace).toBeNull();
    expect(paceLabel(40)).toEqual({ text: 'on pace (5 s under)', onPace: true });
    expect(paceLabel(52.4)).toEqual({ text: '7 s over target', onPace: false });
  });
});
