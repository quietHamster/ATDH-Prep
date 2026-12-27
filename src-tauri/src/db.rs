//! SQLite storage for Dolphin Preparation.
//!
//! The database lives in the app data folder (%APPDATA%\com.dolphinpreparation.atdh on Windows).
//! Migrations run on every start, so a newer .exe upgrades an older database in place and
//! keeps the student's history. Never edit a migration that has shipped: add a new one.

use rusqlite::{params, Connection, OptionalExtension};
use serde::{Deserialize, Serialize};
use std::path::Path;

pub const DB_FILE: &str = "dolphin-preparation-atdh.sqlite3";

/// Ordered list of migrations. Index + 1 is the schema version stored in `PRAGMA user_version`.
const MIGRATIONS: &[&str] = &[
    // v1: sessions, attempts, settings
    r#"
    CREATE TABLE sessions (
        id            INTEGER PRIMARY KEY AUTOINCREMENT,
        kind          TEXT    NOT NULL CHECK (kind IN ('drill', 'full_test')),
        section       TEXT    NOT NULL,             -- 'PAT' now; other ATDH sections later
        subtest       TEXT,                         -- drill: subtest id; full test: NULL
        set_no        INTEGER NOT NULL,             -- set or test form number the student picked
        started_at    TEXT    NOT NULL,             -- ISO 8601 UTC
        ended_at      TEXT    NOT NULL,
        seconds_used  INTEGER NOT NULL,
        time_limit_s  INTEGER,                      -- NULL for untimed drills
        item_count    INTEGER NOT NULL,
        correct_count INTEGER NOT NULL,
        app_version   TEXT    NOT NULL
    );
    CREATE TABLE attempts (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id  INTEGER NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
        position    INTEGER NOT NULL,               -- 1-based order within the session
        item_id     TEXT    NOT NULL,               -- generator.version.seed, e.g. aper.proto1.s12.q3
        subtest     TEXT    NOT NULL,
        choice      INTEGER,                        -- 0-based option index, NULL if unanswered
        answer      INTEGER NOT NULL,               -- 0-based correct option index
        correct     INTEGER NOT NULL CHECK (correct IN (0, 1)),
        revealed    INTEGER NOT NULL DEFAULT 0 CHECK (revealed IN (0, 1)), -- answer shown before grading
        ms_spent    INTEGER,                        -- approximate, see ui/session-recorder.ts
        timestamp   TEXT    NOT NULL                -- ISO 8601 UTC, when the item was graded
    );
    CREATE INDEX attempts_session ON attempts(session_id);
    CREATE INDEX attempts_item ON attempts(item_id);
    CREATE INDEX attempts_subtest_time ON attempts(subtest, timestamp);
    CREATE TABLE settings (
        key   TEXT PRIMARY KEY,
        value TEXT NOT NULL
    );
    "#,
    // v2 (app 0.5.0): retries from "Review missed questions". Kept apart from attempts so
    // a retry (the student has already seen the answer) never changes dashboard scores.
    r#"
    CREATE TABLE reviews (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        item_id     TEXT    NOT NULL,
        subtest     TEXT    NOT NULL,
        choice      INTEGER NOT NULL,
        answer      INTEGER NOT NULL,
        correct     INTEGER NOT NULL CHECK (correct IN (0, 1)),
        ms_spent    INTEGER,
        timestamp   TEXT    NOT NULL
    );
    CREATE INDEX reviews_item ON reviews(item_id);
    "#,
];

pub fn latest_version() -> i64 {
    MIGRATIONS.len() as i64
}

pub fn open(path: &Path) -> rusqlite::Result<Connection> {
    let mut conn = Connection::open(path)?;
    conn.pragma_update(None, "foreign_keys", "ON")?;
    conn.pragma_update(None, "journal_mode", "WAL")?;
    migrate(&mut conn)?;
    Ok(conn)
}

