# Dolphin Preparation, Phase 1: replicad engine test

Self-contained test of replicad 1.2.2 + replicad-opencascadejs 1.2.1 (OpenCascade WASM) in Node 22.
All test solids are original shapes made for this test. Nothing comes from the ADA sample PDF.

## Run

    npm install
    node engine-test.mjs            # writes out/*.svg and out/report.json
    node engine-test.mjs --smooth   # also draw tangent (fillet boundary) edges
    node engine-test.mjs --exact    # exact axis-aligned cameras (shows the slow path)
    node stress-test.mjs 60 12345   # 60 random tapered solids with holes, 4 views each

## Test parts

- A: tapered block (rectangular frustum) with a vertical through hole.
- B: rounded-corner plate, conical boss, vertical hole down the axis, horizontal cross hole through the cone.
- C: angled wedge with a front-to-back through hole.

Views: Top, Front, End (third-angle) and one oblique. Visible edges solid, hidden edges dotted.

## How projection works

`projectHLR()` calls OpenCascade's exact B-rep hidden-line removal (`HLRBRep_Algo`, the same algorithm
replicad's `drawProjection` uses) and keeps sharp edges plus silhouettes of curved faces.
Tangent edges (fillet boundaries) are off by default. Edges are written straight to SVG:
lines exact, curves sampled at about 0.4 mm.

## Findings

1. Seam defect with lofted cones: a ruled loft of two circles makes the cone from two half faces.
   Where a boolean cut hit that split line, HLR drew a false visible line and took 8 s.
   Fix: build round tapered shapes with `revolve()` (one conical face).
2. Axis-aligned slow path: when a hole axis is exactly parallel to the line of sight, HLR took 7.1 s
   and split one circle into about 750 pieces. Tilting the camera by 0.05 degrees gives the same
   drawing in 32 ms. All orthographic views use this tilt.
3. Coincident edges: where a hidden edge lies exactly under a visible one, both are emitted. The visible
   line covers it, so the image is correct, but the renderer in Phase 3 should drop hidden segments that
   overlap visible ones before styling.

## Numbers (this Linux container, Node 22)

- WASM init: about 150 ms. Build a part: 15 to 240 ms. HLR per view after the fixes: 1 to 30 ms.
- Stress test: 60 random solids, 240 projections, 0 failures, median 7.8 ms, p95 28 ms, max 63 ms.
- Size: replicad_single.wasm 22.9 MB raw (7.2 MB gzip), replicad.js 0.7 MB (0.15 MB gzip).
