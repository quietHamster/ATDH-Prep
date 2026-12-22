// Seeded random numbers for the Phase 4 generators (same algorithm as the prototype,
// mulberry32, so behaviour is familiar; streams are independent per item).
export interface Rng {
  f(): number;
  /** Integer in [a, b]. */
  int(a: number, b: number): number;
  /** Real in [a, b). */
  real(a: number, b: number): number;
  pick<T>(a: readonly T[]): T;
  shuffle<T>(a: readonly T[]): T[];
  chance(p: number): boolean;
}

function mulberry32(a: number) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashStr(s: string): number {
  let h = 2166136261;
  for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function rng(seed: number | string): Rng {
  const f = mulberry32(typeof seed === 'string' ? hashStr(seed) : seed);
  const r: Rng = {
    f,
    int: (a, b) => a + Math.floor(f() * (b - a + 1)),
    real: (a, b) => a + f() * (b - a),
    pick: (a) => a[Math.floor(f() * a.length)],
    shuffle: (a) => {
      const x = a.slice();
      for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
      return x;
    },
    chance: (p) => f() < p,
  };
  return r;
}

/** Round to a grid so generated sizes are tidy numbers. */
export const snap = (v: number, step = 1) => Math.round(v / step) * step;
