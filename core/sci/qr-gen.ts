// Quantitative Reasoning question templates: fresh numbers every time. The code works out
// the right answer; each wrong answer is a common mistake, named in the explanation.
// Every template is checked by tests/qr-generators.test.ts, which works the answer out
// again from the numbers printed in the question (and in its table or graph).
import { rng, type Rng } from '../rng';
import { barFig, tableFig } from './qr-fig';
import type { GenQ, Template } from './types';

const EA = 'OpenStax Elementary Algebra 2e, ch.';
const ST = 'OpenStax Introductory Statistics 2e, ch.';
const PA = 'OpenStax Prealgebra 2e, ch.';

// ---------------------------------------------------------------- formatting
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const M = (v: number) => (v < 0 ? '&minus;' : '');
/** Plain number: up to `d` decimals, thousands separators, minus sign as &minus;. */
export const num = (v: number, d = 2) => M(v) + Math.abs(+v.toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: d });
export interface Choice { t: string; v: number }
/** Whole number or reduced fraction n/d (exact value kept for sorting). */
export function frac(n: number, d: number): Choice {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1;
  const a = n / g, b = d / g;
  return { t: b === 1 ? num(a) : `${M(a)}${Math.abs(a)}/${b}`, v: n / d };
}
export const dec = (v: number, d = 1): Choice => ({ t: num(v, d), v: +v.toFixed(d) });
export const whole = (v: number): Choice => ({ t: num(Math.round(v), 0), v: Math.round(v) });
export const pct = (v: number): Choice => ({ t: `${Math.round(v)}%`, v: Math.round(v) });
export const money = (v: number): Choice => {
  const c = Math.round(v * 100) / 100;
  return { t: `${M(c)}$${Math.abs(c).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, v: c };
};
/** a·x written in an equation: x, &minus;x, 3x, &minus;3x. */
export const ax = (a: number, x = 'x') => (a === 1 ? '' : a === -1 ? '&minus;' : M(a) + Math.abs(a)) + `<i>${x}</i>`;
/** " + 5" / " &minus; 5" (nothing for 0). */
export const plus = (b: number) => (b === 0 ? '' : b > 0 ? ` + ${b}` : ` &minus; ${-b}`);
/** First term then more terms, e.g. lin([3,'x'],[-2,'y']) -> 3x &minus; 2y. */
export function lin(...terms: Array<[number, string]>): string {
  return terms.filter(([c]) => c !== 0).map(([c, v], i) => {
    if (i === 0) return ax(c, v);
    const s = c < 0 ? ' &minus; ' : ' + ';
    return s + ax(Math.abs(c), v);
  }).join('');
}

export type Cand = Choice & { why: string };
export const C = (c: Choice, why: string): Cand => ({ ...c, why });

/**
 * Pick three wrong answers: different from the right answer and from each other (in text
 * and in value), placed so the right answer lands at a random spot in ascending order.
 * Named mistakes come first; spares fill in only when too few named mistakes survive.
 */
export function choose(r: Rng, right: Choice, named: Cand[], spares: Cand[] = [], opts: { min?: number; max?: number } = {}): Cand[] {
  const seenT = new Set([right.t]); const seenV = [right.v];
  const ok = [...named, ...spares].filter((c) => {
    if (!isFinite(c.v) || seenT.has(c.t) || seenV.some((v) => Math.abs(v - c.v) < 1e-9)) return false;
    if ((opts.min !== undefined && c.v < opts.min) || (opts.max !== undefined && c.v > opts.max)) return false;
    seenT.add(c.t); seenV.push(c.v); return true;
  });
  const below = ok.filter((c) => c.v < right.v), above = ok.filter((c) => c.v > right.v);
  const places = [0, 1, 2, 3].filter((p) => below.length >= p && above.length >= 3 - p);
  if (!places.length) throw new Error('not enough distinct wrong answers');
  const p = r.pick(places);
  return [...below.slice(0, p), ...above.slice(0, 3 - p)];
}
/** Retry with the same stream until the numbers give four distinct choices. */
export function retry(seed: string, f: (r: Rng) => GenQ): GenQ {
  const r = rng(seed);
  for (let i = 0; i < 200; i++) { try { return f(r); } catch (e) { if (!(e as Error).message.startsWith('not enough') && !(e as Error).message.startsWith('redo')) throw e; } }
  throw new Error(`no valid question for ${seed}`);
}
export const redo = (): never => { throw new Error('redo'); };
export const gq = (stem: string, right: Choice, wrong: Cand[], why: string, figure?: string): GenQ =>
  ({ stem, right: right.t, rightValue: right.v, wrong, why, ...(figure ? { figure } : {}) });
export const nz = (r: Rng, a: number, b: number) => { let v = 0; while (v === 0) v = r.int(a, b); return v; };

// ---------------------------------------------------------------- algebra: linear equations
const genLinEq: Template = {
  key: 'gen-lineq', topic: 'qr-alg', name: 'Solving linear equations', ref: `${EA} 2 Solving Linear Equations and Inequalities`,
  make: (seed, level) => retry(`gen-lineq.${level}.${seed}`, (r) => {
    const x = nz(r, -8, 12);
    if (level === 1) {
      const a = r.int(2, 9), b = nz(r, -20, 20), c = a * x + b;
      return gq(`If ${lin([a, 'x'])}${plus(b)} = ${num(c)}, what is the value of <i>x</i>?`, frac(x, 1), choose(r, frac(x, 1), [
        C(frac(c + b, a), `This moves ${num(b)} to the other side without changing its sign.`),
        C(frac(c - b, 1), `This forgets to divide by ${a}.`),
        C(frac(c - a * b, a), `This divides only ${num(c)} by ${a}; the whole side ${num(c)} ${b > 0 ? '&minus;' : '+'} ${Math.abs(b)} must be divided.`),
        C(frac(-x, 1), 'This has the wrong sign.'),
      ], [C(frac(x + 1, 1), 'This is one more than the solution; check by putting it back into the equation.'), C(frac(x - 1, 1), 'This is one less than the solution; check by putting it back into the equation.')]),
      `Subtract ${num(b)} from both sides: ${lin([a, 'x'])} = ${num(c - b)}. Divide by ${a}: <i>x</i> = ${num(x)}. Check: ${a}(${num(x)})${plus(b)} = ${num(c)}.`);
    }
    if (level === 2) {
      const a = r.int(2, 9); let c = r.int(1, 9); if (c === a) redo();
      if (r.chance(0.3)) c = -c;
      const b = r.int(-15, 15), d = (a - c) * x + b;
      return gq(`If ${lin([a, 'x'])}${plus(b)} = ${lin([c, 'x'])}${plus(d)}, what is the value of <i>x</i>?`, frac(x, 1), choose(r, frac(x, 1), [
        C(frac(d - b, a + c), `This adds the <i>x</i> terms (${a} + ${num(c)}) instead of subtracting ${num(c)}<i>x</i> from both sides.`),
        C(frac(d + b, a - c), `This moves ${num(b)} across the equals sign without changing its sign.`),
        C(frac(d - b, 1), `This forgets to divide by ${num(a - c)}, the coefficient left on <i>x</i>.`),
        C(frac(-x, 1), 'This has the wrong sign: it subtracts the two sides in opposite orders.'),
      ], [C(frac(x + 1, 1), 'This is one more than the solution; check it in the equation.'), C(frac(x - 1, 1), 'This is one less than the solution; check it in the equation.')]),
      `Get the <i>x</i> terms on one side: ${lin([a, 'x'])} &minus; ${c < 0 ? `(${num(c)}<i>x</i>)` : ax(c)} = ${lin([a - c, 'x'])}. Get the numbers on the other: ${num(d)} &minus; ${b < 0 ? `(${num(b)})` : b} = ${num(d - b)}. So ${lin([a - c, 'x'])} = ${num(d - b)} and <i>x</i> = ${num(x)}.`);
    }
    const a = r.int(2, 6), b = nz(r, -6, 6); let c = r.int(1, 9); if (c === a) redo();
    const d = a * (x + b) - c * x;
    return gq(`If ${a}(<i>x</i>${plus(b)}) = ${lin([c, 'x'])}${plus(d)}, what is the value of <i>x</i>?`, frac(x, 1), choose(r, frac(x, 1), [
      C(frac(d - b, a - c), `This multiplies only <i>x</i> by ${a}; the ${num(b)} inside the parentheses must be multiplied by ${a} too.`),
      C(frac(d + a * b, a - c), `This moves ${num(a * b)} across the equals sign without changing its sign.`),
      C(frac(d - a * b, 1), `This forgets to divide by ${num(a - c)}, the coefficient left on <i>x</i>.`),
      C(frac(-x, 1), 'This has the wrong sign.'),
    ], [C(frac(x + 1, 1), 'This is one more than the solution; check it in the equation.'), C(frac(x - 1, 1), 'This is one less than the solution; check it in the equation.')]),
    `Distribute: ${lin([a, 'x'])}${plus(a * b)} = ${lin([c, 'x'])}${plus(d)}. Subtract ${ax(c)} and ${num(a * b)} from both sides: ${lin([a - c, 'x'])} = ${num(d - a * b)}. So <i>x</i> = ${num(x)}.`);
  }),
};

// ---------------------------------------------------------------- algebra: systems
const genSystem: Template = {
  key: 'gen-system', topic: 'qr-alg', name: 'Systems of two equations', ref: `${EA} 5 Systems of Linear Equations`,
  make: (seed, level) => retry(`gen-system.${level}.${seed}`, (r) => {
    const x = r.int(-4, 12), y = r.int(-5, 10);
    if (x === y || x === 0 || y === 0) redo();
    const sys = (e: Array<[number, number, number]>) => e.map(([p, q, s]) => `${lin([p, 'x'], [q, 'y'])} = ${num(s)}`).join('<br>');
    if (level === 1) {
      const s = x + y, d = x - y;
      return gq(`If <i>x</i> + <i>y</i> = ${num(s)} and <i>x</i> &minus; <i>y</i> = ${num(d)}, what is the value of <i>x</i>?`, frac(x, 1), choose(r, frac(x, 1), [
        C(frac(y, 1), 'This is the value of <i>y</i>, not <i>x</i>.'),
        C(frac(s, 2), `This halves ${num(s)} and ignores the second equation.`),
        C(frac(s + d, 1), 'This adds the equations (2<i>x</i> = ' + num(s + d) + ') but forgets to divide by 2.'),
        C(frac(-x, 1), 'This has the wrong sign.'),
      ], [-2, -1, 1, 2].map((e) => C(frac(x + e, 1), `Check: with <i>x</i> = ${num(x + e)}, the first equation gives <i>y</i> = ${num(s - x - e)}, and then <i>x</i> &minus; <i>y</i> = ${num(2 * (x + e) - s)}, not ${num(d)}.`))), `Add the two equations: 2<i>x</i> = ${num(s)} + ${d < 0 ? `(${num(d)})` : d} = ${num(s + d)}, so <i>x</i> = ${num(x)} (and <i>y</i> = ${num(y)}).`);
    }
    const p1 = r.int(1, 5), q1 = r.int(1, 5), p2 = r.int(1, 5), q2 = nz(r, -5, 5);
    const det = p1 * q2 - p2 * q1; if (det === 0) redo();
    const c1 = p1 * x + q1 * y, c2 = p2 * x + q2 * y;
    const eqs = sys([[p1, q1, c1], [p2, q2, c2]]);
    const g = gcd(p1, p2), m1 = p2 / g, m2 = p1 / g;
    const mult = m1 === 1 && m2 === 1 ? 'subtract the second equation from the first'
      : `multiply ${[m1 !== 1 ? `the first equation by ${m1}` : '', m2 !== 1 ? `the second by ${m2}` : ''].filter(Boolean).join(' and ')}, then subtract`;
    const how = `Solve by elimination: ${mult} to remove <i>x</i>: ${num(q1 * m1 - q2 * m2)}<i>y</i> = ${num(c1 * m1 - c2 * m2)}, so <i>y</i> = ${num(y)}. Then ${lin([p1, 'x'])}${plus(q1 * y)} = ${num(c1)} gives <i>x</i> = ${num(x)}.`;
    if (level === 2) {
      return gq(`What is the value of <i>y</i> in the solution of this system?<br>${eqs}`, frac(y, 1), choose(r, frac(y, 1), [
        C(frac(x, 1), 'This is the value of <i>x</i>, not <i>y</i>.'),
        C(frac(-y, 1), 'This has the wrong sign (a subtraction slip during elimination).'),
        C(frac(c1, q1), 'This drops the <i>x</i> term from the first equation, as if <i>x</i> were 0.'),
        C(frac(x + y, 1), 'This is <i>x</i> + <i>y</i>.'),
      ], [C(frac(c2, q2), 'This drops the <i>x</i> term from the second equation, as if <i>x</i> were 0.')]), how);
    }
    return gq(`What is the value of <i>x</i> + <i>y</i> in the solution of this system?<br>${eqs}`, frac(x + y, 1), choose(r, frac(x + y, 1), [
      C(frac(x, 1), 'This is <i>x</i> alone; the question asks for <i>x</i> + <i>y</i>.'),
      C(frac(y, 1), 'This is <i>y</i> alone; the question asks for <i>x</i> + <i>y</i>.'),
      C(frac(x - y, 1), 'This is <i>x</i> &minus; <i>y</i>.'),
      C(frac(-(x + y), 1), 'This has the wrong sign.'),
    ], [-2, -1, 1, 2].map((e) => C(frac(x + y + e, 1), `This is off by ${Math.abs(e)}: an arithmetic slip while solving. Check the values <i>x</i> = ${num(x)} and <i>y</i> = ${num(y)} in both equations.`))), `${how} So <i>x</i> + <i>y</i> = ${num(x)} + ${y < 0 ? `(${num(y)})` : y} = ${num(x + y)}.`);
  }),
};

// ---------------------------------------------------------------- statistics: mean, median
const DATA_CONTEXT = [
  { lead: 'The numbers of patients a dental clinic saw on', unit: 'days', what: 'number of patients per day' },
  { lead: 'A student\'s quiz scores (out of 40) on', unit: 'quizzes', what: 'quiz score' },
  { lead: 'The numbers of minutes a bus was late on', unit: 'mornings', what: 'number of minutes late' },
  { lead: 'The numbers of pages a student read on', unit: 'nights', what: 'number of pages read' },
];
const list = (v: number[]) => v.map((x) => num(x)).join(', ');
const ORD = ['', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];
export const median = (v: number[]) => { const s = [...v].sort((a, b) => a - b), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };

const genMean: Template = {
  key: 'gen-mean', topic: 'qr-prob', name: 'Mean, median and a missing value', ref: `${ST} 2 Descriptive Statistics`,
  make: (seed, level) => retry(`gen-mean.${level}.${seed}`, (r) => {
    const ctx = r.pick(DATA_CONTEXT);
    if (level === 1) {
      const n = r.int(5, 7), m = r.int(10, 30);
      const v = Array.from({ length: n - 1 }, () => m + r.int(-9, 9));
      const last = n * m - v.reduce((a, b) => a + b, 0);
      if (last < 2 || last > 40 || v.includes(last)) redo();
      v.push(last);
      const vs = r.shuffle(v), sum = n * m, sorted = [...vs].sort((a, b) => a - b);
      return gq(`${ctx.lead} ${n} ${ctx.unit} were ${list(vs)}. What is the mean (average) ${ctx.what}?`, dec(m), choose(r, dec(m), [
        C(dec(sum / (n - 1)), `This divides the total (${sum}) by ${n - 1} instead of by ${n}, the number of values.`),
        C(dec(sum / (n + 1)), `This divides the total (${sum}) by ${n + 1} instead of by ${n}.`),
        C(dec(median(vs)), 'This is the median (the middle value in order), not the mean.'),
        C(dec(sorted[n - 1] - sorted[0]), 'This is the range (largest minus smallest), not the mean.'),
      ], [-2, -1, 1, 2].map((e) => C(dec(m + e), `This is not ${sum} &divide; ${n}; recheck the total (${n} &times; ${num(m + e)} = ${n * (m + e)}, but the values add up to ${sum}).`))), `Add the values: ${vs.join(' + ')} = ${sum}. Divide by the number of values: ${sum} &divide; ${n} = ${m}.`);
    }
    if (level === 2) {
      const n = r.pick([6, 8]);
      const v = new Set<number>(); while (v.size < n) v.add(r.int(3, 40));
      const vs = r.shuffle([...v]), s = [...vs].sort((a, b) => a - b), med = median(vs), mean = vs.reduce((a, b) => a + b, 0) / n;
      return gq(`${ctx.lead} ${n} ${ctx.unit} were ${list(vs)}. What is the median ${ctx.what}?`, dec(med), choose(r, dec(med), [
        C(dec((vs[n / 2 - 1] + vs[n / 2]) / 2), 'This averages the two middle numbers of the list as written; sort the values first.'),
        C(dec(s[n / 2 - 1]), 'This takes only the lower of the two middle values; with an even count, average the two.'),
        C(dec(s[n / 2]), 'This takes only the upper of the two middle values; with an even count, average the two.'),
        C(dec(mean), 'This is the mean (average), not the median.'),
      ], [-1, 1, -2, 2].map((e) => C(dec(med + e), `This is not the average of the two middle values in order (${s[n / 2 - 1]} and ${s[n / 2]}).`))), `In order: ${list(s)}. With ${n} values the median is the average of the ${ORD[n / 2]} and ${ORD[n / 2 + 1]} values: (${s[n / 2 - 1]} + ${s[n / 2]}) &divide; 2 = ${num(med, 1)}.`);
    }
    const k = 4, T = r.int(72, 92);
    const v = Array.from({ length: k }, () => r.int(T - 14, Math.min(99, T + 8)));
    const S = v.reduce((a, b) => a + b, 0), need = (k + 1) * T - S;
    if (need < 55 || need > 100) redo();
    return gq(`A student's scores on the first ${k} tests of a course were ${list(v)}. What score does the student need on the 5th test to have a mean (average) of exactly ${T} on all 5 tests?`, whole(need), choose(r, whole(need), [
      C(dec(2 * T - S / k), `This only makes up the gap between ${T} and the current average once; the 5th score must make up the shortfall of all ${k} earlier tests.`),
      C(whole(T), `The first ${k} tests average only ${num(S / k, 2)}, so a score of ${T} leaves the mean below ${T}.`),
      C(dec(S / k), 'This is the current average of the first 4 tests.'),
    ], [C(whole(4 * T - S), `This uses a total of 4 &times; ${T}; the mean is over all 5 tests.`),
      ...[5, 10, 3].map((e) => C(whole(need + e), `Check: with ${need + e}, the 5 scores add up to ${S + need + e}, and ${S + need + e} &divide; 5 = ${num((S + need + e) / 5, 1)}, not ${T}.`))], { min: 0 }), `A mean of ${T} on 5 tests needs a total of 5 &times; ${T} = ${5 * T}. The first ${k} add up to ${S}. Needed: ${5 * T} &minus; ${S} = ${need}.`);
  }),
};

