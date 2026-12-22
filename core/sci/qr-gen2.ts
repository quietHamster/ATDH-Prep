// Quantitative Reasoning question templates, part 2 (full bank): inequalities, exponents,
// functions and slope; counting, weighted means, dice and coins; line graphs, frequency
// tables, grouped bar graphs; ratios, mixtures, unit conversions and doses.
// Same rules as ./qr-gen.ts: the code works out the answer, each wrong answer is a named
// common mistake, and tests/qr-generators.test.ts re-solves every question from what the
// student sees.
import { barFig, lineFig, tableFig } from './qr-fig';
import { C, choose, dec, frac, gcd, gq, lin, median, num, nz, pct, plus, redo, retry, whole, type Choice } from './qr-gen';
import type { Template } from './types';

const EA = 'OpenStax Elementary Algebra 2e, ch.';
const ST = 'OpenStax Introductory Statistics 2e, ch.';
const PA = 'OpenStax Prealgebra 2e, ch.';
const CM = 'OpenStax Contemporary Mathematics, ch.';

const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
const nPr = (n: number, k: number) => fact(n) / fact(n - k);
const nCr = (n: number, k: number) => nPr(n, k) / fact(k);
/** A word answer (month, day) that sorts in calendar order. */
const word = (t: string, v: number): Choice => ({ t, v });
const sup = (e: number) => `<sup>${e < 0 ? '&minus;' + -e : e}</sup>`;

// ---------------------------------------------------------------- algebra: inequalities
const genIneq: Template = {
  key: 'gen-ineq', topic: 'qr-alg', name: 'Inequalities', ref: `${EA} 2 Solving Linear Equations and Inequalities`,
  make: (seed, level) => retry(`gen-ineq.${level}.${seed}`, (r) => {
    if (level === 1) {
      const a = r.int(2, 9), b = nz(r, -20, 20), c = r.int(-10, 40);
      const q = (c - b) / a, right = whole(Math.ceil(q) - 1);
      return gq(`What is the greatest integer <i>x</i> that satisfies ${lin([a, 'x'])}${plus(b)} &lt; ${num(c)}?`, right, choose(r, right, [
        C(whole(Math.ceil(q)), Number.isInteger(q) ? `${num(q)} is the boundary; the inequality is strict (&lt;), so ${num(q)} itself does not work.` : `This rounds ${num(q, 2)} up; <i>x</i> must stay below ${num(q, 2)}.`),
        C(whole(Math.ceil((c + b) / a) - 1), `This moves ${num(b)} across without changing its sign.`),
        C(whole(c - b - 1), `This forgets to divide by ${a}.`),
        C(whole(-Math.ceil(q) + 1), 'This has the wrong sign.'),
      ], [-2, 1, 2].map((e) => C(whole(Math.ceil(q) - 1 + e), `Check: ${lin([a, 'x'])}${plus(b)} with <i>x</i> = ${Math.ceil(q) - 1 + e} gives ${num(a * (Math.ceil(q) - 1 + e) + b)}, which ${a * (Math.ceil(q) - 1 + e) + b < c ? `is less than ${num(c)}, but a greater integer also works` : `is not less than ${num(c)}`}.`))),
      `Subtract ${num(b)}: ${lin([a, 'x'])} &lt; ${num(c - b)}. Divide by ${a}: <i>x</i> &lt; ${Number.isInteger(q) ? num(q) : frac(c - b, a).t + ` (about ${num(q, 2)})`}. The greatest integer below that is ${right.t}.`);
    }
    if (level === 2) {
      const a = r.int(2, 7), b = r.int(-10, 25), c = r.int(-25, 15);
      const q = (b - c) / a, right = whole(Math.floor(q));
      return gq(`What is the greatest integer <i>x</i> that satisfies ${num(b)} &minus; ${a}<i>x</i> &ge; ${num(c)}?`, right, choose(r, right, [
        C(whole(Math.floor((c - b) / a)), `This divides by ${a} instead of &minus;${a}, which flips the sign of the result.`),
        C(whole(Math.floor(q) + 1), Number.isInteger(q) ? `This is one more than the boundary ${num(q)}.` : `This rounds ${num(q, 2)} up; <i>x</i> can be at most ${num(q, 2)}.`),
        C(whole(b - c), `This forgets to divide by &minus;${a}.`),
        C(whole(Math.floor(q) - 1), Number.isInteger(q) ? `The inequality includes equality (&ge;), so the boundary ${num(q)} itself works.` : 'A greater integer also works.'),
      ], [C(whole(Math.floor(q) + 2), `Check: this value gives ${num(b)} &minus; ${a}(${num(Math.floor(q) + 2)}) = ${num(b - a * (Math.floor(q) + 2))}, which is less than ${num(c)}.`), C(whole(Math.floor(q) - 2), 'A greater integer also works.')]),
      `Subtract ${num(b)}: &minus;${a}<i>x</i> &ge; ${num(c - b)}. Divide by &minus;${a} and reverse the sign: <i>x</i> &le; ${Number.isInteger(q) ? num(q) : frac(b - c, a).t + ` (about ${num(q, 2)})`}. The greatest integer is ${right.t}.`);
    }
    const a = r.int(2, 4), b = r.int(-6, 6), p = r.int(-12, 10), q = p + r.int(6, 20);
    const lo = (p - b) / a, hi = (q - b) / a;
    const n = Math.floor(hi) - Math.floor(lo);
    if (n < 2) redo();
    const right = whole(n);
    return gq(`How many integers <i>x</i> satisfy ${num(p)} &lt; ${lin([a, 'x'])}${plus(b)} &le; ${num(q)}?`, right, choose(r, right, [
      C(whole(n + 1), `This also counts the left end; the inequality there is strict (&lt;).`),
      C(whole(n - 1), 'This leaves out the right end, which is allowed (&le;) when it is an integer, or misses one integer inside.'),
      C(whole(q - p), `This counts the possible values of ${lin([a, 'x'])}${plus(b)}, not of <i>x</i>.`),
    ], [C(whole(q - p + 1), `This counts the values from ${num(p)} to ${num(q)} for the whole expression, not for <i>x</i>.`), C(whole(n + 2), 'This counts two extra integers.'), C(whole(n - 2), 'This misses two of the integers; list them to check.'), C(whole(n - 3), 'This misses three of the integers; list them to check.')], { min: 0 }),
    `Subtract ${num(b)} and divide by ${a}: ${Number.isInteger(lo) ? num(lo) : num(lo, 2)} &lt; <i>x</i> &le; ${Number.isInteger(hi) ? num(hi) : num(hi, 2)}. The integers are ${Math.floor(lo) + 1} through ${Math.floor(hi)}: that is ${n} integers.`);
  }),
};

