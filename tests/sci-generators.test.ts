// Module 2: every chemistry calculation template, checked against an independent
// recomputation of the right answer from the numbers printed in the question.
import { resolveSciItem } from '../core/sci/registry';
import { CHEM_TEMPLATES as TEMPLATES, sig } from '../core/sci/chem-gen';
import { molarMass } from '../core/sci/elements';

const txt = (s: string) => s.replace(/<sup>&minus;(\d+)<\/sup>/g, 'e-$1').replace(/<[^>]+>/g, '').replace(/&times; 10/g, 'x10').replace(/&deg;/g, '°').replace(/&minus;/g, '-');
const K = (c: number) => c + 273;

/** The right answer worked out again from the question text only. */
function expected(key: string, level: number, stem: string): string {
  const s = txt(stem);
  const num = (re: RegExp) => { const m = re.exec(s); if (!m) throw new Error(`no match ${re} in ${s}`); return m.slice(1).map(Number); };
  switch (key) {
    case 'gen-moles': {
      const m = /in ([\d.]+) g of ([A-Za-z0-9()]+)\?/.exec(s)!;
      return sig(+m[1] / (Math.round(molarMass(m[2]) * 100) / 100), 2) + ' mol';
    }
    case 'gen-gas': {
      if (level === 1) { const [V, P1, P2] = num(/occupies ([\d.]+) L at ([\d.]+) atm.*changes to ([\d.]+) atm/); return sig(P1 * V / P2) + ' L'; }
      if (level === 2) { const [V, T1, T2] = num(/volume of ([\d.]+) L at (\d+) °C.*brought to (\d+) °C/); return sig(V * K(T2) / K(T1)) + ' L'; }
      const [V, P1, T1, P2, T2] = num(/occupies ([\d.]+) L at ([\d.]+) atm and (\d+) °C.*at ([\d.]+) atm and (\d+) °C/);
      return sig(V * P1 / P2 * K(T2) / K(T1)) + ' L';
    }
    case 'gen-dilution': {
      if (level === 1) { const [V1, M1, V2] = num(/([\d.]+) mL of ([\d.]+) M .*final volume of ([\d.]+) mL/); return sig(M1 * V1 / V2) + ' M'; }
      if (level === 2) { const [M1, V2, M2] = num(/of ([\d.]+) M .*make (\d+) mL of ([\d.]+) M/); return sig(M2 * V2 / M1) + ' mL'; }
      const [V1, M1, M2] = num(/added to ([\d.]+) mL of ([\d.]+) M .*to ([\d.]+) M/);
      return sig(V1 * M1 / M2 - V1) + ' mL';
    }
    case 'gen-ph': {
      const [a, n] = num(/([\d.]+) x10e-(\d+) M/);
      const conc = a * 10 ** -n;
      const ph = /base/.test(s) ? 14 + Math.log10(conc) : -Math.log10(conc);
      return (ph < 0 ? '&minus;' : '') + Math.abs(ph).toFixed(2);
    }
    case 'gen-halflife': {
      if (level === 3) {
        const [m0, left, t] = num(/A (\d+) g sample .*decays to ([\d.]+) g in ([\d.]+) /);
        const unit = /in [\d.]+ (\w+)\./.exec(s)![1];
        return `${sig(t / Math.round(Math.log2(m0 / left)), 2)} ${unit}`;
      }
      const [T, m0, t] = num(/is ([\d.]+) \w+\. How much of a (\d+) g sample remains after ([\d.]+) /);
      return sig(m0 * 0.5 ** Math.round(t / T), 3) + ' g';
    }
  }
  throw new Error(`no checker for ${key}`);
}

describe.each(TEMPLATES.map((t) => [t.key, t] as const))('%s', (key, t) => {
  it.each([1, 2, 3])('level %i: 300 seeds give a right, unique, sorted answer set', (level) => {
    for (let s = 1; s <= 300; s++) {
      const id = `chem.v1.${key}.L${level}.s${s}.q${(s % 15) + 1}`;
      const it = resolveSciItem(id);
      expect(it.subtest).toBe(t.topic);
      expect(it.options).toHaveLength(4);
      expect(new Set(it.options).size).toBe(4);
      expect(it.options[it.answer]).toBe(expected(key, level, it.stem));
      it.options.forEach((o) => expect(o).not.toMatch(/NaN|undefined|Infinity/));
      expect(it.stem).not.toMatch(/NaN|undefined/);
      expect(resolveSciItem(id)).toEqual(it); // same id, same question
    }
  });
  it('spreads right answers over A-D', () => {
    const counts = [0, 0, 0, 0];
    for (let s = 1; s <= 300; s++) for (const L of [1, 2, 3]) counts[resolveSciItem(`chem.v1.${key}.L${L}.s${s}.q1`).answer]++;
    counts.forEach((c) => expect(c).toBeGreaterThan(900 * 0.08));
  });
});

it('molar masses match hand-worked values', () => {
  expect(molarMass('H2O')).toBeCloseTo(18.016, 3);
  expect(molarMass('C6H12O6')).toBeCloseTo(180.16, 2);
  expect(molarMass('Ca(OH)2')).toBeCloseTo(74.096, 3);
  expect(molarMass('(NH4)2SO4')).toBeCloseTo(132.154, 2);
  expect(molarMass('Al2(SO4)3')).toBeCloseTo(342.17, 1);
});
