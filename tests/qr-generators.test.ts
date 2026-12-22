// Module 5: every Quantitative Reasoning question template, checked against an independent
// working of the right answer from what the student sees: the question text, and the
// numbers in its table, or the bar heights measured off the drawn graph.
import { parseFraction, resolveSciItem } from '../core/sci/registry';
import { QR_TEMPLATES } from '../core/sci/templates';

const txt = (s: string) => s.replace(/<br>/g, ' | ').replace(/<sup>(.*?)<\/sup>/g, '^($1)').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&ge;/g, '>=').replace(/&le;/g, '<=').replace(/&divide;/g, '/').replace(/&minus;/g, '-').replace(/&times;/g, '*').replace(/&[a-z]+;/g, ' ');
const nums = (s: string) => (s.match(/-?\d[\d,]*(\.\d+)?/g) ?? []).map((x) => +x.replace(/,/g, ''));

/** '3x - 7', '-x + 4', '2(x - 3)', '5' -> [coefficient of x, constant]. */
function side(s: string): [number, number] {
  const p = /^(\d+)\(x([+-]\d+)\)$/.exec(s.replace(/\s/g, ''));
  if (p) return [+p[1], +p[1] * +p[2]];
  let a = 0, b = 0;
  for (const t of s.replace(/\s/g, '').match(/[+-]?[^+-]+/g) ?? []) {
    if (t.endsWith('x')) { const c = t.slice(0, -1); a += c === '' || c === '+' ? 1 : c === '-' ? -1 : +c; } else b += +t;
  }
  return [a, b];
}
/** '2x + 3y = 7' -> [2, 3, 7]. */
function eq2(s: string): [number, number, number] {
  const [l, r] = s.split('=');
  let p = 0, q = 0;
  for (const t of l.replace(/\s/g, '').match(/[+-]?[^+-]+/g)!) {
    const c = t.slice(0, -1), k = c === '' || c === '+' ? 1 : c === '-' ? -1 : +c;
    if (t.endsWith('x')) p += k; else q += k;
  }
  return [p, q, +r];
}

