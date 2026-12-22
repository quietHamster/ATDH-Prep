// @vitest-environment jsdom
// Phase 6: missed-question review rebuilds exact items from saved ids (every version),
// marks the student's answer and the right one, and saves retries; dashboard renders;
// Cube Counting explanations walk through one cube side by side.
import { initEngineNode } from '../geometry/node';
import { resolveItem, setIds } from '../core/pat/registry';
import { generateCubes } from '../core/pat/cubes';
import { cubeWalkthrough, cubesItem, CUBE_MARK } from '../render/pat-items';
import { memoryStore } from '../ui/storage';
import { dashboardHtml, renderReview, reviewBodyHtml, trendHtml } from '../ui/dashboard';
import { missedItems, trend } from '../core/progress';

beforeAll(async () => { await initEngineNode(); }, 60_000);

const OLD_AND_NEW_IDS = [
  'aper.proto1.s12.q3', 'cubes.proto1.s3.q5', 'paper.proto1.s1007.q2', // prototype history (app 0.2.0)
  'view.v1.L2.s12.q3', 'aper.v1.L3.s5.q15', 'spatial.v1.L1.s1.q1',     // Phase 4
  'angle.v1.L2.s9.q4', 'paper.v1.L3.s1002.q12', 'cubes.v1.L2.s12.f3.q2of3', // Phase 5
];

describe('review: saved ids rebuild the exact item', () => {
  it.each(OLD_AND_NEW_IDS)('%s', (id) => {
    const a = resolveItem(id), b = resolveItem(id);
    expect(a.id).toBe(id);
    expect(a.figure + a.options.join('')).toBe(b.figure + b.options.join(''));
    expect(a.answer).toBeGreaterThanOrEqual(0);
    expect(a.explanation.length).toBeGreaterThan(20);
    const m = { itemId: id, subtest: a.subtest, choice: (a.answer + 1) % a.options.length, answer: a.answer, when: '', kind: 'drill' as const, sessionId: 1, timesMissed: 1, fixed: false, retries: 0 };
    const html = reviewBodyHtml(a, m);
    expect(html).toContain('Correct answer');
    expect(html).toContain('Your answer');
    expect(html).toContain(a.explanation);
  });

  it('later questions of a cube figure still show the figure in the review', () => {
    const it2 = resolveItem('cubes.v1.L2.s12.f3.q2of3');
    expect(it2.group!.index).toBe(1);
    expect(reviewBodyHtml(it2, { choice: null } as never)).toContain(it2.figure);
  });
});

describe('Cube Counting walk-through', () => {
  it('for 150 figures: the chosen cube has exactly k painted sides, side by side', () => {
    const hiddenPicks = [0, 0];
    for (const level of [1, 2, 3] as const) {
      for (let s = 1; s <= 50; s++) {
        const res = generateCubes(`cubes.v1.L${level}.s${s}.f1`, level);
        for (const q of res.data.questions) {
          const w = cubeWalkthrough(res, q.k);
          expect(res.data.painted[w.cube]).toBe(q.k);
          expect(w.paintedCount).toBe(q.k);
          expect(w.faces).toHaveLength(6);
          // Prefer a cube the student can see; a visible one is shaded in the small figure.
          const visibleExists = res.data.painted.some((p, i) => p === q.k && !res.data.hidden.includes(i));
          if (visibleExists) expect(res.data.hidden).not.toContain(w.cube);
          if (!res.data.hidden.includes(w.cube)) { expect(w.svg).toContain(CUBE_MARK); expect(w.where).toContain('(shaded)'); hiddenPicks[0]++; }
          else hiddenPicks[1]++;
        }
      }
    }
    // Almost always a visible cube.
    expect(hiddenPicks[1]).toBeLessThan(hiddenPicks[0] / 5); // hidden only when no visible cube fits
  });

  it('explanation says the paint is not drawn and names the cube', () => {
    const res = generateCubes('cubes.v1.L2.s12.f3', 2);
    const item = cubesItem('cubes.v1.L2.s12.f3.q1of2', res, 0, 2);
    expect(item.explanation).toContain('plain line art');
    expect(item.explanation).toMatch(/Walk-through, one cube with exactly \w+ painted/);
    expect(item.explanation).toMatch(/stack in the (front|back|middle|\w+ row from the front) row?/);
    expect(item.explanation).toContain('Bottom: never painted');
    // The question figure itself stays plain line art.
    expect(item.figure).not.toContain(CUBE_MARK);
  });
});

