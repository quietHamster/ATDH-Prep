// Chemistry calculation questions with fresh numbers each time. The code works out the
// right answer; each wrong answer is a common mistake (named in the explanation).
// Every template is checked by tests/sci-generators.test.ts against an independent
// recomputation over many seeds.
import { rng, type Rng } from '../rng';
import { formulaHtml, molarMass } from './elements';
import type { GenQ, Level, Template } from './types';

const OS = 'OpenStax Chemistry 2e, ch.';

/** v to n significant figures, written without exponents (for 1e-4 <= |v| < 1e6). */
export function sig(v: number, n = 3): string {
  if (v === 0) return '0';
  const p = Number(v.toPrecision(n));
  const digits = n - 1 - Math.floor(Math.log10(Math.abs(p)));
  return digits > 0 ? p.toFixed(digits) : String(Math.round(p));
}
/** Scientific notation as HTML: 3.01 &times; 10<sup>23</sup> */
export function sci(v: number, n = 3): string {
  const e = Math.floor(Math.log10(Math.abs(v)));
  let m = Number((v / 10 ** e).toPrecision(n));
  let ee = e;
  if (Math.abs(m) >= 10) { m /= 10; ee++; }
  return `${m.toFixed(n - 1)} &times; 10<sup>${ee}</sup>`;
}
const fix = (v: number, d: number) => (v < 0 ? '&minus;' : '') + Math.abs(v).toFixed(d);

type Cand = { t: string; v: number; why: string };
/**
 * Pick three wrong answers: different from the right one and from each other, and chosen so
 * the right answer lands at a random place in the ascending list (A-D equally often).
 * Named mistakes come first; `fmt` adds plain "factor of 2 / 10" slips as spares.
 */
function pickWrong(r: Rng, right: string, rightV: number, named: Cand[], fmt?: (v: number) => string, opts: { allowNonPositive?: boolean; max?: number } = {}): Cand[] {
  const cands = [...named];
  if (fmt) {
    cands.push(
      { t: fmt(rightV * 2), v: rightV * 2, why: 'This is double the right value.' },
      { t: fmt(rightV / 2), v: rightV / 2, why: 'This is half the right value.' },
      { t: fmt(rightV * 10), v: rightV * 10, why: 'This is off by a factor of ten (a decimal-place slip).' },
      { t: fmt(rightV / 10), v: rightV / 10, why: 'This is off by a factor of ten (a decimal-place slip).' },
    );
  }
  const seen = new Set([right]);
  const ok = cands.filter((c) => {
    if (!isFinite(c.v) || seen.has(c.t) || (!opts.allowNonPositive && c.v <= 0) || (opts.max !== undefined && c.v > opts.max)) return false;
    seen.add(c.t); return true;
  });
  const below = ok.filter((c) => c.v < rightV), above = ok.filter((c) => c.v > rightV);
  if (below.length + above.length < 3) throw new Error('not enough distinct wrong answers');
  // Possible places for the right answer given what is available, then pick one at random.
  const places = [0, 1, 2, 3].filter((p) => below.length >= p && above.length >= 3 - p);
  const p = r.pick(places);
  return [...below.slice(0, p), ...above.slice(0, 3 - p)];
}

// ---------------------------------------------------------------- moles from mass
const MOLE_COMPOUNDS: Record<Level, string[]> = {
  1: ['H2O', 'NaCl', 'NaOH', 'CO2'],
  2: ['CaCO3', 'KCl', 'MgCl2', 'H2SO4', 'NH3', 'HNO3'],
  3: ['C6H12O6', 'Ca(OH)2', 'Al2(SO4)3', '(NH4)2SO4', 'Mg(NO3)2'],
};
const fhtml = (f: string) => formulaHtml(f);
/** Molar mass if the student ignores subscripts (adds each element once). */
function noSubscripts(f: string): number {
  const syms = new Set(f.match(/[A-Z][a-z]?/g)!);
  return [...syms].reduce((t, s) => t + molarMass(s), 0);
}
function molarMassSteps(f: string): string {
  const counts = new Map<string, number>();
  const walk = (s: string, mult: number) => {
    const re = /\(([^()]+)\)(\d*)|([A-Z][a-z]?)(\d*)/g; let m: RegExpExecArray | null;
    while ((m = re.exec(s))) {
      if (m[1]) walk(m[1], mult * (m[2] ? +m[2] : 1));
      else counts.set(m[3], (counts.get(m[3]) ?? 0) + mult * (m[4] ? +m[4] : 1));
    }
  };
  walk(f, 1);
  // Atomic masses written as the pop-up periodic table shows them.
  const am = (sym: string) => (sym === 'H' ? '1.008' : molarMass(sym).toFixed(2));
  return [...counts].map(([s, c]) => `${c > 1 ? c + '(' : ''}${am(s)}${c > 1 ? ')' : ''}`).join(' + ');
}