// ---------------------------------------------------------------- algebra: exponents
const genExpo: Template = {
  key: 'gen-expo', topic: 'qr-alg', name: 'Exponents', ref: `${EA} 6 Polynomials`,
  make: (seed, level) => retry(`gen-expo.${level}.${seed}`, (r) => {
    if (level === 1) {
      const b = r.pick([2, 3]), m = r.int(3, 7), n = r.int(2, 6), e = r.int(1, b === 2 ? 6 : 4), k = m + n - e;
      if (k < 1) redo();
      const right = whole(b ** e);
      return gq(`What is the value of ${b}${sup(m)} &times; ${b}${sup(n)} &divide; ${b}${sup(k)}?`, right, choose(r, right, [
        C(whole(b ** (m * n - k)), 'This multiplies the exponents when multiplying powers; with the same base, add them.'),
        C(whole(b * e), `This multiplies the base by the exponent: ${b}${sup(e)} means ${b} multiplied by itself ${e} times.`),
        C(whole(e ** b), `This swaps base and exponent (${e}${sup(b)}).`),
        C(whole(b ** (e + 1)), 'This is off by one in the exponent; recount: ' + `${m} + ${n} &minus; ${k} = ${e}.`),
      ], [C(whole(b ** (e - 1)), `This is off by one in the exponent; ${m} + ${n} &minus; ${k} = ${e}.`), C(whole(b ** (e + 2)), `${m} + ${n} &minus; ${k} = ${e}, not ${e + 2}.`)], { min: 1, max: 100000 }),
      `Same base: add exponents when multiplying and subtract when dividing. ${m} + ${n} &minus; ${k} = ${e}, so the value is ${b}${sup(e)} = ${right.t}.`);
    }
    if (level === 2) {
      const b = r.pick([2, 3, 4, 5]), n = r.int(1, b <= 3 ? 3 : 2);
      const right = frac(1 + b ** n, b ** n);
      return gq(`What is the value of ${b}${sup(-n)} + ${b}${sup(0)}?`, right, choose(r, right, [
        C(frac(1 - n * b, 1), `This treats ${b}${sup(-n)} as ${b} &times; (&minus;${n}); a negative exponent means a reciprocal.`),
        C(frac(1, b ** n), `This treats ${b}${sup(0)} as 0; any nonzero number to the power 0 is 1.`),
        C(frac(1 - b ** n, 1), `This treats ${b}${sup(-n)} as &minus;${b ** n}; a negative exponent gives 1/${b ** n}, not a negative number.`),
        C(frac(1 + b * b ** n, b ** n), `This treats ${b}${sup(0)} as ${b}; any nonzero number to the power 0 is 1.`),
      ], [C(frac(2, b ** n), `This treats ${b}${sup(0)} as 1/${b ** n} too.`), C(frac(1 + n * b, n * b), `This treats ${b}${sup(-n)} as 1/(${n} &times; ${b}).`), C(frac(b ** n + 1, 1), `This treats ${b}${sup(-n)} as ${b}${sup(n)}; a negative exponent means a reciprocal.`)]),
      `${b}${sup(-n)} = 1/${b}${sup(n)} = 1/${b ** n}, and ${b}${sup(0)} = 1. So the sum is 1/${b ** n} + 1 = ${right.t}.`);
    }
    const m = r.int(2, 4), n = r.int(2, 3), rr = r.int(1, m * n - 1), k = r.pick([2, 3, -2]);
    const e = m * n - rr;
    if (Math.abs(k) ** e > 2000) redo();
    const right = whole(k ** e);
    const v = (x: number) => whole(k ** x);
    return gq(`If <i>x</i> = ${num(k)}, what is the value of (<i>x</i>${sup(m)})${sup(n)} &divide; <i>x</i>${sup(rr)}?`, right, choose(r, right, [
      C(v(m + n - rr), `This adds the exponents for a power of a power; (<i>x</i>${sup(m)})${sup(n)} = <i>x</i>${sup(m * n)}.`),
      C(whole(e * k), `This multiplies ${num(k)} by the exponent ${e} instead of raising it to that power.`),
      C(whole(-(k ** e)), 'This has the wrong sign.'),
      C(v(m * n + rr), 'This adds the exponents when dividing; subtract them.'),
    ], [C(v(e - 1), 'This is off by one in the exponent.'), C(v(e + 1), 'This is off by one in the exponent.')], { min: -1e6, max: 1e6 }),
    `(<i>x</i>${sup(m)})${sup(n)} = <i>x</i>${sup(m * n)}. Dividing by <i>x</i>${sup(rr)} subtracts exponents: <i>x</i>${sup(e)}. With <i>x</i> = ${num(k)}: (${num(k)})${sup(e)} = ${right.t}.`);
  }),
};

// ---------------------------------------------------------------- algebra: functions and slope
const genFunc: Template = {
  key: 'gen-func', topic: 'qr-alg', name: 'Functions and slope', ref: `${EA} 4 Graphs`,
  make: (seed, level) => retry(`gen-func.${level}.${seed}`, (r) => {
    if (level === 1) {
      const a = r.int(1, 4), b = nz(r, -6, 6), c = r.int(-9, 9), k = -r.int(1, 5);
      const f = (x: number) => a * x * x + b * x + c;
      const right = whole(f(k));
      const expr = `${lin([a, 'x'])}<sup>2</sup>${b > 0 ? ` + ${b === 1 ? '' : b}<i>x</i>` : ` &minus; ${b === -1 ? '' : -b}<i>x</i>`}${plus(c)}`;
      return gq(`If <i>f</i>(<i>x</i>) = ${expr}, what is <i>f</i>(${num(k)})?`, right, choose(r, right, [
        C(whole(-a * k * k + b * k + c), `This makes (${num(k)})<sup>2</sup> negative; the square of a negative number is positive.`),
        C(whole(a * k * k - b * k + c), `This drops the sign of ${num(k)} in the <i>x</i> term.`),
        C(whole(a * 2 * k + b * k + c), `This doubles ${num(k)} instead of squaring it.`),
        C(whole((a * k) ** 2 + b * k + c), `This squares ${a} as well: ${a === 1 ? 'here that changes nothing, so it is not this' : `${a}<i>x</i><sup>2</sup> means ${a} &times; <i>x</i><sup>2</sup>, not (${a}<i>x</i>)<sup>2</sup>`}.`),
      ], [C(whole(f(k) + 2 * a), 'This is an arithmetic slip; substitute again carefully.'), C(whole(f(k) - 2 * a), 'This is an arithmetic slip; substitute again carefully.')], { min: -1000 }),
      `<i>f</i>(${num(k)}) = ${a === 1 ? '' : a}(${num(k)})<sup>2</sup> ${b > 0 ? '+' : '&minus;'} ${Math.abs(b)}(${num(k)})${plus(c)} = ${num(a * k * k)} ${b * k < 0 ? '&minus;' : '+'} ${Math.abs(b * k)}${plus(c)} = ${right.t}.`);
    }
    if (level === 2) {
      const a = nz(r, -5, 6), b = r.int(-9, 9), c = nz(r, -4, 5), d = r.int(-9, 9), k = r.int(-4, 5);
      if (a === 1 || c === 1) redo();
      const f = (x: number) => a * x + b, g = (x: number) => c * x + d;
      const right = whole(f(g(k)));
      return gq(`If <i>f</i>(<i>x</i>) = ${lin([a, 'x'])}${plus(b)} and <i>g</i>(<i>x</i>) = ${lin([c, 'x'])}${plus(d)}, what is <i>f</i>(<i>g</i>(${num(k)}))?`, right, choose(r, right, [
        C(whole(g(f(k))), `This finds <i>g</i>(<i>f</i>(${num(k)})), working in the wrong order; start inside with <i>g</i>(${num(k)}).`),
        C(whole(f(k) * g(k)), `This multiplies <i>f</i>(${num(k)}) by <i>g</i>(${num(k)}).`),
        C(whole(f(k) + g(k)), `This adds <i>f</i>(${num(k)}) and <i>g</i>(${num(k)}).`),
        C(whole(g(k)), `This stops at <i>g</i>(${num(k)}); then put that into <i>f</i>.`),
      ], [C(whole(f(g(k)) + a), 'This is an arithmetic slip; substitute again carefully.'), C(whole(f(g(k)) - a), 'This is an arithmetic slip; substitute again carefully.')], { min: -1e5 }),
      `Work from the inside: <i>g</i>(${num(k)}) = ${c}(${num(k)})${plus(d)} = ${num(g(k))}. Then <i>f</i>(${num(g(k))}) = ${a}(${num(g(k))})${plus(b)} = ${right.t}.`);
    }
    const x1 = r.int(-6, 4), x2 = x1 + r.int(1, 7), y1 = r.int(-8, 8), y2 = r.int(-8, 12);
    if (y1 === y2 || Math.abs(y2 - y1) === x2 - x1 || x1 + x2 === 0) redo();
    const right = frac(y2 - y1, x2 - x1);
    return gq(`What is the slope of the line through the points (${num(x1)}, ${num(y1)}) and (${num(x2)}, ${num(y2)})?`, right, choose(r, right, [
      C(frac(x2 - x1, y2 - y1), 'This divides the change in <i>x</i> by the change in <i>y</i>; slope is rise over run.'),
      C(frac(y2 - y1, x1 - x2), 'This subtracts the <i>y</i> values and the <i>x</i> values in opposite orders.'),
      C(frac(y2 + y1, x2 + x1), 'This adds the coordinates instead of subtracting them.'),
      C(frac(y2 - y1, 1), 'This is the change in <i>y</i> only; divide it by the change in <i>x</i>.'),
    ], [C(frac(x2 - x1, y1 - y2), 'This divides run by rise and mixes up the order.')]),
    `Slope = (change in <i>y</i>) &divide; (change in <i>x</i>) = (${num(y2)} &minus; ${y1 < 0 ? `(${num(y1)})` : y1}) &divide; (${num(x2)} &minus; ${x1 < 0 ? `(${num(x1)})` : x1}) = ${num(y2 - y1)}/${x2 - x1} = ${right.t}.`);
  }),
};