/// Apply every migration newer than the database's `user_version`, each in its own transaction.
/// Returns the list of versions applied.
pub fn migrate(conn: &mut Connection) -> rusqlite::Result<Vec<i64>> {
    let current: i64 = conn.query_row("PRAGMA user_version", [], |r| r.get(0))?;
    if current > latest_version() {
        // Database written by a newer app. Refuse rather than risk damaging it.
        return Err(rusqlite::Error::InvalidParameterName(format!(
            "database schema v{current} is newer than this app (v{}). Install the newer Dolphin Preparation.",
            latest_version()
        )));
    }
    let mut applied = Vec::new();
    for (i, sql) in MIGRATIONS.iter().enumerate() {
        let version = i as i64 + 1;
        if version <= current {
            continue;
        }
        let tx = conn.transaction()?;
        tx.execute_batch(sql)?;
        tx.pragma_update(None, "user_version", version)?;
        tx.commit()?;
        applied.push(version);
    }
    Ok(applied)
}

#[derive(Debug, Clone, Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AttemptInput {
    pub position: i64,
    pub item_id: String,
    pub subtest: String,
    pub choice: Option<i64>,
    pub answer: i64,
    pub revealed: bool,
    pub ms_spent: Option<i64>,
    pub timestamp: String,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SessionInput {
    pub kind: String,
    pub section: String,
    pub subtest: Option<String>,
    pub set_no: i64,
    pub started_at: String,
    pub ended_at: String,
    pub seconds_used: i64,
    pub time_limit_s: Option<i64>,
    pub attempts: Vec<AttemptInput>,
}

/// Save one graded session and all its attempts atomically. Returns the new session id.
pub fn save_session(conn: &mut Connection, s: &SessionInput, app_version: &str) -> rusqlite::Result<i64> {
    let correct_count = s.attempts.iter().filter(|a| a.choice == Some(a.answer)).count() as i64;
    let tx = conn.transaction()?;
    tx.execute(
        "INSERT INTO sessions (kind, section, subtest, set_no, started_at, ended_at, seconds_used,
                               time_limit_s, item_count, correct_count, app_version)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)",
        params![
            s.kind, s.section, s.subtest, s.set_no, s.started_at, s.ended_at, s.seconds_used,
            s.time_limit_s, s.attempts.len() as i64, correct_count, app_version
        ],
    )?;
    let session_id = tx.last_insert_rowid();
    {
        let mut stmt = tx.prepare(
            "INSERT INTO attempts (session_id, position, item_id, subtest, choice, answer, correct,
                                   revealed, ms_spent, timestamp)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)",
        )?;
        for a in &s.attempts {
            let correct = a.choice == Some(a.answer);
            stmt.execute(params![
                session_id, a.position, a.item_id, a.subtest, a.choice, a.answer, correct as i64,
                a.revealed as i64, a.ms_spent, a.timestamp
            ])?;
        }
    }
    tx.commit()?;
    Ok(session_id)
}

#[derive(Debug, Clone, Serialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct SessionRow {
    pub id: i64,
    pub kind: String,
    /// 'RC', 'LU', 'QR', 'PAT', 'BIO' or 'CHEM' (app 0.6.0 reads it; the column exists since schema v1).
    pub section: String,
    pub subtest: Option<String>,
    pub set_no: i64,
    pub started_at: String,
    pub seconds_used: i64,
    pub item_count: i64,
    pub correct_count: i64,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Summary {
    pub schema_version: i64,
    pub session_count: i64,
    pub attempt_count: i64,
    pub recent: Vec<SessionRow>,
}

