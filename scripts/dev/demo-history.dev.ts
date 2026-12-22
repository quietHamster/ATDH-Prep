// Writes ui/dev/demo-history.json: a made-up practice history (real item ids and answers)
// so the dashboard and review can be previewed in a browser with `npm run dev`, then
// http://localhost:5173/?demo#data. Dev only: the app build never includes it.
import { writeFileSync, mkdirSync } from 'node:fs';
import { initEngineNode } from '../../geometry/node';
import { resolveItem, setIds } from '../../core/pat/registry';
import { rng } from '../../core/rng';
import type { SessionInput } from '../../ui/storage';

const SUBS = ['aper', 'view', 'angle', 'paper', 'cubes', 'spatial'] as const;
// Seconds per question the student tends to take (falls a little with practice).
const PACE: Record<string, number> = { aper: 58, view: 52, angle: 30, paper: 55, cubes: 40, spatial: 50 };

it('demo history', async () => {
  await initEngineNode();
  const r = rng('demo-history');
  const sessions: SessionInput[] = [];
  const plan: Array<{ day: number; kind: 'drill' | 'full_test'; sub?: string; set: number }> = [];
  let d = 0;
  for (let round = 0; round < 3; round++) {
    for (const s of SUBS) plan.push({ day: d++ % 12, kind: 'drill', sub: s, set: 3 + round });
    plan.push({ day: d++ % 12, kind: 'full_test', set: 1 + round });
  }
  plan.forEach((p, k) => {
    const progress = k / plan.length;
    const ids = p.kind === 'drill' ? setIds(p.sub as never, p.set, 15, 'mixed') : SUBS.flatMap((s) => setIds(s, p.set + 1000, 15, 'mixed'));
    const start = Date.UTC(2026, 11, 1 + Math.floor(k / 2), 17, (k % 2) * 60);
    let t = start;
    const attempts = ids.map((id, i) => {
      const it = resolveItem(id);
      const sub = id.split('.')[0];
      const pRight = 0.55 + 0.3 * progress + (sub === 'angle' ? 0.1 : sub === 'aper' ? -0.1 : 0);
      const blank = p.kind === 'full_test' && i >= ids.length - 4 && progress < 0.5;
      const right = !blank && r.chance(Math.min(0.95, pRight));
      const choice = blank ? null : right ? it.answer : (it.answer + 1 + r.int(0, it.options.length - 2)) % it.options.length;
      const ms = blank ? null : Math.round((PACE[sub] * (1.1 - 0.25 * progress) + r.int(-12, 12)) * 1000);
      t += ms ?? 0;
      return { position: i + 1, itemId: id, subtest: sub, choice, answer: it.answer, revealed: false, msSpent: ms, timestamp: '' };
    });
    const ended = new Date(t).toISOString();
    attempts.forEach((a) => (a.timestamp = ended));
    sessions.push({
      kind: p.kind, section: 'PAT', subtest: p.kind === 'drill' ? p.sub! : null, setNo: p.set,
      startedAt: new Date(start).toISOString(), endedAt: ended, secondsUsed: Math.round((t - start) / 1000),
      timeLimitS: p.kind === 'full_test' ? 4050 : null, attempts,
    });
  });
  mkdirSync('ui/dev', { recursive: true });
  writeFileSync('ui/dev/demo-history.json', JSON.stringify(sessions));
  console.log(`${sessions.length} sessions, ${sessions.reduce((n, s) => n + s.attempts.length, 0)} attempts`);
}, 600_000);
