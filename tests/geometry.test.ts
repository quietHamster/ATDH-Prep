import { beforeAll, describe, expect, it } from 'vitest';
import { initEngineNode } from '../geometry/node';
import { buildSolid, drawSolid, drawViews, frameFor, outlineOf, projectSolid, type SolidSpec, type V2 } from '../geometry';
import { dot, len } from '../geometry/vec';
import { cleanLines } from '../render/lines';
import * as P from '../geometry/samples/parts';

beforeAll(async () => { await initEngineNode(); }, 30_000);

const bbox = (spec: SolidSpec) => {
  const s = buildSolid(spec);
  const b = s.boundingBox.bounds.map((p) => p.map((v) => Math.round(v * 100) / 100 + 0));
  s.delete();
  return b;
};
const polyArea = (r: V2[]) => Math.abs(r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const regionArea = (rings: V2[][]) => polyArea(rings[0]) - rings.slice(1).reduce((s, r) => s + polyArea(r), 0);

describe('solid specs', () => {
  it('box starts at its min corner', () => {
    expect(bbox({ kind: 'box', size: [10, 20, 30], at: [1, 2, 3] })).toEqual([[1, 2, 3], [11, 22, 33]]);
  });
  it('extrude maps the profile onto XY, XZ and YZ', () => {
    const profile: V2[] = [[0, 0], [10, 0], [0, 5]];
    expect(bbox({ kind: 'extrude', plane: 'XY', profile, depth: 7, offset: 2 })).toEqual([[0, 0, 2], [10, 5, 9]]);
    expect(bbox({ kind: 'extrude', plane: 'XZ', profile, depth: 7, offset: 2 })).toEqual([[0, 2, 0], [10, 9, 5]]);
    expect(bbox({ kind: 'extrude', plane: 'YZ', profile, depth: 7, offset: 2 })).toEqual([[2, 0, 0], [9, 10, 5]]);
  });
  it('frustum points along its axis', () => {
    expect(bbox({ kind: 'frustum', r1: 5, r2: 2, height: 10, base: [1, 0, 0], axis: [1, 0, 0] })).toEqual([[1, -5, -5], [11, 5, 5]]);
  });
  it('slice removes material on the normal side', () => {
    expect(bbox({ kind: 'slice', from: { kind: 'box', size: [10, 10, 10] }, point: [0, 0, 6], normal: [0, 0, 1] })).toEqual([[0, 0, 0], [10, 10, 6]]);
  });
  it('rotate takes degrees', () => {
    expect(bbox({ kind: 'rotate', deg: 90, axis: [0, 0, 1], solid: { kind: 'box', size: [10, 2, 2] } })).toEqual([[-2, 0, 0], [0, 10, 2]]);
  });
  it('cone is one conical face (revolve, not loft)', () => {
    const s = buildSolid({ kind: 'frustum', r1: 5, r2: 2, height: 10, base: [0, 0, 0], axis: [0, 0, 1] });
    expect(s.faces.filter((f) => f.geomType === 'CONE')).toHaveLength(1);
    s.delete();
  });
});

describe('views', () => {
  it('frames are orthonormal and right-handed', () => {
    for (const v of ['top', 'front', 'end', 'back', 'left', 'bottom', { azimuth: 35, elevation: 25 }] as const) {
      const f = frameFor(v);
      expect(len(f.x)).toBeCloseTo(1, 9);
      expect(len(f.y)).toBeCloseTo(1, 9);
      expect(dot(f.x, f.y)).toBeCloseTo(0, 9);
      expect(dot(f.x, f.dir)).toBeCloseTo(0, 9);
    }
  });
  it('standard views are tilted by about 0.05 degrees only', () => {
    const f = frameFor('front');
    const angle = (Math.acos(-f.dir[1]) * 180) / Math.PI;
    expect(angle).toBeGreaterThan(0.04);
    expect(angle).toBeLessThan(0.1);
    expect(f.y[2]).toBeGreaterThan(0.9999); // front: image up = world up
  });
  it('oblique azimuth 0 / elevation 0 is the front view', () => {
    const f = frameFor({ azimuth: 0, elevation: 0 });
    expect(f.dir.map((c) => +c.toFixed(9))).toEqual([0, -1, 0]);
  });
});

describe('hidden-line projection', () => {
  it('box front view is its outline; back edges only appear as hidden duplicates', () => {
    const d = drawSolid({ kind: 'box', size: [30, 20, 10] }, 'front');
    expect(d.bounds.maxX - d.bounds.minX).toBeCloseTo(30, 1);
    expect(d.bounds.maxY - d.bounds.minY).toBeCloseTo(10, 1);
    expect(cleanLines(d.visible, d.hidden).hidden).toHaveLength(0);
  });

  it('tapered block: hole is a circle in Top and two dotted lines in Front and End', () => {
    const v = drawViews(P.taperedBlockWithHole, { top: 'top', front: 'front', end: 'end' });
    const circle = v.top.visible.find((l) => l.length > 8);
    expect(circle).toBeTruthy();
    const r = circle!.map(([x, y]) => Math.hypot(x, y));
    expect(Math.min(...r)).toBeGreaterThan(6.9);
    expect(Math.max(...r)).toBeLessThan(7.1);
    for (const k of ['front', 'end'] as const) {
      const scale = 4; // px per unit, as on screen
      const px = (l: V2[]) => l.map(([x, y]) => [x * scale, y * scale] as V2);
      const c = cleanLines(v[k].visible.map(px), v[k].hidden.map(px));
      expect(c.hidden).toHaveLength(2);
      const xs = c.hidden.map((l) => Math.round(l[0][0] / scale)).sort((a, b) => a - b);
      expect(xs).toEqual(k === 'front' ? [-7, 7] : [-7, 7]);
    }
  });

  it('is deterministic', () => {
    const a = JSON.stringify(drawSolid(P.plateWithConeBoss, { azimuth: 30, elevation: 25 }));
    const b = JSON.stringify(drawSolid(P.plateWithConeBoss, { azimuth: 30, elevation: 25 }));
    expect(a).toBe(b);
  });

  it('holes parallel to the line of sight stay fast (tilt avoids the slow HLR path)', () => {
    const t0 = performance.now();
    drawViews(P.plateWithConeBoss, { top: 'top', front: 'front', end: 'end' });
    expect(performance.now() - t0).toBeLessThan(3000);
  });

  it('hidden: false drops hidden edges (Apertures objects)', () => {
    expect(drawSolid(P.roundedBracket, { azimuth: 30, elevation: 25 }, { hidden: false }).hidden).toHaveLength(0);
  });
});

describe('face shading and silhouettes', () => {
  it('shades the whole top face of a box when nothing covers it', () => {
    const d = drawSolid({ kind: 'box', size: [30, 20, 10] }, 'top', { shade: { faces: [{ normal: [0, 0, 1] }] } });
    expect(d.fills).toHaveLength(1);
    expect(regionArea(d.fills[0])).toBeCloseTo(600, 0);
  });

  it('clips a shaded face to its visible part', () => {
    // L-step: low floor (z=10) partly covered, in a top-front oblique view, by the tall block.
    const step: SolidSpec = { kind: 'union', parts: [{ kind: 'box', size: [40, 20, 10] }, { kind: 'box', size: [20, 20, 30] }] };
    const shade = { faces: [{ normal: [1, 0, 0] as [number, number, number], point: [20, 0, 20] as [number, number, number] }] };
    // The tall block's right wall (x=20) faces +X; seen from the right it is fully visible,
    const seen = drawSolid(step, { azimuth: 90, elevation: 10 }, { shade });
    // and from behind-left it faces away (no fill).
    const away = drawSolid(step, { azimuth: -90, elevation: 10 }, { shade });
    expect(away.fills).toHaveLength(0);
    // From the right and low down, the lower box (x 20..40, z 0..10) hides the bottom part of that wall.
    const full = 20 * 30; // wall size y 20 x z 30
    const a = seen.fills.reduce((s, r) => s + regionArea(r), 0);
    expect(a).toBeGreaterThan(0);
    expect(a).toBeLessThan(full * Math.cos((10 * Math.PI) / 180) * 0.8);
  });

  it('silhouette of a plate with a hole is the outer rectangle', () => {
    const s = buildSolid({ kind: 'cut', from: { kind: 'box', size: [30, 20, 10] }, remove: [{ kind: 'cylinder', radius: 4, height: 40, base: [15, 10, -5], axis: [0, 0, 1] }] });
    const o = outlineOf(s, 'top');
    s.delete();
    expect(o).toHaveLength(1);
    expect(polyArea(o[0])).toBeCloseTo(600, 0);
  });

  it('silhouette matches the drawing bounds', () => {
    const s = buildSolid(P.notchedBevelPrism);
    const o = outlineOf(s, 'front');
    const d = projectSolid(s, 'front');
    s.delete();
    const xs = o.flat().map((p) => p[0]);
    expect(Math.min(...xs)).toBeCloseTo(d.bounds.minX, 1);
    expect(Math.max(...xs)).toBeCloseTo(d.bounds.maxX, 1);
  });
});
