// Review sheets for the Phase 5 rebuilds: Angle Ranking, Paper Folding, Cube Counting.
import { resolveItem, setIds } from '../../core/pat/registry';
import type { Item } from '../../core/items';
import { writeReviewSheet } from './review-sheet';

const plan: Array<1 | 2 | 3> = [1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3];

it('angle review sheet', () => {
  const items = plan.map((L, i) => ({ item: resolveItem(`angle.v1.L${L}.s1.q${i + 1}`) }));
  console.log(writeReviewSheet('angle-ranking', 'Angle Ranking v1: review sheet (20 items)', items));
});

it('paper review sheet', () => {
  const items = plan.map((L, i) => ({ item: resolveItem(`paper.v1.L${L}.s1.q${i + 1}`) }));
  console.log(writeReviewSheet('paper-folding', 'Paper Folding v1: review sheet (20 items)', items));
});

it('cubes review sheet', () => {
  // A real 15-question mixed set (set 1) plus one level-3 set, about 21 questions on 8-9 figures.
  const ids = [...setIds('cubes', 1, 15, 'mixed'), ...setIds('cubes', 2, 15, 3).slice(0, 6)];
  const items: Array<{ item: Item; note?: string }> = ids.map((id) => {
    const it = resolveItem(id);
    return { item: it.group && it.group.index > 0 ? { ...it, figure: '<i style="color:#777">(same figure as above)</i>' } : it };
  });
  console.log(writeReviewSheet('cube-counting', 'Cube Counting v1: review sheet (21 questions on 8 figures)', items));
});
