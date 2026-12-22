import { initEngineNode } from '../../geometry/node';
import { generateView } from '../../core/pat/view-recognition';
import { viewItem } from '../../render/pat-items';
import { writeReviewSheet } from './review-sheet';
it('view recognition review sheet', async () => {
  await initEngineNode();
  const items = [];
  const plan: Array<1 | 2 | 3> = [1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3];
  for (let i = 0; i < plan.length; i++) {
    const id = `view.v1.L${plan[i]}.s1.q${i + 1}`;
    const res = generateView(id, plan[i]);
    items.push({ item: viewItem(id, res), note: `${res.data.part.base.kind}: ${res.data.part.features.map((f) => f.t).join(', ')}` });
  }
  console.log(writeReviewSheet('view-recognition', 'View Recognition v1: review sheet (20 items)', items));
});