async function seeded() {
  const store = memoryStore();
  const ids = setIds('cubes', 3, 15, 'mixed');
  const items = ids.map((id) => resolveItem(id));
  await store.saveSession({
    kind: 'drill', section: 'PAT', subtest: 'cubes', setNo: 3, startedAt: '2026-12-10T10:00:00.000Z', endedAt: '2026-12-10T10:10:00.000Z', secondsUsed: 600, timeLimitS: null,
    attempts: items.map((it, i) => ({ position: i + 1, itemId: it.id, subtest: 'cubes', choice: i < 4 ? (it.answer + 1) % 5 : it.answer, answer: it.answer, revealed: false, msSpent: 30_000 + i * 1000, timestamp: '2026-12-10T10:10:00.000Z' })),
  });
  await store.saveSession({
    kind: 'full_test', section: 'PAT', subtest: null, setNo: 1, startedAt: '2026-12-11T10:00:00.000Z', endedAt: '2026-12-11T11:00:00.000Z', secondsUsed: 3000, timeLimitS: 4050,
    attempts: [{ position: 1, itemId: 'angle.proto1.s1001.q1', subtest: 'angle', choice: null, answer: 2, revealed: false, msSpent: null, timestamp: '2026-12-11T11:00:00.000Z' }],
  });
  return store;
}

describe('dashboard', () => {
  it('shows tiles, a row per subtest, the pace check and a trend chart', async () => {
    const h = await (await seeded()).getHistory();
    const html = dashboardHtml(h);
    for (const s of ['Questions answered', 'Seconds per question', 'Cube Counting', 'Angle Ranking', 'Paper Folding', 'Score trend', 'Show as a table', 'vs 45 s target']) expect(html).toContain(s);
    expect(html).toContain('4 to review'); // the 4 cube misses
    expect(html).toContain('1 to review'); // the Full Test blank (Angle Ranking)
    expect(trendHtml(trend(h), 'all')).toContain('<polyline');
    expect(trendHtml([], 'paper')).toContain('No sessions yet');
    expect(dashboardHtml({ sessions: [], attempts: [], reviews: [] })).toContain('Nothing saved yet');
  });
});

describe('review page', () => {
  it('lists misses, draws each item, and a retry is saved and marks it fixed', async () => {
    const store = await seeded();
    const root = document.createElement('div');
    document.body.appendChild(root);
    await renderReview({ root, store, active: () => true, go: () => {} }, root);
    await vi.waitFor(() => expect(root.querySelectorAll('.rv .exp').length).toBe(5), { timeout: 20_000 });
    expect(root.querySelectorAll('.rv')).toHaveLength(5);
    expect(root.textContent).toContain('left blank');
    expect(root.querySelector('.rv .fig svg')).not.toBeNull();
    // Retry the first cube question shown and get it right.
    const card = Array.from(root.querySelectorAll<HTMLElement>('.rv')).find((c) => c.dataset.item!.startsWith('cubes'))!;
    const item = resolveItem(card.dataset.item!);
    card.querySelector<HTMLButtonElement>('[data-retry]')!.click();
    expect(card.querySelector('.opt.right')).toBeNull();
    card.querySelectorAll<HTMLElement>('.opt')[item.answer].click();
    expect(card.querySelector('[data-chip]')!.textContent).toBe('Fixed');
    await vi.waitFor(async () => expect((await store.getHistory()).reviews).toHaveLength(1));
    const h = await store.getHistory();
    expect(h.reviews[0]).toMatchObject({ itemId: item.id, choice: item.answer, answer: item.answer });
    expect(missedItems(h).find((m) => m.itemId === item.id)!.fixed).toBe(true);
  }, 60_000);
});
