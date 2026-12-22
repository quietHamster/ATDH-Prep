// Cube Counting generator, version v1 (Phase 5).
//
// A figure of identical cubes glued together, drawn straight on: the front faces are true
// squares and the depth runs up and to the right (oblique line art, no shading). Every
// stack rests on the base, so the only hidden cubes are the ones that hold up cubes you
// can see. The figure is painted on every exposed side except the bottom. Each figure
// carries 2 to 3 questions ("How many cubes have exactly k sides painted?"), scored
// separately. k is 1 to 5 and the right count is always 1 to 5 cubes: zero is never the
// question and never the answer. Choices are fixed: 1 cube ... 5 cubes.
//
// Checker: painted sides are counted twice in different ways (heights of neighbouring
// stacks vs. faces of the drawn voxel set). The figure must be readable: the top of every
// stack is clearly visible (so every stack's height can be read off the drawing), the
// footprint is one piece, and levels 2-3 contain hidden support cubes.
import pc from 'polygon-clipping';
import { rng } from '../rng';
import type { Level } from './ids';

export const CUBES_GEN = 'cubes';
export const CUBES_VERSION = 'v1';

export const CUBES_RULES = {
  choices: 5,
  /** Questions per figure. */
  perFigure: [2, 3] as const,
  /** Each stack's top must show at least this share of its area. */
  minTopVisible: 0.45,
  /** Oblique projection: depth axis drawn at this angle (degrees) and scale. Fronts stay true squares. */
  depthAngle: 40,
  depthScale: 0.6,
};

/** Hand-set difficulty. */
export const CUBES_LEVELS: Record<Level, { w: [number, number]; d: [number, number]; maxH: number; cubes: [number, number]; hiddenMin: number; gapsMin: number }> = {
  1: { w: [3, 3], d: [2, 3], maxH: 3, cubes: [6, 12], hiddenMin: 0, gapsMin: 0 },
  2: { w: [3, 4], d: [3, 3], maxH: 3, cubes: [10, 18], hiddenMin: 1, gapsMin: 0 },
  3: { w: [4, 4], d: [3, 4], maxH: 4, cubes: [14, 24], hiddenMin: 2, gapsMin: 1 },
};

export const WORDS = ['no', 'one', 'two', 'three', 'four', 'five'];

export type P2 = [number, number];
export type V3 = [number, number, number];
export interface CubeFace { cube: number; dir: 'front' | 'right' | 'top'; poly: P2[] }
export interface CubesQuestion { k: number; count: number }
export interface CubesData {
  level: Level;
  /** heights[x][y]: x left to right, y front (0) to back. */
  heights: number[][];
  cubes: V3[];
  /** painted[i] = painted sides of cubes[i]. */
  painted: number[];
  hidden: number[];
  /** Up to 3 questions, in the order asked. */
  questions: CubesQuestion[];
}
export interface CubesDrawing {
  /** Faces in drawing order (back to front), screen units y UP. */
  faces: CubeFace[];
  bounds: { minX: number; minY: number; maxX: number; maxY: number };
}
export interface CubesCheck { paintedByFaces: number[]; topVisible: number[]; hiddenCount: number }
export interface CubesResult { data: CubesData; drawing: CubesDrawing; check: CubesCheck }

const C = CUBES_RULES.depthScale * Math.cos((CUBES_RULES.depthAngle * Math.PI) / 180);
const S = CUBES_RULES.depthScale * Math.sin((CUBES_RULES.depthAngle * Math.PI) / 180);
/** Oblique projection (y up): fronts (x-z planes) keep their true size. */
export const project = ([x, y, z]: V3): P2 => [x + C * y, z + S * y];

const hAt = (h: number[][], x: number, y: number) => (x >= 0 && y >= 0 && x < h.length && y < h[0].length ? h[x][y] : 0);

/** Painted sides from stack heights (method 1): top if nothing above, each side if the neighbour stack is lower. */
export function paintedFromHeights(h: number[][]): { cubes: V3[]; painted: number[] } {
  const cubes: V3[] = [], painted: number[] = [];
  for (let x = 0; x < h.length; x++) for (let y = 0; y < h[0].length; y++) for (let z = 0; z < h[x][y]; z++) {
    let p = z === h[x][y] - 1 ? 1 : 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (hAt(h, x + dx, y + dy) <= z) p++;
    cubes.push([x, y, z]); painted.push(p);
  }
  return { cubes, painted };
}

