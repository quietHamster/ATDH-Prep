// Review sheets for Module 2: every written Biology and Chemistry question, plus each
// chemistry calculation type at levels 1-3. Output: out/review/biology.html, chemistry.html.
// Spot-check sheets: a seeded random handful per topic from the full bank (the approved review
// sample left out). Output: out/review/spot-check/<topic>.html and one page per section.
import fs from 'node:fs';
import { BANKS, authoredItem, generatedItem } from '../../core/sci/registry';
import { CHEM_TEMPLATES as TEMPLATES } from '../../core/sci/chem-gen';
import { QR_TEMPLATES } from '../../core/sci/templates';
import { topicById, topicsOf, type SciSection } from '../../core/sci/topics';
import type { Item } from '../../core/items';
import type { AuthoredQ, Level } from '../../core/sci/types';
import { rng } from '../../core/rng';

const L = 'ABCD';
function sheet(file: string, title: string, intro: string, groups: Array<{ head: string; items: Array<{ item: Item; tag: string }> }>) {
  fs.mkdirSync(`out/review/${file.includes('/') ? file.slice(0, file.lastIndexOf('/')) : ''}`, { recursive: true });
  let n = 0;
  const body = groups.map((g) => `<h2>${g.head}</h2>` + g.items.map(({ item, tag }) => `<div class="card"><div class="hd"><b>${++n}.</b> ${item.stem} <span class="meta">${tag} &middot; level ${item.difficulty} &middot; ${item.id}</span></div>${item.figure ? `<div class="fig">${item.figure}</div>` : ''}
<div class="opts">${item.options.map((o, i) => `<div class="opt${i === item.answer ? ' ans' : ''}"><span class="lt">${L[i]}</span> ${o}</div>`).join('')}</div>
<div class="exp">${item.explanation}</div></div>`).join('\n')).join('\n');
  fs.mkdirSync('out/review', { recursive: true });
  fs.writeFileSync(`out/review/${file}`, `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title><style>
body{font:13.5px/1.4 Arial,sans-serif;margin:16px;width:980px;color:#111}h1{font-size:19px;margin:0 0 4px}h2{font-size:15px;margin:18px 0 4px;color:#0f6e6e}
.card{border-top:1px solid #bbb;padding:8px 0 10px;break-inside:avoid}.meta{color:#888;font-size:11px;margin-left:6px}
.opts{margin:6px 0 4px 14px}.opt{padding:2px 6px;border:2px solid transparent;border-radius:6px;margin:2px 0}.opt.ans{border-color:#2a8a3a;background:#eef8f0}.lt{font-weight:bold;color:#555}
.fig{margin:8px 0 4px 14px}table.qtab{border-collapse:collapse;font-size:13px}table.qtab caption{font-weight:bold;padding-bottom:4px}table.qtab th,table.qtab td{border:1px solid #555;padding:3px 10px;text-align:center}table.qtab th{background:#f1f1f1}table.qtab td.n{text-align:right}table.qtab tr.tot th,table.qtab tr.tot td{font-weight:bold;border-top:2px solid #222}
.exp{color:#333;margin:4px 0 0 14px;font-size:12.5px;background:#f4f6f8;padding:6px 8px;border-radius:6px}.exp ul{margin:3px 0 3px 18px;padding:0}.ref{color:#666;font-size:12px}
</style></head><body><h1>${title}</h1><p>${intro}</p>${body}</body></html>`);
  return `out/review/${file}`;
}

const written = (s: SciSection) => topicsOf(s).map((t) => ({
  head: t.name,
  items: BANKS[s].filter((q) => q.topic === t.id).map((q) => ({ item: authoredItem(s, q), tag: 'written' })),
})).filter((g) => g.items.length);

it('biology sheet', () => {
  console.log(sheet('biology.html', `Dolphin Preparation Biology: all ${BANKS.BIO.length} written questions`,
    'Green frame = correct choice (review sheet only). Original questions written from the ATDH Biology outline; each cites the OpenStax Biology 2e chapter that backs it.', written('BIO')));
});

