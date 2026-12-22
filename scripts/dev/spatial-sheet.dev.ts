import { generateSpatial, symmetries, SOLIDS } from '../../core/pat/spatial';
import { rng } from '../../core/rng';
import { spatialItem } from '../../render/pat-items';
import { writeReviewSheet } from './review-sheet';
it('spatial review sheet', () => {
  for (const k of Object.keys(SOLIDS)) {
    const P = SOLIDS[k](rng(k));
    const s = symmetries(P);
    console.log(k, 'faces', P.faces.length, 'proper', s.filter((g) => g.proper).length, 'mirror', s.filter((g) => !g.proper).length);
  }
  const items = [];
  const plan: Array<1 | 2 | 3> = [1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3];
  const ts: number[] = [];
  for (let i = 0; i < plan.length; i++) {
    const id = `spatial.v1.L${plan[i]}.s1.q${i + 1}`;
    const t = performance.now();
    const res = generateSpatial(id, plan[i]);
    ts.push(performance.now() - t);
    items.push({ item: spatialItem(id, res), note: `${res.data.solid}, ${Math.round(ts[i])} ms` });
  }
  console.log('avg ms', ts.reduce((a, b) => a + b, 0) / ts.length, 'max', Math.max(...ts));
  console.log(writeReviewSheet('spatial-relations', 'Spatial Relations v1: review sheet (20 items)', items));
});
