// Phase 5 quality gate: Angle Ranking, Paper Folding, Cube Counting.
// Exactly one correct choice, official rules machine-checked, determinism, history ids.
import { resolveItem, setIds, groupSizes, idNeedsEngine, GENERATOR_VERSIONS, CURRENT } from '../core/pat/registry';
import { generateAngles, measure, ANGLE_LEVELS, ANGLE_RULES, ANGLE_PANEL } from '../core/pat/angles';
import { generatePaper, unfoldForward, unfoldBackward, insideConvex, area, sheetOutline, PAPER_RULES } from '../core/pat/paper';
import { generateCubes, paintedFromHeights, paintedFromVoxels, project, CUBES_LEVELS, CUBES_RULES } from '../core/pat/cubes';
import { parseItemId } from '../core/items';

const LEVELS = [1, 2, 3] as const;

describe('Phase 5 ids, groups and history', () => {
  it('versions agree and old prototype items still resolve', () => {
    expect(CURRENT).toEqual(GENERATOR_VERSIONS);
    for (const id of ['angle.proto1.s3.q2', 'paper.proto1.s1001.q5', 'cubes.proto1.s4.q7']) expect(resolveItem(id).id).toBe(id);
    expect(['angle.v1.L1.s1.q1', 'paper.v1.L1.s1.q1', 'cubes.v1.L1.s1.f1.q1of2'].some(idNeedsEngine)).toBe(false);
    expect(idNeedsEngine('view.v1.L1.s1.q1')).toBe(true);
  });

  it('cube counting sets are 2-3 question groups that add up to the set size', () => {
    for (let s = 1; s <= 50; s++) {
      const g = groupSizes('cubes', s, 15);
      expect(g.reduce((a, b) => a + b, 0)).toBe(15);
      expect(g.every((x) => x === 2 || x === 3)).toBe(true);
    }
    const ids = setIds('cubes', 12, 15, 'mixed');
    expect(ids).toHaveLength(15);
    expect(ids[0]).toMatch(/^cubes\.v1\.L1\.s12\.f1\.q1of[23]$/);
    expect(parseItemId(ids[14])!.seed).toMatch(/^L3\.s12\.f\d+\.q[23]of[23]$/);
    // Questions of one figure share the figure and ask different things.
    const items = ids.map(resolveItem);
    for (let i = 0; i < items.length; i++) {
      const g = items[i].group!;
      expect(g.size).toBeGreaterThanOrEqual(2);
      if (g.index > 0) {
        expect(items[i].figure).toBe(items[i - 1].figure);
        expect(items[i].stem).not.toBe(items[i - 1].stem);
      }
    }
  });

  it('the same id always gives the same item; items in a set do not repeat', () => {
    for (const id of ['angle.v1.L3.s9.q4', 'paper.v1.L2.s9.q7', 'cubes.v1.L2.s9.f3.q2of3']) {
      expect(JSON.stringify(resolveItem(id))).toBe(JSON.stringify(resolveItem(id)));
    }
    for (const L of LEVELS) {
      const figs = Array.from({ length: 15 }, (_, k) => resolveItem(`paper.v1.L${L}.s4.q${k + 1}`).figure);
      expect(new Set(figs).size).toBe(15);
      const cubes = Array.from({ length: 6 }, (_, k) => resolveItem(`cubes.v1.L${L}.s4.f${k + 1}.q1of2`).figure);
      expect(new Set(cubes).size).toBe(6);
    }
  });
});

