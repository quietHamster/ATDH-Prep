# Dolphin Preparation - Practice for the ATDH

A free, offline Windows practice app for the **Admission Test for Dental Hygiene (ATDH)**.
It covers all six ATDH sections with original practice questions, timed Full Tests, a
progress dashboard and a review list of missed questions.

> Dolphin Preparation is an independent study tool. It is **not affiliated with, endorsed by, or
> sponsored by the American Dental Association (ADA)**. See the [Disclaimer](#disclaimer).

## What is in it

| Section | Practice | Full Test |
|---|---|---|
| Reading Comprehension | 30 original science passages, 240 questions, highlighter | 5 passages, 40 questions, 50 minutes |
| Language Usage | 300 questions in 6 topics | 40 questions, 30 minutes |
| Quantitative Reasoning | 240 written questions + 20 question types with new numbers every set, calculator | 40 questions, 45 minutes |
| Perceptual Ability | 6 subtests drawn by a 3D engine (Apertures, View Recognition, Angle Ranking, Paper Folding, Cube Counting, Spatial Relations), 3 difficulty levels, endless sets | 90 questions at the ATDH pace |
| Biology | 300 questions in 5 topics | 30 questions, 30 minutes |
| General Chemistry | 200 questions + 5 calculation types, calculator, periodic table | 30 questions, 30 minutes |

Every question explains the right answer and why each wrong choice is wrong.
**My Progress** shows accuracy and time per question against the ATDH pace, and
**Review** redraws every missed question for a retry.

## Privacy

Dolphin Preparation has **no accounts, no network features, no telemetry, no analytics, no crash
reporting and no auto-update**. Practice results are saved only in a small SQLite file on
the student's own computer and are deleted on uninstall unless the student chooses to keep
them. See [docs/PRIVACY.md](docs/PRIVACY.md) for exactly what is stored.

## Download and install

For convenience, a ready-made Windows installer (`Dolphin Preparation - Practice for the ATDH_<version>_x64-setup.exe`) is
attached to each version on the [Releases](../../releases) page, so you can install the app
without building it. Windows 10 or 11, 64-bit, no admin rights needed. The installer is not
code-signed, so Windows SmartScreen may warn you: choose **More info > Run anyway**.
See the [User Guide](docs/USER-GUIDE.md) for installing, using and uninstalling the app.

You can also build the installer yourself from this source (below).

## Build from source

You need Windows with the Microsoft C++ Build Tools, Rust 1.94+ and Node.js 22.12+.
Run these in the folder that holds `package.json` (the repo root, or the `app` folder of a
source zip):

    npm ci
    npm test
    cd src-tauri ; cargo test ; cd ..
    npm run app:build

The installer appears in `src-tauri\target\release\bundle\nsis\`. Full steps, the release
check and troubleshooting are in [docs/BUILDING.md](docs/BUILDING.md).

## Tech stack

- [Tauri 2](https://tauri.app) desktop shell (Rust) with Microsoft WebView2
- TypeScript UI built with Vite, tested with Vitest
- SQLite through `rusqlite` (compiled in, no separate install)
- 3D figures drawn on the student's PC with [replicad](https://replicad.xyz) and
  OpenCascade compiled to WebAssembly

## Project layout

| Folder | What is in it |
|---|---|
| `core/` | Question generators, question banks, scoring and dashboard rules |
| `geometry/`, `render/` | 3D engine and line-drawing renderer for Perceptual Ability figures |
| `ui/` | The app page, dashboard, review, calculator, periodic table, highlighter |
| `src-tauri/` | Rust shell: SQLite, CSV export, NSIS installer hooks |
| `tests/` | Vitest tests (Rust tests live in `src-tauri/src/db.rs`) |
| `scripts/` | Release check script and dev-only review-sheet generators |
| `docs/` | User guide, build guide, publishing guide, privacy notes, developer notes |

Developer notes (item ids, database migrations, authoring rules for new questions):
[docs/DEVELOPER-NOTES.md](docs/DEVELOPER-NOTES.md).

## Contributing

Corrections to questions are welcome. Each question shows its id in Review (for example
`bio.v1.cell-012`). Please open an issue with the id, what is wrong and a source. Never
submit questions copied from ADA materials, prep books or other copyrighted sources.

## Disclaimer

- **Use at your own risk.** Dolphin Preparation is provided "as is", without warranty of any kind, as
  stated in the [MIT License](LICENSE). The authors are not responsible for test results,
  admission decisions, data loss or any other outcome of using it.
- **Not from the ADA.** All passages, questions, explanations and figures were written for
  this project. None of the content comes from the American Dental Association (ADA), its
  sample tests or its candidate guides, and the ADA has not reviewed or endorsed it. "ADA",
  "ATDH" and "Admission Test for Dental Hygiene" are used only to name the test this app helps
  with.
- **Practice only.** Question style, timing and scoring are close to the real test but are
  not official. Always check the current ADA candidate guide for the official rules.
- Questions can contain mistakes. If you find one, please open an issue with the question id.

## License

[MIT](LICENSE), covering the code and the original question banks. Third-party components
keep their own licenses, listed in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)
(the OpenCascade engine is LGPL-2.1).