// ---------------------------------------------------------------- probability
const BAGS = [
  { box: 'A bag holds', items: 'marbles', kinds: ['red', 'blue', 'green'] },
  { box: 'A jar holds', items: 'mints', kinds: ['peppermint', 'spearmint', 'cinnamon'] },
  { box: 'A drawer holds', items: 'toothbrushes', kinds: ['purple', 'orange', 'white'] },
];
const genProb: Template = {
  key: 'gen-prob', topic: 'qr-prob', name: 'Probability of drawing items', ref: `${ST} 3 Probability Topics`,
  make: (seed, level) => retry(`gen-prob.${level}.${seed}`, (r) => {
    if (level === 3) {
      const n = r.pick([4, 5, 6, 8, 10]), k = r.int(1, Math.floor((n - 1) / 2));
      const miss = (n - k) * (n - k), all = n * n;
      const right = frac(all - miss, all);
      return gq(`A spinner has ${n} equal sections, and ${k} of them ${k === 1 ? 'is' : 'are'} marked WIN. If it is spun twice, what is the probability that it lands on WIN at least once?`, right, choose(r, right, [
        C(frac(2 * k, n), 'This adds the two chances; that counts "WIN both times" twice.'),
        C(frac(k * k, all), 'This is the chance of WIN on both spins.'),
        C(frac(miss, all), 'This is the chance of no WIN on either spin (the complement).'),
        C(frac(k, n), 'This is the chance for a single spin.'),
        C(frac(2 * k * (n - k), all), 'This is the chance of WIN on exactly one spin; "at least once" also includes WIN on both spins.'),
        C(frac(k * (n - k), all), 'This is the chance of WIN on the first spin and no WIN on the second, only one of the ways to win at least once.'),
        C(frac(all - k * k, all), 'This subtracts the chance of WIN on both spins from 1; subtract the chance of WIN on <i>neither</i> spin.'),
        C(frac(n - k, n), 'This is the chance of no WIN on a single spin.'),
      ]), `P(no WIN on one spin) = ${n - k}/${n}. P(no WIN on both) = (${n - k}/${n})<sup>2</sup> = ${miss}/${all}. P(at least one WIN) = 1 &minus; ${miss}/${all} = ${right.t}.`);
    }
    const bag = r.pick(BAGS);
    const cnt = [r.int(2, 9), r.int(2, 9), r.int(2, 9)];
    const T = cnt[0] + cnt[1] + cnt[2], i = r.int(0, 2), a = cnt[i], kind = bag.kinds[i];
    const desc = `${bag.box} ${cnt.map((c, j) => `${c} ${bag.kinds[j]}`).join(', ').replace(/, ([^,]+)$/, ', and $1')} ${bag.items}`;
    if (level === 1) {
      const right = frac(a, T);
      return gq(`${desc}. One is picked at random. What is the probability that it is ${kind}?`, right, choose(r, right, [
        C(frac(a, T - a), `This compares ${kind} with the others (odds); a probability compares with all ${T}.`),
        C(frac(T - a, T), `This is the probability that it is <i>not</i> ${kind}.`),
        C(frac(1, T), 'This is the chance of picking one particular item.'),
        C(frac(1, 3), 'This treats the three kinds as equally likely, but their counts differ.'),
      ], [0, 1, 2].filter((o) => o !== i).map((o) => C(frac(cnt[o], T), `This is the probability of ${bag.kinds[o]}, not ${kind}.`))), `There are ${a} ${kind} ${bag.items} out of ${cnt.join(' + ')} = ${T} in all, so the probability is ${a}/${T}${right.t === `${a}/${T}` ? '' : ` = ${right.t}`}.`);
    }
    if (a < 2) redo();
    const right = frac(a * (a - 1), T * (T - 1));
    return gq(`${desc}. Two are picked at random, one after the other, without putting the first one back. What is the probability that both are ${kind}?`, right, choose(r, right, [
      C(frac(a * a, T * T), 'This treats the first item as put back (with replacement); after one is taken, there is one fewer of each.'),
      C(frac(a * (a - 1), T * T), `This lowers the ${kind} count for the second pick but not the total.`),
      C(frac(a, T), 'This is the chance for one pick only.'),
      C(frac(a - 1, T - 1), 'This is only the chance for the second pick, given the first was ' + kind + '.'),
      C(frac(a * (T - a), T * (T - 1)), `This is the chance that the first is ${kind} and the second is not.`),
      C(frac((T - a) * (T - a - 1), T * (T - 1)), `This is the chance that <i>neither</i> is ${kind}.`),
      C(frac(a * (a - 1), 2 * T * (T - 1)), `This counts the ${a * (a - 1) / 2} pairs of ${kind} ${bag.items} (order ignored) but divides by the ${T * (T - 1)} ordered picks; count both the same way.`),
      C(frac((a - 1) * (a - 2), (T - 1) * (T - 2)), 'This takes one away from both counts before the first pick as well.'),
    ]), `First pick: ${a}/${T}. Second pick (one ${kind} and one item fewer): ${a - 1}/${T - 1}. Both: ${a}/${T} &times; ${a - 1}/${T - 1} = ${a * (a - 1)}/${T * (T - 1)} = ${right.t}.`);
  }),
};

