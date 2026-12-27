# Third-party notices

Dolphin Preparation includes or depends on the open-source components below. Each keeps its own
license. Full license texts are in each package's folder under `node_modules/` or in the
Rust crate sources (`cargo` registry) after `npm ci` and `cargo build`.

## Shipped in the app (JavaScript / WebAssembly)

| Component | Version | License |
|---|---|---|
| [replicad-opencascadejs](https://github.com/sgenoud/replicad) (OpenCascade Technology compiled to WebAssembly) | 1.2.1 | **LGPL-2.1** (OpenCascade: LGPL-2.1 with the Open CASCADE exception) |
| [replicad](https://github.com/sgenoud/replicad) | 1.2.2 | MIT |
| [opentype.js](https://github.com/opentypejs/opentype.js) (via replicad) | 2.0.0 | MIT |
| [@tauri-apps/api](https://github.com/tauri-apps/tauri) | 2.13.0 | Apache-2.0 OR MIT |
| [polygon-clipping](https://github.com/mfogel/polygon-clipping) | 0.15.7 | MIT |
| [splaytree](https://github.com/w8r/splay-tree) | 3.2.4 | MIT |
| [flatbush](https://github.com/mourner/flatbush) | 4.10.0 | ISC |
| [robust-predicates](https://github.com/mourner/robust-predicates) | 3.0.3 | Unlicense |

### OpenCascade (LGPL-2.1)

The OpenCascade engine is shipped unmodified as a separate WebAssembly file
(`assets/replicad_single-*.wasm` inside the app) and loaded at run time, so it can be replaced
with a compatible build. Its source code is available from
https://github.com/Open-Cascade-SAS/OCCT and the WebAssembly build scripts from
https://github.com/sgenoud/replicad. The LGPL-2.1 text is in
`node_modules/replicad-opencascadejs/LICENSE`. If you distribute built installers, include
this notice and the LGPL-2.1 text with them.

## Shipped in the app (Rust)

About 400 crates, almost all under MIT and/or Apache-2.0. Others:

| Component | License |
|---|---|
| SQLite (bundled by `libsqlite3-sys`) | Public domain |
| `cssparser`, `selectors`, `dtoa-short`, `option-ext` (via Tauri) | MPL-2.0 (used unmodified) |
| ICU4X crates (`icu_*`, `zerovec`, `yoke`, ...) | Unicode-3.0 |
| `zlib-rs`, `foldhash` | Zlib |
| `alloc-no-stdlib`, `alloc-stdlib` | BSD-3-Clause |
| `libloading` | ISC |

Generate a complete list with `cargo install cargo-about` and `cargo about generate`, or
`cargo metadata` in `src-tauri`.

## Installed by the setup program if missing

Microsoft Edge WebView2 Runtime, through Microsoft's bootstrapper, under Microsoft's own
license terms. It is not part of this repository.

## Development only (not shipped)

Vite (MIT), Vitest (MIT), TypeScript (Apache-2.0), jsdom (MIT), @tauri-apps/cli
(Apache-2.0 OR MIT), and their dependencies.

## Content

All passages, questions, explanations and figures were written for this project. Biology and
Chemistry explanations name a chapter of the free OpenStax *Biology 2e* and *Chemistry 2e*
textbooks (https://openstax.org, CC BY 4.0) as suggested reading, by chapter number and title
only. OpenStax is a trademark of Rice University and does not endorse this project.
"ADA", "ATDH" and "Admission Test for Dental Hygiene" belong to the American Dental
Association and are used only to identify the test. This project is not affiliated with or
endorsed by the ADA.
