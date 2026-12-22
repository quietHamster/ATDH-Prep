// Reading Comprehension items: id <-> question, passage HTML, and which passages make up a
// drill or a Full Test form.
//
// Item ids: rc.v1.p01.q3 (passage key, question number 1-8). The id alone rebuilds the exact
// question, so saved history and Review always show what the student saw.
import type { Item } from '../items';
import { PASSAGES } from './bank';
import { RC_AREAS, RC_INFO } from './topics';
import { isTfn, TFN_CHOICES, type Passage, type RcQ } from './types';

export const RC_VERSION = 'v1';
export const RC_GEN = 'rc';
export const isRcGenerator = (g: string) => g === RC_GEN;
const L = 'ABCD';

export const passageByKey = (k: string) => PASSAGES.find((p) => p.key === k);
export const rcItemId = (p: Passage, qi: number) => `${RC_GEN}.${RC_VERSION}.${p.key}.q${qi + 1}`;
export const passageItemIds = (p: Passage) => p.qs.map((_q, i) => rcItemId(p, i));
const cites = (c: number[]) => (c.length === 1 ? `paragraph ${c[0]}` : `paragraphs ${c.slice(0, -1).join(', ')} and ${c[c.length - 1]}`);

/** The passage with numbered paragraphs; cited paragraphs are marked (used by Review). */
export function passageHtml(p: Passage, cite: number[] = []): string {
  return `<div class="rcp"><h3 class="rct">${p.title}</h3>${p.paras.map((t, i) =>
    `<p data-n="${i + 1}" class="${cite.includes(i + 1) ? 'cite' : ''}"><span class="pn">${i + 1}</span>${t}</p>`).join('')}</div>`;
}

/** Choices in display order with the right one flagged. */
export function choicesOf(q: RcQ): Array<{ t: string; ok: boolean; why?: string }> {
  if (isTfn(q)) return TFN_CHOICES.map((c) => ({ t: c.t, ok: c.k === q.tfn, why: q.whyNot[c.k] }));
  const rest = q.wrong.map((w) => ({ t: w.t, ok: false, why: w.why }));
  return [...rest.slice(0, q.pos), { t: q.right, ok: true }, ...rest.slice(q.pos)];
}

export function rcItem(p: Passage, qi: number): Item {
  const q = p.qs[qi];
  const order = choicesOf(q);
  const answer = order.findIndex((o) => o.ok);
  const lines = order.map((o, i) => (o.ok ? '' : `<li><b>${L[i]}</b> (${o.t.replace(/\.$/, '')}): ${o.why}</li>`)).join('');
  return {
    id: rcItemId(p, qi), section: 'RC', subtest: q.type, difficulty: null,
    stem: q.stem, figure: passageHtml(p, q.cite), options: order.map((o) => o.t), layout: 'column', answer,
    explanation: `<b>${L[answer]} is correct.</b> ${q.why}<ul class="whys">${lines}</ul><div class="ref">Look back at ${cites(q.cite)} of &ldquo;${p.title}.&rdquo;</div>`,
    group: { key: p.key, index: qi, size: p.qs.length },
  };
}

/** Rebuild a Reading Comprehension item from its saved id. */
export function resolveRcItem(id: string): Item {
  const m = /^rc\.(v\d+)\.(p\d+)\.q(\d+)$/.exec(id);
  if (!m) throw new Error(`bad reading item id ${id}`);
  if (m[1] !== RC_VERSION) throw new Error(`unknown version ${m[1]} of rc`);
  const p = passageByKey(m[2]);
  if (!p) throw new Error(`passage ${m[2]} is not in the bank`);
  const qi = +m[3] - 1;
  if (!p.qs[qi]) throw new Error(`passage ${m[2]} has no question ${m[3]}`);
  return rcItem(p, qi);
}

/**
 * Passages in Full Test order: dealt round-robin by subject area, so any 5 in a row cover
 * different subjects. Form f uses 5 passages starting at (f - 1) * 5 (wraps around).
 */
export function testOrder(): Passage[] {
  const areas = Object.keys(RC_AREAS) as Array<keyof typeof RC_AREAS>;
  const piles = areas.map((a) => PASSAGES.filter((p) => p.area === a));
  const out: Passage[] = [];
  for (let i = 0; out.length < PASSAGES.length; i++) for (const pile of piles) if (pile[i]) out.push(pile[i]);
  return out;
}
export function formPassages(form: number): Passage[] {
  const order = testOrder();
  const k = Math.min(RC_INFO.passagesPerTest, order.length);
  const start = (((form - 1) * k) % order.length + order.length) % order.length;
  return Array.from({ length: k }, (_, i) => order[(start + i) % order.length]);
}
/** Number of Full Test forms before passages repeat. */
export const uniqueForms = () => Math.max(1, Math.floor(PASSAGES.length / RC_INFO.passagesPerTest));
