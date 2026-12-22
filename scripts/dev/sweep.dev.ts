import { initEngineNode } from '../../geometry/node';
import { resolveItem, setIds } from '../../core/pat/registry';
it('sweep', async () => {
  await initEngineNode();
  const N = +(process.env.SWEEP ?? 40);
  for (const s of ['view', 'aper', 'spatial', 'angle', 'paper', 'cubes'] as const) {
    const pos = [0, 0, 0, 0, 0]; let fails = 0, max = 0; const t0 = performance.now();
    for (const L of [1, 2, 3] as const) for (let k = 1; k <= N; k++) {
      const id = s === 'cubes' ? setIds('cubes', 500 + k, 15, L)[k % 15] : `${s}.v1.L${L}.s${500 + k}.q${k % 15 + 1}`;
      const t = performance.now();
      try { pos[resolveItem(id).answer]++; } catch (e) { fails++; console.log('FAIL', id); }
      max = Math.max(max, performance.now() - t);
    }
    console.log(s, 'items', 3 * N, 'fails', fails, 'answer spread', pos.join('/'), 'avg ms', Math.round((performance.now() - t0) / (3 * N)), 'max ms', Math.round(max));
  }
});