// ---------------------------------------------------------------- data: two-way table
const TABLES = [
  { title: 'Patients seen at a dental clinic last month', row: 'Age group', rows: ['Under 18', '18 to 39', '40 to 64', '65 and over'], cols: ['Cleaning', 'Filling', 'Other'], who: 'patients', rowWho: (s: string) => `patients ${s === 'Under 18' ? 'under 18' : s === '65 and over' ? 'aged 65 and over' : `aged ${s}`}`, colWho: (c: string) => `came in for ${c === 'Other' ? 'some other reason' : `a ${c.toLowerCase()}`}` },
  { title: 'How students at a college get to campus', row: 'Year', rows: ['First year', 'Second year', 'Third year', 'Fourth year'], cols: ['Car', 'Bus', 'Walk or bike'], who: 'students', rowWho: (s: string) => `${s.toLowerCase()} students`, colWho: (c: string) => (c === 'Walk or bike' ? 'walk or bike' : c === 'Car' ? 'come by car' : 'come by bus') },
  { title: 'Favorite toothpaste flavor in a survey', row: 'Age group', rows: ['Children', 'Teens', 'Adults'], cols: ['Mint', 'Cinnamon', 'Fruit'], who: 'people surveyed', rowWho: (s: string) => s.toLowerCase(), colWho: (c: string) => `chose ${c.toLowerCase()}` },
];
const genTable: Template = {
  key: 'gen-table', topic: 'qr-data', name: 'Percents from a two-way table', ref: `${ST} 3 Probability Topics (contingency tables)`,
  make: (seed, level) => retry(`gen-table.${level}.${seed}`, (r) => {
    const t = r.pick(TABLES);
    const cells = t.rows.map(() => t.cols.map(() => r.int(8, 60)));
    const rowT = cells.map((c) => c.reduce((a, b) => a + b, 0));
    const colT = t.cols.map((_c, j) => cells.reduce((a, c) => a + c[j], 0));
    const G = rowT.reduce((a, b) => a + b, 0);
    const fig = tableFig({
      title: t.title, head: [t.row, ...t.cols, 'Total'], totalRow: true,
      rows: [...t.rows.map((rw, i) => [rw, ...cells[i], rowT[i]]), ['Total', ...colT, G]],
    });
    const i = r.int(0, t.rows.length - 1), j = r.int(0, t.cols.length - 1), x = cells[i][j];
    const rw = t.rowWho(t.rows[i]), cw = t.colWho(t.cols[j]);
    const round = ' Round to the nearest whole percent.';
    if (level === 1) {
      const right = pct(100 * x / rowT[i]);
      return gq(`Based on the table, what percent of the ${rw} ${cw}?${round}`, right, choose(r, right, [
        C(pct(100 * x / G), `This divides by the grand total (${G}); the question is only about the ${rw} (${rowT[i]}).`),
        C(pct(100 * x / colT[j]), `This divides by the column total (${colT[j]}); the question is about the ${rw}, so divide by their row total (${rowT[i]}).`),
        C(pct(100 * rowT[i] / G), `This is the share of all ${t.who} who are ${rw}.`),
        C(pct(x), `This is the count (${x}), not a percent.`),
      ], [C(pct(100 - 100 * x / rowT[i]), `This is the percent of the ${rw} who did <i>not</i>.`),
        ...t.cols.map((c, o) => C(pct(100 * cells[i][o] / rowT[i]), `This uses the ${c} column, not ${t.cols[j]}.`))], { min: 0, max: 100 }), `${rw[0].toUpperCase() + rw.slice(1)}: ${rowT[i]} in all, and ${x} of them ${cw}. ${x} &divide; ${rowT[i]} = ${(x / rowT[i]).toFixed(3)}, about ${right.t}.`, fig);
    }
    if (level === 2) {
      const right = pct(100 * colT[j] / G);
      return gq(`Based on the table, what percent of all the ${t.who} ${cw}?${round}`, right, choose(r, right, [
        C(pct(100 * x / G), `This uses only one row (${t.rows[i]}: ${x}); use the column total (${colT[j]}).`),
        C(pct(100 * colT[j] / (G - colT[j])), `This divides by the ${t.who} who did not (${G - colT[j]}); divide by all ${G}.`),
        C(pct(100 - 100 * colT[j] / G), `This is the percent who did <i>not</i>.`),
        C(pct(100 / t.cols.length), `This assumes the ${t.cols.length} columns are equal in size.`),
      ], t.cols.map((c, o) => C(pct(100 * colT[o] / G), `This uses the ${c} column total (${colT[o]}), not ${t.cols[j]}.`)), { min: 0, max: 100 }), `Column total for ${t.cols[j]}: ${colT[j]}. Grand total: ${G}. ${colT[j]} &divide; ${G} = ${(colT[j] / G).toFixed(3)}, about ${right.t}.`, fig);
    }
    const right = pct(100 * x / colT[j]);
    const cwho = `${t.who} who ${cw}`;
    return gq(`Of the ${cwho}, what percent were ${rw}?${round}`, right, choose(r, right, [
      C(pct(100 * x / rowT[i]), `This divides by the row total (${rowT[i]}), which answers the reverse question; here the group is the ${cwho} (${colT[j]}).`),
      C(pct(100 * x / G), `This divides by the grand total (${G}); the group is only the ${cwho}.`),
      C(pct(100 * rowT[i] / G), `This is the share of all ${t.who} who are ${rw}.`),
    ], [C(pct(x), `This is the count (${x}), not a percent.`)], { min: 0, max: 100 }), `The group is the ${cwho}: ${colT[j]} (column total). Of these, ${x} were ${rw}. ${x} &divide; ${colT[j]} = ${(x / colT[j]).toFixed(3)}, about ${right.t}.`, fig);
  }),
};

