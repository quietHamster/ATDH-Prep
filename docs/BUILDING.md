# Building Dolphin Preparation and running the release check

This guide replaces the earlier per-phase `WINDOWS-BUILD-AND-RELEASE-CHECK.md` files and
`SETUP-REQUIREMENTS.md`. It is current for app version **0.9.2**.

There are two kinds of machine:

| Machine | What it does | What it needs |
|---|---|---|
| **Student PC** | Installs and uses the app | Windows 10 or 11 (64-bit). WebView2 (already part of Windows). Nothing else. |
| **Build PC** | Turns the source into `Dolphin Preparation - Practice for the ATDH_0.9.2_x64-setup.exe` | C++ Build Tools, Rust, Node.js, internet for the first build |

Build once, then copy the single setup `.exe` to any student PC.
About 45 minutes the first time (mostly installing tools), about 15 minutes after that.

---

## 1. Build PC requirements

| Item | Requirement |
|---|---|
| OS | Windows 10 or 11, 64-bit (x64) |
| Account | Admin rights once, to install the C++ Build Tools |
| Disk | About 15 GB free (Build Tools 6 to 8 GB, Rust 1.5 GB, `node_modules` 0.5 GB, Rust build folder 2 to 4 GB) |
| RAM | 8 GB minimum, 16 GB recommended (the release build uses LTO) |
| Internet | For tool installs, `npm ci`, the first `cargo` build, and Tauri's first download of NSIS |

### Tools, in this order

| # | Tool | Version | Why |
|---|---|---|---|
| 1 | **Microsoft C++ Build Tools 2022** with **Desktop development with C++** (MSVC v143 + Windows SDK) | 17.x | Linker and Windows SDK for Rust |
| 2 | **Rust** via rustup, host `x86_64-pc-windows-msvc` | **1.94 or newer** (tested 1.97.0) | Tauri shell and SQLite |
| 3 | **Node.js LTS** | **22.12 or newer** (tested 22.23.5), npm 10 | UI build and tests (Vite 7, Vitest 5) |
| 4 | Git (optional) | any | Version history |

NSIS (the installer maker) and the Tauri CLI download themselves (`npm ci` and the first
build). WiX is not used.

**C++ Build Tools, one command** (PowerShell; accept the UAC prompt; restart Windows after):

    winget install Microsoft.VisualStudio.2022.BuildTools --override "--wait --passive --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended"

Without winget: download https://aka.ms/vs/17/release/vs_BuildTools.exe, tick
**Desktop development with C++** (keep MSVC v143 and a Windows 11 SDK ticked), install, restart.

**Rust**: run `rustup-init.exe` from https://rustup.rs and accept the defaults. If Rust is
already installed: `rustup update stable`.

**Node.js**: install the 22 LTS `.msi` from https://nodejs.org (defaults are fine).

### Verify (in a new PowerShell window)

| Command | Expected |
|---|---|
| `rustc -V` | 1.94.0 or newer |
| `rustup show` | default host `x86_64-pc-windows-msvc`, toolchain `stable-x86_64-pc-windows-msvc` |
| `node -v` | v22.12.0 or newer |
| `npm -v` | 10.x |

---

## 2. Build

Put the source in a **short path with no spaces** outside OneDrive, for example
`C:\dev\dolphin-preparation-atdh`.

- **From the source zip:** unzip it into `C:\dev\dolphin-preparation-atdh`. The zip holds one folder,
  `app`, so the project folder is `C:\dev\dolphin-preparation-atdh\app`.
- **From git:** `git clone <repo-url> C:\dev\dolphin-preparation-atdh\app`.

Every command in this guide runs in that project folder, the one that holds
`package.json` (`npm ci` fails with `EUSAGE` anywhere else):

    cd C:\dev\dolphin-preparation-atdh\app
    npm ci
    npm test
    cd src-tauri ; cargo test ; cd ..
    npm run app:build

Expected:

- `npm ci` installs exactly the versions in `package-lock.json`.
- `npm test`: all tests pass (2,667 in 0.9.2, about 20 s).
- `cargo test`: 10 tests pass (SQLite, CSV export, database upgrades).
- `npm run app:build` ends with
  `src-tauri\target\release\bundle\nsis\Dolphin Preparation - Practice for the ATDH_0.9.2_x64-setup.exe`.
  The first build compiles about 400 crates and takes 5 to 10 minutes.

Other commands:

    npm run app:dev           # run the app with live reload
    npm run dev               # browser preview; /?demo#data loads made-up history (dev only)
    npm run review:sheets     # Perceptual Ability review sheets -> out/review/
    npm run review:science    # Biology, Chemistry, Language Usage, Quantitative review sheets
    npm run review:reading    # Reading Comprehension review and spot-check sheets
    npm run sweep             # 720-item Perceptual Ability robustness sweep (about 2 minutes)
    npm audit                 # should report 0 vulnerabilities
    cargo audit               # (in src-tauri, needs `cargo install cargo-audit`) should report 0

### Version number

Keep the version the same in `package.json`, `src-tauri/Cargo.toml` and
`src-tauri/tauri.conf.json`. The installer only upgrades cleanly when the version goes up.

### Main dependency versions (from the lock files)

| Package | Version | Role |
|---|---|---|
| `@tauri-apps/cli` (pinned) / `tauri` | 2.13.1 | App shell and build tool |
| `tauri-plugin-dialog` | 2.9.0 | Save and message dialogs (sets the Rust 1.94 minimum) |
| `rusqlite` (bundled SQLite) | 0.44.0 (libsqlite3-sys 0.41.0) | Saved progress |
| `replicad` / `replicad-opencascadejs` | 1.2.2 / 1.2.1 | 3D engine (OpenCascade WASM, about 23 MB) |
| `polygon-clipping` | 0.15.7 | Figure outlines and shading |
| `vite` / `typescript` / `vitest` | 7.3.8 / 5.9.3 / 5.1.2 | Build, type check, tests |

Release profile: `opt-level = "s"`, `lto = true`, `codegen-units = 1`, `strip = true`,
`panic = "abort"`. Installer: NSIS only, per-user (`currentUser`, no admin), WebView2
installed by the Microsoft bootstrapper only if it is missing.

---

## 3. Release check (before every hand-over)

Use a normal Windows account (not admin). Keep a PowerShell window open in the project folder (`C:\dev\dolphin-preparation-atdh\app`, the one with `package.json`) for the check script.

**A. Install**
1. Double-click the setup `.exe`. SmartScreen warns because the build is not code-signed:
   **More info > Run anyway**.
2. Expect **no admin (UAC) prompt**. Keep the default folder (`%LOCALAPPDATA%\Dolphin Preparation - Practice for the ATDH`).
3. Finish with "Run Dolphin Preparation - Practice for the ATDH" ticked. The app opens.

**B. Use every section** (a few questions each is enough)
1. **Reading Comprehension > Passage drill**: highlight a few words, grade the passage.
2. **Language Usage**, **Quantitative**, **Biology**, **General Chemistry > Drill by topic**:
   grade one set each. Open the Calculator in Quantitative and Chemistry, and the Periodic
   table in Chemistry.
3. **Perceptual Ability**: open View Recognition and Apertures (figures draw one by one in a
   few seconds), then Cube Counting and Paper Folding (almost instant). Grade one set.
4. Start and submit one **Full Test** in any section.
5. Under each score you should see "Saved to My Progress."
6. **My Progress**: switch between sections; tiles, table and trend chart fill in.
7. **Review**: missed questions are redrawn; **Try again** marks a right answer as Fixed.
8. **Export my progress (CSV)**: save to Documents and open in Excel, one row per question.
9. Close and reopen the app: history is still there and the last section is remembered.

**C. Upgrade keeps history** (when a student already has an older version)
Run the new setup over the old install. Open **My Progress**: every old session is still
there. Upgrades always keep data, whatever the uninstaller checkbox shows.
This applies from version 0.9.2. Older versions used a different name and data folder, so they stay
installed as a separate app and must be uninstalled by hand.