pub fn summary(conn: &Connection, recent_limit: i64) -> rusqlite::Result<Summary> {
    let schema_version: i64 = conn.query_row("PRAGMA user_version", [], |r| r.get(0))?;
    let session_count: i64 = conn.query_row("SELECT COUNT(*) FROM sessions", [], |r| r.get(0))?;
    let attempt_count: i64 = conn.query_row("SELECT COUNT(*) FROM attempts", [], |r| r.get(0))?;
    let mut stmt = conn.prepare(
        "SELECT id, kind, subtest, set_no, started_at, seconds_used, item_count, correct_count, section
         FROM sessions ORDER BY id DESC LIMIT ?1",
    )?;
    let recent = stmt
        .query_map([recent_limit], |r| {
            Ok(SessionRow {
                id: r.get(0)?,
                kind: r.get(1)?,
                subtest: r.get(2)?,
                set_no: r.get(3)?,
                started_at: r.get(4)?,
                seconds_used: r.get(5)?,
                item_count: r.get(6)?,
                correct_count: r.get(7)?,
                section: r.get(8)?,
            })
        })?
        .collect::<rusqlite::Result<Vec<_>>>()?;
    Ok(Summary { schema_version, session_count, attempt_count, recent })
}

/// One attempt with the session it belongs to (for the dashboard and the missed list).
#[derive(Debug, Clone, Serialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct HistoryAttempt {
    pub id: i64,
    pub session_id: i64,
    pub position: i64,
    pub item_id: String,
    pub subtest: String,
    pub choice: Option<i64>,
    pub answer: i64,
    pub revealed: bool,
    pub ms_spent: Option<i64>,
    pub timestamp: String,
}

#[derive(Debug, Clone, Deserialize, Serialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct ReviewInput {
    pub item_id: String,
    pub subtest: String,
    pub choice: i64,
    pub answer: i64,
    pub ms_spent: Option<i64>,
    pub timestamp: String,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct History {
    pub sessions: Vec<SessionRow>,
    pub attempts: Vec<HistoryAttempt>,
    pub reviews: Vec<ReviewInput>,
}

/// Everything the dashboard needs, oldest first. One student's history stays small
/// (thousands of rows), so the numbers are worked out in TypeScript (core/progress.ts).
pub fn history(conn: &Connection) -> rusqlite::Result<History> {
    let sessions = conn
        .prepare(
            "SELECT id, kind, subtest, set_no, started_at, seconds_used, item_count, correct_count, section
             FROM sessions ORDER BY id",
        )?
        .query_map([], |r| {
            Ok(SessionRow {
                id: r.get(0)?,
                kind: r.get(1)?,
                subtest: r.get(2)?,
                set_no: r.get(3)?,
                started_at: r.get(4)?,
                seconds_used: r.get(5)?,
                item_count: r.get(6)?,
                correct_count: r.get(7)?,
                section: r.get(8)?,
            })
        })?
        .collect::<rusqlite::Result<Vec<_>>>()?;
    let attempts = conn
        .prepare(
            "SELECT id, session_id, position, item_id, subtest, choice, answer, revealed, ms_spent, timestamp
             FROM attempts ORDER BY session_id, position",
        )?
        .query_map([], |r| {
            Ok(HistoryAttempt {
                id: r.get(0)?,
                session_id: r.get(1)?,
                position: r.get(2)?,
                item_id: r.get(3)?,
                subtest: r.get(4)?,
                choice: r.get(5)?,
                answer: r.get(6)?,
                revealed: r.get::<_, i64>(7)? != 0,
                ms_spent: r.get(8)?,
                timestamp: r.get(9)?,
            })
        })?
        .collect::<rusqlite::Result<Vec<_>>>()?;
    let reviews = conn
        .prepare("SELECT item_id, subtest, choice, answer, ms_spent, timestamp FROM reviews ORDER BY id")?
        .query_map([], |r| {
            Ok(ReviewInput {
                item_id: r.get(0)?,
                subtest: r.get(1)?,
                choice: r.get(2)?,
                answer: r.get(3)?,
                ms_spent: r.get(4)?,
                timestamp: r.get(5)?,
            })
        })?
        .collect::<rusqlite::Result<Vec<_>>>()?;
    Ok(History { sessions, attempts, reviews })
}