/** Painted sides from the voxel set (method 2): each of 6 faces with no cube against it, minus the bottom. */
export function paintedFromVoxels(cubes: V3[]): number[] {
  const set = new Set(cubes.map((c) => c.join(',')));
  return cubes.map(([x, y, z]) => [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1]]
    .filter(([dx, dy, dz]) => !set.has(`${x + dx},${y + dy},${z + dz}`)).length);
}

/** Faces turned towards the viewer and not glued to another cube. */
function viewerFaces(cubes: V3[]): CubeFace[] {
  const set = new Set(cubes.map((c) => c.join(',')));
  const has = (x: number, y: number, z: number) => set.has(`${x},${y},${z}`);
  const faces: CubeFace[] = [];
  cubes.forEach(([x, y, z], i) => {
    if (!has(x, y - 1, z)) faces.push({ cube: i, dir: 'front', poly: [[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]].map((p) => project(p as V3)) });
    if (!has(x + 1, y, z)) faces.push({ cube: i, dir: 'right', poly: [[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]].map((p) => project(p as V3)) });
    if (!has(x, y, z + 1)) faces.push({ cube: i, dir: 'top', poly: [[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]].map((p) => project(p as V3)) });
  });
  return faces;
}

/**
 * Front-to-back order. Along any line of sight depth (y) only grows, so a whole slice y
 * comes before slice y + 1; inside a slice the fronts (plane y) come first, then tops and
 * right sides, nearest first.
 */
function frontToBack(cubes: V3[], faces: CubeFace[]): CubeFace[] {
  const depth = (f: CubeFace) => {
    const [x, y, z] = cubes[f.cube];
    const cx = f.dir === 'right' ? x + 1 : x + 0.5, cy = f.dir === 'front' ? y : y + 0.5, cz = f.dir === 'top' ? z + 1 : z + 0.5;
    return cy - C * cx - S * cz;
  };
  return faces.slice().sort((a, b) => {
    const ya = cubes[a.cube][1], yb = cubes[b.cube][1];
    if (ya !== yb) return ya - yb;
    const fa = a.dir === 'front' ? 0 : 1, fb = b.dir === 'front' ? 0 : 1;
    return fa - fb || depth(a) - depth(b);
  });
}

