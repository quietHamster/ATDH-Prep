// Batch visual review sheet: N items of one subtest on one page (figure, choices, answer, explanation).
import fs from 'node:fs';
import path from 'node:path';
import type { Item } from '../../core/items';

export function writeReviewSheet(name: string, title: string, items: Array<{ item: Item; note?: string }>, outDir = 'out/review') {
  fs.mkdirSync(outDir, { recursive: true });
  const L = 'ABCDE';
  const cards = items.map(({ item, note }, n) => `<div class="card"><div class="hd"><b>${n + 1}. ${item.stem}</b> <span class="meta">level ${item.difficulty} &middot; ${item.id}${note ? ' &middot; ' + note : ''}</span></div>
<div class="fig">${item.figure}</div>
<div class="opts">${item.options.map((o, i) => `<div class="opt${i === item.answer ? ' ans' : ''}"><span class="lt">${L[i]}</span>${o}</div>`).join('')}</div>
<div class="exp">${item.explanation}</div></div>`).join('\n');
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title><style>
body{font:13px Arial,sans-serif;margin:14px;width:1160px;color:#111}h1{font-size:18px;margin:0 0 4px}
.card{border-top:1px solid #bbb;padding:8px 0 10px;break-inside:avoid}.hd{margin-bottom:4px}.meta{color:#777;font-size:11px}
.fig{margin:4px 0}.opts{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-start}.opt{display:flex;gap:4px;align-items:flex-start;padding:2px;border:2px solid transparent}
.opt.ans{border-color:#2a8a3a}.row{display:flex;gap:12px;align-items:flex-end}.view{display:inline-flex;flex-direction:column;align-items:center}.cap{font-size:12px;font-weight:bold}.seq{font-size:14px}.lt{font-weight:bold}.exp{color:#333;margin-top:4px;font-size:12px}.exp ul{margin:2px 0 0 18px;padding:0}
</style></head><body><h1>${title}</h1><p>Correct choice has a green frame (review sheet only). All figures are generated; nothing is copied from ADA material.</p>${cards}</body></html>`;
  const file = path.join(outDir, `${name}.html`);
  fs.writeFileSync(file, html);
  return file;
}