/// Save one retry from the missed-question review. Returns its id.
pub fn save_review(conn: &Connection, r: &ReviewInput) -> rusqlite::Result<i64> {
    conn.execute(
        "INSERT INTO reviews (item_id, subtest, choice, answer, correct, ms_spent, timestamp)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)",
        params![r.item_id, r.subtest, r.choice, r.answer, (r.choice == r.answer) as i64, r.ms_spent, r.timestamp],
    )?;
    Ok(conn.last_insert_rowid())
}

pub fn get_setting(conn: &Connection, key: &str) -> rusqlite::Result<Option<String>> {
    conn.query_row("SELECT value FROM settings WHERE key = ?1", [key], |r| r.get(0)).optional()
}

pub fn set_setting(conn: &Connection, key: &str, value: &str) -> rusqlite::Result<()> {
    conn.execute(
        "INSERT INTO settings (key, value) VALUES (?1, ?2)
         ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        params![key, value],
    )?;
    Ok(())
}

const LETTERS: [&str; 5] = ["A", "B", "C", "D", "E"];

fn letter(i: Option<i64>) -> String {
    match i {
        Some(n) if (0..5).contains(&n) => LETTERS[n as usize].to_string(),
        Some(n) => n.to_string(),
        None => String::new(),
    }
}

fn csv_field(s: &str) -> String {
    if s.contains([',', '"', '\n', '\r']) {
        format!("\"{}\"", s.replace('"', "\"\""))
    } else {
        s.to_string()
    }
}