export const genMoles: Template = {
  key: 'gen-moles', topic: 'chem-stoich', name: 'Moles from grams', ref: `${OS} 3 Composition of Substances and Solutions (3.1 Formula Mass and the Mole Concept)`,
  make(seed: string, level: Level): GenQ {
    const r = rng(`gen-moles|${seed}`);
    const f = r.pick(MOLE_COMPOUNDS[level]);
    const M = Math.round(molarMass(f) * 100) / 100;
    const n0 = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.75, 1.5, 2, 2.5, 3]);
    const massS = sig(n0 * M, 3), mass = +massS;
    const n = mass / M;
    const right = sig(n, 2) + ' mol';
    const wrong = pickWrong(r, right, n, [
      { t: sig(M / mass, 2) + ' mol', v: M / mass, why: 'This divides the molar mass by the mass; the ratio is upside down.' },
      { t: sig(mass / noSubscripts(f), 2) + ' mol', v: mass / noSubscripts(f), why: 'This uses a molar mass that adds each element only once and ignores the subscripts.' },
      { t: sci(n * 6.022e23, 2) + ' mol', v: n * 6.022e23, why: 'This multiplies by Avogadro’s number, which gives the number of particles, not moles.' },
    ], (x) => sig(x, 2) + ' mol');
    return {
      stem: `How many moles are in ${massS} g of ${fhtml(f)}? (Use the periodic table.)`,
      right, rightValue: n, wrong,
      why: `Molar mass of ${fhtml(f)} = ${molarMassSteps(f)} = ${M.toFixed(2)} g/mol. Moles = mass &divide; molar mass = ${massS} g &divide; ${M.toFixed(2)} g/mol = ${sig(n, 2)} mol.`,
    };
  },
};

