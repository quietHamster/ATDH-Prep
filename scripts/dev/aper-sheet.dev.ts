import { initEngineNode } from '../../geometry/node';
import { generateApertures } from '../../core/pat/apertures';
import { aperItem } from '../../render/pat-items';
import { writeReviewSheet } from './review-sheet';
it('apertures review sheet', async () => {
  await initEngineNode();
  const items = [];
  const plan: Array<1 | 2 | 3> = [1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3];
  const ts: number[] = [];
  for (let i = 0; i < plan.length; i++) {
    const id = `aper.v1.L${plan[i]}.s1.q${i + 1}`;
    const t = performance.now();
    const res = generateApertures(id, plan[i]);
    ts.push(performance.now() - t);
    items.push({ item: aperItem(id, res), note: `axis ${res.data.axis}, ${Math.round(ts[i])} ms, distinct ${res.check.minDistinct.toFixed(2)}` });
  }
  console.log('avg ms', ts.reduce((a, b) => a + b, 0) / ts.length, 'max', Math.max(...ts));
  console.log(writeReviewSheet('apertures', 'Apertures v1: review sheet (20 items)', items));
});
