// Review sheet for Module 3: every Reading Comprehension passage with its 8 questions,
// answers and explanations. Output: out/review/reading.html (or the keys in RC_SHEET).
import fs from 'node:fs';
import { PASSAGES } from '../../core/rc/bank';
import { passageHtml, rcItem } from '../../core/rc/registry';
import { RC_AREAS, rcTypeById } from '../../core/rc/topics';

const L = 'ABCD';
const words = (t: string) => t.split(/\s+/).filter(Boolean).length;

export function readingSheet(file: string, title: string, intro: string, keys?: string[]) {
  const ps = keys ? PASSAGES.filter((p) => keys.includes(p.key)) : PASSAGES;
  const body = ps.map((p) => {
    const n = p.paras.reduce((a, t) => a + words(t), 0);
    const qs = p.qs.map((_q, i) => {
      const it = rcItem(p, i);
      return `<div class="card"><div class="hd"><b>${i + 1}.</b> ${it.stem} <span class="meta">${rcTypeById(it.subtest)!.name} &middot; ${it.id}</span></div>
<div class="opts">${it.options.map((o, k) => `<div class="opt${k === it.answer ? ' ans' : ''}"><span class="lt">${L[k]}</span> ${o}</div>`).join('')}</div>
<div class="exp">${it.explanation}</div></div>`;
    }).join('\n');
    return `<section><h2>Passage ${PASSAGES.indexOf(p) + 1} (${p.key}) &middot; ${RC_AREAS[p.area]} &middot; ${n} words</h2><div class="pass">${passageHtml(p)}</div>${qs}</section>`;
  }).join('\n');
  fs.mkdirSync(`out/review/${file.includes('/') ? file.slice(0, file.lastIndexOf('/')) : ''}`, { recursive: true });
  fs.writeFileSync(`out/review/${file}`, `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title><style>
body{font:13.5px/1.4 Arial,sans-serif;margin:16px;width:980px;color:#111}h1{font-size:19px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;color:#0f6e6e}
section{border-top:3px solid #0f6e6e;margin-top:18px}
.pass{background:#fafbfc;border:1px solid #ddd;border-radius:8px;padding:6px 14px;margin-bottom:8px}.rct{font-size:16px;margin:8px 0}
.pass p{font-size:14px;line-height:1.55;position:relative;padding-left:28px;margin:0 0 9px}.pn{position:absolute;left:0;font-weight:bold;color:#0f6e6e;font-size:12px}
.card{border-top:1px solid #bbb;padding:8px 0 10px;break-inside:avoid}.meta{color:#888;font-size:11px;margin-left:6px}
.opts{margin:6px 0 4px 14px}.opt{padding:2px 6px;border:2px solid transparent;border-radius:6px;margin:2px 0}.opt.ans{border-color:#2a8a3a;background:#eef8f0}.lt{font-weight:bold;color:#555}
.exp{color:#333;margin:4px 0 0 14px;font-size:12.5px;background:#f4f6f8;padding:6px 8px;border-radius:6px}.exp ul{margin:3px 0 3px 18px;padding:0}.ref{color:#666;font-size:12px}
</style></head><body><h1>${title}</h1><p>${intro}</p>${body}</body></html>`);
  return `out/review/${file}`;
}

it('reading sheet', () => {
  const keys = process.env.RC_SHEET?.split(',');
  console.log(readingSheet(process.env.RC_SHEET_FILE ?? 'reading.html', `Dolphin Preparation Reading Comprehension: ${keys ? keys.length : PASSAGES.length} passage(s)`,
    'Green frame = correct choice (review sheet only). Every passage and question is original, written for this app from the ATDH Reading Comprehension outline (main ideas, inferences and conclusions, relationships among ideas, meaning of words and phrases).', keys));
});

// Spot-check sheet: one seeded random passage per subject area, from the passages written
// after the approved review sample (p01, p02). Output: out/review/spot-check/reading-spot-check.html
it('reading spot-check sheet', async () => {
  const { rng } = await import('../../core/rng');
  const { RC_AREAS } = await import('../../core/rc/topics');
  const r = rng('rc.spot-check.2026-12-14');
  const keys = (Object.keys(RC_AREAS) as Array<keyof typeof RC_AREAS>).map((a) => {
    const pool = PASSAGES.filter((p) => p.area === a && p.key !== 'p01' && p.key !== 'p02');
    return r.pick(pool).key;
  });
  console.log(readingSheet('spot-check/reading-spot-check.html', `Dolphin Preparation Reading Comprehension spot check: ${keys.length} random passages (one per subject)`,
    `Picked at random (fixed seed) from the ${PASSAGES.length - 2} new passages, one from each subject area. Green frame = correct choice (review sheet only). Every passage and question is original.`, keys));
  console.log('spot-check keys', keys.join(','));
});