// ---------------------------------------------------------------- gas laws
const K = (c: number) => c + 273;
export const genGas: Template = {
  key: 'gen-gas', topic: 'chem-gas', name: "Gas laws (Boyle's, Charles's, combined)", ref: `${OS} 9 Gases (9.2 Relating Pressure, Volume, Amount, and Temperature)`,
  make(seed: string, level: Level): GenQ {
    const r = rng(`gen-gas|${seed}`);
    if (level === 1) {
      const [P1, P2] = r.shuffle([1.0, 1.5, 2.0, 2.5, 3.0, 4.0, 5.0]).slice(0, 2);
      const V1 = r.pick([2.0, 3.0, 4.0, 5.0, 6.0, 8.0, 10.0]);
      const v = (P1 * V1) / P2;
      return {
        stem: `A gas occupies ${V1.toFixed(1)} L at ${P1.toFixed(1)} atm. The temperature and amount of gas stay the same while the pressure changes to ${P2.toFixed(1)} atm. What is the new volume?`,
        right: sig(v) + ' L', rightValue: v,
        wrong: pickWrong(r, sig(v) + ' L', v, [
          { t: sig((P2 * V1) / P1) + ' L', v: (P2 * V1) / P1, why: 'This flips the pressure ratio, as if volume rose with pressure. At constant temperature, volume and pressure change in opposite directions.' },
          { t: sig(P1 * V1) + ' L', v: P1 * V1, why: 'This is P<sub>1</sub>V<sub>1</sub> without dividing by the new pressure.' },
          { t: sig(V1 + (P1 - P2)) + ' L', v: V1 + (P1 - P2), why: 'This subtracts the pressure change from the volume; the law is a ratio, not a difference.' },
          { t: sig(v * 2) + ' L', v: v * 2, why: 'This is double the right volume.' },
        ], (x) => sig(x) + ' L'),
        why: `Boyle's law: P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>, so V<sub>2</sub> = (${P1.toFixed(1)} atm)(${V1.toFixed(1)} L) &divide; ${P2.toFixed(1)} atm = ${sig(v)} L.`,
      };
    }
    const [T1, T2] = r.shuffle([27, 77, 127, 177, 227, 327]).slice(0, 2);
    const V1 = r.pick([2.0, 3.0, 4.0, 5.0, 6.0, 9.0, 12.0]);
    if (level === 2) {
      const v = (V1 * K(T2)) / K(T1);
      return {
        stem: `A gas sample has a volume of ${V1.toFixed(1)} L at ${T1} &deg;C. At constant pressure, it is brought to ${T2} &deg;C. What is its new volume?`,
        right: sig(v) + ' L', rightValue: v,
        wrong: pickWrong(r, sig(v) + ' L', v, [
          { t: sig((V1 * T2) / T1) + ' L', v: (V1 * T2) / T1, why: 'This uses Celsius temperatures. Gas laws need Kelvin (add 273).' },
          { t: sig((V1 * K(T1)) / K(T2)) + ' L', v: (V1 * K(T1)) / K(T2), why: 'This flips the temperature ratio. At constant pressure, volume rises with temperature.' },
          { t: sig((V1 * T1) / T2) + ' L', v: (V1 * T1) / T2, why: 'This uses Celsius and also flips the ratio.' },
          { t: sig(v * 2) + ' L', v: v * 2, why: 'This is double the right volume.' },
        ], (x) => sig(x) + ' L'),
        why: `Charles's law: V<sub>1</sub>/T<sub>1</sub> = V<sub>2</sub>/T<sub>2</sub> with T in kelvins. T<sub>1</sub> = ${K(T1)} K, T<sub>2</sub> = ${K(T2)} K, so V<sub>2</sub> = ${V1.toFixed(1)} L &times; ${K(T2)}/${K(T1)} = ${sig(v)} L.`,
      };
    }
    const [P1, P2] = r.shuffle([0.50, 1.0, 1.5, 2.0, 3.0]).slice(0, 2);
    const v = V1 * (P1 / P2) * (K(T2) / K(T1));
    return {
      stem: `A gas occupies ${V1.toFixed(1)} L at ${P1.toFixed(2)} atm and ${T1} &deg;C. What volume does it occupy at ${P2.toFixed(2)} atm and ${T2} &deg;C?`,
      right: sig(v) + ' L', rightValue: v,
      wrong: pickWrong(r, sig(v) + ' L', v, [
        { t: sig(V1 * (P1 / P2) * (T2 / T1)) + ' L', v: V1 * (P1 / P2) * (T2 / T1), why: 'This uses Celsius temperatures. Gas laws need Kelvin (add 273).' },
        { t: sig(V1 * (P2 / P1) * (K(T2) / K(T1))) + ' L', v: V1 * (P2 / P1) * (K(T2) / K(T1)), why: 'This flips the pressure ratio. Higher pressure means smaller volume.' },
        { t: sig(V1 * (P1 / P2) * (K(T1) / K(T2))) + ' L', v: V1 * (P1 / P2) * (K(T1) / K(T2)), why: 'This flips the temperature ratio. Higher temperature means larger volume.' },
        { t: sig(V1 * (P2 / P1) * (K(T1) / K(T2))) + ' L', v: V1 * (P2 / P1) * (K(T1) / K(T2)), why: 'This flips both ratios.' },
      ], (x) => sig(x) + ' L'),
      why: `Combined gas law: P<sub>1</sub>V<sub>1</sub>/T<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>/T<sub>2</sub>, so V<sub>2</sub> = V<sub>1</sub> &times; (P<sub>1</sub>/P<sub>2</sub>) &times; (T<sub>2</sub>/T<sub>1</sub>) = ${V1.toFixed(1)} L &times; (${P1.toFixed(2)}/${P2.toFixed(2)}) &times; (${K(T2)} K/${K(T1)} K) = ${sig(v)} L.`,
    };
  },
};