const polyArea = (rings: pc.MultiPolygon) => rings.reduce((s, poly) => s + poly.reduce((t, ring, k) => {
  const a = Math.abs(ring.reduce((u, p, i) => { const q = ring[(i + 1) % ring.length]; return u + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
  return t + (k === 0 ? a : -a);
}, 0), 0);

/** Visible area of every face (exact, by clipping front to back). */
function visibleAreas(order: CubeFace[]): number[] {
  let covered: pc.MultiPolygon = [];
  return order.map((f) => {
    const poly: pc.Polygon = [[...f.poly, f.poly[0]].map((p) => [p[0], p[1]] as [number, number])];
    const vis = covered.length ? pc.difference(poly, covered) : [poly];
    covered = covered.length ? pc.union(covered, poly) : [poly];
    return polyArea(vis);
  });
}

export function drawCubes(cubes: V3[]): { drawing: CubesDrawing; visible: Map<CubeFace, number> } {
  const faces = viewerFaces(cubes);
  const order = frontToBack(cubes, faces);
  const vis = visibleAreas(order);
  const visible = new Map(order.map((f, i) => [f, vis[i]] as const));
  const xs = faces.flatMap((f) => f.poly.map((p) => p[0])), ys = faces.flatMap((f) => f.poly.map((p) => p[1]));
  return {
    drawing: { faces: order.slice().reverse(), bounds: { minX: Math.min(...xs), minY: Math.min(...ys), maxX: Math.max(...xs), maxY: Math.max(...ys) } },
    visible,
  };
}

function connected(h: number[][]): boolean {
  const cells: string[] = [];
  h.forEach((col, x) => col.forEach((v, y) => { if (v > 0) cells.push(`${x},${y}`); }));
  if (!cells.length) return false;
  const set = new Set(cells), seen = new Set([cells[0]]), st = [cells[0]];
  while (st.length) {
    const [x, y] = st.pop()!.split(',').map(Number);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = `${x + dx},${y + dy}`; if (set.has(k) && !seen.has(k)) { seen.add(k); st.push(k); } }
  }
  return seen.size === cells.length;
}

export function checkCubes(data: CubesData, drawing: CubesDrawing): CubesCheck {
  const paintedByFaces = paintedFromVoxels(data.cubes);
  const { visible } = drawCubes(data.cubes);
  const topOf = new Map<string, number>();
  for (const [f, a] of visible) if (f.dir === 'top') { const [x, y] = data.cubes[f.cube]; topOf.set(`${x},${y}`, a / S); }
  const topVisible: number[] = [];
  data.heights.forEach((col, x) => col.forEach((v, y) => { if (v > 0) topVisible.push(topOf.get(`${x},${y}`) ?? 0); }));
  const seen = new Set<number>();
  for (const [f, a] of visible) if (a > 1e-4) seen.add(f.cube);
  void drawing;
  return { paintedByFaces, topVisible, hiddenCount: data.cubes.length - seen.size };
}

/**
 * One random figure. Stacks never get taller towards the viewer (each stack is at most as
 * tall as the one behind it), so the figure reads like steps coming forward and the only
 * hidden cubes are supports under and behind taller stacks. Empty spots are allowed only
 * at the front of a row (nothing floats in front of a gap). Left-right heights are free.
 */
function randomHeights(r: ReturnType<typeof rng>, level: Level): number[][] {
  const cfg = CUBES_LEVELS[level];
  const W = r.int(cfg.w[0], cfg.w[1]), D = r.int(cfg.d[0], cfg.d[1]);
  const h: number[][] = [];
  for (let x = 0; x < W; x++) {
    const col: number[] = new Array(D).fill(0);
    // Back stack first, then each one forward is the same height or lower.
    col[D - 1] = r.int(Math.max(1, cfg.maxH - 2), cfg.maxH);
    for (let y = D - 2; y >= 0; y--) col[y] = Math.max(0, col[y + 1] - (r.chance(0.45) ? 0 : r.chance(0.75) ? 1 : 2));
    h.push(col);
  }
  return h;
}

export function generateCubes(seed: string, level: Level): CubesResult {
  const r = rng(seed);
  const cfg = CUBES_LEVELS[level];
  for (let tries = 0; tries < 600; tries++) {
    const heights = randomHeights(r, level);
    if (!connected(heights)) continue;
    const { cubes, painted } = paintedFromHeights(heights);
    if (cubes.length < cfg.cubes[0] || cubes.length > cfg.cubes[1]) continue;
    const gaps = heights.flat().filter((v) => v === 0).length;
    if (gaps < cfg.gapsMin) continue;
    if (!heights.every((col) => col.every((v, y) => y === 0 || v >= col[y - 1]))) continue;
    // Not one plain block: at least three different stack heights.
    if (new Set(heights.flat()).size < 3) continue;
    const { drawing } = drawCubes(cubes);
    const proto: CubesData = { level, heights, cubes, painted, hidden: [], questions: [] };
    const check = checkCubes(proto, drawing);
    if (check.topVisible.some((v) => v < CUBES_RULES.minTopVisible)) continue;
    if (check.hiddenCount < cfg.hiddenMin) continue;
    if (paintedFromVoxels(cubes).some((p, i) => p !== painted[i])) continue;
    // Ask about k = 1..5 painted sides whose answer is 1..5 cubes (never zero).
    const counts = [0, 1, 2, 3, 4, 5].map((k) => painted.filter((p) => p === k).length);
    const ks = [1, 2, 3, 4, 5].filter((k) => counts[k] >= 1 && counts[k] <= 5);
    if (ks.length < CUBES_RULES.perFigure[1]) continue;
    // Spread answers: prefer questions whose counts differ from each other.
    let pick = r.shuffle(ks).slice(0, 3);
    if (new Set(pick.map((k) => counts[k])).size < 2) continue;
    pick = pick.sort((a, b) => a - b);
    const visibleCubes = new Set<number>();
    const vis = drawCubes(cubes).visible;
    for (const [f, a] of vis) if (a > 1e-4) visibleCubes.add(f.cube);
    const data: CubesData = { ...proto, hidden: cubes.map((_c, i) => i).filter((i) => !visibleCubes.has(i)), questions: pick.map((k) => ({ k, count: counts[k] })) };
    return { data, drawing, check };
  }
  throw new Error(`cube generator gave up on ${seed}`);
}