it('chemistry sheet', () => {
  const gens = TEMPLATES.map((t) => ({
    head: `Calculation: ${t.name} (${topicById(t.topic)!.short}), one example per level`,
    items: ([1, 2, 3] as Level[]).map((lv) => ({ item: generatedItem(`chem.v1.${t.key}.L${lv}.s${lv}.q1`, t.key, lv, `s${lv}.q1`), tag: 'generated' })),
  }));
  console.log(sheet('chemistry.html', `Dolphin Preparation General Chemistry: all ${BANKS.CHEM.length} written questions + ${TEMPLATES.length} calculation types`,
    'Green frame = correct choice (review sheet only). Written questions follow the ATDH General Chemistry outline and cite OpenStax Chemistry 2e. Calculation questions get new numbers in every set; the code works out each answer and the tests re-check 900 versions of each type.',
    [...written('CHEM'), ...gens]));
});

it('language usage sheet', () => {
  console.log(sheet('language-usage.html', `Dolphin Preparation Language Usage: all ${BANKS.LU.length} questions`,
    'Green frame = correct choice (review sheet only). Original questions written from the six Language Usage content areas in the ADA ATDH User\'s Guide (March 2026). Each explanation says why every wrong choice is wrong and names the rule tested. If one looks wrong, tell me its id (for example lu.v1.gram-003).', written('LU')));
});

// ---------------------------------------------------------------- spot-check sheets
/** Keys of the 20 + 15 review-sample questions Quan already approved (2026-12-14). */
const SAMPLE_KEYS = new Set([
  'cell-001', 'cell-002', 'cell-003', 'cell-004', 'cell-005', 'cell-006', 'div-001', 'div-002', 'div-003',
  'sf-001', 'sf-002', 'sf-003', 'sf-004', 'sf-005', 'genet-001', 'genet-002', 'genet-003', 'evo-001', 'evo-002', 'evo-003',
  'stoich-001', 'stoich-002', 'stoich-003', 'gas-001', 'ls-001', 'ls-002', 'sol-001', 'ab-001', 'ab-002',
  'kte-001', 'kte-002', 'atom-001', 'atom-002', 'nuc-001', 'lab-001',
]);
const PER_TOPIC: Record<SciSection, number> = { BIO: 6, CHEM: 4, LU: 6, QR: 6 };

function spotPick(s: SciSection, topic: string): AuthoredQ[] {
  // Review samples (approved 2026-12-14): Language Usage keys 001-005 and Quantitative Reasoning
  // keys 001-003 of every topic.
  const inSample = (k: string) => SAMPLE_KEYS.has(k) || (s === 'LU' && /-00[1-5]$/.test(k)) || (s === 'QR' && /-00[1-3]$/.test(k));
  const fresh = BANKS[s].filter((q) => q.topic === topic && !inSample(q.key)).sort((a, b) => a.key.localeCompare(b.key));
  return rng(`spot-check.${topic}`).shuffle(fresh).slice(0, PER_TOPIC[s]).sort((a, b) => a.key.localeCompare(b.key));
}

it('spot-check sheets', () => {
  for (const s of ['BIO', 'CHEM'] as SciSection[]) {
    const book = s === 'BIO' ? 'Biology' : 'General Chemistry';
    const groups = topicsOf(s).map((t) => {
      const all = BANKS[s].filter((q) => q.topic === t.id).length;
      const items = spotPick(s, t.id).map((q) => ({ item: authoredItem(s, q), tag: 'written' }));
      sheet(`spot-check/${t.id}.html`, `Spot check: ${t.name} (${items.length} of ${all} questions)`,
        `Random pick from the full ${book} bank. Green frame = correct choice (review sheet only).`, [{ head: t.name, items }]);
      return { head: `${t.name}: ${items.length} picked at random from ${all}`, items };
    });
    const n = groups.reduce((a, g) => a + g.items.length, 0);
    console.log(sheet(`spot-check/${s === 'BIO' ? 'biology' : 'chemistry'}-spot-check.html`,
      `Dolphin Preparation ${book}: spot check (${n} random questions, ${PER_TOPIC[s]} per topic, from ${BANKS[s].length})`,
      `One short random sheet per topic from the new questions (the approved review sample is left out). Green frame = correct choice (review sheet only). Each question cites the OpenStax ${s === 'BIO' ? 'Biology' : 'Chemistry'} 2e chapter that backs it. If one looks wrong, tell me its id (for example ${s === 'BIO' ? 'bio.v1.cell-012' : 'chem.v1.gas-007'}).`, groups));
  }
});