// ---------------------------------------------------------------- dilution
export const genDilution: Template = {
  key: 'gen-dilution', topic: 'chem-sol', name: 'Dilution (M1V1 = M2V2)', ref: `${OS} 3 Composition of Substances and Solutions (3.3 Molarity)`,
  make(seed: string, level: Level): GenQ {
    const r = rng(`gen-dilution|${seed}`);
    const solute = r.pick(['HCl', 'NaOH', 'NaCl', 'KNO3', 'H2SO4']);
    if (level === 1) {
      const M1 = r.pick([0.50, 1.0, 2.0, 3.0, 6.0]);
      const V1 = r.pick([10.0, 20.0, 25.0, 50.0]);
      const V2 = V1 * r.pick([2, 4, 5, 8, 10]);
      const m = (M1 * V1) / V2;
      return {
        stem: `${V1.toFixed(1)} mL of ${M1.toFixed(2)} M ${fhtml(solute)} is diluted with water to a final volume of ${V2.toFixed(1)} mL. What is the new concentration?`,
        right: sig(m) + ' M', rightValue: m,
        wrong: pickWrong(r, sig(m) + ' M', m, [
          { t: sig((M1 * V2) / V1) + ' M', v: (M1 * V2) / V1, why: 'This flips the volume ratio. Adding water lowers the concentration.' },
          { t: sig((M1 * V1) / (V1 + V2)) + ' M', v: (M1 * V1) / (V1 + V2), why: `This treats ${V2.toFixed(1)} mL as the water added, but it is the final volume.` },
          { t: sig(M1) + ' M', v: M1, why: 'Adding water spreads the same moles of solute through more volume, so the concentration must drop.' },
          { t: sig(m * 2) + ' M', v: m * 2, why: 'This is double the right concentration.' },
        ], (x) => sig(x) + ' M'),
        why: `Moles of solute stay the same: M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>. M<sub>2</sub> = (${M1.toFixed(2)} M)(${V1.toFixed(1)} mL) &divide; ${V2.toFixed(1)} mL = ${sig(m)} M.`,
      };
    }
    const M1 = r.pick([2.0, 3.0, 6.0, 12.0]);
    const M2 = M1 / r.pick([2, 4, 5, 8, 10]);
    const V2 = r.pick([100, 200, 250, 500]);
    const V1 = (M2 * V2) / M1;
    if (level === 2) {
      return {
        stem: `What volume of ${M1.toFixed(1)} M ${fhtml(solute)} stock solution is needed to make ${V2} mL of ${sig(M2)} M ${fhtml(solute)}?`,
        right: sig(V1) + ' mL', rightValue: V1,
        wrong: pickWrong(r, sig(V1) + ' mL', V1, [
          { t: sig((M1 * V2) / M2) + ' mL', v: (M1 * V2) / M2, why: 'This flips the concentration ratio; it is more than the final volume, which is impossible.' },
          { t: sig(V2 - V1) + ' mL', v: V2 - V1, why: 'This is the water to add, not the volume of stock solution.' },
          { t: sig(M2 * V2) + ' mL', v: M2 * V2, why: 'This is M<sub>2</sub>V<sub>2</sub> without dividing by the stock concentration.' },
          { t: sig(V1 * 2) + ' mL', v: V1 * 2, why: 'This is double the right volume.' },
          { t: sig(V2 / M1) + ' mL', v: V2 / M1, why: 'This divides the final volume by the stock concentration and leaves out the target concentration.' },
          { t: sig(V1 / 2) + ' mL', v: V1 / 2, why: 'This is half the right volume.' },
        ], (x) => sig(x) + ' mL'),
        why: `M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>, so V<sub>1</sub> = (${sig(M2)} M)(${V2} mL) &divide; ${M1.toFixed(1)} M = ${sig(V1)} mL. Measure that much stock and add water up to ${V2} mL.`,
      };
    }
    // level 3: water to add to a given stock volume
    const Vs = r.pick([10.0, 20.0, 25.0, 40.0, 50.0]);
    const Vf = (Vs * M1) / M2;
    const w = Vf - Vs;
    return {
      stem: `How much water must be added to ${Vs.toFixed(1)} mL of ${M1.toFixed(1)} M ${fhtml(solute)} to dilute it to ${sig(M2)} M? (Assume the volumes add.)`,
      right: sig(w) + ' mL', rightValue: w,
      wrong: pickWrong(r, sig(w) + ' mL', w, [
        { t: sig(Vf) + ' mL', v: Vf, why: 'This is the final volume of the solution; the stock already supplies part of it.' },
        { t: sig((Vs * M2) / M1) + ' mL', v: (Vs * M2) / M1, why: 'This flips the concentration ratio.' },
        { t: sig(Vf + Vs) + ' mL', v: Vf + Vs, why: 'This adds the stock volume instead of subtracting it.' },
        { t: sig(w * 2) + ' mL', v: w * 2, why: 'This is double the right amount.' },
      ], (x) => sig(x) + ' mL'),
      why: `Final volume V<sub>2</sub> = M<sub>1</sub>V<sub>1</sub>/M<sub>2</sub> = (${M1.toFixed(1)} M)(${Vs.toFixed(1)} mL) &divide; ${sig(M2)} M = ${sig(Vf)} mL. Water to add = ${sig(Vf)} &minus; ${Vs.toFixed(1)} = ${sig(w)} mL.`,
    };
  },
};

