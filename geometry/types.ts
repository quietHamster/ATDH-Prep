// Plain-data types for the shared 3D engine.
// Generators describe solids and views with these types only (JSON-safe, no engine
// objects), so an item can be stored, compared and re-rendered from its data.
//
// World axes: X to the right, Y away from the viewer (depth), Z up.
// Front view looks along +Y, Top view looks down -Z, End view is the right side
// (looks along -X). Third-angle layout: Top above Front, End to the right of Front.

export type V2 = [number, number];
export type V3 = [number, number, number];

export type ProfilePlane = 'XY' | 'XZ' | 'YZ';

export type SolidSpec =
  /** Axis-aligned box from its minimum corner. */
  | { kind: 'box'; size: V3; at?: V3 }
  /**
   * Closed polygon extruded straight. Profile coordinates map to the plane's axes
   * (XY: x,y; XZ: x,z; YZ: y,z) and the solid runs along the remaining axis
   * (+Z, +Y, +X) from `offset` to `offset + depth`.
   */
  | { kind: 'extrude'; profile: V2[]; plane: ProfilePlane; depth: number; offset?: number }
  /** Closed (r, z) profile revolved a full turn around the Z axis. */
  | { kind: 'revolve'; profile: V2[] }
  | { kind: 'cylinder'; radius: number; height: number; base: V3; axis: V3 }
  /** Cone or truncated cone (one conical face, built by revolve). */
  | { kind: 'frustum'; r1: number; r2: number; height: number; base: V3; axis: V3 }
  | { kind: 'union'; parts: SolidSpec[] }
  | { kind: 'cut'; from: SolidSpec; remove: SolidSpec[] }
  | { kind: 'intersect'; parts: SolidSpec[] }
  /** Planar cut (bevel / angled cut): removes everything on the `normal` side of the plane. */
  | { kind: 'slice'; from: SolidSpec; point: V3; normal: V3 }
  | { kind: 'translate'; by: V3; solid: SolidSpec }
  | { kind: 'rotate'; deg: number; axis: V3; origin?: V3; solid: SolidSpec };

/** Standard orthographic views, or an oblique view from azimuth/elevation (degrees). */
export type ViewSpec =
  | 'top' | 'front' | 'end' | 'back' | 'left' | 'bottom'
  | { azimuth: number; elevation: number; roll?: number };

/** Which planar faces to shade (Spatial Relations): match by outward normal, optionally a point on the plane. */
export interface ShadeRule {
  faces: Array<{ normal: V3; point?: V3 }>;
}

export interface ProjectOptions {
  /** Also draw tangent (smooth) edges such as fillet boundaries. Default false. */
  smooth?: boolean;
  /** Draw hidden edges. Default true. */
  hidden?: boolean;
  /** Shade some planar faces (gray), clipped to the visible part of each face. */
  shade?: ShadeRule;
  /** Skip the 0.05 degree anti-slow-path tilt for standard views (tests only). */
  exact?: boolean;
}

/** One closed outline with optional holes, in drawing coordinates (y up). */
export type Region = V2[][];

/** A projected drawing in model units, y up. Pure data; the renderer turns it into SVG. */
export interface Drawing {
  visible: V2[][];
  hidden: V2[][];
  /** Visible parts of shaded faces. */
  fills: Region[];
  /** Optional regions painted white under the fills (unshaded faces on a gray panel). */
  paper?: Region[];
  bounds: { minX: number; minY: number; maxX: number; maxY: number };
}
