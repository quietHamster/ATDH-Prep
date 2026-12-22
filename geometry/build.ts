// SolidSpec (plain data) -> replicad solid.
import * as R from 'replicad';
import type { SolidSpec, V2, V3 } from './types';
import { cross, dot, len, norm } from './vec';

type Solid = R.Shape3D;

/** Big enough to act as a half-space for any figure in the app (figures are ~10 to 200 units). */
const HALF_SPACE = 2000;

/** Rotation (deg, axis) that turns +Z into `dir`. */
function rotationFromZ(dir: V3): { deg: number; axis: V3 } | null {
  const d = norm(dir);
  const ax = cross([0, 0, 1], d);
  const s = len(ax);
  const c = dot([0, 0, 1], d);
  if (s < 1e-12) return c > 0 ? null : { deg: 180, axis: [1, 0, 0] };
  return { deg: (Math.atan2(s, c) * 180) / Math.PI, axis: ax };
}

function orientZTo(shape: Solid, dir: V3, base: V3): Solid {
  const r = rotationFromZ(dir);
  let s = shape;
  if (r) s = s.rotate(r.deg, [0, 0, 0], r.axis) as Solid;
  return s.translate(base) as Solid;
}

function polygonDrawing(profile: V2[]) {
  if (profile.length < 3) throw new Error('profile needs at least 3 points');
  let pen = R.draw(profile[0]);
  for (const p of profile.slice(1)) pen = pen.lineTo(p);
  return pen.close();
}

function extrude(profile: V2[], plane: 'XY' | 'XZ' | 'YZ', depth: number, offset: number): Solid {
  // Build on XY along +Z, then rotate so the profile axes land on the requested plane.
  let s = polygonDrawing(profile).sketchOnPlane('XY', offset).extrude(depth) as Solid;
  if (plane === 'XZ') {
    // +90 deg about X: (x, y, z) -> (x, -z, y). Profile y -> world z; extrusion -> -Y, so mirror the depth range.
    s = s.rotate(90, [0, 0, 0], [1, 0, 0]) as Solid;
    s = s.translate([0, 2 * offset + depth, 0]) as Solid;
  } else if (plane === 'YZ') {
    // 120 deg about (1,1,1): x -> y, y -> z, z -> x.
    s = s.rotate(120, [0, 0, 0], [1, 1, 1]) as Solid;
  }
  return s;
}

function revolveProfile(profile: V2[]): Solid {
  // (r, z) drawn on the XZ plane and revolved about Z: one face per profile segment,
  // so cones stay a single conical face (lofted circles split them and confuse HLR).
  return polygonDrawing(profile).sketchOnPlane('XZ').revolve() as Solid;
}

export function buildSolid(spec: SolidSpec): Solid {
  switch (spec.kind) {
    case 'box': {
      const [x, y, z] = spec.at ?? [0, 0, 0];
      return R.makeBox([x, y, z], [x + spec.size[0], y + spec.size[1], z + spec.size[2]]) as Solid;
    }
    case 'extrude':
      return extrude(spec.profile, spec.plane, spec.depth, spec.offset ?? 0);
    case 'revolve':
      return revolveProfile(spec.profile);
    case 'cylinder':
      return R.makeCylinder(spec.radius, spec.height, spec.base, norm(spec.axis)) as Solid;
    case 'frustum': {
      const prof: V2[] = [[0, 0], [spec.r1, 0], [spec.r2, spec.height], [0, spec.height]];
      if (spec.r2 <= 1e-9) prof.splice(2, 2, [0, spec.height]);
      if (spec.r1 <= 1e-9) prof.splice(0, 2, [0, 0]);
      return orientZTo(revolveProfile(prof), spec.axis, spec.base);
    }
    case 'union': {
      const [first, ...rest] = spec.parts.map(buildSolid);
      return rest.reduce((acc, p) => acc.fuse(p) as Solid, first);
    }
    case 'cut':
      return spec.remove.map(buildSolid).reduce((acc, p) => acc.cut(p) as Solid, buildSolid(spec.from));
    case 'intersect': {
      const [first, ...rest] = spec.parts.map(buildSolid);
      return rest.reduce((acc, p) => acc.intersect(p) as Solid, first);
    }
    case 'slice': {
      const L = HALF_SPACE;
      const half = R.makeBox([-L, -L, 0], [L, L, L]) as Solid;
      return buildSolid(spec.from).cut(orientZTo(half, spec.normal, spec.point)) as Solid;
    }
    case 'translate':
      return buildSolid(spec.solid).translate(spec.by) as Solid;
    case 'rotate':
      return buildSolid(spec.solid).rotate(spec.deg, spec.origin ?? [0, 0, 0], norm(spec.axis)) as Solid;
  }
}