// ---------------------------------------------------------------- pH of strong acids and bases
export const genPh: Template = {
  key: 'gen-ph', topic: 'chem-ab', name: 'pH of strong acids and bases', ref: `${OS} 14 Acid-Base Equilibria (14.2 pH and pOH)`,
  make(seed: string, level: Level): GenQ {
    const r = rng(`gen-ph|${seed}`);
    const ph = (v: number) => fix(v, 2);
    if (level === 1) {
      const acid = r.pick(['HCl', 'HNO3', 'HBr']);
      const n = r.int(1, 5);
      return {
        stem: `What is the pH of a 1.0 &times; 10<sup>&minus;${n}</sup> M solution of ${fhtml(acid)}, a strong acid?`,
        right: ph(n), rightValue: n,
        wrong: pickWrong(r, ph(n), n, [
          { t: ph(14 - n), v: 14 - n, why: 'This is the pOH (14 &minus; pH), not the pH.' },
          { t: ph(-n), v: -n, why: 'pH = &minus;log[H<sup>+</sup>]; the minus sign was dropped.' },
          { t: ph(7), v: 7, why: 'pH 7 is neutral water. An acid solution has a pH below 7.' },
          { t: ph(n + 1), v: n + 1, why: 'This is one pH unit off: a factor of ten in concentration.' },
          { t: ph(n - 1), v: n - 1, why: 'This is one pH unit off: a factor of ten in concentration.' },
        ], undefined, { allowNonPositive: true }),
        why: `A strong acid ionizes completely, so [H<sup>+</sup>] = 1.0 &times; 10<sup>&minus;${n}</sup> M and pH = &minus;log(1.0 &times; 10<sup>&minus;${n}</sup>) = ${n}.00.`,
      };
    }
    if (level === 2) {
      const base = r.pick(['NaOH', 'KOH']);
      const n = r.int(1, 5);
      const v = 14 - n;
      return {
        stem: `What is the pH of a 1.0 &times; 10<sup>&minus;${n}</sup> M solution of ${fhtml(base)}, a strong base, at 25 &deg;C?`,
        right: ph(v), rightValue: v,
        wrong: pickWrong(r, ph(v), v, [
          { t: ph(n), v: n, why: 'This is the pOH. pH = 14 &minus; pOH.' },
          { t: ph(14 + n), v: 14 + n, why: 'This adds the pOH to 14 instead of subtracting it.' },
          { t: ph(7), v: 7, why: 'pH 7 is neutral water. A base solution has a pH above 7.' },
          { t: ph(v + 1), v: v + 1, why: 'This is one pH unit off: a factor of ten in concentration.' },
          { t: ph(v - 1), v: v - 1, why: 'This is one pH unit off: a factor of ten in concentration.' },
        ]),
        why: `NaOH and KOH dissociate completely, so [OH<sup>&minus;</sup>] = 1.0 &times; 10<sup>&minus;${n}</sup> M and pOH = ${n}. At 25 &deg;C, pH = 14 &minus; pOH = ${v}.00.`,
      };
    }
    const a = r.pick([2.0, 3.0, 5.0]);
    const n = r.int(2, 4);
    const v = n - Math.log10(a);
    return {
      stem: `What is the pH of a ${a.toFixed(1)} &times; 10<sup>&minus;${n}</sup> M HCl solution? (log ${a.toFixed(1)} = ${Math.log10(a).toFixed(2)})`,
      right: ph(v), rightValue: v,
      wrong: pickWrong(r, ph(v), v, [
        { t: ph(n + Math.log10(a)), v: n + Math.log10(a), why: 'This adds log ' + a.toFixed(1) + ' instead of subtracting it. A more concentrated acid has a lower pH.' },
        { t: ph(14 - v), v: 14 - v, why: 'This is the pOH, not the pH.' },
        { t: ph(n), v: n, why: 'This ignores the ' + a.toFixed(1) + ' in front of the power of ten.' },
        { t: ph(v + 1), v: v + 1, why: 'This is one pH unit off: a factor of ten in concentration.' },
        { t: ph(v - 1), v: v - 1, why: 'This is one pH unit off: a factor of ten in concentration.' },
      ]),
      why: `pH = &minus;log(${a.toFixed(1)} &times; 10<sup>&minus;${n}</sup>) = ${n} &minus; log ${a.toFixed(1)} = ${n} &minus; ${Math.log10(a).toFixed(2)} = ${v.toFixed(2)}.`,
    };
  },
};

