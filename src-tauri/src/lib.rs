//! Dolphin Preparation desktop shell (Tauri 2).
//!
//! The app writes only to:
//!   - its install folder (written by the installer, never by the app)
//!   - the app data folder: %APPDATA%\com.dolphinpreparation.atdh (SQLite database)
//!   - the WebView2 cache: %LOCALAPPDATA%\com.dolphinpreparation.atdh (managed by WebView2)
//!   - CSV exports, only where the student picks in the Save dialog
//!
//! Command line: `--export-progress` opens only the Save dialog, writes the CSV and exits.
//! The uninstaller uses it to offer "Export my progress first".

mod db;

use rusqlite::Connection;
use serde::Serialize;
use std::path::PathBuf;
use std::sync::Mutex;
use tauri::{AppHandle, Manager, State};
use tauri_plugin_dialog::{DialogExt, MessageDialogKind};

pub const EXPORT_FLAG: &str = "--export-progress";

struct Db(Mutex<Connection>);

fn err<E: std::fmt::Display>(e: E) -> String {
    e.to_string()
}

#[tauri::command]
fn save_session(db: State<Db>, app: AppHandle, session: db::SessionInput) -> Result<i64, String> {
    let version = app.package_info().version.to_string();
    let mut conn = db.0.lock().map_err(err)?;
    db::save_session(&mut conn, &session, &version).map_err(err)
}

#[tauri::command]
fn get_summary(db: State<Db>) -> Result<db::Summary, String> {
    let conn = db.0.lock().map_err(err)?;
    db::summary(&conn, 20).map_err(err)
}

#[tauri::command]
fn get_history(db: State<Db>) -> Result<db::History, String> {
    let conn = db.0.lock().map_err(err)?;
    db::history(&conn).map_err(err)
}

#[tauri::command]
fn save_review(db: State<Db>, review: db::ReviewInput) -> Result<i64, String> {
    let conn = db.0.lock().map_err(err)?;
    db::save_review(&conn, &review).map_err(err)
}

#[tauri::command]
fn get_setting(db: State<Db>, key: String) -> Result<Option<String>, String> {
    let conn = db.0.lock().map_err(err)?;
    db::get_setting(&conn, &key).map_err(err)
}

#[tauri::command]
fn set_setting(db: State<Db>, key: String, value: String) -> Result<(), String> {
    let conn = db.0.lock().map_err(err)?;
    db::set_setting(&conn, &key, &value).map_err(err)
}

fn default_export_name() -> String {
    // No date crate needed: the CSV has full timestamps inside.
    "Dolphin Preparation progress.csv".to_string()
}

/// Show the Save dialog and write the CSV. Returns the path written, or None if cancelled.
/// Must not run on the main thread (blocking dialog), so callers use async commands or threads.
fn export_with_dialog(app: &AppHandle) -> Result<Option<String>, String> {
    let csv = {
        let db = app.state::<Db>();
        let conn = db.0.lock().map_err(err)?;
        db::export_csv(&conn).map_err(err)?
    };
    let picked = app
        .dialog()
        .file()
        .set_title("Export my progress")
        .set_file_name(default_export_name())
        .add_filter("CSV file", &["csv"])
        .blocking_save_file();
    let Some(file_path) = picked else { return Ok(None) };
    let path = file_path.into_path().map_err(err)?;
    std::fs::write(&path, csv).map_err(err)?;
    Ok(Some(path.display().to_string()))
}

#[tauri::command]
async fn export_progress(app: AppHandle) -> Result<Option<String>, String> {
    export_with_dialog(&app)
}

fn uninstaller_path() -> Option<PathBuf> {
    let exe = std::env::current_exe().ok()?;
    let p = exe.parent()?.join("uninstall.exe");
    p.is_file().then_some(p)
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct AppInfo {
    version: String,
    data_dir: String,
    install_dir: String,
    uninstaller_found: bool,
}

#[tauri::command]
fn app_info(app: AppHandle) -> Result<AppInfo, String> {
    let exe = std::env::current_exe().map_err(err)?;
    Ok(AppInfo {
        version: app.package_info().version.to_string(),
        data_dir: app.path().app_data_dir().map_err(err)?.display().to_string(),
        install_dir: exe.parent().map(|p| p.display().to_string()).unwrap_or_default(),
        uninstaller_found: uninstaller_path().is_some(),
    })
}

/// Start the Windows uninstaller and close the app. The UI has already confirmed and
/// offered an export, so `/FROMAPP` tells the uninstaller not to ask about exporting again.
#[tauri::command]
fn uninstall_app(app: AppHandle) -> Result<(), String> {
    let Some(path) = uninstaller_path() else {
        return Err("The uninstaller was not found next to the app. This happens in a development build; \
                    an installed copy has uninstall.exe in its install folder."
            .into());
    };
    std::process::Command::new(path).arg("/FROMAPP").spawn().map_err(err)?;
    // Close the database before exit so the uninstaller can delete the file.
    app.exit(0);
    Ok(())
}

fn open_database(app: &AppHandle) -> Result<Connection, String> {
    let dir = app.path().app_data_dir().map_err(err)?;
    std::fs::create_dir_all(&dir).map_err(err)?;
    db::open(&dir.join(db::DB_FILE)).map_err(err)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let export_mode = std::env::args().any(|a| a == EXPORT_FLAG);
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .setup(move |app| {
            let handle = app.handle().clone();
            let conn = match open_database(&handle) {
                Ok(c) => c,
                Err(e) => {
                    handle
                        .dialog()
                        .message(format!("Dolphin Preparation could not open its progress database.\n\n{e}"))
                        .title("Dolphin Preparation - Practice for the ATDH")
                        .kind(MessageDialogKind::Error)
                        .blocking_show();
                    std::process::exit(1);
                }
            };
            app.manage(Db(Mutex::new(conn)));

            if export_mode {
                // Headless export for the uninstaller: no main window, just the Save dialog.
                std::thread::spawn(move || {
                    let has_data = {
                        let db = handle.state::<Db>();
                        let conn = db.0.lock().expect("db lock");
                        db::summary(&conn, 0).map(|s| s.attempt_count > 0).unwrap_or(false)
                    };
                    if has_data {
                        if let Err(e) = export_with_dialog(&handle) {
                            handle
                                .dialog()
                                .message(format!("Export failed: {e}"))
                                .title("Dolphin Preparation - Practice for the ATDH")
                                .kind(MessageDialogKind::Error)
                                .blocking_show();
                        }
                    } else {
                        handle
                            .dialog()
                            .message("There is no practice history to export yet.")
                            .title("Dolphin Preparation - Practice for the ATDH")
                            .blocking_show();
                    }
                    handle.exit(0);
                });
            } else if let Some(w) = app.get_webview_window("main") {
                w.show()?;
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            save_session,
            get_summary,
            get_history,
            save_review,
            get_setting,
            set_setting,
            export_progress,
            app_info,
            uninstall_app
        ])
        .run(tauri::generate_context!())
        .expect("error while running Dolphin Preparation");
}