// ---------------------------------------------------------------- data: bar graph
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const BARS = [
  { title: 'Toothbrushes given out by a clinic', y: 'Toothbrushes', cats: MONTHS, x: 'Month', thing: 'toothbrushes were given out', unit: 'toothbrushes', on: 'in', name: (c: string) => ({ Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June' } as Record<string, string>)[c] },
  { title: 'Flu shots given at a pharmacy', y: 'Flu shots', cats: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'], x: '', thing: 'flu shots were given', unit: 'flu shots', on: 'in', name: (c: string) => c },
  { title: 'Visitors to a science museum', y: 'Visitors', cats: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], x: 'Day', thing: 'people visited', unit: 'visitors', on: 'on', name: (c: string) => ({ Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday' } as Record<string, string>)[c] },
];
const genBar: Template = {
  key: 'gen-bar', topic: 'qr-data', name: 'Reading a bar graph', ref: `${ST} 2 Descriptive Statistics (graphs)`,
  make: (seed, level) => retry(`gen-bar.${level}.${seed}`, (r) => {
    const b = r.pick(BARS), step = r.pick([5, 10, 20, 25]);
    const vals = b.cats.map(() => step * r.int(2, 12));
    if (new Set(vals).size < vals.length - 1) redo();
    const fig = barFig({ title: b.title, cats: b.cats, series: [{ values: vals }], yLabel: b.y, xLabel: b.x || undefined, step });
    const read = `The graph shows ${b.cats.map((c, i) => `${b.name(c)} ${num(vals[i])}`).join(', ')}.`;
    if (level === 1) {
      const [i, j] = r.shuffle(b.cats.map((_c, k) => k)).slice(0, 2);
      const hi = vals[i] >= vals[j] ? i : j, lo = hi === i ? j : i;
      if (vals[hi] - vals[lo] < 3 * step) redo();
      const right = whole(vals[hi] - vals[lo]);
      return gq(`According to the graph, how many more ${b.unit} were there ${b.on} ${b.name(b.cats[hi])} than ${b.on} ${b.name(b.cats[lo])}?`, right, choose(r, right, [
        C(whole(vals[hi] + vals[lo]), 'This adds the two bars instead of subtracting.'),
        C(whole(vals[hi]), `This is the ${b.name(b.cats[hi])} value itself, not the difference.`),
        C(whole(vals[hi] - vals[lo] + step), 'This misreads one bar by one gridline.'),
        C(whole(vals[hi] - vals[lo] - step), 'This misreads one bar by one gridline.'),
      ], [C(whole(vals[lo]), `This is the ${b.name(b.cats[lo])} value itself, not the difference.`),
        C(whole(vals[hi] - vals[lo] - 2 * step), 'This misreads the bars by two gridlines.'), C(whole(vals[hi] - vals[lo] + 2 * step), 'This misreads the bars by two gridlines.')], { min: 1 }), `${b.name(b.cats[hi])}: ${num(vals[hi])}. ${b.name(b.cats[lo])}: ${num(vals[lo])}. Difference: ${num(vals[hi])} &minus; ${num(vals[lo])} = ${num(vals[hi] - vals[lo])}.`, fig);
    }
    if (level === 2) {
      const first = vals[0], last = vals[vals.length - 1];
      if (first === last) redo();
      const up = last > first, ch = Math.abs(last - first);
      const right = pct(100 * ch / first);
      const f = b.name(b.cats[0]), l = b.name(b.cats[b.cats.length - 1]);
      return gq(`According to the graph, by what percent did the number of ${b.unit} ${up ? 'increase' : 'decrease'} from ${f} to ${l}? Round to the nearest whole percent.`, right, choose(r, right, [
        C(pct(100 * ch / last), `This divides the change by the ${l} value; percent change is measured from the starting value (${f}).`),
        C(pct(ch), `This is the change in ${b.unit} (${ch}), not a percent.`),
        C(pct(100 * last / first), `This is the ${l} value as a percent of the ${f} value, not the percent change.`),
      ], [C(pct(100 * Math.abs(last - vals[1]) / vals[1]), `This measures from ${b.name(b.cats[1])} instead of ${f}.`),
        C(pct(100 * (ch + step) / first), 'This misreads one bar by one gridline.'), C(pct(100 * Math.abs(ch - step) / first), 'This misreads one bar by one gridline.')], { min: 0 }), `${f}: ${num(first)}. ${l}: ${num(last)}. Change: ${num(ch)}. Percent ${up ? 'increase' : 'decrease'} = ${num(ch)} &divide; ${num(first)} &times; 100 = ${num(100 * ch / first, 1)}%${Number.isInteger(100 * ch / first) ? '' : `, about ${right.t}`}.`, fig);
    }
    const n = vals.length, sum = vals.reduce((a, c) => a + c, 0);
    const right = dec(sum / n);
    return gq(`According to the graph, what was the mean (average) number of ${b.unit} per ${b.x ? b.x.toLowerCase() : 'week'}? Round to the nearest tenth if needed.`, right, choose(r, right, [
      C(dec(sum / (n - 1)), `This divides the total (${num(sum)}) by ${n - 1}; there are ${n} bars.`),
      C(dec((Math.max(...vals) + Math.min(...vals)) / 2), 'This averages only the tallest and shortest bars.'),
      C(dec(median(vals)), 'This is the median, not the mean.'),
    ], [C(dec(sum / (n + 1)), `This divides the total by ${n + 1}; there are ${n} bars.`),
      ...[-1, 1, -2, 2].map((e) => C(dec((sum + e * step) / n), `This misreads ${Math.abs(e) === 1 ? 'one bar by one gridline' : 'the bars by two gridlines'} (total ${num(sum + e * step)} instead of ${num(sum)}).`))]), `${read} Total: ${num(sum)}. Mean: ${num(sum)} &divide; ${n} = ${right.t}.`, fig);
  }),
};

// ---------------------------------------------------------------- word problems: percents
const ITEMS = [['an electric toothbrush', 60, 160], ['a water flosser', 40, 90], ['a set of scrubs', 30, 80], ['a textbook', 80, 220], ['a pair of running shoes', 70, 150]] as const;
const genPercent: Template = {
  key: 'gen-percent', topic: 'qr-word', name: 'Discounts, tax and raises', ref: `${PA} 6 Percents`,
  make: (seed, level) => retry(`gen-percent.${level}.${seed}`, (r) => {
    if (level === 3) {
      const d = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), old = r.int(14, 30) + r.pick([0, 0.5]);
      const W = Math.round(old * (1 + d / 100) * 100) / 100;
      if (Math.abs(W / (1 + d / 100) - old) > 1e-9) redo();
      const right = money(old);
      return gq(`After a ${d}% raise, a dental assistant earns $${W.toFixed(2)} per hour. What was the hourly pay before the raise?`, right, choose(r, right, [
        C(money(W * (1 - d / 100)), `This takes ${d}% off the new pay, but the raise was ${d}% of the old, smaller pay. Divide by ${1 + d / 100} instead.`),
        C(money(W - d), `This subtracts $${d}, not ${d}%.`),
        C(money(W / (1 - d / 100)), `This divides by (1 &minus; ${d / 100}); a raise multiplies the old pay by (1 + ${d / 100}).`),
      ], [C(money(W * (1 + d / 100)), 'This gives a second raise instead of undoing the first.'),
        ...[-0.5, 0.5, -1, 1].map((e) => C(money(old + e), `Check: $${(old + e).toFixed(2)} &times; ${1 + d / 100} = $${((old + e) * (1 + d / 100)).toFixed(2)}, not $${W.toFixed(2)}.`))]), `New pay = old pay &times; ${1 + d / 100}. So old pay = $${W.toFixed(2)} &divide; ${1 + d / 100} = ${right.t}.`);
    }
    const [what, lo, hi] = r.pick(ITEMS);
    const P = r.int(lo / 5, hi / 5) * 5, d = r.pick([10, 15, 20, 25, 30, 40]);
    const sale = P * (1 - d / 100);
    if (level === 1) {
      const right = money(sale);
      return gq(`${what[0].toUpperCase() + what.slice(1)} that usually costs $${P.toFixed(2)} is on sale for ${d}% off. What is the sale price?`, right, choose(r, right, [
        C(money(P * d / 100), 'This is the discount (the amount saved), not the sale price.'),
        C(money(P - d), `This subtracts $${d} instead of ${d}% of the price.`),
        C(money(P * (1 + d / 100)), `This adds ${d}% instead of taking it off.`),
      ], [C(money(P * (1 - d / 100) ** 2), `This takes ${d}% off twice.`), C(money(P * (1 - d / 200)), `This takes off only half of ${d}%.`)]), `Discount: ${d}% of $${P.toFixed(2)} = $${(P * d / 100).toFixed(2)}. Sale price: $${P.toFixed(2)} &minus; $${(P * d / 100).toFixed(2)} = ${right.t}. (Or $${P.toFixed(2)} &times; ${1 - d / 100}.)`);
    }
    const tax = r.pick([5, 6, 7, 8]);
    const right = money(sale * (1 + tax / 100));
    return gq(`${what[0].toUpperCase() + what.slice(1)} that usually costs $${P.toFixed(2)} is on sale for ${d}% off. ${tax === 8 || tax === 11 || tax === 18 ? 'An' : 'A'} ${tax}% sales tax is then added to the sale price. What is the total cost?`, right, choose(r, right, [
      C(money(sale), 'This forgets to add the sales tax.'),
      C(money(P * (1 - d / 100 + tax / 100)), `This combines the percents into one change of ${tax - d}% of the original price; the tax is ${tax}% of the <i>sale</i> price.`),
      C(money(P * (1 + tax / 100)), 'This adds tax to the full price and forgets the discount.'),
      C(money(sale * (1 - tax / 100)), 'This subtracts the tax instead of adding it.'),
    ], [C(money(sale * tax / 100), 'This is only the tax, not the total cost.'), C(money(P - d + tax), `This subtracts $${d} and adds $${tax}, instead of percents.`),
      C(money(sale * (1 + tax / 100) * (1 + tax / 100)), 'This adds the tax twice.')]), `Sale price: $${P.toFixed(2)} &times; ${1 - d / 100} = $${sale.toFixed(2)}. With tax: $${sale.toFixed(2)} &times; ${1 + tax / 100} = ${right.t}.`);
  }),
};

// ---------------------------------------------------------------- word problems: rates and work
const genRate: Template = {
  key: 'gen-rate', topic: 'qr-word', name: 'Rates, work together and average speed', ref: `${EA} 3 Math Models`,
  make: (seed, level) => retry(`gen-rate.${level}.${seed}`, (r) => {
    if (level === 1) {
      const m = r.pick([2, 3, 4, 5, 6]), per = r.int(3, 15), p = per * m, Mi = m * r.int(2, 6) + r.pick([0, m === 2 ? 0 : 1]);
      const right = whole(per * Mi);
      if (per * Mi !== Math.round(per * Mi)) redo();
      return gq(`A printer prints ${p} pages in ${m} minutes. At that rate, how many pages does it print in ${Mi} minutes?`, right, choose(r, right, [
        C(whole(p * Mi), `This forgets to divide by ${m}; the printer makes ${per} pages per minute, not ${p}.`),
        C(whole(p + (Mi - m)), `This adds the extra minutes to the pages; scale the rate instead.`),
        C(dec(p * m / Mi), `This sets up the proportion upside down.`),
      ], [C(whole(per * (Mi + m)), `This counts the first ${m} minutes twice.`), C(whole(per * (Mi - 1)), 'This is one minute short.'), C(whole(per * (Mi + 1)), 'This is one minute too many.')], { min: 0.1 }), `Rate: ${p} &divide; ${m} = ${per} pages per minute. In ${Mi} minutes: ${per} &times; ${Mi} = ${per * Mi} pages.`);
    }
    if (level === 2) {
      let a = 0, b = 0;
      for (;;) { a = r.int(2, 9); b = r.int(2, 12); if (a !== b && (60 * a * b) % (a + b) === 0) break; }
      const right = whole(60 * a * b / (a + b));
      const job = r.pick([
        ['One hygienist can sterilize a full tray of instruments', 'A second hygienist can do it', 'working together'],
        ['Pump A can fill a tank', 'Pump B can fill it', 'running together'],
        ['One painter can paint a room', 'Another painter can paint it', 'working together'],
      ]);
      return gq(`${job[0]} in ${a} hours. ${job[1]} in ${b} hours. ${job[2][0].toUpperCase() + job[2].slice(1)}, how many minutes do they take?`, right, choose(r, right, [
        C(whole(60 * (a + b) / 2), 'This averages the two times; working together is faster than either one alone.'),
        C(whole(60 * (a + b)), 'This adds the two times.'),
        C(whole(60 * Math.min(a, b) / 2), 'This halves the faster time, as if both worked at the faster rate.'),
      ], [C(whole(60 * Math.abs(a - b)), 'This subtracts the two times.'),
        ...[-10, 10, -20, 20].map((e) => { const tm = 60 * a * b / (a + b) + e; return C(whole(tm), `Check: in ${num(tm)} minutes they finish ${num(tm / 60, 2)} &times; (1/${a} + 1/${b}) = ${num(tm / 60 * (a + b) / (a * b), 2)} of the job, not exactly 1.`); })], { min: 1 }), `Rates: 1/${a} and 1/${b} of the job per hour. Together: 1/${a} + 1/${b} = ${a + b}/${a * b} per hour, so the job takes ${a * b}/${a + b} hours = ${a * b}/${a + b} &times; 60 = ${right.t} minutes.`);
    }
    let v1 = 0, v2 = 0;
    for (;;) { v1 = 5 * r.int(6, 14); v2 = 5 * r.int(6, 14); if (v1 !== v2 && (2 * v1 * v2) % (v1 + v2) === 0) break; }
    const right = whole(2 * v1 * v2 / (v1 + v2));
    return gq(`A driver goes to a town at ${v1} miles per hour and comes back the same way at ${v2} miles per hour. What is the average speed for the whole round trip, in miles per hour?`, right, choose(r, right, [
      C(dec((v1 + v2) / 2), 'This averages the two speeds; the slower leg takes more time, so it counts for more.'),
      C(dec(v1 * v2 / (v1 + v2)), 'This uses one leg\'s distance for the whole trip (it forgets the factor of 2).'),
      C(whole(v1 + v2), 'This adds the two speeds.'),
    ], [C(whole(Math.min(v1, v2)), 'This is the slower speed; the average is between the two speeds.'), C(whole(Math.max(v1, v2)), 'This is the faster speed; the average is between the two speeds.'), C(whole(Math.abs(v1 - v2)), 'This subtracts the two speeds.')]), `Call the one-way distance <i>d</i>. Average speed = total distance &divide; total time = 2<i>d</i> &divide; (<i>d</i>/${v1} + <i>d</i>/${v2}) = 2 &times; ${v1} &times; ${v2} &divide; (${v1} + ${v2}) = ${right.t} mph.`);
  }),
};

/** The first eight Quantitative Reasoning templates (the review sample); the rest are in ./qr-gen2.ts. */
export const QR_TEMPLATES_1: Template[] = [genLinEq, genSystem, genMean, genProb, genTable, genBar, genPercent, genRate];