// ---------------------------------------------------------------- half-life
const ISOTOPES: Array<{ name: string; t: number; unit: string }> = [
  { name: 'iodine-131', t: 8.0, unit: 'days' },
  { name: 'phosphorus-32', t: 14, unit: 'days' },
  { name: 'cobalt-60', t: 5.3, unit: 'years' },
  { name: 'strontium-90', t: 29, unit: 'years' },
  { name: 'technetium-99m', t: 6.0, unit: 'hours' },
  { name: 'radon-222', t: 3.8, unit: 'days' },
];
export const genHalfLife: Template = {
  key: 'gen-halflife', topic: 'chem-nuc', name: 'Half-life', ref: `${OS} 21 Nuclear Chemistry (21.3 Radioactive Decay)`,
  make(seed: string, level: Level): GenQ {
    const r = rng(`gen-halflife|${seed}`);
    const iso = r.pick(ISOTOPES);
    const m0 = r.pick([16, 40, 64, 80, 96, 120, 160, 200]);
    const T = iso.t;
    const tS = (x: number) => `${sig(x, 2)} ${iso.unit}`;
    const tL = (x: number) => `${sig(x, 3)} ${iso.unit}`; // elapsed times: enough digits to divide exactly
    if (level === 3) {
      const k = r.int(2, 4);
      const t = T * k;
      const left = m0 / 2 ** k;
      return {
        stem: `A ${m0} g sample of a radioactive isotope decays to ${sig(left, 3)} g in ${tL(t)}. What is its half-life?`,
        right: tS(T), rightValue: T,
        wrong: pickWrong(r, tS(T), T, [
          { t: tS(t / 2), v: t / 2, why: 'This halves the elapsed time; it ignores how many half-lives fit in that time.' },
          { t: tS(t / (k + 1)), v: t / (k + 1), why: `This counts ${k + 1} half-lives; ${m0} &rarr; ${sig(left, 3)} g is ${k} halvings.` },
          { t: tS(t / (k - 1)), v: t / (k - 1), why: `This counts ${k - 1} half-li${k - 1 === 1 ? 'fe' : 'ves'}; ${m0} &rarr; ${sig(left, 3)} g is ${k} halvings.` },
          { t: tS(t * k), v: t * k, why: 'This multiplies by the number of half-lives instead of dividing.' },
        ], tS),
        why: `${m0} g &rarr; ${[...Array(k)].map((_, i) => sig(m0 / 2 ** (i + 1), 3)).join(' &rarr; ')} g is ${k} half-lives. Half-life = ${tL(t)} &divide; ${k} = ${tS(T)}.`,
      };
    }
    const k = level === 1 ? r.int(1, 2) : r.int(3, 4);
    const left = m0 / 2 ** k;
    const g = (x: number) => `${sig(x, 3)} g`;
    return {
      stem: `The half-life of ${iso.name} is ${tS(T)}. How much of a ${m0} g sample remains after ${tL(T * k)}?`,
      right: g(left), rightValue: left,
      wrong: pickWrong(r, g(left), left, [
        { t: g(m0 - left), v: m0 - left, why: 'This is the amount that has decayed, not the amount left.' },
        { t: g(m0 / 2 ** (k + 1)), v: m0 / 2 ** (k + 1), why: `This halves ${k + 1} times; ${tL(T * k)} is ${k} half-li${k === 1 ? 'fe' : 'ves'}.` },
        { t: g(m0 / 2 ** (k - 1)), v: m0 / 2 ** (k - 1), why: k === 1 ? 'This is the starting amount; some of the sample decays in one half-life.' : `This halves ${k - 1} time${k - 1 === 1 ? '' : 's'}; ${tL(T * k)} is ${k} half-lives.` },
        { t: g(m0 / (2 * k)), v: m0 / (2 * k), why: 'This divides by 2 &times; (number of half-lives); decay halves the amount each time instead.' },
        { t: g(m0 / 2 ** (k + 2)), v: m0 / 2 ** (k + 2), why: `This halves ${k + 2} times.` },
      ], g, { max: m0 }),
      why: `${tL(T * k)} &divide; ${tS(T)} = ${k} half-li${k === 1 ? 'fe' : 'ves'}. Amount left = ${m0} g &times; (1/2)<sup>${k}</sup> = ${g(left)}.`,
    };
  },
};

/** Chemistry calculation templates (all templates, chemistry and quantitative, are in ./templates.ts). */
export const CHEM_TEMPLATES: Template[] = [genMoles, genGas, genDilution, genPh, genHalfLife];