// ---------------------------------------------------------------- statistics: counting
const genCount: Template = {
  key: 'gen-count', topic: 'qr-prob', name: 'Counting choices and arrangements', ref: `${CM} 7 Probability`,
  make: (seed, level) => retry(`gen-count.${level}.${seed}`, (r) => {
    if (level === 1) {
      const s = r.int(3, 7), d = r.int(2, 5), k = r.int(2, 4);
      const right = whole(s * d * k);
      const ctx = r.pick([
        [`A lunch special lets you pick one of ${s} sandwiches, one of ${d} drinks and one of ${k} sides.`, 'lunch specials'],
        [`A scrub set comes in ${s} colors, ${d} sizes of top and ${k} lengths of pants.`, 'different scrub sets'],
        [`A student must choose one of ${s} morning classes, one of ${d} afternoon labs and one of ${k} evening seminars.`, 'schedules'],
      ]);
      return gq(`${ctx[0]} How many different ${ctx[1]} are possible?`, right, choose(r, right, [
        C(whole(s + d + k), 'This adds the numbers of choices; each choice combines with every other, so multiply.'),
        C(whole(s * d), 'This leaves out the third choice.'),
        C(whole(s * d + k), 'This adds the third choice instead of multiplying by it.'),
      ], [C(whole(s * d * k * 6), 'This multiplies by 3! = 6 as if the order of picking mattered; a meal is the same whichever item you pick first.'), C(whole((s + 1) * (d + 1) * (k + 1)), 'This adds a "none" option to each choice; the special includes one of each.'), C(whole(s * k), 'This leaves out one of the choices.'), C(whole(d * k), 'This leaves out one of the choices.')]),
      `Each choice can go with every other one, so multiply: ${s} &times; ${d} &times; ${k} = ${right.t}.`);
    }
    if (level === 2) {
      const n = r.int(5, 12);
      const right = whole(nPr(n, 3));
      const ctx = r.pick([[`${n} runners`, 'first, second and third place'], [`${n} club members`, 'a president, a vice president and a secretary'], [`${n} songs`, 'the first, second and third songs of a playlist']]);
      return gq(`In how many ways can ${ctx[1]} be filled from ${ctx[0]}, if no one can fill more than one spot?`, right, choose(r, right, [
        C(whole(nCr(n, 3)), 'This ignores order; first, second and third are different spots, so order matters.'),
        C(whole(n ** 3), 'This lets the same one fill more than one spot.'),
        C(whole(3 * n), 'This multiplies by 3 instead of counting the choices left for each spot.'),
      ], [C(whole(n * (n - 1)), 'This fills only two of the three spots.'), C(whole(fact(n)), 'This arranges all of them, not just three.'), C(whole(nPr(n, 4)), 'This fills four spots instead of three.')], { max: 1e7 }),
      `${n} choices for the first spot, ${n - 1} for the second and ${n - 2} for the third: ${n} &times; ${n - 1} &times; ${n - 2} = ${right.t}.`);
    }
    const n = r.int(6, 12), k = r.int(2, 4);
    const right = whole(nCr(n, k));
    const ctx = r.pick([[`${n} toppings`, `${k} different toppings for a pizza`], [`${n} volunteers`, `a team of ${k}`], [`${n} books`, `${k} books to take on a trip`]]);
    return gq(`In how many ways can you choose ${ctx[1]} from ${ctx[0]}? (Order does not matter.)`, right, choose(r, right, [
      C(whole(nPr(n, k)), `This counts ordered choices; since order does not matter, divide by ${k}! = ${fact(k)}.`),
      C(whole(nCr(n, k - 1)), `This chooses ${k - 1}, not ${k}.`),
      C(whole(n * k), `This multiplies ${n} by ${k}.`),
    ], [C(whole(nCr(n, k + 1)), `This chooses ${k + 1}, not ${k}.`), C(whole(n ** k), 'This lets the same one be picked more than once, in order.'), C(whole(n), `This counts the ${n} single items, not groups of ${k}.`), ...(k > 2 ? [C(whole(nCr(n, 2)), 'This counts pairs, not groups of ' + k + '.')] : [])]),
    `Combinations: (${Array.from({ length: k }, (_, i) => n - i).join(' &times; ')}) &divide; (${Array.from({ length: k }, (_, i) => k - i).join(' &times; ')}) = ${nPr(n, k)} &divide; ${fact(k)} = ${right.t}.`);
  }),
};

