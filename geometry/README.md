# geometry/

Shared 3D engine (Phase 3). Plain data in, plain 2D drawings out:

    SolidSpec (JSON) --buildSolid--> OpenCascade solid --projectSolid(view)--> Drawing {visible, hidden, fills}

| File | What it does |
|---|---|
| `types.ts` | `SolidSpec`, `ViewSpec`, `ShadeRule`, `Drawing`. World: X right, Y depth, Z up. |
| `build.ts` | SolidSpec -> replicad solid: box, extrude (XY/XZ/YZ profile), revolve, cylinder, frustum, union, cut, intersect, slice (bevel / angled cut), translate, rotate. |
| `views.ts` | Camera frames: top, front, end (right side), back, left, bottom, or `{azimuth, elevation, roll}`. Standard views get the 0.05 degree tilt. |
| `project.ts` | Our HLR wrapper (`HLRBRep_Algo`): sharp edges + curved silhouettes, tangent edges off, hidden edges optional. |
| `shade.ts` | Gray faces clipped to their visible part (Spatial Relations) and exact outer silhouettes (Apertures openings). |
| `engine.ts` / `node.ts` | Load the WASM once (browser: Vite `?url`; Node: from node_modules). |
| `index.ts` | Public API, plus `drawViews` (build once, draw Top/Front/End) and `outlineOf`. |
| `samples/` | Original sample solids and the sample sheet (tests, `scripts/render-samples.ts`, `ui/gallery.html`). |

Rules (from Phase 1, now built in):
- Round tapered shapes use `revolve()` (`frustum`, `revolve`), never a loft of two circles.
- Standard views are tilted 0.05 degrees: exact axis alignment hits a slow HLR path.
- Tangent (fillet boundary) edges are off unless `smooth: true`.
- Hidden lines under visible ones are removed in `render/lines.ts`.

Not yet measured: WASM start-up inside WebView2 on Windows. Run `npm run dev`, open
`http://localhost:5173/gallery.html` (or the app window via `npm run app:dev`, then go to
`/gallery.html`): the first line shows engine start-up time. Node on Linux: about 190 ms.

`phase1-reference/` keeps the Phase 1 test unchanged.
