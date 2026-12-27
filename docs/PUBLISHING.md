# Publishing Dolphin Preparation on GitHub

How to put the source on GitHub and offer the Windows installer for download.
Only the source goes into the repository. Build output, installers, review sheets and local
data are excluded by `.gitignore`; the installer is attached to a GitHub Release instead.

## What goes in the repository

| Pushed (source) | Not pushed (ignored) |
|---|---|
| `core/`, `geometry/`, `render/`, `ui/`, `src-tauri/src`, `src-tauri/windows`, `src-tauri/icons`, `src-tauri/capabilities` | `node_modules/` (recreated by `npm ci`) |
| `tests/`, `scripts/`, `docs/` | `dist/`, `src-tauri/target/`, `src-tauri/gen/` (build output) |
| `package.json`, `package-lock.json`, `src-tauri/Cargo.toml`, `src-tauri/Cargo.lock`, `src-tauri/tauri.conf.json` | `*.exe`, `*.msi`, `*.zip` (installers go on the Releases page) |
| `README.md`, `LICENSE`, `THIRD-PARTY-NOTICES.md`, `.gitignore`, config files | `out/` (review and spot-check sheets) |
| | `*.sqlite3`, `*.csv` (a student's progress or exports), `.env`, logs |

The lock files are pushed on purpose: they make every build use the same dependency versions.

## One-time setup

1. Create a GitHub account if you do not have one.
2. Install **Git for Windows** from https://git-scm.com (defaults are fine).
3. Keep your email private: on GitHub open **Settings > Emails**, tick
   **Keep my email addresses private**, and copy the address that ends in
   `@users.noreply.github.com`. Then in PowerShell:

       git config --global user.name "Dolphin Preparation"
       git config --global user.email "<the noreply address>"

## First push

1. On GitHub, press **+ > New repository**. Name it (for example `dolphin-preparation-atdh`), choose
   **Public**, and leave **Add a README**, **.gitignore** and **license** all unticked
   (the project already has them). Press **Create repository**.
2. In PowerShell, go to the project folder (the one that holds `package.json`):

       cd C:\dev\dolphin-preparation-atdh\app

3. Check what will be pushed. The source zip already contains one prepared commit.

       git status
       git log --oneline

   `git status` should say "nothing to commit, working tree clean" even if you have built the
   app in this folder, because build folders are ignored. If it lists files you changed, run
   `git add -A` and `git commit -m "Describe the change"`.
4. Connect and push (replace the address with your new repository's address):

       git remote add origin https://github.com/<your-account>/dolphin-preparation-atdh.git
       git branch -M main
       git push -u origin main

   A browser window asks you to sign in to GitHub the first time.
5. Open the repository on GitHub and check: the README shows, and there is no
   `node_modules`, `target`, `dist` or `.exe` in the file list.

## Offer the installer for download (GitHub Release)

1. Build the installer (see [BUILDING.md](BUILDING.md)) and run the release check.
2. On the repository page press **Releases > Draft a new release** (or **Create a new release**).
3. **Choose a tag**: type `v0.9.2` and pick "Create new tag on publish".
4. Title: `Dolphin Preparation - Practice for the ATDH 0.9.2`. In the description, paste a short note, for example:

       Windows 10/11 (64-bit) installer. Not code-signed: if SmartScreen warns, choose
       More info > Run anyway. Use at your own risk. Not affiliated with or endorsed by the ADA.

5. Drag in `src-tauri\target\release\bundle\nsis\Dolphin Preparation - Practice for the ATDH_0.9.2_x64-setup.exe`.
   Also attach `THIRD-PARTY-NOTICES.md` and `LGPL-2.1.txt` (the installer includes the LGPL
   OpenCascade engine). Optional: paste the installer's checksum into the description so
   people can verify the download:

       Get-FileHash "src-tauri\target\release\bundle\nsis\Dolphin Preparation - Practice for the ATDH_0.9.2_x64-setup.exe"

6. Press **Publish release**. The README's Releases link now leads to the download.

## Later versions

1. Raise the version in `package.json`, `src-tauri/Cargo.toml` and `src-tauri/tauri.conf.json`.
2. Commit and push:

       git add -A
       git commit -m "Version 0.9.3: what changed"
       git push

3. Build, run the release check, and publish a new Release with tag `v0.9.3` and the new
   installer.

Never commit a student's database (`dolphin-preparation-atdh.sqlite3`) or exported CSV files. `.gitignore`
blocks them, but check `git status` before each commit.
