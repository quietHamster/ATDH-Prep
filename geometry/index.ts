// Shared 3D engine: plain-data solids and views in, plain 2D drawings out.
export * from './types';
export { initEngine } from './engine';
export { buildSolid } from './build';
export { projectSolid } from './project';
export { frameFor, TILT_DEG } from './views';
import type * as R from 'replicad';
import type { Drawing, ProjectOptions, SolidSpec, V2, ViewSpec } from './types';
import { buildSolid } from './build';
import { projectSolid } from './project';
import { silhouette } from './shade';
import { frameFor } from './views';

/** Build once, draw several views (e.g. Top/Front/End for View Recognition). */
export function drawViews<K extends string>(spec: SolidSpec, views: Record<K, ViewSpec>, opts: ProjectOptions = {}): Record<K, Drawing> {
  const shape = buildSolid(spec);
  try {
    const out = {} as Record<K, Drawing>;
    for (const k of Object.keys(views) as K[]) out[k] = projectSolid(shape, views[k], opts);
    return out;
  } finally {
    shape.delete();
  }
}

export function drawSolid(spec: SolidSpec, view: ViewSpec, opts: ProjectOptions = {}): Drawing {
  return drawViews(spec, { v: view }, opts).v;
}

/** Outline of a built solid along a view (aperture shapes). */
export function outlineOf(shape: R.Shape3D, view: ViewSpec): V2[][] {
  return silhouette(shape, frameFor(view));
}
