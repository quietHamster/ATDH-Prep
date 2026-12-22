import { describe, expect, it } from 'vitest';
import { chain, cleanLines, simplify, type P } from '../render/lines';
import { figureSvg, commonScale } from '../render/svg';
import { orthoLayout } from '../render/layouts';
import type { Drawing } from '../geometry/types';

const box = (w: number, h: number, extraHidden: P[][] = []): Drawing => ({
  visible: [[[0, 0], [w, 0]], [[w, 0], [w, h]], [[w, h], [0, h]], [[0, h], [0, 0]]],
  hidden: extraHidden,
  fills: [],
  bounds: { minX: 0, minY: 0, maxX: w, maxY: h },
});

describe('line clean-up', () => {
  it('chains pieces that meet end to end', () => {
    const c = chain([[[0, 0], [1, 0]], [[2, 0], [1, 0]], [[2, 0], [3, 1]]]);
    expect(c).toHaveLength(1);
    expect(c[0]).toHaveLength(4);
  });
  it('does not chain through a T junction', () => {
    expect(chain([[[0, 0], [1, 0]], [[1, 0], [2, 0]], [[1, 0], [1, 1]]])).toHaveLength(3);
  });
  it('drops hidden lines lying under visible ones, keeps the rest', () => {
    const { hidden } = cleanLines([[[0, 0], [100, 0]]], [[[50, 0.2], [150, 0.2]], [[0, 10], [100, 10]]]);
    expect(hidden).toHaveLength(2);
    const tail = hidden.find((l) => l[0][1] < 1)!;
    expect(Math.min(tail[0][0], tail[tail.length - 1][0])).toBeGreaterThan(99);
  });
  it('keeps hidden lines that only cross a visible line', () => {
    const { hidden } = cleanLines([[[0, 50], [100, 50]]], [[[50, 0], [50, 100]]]);
    const total = hidden.reduce((s, l) => s + Math.hypot(l[l.length - 1][0] - l[0][0], l[l.length - 1][1] - l[0][1]), 0);
    expect(total).toBeGreaterThan(98);
  });
  it('drops repeated hidden lines', () => {
    const { hidden } = cleanLines([], [[[0, 0], [100, 0]], [[20, 0], [60, 0]]]);
    expect(hidden).toHaveLength(1);
  });
  it('simplifies sampled straight lines back to two points', () => {
    expect(simplify([[0, 0], [1, 0], [2, 0.001], [3, 0]], 0.05)).toHaveLength(2);
  });
});

describe('svg output', () => {
  it('draws a gray panel and dotted hidden lines', () => {
    const svg = figureSvg(box(10, 5, [[[2, 2], [8, 2]]]), { width: 120, height: 80, panel: true });
    expect(svg).toContain('<rect');
    expect(svg).toContain('stroke-dasharray');
    expect(svg).toMatch(/^<svg [^>]*width="120" height="80"/);
  });
  it('common scale fits the largest drawing', () => {
    expect(commonScale([box(10, 5), box(20, 5)], 100, 100)).toBe(5);
  });
  it('ortho layout aligns Top over Front and can hide the asked view', () => {
    const v = { top: box(40, 20), front: box(40, 10), end: box(20, 10) };
    const all = orthoLayout(v, { scale: 4 });
    const asked = orthoLayout(v, { scale: 4, hide: 'end' });
    expect(all.svg.match(/class="fig"/g)).toHaveLength(3);
    expect(asked.svg.match(/class="fig"/g)).toHaveLength(2);
    const xs = [...all.svg.matchAll(/<g class="fig">.*?d="M([\d.]+) /g)].map((m) => +m[1]);
    expect(xs[0]).toBe(xs[1]); // top and front start at the same x
  });
});
