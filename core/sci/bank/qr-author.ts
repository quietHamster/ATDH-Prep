// Builds Quantitative Reasoning questions from the compact draft format used in ./qr.ts
// and ./qr/*.ts.
//   k  key, prefix = topic (alg-, prob-, data-, word-)
//   l  level 1-3
//   p  where the right answer goes (0 = A). Leave it out for numeric choices: they are
//      shown in ascending order, as on the ATDH.
//   q  stem (HTML);  f  optional table or graph (HTML/SVG, see ../qr-fig.ts)
//   a  right answer;  v  its value worked out in code (tests check that `a` matches it)
//   w  three wrong answers [text, why it is wrong];  y  worked solution
//   r  OpenStax chapter code: 'EA 2' = Elementary Algebra 2e ch. 2, 'PA 6' = Prealgebra 2e
//      ch. 6, 'ST 3' = Introductory Statistics 2e ch. 3, 'CM 7' = Contemporary Mathematics ch. 7
import type { AuthoredQ, Level } from '../types';

export type W = [string, string];
export interface QDraft { k: string; l: Level; p?: 0 | 1 | 2 | 3; q: string; f?: string; a: string; v?: number; w: [W, W, W]; y: string; r: string }

const TOPIC_OF: Record<string, string> = { alg: 'qr-alg', prob: 'qr-prob', data: 'qr-data', word: 'qr-word' };

const BOOKS: Record<string, { name: string; ch: Record<number, string> }> = {
  EA: { name: 'Elementary Algebra 2e', ch: { 1: 'Foundations', 2: 'Solving Linear Equations and Inequalities', 3: 'Math Models', 4: 'Graphs', 5: 'Systems of Linear Equations', 6: 'Polynomials', 7: 'Factoring', 8: 'Rational Expressions and Equations', 9: 'Roots and Radicals', 10: 'Quadratic Equations' } },
  PA: { name: 'Prealgebra 2e', ch: { 1: 'Whole Numbers', 2: 'The Language of Algebra', 3: 'Integers', 4: 'Fractions', 5: 'Decimals', 6: 'Percents', 7: 'The Properties of Real Numbers', 8: 'Solving Linear Equations', 9: 'Math Models and Geometry', 10: 'Polynomials', 11: 'Graphs' } },
  ST: { name: 'Introductory Statistics 2e', ch: { 1: 'Sampling and Data', 2: 'Descriptive Statistics', 3: 'Probability Topics', 4: 'Discrete Random Variables' } },
  CM: { name: 'Contemporary Mathematics', ch: { 7: 'Probability', 8: 'Statistics' } },
};

export function qrRef(code: string): string {
  const m = /^([A-Z]{2}) (\d+)$/.exec(code);
  const b = m && BOOKS[m[1]];
  const title = b && b.ch[+m![2]];
  if (!title) throw new Error(`unknown chapter code ${code}`);
  return `OpenStax ${b!.name}, ch. ${m![2]} ${title}`;
}

/** Value each written question's right answer must match (key -> computed value). */
export const QR_VALUES = new Map<string, number>();

export function buildQr(drafts: QDraft[]): AuthoredQ[] {
  return drafts.map((d) => {
    const topic = TOPIC_OF[d.k.split('-')[0]];
    if (!topic) throw new Error(`${d.k}: key prefix is not a Quantitative Reasoning topic`);
    if (d.v !== undefined) QR_VALUES.set(d.k, d.v);
    return {
      key: d.k, topic, level: d.l, stem: d.q, right: d.a,
      ...(d.p === undefined ? { sorted: true } : { pos: d.p }),
      ...(d.f ? { fig: d.f } : {}),
      wrong: d.w.map(([t, why]) => ({ t, why })) as AuthoredQ['wrong'],
      why: d.y, ref: qrRef(d.r),
    };
  });
}
