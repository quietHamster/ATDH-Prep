// Phase 4 quality gate: View Recognition, Apertures, Spatial Relations.
// Exactly one valid answer, no duplicate options, official rules, determinism, history ids.
import { initEngineNode } from '../geometry/node';
import { CURRENT, GENERATOR_VERSIONS, curveLevel, engineItemId, resolveItem, setIds } from '../core/pat/registry';
import { generateView, VIEW_RULES } from '../core/pat/view-recognition';
import { CURVED } from '../core/pat/part-model';
import { generateApertures, fitsInside, APER_RULES } from '../core/pat/apertures';
import { generateSpatial, consistent, symmetries, shoot, SOLIDS } from '../core/pat/spatial';
import { coordGap, featureCoords, lineDiff } from '../render/compare';
import { parseItemId } from '../core/items';
import { rng } from '../core/rng';

beforeAll(async () => { await initEngineNode(); }, 60_000);

const LEVELS = [1, 2, 3] as const;

describe('item ids and versions', () => {
  it('id helpers agree with the generators', () => {
    expect(CURRENT).toEqual(GENERATOR_VERSIONS);
    expect(setIds('view', 12, 15, 'mixed').slice(0, 1)).toEqual(['view.v1.L1.s12.q1']);
    expect(setIds('aper', 3, 15, 2)[14]).toBe('aper.v1.L2.s3.q15');
    expect([0, 4, 5, 9, 10, 14].map((i) => curveLevel(i, 15))).toEqual([1, 1, 2, 2, 3, 3]);
    expect(parseItemId(engineItemId('spatial', 3, 7, 2))).toEqual({ generator: 'spatial', version: 'v1', seed: 'L3.s7.q2' });
  });

  it('saved prototype history still resolves (old generator versions kept)', () => {
    for (const id of ['aper.proto1.s12.q3', 'view.proto1.s1.q1', 'spatial.proto1.s1001.q15', 'cubes.proto1.s4.q7']) {
      const it = resolveItem(id);
      expect(it.id).toBe(id);
      expect(it.options.length).toBeGreaterThan(1);
    }
  });

  it('the same id always gives the same item', () => {
    for (const id of ['view.v1.L2.s9.q4', 'aper.v1.L3.s9.q4', 'spatial.v1.L2.s9.q4']) {
      expect(JSON.stringify(resolveItem(id))).toBe(JSON.stringify(resolveItem(id)));
    }
  }, 60_000);
});

describe('View Recognition v1', () => {
  for (const L of LEVELS) {
    it(`level ${L}: one correct view, clear distractors, official rules`, () => {
      for (let k = 1; k <= 4; k++) {
        const { data, drawings } = generateView(`view.v1.L${L}.s77.q${k}`, L);
        expect(data.choices).toHaveLength(VIEW_RULES.choices);
        expect(['top', 'front', 'end']).toContain(data.asked);
        expect(data.part.features.some((f) => CURVED.has(f.t))).toBe(true);
        const truth = drawings.shown[data.asked];
        const s = drawings.choiceScale;
        const tc = featureCoords(truth);
        const minGap = Math.max(VIEW_RULES.minGapUnits, VIEW_RULES.minGapPx / s);
        drawings.choices.forEach((d, i) => {
          const fc = featureCoords(d);
          const gap = Math.max(coordGap(tc.u, fc.u), coordGap(tc.v, fc.v));
          if (i === data.answer) { expect(gap).toBeLessThan(1e-6); expect(lineDiff(truth, d, s)).toBeLessThan(1); }
          else { expect(gap).toBeGreaterThanOrEqual(minGap); expect(lineDiff(truth, d, s)).toBeGreaterThanOrEqual(VIEW_RULES.minDiffToAnswerPx); }
        });
        for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) expect(lineDiff(drawings.choices[i], drawings.choices[j], s)).toBeGreaterThan(VIEW_RULES.minDiffBetweenPx - 1e-6);
        if (L >= 2) expect(Object.values(drawings.shown).some((d) => d.hidden.length > 0)).toBe(true);
      }
    }, 120_000);
  }
});