/** Values in an SVG bar graph, measured from bar heights against the axis labels. */
function barValues(svg: string): { cats: string[]; vals: number[] } {
  const ticks = [...svg.matchAll(/<text x="[\d.]+" y="([\d.]+)" text-anchor="end">([\d,]+)<\/text>/g)].map((m) => ({ y: +m[1] - 4, v: +m[2].replace(/,/g, '') }));
  const z = ticks.find((t) => t.v === 0)!, top = ticks[ticks.length - 1];
  const per = (z.y - top.y) / top.v;
  const vals = [...svg.matchAll(/<rect x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)" fill/g)].filter((m) => m[1] !== '12').map((m) => Math.round(+m[2] / per));
  const cats = [...svg.matchAll(/<text x="[\d.]+" y="234" text-anchor="middle">([^<]+)<\/text>/g)].map((m) => m[1]);
  return { cats, vals };
}
/** Each polyline of a line graph, read back as values from its points and the axis labels. */
function lineValues(svg: string): { cats: string[]; series: number[][]; names: string[] } {
  const ticks = [...svg.matchAll(/<text x="[\d.]+" y="([\d.]+)" text-anchor="end">([\d,]+)<\/text>/g)].map((m) => ({ y: +m[1] - 4, v: +m[2].replace(/,/g, '') }));
  const z = ticks.find((t) => t.v === 0)!, top = ticks[ticks.length - 1];
  const per = (z.y - top.y) / top.v;
  const series = [...svg.matchAll(/<polyline points="([^"]+)"/g)].map((m) => m[1].split(' ').map((p) => Math.round((z.y - +p.split(',')[1]) / per)));
  const cats = [...svg.matchAll(/<text x="[\d.]+" y="234" text-anchor="middle">([^<]+)<\/text>/g)].map((m) => m[1]);
  const names = [...svg.matchAll(/<text x="[\d.]+" y="32">([^<]+)<\/text>/g)].map((m) => m[1]);
  return { cats, series, names };
}
const FULL: Record<string, string> = { Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June', Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday' };
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
const choose = (n: number, k: number) => fact(n) / fact(k) / fact(n - k);
const diceCount = (ok: (s: number) => boolean) => { let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (ok(a + b)) c++; return c; };
function tableValues(html: string): { rows: string[]; cols: string[]; cells: number[][] } {
  const trs = [...html.matchAll(/<tr[^>]*>(.*?)<\/tr>/g)].map((m) => [...m[1].matchAll(/<t[hd][^>]*>([^<]*)<\/t[hd]>/g)].map((c) => c[1]));
  const cols = trs[0].slice(1, -1);
  const body = trs.slice(1, -1);
  return { rows: body.map((r) => r[0]), cols, cells: body.map((r) => r.slice(1, -1).map((x) => +x.replace(/,/g, ''))) };
}
const find = (labels: string[], s: string, map: (l: string) => string = (l) => l) =>
  labels.findIndex((l) => new RegExp(`\\b${map(l).toLowerCase()}\\b`).test(s.toLowerCase()));

/** The right answer worked out again (before rounding), from what the student sees. */
function expected(key: string, level: number, stem: string, figure: string): number | string {
  const s = txt(stem);
  const m = (re: RegExp) => { const x = re.exec(s); if (!x) throw new Error(`no match ${re} in ${s}`); return x; };
  switch (key) {
    case 'gen-lineq': {
      const [, l, r] = m(/If (.+) = (.+), what is/);
      const [a, b] = side(l), [c, d] = side(r);
      return (d - b) / (a - c);
    }
    case 'gen-system': {
      if (level === 1) { const [, a, b] = m(/x \+ y = (-?\d+) and x - y = (-?\d+)/); return (+a + +b) / 2; }
      const [e1, e2] = s.split(' | ').slice(1).map(eq2);
      const det = e1[0] * e2[1] - e2[0] * e1[1];
      const x = (e1[2] * e2[1] - e2[2] * e1[1]) / det, y = (e1[0] * e2[2] - e2[0] * e1[2]) / det;
      return level === 2 ? y : x + y;
    }
    case 'gen-mean': {
      if (level === 3) {
        const [, l, T] = m(/were ([\d, ]+)\. What score .* exactly (\d+) on all 5/);
        return 5 * +T - nums(l).reduce((a, b) => a + b, 0);
      }
      const v = nums(m(/were ([\d, ]+)\. What/)[1]);
      if (level === 1) return v.reduce((a, b) => a + b, 0) / v.length;
      const o = [...v].sort((a, b) => a - b);
      return (o[o.length / 2 - 1] + o[o.length / 2]) / 2;
    }
    case 'gen-prob': {
      if (level === 3) { const [, n, k] = m(/has (\d+) equal sections, and (\d+) of them/); return 1 - ((+n - +k) / +n) ** 2; }
      const [, list, kind] = m(/holds (.+?) \w+\. .*(?:that it is|that both are) (\w+)\?/);
      const counts = [...list.matchAll(/(\d+) (\w+)/g)];
      const T = counts.reduce((a, c) => a + +c[1], 0), a = +counts.find((c) => c[2] === kind)![1];
      return level === 1 ? a / T : (a * (a - 1)) / (T * (T - 1));
    }
    case 'gen-table': {
      const t = tableValues(figure);
      const i = find(t.rows, s), j = find(t.cols, s, (c) => (c === 'Other' ? 'other reason' : c));
      if (level !== 2) expect(i, 'row named in question').toBeGreaterThanOrEqual(0);
      expect(j, 'column named in question').toBeGreaterThanOrEqual(0);
      const rowT = (t.cells[i] ?? []).reduce((a, b) => a + b, 0), colT = t.cells.reduce((a, r) => a + r[j], 0), G = t.cells.flat().reduce((a, b) => a + b, 0);
      return level === 1 ? 100 * t.cells[i][j] / rowT : level === 2 ? 100 * colT / G : 100 * t.cells[i][j] / colT;
    }
    case 'gen-bar': {
      const { cats, vals } = barValues(figure);
      const idx = (name: string) => cats.findIndex((c) => name.startsWith(c));
      if (level === 1) { const [, a, b] = m(/there (?:in|on) (.+?) than (?:in|on) (.+?)\?/); return vals[idx(a)] - vals[idx(b)]; }
      if (level === 2) { const [, a, b] = m(/from (.+?) to (.+?)\? /); return 100 * Math.abs(vals[idx(b)] - vals[idx(a)]) / vals[idx(a)]; }
      return vals.reduce((a, b) => a + b, 0) / vals.length;
    }
    case 'gen-percent': {
      if (level === 3) { const [, d, W] = m(/After a (\d+)% raise, .* earns \$([\d.]+)/); return +W / (1 + +d / 100); }
      const [, P, d] = m(/costs \$([\d.]+) is on sale for (\d+)% off/);
      const sale = +P * (1 - +d / 100);
      if (level === 1) return sale;
      return Math.round(sale * (1 + +m(/An? (\d+)% sales tax/)[1] / 100) * 100) / 100;
    }
    case 'gen-rate': {
      if (level === 1) { const [, p, a, b] = m(/prints (\d+) pages in (\d+) minutes\. .* in (\d+) minutes/); return +p * +b / +a; }
      if (level === 2) { const [, a, b] = m(/in (\d+) hours\. .* in (\d+) hours/); return 60 * +a * +b / (+a + +b); }
      const [, a, b] = m(/at (\d+) miles per hour .* at (\d+) miles per hour/); return 2 * +a * +b / (+a + +b);
    }
    case 'gen-ineq': {
      if (level === 1) { const [, l, c] = m(/satisfies (.+) < (-?\d+)\?/); const [a, b] = side(l); return Math.ceil((+c - b) / a) - 1; }
      if (level === 2) { const [, l, c] = m(/satisfies (.+) >= (-?\d+)\?/); const [a, b] = side(l); expect(a).toBeLessThan(0); return Math.floor((+c - b) / a); }
      const [, p, l, q] = m(/satisfy (-?\d+) < (.+) <= (-?\d+)\?/); const [a, b] = side(l);
      let n = 0; for (let x = -200; x <= 200; x++) if (a * x + b > +p && a * x + b <= +q) n++;
      return n;
    }
    case 'gen-expo': {
      if (level === 1) { const [, b, e1, e2, e3] = m(/value of (\d+)\^\((\d+)\) \* \d+\^\((\d+)\) \/ \d+\^\((\d+)\)\?/); return (+b) ** (+e1 + +e2 - +e3); }
      if (level === 2) { const [, b, n] = m(/value of (\d+)\^\(-(\d+)\) \+ \d+\^\(0\)\?/); return (+b) ** -+n + 1; }
      const [, k, a, b, c] = m(/If x = (-?\d+), what is the value of \(x\^\((\d+)\)\)\^\((\d+)\) \/ x\^\((\d+)\)\?/); return (+k) ** (+a * +b - +c);
    }
    case 'gen-func': {
      if (level === 1) {
        const [, e, k] = m(/f\(x\) = (.+), what is f\((-?\d+)\)\?/);
        let A = 0, rest = e.replace(/\s/g, '');
        rest = rest.replace(/^(-?\d*)x\^\(2\)/, (_q, c) => { A = c === '' ? 1 : c === '-' ? -1 : +c; return ''; });
        const [B, Cc] = side(rest || '0');
        return A * +k * +k + B * +k + Cc;
      }
      if (level === 2) {
        const [, f, g, k] = m(/f\(x\) = (.+) and g\(x\) = (.+), what is f\(g\((-?\d+)\)\)\?/);
        const [a, b] = side(f), [c, d] = side(g);
        return a * (c * +k + d) + b;
      }
      const [, x1, y1, x2, y2] = m(/\((-?\d+), (-?\d+)\) and \((-?\d+), (-?\d+)\)/); return (+y2 - +y1) / (+x2 - +x1);
    }
    case 'gen-count': {
      if (level === 1) { const [a, b, c] = nums(s); return a * b * c; }
      if (level === 2) { const n = +m(/from (\d+) /)[1]; return n * (n - 1) * (n - 2); }
      const [, k, n] = m(/choose (?:a team of )?(\d+)\D.*?from (\d+)/); return choose(+n, +k);
    }
    case 'gen-wmean': {
      if (level === 1) { const [, n1, m1, n2, m2] = m(/(\d+) students in one section averaged (\d+), and (\d+) students in another section averaged (\d+)/); return (+n1 * +m1 + +n2 * +m2) / (+n1 + +n2); }
      if (level === 2) { const [, w1, w2, w3, s1, s2, s3] = m(/is (\d+)% tests, (\d+)% homework and (\d+)% final .* average of (\d+), a homework average of (\d+) and a final exam score of (\d+)/); return (+w1 * +s1 + +w2 * +s2 + +w3 * +s3) / 100; }
      const [, n, mm, x] = m(/mean of (\d+) numbers is (\d+)\. When one of the numbers, (\d+), is removed/); return (+n * +mm - +x) / (+n - 1);
    }
    case 'gen-dice': {
      if (level === 1) { const t = +m(/sum is (\d+)\?/)[1]; return diceCount((x) => x === t) / 36; }
      if (level === 2) { const t = +m(/sum is greater than (\d+)\?/)[1]; return diceCount((x) => x > t) / 36; }
      const [, n, k] = m(/tossed (\d+) times\. .* exactly (\d+) head/); return choose(+n, +k) / 2 ** +n;
    }
    case 'gen-line': {
      const g = lineValues(figure);
      if (level === 1) {
        const v = g.series[0]; let best = 1;
        for (let i = 2; i < v.length; i++) if (v[i] - v[i - 1] > v[best] - v[best - 1]) best = i;
        return `${FULL[g.cats[best - 1]]} to ${FULL[g.cats[best]]}`;
      }
      if (level === 2) { const [a, b] = g.series; expect(s).toContain(`did ${g.names[0]} have more`); return a.filter((x, i) => x > b[i]).length; }
      const name = m(/did (.+?) (?:increase|decrease),/)[1], v = g.series[g.names.indexOf(name)];
      return Math.abs(v[5] - v[0]) / 5;
    }
    case 'gen-freq': {
      const rows = [...figure.matchAll(/<tr[^>]*>(.*?)<\/tr>/g)].slice(1, -1).map((r) => [...r[1].matchAll(/<t[hd][^>]*>([^<]*)<\/t[hd]>/g)].map((c) => +c[1]));
      const all = rows.flatMap(([v, f]) => Array(f).fill(v)).sort((a, b) => a - b);
      if (level === 1) { const k = +m(/at least (\d+) /)[1]; return all.filter((v) => v >= k).length; }
      if (level === 2) return all.reduce((a, b) => a + b, 0) / all.length;
      const n = all.length; return n % 2 ? all[(n - 1) / 2] : (all[n / 2 - 1] + all[n / 2]) / 2;
    }
    case 'gen-group': {
      const { cats, vals } = barValues(figure);
      const a = cats.map((_c, i) => vals[2 * i]), b = cats.map((_c, i) => vals[2 * i + 1]);
      if (level === 1) { const t = a.map((x, i) => x + b[i]); return FULL[cats[t.indexOf(Math.max(...t))]]; }
      if (level === 2) { const day = m(/on (\w+day) were/)[1]; const i = cats.findIndex((c) => FULL[c] === day); return 100 * a[i] / (a[i] + b[i]); }
      return a.reduce((x, y) => x + y, 0) / b.reduce((x, y) => x + y, 0);
    }
    case 'gen-ratio': {
      if (level === 1) { const N = nums(s)[0]; const [, a, b] = m(/ratio (\d+) : (\d+)/); return N * Math.max(+a, +b) / (+a + +b); }
      if (level === 2) { const [, p, q, n] = m(/recipe for (\d+) servings uses ([\d.]+) cups .* for (\d+) servings/); return +q * +n / +p; }
      const [, a, b, k] = m(/is (\d+) : (\d+)\. There are (\d+) more/); return +k / (+b - +a) * (+a + +b);
    }
    case 'gen-mix': {
      if (level === 1) { const [, V, p] = m(/in (\d+) mL of a (\d+)% /); return +V * +p / 100; }
      if (level === 2) { const [, v1, p1, v2, p2] = m(/(\d+) mL of a (\d+)% salt solution is mixed with (\d+) mL of a (\d+)%/); return (+v1 * +p1 + +v2 * +p2) / (+v1 + +v2); }
      const [, V, p1, p2] = m(/added to (\d+) mL of a ([\d.]+)% .* to (\d+)%/); return +V * (+p1 / +p2 - 1);
    }
    case 'gen-dose': {
      if (level === 1) { const [, mg, lb] = m(/dosed at (\d+) mg per kilogram.*weighs ([\d.]+) pounds/); return +mg * +lb / 2.2; }
      if (level === 2) { const d = +m(/drips (\d+) mL/)[1]; return d * 60 * 24 / 1000; }
      const [, c, D] = m(/contains (\d+) mg in each 5 mL\. A patient needs a (\d+) mg dose/); return +D * 5 / +c;
    }
  }
  throw new Error(`no checker for ${key}`);
}
const places = (t: string) => (/\.(\d+)/.exec(txt(t))?.[1].length ?? 0);

describe.each(QR_TEMPLATES.map((t) => [t.key, t] as const))('%s', (key, t) => {
  it.each([1, 2, 3])('level %i: 300 seeds give a right, distinct, ascending answer set', (level) => {
    for (let s = 1; s <= 300; s++) {
      const id = `qr.v1.${key}.L${level}.s${s}.q${(s % 15) + 1}`;
      const it = resolveSciItem(id);
      expect(it.subtest).toBe(t.topic);
      expect(it.options).toHaveLength(4);
      expect(new Set(it.options).size, id).toBe(4);
      const want = expected(key, level, it.stem, it.figure);
      const got = it.options[it.answer];
      if (typeof want === 'string') { expect(got, id).toBe(want); continue; } // month or day answers, in calendar order
      const v = it.options.map(parseFraction);
      expect(new Set(v).size, id).toBe(4);
      expect(v, id).toEqual([...v].sort((a, b) => a - b));
      if (got.includes('/')) expect(parseFraction(got), id).toBeCloseTo(want, 9);
      else expect(Math.abs(parseFraction(got) - want), `${id}: ${got} vs ${want}`).toBeLessThanOrEqual(0.5 * 10 ** -places(got) + 1e-9);
      [...it.options, it.stem, it.explanation].forEach((o) => expect(o).not.toMatch(/NaN|undefined|Infinity|—/));
      expect(resolveSciItem(id)).toEqual(it); // same id, same question
    }
  });
  it('spreads right answers over A-D', () => {
    const counts = [0, 0, 0, 0];
    for (let s = 1; s <= 300; s++) for (const L of [1, 2, 3]) counts[resolveSciItem(`qr.v1.${key}.L${L}.s${s}.q1`).answer]++;
    counts.forEach((c) => expect(c).toBeGreaterThan(900 * 0.08));
  });
});