it('language usage spot-check sheet', () => {
  const groups = topicsOf('LU').map((t) => {
    const all = BANKS.LU.filter((q) => q.topic === t.id).length;
    const items = spotPick('LU', t.id).map((q) => ({ item: authoredItem('LU', q), tag: 'written' }));
    return { head: `${t.name}: ${items.length} picked at random from ${all}`, items };
  });
  const n = groups.reduce((a, g) => a + g.items.length, 0);
  console.log(sheet('spot-check/language-usage-spot-check.html',
    `Dolphin Preparation Language Usage: spot check (${n} random questions, ${PER_TOPIC.LU} per topic, from ${BANKS.LU.length})`,
    'One random pick per topic from the 270 new questions (the approved sample is left out). Green frame = correct choice (review sheet only). Each explanation names the rule tested. If one looks wrong, tell me its id (for example lu.v1.syn-031).', groups));
});

// ---------------------------------------------------------------- Module 5: Quantitative Reasoning
it('quantitative reasoning sheet', () => {
  const gens = QR_TEMPLATES.map((t) => ({
    head: `Generated: ${t.name} (${topicById(t.topic)!.short}), one example per level`,
    items: ([1, 2, 3] as Level[]).map((lv) => ({ item: generatedItem(`qr.v1.${t.key}.L${lv}.s${lv + 4}.q1`, t.key, lv, `s${lv + 4}.q1`), tag: 'generated' })),
  }));
  console.log(sheet('quantitative-reasoning.html', `Dolphin Preparation Quantitative Reasoning: ${BANKS.QR.length} written questions + ${QR_TEMPLATES.length} generated question types`,
    'Green frame = correct choice (review sheet only). Original questions written from the four Quantitative Reasoning content areas in the ADA ATDH User\'s Guide (March 2026); all tables and graphs use made-up data. Generated questions get new numbers in every set: the code works out each answer, each wrong choice is a common mistake, and the tests re-check thousands of versions. If one looks wrong, tell me its id (for example qr.v1.alg-002).',
    [...written('QR'), ...gens]));
});

it('quantitative reasoning spot-check sheet', () => {
  const groups = topicsOf('QR').map((t) => {
    const all = BANKS.QR.filter((q) => q.topic === t.id).length;
    const items = spotPick('QR', t.id).map((q) => ({ item: authoredItem('QR', q), tag: 'written' }));
    return { head: `${t.name}: ${items.length} picked at random from ${all}`, items };
  });
  // Generated types: one new set of numbers each, at a seeded random level.
  const r = rng('spot-check.qr-gen');
  const gens = QR_TEMPLATES.map((t) => {
    const lv = (1 + r.int(0, 2)) as Level;
    const seed = `s${r.int(20, 99)}.q${r.int(1, 9)}`;
    return { item: generatedItem(`qr.v1.${t.key}.L${lv}.${seed}`, t.key, lv, seed), tag: `generated: ${t.name}` };
  });
  const n = groups.reduce((a, g) => a + g.items.length, 0);
  console.log(sheet('spot-check/quantitative-reasoning-spot-check.html',
    `Dolphin Preparation Quantitative Reasoning: spot check (${n} random written questions from ${BANKS.QR.length}, plus all ${QR_TEMPLATES.length} generated types)`,
    'Written: 6 picked at random per topic from the 228 new questions (the approved sample is left out). Generated: one fresh set of numbers for each of the 20 types, at a random level. Green frame = correct choice (review sheet only). If one looks wrong, tell me its id (for example qr.v1.word-031).',
    [...groups, { head: `Generated question types: one new example each (${gens.length})`, items: gens }]));
});