describe('Angle Ranking v1', () => {
  for (const L of LEVELS) {
    it(`level ${L}: one correct ranking, thin unequal arms, gaps per level`, () => {
      for (let k = 1; k <= 40; k++) {
        const { data, check } = generateAngles(`angle.v1.L${L}.s77.q${k}`, L);
        expect(data.angles).toHaveLength(4);
        expect(data.choices).toHaveLength(ANGLE_RULES.choices);
        expect(new Set(data.choices.map((c) => c.label)).size).toBe(4);
        expect(data.choices.every((c) => /^[1-4]-[1-4]-[1-4]-[1-4]$/.test(c.label))).toBe(true);
        expect(check.matches.filter(Boolean)).toHaveLength(1);
        expect(check.matches[data.answer]).toBe(true);
        expect(check.minGap).toBeGreaterThanOrEqual(ANGLE_LEVELS[L].gap[0] - 0.2);
        for (const a of data.angles) {
          expect(Math.abs(measure(a) - a.degrees)).toBeLessThan(0.1);
          const l1 = Math.hypot(a.arms[0][0] - a.vertex[0], a.arms[0][1] - a.vertex[1]);
          const l2 = Math.hypot(a.arms[1][0] - a.vertex[0], a.arms[1][1] - a.vertex[1]);
          expect(Math.min(l1, l2) / Math.max(l1, l2)).toBeLessThanOrEqual(ANGLE_RULES.maxArmRatio + 0.01);
          for (const p of [a.vertex, ...a.arms]) { // each angle stays inside its own panel
            expect(p[0]).toBeGreaterThanOrEqual(0); expect(p[0]).toBeLessThanOrEqual(ANGLE_PANEL.w);
            expect(p[1]).toBeGreaterThanOrEqual(0); expect(p[1]).toBeLessThanOrEqual(ANGLE_PANEL.h);
          }
        }
      }
    });
  }
});

describe('Paper Folding v1', () => {
  for (const L of LEVELS) {
    it(`level ${L}: 2+ folds, paper inside the square, one correct unfolding`, () => {
      for (let k = 1; k <= 40; k++) {
        const { data, check } = generatePaper(`paper.v1.L${L}.s77.q${k}`, L);
        expect(data.folds.length).toBeGreaterThanOrEqual(PAPER_RULES.minFolds);
        expect(data.choices).toHaveLength(PAPER_RULES.choices);
        expect(new Set(data.choices.map((c) => c.holes.join('|'))).size).toBe(5);
        expect(check.forward).toEqual(check.backward);
        expect(check.matches.filter(Boolean)).toHaveLength(1);
        expect(check.matches[data.answer]).toBe(true);
        expect(data.choices[data.answer].holes).toEqual(unfoldForward(data.folds, data.punches));
        // Paper never leaves the original square; each fold makes it smaller.
        let prev = area(sheetOutline());
        for (const st of data.stages) {
          for (const pc of st.pieces) for (const p of pc) expect(insideConvex(sheetOutline(), p)).toBe(true);
          expect(area(st.outline)).toBeLessThan(prev);
          prev = area(st.outline);
        }
        // Every fold matters, and no hole sits on a crease.
        const { onCrease } = unfoldBackward(data.stages, data.folds, data.punches);
        expect(onCrease).toBe(false);
        data.folds.forEach((_f, j) => expect(unfoldBackward(data.stages, data.folds, data.punches, j).holes.length).toBeLessThan(check.forward.length));
        // Holes on the 4 x 4 grid.
        for (const c of data.choices) for (const h of c.holes) expect(h).toMatch(/^[0-3],[0-3]$/);
      }
    });
  }
  it('off-centre and diagonal folds both appear', () => {
    const fs = Array.from({ length: 40 }, (_, k) => generatePaper(`paper.v1.L3.s5.q${k}`, 3).data.folds).flat();
    expect(fs.some((f) => f.offCentre)).toBe(true);
    expect(fs.some((f) => f.kind === 'd1' || f.kind === 'd2')).toBe(true);
  });
});