/// All attempts joined with their session, one row per attempt, oldest first.
/// UTF-8 with BOM and CRLF line ends so it opens cleanly in Excel on Windows.
pub fn export_csv(conn: &Connection) -> rusqlite::Result<String> {
    let mut out = String::from("\u{feff}");
    out.push_str(
        "session_id,session_kind,section,session_subtest,set_no,session_started_at,session_seconds_used,\
         position,item_id,subtest,choice,answer,correct,revealed_before_grading,ms_spent,timestamp\r\n",
    );
    let mut stmt = conn.prepare(
        "SELECT s.id, s.kind, s.section, s.subtest, s.set_no, s.started_at, s.seconds_used,
                a.position, a.item_id, a.subtest, a.choice, a.answer, a.correct, a.revealed,
                a.ms_spent, a.timestamp
         FROM attempts a JOIN sessions s ON s.id = a.session_id
         ORDER BY s.id, a.position",
    )?;
    let mut rows = stmt.query([])?;
    while let Some(r) = rows.next()? {
        let fields: Vec<String> = vec![
            r.get::<_, i64>(0)?.to_string(),
            r.get::<_, String>(1)?,
            r.get::<_, String>(2)?,
            r.get::<_, Option<String>>(3)?.unwrap_or_default(),
            r.get::<_, i64>(4)?.to_string(),
            r.get::<_, String>(5)?,
            r.get::<_, i64>(6)?.to_string(),
            r.get::<_, i64>(7)?.to_string(),
            r.get::<_, String>(8)?,
            r.get::<_, String>(9)?,
            letter(r.get(10)?),
            letter(Some(r.get(11)?)),
            r.get::<_, i64>(12)?.to_string(),
            r.get::<_, i64>(13)?.to_string(),
            r.get::<_, Option<i64>>(14)?.map(|v| v.to_string()).unwrap_or_default(),
            r.get::<_, String>(15)?,
        ];
        out.push_str(&fields.iter().map(|f| csv_field(f)).collect::<Vec<_>>().join(","));
        out.push_str("\r\n");
    }
    Ok(out)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn sample_session(kind: &str, n: i64) -> SessionInput {
        SessionInput {
            kind: kind.into(),
            section: "PAT".into(),
            subtest: if kind == "drill" { Some("aper".into()) } else { None },
            set_no: 7,
            started_at: "2026-12-13T17:00:00.000Z".into(),
            ended_at: "2026-12-13T17:10:00.000Z".into(),
            seconds_used: 600,
            time_limit_s: if kind == "drill" { None } else { Some(4050) },
            attempts: (0..n)
                .map(|i| AttemptInput {
                    position: i + 1,
                    item_id: format!("aper.proto1.s7.q{}", i + 1),
                    subtest: "aper".into(),
                    choice: if i % 3 == 2 { None } else { Some(i % 5) },
                    answer: 0,
                    revealed: i == 1,
                    ms_spent: Some(1000 * (i + 1)),
                    timestamp: "2026-12-13T17:10:00.000Z".into(),
                })
                .collect(),
        }
    }

    #[test]
    fn fresh_database_migrates_to_latest() {
        let dir = tempfile::tempdir().unwrap();
        let conn = open(&dir.path().join(DB_FILE)).unwrap();
        let v: i64 = conn.query_row("PRAGMA user_version", [], |r| r.get(0)).unwrap();
        assert_eq!(v, latest_version());
        for t in ["sessions", "attempts", "settings", "reviews"] {
            let n: i64 = conn
                .query_row("SELECT COUNT(*) FROM sqlite_master WHERE type='table' AND name=?1", [t], |r| r.get(0))
                .unwrap();
            assert_eq!(n, 1, "table {t} missing");
        }
    }

    #[test]
    fn reopening_keeps_data_and_applies_nothing() {
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join(DB_FILE);
        {
            let mut conn = open(&path).unwrap();
            save_session(&mut conn, &sample_session("drill", 15), "0.2.0").unwrap();
            set_setting(&conn, "last_set", "7").unwrap();
        }
        let mut conn = Connection::open(&path).unwrap();
        assert!(migrate(&mut conn).unwrap().is_empty());
        let s = summary(&conn, 10).unwrap();
        assert_eq!((s.session_count, s.attempt_count), (1, 15));
        assert_eq!(get_setting(&conn, "last_set").unwrap().as_deref(), Some("7"));
    }

    #[test]
    fn refuses_database_from_newer_app() {
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join(DB_FILE);
        open(&path).unwrap();
        let mut conn = Connection::open(&path).unwrap();
        conn.pragma_update(None, "user_version", latest_version() + 1).unwrap();
        assert!(migrate(&mut conn).is_err());
    }

    #[test]
    fn save_session_counts_correct_and_stores_attempts() {
        let dir = tempfile::tempdir().unwrap();
        let mut conn = open(&dir.path().join(DB_FILE)).unwrap();
        let id = save_session(&mut conn, &sample_session("full_test", 90), "0.2.0").unwrap();
        let s = summary(&conn, 5).unwrap();
        assert_eq!(s.recent[0].id, id);
        assert_eq!(s.recent[0].item_count, 90);
        // choice == answer(0) when i % 5 == 0 and i % 3 != 2
        let expected = (0..90).filter(|i| i % 3 != 2 && i % 5 == 0).count() as i64;
        assert_eq!(s.recent[0].correct_count, expected);
        let stored: i64 = conn.query_row("SELECT SUM(correct) FROM attempts", [], |r| r.get(0)).unwrap();
        assert_eq!(stored, expected);
    }

    #[test]
    fn settings_upsert() {
        let dir = tempfile::tempdir().unwrap();
        let conn = open(&dir.path().join(DB_FILE)).unwrap();
        assert_eq!(get_setting(&conn, "k").unwrap(), None);
        set_setting(&conn, "k", "1").unwrap();
        set_setting(&conn, "k", "2").unwrap();
        assert_eq!(get_setting(&conn, "k").unwrap().as_deref(), Some("2"));
    }

    #[test]
    fn csv_export_has_header_and_one_row_per_attempt() {
        let dir = tempfile::tempdir().unwrap();
        let mut conn = open(&dir.path().join(DB_FILE)).unwrap();
        save_session(&mut conn, &sample_session("drill", 15), "0.2.0").unwrap();
        let csv = export_csv(&conn).unwrap();
        assert!(csv.starts_with('\u{feff}'));
        let lines: Vec<&str> = csv.trim_start_matches('\u{feff}').split("\r\n").filter(|l| !l.is_empty()).collect();
        assert_eq!(lines.len(), 16);
        assert!(lines[0].starts_with("session_id,session_kind"));
        // first attempt: choice 0 -> A, answer A, correct 1, not revealed, 1000 ms
        assert_eq!(lines[1], "1,drill,PAT,aper,7,2026-12-13T17:00:00.000Z,600,1,aper.proto1.s7.q1,aper,A,A,1,0,1000,2026-12-13T17:10:00.000Z");
        // third attempt unanswered -> blank choice
        assert!(lines[3].contains(",aper,,A,0,0,3000,"));
    }

    #[test]
    fn csv_escapes_special_characters() {
        assert_eq!(csv_field("a,b"), "\"a,b\"");
        assert_eq!(csv_field("say \"hi\""), "\"say \"\"hi\"\"\"");
        assert_eq!(csv_field("plain"), "plain");
    }

    #[test]
    fn v1_database_upgrades_to_v2_and_keeps_history() {
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join(DB_FILE);
        {
            // Build a database exactly as app 0.2.0-0.4.0 left it (schema v1 only).
            let mut conn = Connection::open(&path).unwrap();
            let tx = conn.transaction().unwrap();
            tx.execute_batch(MIGRATIONS[0]).unwrap();
            tx.pragma_update(None, "user_version", 1).unwrap();
            tx.commit().unwrap();
            save_session(&mut conn, &sample_session("full_test", 9), "0.4.0").unwrap();
        }
        let mut conn = Connection::open(&path).unwrap();
        assert_eq!(migrate(&mut conn).unwrap(), vec![2]);
        let h = history(&conn).unwrap();
        assert_eq!((h.sessions.len(), h.attempts.len(), h.reviews.len()), (1, 9, 0));
    }

    #[test]
    fn history_lists_attempts_in_order_and_reviews_are_kept_apart() {
        let dir = tempfile::tempdir().unwrap();
        let mut conn = open(&dir.path().join(DB_FILE)).unwrap();
        save_session(&mut conn, &sample_session("drill", 5), "0.5.0").unwrap();
        save_session(&mut conn, &sample_session("full_test", 3), "0.5.0").unwrap();
        let r = ReviewInput {
            item_id: "aper.proto1.s7.q2".into(),
            subtest: "aper".into(),
            choice: 0,
            answer: 0,
            ms_spent: Some(4000),
            timestamp: "2026-12-14T10:00:00.000Z".into(),
        };
        save_review(&conn, &r).unwrap();
        let h = history(&conn).unwrap();
        assert_eq!(h.sessions.iter().map(|s| s.id).collect::<Vec<_>>(), vec![1, 2]);
        assert_eq!(h.attempts.len(), 8);
        assert_eq!(h.attempts[0].session_id, 1);
        assert_eq!(h.attempts[5].session_id, 2);
        assert!(h.attempts[1].revealed);
        assert_eq!(h.attempts[2].choice, None);
        assert_eq!(h.reviews, vec![r]);
        let stored: i64 = conn.query_row("SELECT correct FROM reviews", [], |x| x.get(0)).unwrap();
        assert_eq!(stored, 1);
        // Retries do not touch session scores.
        assert_eq!(summary(&conn, 5).unwrap().attempt_count, 8);
    }

    #[test]
    fn sessions_report_their_section() {
        let dir = tempfile::tempdir().unwrap();
        let mut conn = open(&dir.path().join(DB_FILE)).unwrap();
        save_session(&mut conn, &sample_session("drill", 2), "0.6.0").unwrap();
        let mut bio = sample_session("full_test", 2);
        bio.section = "BIO".into();
        bio.attempts.iter_mut().for_each(|a| { a.item_id = "bio.v1.cell-001".into(); a.subtest = "bio-cell".into(); });
        save_session(&mut conn, &bio, "0.6.0").unwrap();
        let h = history(&conn).unwrap();
        assert_eq!(h.sessions.iter().map(|s| s.section.as_str()).collect::<Vec<_>>(), vec!["PAT", "BIO"]);
        assert_eq!(summary(&conn, 5).unwrap().recent[0].section, "BIO");
    }
}
