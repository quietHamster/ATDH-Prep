import { SessionRecorder } from '../ui/session-recorder';

describe('SessionRecorder', () => {
  const items = [0, 1, 2].map((i) => ({ id: `angle.proto1.s4.q${i + 1}`, subtest: 'angle', answer: i }));
  const meta = { kind: 'drill' as const, section: 'PAT' as const, subtest: 'angle', setNo: 4, timeLimitS: null };

  it('records choices, correctness inputs, reveal flags and first-pick gaps', () => {
    let t = 1_000_000;
    const rec = new SessionRecorder(items, meta, () => t);
    t += 5000; rec.pick(0);
    t += 7000; rec.pick(2);
    t += 1000; rec.pick(0);          // changing an answer adds no time
    rec.reveal(1);
    t += 2000;
    const s = rec.finish({ 0: 0, 2: 1 });
    expect(s.secondsUsed).toBe(15);
    expect(s.attempts.map((a) => [a.position, a.choice, a.answer, a.revealed, a.msSpent])).toEqual([
      [1, 0, 0, false, 5000],
      [2, null, 1, true, null],
      [3, 1, 2, false, 7000],
    ]);
    expect(s.startedAt).toBe(new Date(1_000_000).toISOString());
    expect(s.attempts[0].itemId).toBe('angle.proto1.s4.q1');
  });

  it('uses the given seconds when the caller supplies them (full test timer)', () => {
    const rec = new SessionRecorder(items, { ...meta, kind: 'full_test', subtest: null, timeLimitS: 4050 });
    expect(rec.finish({}, 4050).secondsUsed).toBe(4050);
  });
});
