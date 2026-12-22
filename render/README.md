# render/

Official-style SVG drawing (Phase 3). Generators output data; this layer draws it.

| File | What it does |
|---|---|
| `style.ts` | `ADA_STYLE` tokens: thin black lines, dotted hidden lines, gray panels, gray shaded faces. One place to tune the look. |
| `lines.ts` | Clean-up in pixel space: chain pieces, drop hidden lines under visible ones, drop repeated lines, remove specks. |
| `svg.ts` | `figureSvg` (one drawing in a box, optional gray panel, fixed or fitted scale), `commonScale` (same scale for all choices), `drawingMarkup`. |
| `layouts.ts` | `orthoLayout`: View Recognition cross layout (Top upper left, Front lower left, End lower right), aligned views, optional hidden quadrant. |

Style is a look-alike of the ADA practice booklet only; nothing is copied from it.
Sample sheet: `npx vite-node scripts/render-samples.ts` writes `out/samples/index.html`.
Snapshot gate: `tests/sample-snapshots.test.ts` compares every sample SVG with
`tests/__snapshots__/samples/`. After a reviewed visual change, run `npx vitest run -u`.