// ---------------------------------------------------------------- statistics: weighted means
const genWmean: Template = {
  key: 'gen-wmean', topic: 'qr-prob', name: 'Weighted and combined averages', ref: `${ST} 2 Descriptive Statistics`,
  make: (seed, level) => retry(`gen-wmean.${level}.${seed}`, (r) => {
    if (level === 1) {
      const n1 = r.int(10, 30), n2 = r.int(10, 30), m1 = r.int(65, 92), m2 = r.int(65, 92);
      if (n1 === n2 || Math.abs(m1 - m2) < 4) redo();
      const right = dec((n1 * m1 + n2 * m2) / (n1 + n2));
      return gq(`On an exam, ${n1} students in one section averaged ${m1}, and ${n2} students in another section averaged ${m2}. What was the mean score of all ${n1 + n2} students? Round to the nearest tenth.`, right, choose(r, right, [
        C(dec((m1 + m2) / 2), 'This averages the two section means; the larger section should count for more.'),
        C(dec((n1 * m2 + n2 * m1) / (n1 + n2)), 'This gives each section the other one\'s weight.'),
        C(dec((n1 * m1 + n2 * m2) / 2), `This divides the total by 2 instead of by ${n1 + n2} students.`),
      ], [C(dec(n1 > n2 ? m1 : m2), 'This uses only the larger section\'s mean.'), C(dec(n1 > n2 ? m2 : m1), 'This uses only the smaller section\'s mean.')], { min: 0, max: 100 }),
      `Total points: ${n1} &times; ${m1} + ${n2} &times; ${m2} = ${n1 * m1} + ${n2 * m2} = ${n1 * m1 + n2 * m2}. Divide by ${n1 + n2} students: about ${right.t}.`);
    }
    if (level === 2) {
      const w = r.pick([[50, 30, 20], [60, 25, 15], [40, 35, 25], [45, 30, 25]]);
      const s = [r.int(70, 98), r.int(70, 100), r.int(60, 95)];
      if (s[0] === s[1] || s[1] === s[2]) redo();
      const v = (w[0] * s[0] + w[1] * s[1] + w[2] * s[2]) / 100;
      const right = dec(v);
      return gq(`A course grade is ${w[0]}% tests, ${w[1]}% homework and ${w[2]}% final exam. A student has a test average of ${s[0]}, a homework average of ${s[1]} and a final exam score of ${s[2]}. What is the course grade? Round to the nearest tenth.`, right, choose(r, right, [
        C(dec((s[0] + s[1] + s[2]) / 3), 'This averages the three scores equally; use the weights.'),
        C(dec((w[2] * s[0] + w[1] * s[1] + w[0] * s[2]) / 100), 'This matches the weights to the wrong scores (tests and final swapped).'),
        C(dec((w[0] * s[0] + w[1] * s[1] + w[2] * s[2]) / 300), 'This divides the weighted total by 3; the weights already add to 100%.'),
      ], [C(dec(v + 2), 'This is an arithmetic slip; multiply each score by its weight and add.'), C(dec(v - 2), 'This is an arithmetic slip; multiply each score by its weight and add.')], { min: 0 }),
      `${w[0] / 100} &times; ${s[0]} + ${w[1] / 100} &times; ${s[1]} + ${w[2] / 100} &times; ${s[2]} = ${num(w[0] * s[0] / 100, 2)} + ${num(w[1] * s[1] / 100, 2)} + ${num(w[2] * s[2] / 100, 2)} = ${num(v, 2)}, about ${right.t}.`);
    }
    const n = r.int(5, 9), m = r.int(12, 40), x = r.int(2, 80);
    const rest = (n * m - x) / (n - 1);
    if (x === m) redo();
    const right = dec(rest);
    return gq(`The mean of ${n} numbers is ${m}. When one of the numbers, ${x}, is removed, what is the mean of the remaining ${n - 1} numbers? Round to the nearest tenth if needed.`, right, choose(r, right, [
      C(dec((n * m - x) / n), `This removes ${x} from the total but still divides by ${n}.`),
      C(dec(m - x / n), `This subtracts ${x}/${n} from the mean; recompute the total first.`),
      C(dec((n * m + x) / (n - 1)), `This adds ${x} to the total instead of removing it.`),
    ], [C(dec(m), `The mean changes unless the removed number equals the mean (${m}).`), C(dec((m - x) / (n - 1)), 'This subtracts the number from the mean, not from the total.'), C(dec(x), 'This is the number that was removed.')], { min: -100 }),
    `Total of the ${n} numbers: ${n} &times; ${m} = ${n * m}. Remove ${x}: ${n * m - x}. Divide by ${n - 1}: ${num(rest, 2)}${Number.isInteger(rest) ? '' : `, about ${right.t}`}.`);
  }),
};

// ---------------------------------------------------------------- probability: dice and coins
const diceWays = (s: number) => 6 - Math.abs(s - 7);
const genDice: Template = {
  key: 'gen-dice', topic: 'qr-prob', name: 'Dice and coins', ref: `${ST} 3 Probability Topics`,
  make: (seed, level) => retry(`gen-dice.${level}.${seed}`, (r) => {
    if (level === 1) {
      const s = r.int(3, 11), c = diceWays(s);
      const right = frac(c, 36);
      return gq(`Two fair six-sided dice are rolled. What is the probability that the sum is ${s}?`, right, choose(r, right, [
        C(frac(1, 11), 'This treats the 11 possible sums (2 to 12) as equally likely; they are not.'),
        C(frac(c, 6), `This divides the ${c} ways by 6; two dice have 6 &times; 6 = 36 outcomes.`),
        C(frac(1, 36), `This counts only one way to roll ${s}; there are ${c}.`),
        C(frac(c + 1, 36), `This counts ${c + 1} ways; list them: there are ${c}.`),
      ], [C(frac(Math.max(1, c - 1), 36), `This counts ${c - 1} ways; there are ${c}.`), C(frac(c, 12), 'This uses 12 outcomes; two dice have 36.')], { max: 1 }),
      `Two dice have 6 &times; 6 = 36 equally likely outcomes. The sum ${s} comes from ${c} of them (${Array.from({ length: 6 }, (_, i) => i + 1).filter((a) => s - a >= 1 && s - a <= 6).map((a) => `${a}+${s - a}`).join(', ')}). Probability: ${c}/36${right.t === `${c}/36` ? '' : ` = ${right.t}`}.`);
    }
    if (level === 2) {
      const s = r.int(6, 10);
      let gt = 0; for (let t = s + 1; t <= 12; t++) gt += diceWays(t);
      const right = frac(gt, 36);
      return gq(`Two fair six-sided dice are rolled. What is the probability that the sum is greater than ${s}?`, right, choose(r, right, [
        C(frac(gt + diceWays(s), 36), `This also counts a sum of exactly ${s}; "greater than" leaves it out.`),
        C(frac(36 - gt, 36), `This is the probability that the sum is ${s} or less.`),
        C(frac(12 - s, 11), 'This treats the 11 possible sums as equally likely; they are not.'),
        C(frac(12 - s, 36), `This counts one way for each sum above ${s}; most sums can be rolled several ways.`),
      ]), `Count outcomes with sum ${s + 1} to 12: ${Array.from({ length: 12 - s }, (_, i) => diceWays(s + 1 + i)).join(' + ')} = ${gt} of 36. Probability: ${gt}/36${right.t === `${gt}/36` ? '' : ` = ${right.t}`}.`);
    }
    const n = r.pick([3, 4, 5]), k = r.int(1, n - 1), all = 2 ** n, w = nCr(n, k);
    const right = frac(w, all);
    return gq(`A fair coin is tossed ${n} times. What is the probability of getting exactly ${k} head${k === 1 ? '' : 's'}?`, right, choose(r, right, [
      C(frac(1, all), `This counts only one order; ${k} head${k === 1 ? '' : 's'} can come in ${w} different orders.`),
      C(frac(k, n), `This divides ${k} by ${n}.`),
      C(frac(1, n + 1), `This treats the ${n + 1} possible numbers of heads (0 to ${n}) as equally likely.`),
      C(frac(w, 2 * n), `This uses ${2 * n} outcomes; ${n} tosses have 2${sup(n)} = ${all}.`),
    ], [C(frac(1, 2), 'Each toss is 1/2, but the chance of an exact count over several tosses is smaller.')]),
    `${n} tosses have 2${sup(n)} = ${all} equally likely outcomes. Exactly ${k} head${k === 1 ? '' : 's'}: ${n}C${k} = ${w} of them. Probability: ${w}/${all}${right.t === `${w}/${all}` ? '' : ` = ${right.t}`}.`);
  }),
};

