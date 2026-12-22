// Original sample solids used by tests, the sample sheet and the dev gallery.
// Made up for this app; nothing is taken from ADA materials.
import type { SolidSpec } from '../types';

/** Tapered block (rectangular frustum by slices) with a vertical through hole. */
export const taperedBlockWithHole: SolidSpec = {
  kind: 'cut',
  from: {
    kind: 'slice',
    from: { kind: 'slice', from: { kind: 'box', size: [60, 40, 36], at: [-30, -20, 0] }, point: [18, 0, 36], normal: [36, 0, 12] },
    point: [-18, 0, 36], normal: [-36, 0, 12],
  },
  remove: [{ kind: 'cylinder', radius: 7, height: 60, base: [0, 0, -10], axis: [0, 0, 1] }],
};

/** Base plate with a conical boss, hole down the axis and a cross hole. */
export const plateWithConeBoss: SolidSpec = {
  kind: 'cut',
  from: {
    kind: 'union',
    parts: [
      { kind: 'box', size: [70, 44, 12], at: [-35, -22, 0] },
      { kind: 'frustum', r1: 18, r2: 10, height: 30, base: [0, 0, 12], axis: [0, 0, 1] },
    ],
  },
  remove: [
    { kind: 'cylinder', radius: 5, height: 80, base: [0, 0, -10], axis: [0, 0, 1] },
    { kind: 'cylinder', radius: 4, height: 80, base: [-40, 0, 28], axis: [1, 0, 0] },
  ],
};

/** L-shaped bracket with a half-round end and a slot. */
export const roundedBracket: SolidSpec = {
  kind: 'cut',
  from: {
    kind: 'union',
    parts: [
      { kind: 'box', size: [50, 30, 10], at: [0, 0, 0] },
      { kind: 'box', size: [10, 30, 34], at: [0, 0, 0] },
      { kind: 'cylinder', radius: 15, height: 10, base: [50, 15, 0], axis: [0, 0, 1] },
    ],
  },
  remove: [
    { kind: 'cylinder', radius: 6, height: 20, base: [50, 15, -5], axis: [0, 0, 1] },
    { kind: 'cylinder', radius: 5, height: 20, base: [-5, 15, 22], axis: [1, 0, 0] },
  ],
};

/** Apertures-style irregular solid: a beveled, notched prism. */
export const notchedBevelPrism: SolidSpec = {
  kind: 'slice',
  from: {
    kind: 'extrude', plane: 'XZ', depth: 30,
    profile: [[0, 0], [50, 0], [50, 18], [34, 18], [34, 30], [14, 30], [0, 16]],
  },
  point: [50, 30, 18], normal: [1, 1, 0.6],
};

/** Spatial Relations-style irregular polyhedron (a house-like solid with one corner cut). */
export const cutHouse: SolidSpec = {
  kind: 'slice',
  from: {
    kind: 'extrude', plane: 'YZ', depth: 40,
    profile: [[0, 0], [30, 0], [30, 20], [15, 32], [0, 20]],
  },
  point: [40, 0, 12], normal: [1, -1, 0.4],
};

export const SAMPLE_PARTS: Record<string, SolidSpec> = {
  taperedBlockWithHole, plateWithConeBoss, roundedBracket, notchedBevelPrism, cutHouse,
};