**D. Uninstall from Windows Settings**
1. Settings > Apps > Installed apps > Dolphin Preparation - Practice for the ATDH > Uninstall.
2. The box **"Keep my saved progress on this computer"** is unticked. Leave it.
3. Answer **Yes** to "export your progress first", save the file.
4. When it finishes, run:

       powershell -ExecutionPolicy Bypass -File scripts\check-clean.ps1

   Every line should say **gone**, ending with "Clean: nothing from Dolphin Preparation is left."
   The exported CSV is still in Documents.

**E. Uninstall from inside the app**
Install again, grade one set, then **My Progress > Uninstall... > Export my progress first >
Uninstall now**. The uninstaller should not ask about exporting again. Run
`check-clean.ps1`: clean.

**F. Keep box** (once per release that touches the installer)
Uninstall with "Keep my saved progress" ticked: `check-clean.ps1` shows only the saved
progress folder (and maybe the WebView2 cache). Install again: history is back.

Silent uninstall for scripts: `uninstall.exe /S` deletes progress, `uninstall.exe /S /KEEPDATA`
keeps it. The uninstaller never touches the shared Microsoft WebView2 runtime.

---

## 4. Where the app writes

| What | Location |
|---|---|
| App files | `%LOCALAPPDATA%\Dolphin Preparation - Practice for the ATDH` |
| Saved progress (SQLite) | `%APPDATA%\com.dolphinpreparation.atdh\dolphin-preparation-atdh.sqlite3` |
| WebView2 cache | `%LOCALAPPDATA%\com.dolphinpreparation.atdh` |
| Shortcuts | Start menu (and Desktop if chosen) |
| Uninstall entry | Settings > Apps > Installed apps > Dolphin Preparation - Practice for the ATDH |
| Installer settings | `HKCU\Software\Dolphin Preparation\Dolphin Preparation - Practice for the ATDH` |
| CSV exports | Only where the student saves them |

The folder name comes from the bundle identifier in `tauri.conf.json`. Changing the
identifier would make the app look in a new, empty folder, so existing installs would
appear to lose their history.

---

## 5. Common errors

| Symptom | Fix |
|---|---|
| `npm.ps1 cannot be loaded because running scripts is disabled` | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, or use `npm.cmd`. |
| `'rustc' / 'node' is not recognized` | Close and reopen PowerShell. |
| `linker 'link.exe' not found`, `LNK1181 kernel32.lib` | Add **Desktop development with C++** (MSVC v143 + Windows SDK) in the Build Tools installer. |
| `requires rustc 1.94` (or newer) | `rustup update stable`. |
| Rust uses `x86_64-pc-windows-gnu` | `rustup default stable-x86_64-pc-windows-msvc`. |
| `npm ci`: `Unsupported engine` | Install Node 22 LTS (22.12+). |
| `npm ci` fails with `EUSAGE` ("can only install with an existing package-lock.json") | You are in the wrong folder. `cd` into the `app` folder that holds `package.json`. |
| `npm ci`: lock file out of sync | Do not edit versions by hand; run `npm install` once and commit the new lock. |
| `EPERM` / `EBUSY` during install or build | Move the folder out of OneDrive to `C:\dev\...`; add a Defender exclusion if builds stay slow. |
| `failed to download NSIS` on the first build | Use a normal internet connection once; Tauri caches NSIS in `%LOCALAPPDATA%\tauri`. |
| `Port 5173 is already in use` | Close the other dev server. |
| App window stays blank | Install the WebView2 Evergreen runtime from https://developer.microsoft.com/microsoft-edge/webview2/ |
| Snapshot test fails after a deliberate drawing change | `npx vitest run -u`, only after checking the new drawings. |
| `check-clean.ps1` shows the WebView2 cache STILL THERE | A WebView2 helper was still closing. Wait 10 s and delete the folder by hand. |
| "The uninstaller was not found" in the app | Expected in `npm run app:dev`; an installed copy has `uninstall.exe`. |
