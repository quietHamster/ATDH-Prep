// Camera frames for orthographic projection. dir points from the object toward the viewer.
import type { V3, ViewSpec } from './types';
import { cross, dot, norm, scale, sub } from './vec';

export interface Frame {
  /** Toward the viewer. Larger dot(p, dir) = closer. */
  dir: V3;
  /** Image right. */
  x: V3;
  /** Image up (= dir x x). */
  y: V3;
}

/**
 * Exact axis-aligned views hit a slow OpenCascade HLR path when a hole axis is parallel
 * to the line of sight (Phase 1: 7 s vs 30 ms). A 0.05 degree tilt gives the same drawing.
 */
export const TILT_DEG = 0.05;

const STANDARD: Record<Exclude<ViewSpec, object>, { dir: V3; x: V3 }> = {
  top: { dir: [0, 0, 1], x: [1, 0, 0] },
  front: { dir: [0, -1, 0], x: [1, 0, 0] },
  end: { dir: [1, 0, 0], x: [0, 1, 0] },
  back: { dir: [0, 1, 0], x: [-1, 0, 0] },
  left: { dir: [-1, 0, 0], x: [0, -1, 0] },
  bottom: { dir: [0, 0, -1], x: [1, 0, 0] },
};

export function frameFor(view: ViewSpec, exact = false): Frame {
  let dir: V3;
  let xHint: V3;
  if (typeof view === 'string') {
    const s = STANDARD[view];
    const t = exact ? 0 : Math.tan((TILT_DEG * Math.PI) / 180);
    // Tilt the same way for every view: a small nudge along both other axes.
    dir = s.dir.map((c) => (c === 0 ? t : c)) as V3;
    xHint = s.x;
  } else {
    const az = (view.azimuth * Math.PI) / 180;
    const el = (view.elevation * Math.PI) / 180;
    // azimuth 0 = front, positive azimuth swings the camera to the right (toward +X).
    dir = [Math.cos(el) * Math.sin(az), -Math.cos(el) * Math.cos(az), Math.sin(el)];
    xHint = Math.abs(dir[2]) > 0.999 ? [1, 0, 0] : cross([0, 0, 1], dir);
    if (view.roll) {
      const r = (view.roll * Math.PI) / 180;
      const x0 = norm(xHint);
      const y0 = cross(norm(dir), x0);
      xHint = [0, 1, 2].map((i) => x0[i] * Math.cos(r) + y0[i] * Math.sin(r)) as V3;
    }
  }
  dir = norm(dir);
  // Same orthogonalisation as gp_Ax2(P, N, Vx): X = N x (Vx x N).
  const x = norm(sub(xHint, scale(dir, dot(xHint, dir))));
  const y = cross(dir, x);
  return { dir, x, y };
}
