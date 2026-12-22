// 2D line clean-up before styling, in pixel space:
//  - chain pieces that meet end to end (keeps the dot rhythm continuous),
//  - drop hidden segments that lie under visible ones (HLR emits both),
//  - drop hidden duplicates and repeated visible lines,
//  - remove specks.
export type P = [number, number];

const KEY = (p: P) => `${Math.round(p[0] * 50)},${Math.round(p[1] * 50)}`;

export function polyLength(l: P[]): number {
  let s = 0;
  for (let i = 1; i < l.length; i++) s += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]);
  return s;
}

/** Join polylines whose ends meet where exactly two of them meet. */
export function chain(lines: P[][]): P[][] {
  const ends = new Map<string, number[]>();
  lines.forEach((l, i) => {
    for (const p of [l[0], l[l.length - 1]]) {
      const k = KEY(p);
      ends.set(k, [...(ends.get(k) ?? []), i]);
    }
  });
  const used = new Array(lines.length).fill(false);
  const out: P[][] = [];
  const nextAt = (p: P, self: number) => {
    const at = ends.get(KEY(p)) ?? [];
    if (at.length !== 2) return -1;
    const o = at[0] === self ? at[1] : at[0];
    return o === self || used[o] ? -1 : o;
  };
  for (let i = 0; i < lines.length; i++) {
    if (used[i]) continue;
    used[i] = true;
    let cur = lines[i].slice();
    // Grow forward from the last point, then backward from the first.
    let self = i;
    for (;;) {
      const tip = cur[cur.length - 1];
      const o = nextAt(tip, self);
      if (o < 0) break;
      used[o] = true;
      const seg = KEY(lines[o][0]) === KEY(tip) ? lines[o] : lines[o].slice().reverse();
      cur = [...cur, ...seg.slice(1)];
      self = o;
    }
    self = i;
    for (;;) {
      const tip = cur[0];
      const o = nextAt(tip, self);
      if (o < 0) break;
      used[o] = true;
      const seg = KEY(lines[o][lines[o].length - 1]) === KEY(tip) ? lines[o] : lines[o].slice().reverse();
      cur = [...seg.slice(0, -1), ...cur];
      self = o;
    }
    out.push(cur);
  }
  return out;
}

interface Seg { a: P; b: P; dx: number; dy: number; len: number }

export class SegIndex {
  private cells = new Map<string, Seg[]>();
  constructor(private cell: number) {}
  add(l: P[]) {
    for (let i = 1; i < l.length; i++) {
      const a = l[i - 1], b = l[i];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (len < 1e-9) continue;
      const s: Seg = { a, b, dx: (b[0] - a[0]) / len, dy: (b[1] - a[1]) / len, len };
      const x0 = Math.floor(Math.min(a[0], b[0]) / this.cell), x1 = Math.floor(Math.max(a[0], b[0]) / this.cell);
      const y0 = Math.floor(Math.min(a[1], b[1]) / this.cell), y1 = Math.floor(Math.max(a[1], b[1]) / this.cell);
      for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
        const k = `${x},${y}`;
        const c = this.cells.get(k);
        if (c) c.push(s); else this.cells.set(k, [s]);
      }
    }
  }
  /** Is point q (moving along unit dir) lying on an indexed segment, within eps and nearly parallel? */
  covers(q: P, dir: P, eps: number, maxSin: number): boolean {
    const cx = Math.floor(q[0] / this.cell), cy = Math.floor(q[1] / this.cell);
    for (let x = cx - 1; x <= cx + 1; x++) for (let y = cy - 1; y <= cy + 1; y++) {
      for (const s of this.cells.get(`${x},${y}`) ?? []) {
        if (Math.abs(dir[0] * s.dy - dir[1] * s.dx) > maxSin) continue;
        const t = Math.max(0, Math.min(s.len, (q[0] - s.a[0]) * s.dx + (q[1] - s.a[1]) * s.dy));
        const px = s.a[0] + s.dx * t, py = s.a[1] + s.dy * t;
        if (Math.hypot(q[0] - px, q[1] - py) <= eps) return true;
      }
    }
    return false;
  }
}

/** Ramer-Douglas-Peucker. */
export function simplify(l: P[], tol: number): P[] {
  if (l.length < 3) return l;
  const a = l[0], b = l[l.length - 1];
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  let worst = -1, wd = -1;
  for (let i = 1; i < l.length - 1; i++) {
    const p = l[i];
    const d = L < 1e-12 ? Math.hypot(p[0] - a[0], p[1] - a[1]) : Math.abs(dy * (p[0] - a[0]) - dx * (p[1] - a[1])) / L;
    if (d > wd) { wd = d; worst = i; }
  }
  if (wd <= tol) return [a, b];
  return [...simplify(l.slice(0, worst + 1), tol).slice(0, -1), ...simplify(l.slice(worst), tol)];
}

/** Parts of `l` not covered by `index`. Sampled every `step` px. */
export function uncovered(l: P[], index: SegIndex, eps: number, step: number, maxSin: number): P[][] {
  const runs: P[][] = [];
  let run: P[] = [];
  const flush = () => { if (run.length > 1) runs.push(run); run = []; };
  for (let i = 1; i < l.length; i++) {
    const a = l[i - 1], b = l[i];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len < 1e-9) continue;
    const dir: P = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
    const n = Math.max(1, Math.ceil(len / step));
    for (let k = i === 1 ? 0 : 1; k <= n; k++) {
      const q: P = [a[0] + (b[0] - a[0]) * (k / n), a[1] + (b[1] - a[1]) * (k / n)];
      if (index.covers(q, dir, eps, maxSin)) flush(); else run.push(q);
    }
  }
  flush();
  return runs;
}

export interface CleanOptions {
  /** Distance under which two lines count as the same line, px. */
  eps?: number;
  /** Pieces shorter than this are dropped, px. */
  minLength?: number;
}

export function cleanLines(visible: P[][], hidden: P[][], o: CleanOptions = {}): { visible: P[][]; hidden: P[][] } {
  const eps = o.eps ?? 0.6;
  const minLen = o.minLength ?? 1.5;
  const step = 0.4;
  const maxSin = 0.12;
  const cell = 6;

  // Visible: drop repeats (draw each line once so anti-aliasing stays even).
  const vIndex = new SegIndex(cell);
  const vis: P[][] = [];
  for (const l of chain(visible).sort((a, b) => polyLength(b) - polyLength(a))) {
    const isStraight = l.length === 2;
    const parts = uncovered(l, vIndex, eps * 0.5, step, maxSin);
    const kept = parts.map((p) => simplify(p, 0.05)).filter((p) => polyLength(p) >= minLen);
    // Keep straight edges exact when nothing was removed.
    const add = isStraight && kept.length === 1 && Math.abs(polyLength(kept[0]) - polyLength(l)) < step ? [l] : kept;
    for (const p of add) { vis.push(p); vIndex.add(p); }
  }

  // Hidden: drop what lies under visible lines, then repeats of other hidden lines.
  const hIndex = new SegIndex(cell);
  const hid: P[][] = [];
  for (const l of chain(hidden).sort((a, b) => polyLength(b) - polyLength(a))) {
    for (const part of uncovered(l, vIndex, eps, step, maxSin)) {
      for (const p of uncovered(part, hIndex, eps, step, maxSin)) {
        const s = simplify(p, 0.05);
        if (polyLength(s) < minLen) continue;
        hid.push(s);
        hIndex.add(s);
      }
    }
  }
  return { visible: chain(vis), hidden: chain(hid) };
}
