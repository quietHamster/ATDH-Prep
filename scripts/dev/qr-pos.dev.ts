// Right-answer letter of every written Quantitative Reasoning question, by topic (author aid).
import { BANKS, authoredItem } from '../../core/sci/registry';
it('positions', () => {
  for (const t of ['qr-alg', 'qr-prob', 'qr-data', 'qr-word']) {
    const rows = BANKS.QR.filter((q) => q.topic === t).map((q) => `${q.key}:${'ABCD'[authoredItem('QR', q).answer]}${q.sorted ? '' : '*'}`);
    console.log(t, rows.join(' '));
  }
});