describe('Apertures v1', () => {
  for (const L of LEVELS) {
    it(`level ${L}: exactly one opening fits, five choices, nothing hidden`, () => {
      for (let k = 1; k <= 4; k++) {
        const res = generateApertures(`aper.v1.L${L}.s77.q${k}`, L);
        const { data, check } = res;
        expect(data.choices).toHaveLength(APER_RULES.choices);
        expect(check.fits.filter(Boolean)).toHaveLength(1);
        expect(check.fits[data.answer]).toBe(true);
        expect(check.minDistinct).toBeGreaterThanOrEqual(APER_RULES.minDistinct);
        // The answer is the exact outline (fits with no room to spare).
        expect(fitsInside(data.choices[data.answer].outline, data.choices[data.answer].outline)).toBe(true);
        // No hidden irregularities: prisms run all the way through; bevels only on corners facing the viewer.
        for (const b of data.object.bevels) {
          expect(b.corner[1]).toBe(0);
          expect(b.corner[2]).toBe(data.object.size[2]);
          expect(b.corner[0] === 0 ? data.view.azimuth < 0 : data.view.azimuth > 0).toBe(true);
        }
        // Line art only: no hidden lines, no shading.
        expect(res.drawings.object.hidden).toHaveLength(0);
        expect(res.drawings.object.fills).toHaveLength(0);
      }
    }, 120_000);
  }
});

describe('Spatial Relations v1', () => {
  it('symmetry finder knows the cube (24 turns, 24 mirror images)', () => {
    const s = symmetries(SOLIDS.cube(rng(1)));
    expect(s.filter((g) => g.proper)).toHaveLength(24);
    expect(s.filter((g) => !g.proper)).toHaveLength(24);
  });

  for (const L of LEVELS) {
    it(`level ${L}: exactly one figure folds from the pattern`, () => {
      const solids = new Set<string>();
      for (let k = 1; k <= 20; k++) {
        const res = generateSpatial(`spatial.v1.L${L}.s77.q${k}`, L);
        const { data, poly } = res;
        solids.add(data.solid);
        expect(data.choices).toHaveLength(4);
        expect(res.net.faces2d).toHaveLength(poly.faces.length);
        const syms = symmetries(poly);
        const truth = new Set(data.shaded);
        const ok = data.choices.map((c) => consistent(syms, truth, shoot(poly, c.pose), new Set(c.shaded)));
        expect(ok.filter(Boolean)).toHaveLength(1);
        expect(ok[data.answer]).toBe(true);
        expect(new Set(res.drawings.choices.map((d) => JSON.stringify(d))).size).toBe(4);
      }
      expect(solids.size).toBeGreaterThan(2); // general solids, not only cubes
    });
  }
});

describe('rendered items', () => {
  it('no duplicate options and answers spread over every position', () => {
    const count = [0, 0, 0, 0];
    for (let k = 1; k <= 40; k++) {
      const it = resolveItem(`spatial.v1.L${1 + (k % 3)}.s5.q${k}`);
      expect(new Set(it.options).size).toBe(it.options.length);
      count[it.answer]++;
    }
    expect(Math.min(...count)).toBeGreaterThan(3);
    for (const id of ['view.v1.L1.s5.q1', 'aper.v1.L2.s5.q2']) {
      const it = resolveItem(id);
      expect(new Set(it.options).size).toBe(it.options.length);
      expect(it.difficulty).toBeGreaterThan(0);
    }
  }, 60_000);

  it('match the reviewed snapshots', async () => {
    for (const id of ['view.v1.L2.s1.q8', 'aper.v1.L2.s1.q10', 'spatial.v1.L2.s1.q11']) {
      const it = resolveItem(id);
      await expect(`${it.figure}\n${it.options.join('\n')}\n`).toMatchFileSnapshot(`./__snapshots__/items/${id}.svg.txt`);
    }
  }, 60_000);
});