describe('Cube Counting v1', () => {
  it('straight-on drawing: front faces are true squares', () => {
    const a = project([0, 0, 0]), b = project([1, 0, 0]), c = project([0, 0, 1]);
    expect(b[0] - a[0]).toBeCloseTo(1); expect(b[1] - a[1]).toBeCloseTo(0);
    expect(c[0] - a[0]).toBeCloseTo(0); expect(c[1] - a[1]).toBeCloseTo(1);
  });
  for (const L of LEVELS) {
    it(`level ${L}: answers 1-5, never zero, painting rule, readable figure`, () => {
      const cfg = CUBES_LEVELS[L];
      for (let k = 1; k <= 40; k++) {
        const { data, check } = generateCubes(`cubes.v1.L${L}.s77.f${k}`, L);
        expect(data.cubes.length).toBeGreaterThanOrEqual(cfg.cubes[0]);
        expect(data.cubes.length).toBeLessThanOrEqual(cfg.cubes[1]);
        expect(data.questions.length).toBe(CUBES_RULES.perFigure[1]);
        // Two independent counts agree.
        expect(check.paintedByFaces).toEqual(data.painted);
        expect(paintedFromVoxels(data.cubes)).toEqual(paintedFromHeights(data.heights).painted);
        for (const q of data.questions) {
          expect(q.k).toBeGreaterThanOrEqual(1); // never "zero sides"
          expect(q.count).toBeGreaterThanOrEqual(1); // never "zero cubes"
          expect(q.count).toBeLessThanOrEqual(5);
          expect(q.count).toBe(data.painted.filter((p) => p === q.k).length);
        }
        // Every cube rests on the base or another cube (stacks), bottoms unpainted (max 5 sides).
        const set = new Set(data.cubes.map((c) => c.join(',')));
        for (const [x, y, z] of data.cubes) if (z > 0) expect(set.has(`${x},${y},${z - 1}`)).toBe(true);
        expect(Math.max(...data.painted)).toBeLessThanOrEqual(5);
        // Readable: each stack's top clearly visible; hidden support cubes per level.
        expect(Math.min(...check.topVisible)).toBeGreaterThanOrEqual(CUBES_RULES.minTopVisible);
        expect(data.hidden.length).toBe(check.hiddenCount);
        expect(data.hidden.length).toBeGreaterThanOrEqual(cfg.hiddenMin);
        for (const i of data.hidden) expect(data.cubes.some(([x, y, z]) => x === data.cubes[i][0] && (y > data.cubes[i][1] || z > data.cubes[i][2]))).toBe(true);
      }
    });
  }
  it('rendered: five fixed choices, line art only', () => {
    const it = resolveItem('cubes.v1.L2.s3.f2.q1of3');
    expect(it.options.map((o) => o.replace(/<[^>]+>/g, ''))).toEqual(['1 cube', '2 cubes', '3 cubes', '4 cubes', '5 cubes']);
    expect(it.figure).not.toMatch(/fill="#(?!fff)[0-9a-f]{3,6}"/i);
  });
});

describe('Phase 5 rendered items', () => {
  it('answers spread over every position', () => {
    const angle = [0, 0, 0, 0], paper = [0, 0, 0, 0, 0], cubes = [0, 0, 0, 0, 0];
    for (let k = 1; k <= 60; k++) {
      angle[resolveItem(`angle.v1.L${1 + (k % 3)}.s6.q${k}`).answer]++;
      paper[resolveItem(`paper.v1.L${1 + (k % 3)}.s6.q${k}`).answer]++;
    }
    for (let s = 1; s <= 8; s++) for (const id of setIds('cubes', s, 15, 'mixed')) cubes[resolveItem(id).answer]++;
    expect(Math.min(...angle)).toBeGreaterThan(6);
    expect(Math.min(...paper)).toBeGreaterThan(4);
    expect(Math.min(...cubes)).toBeGreaterThan(4);
  });

  it('match the reviewed snapshots', async () => {
    for (const id of ['angle.v1.L2.s1.q8', 'paper.v1.L2.s1.q10', 'cubes.v1.L2.s1.f3.q1of2']) {
      const it = resolveItem(id);
      await expect(`${it.figure}\n${it.options.join('\n')}\n`).toMatchFileSnapshot(`./__snapshots__/items/${id}.svg.txt`);
    }
  });
});
