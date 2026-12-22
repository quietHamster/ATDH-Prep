// Bridge to the Rust side (SQLite) with an in-memory stand-in for browser preview and tests.
import { invoke } from '@tauri-apps/api/core';
import type { AppSection } from '../core/sections';

export interface AttemptInput {
  position: number;
  itemId: string;
  subtest: string;
  choice: number | null;
  answer: number;
  revealed: boolean;
  msSpent: number | null;
  timestamp: string;
}

export interface SessionInput {
  kind: 'drill' | 'full_test';
  section: AppSection;
  subtest: string | null;
  setNo: number;
  startedAt: string;
  endedAt: string;
  secondsUsed: number;
  timeLimitS: number | null;
  attempts: AttemptInput[];
}

export interface SessionRow {
  id: number;
  kind: 'drill' | 'full_test';
  /** 'RC', 'LU', 'QR', 'PAT', 'BIO' or 'CHEM'. */
  section: string;
  subtest: string | null;
  setNo: number;
  startedAt: string;
  secondsUsed: number;
  itemCount: number;
  correctCount: number;
}

export interface Summary {
  schemaVersion: number;
  sessionCount: number;
  attemptCount: number;
  recent: SessionRow[];
}

/** One saved attempt (see src-tauri/src/db.rs HistoryAttempt). */
export interface HistoryAttempt {
  id: number;
  sessionId: number;
  position: number;
  itemId: string;
  subtest: string;
  choice: number | null;
  answer: number;
  revealed: boolean;
  msSpent: number | null;
  timestamp: string;
}

/** One retry from the missed-question review (kept apart from scored attempts). */
export interface ReviewInput {
  itemId: string;
  subtest: string;
  choice: number;
  answer: number;
  msSpent: number | null;
  timestamp: string;
}

export interface History {
  sessions: SessionRow[];
  attempts: HistoryAttempt[];
  reviews: ReviewInput[];
}

export interface AppInfo {
  version: string;
  dataDir: string;
  installDir: string;
  uninstallerFound: boolean;
}

export interface Store {
  readonly persistent: boolean;
  saveSession(s: SessionInput): Promise<number>;
  getSummary(): Promise<Summary>;
  /** All sessions, attempts and retries, oldest first (for the dashboard). */
  getHistory(): Promise<History>;
  saveReview(r: ReviewInput): Promise<number>;
  getSetting(key: string): Promise<string | null>;
  setSetting(key: string, value: string): Promise<void>;
  /** Opens the Save dialog. Resolves to the saved path, or null if the student cancelled. */
  exportProgress(): Promise<string | null>;
  appInfo(): Promise<AppInfo>;
  /** Starts the Windows uninstaller and closes the app. */
  uninstall(): Promise<void>;
}

export const tauriStore: Store = {
  persistent: true,
  saveSession: (session) => invoke<number>('save_session', { session }),
  getSummary: () => invoke<Summary>('get_summary'),
  getHistory: () => invoke<History>('get_history'),
  saveReview: (review) => invoke<number>('save_review', { review }),
  getSetting: (key) => invoke<string | null>('get_setting', { key }),
  setSetting: (key, value) => invoke<void>('set_setting', { key, value }),
  exportProgress: () => invoke<string | null>('export_progress'),
  appInfo: () => invoke<AppInfo>('app_info'),
  uninstall: () => invoke<void>('uninstall_app'),
};

export function memoryStore(): Store {
  const sessions: (SessionRow & { attempts: AttemptInput[] })[] = [];
  const settings = new Map<string, string>();
  const reviews: ReviewInput[] = [];
  let attemptId = 0;
  const ids = new WeakMap<AttemptInput, number>();
  return {
    persistent: false,
    async saveSession(s) {
      const id = sessions.length + 1;
      sessions.push({
        id, kind: s.kind, section: s.section, subtest: s.subtest, setNo: s.setNo, startedAt: s.startedAt,
        secondsUsed: s.secondsUsed, itemCount: s.attempts.length,
        correctCount: s.attempts.filter((a) => a.choice === a.answer).length, attempts: s.attempts,
      });
      s.attempts.forEach((a) => ids.set(a, ++attemptId));
      return id;
    },
    async getSummary() {
      return {
        schemaVersion: 0,
        sessionCount: sessions.length,
        attemptCount: sessions.reduce((n, s) => n + s.attempts.length, 0),
        recent: sessions.slice(-20).reverse().map(({ attempts: _a, ...row }) => row),
      };
    },
    async getHistory() {
      return {
        sessions: sessions.map(({ attempts: _a, ...row }) => row),
        attempts: sessions.flatMap((s) => s.attempts.map((a) => ({
          id: ids.get(a)!, sessionId: s.id, position: a.position, itemId: a.itemId, subtest: a.subtest,
          choice: a.choice, answer: a.answer, revealed: a.revealed, msSpent: a.msSpent, timestamp: a.timestamp,
        }))),
        reviews: reviews.slice(),
      };
    },
    async saveReview(r) { reviews.push(r); return reviews.length; },
    async getSetting(key) { return settings.get(key) ?? null; },
    async setSetting(key, value) { settings.set(key, value); },
    async exportProgress() { throw new Error('Export needs the installed app (browser preview has no file access).'); },
    async appInfo() { return { version: 'preview', dataDir: '(memory only)', installDir: '', uninstallerFound: false }; },
    async uninstall() { throw new Error('Uninstall is only available in the installed app.'); },
  };
}

export const isTauri = () => typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
export const store: Store = isTauri() ? tauriStore : memoryStore();
