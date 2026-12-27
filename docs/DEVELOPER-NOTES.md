# Dolphin Preparation: developer notes

Notes for anyone changing the code or the question banks. For building and the release
check see [BUILDING.md](BUILDING.md); for what the app stores see [PRIVACY.md](PRIVACY.md).

Build history: Perceptual Ability (app 0.2.0 to 0.5.0), Biology and General Chemistry
(0.6.0), Reading Comprehension (0.7.0), Language Usage (0.8.0), Quantitative Reasoning
(0.9.0), open-source preparation (0.9.1), new app name (0.9.2).

## Layout

| Folder | What is in it |
|---|---|
| `core/` | Item contract (`items.ts`), test settings, generators. `core/prototype/generators.js` is the prototype, byte for byte (kept so saved history resolves). |
| `core/pat/` | Generators + answer checkers: `view-recognition.ts` (+ `part-model.ts`), `apertures.ts`, `spatial.ts` (Phase 4); `angles.ts`, `paper.ts`, `cubes.ts` (Phase 5); `ids.ts` (item ids, levels), `registry.ts` (id -> item, all versions), `rules.ts` (instructions). |
| `geometry/` | Shared 3D engine (replicad / OpenCascade): solid specs, views, hidden-line projection, face shading, silhouettes. |
| `render/` | Official-style SVG: line clean-up, dotted hidden lines, gray panels, Top/Front/End layout. |
| `ui/` | The page: prototype UI plus saving, My Progress, Export and Uninstall. `item-worker.ts` draws every generated item in a Web Worker (engine WASM loads there, only View Recognition and Apertures wait for it); `item-source.ts` caches them. |
| `src-tauri/` | Rust shell: SQLite (`src/db.rs`), commands (`src/lib.rs`), NSIS hooks (`windows/`). |
| `core/progress.ts` | Dashboard numbers (pure): counting rules, per-subtest accuracy and seconds, score trend, missed list. |
| `ui/dashboard.ts` | My Progress dashboard and the Review page (retries saved to `reviews`). |
| `core/sci/` | Module 2: `topics.ts` (ATDH outline, Full Test mix), `types.ts` (question format and authoring rules), `bank/bio.ts`, `bank/chem.ts` (written questions), `chem-gen.ts` (calculation templates), `elements.ts` (periodic table, molar masses), `registry.ts` (ids, sets, forms). |
| `core/sections.ts` | Which section a subtest or topic belongs to; 45 s / 60 s targets. |
| `ui/sci-tools.ts` | Calculator (Chemistry and Quantitative) and pop-up periodic table. |
| `core/rc/` | Reading Comprehension: passages and questions in `bank/` (compact format in `author.ts`), topics and question types. `ui/rc-tools.ts` has the highlighter. Ids: `rc.v1.p01.q3`. |
| `core/sci/bank/lu*` | Language Usage bank (6 topics, 300 questions). Ids: `lu.v1.gram-014`. |
| `core/sci/bank/qr*`, `core/sci/qr-*.ts` | Quantitative Reasoning bank (240 written), 20 generated question types, tables and graphs. Ids: `qr.v1.word-031`, `qr.v1.gen-mix.L2.s5.q3`. |
| `tests/` | Vitest: prototype parity, item ids, session recorder, engine, renderer, sample snapshots. Rust tests live in `src-tauri/src/db.rs`. |
| `scripts/check-clean.ps1` | Release check: confirms nothing is left after uninstall. |

## Commands

    npm ci                      # install JS tools
    npm test                    # TypeScript tests
    cd src-tauri && cargo test  # SQLite and CSV tests
    npm run review:sheets       # 20-item review sheets per subtest -> out/review/*.html
    npm run review:science      # science, Language Usage and Quantitative review sheets -> out/review/*.html
    npm run review:reading      # Reading Comprehension review and spot-check sheets
    npm run sweep               # 720-item robustness sweep (all six subtests) (no failures, answer spread, timings)
    npm run app:dev             # run the app with live reload (dev gallery: /gallery.html)
    npm run dev                 # browser preview; /?demo#data loads made-up history (dev only)
    npm run demo:history        # regenerate ui/dev/demo-history.json
    npm run app:build           # build the Windows installer (on Windows)

Full Windows steps and the release check: [BUILDING.md](BUILDING.md).

## Data

- Database: `%APPDATA%\com.dolphinpreparation.atdh\dolphin-preparation-atdh.sqlite3`
- Tables: `sessions`, `attempts`, `settings`, `reviews` (retries from Review; schema v2, app 0.5.0; never counted in scores). Schema version in `PRAGMA user_version`.
- Migrations run on every start (`src-tauri/src/db.rs`). Never edit a shipped migration; add a new one.
- Item ids are `generator.version.seed`. Prototype: `aper.proto1.s12.q3` (set 12, question 3).
  Phase 4-5: `view.v1.L2.s12.q3` (View Recognition, generator v1, level 2, set 12, question 3).
  Cube Counting: `cubes.v1.L2.s12.f3.q2of3` (figure 3 of the set, question 2 of 3 on that figure).
  The id rebuilds the exact item (`core/pat/registry.ts` `resolveItem`). Full Test forms use set number + 1000.
- Difficulty: drills offer Mixed (questions 1-5 level 1, 6-10 level 2, 11-15 level 3), or one level.
  The Full Test uses the Mixed curve. The chosen level is saved in `settings` (`drill_level`).
- Rebuilding a generator: add `v2` next to `v1` in `registry.ts`, point `ids.ts` CURRENT at it, keep `v1`.
- CSV export: My Progress > Export, one row per answered item, opens in Excel.

## Science questions (Module 2)

- ADA's outline (2024 Candidate Guide, 2026 User's Guide): Biology 30 items / 30 min,
  General Chemistry 30 items / 30 min, four choices each; calculator and periodic table in
  Chemistry. ADA does not publish per-topic counts; `FULL_TEST_MIX` is our estimate.
- Ids: written `bio.v1.cell-003`, generated `chem.v1.gen-gas.L2.s12.q3`. Topics are saved as
  the attempt's `subtest` (`bio-cell`, `chem-ab`, ...); an all-topics drill session is saved
  with subtest `bio-all` / `chem-all`.
- Writing a question: add it to `core/sci/bank/*.ts` with a new key, the right answer, three
  wrong answers each with its reason, the place of the right answer (`pos`, or `sorted` for
  numbers), a level and an OpenStax chapter. `npm test` checks the format and the A-D spread.
  Never change a shipped question's key, right answer or `pos`; retire it and add a new key.
- Sets walk through a topic's pool before repeating; calculation templates fill any gap.
- `npm run review:science` writes `out/review/biology.html` and `chemistry.html`.

## Dashboard rules (core/progress.ts)

- Full Test: every question counts, a blank counts as missed. Drill: only answered questions
  count (a blank drill question was skipped).
- Seconds per question come from the saved per-question time; gaps over 10 minutes are left out.
- A missed question is **fixed** once it is answered right later (retry or practice); a wrong
  retry puts it back on the list. Retries never change scores.
- Full Test difficulty: fixed Mixed curve (questions 1-5 level 1, 6-10 level 2, 11-15 level 3
  per subtest), kept on purpose for one student; adaptive difficulty was not added.
