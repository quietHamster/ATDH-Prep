# Privacy and data

Dolphin Preparation is built for one student studying on their own computer. It collects nothing
about the student and sends nothing anywhere.

## What the app does not do

- No accounts, sign-in, names or email addresses.
- No internet connection is used while the app runs. The page's Content Security Policy
  (`default-src 'self'`) blocks any request to another site, and the code makes none.
- No telemetry, analytics, crash reporting, advertising or tracking.
- No auto-update. A new version is installed only when someone runs a new setup file.
- No web fonts or CDN files: everything the app shows is inside the installer.
- No log files.
- No machine or hardware identifiers, user names or locations are stored.

The only network use is at **install time**, and only if the computer lacks the Microsoft
Edge WebView2 runtime (Windows 10 and 11 normally have it): the installer then runs
Microsoft's WebView2 bootstrapper, which downloads the runtime from Microsoft. WebView2 is a
Microsoft component and follows the computer's Windows privacy and diagnostic-data settings.

## What is saved

One SQLite file: `%APPDATA%\com.dolphinpreparation.atdh\dolphin-preparation-atdh.sqlite3`.

| Table | Contents |
|---|---|
| `sessions` | One row per graded drill or Full Test: section, subtest or topic, set or form number, start and end time (UTC), seconds used, time limit, number of questions, number correct, app version. |
| `attempts` | One row per question in a session: question id (for example `bio.v1.cell-012`), the letter chosen, the right letter, right or wrong, whether "Show answer" was used, approximate time on the question, time graded (UTC). |
| `reviews` | One row per "Try again" in Review: question id, letter chosen, right letter, time. Never counted in scores. |
| `settings` | Four small preferences: last section, last set number, last passage, drill difficulty. |

No free text typed by the student is saved. Reading Comprehension highlights are not saved.

The WebView2 engine also keeps its own cache folder at `%LOCALAPPDATA%\com.dolphinpreparation.atdh`.

## Export

**My Progress > Export my progress (CSV)** writes the `sessions` and `attempts` data (one row
per question) to a file the student chooses. Nothing else is in it. Once saved, that file is
the student's to keep or delete.

My Progress also shows the data folder path on screen (it includes the Windows user name, as
every `%APPDATA%` path does). It is only displayed, never saved or sent. Blur it if you share
a screenshot.

## Uninstall

Uninstalling deletes the saved progress and the WebView2 cache folder unless the student
ticks **Keep my saved progress on this computer**. Installing a newer version over an older
one always keeps progress. `scripts\check-clean.ps1` lists every place the app writes and
confirms each one is gone.

## Permissions

The Tauri window has only the `core:default` capability. The page cannot open files or
dialogs on its own: the Save dialog for the CSV export is opened by the Rust side, and the
app writes only the database and the CSV file the student picks.
