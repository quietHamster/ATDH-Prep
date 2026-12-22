// Bank statistics for authors: counts, levels, A-D spread and how often the right answer is the longest choice.
import { BANKS, authoredItem } from '../../core/sci/registry';
import { topicsOf, type SciSection } from '../../core/sci/topics';
const plain = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, 'x');
it('stats', () => {
  for (const s of ['BIO', 'CHEM', 'LU', 'QR'] as SciSection[]) for (const t of topicsOf(s)) {
    const qs = BANKS[s].filter((q) => q.topic === t.id);
    const lv = [1, 2, 3].map((l) => qs.filter((q) => q.level === l).length);
    const ab = [0, 0, 0, 0]; qs.forEach((q) => ab[authoredItem(s, q).answer]++);
    const unsorted = qs.filter((q) => !q.sorted);
    const longest = unsorted.filter((q) => q.wrong.every((w) => plain(w.t).length < plain(q.right).length)).length;
    console.log(`${t.id.padEnd(12)} n=${String(qs.length).padStart(3)} L1/2/3=${lv.join('/')} ABCD=${ab.join('/')} rightLongest=${Math.round(100 * longest / Math.max(1, unsorted.length))}% (${longest}/${unsorted.length})`);
  }
});