// ---------------------------------------------------------------- data: line graphs
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const MONTH: Record<string, string> = { Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June' };
const LINES = [
  { title: 'New patients at two dental offices', y: 'New patients', a: 'Office A', b: 'Office B', unit: 'new patients' },
  { title: 'Library books checked out', y: 'Books', a: 'Main branch', b: 'East branch', unit: 'books' },
  { title: 'Online orders at two stores', y: 'Orders', a: 'Store A', b: 'Store B', unit: 'orders' },
];
const genLine: Template = {
  key: 'gen-line', topic: 'qr-data', name: 'Reading a line graph', ref: `${ST} 2 Descriptive Statistics (graphs)`,
  make: (seed, level) => retry(`gen-line.${level}.${seed}`, (r) => {
    const L = r.pick(LINES), step = r.pick([5, 10, 20]);
    const va = MON.map(() => step * r.int(2, 11));
    if (level === 1) {
      const fig = lineFig({ title: `${L.title.replace(' at two dental offices', ' at a dental office').replace(' at two stores', ' at a store')}`, cats: MON, series: [{ values: va }], yLabel: L.y, xLabel: 'Month', step });
      const ch = va.map((v, i) => (i ? v - va[i - 1] : -Infinity));
      const best = Math.max(...ch);
      if (ch.filter((c) => c === best).length > 1 || best <= 0) redo();
      const i = ch.indexOf(best);
      const right = word(`${MONTH[MON[i - 1]]} to ${MONTH[MON[i]]}`, i);
      const wrong = [1, 2, 3, 4, 5].filter((j) => j !== i).map((j) => C(word(`${MONTH[MON[j - 1]]} to ${MONTH[MON[j]]}`, j), ch[j] < 0 ? `The number fell here (${num(va[j - 1])} to ${num(va[j])}).` : ch[j] === 0 ? 'The number did not change here.' : `The increase here is ${num(ch[j])}, less than ${num(best)}.`));
      return gq(`According to the graph, between which two months in a row did the number of ${L.unit} increase the most?`, right, choose(r, right, wrong), `Month-to-month changes: ${MON.slice(1).map((m, j) => `${m} ${ch[j + 1] >= 0 ? '+' : '&minus;'}${num(Math.abs(ch[j + 1]))}`).join(', ')}. The largest increase (${num(best)}) is ${right.t}.`, fig);
    }
    const vb = MON.map(() => step * r.int(2, 11));
    const fig = lineFig({ title: L.title, cats: MON, series: [{ name: L.a, values: va }, { name: L.b, values: vb }], yLabel: L.y, xLabel: 'Month', step });
    if (level === 2) {
      const more = va.filter((v, i) => v > vb[i]).length, less = va.filter((v, i) => v < vb[i]).length, eq = 6 - more - less;
      const right = whole(more);
      return gq(`According to the graph, in how many of the six months did ${L.a} have more ${L.unit} than ${L.b}? (${L.a} is the solid line with round dots.)`, right, choose(r, right, [
        C(whole(less), `This counts the months when ${L.b} had more.`),
        C(whole(more + eq), `This also counts ${eq === 1 ? 'the month' : 'months'} when the two were equal.`),
        C(whole(more + 1), 'This counts one month too many; compare the two points month by month.'),
        C(whole(more - 1), 'This misses one month; compare the two points month by month.'),
      ], [C(whole(more + 2), 'This counts two months too many.'), C(whole(more - 2), 'This misses two months.')], { min: 0, max: 6 }),
      `Month by month (${L.a} vs ${L.b}): ${MON.map((m, i) => `${m} ${num(va[i])}-${num(vb[i])}`).join(', ')}. ${L.a} was higher in ${more} month${more === 1 ? '' : 's'}.`, fig);
    }
    const which = r.chance(0.5) ? 0 : 1, v = which ? vb : va, name = which ? L.b : L.a;
    const rate = (v[5] - v[0]) / 5;
    if (rate === 0) redo();
    const up = rate > 0, right = dec(Math.abs(rate));
    return gq(`According to the graph, by about how many ${L.unit} per month did ${name} ${up ? 'increase' : 'decrease'}, on average, from January to June? (${L.a}: solid line, round dots. ${L.b}: dashed line, square dots.)`, right, choose(r, right, [
      C(dec(Math.abs(v[5] - v[0]) / 6), 'This divides by 6 months; January to June is 5 month-to-month steps.'),
      C(dec(Math.abs(v[5] - v[0])), 'This is the total change, not the change per month.'),
      C(dec(Math.abs((which ? va : vb)[5] - (which ? va : vb)[0]) / 5), `This uses the other line (${which ? L.a : L.b}).`),
    ], [C(dec(v.reduce((a, b) => a + b, 0) / 6), 'This is the mean number per month, not the average change.'), C(dec(Math.abs(rate) + step / 5), 'This misreads a point by one gridline.'), C(dec(Math.abs(Math.abs(rate) - step / 5)), 'This misreads a point by one gridline.'), C(dec(Math.abs(v[5] - v[0]) / 12), 'This divides by 12 as if the graph covered a whole year.')], { min: 0.05 }),
    `${name}: ${num(v[0])} in January and ${num(v[5])} in June, a change of ${num(Math.abs(v[5] - v[0]))} over 5 steps. ${num(Math.abs(v[5] - v[0]))} &divide; 5 = ${right.t} per month.`, fig);
  }),
};

// ---------------------------------------------------------------- data: frequency tables
const FREQ = [
  { title: 'Cavities found per patient at a school screening', head: 'Cavities', who: 'students', what: 'cavities', per: 'student' },
  { title: 'Missed appointments per patient last year', head: 'Missed appointments', who: 'patients', what: 'missed appointments', per: 'patient' },
  { title: 'Number of pets per household in a survey', head: 'Pets', who: 'households', what: 'pets', per: 'household' },
];
const genFreq: Template = {
  key: 'gen-freq', topic: 'qr-data', name: 'Frequency tables', ref: `${ST} 2 Descriptive Statistics`,
  make: (seed, level) => retry(`gen-freq.${level}.${seed}`, (r) => {
    const F = r.pick(FREQ);
    const vals = [0, 1, 2, 3, 4], f = vals.map(() => r.int(2, 18));
    const N = f.reduce((a, b) => a + b, 0), S = vals.reduce((a, v, i) => a + v * f[i], 0);
    const fig = tableFig({ title: F.title, head: [F.head, `Number of ${F.who}`], rows: [...vals.map((v, i) => [v === 4 ? '4' : String(v), f[i]]), ['Total', N]], totalRow: true });
    if (level === 1) {
      const k = r.int(1, 3), right = whole(f.slice(k).reduce((a, b) => a + b, 0));
      return gq(`According to the table, how many ${F.who} had at least ${k} ${F.what}?`, right, choose(r, right, [
        C(whole(f[k]), `This counts only those with exactly ${k}; "at least ${k}" means ${k} or more.`),
        C(whole(f.slice(k + 1).reduce((a, b) => a + b, 0)), `This counts more than ${k}; "at least ${k}" includes ${k}.`),
        C(whole(f.slice(0, k).reduce((a, b) => a + b, 0)), `This counts those with fewer than ${k}.`),
        C(whole(N), 'This is the total of all rows.'),
      ], [C(whole(vals.slice(k).reduce((a, v) => a + v, 0)), 'This adds the row labels, not the counts.'), C(whole(f.slice(k - 1).reduce((a, b) => a + b, 0)), `This also counts those with ${k - 1}.`), C(whole(N - f[k]), `This counts everyone except those with exactly ${k}.`)]),
      `Add the rows for ${vals.slice(k).join(', ')}: ${f.slice(k).join(' + ')} = ${right.t}.`, fig);
    }
    if (level === 2) {
      const right = dec(S / N, 2);
      return gq(`According to the table, what is the mean number of ${F.what} per ${F.per}? Round to the nearest hundredth.`, right, choose(r, right, [
        C(dec(S / 5, 2), 'This divides the total by the 5 rows; divide by the number of ' + F.who + ` (${N}).`),
        C(dec(2, 2), 'This averages the row labels 0 to 4, ignoring how many are in each row.'),
        C(dec(N / 5, 2), 'This averages the counts in the right-hand column.'),
      ], [C(dec(S / N + 0.1, 2), `This is an arithmetic slip; the total is ${S}.`), C(dec(S / N - 0.1, 2), `This is an arithmetic slip; the total is ${S}.`), C(dec(Math.floor(S / N), 2), 'This drops the decimal part instead of rounding to the nearest hundredth.'), C(dec(S / N - 0.2, 2), `This is an arithmetic slip; the total is ${S}.`)]),
      `Total ${F.what}: ${vals.map((v, i) => `${v} &times; ${f[i]}`).join(' + ')} = ${S}. Mean: ${S} &divide; ${N} = ${num(S / N, 3)}, about ${right.t}.`, fig);
    }
    // median from a frequency table
    const ordered = vals.flatMap((v, i) => Array(f[i]).fill(v));
    const med = median(ordered), mode = vals[f.indexOf(Math.max(...f))];
    if (f.filter((x) => x === Math.max(...f)).length > 1) redo();
    const right = dec(med);
    return gq(`According to the table, what is the median number of ${F.what} per ${F.per}?`, right, choose(r, right, [
      C(dec(mode), `This is the mode (the most common value, ${mode}), not the median.`),
      C(dec(2), 'This is the middle row label; the median is the middle of all the ' + F.who + ' in order.'),
      C(dec(S / N), 'This is the mean, not the median.'),
      C(dec(median(f)), 'This is the median of the counts column.'),
    ], [0, 1, 2, 3, 4].map((v) => C(dec(v), `List the ${N} values in order: the middle one is ${num(med, 1)}.`))),
    `There are ${N} ${F.who}. In order, the middle ${N % 2 ? `one is number ${(N + 1) / 2}` : `two are numbers ${N / 2} and ${N / 2 + 1}`}. Running totals: ${vals.map((v, i) => `${v}: ${f.slice(0, i + 1).reduce((a, b) => a + b, 0)}`).join(', ')}. So the median is ${right.t}.`, fig);
  }),
};

// ---------------------------------------------------------------- data: grouped bar graphs
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const DAY: Record<string, string> = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday' };
const GROUPS = [
  { title: 'Appointments at a clinic', y: 'Appointments', a: 'Morning', b: 'Afternoon', unit: 'appointments', aw: 'morning', bw: 'afternoon' },
  { title: 'Meals sold in a cafeteria', y: 'Meals', a: 'Lunch', b: 'Dinner', unit: 'meals', aw: 'lunch', bw: 'dinner' },
  { title: 'Calls to a help line', y: 'Calls', a: 'Phone', b: 'Chat', unit: 'contacts', aw: 'phone', bw: 'chat' },
];
const genGroup: Template = {
  key: 'gen-group', topic: 'qr-data', name: 'Grouped bar graphs', ref: `${ST} 2 Descriptive Statistics (graphs)`,
  make: (seed, level) => retry(`gen-group.${level}.${seed}`, (r) => {
    const G = r.pick(GROUPS), step = r.pick([2, 5, 10]);
    const a = DAYS.map(() => step * r.int(2, 10)), b = DAYS.map(() => step * r.int(2, 10));
    const fig = barFig({ title: G.title, cats: DAYS, series: [{ name: G.a, values: a }, { name: G.b, values: b }], yLabel: G.y, xLabel: 'Day', step });
    const tot = a.map((v, i) => v + b[i]);
    if (level === 1) {
      const best = Math.max(...tot), i = tot.indexOf(best);
      if (tot.filter((t) => t === best).length > 1) redo();
      const right = word(DAY[DAYS[i]], i);
      return gq(`According to the graph, on which day was the total number of ${G.unit} (${G.aw} and ${G.bw} together) the greatest?`, right, choose(r, right,
        DAYS.map((d, j) => C(word(DAY[d], j), a[j] === Math.max(...a) ? `${DAY[d]} has the tallest ${G.aw} bar, but its total is ${num(tot[j])}, less than ${num(best)}.` : b[j] === Math.max(...b) ? `${DAY[d]} has the tallest ${G.bw} bar, but its total is ${num(tot[j])}, less than ${num(best)}.` : `The total on ${DAY[d]} is ${num(tot[j])}, less than ${num(best)}.`)).filter((_c, j) => j !== i)),
      `Totals: ${DAYS.map((d, j) => `${d} ${num(a[j])} + ${num(b[j])} = ${num(tot[j])}`).join('; ')}. The greatest is ${right.t}.`, fig);
    }
    const i = r.int(0, 4);
    if (level === 2) {
      const right = pct(100 * a[i] / tot[i]);
      return gq(`According to the graph, what percent of the ${G.unit} on ${DAY[DAYS[i]]} were ${G.aw}? Round to the nearest whole percent.`, right, choose(r, right, [
        C(pct(100 * a[i] / b[i]), `This divides ${G.aw} by ${G.bw}; divide by the day's total (${num(tot[i])}).`),
        C(pct(100 * b[i] / tot[i]), `This is the ${G.bw} share.`),
        C(pct(100 * a[i] / a.reduce((x, y) => x + y, 0)), `This is ${DAY[DAYS[i]]}'s share of all ${G.aw} ${G.unit} for the week.`),
      ], [C(pct(a[i]), `This is the number of ${G.aw} ${G.unit} (${a[i]}), not a percent.`), C(pct(100 * (a[i] + step) / (tot[i] + step)), 'This misreads a bar by one gridline.'), C(pct(100 * (a[i] - step) / (tot[i] - step)), 'This misreads a bar by one gridline.')], { min: 0, max: 1000 }),
      `${DAY[DAYS[i]]}: ${num(a[i])} ${G.aw} and ${num(b[i])} ${G.bw}, ${num(tot[i])} in all. ${num(a[i])} &divide; ${num(tot[i])} = ${(a[i] / tot[i]).toFixed(3)}, about ${right.t}.`, fig);
    }
    const A = a.reduce((x, y) => x + y, 0), B = b.reduce((x, y) => x + y, 0);
    if (A === B) redo();
    const right = frac(A, B);
    return gq(`According to the graph, what is the ratio of ${G.aw} ${G.unit} to ${G.bw} ${G.unit} for the whole week, as a fraction in lowest terms?`, right, choose(r, right, [
      C(frac(B, A), `This is ${G.bw} to ${G.aw}, the reverse ratio.`),
      C(frac(A, A + B), `This is ${G.aw} out of all ${G.unit}, not ${G.aw} to ${G.bw}.`),
      C(frac(a[i], b[i]), `This uses only ${DAY[DAYS[i]]}.`),
    ], [C(frac(B, A + B), `This is ${G.bw} out of all ${G.unit}.`), C(frac(A + step, B), 'This misreads one bar by one gridline.')]),
    `${G.a} total: ${a.map((v) => num(v)).join(' + ')} = ${num(A)}. ${G.b} total: ${b.map((v) => num(v)).join(' + ')} = ${num(B)}. Ratio: ${num(A)}/${num(B)} = ${right.t}.`, fig);
  }),
};

// ---------------------------------------------------------------- word problems: ratios
const genRatio: Template = {
  key: 'gen-ratio', topic: 'qr-word', name: 'Ratios and proportions', ref: `${PA} 6 Percents (ratios and proportions)`,
  make: (seed, level) => retry(`gen-ratio.${level}.${seed}`, (r) => {
    if (level === 1) {
      let a = r.int(1, 5), b = r.int(2, 7); if (a >= b || gcd(a, b) > 1) redo();
      const part = r.int(4, 30), N = part * (a + b);
      const right = whole(part * b);
      const ctx = r.pick([[`Two partners split a profit of $${N.toLocaleString('en-US')}`, 'dollars does the partner with the larger share get'], [`A clinic divides ${N} toothbrush kits between two schools`, 'kits does the school with the larger share get'], [`A ${N}-acre farm is planted with oats and wheat`, 'acres are planted with the larger crop']]);
      return gq(`${ctx[0]} in the ratio ${a} : ${b}. How many ${ctx[1]}?`, right, choose(r, right, [
        C(whole(part * a), 'This is the smaller share.'),
        C(whole(part), `This is one part (${N} &divide; ${a + b}); the larger share is ${b} parts.`),
        C(whole(N * b / a), `This multiplies by ${b}/${a}; the shares are out of ${a} + ${b} = ${a + b} parts.`),
        C(whole(N / b), `This divides by ${b}; first find one part by dividing by ${a + b}.`),
      ], [C(whole(N - part), 'This takes away one part only.'), C(whole(part * (b + 1)), 'This counts one part too many.')], { min: 1 }),
      `The ratio has ${a} + ${b} = ${a + b} parts. One part: ${N} &divide; ${a + b} = ${part}. Larger share: ${b} &times; ${part} = ${right.t}.`);
    }
    if (level === 2) {
      const p = r.pick([4, 6, 8, 12]), q = r.pick([1.5, 2, 2.5, 3, 0.75]), m = r.pick([10, 18, 20, 30, 15, 9, 5]);
      if (m === p) redo();
      const right = dec(q * m / p, 2);
      return gq(`A recipe for ${p} servings uses ${num(q, 2)} cups of oats. How many cups of oats are needed for ${m} servings?`, right, choose(r, right, [
        C(dec(q * p / m, 2), 'This sets up the proportion upside down.'),
        C(dec(q + (m - p), 2), `This adds the ${Math.abs(m - p)} extra servings to the cups; scale by ${m}/${p} instead.`),
        C(dec(q * m, 2), `This forgets to divide by ${p}; ${num(q, 2)} cups is for ${p} servings, not 1.`),
      ], [C(dec(q * m / p + q, 2), 'This adds one extra batch.'), C(dec(q * m / p / 2, 2), 'This is half the right amount.'), C(dec(q * m / p - q, 2), 'This is one batch short.')], { min: 0.01 }),
      `Cups per serving: ${num(q, 2)} &divide; ${p} = ${num(q / p, 4)}. For ${m} servings: ${num(q / p, 4)} &times; ${m} = ${right.t} cups. (Or ${num(q, 2)} &times; ${m}/${p}.)`);
    }
    let a = r.int(2, 6), b = r.int(3, 9); if (a >= b || gcd(a, b) > 1) redo();
    const k = (b - a) * r.int(2, 9);
    const part = k / (b - a), right = whole(part * (a + b));
    const ctx = r.pick([['hygiene students to assisting students', 'hygiene', 'assisting', 'assisting students than hygiene students', 'students are there in all'], ['cats to dogs at a shelter', 'cats', 'dogs', 'dogs than cats', 'cats and dogs are there in all']]);
    return gq(`The ratio of ${ctx[0]} is ${a} : ${b}. There are ${k} more ${ctx[3]}. How many ${ctx[4]}?`, right, choose(r, right, [
      C(whole(part * b), `This is the number of ${ctx[2]} only.`),
      C(whole(part * a), `This is the number of ${ctx[1]} only.`),
      C(whole(k * (a + b)), `This multiplies ${k} by ${a + b}; ${k} is ${b - a} parts, so one part is ${part}.`),
    ], [C(whole(part * (a + b) + k), `This adds the ${k} again.`), C(whole(k + a + b), 'This adds the numbers in the problem.')], { min: 1 }),
    `The difference ${b} &minus; ${a} = ${b - a} parts equals ${k}, so one part is ${k} &divide; ${b - a} = ${part}. The total is ${a + b} parts: ${a + b} &times; ${part} = ${right.t}.`);
  }),
};

// ---------------------------------------------------------------- word problems: mixtures
const genMix: Template = {
  key: 'gen-mix', topic: 'qr-word', name: 'Mixtures and concentration', ref: `${PA} 6 Percents`,
  make: (seed, level) => retry(`gen-mix.${level}.${seed}`, (r) => {
    if (level === 1) {
      const V = r.pick([200, 250, 400, 500, 750, 1000]), p = r.pick([2, 4, 5, 8, 10, 12, 15, 20, 25]);
      const right = dec(V * p / 100);
      return gq(`How many milliliters of pure alcohol are in ${V} mL of a ${p}% alcohol solution?`, right, choose(r, right, [
        C(dec(V / p), `This divides by ${p}; ${p}% means ${p}/100 of the volume.`),
        C(dec(V * (100 - p) / 100), 'This is the amount of water (the other part), not the alcohol.'),
        C(dec(V * p / 10), 'This uses 10 instead of 100 for the percent (a decimal-place slip).'),
      ], [C(dec(V * p), 'This multiplies by the percent without dividing by 100.'), C(dec(V * p / 1000), 'This is off by a factor of ten.'), C(dec(V * p / 200), `This is half of ${p}%.`), C(dec(V / 100), 'This is 1% of the volume.')], { min: 0 }),
      `${p}% of ${V} mL = ${p / 100} &times; ${V} = ${right.t} mL.`);
    }
    if (level === 2) {
      const v1 = r.pick([100, 200, 300, 400]), v2 = r.pick([100, 200, 300, 500]), p1 = r.int(2, 9) * 5, p2 = r.int(1, 9) * 5;
      if (p1 === p2 || v1 === v2) redo();
      const c = (v1 * p1 + v2 * p2) / (v1 + v2), right = dec(c);
      return gq(`${v1} mL of a ${p1}% salt solution is mixed with ${v2} mL of a ${p2}% salt solution. What is the percent of salt in the mixture? Round to the nearest tenth.`, right, choose(r, right, [
        C(dec((p1 + p2) / 2), 'This averages the two percents; the larger volume counts for more.'),
        C(dec((v2 * p1 + v1 * p2) / (v1 + v2)), 'This matches each percent with the other volume.'),
        C(dec(p1 + p2), 'This adds the percents.'),
      ], [C(dec(c + 2), `This is an arithmetic slip; the mixture has ${num((v1 * p1 + v2 * p2) / 100, 1)} mL of salt in ${v1 + v2} mL.`), C(dec(c - 2), `This is an arithmetic slip; the mixture has ${num((v1 * p1 + v2 * p2) / 100, 1)} mL of salt in ${v1 + v2} mL.`)], { min: 0, max: 100 }),
      `Salt: ${p1 / 100} &times; ${v1} + ${p2 / 100} &times; ${v2} = ${num(v1 * p1 / 100, 1)} + ${num(v2 * p2 / 100, 1)} = ${num((v1 * p1 + v2 * p2) / 100, 1)} mL in ${v1 + v2} mL. ${num((v1 * p1 + v2 * p2) / 100, 1)} &divide; ${v1 + v2} = ${num(c / 100, 4)}, about ${right.t}%.`);
    }
    const V = r.pick([100, 150, 200, 250, 300, 400]), p2 = r.pick([2, 4, 5, 10, 12, 15]), f = r.pick([1.5, 2, 2.5, 3, 4, 5]);
    const p1 = p2 * f, add = V * (f - 1);
    if (!Number.isInteger(p1) || p1 >= 100 || !Number.isInteger(add)) redo();
    const right = whole(add);
    return gq(`How many milliliters of water must be added to ${V} mL of a ${p1}% disinfectant solution to dilute it to ${p2}%?`, right, choose(r, right, [
      C(whole(V * f), `This is the final volume (${V * f} mL); the water added is that minus the ${V} mL you started with.`),
      C(whole(V * (p1 - p2) / 100), 'This multiplies by the difference in percents; the amount of disinfectant must stay the same.'),
      C(whole(V * p2 / p1), 'This sets up the proportion upside down.'),
    ], [C(whole(add / 2), 'This is half the water needed.'), C(whole(add + V), 'This adds the starting volume again.')], { min: 1 }),
    `Disinfectant: ${p1 / 100} &times; ${V} = ${num(V * p1 / 100, 2)} mL. At ${p2}%, that is ${p2}% of the final volume: ${num(V * p1 / 100, 2)} &divide; ${p2 / 100} = ${num(V * f)} mL. Water to add: ${num(V * f)} &minus; ${V} = ${right.t} mL.`);
  }),
};

// ---------------------------------------------------------------- word problems: units and doses
const genDose: Template = {
  key: 'gen-dose', topic: 'qr-word', name: 'Unit conversions and doses', ref: `${PA} 9 Math Models and Geometry`,
  make: (seed, level) => retry(`gen-dose.${level}.${seed}`, (r) => {
    if (level === 1) {
      const kg = r.int(5, 40), lb = kg * 2.2, m = r.pick([2, 4, 5, 6, 10, 15]);
      const right = whole(m * kg);
      return gq(`A medicine is dosed at ${m} mg per kilogram of body weight. A child weighs ${num(lb, 1)} pounds. Using 1 kg = 2.2 lb, what is the dose in milligrams?`, right, choose(r, right, [
        C(whole(m * lb), 'This uses the weight in pounds; convert to kilograms first.'),
        C(whole(m * lb * 2.2), 'This multiplies by 2.2; to change pounds to kilograms, divide by 2.2.'),
        C(whole(kg), 'This is the weight in kilograms; multiply by the dose per kilogram.'),
      ], [C(whole(m * kg / 2), 'This is half the dose.'), C(whole(m * kg * 2), 'This is double the dose.'), C(whole(m * kg / 2.2), 'This divides by 2.2 a second time.')], { min: 1 }),
      `Weight in kg: ${num(lb, 1)} &divide; 2.2 = ${kg} kg. Dose: ${m} &times; ${kg} = ${right.t} mg.`);
    }
    if (level === 2) {
      const d = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15]);
      const right = dec(d * 60 * 24 / 1000, 2);
      return gq(`A leaky faucet drips ${d} mL of water per minute. How many liters does it drip in one day? (1 L = 1,000 mL)`, right, choose(r, right, [
        C(dec(d * 60 / 1000, 2), 'This is the amount for one hour; a day has 24 hours.'),
        C(dec(d * 60 * 24 / 100, 2), 'This divides by 100; there are 1,000 mL in a liter.'),
        C(dec(d * 24 / 1000, 2), 'This forgets the 60 minutes in each hour.'),
      ], [C(dec(d * 60 * 24, 2), 'This is the amount in milliliters, not liters.'), C(dec(d * 60 * 12 / 1000, 2), 'This counts only 12 hours.'), C(dec(d * 60 * 24 * 7 / 1000, 2), 'This is the amount for a week, not a day.')], { min: 0 }),
      `Per day: ${d} mL &times; 60 minutes &times; 24 hours = ${num(d * 1440)} mL. In liters: ${num(d * 1440)} &divide; 1,000 = ${right.t} L.`);
    }
    const c = r.pick([100, 125, 160, 200, 250]), D = r.pick([150, 200, 240, 250, 300, 320, 400, 500]);
    const ml = D * 5 / c;
    if (!Number.isInteger(ml * 2)) redo();
    const right = dec(ml, 1);
    return gq(`A liquid medicine contains ${c} mg in each 5 mL. A patient needs a ${D} mg dose. How many milliliters should be given?`, right, choose(r, right, [
      C(dec(D / c, 1), `This finds how many 5 mL portions are needed (${num(D / c, 2)}) but does not multiply by 5.`),
      C(dec(c * 5 / D, 1), 'This sets up the proportion upside down.'),
      C(dec(D * c / 5 / 100, 1), 'This multiplies the dose by the concentration.'),
    ], [C(dec(ml * 2, 1), 'This is double the right volume.'), C(dec(ml / 2, 1), 'This is half the right volume.')], { min: 0.1 }),
    `${c} mg per 5 mL is ${num(c / 5, 2)} mg per mL. ${D} &divide; ${num(c / 5, 2)} = ${right.t} mL. (Or ${D}/${c} &times; 5 mL.)`);
  }),
};

export const QR_TEMPLATES_2 = [genIneq, genExpo, genFunc, genCount, genWmean, genDice, genLine, genFreq, genGroup, genRatio, genMix, genDose];
