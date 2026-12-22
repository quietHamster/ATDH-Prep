// Where the right answer lands (A-D) for each Quantitative Reasoning template and level,
// over 300 seeds. Run: npx vitest run -c vitest.dev.config.ts scripts/dev/qr-stats
import { resolveSciItem } from '../../core/sci/registry';
import { QR_TEMPLATES } from '../../core/sci/templates';

it('answer positions per template and level', () => {
  for (const t of QR_TEMPLATES) for (const L of [1, 2, 3]) {
    const c = [0, 0, 0, 0];
    for (let s = 1; s <= 300; s++) c[resolveSciItem(`qr.v1.${t.key}.L${L}.s${s}.q1`).answer]++;
    console.log(`${t.key} L${L}: ${c.join(' ')}`);
  }
});
