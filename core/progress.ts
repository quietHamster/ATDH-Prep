// Phase 6: the student's dashboard numbers, worked out from saved history.
// Pure functions (no DOM, no database) so they are easy to test.
//
// Counting rules (kept in one place so the dashboard and the missed list agree):
//   - Full Test: every question counts; a question left blank counts as missed.
//   - Drill: only questions the student answered count. A blank drill question was skipped
//     on purpose (drills are untimed practice), so it is neither right nor wrong.
//   - Retries from the review page never change scores; they only mark a missed question
//     as fixed.
//   - Seconds per question use the saved per-question time (gap between first answers, see
//     ui/session-recorder.ts). Gaps over 10 minutes mean the student stepped away and are
//     left out of the averages.

import { sectionOfSubtest, type AppSection } from './sections';

/** Perceptual Ability pace; science sections use 60 s (see core/sections.ts). */
export const TARGET_SECONDS = 45;
export const RECENT_N = 30;
export const MAX_GAP_MS = 10 * 60 * 1000;

export interface SessionLike {
  id: number;
  kind: 'drill' | 'full_test';
  /** Saved since schema v1; returned to the UI from app 0.6.0. */
  section?: string;
  subtest: string | null;
  setNo: number;
  startedAt: string;
  secondsUsed: number;
}
export interface AttemptLike {
  id: number;
  sessionId: number;
  position: number;
  itemId: string;
  subtest: string;
  choice: number | null;
  answer: number;
  msSpent: number | null;
  timestamp: string;
}
export interface ReviewLike { itemId: string; choice: number; answer: number; timestamp: string }
export interface HistoryLike { sessions: SessionLike[]; attempts: AttemptLike[]; reviews: ReviewLike[] }

export interface SubtestStats {
  subtest: string;
  answered: number;
  correct: number;
  /** 0..1, null when nothing answered yet. */
  accuracy: number | null;
  /** Accuracy over the last RECENT_N counted questions. */
  recentAccuracy: number | null;
  /** Mean seconds per question, null when no timed answers. */
  avgSeconds: number | null;
  timedCount: number;
}

export interface TrendPoint {
  sessionId: number;
  startedAt: string;
  kind: 'drill' | 'full_test';
  subtest: string | null;
  setNo: number;
  correct: number;
  counted: number;
  pct: number;
  secondsPerQuestion: number | null;
}

export interface MissedItem {
  itemId: string;
  subtest: string;
  /** The student's answer the last time they missed it (null = left blank). */
  choice: number | null;
  answer: number;
  when: string;
  kind: 'drill' | 'full_test';
  sessionId: number;
  timesMissed: number;
  /** Answered correctly (retry or later practice) after the last miss. */
  fixed: boolean;
  retries: number;
}

export type TrendFilter = 'all' | 'full_test' | string;

function kinds(h: HistoryLike): Map<number, SessionLike> {
  return new Map(h.sessions.map((s) => [s.id, s]));
}

/** Does this attempt count toward scores? (See the rules at the top.) */
export function counts(a: AttemptLike, kind: 'drill' | 'full_test' | undefined): boolean {
  return a.choice !== null || kind === 'full_test';
}
const isRight = (a: { choice: number | null; answer: number }) => a.choice === a.answer;

function countedAttempts(h: HistoryLike): AttemptLike[] {
  const by = kinds(h);
  return h.attempts.filter((a) => counts(a, by.get(a.sessionId)?.kind));
}

export function subtestStats(h: HistoryLike, subtests: string[]): SubtestStats[] {
  const counted = countedAttempts(h);
  return subtests.map((subtest) => {
    const mine = counted.filter((a) => a.subtest === subtest);
    const correct = mine.filter(isRight).length;
    const recent = mine.slice(-RECENT_N);
    const timed = mine.filter((a) => a.msSpent !== null && a.msSpent > 0 && a.msSpent <= MAX_GAP_MS);
    return {
      subtest,
      answered: mine.length,
      correct,
      accuracy: mine.length ? correct / mine.length : null,
      recentAccuracy: recent.length ? recent.filter(isRight).length / recent.length : null,
      avgSeconds: timed.length ? timed.reduce((t, a) => t + a.msSpent!, 0) / timed.length / 1000 : null,
      timedCount: timed.length,
    };
  });
}

export function overall(h: HistoryLike): { answered: number; correct: number; accuracy: number | null; avgSeconds: number | null; sessions: number; fullTests: number } {
  const all = countedAttempts(h);
  const timed = all.filter((a) => a.msSpent !== null && a.msSpent > 0 && a.msSpent <= MAX_GAP_MS);
  const correct = all.filter(isRight).length;
  return {
    answered: all.length,
    correct,
    accuracy: all.length ? correct / all.length : null,
    avgSeconds: timed.length ? timed.reduce((t, a) => t + a.msSpent!, 0) / timed.length / 1000 : null,
    sessions: h.sessions.length,
    fullTests: h.sessions.filter((s) => s.kind === 'full_test').length,
  };
}

/**
 * Score per session, oldest first. Filter 'all' = every session; 'full_test' = Full Tests
 * only; a subtest id = drills of that subtest plus that subtest's part of each Full Test.
 */
export function trend(h: HistoryLike, filter: TrendFilter = 'all'): TrendPoint[] {
  const bySession = new Map<number, AttemptLike[]>();
  for (const a of h.attempts) {
    if (!bySession.has(a.sessionId)) bySession.set(a.sessionId, []);
    bySession.get(a.sessionId)!.push(a);
  }
  const out: TrendPoint[] = [];
  for (const s of [...h.sessions].sort((a, b) => a.startedAt.localeCompare(b.startedAt) || a.id - b.id)) {
    if (filter === 'full_test' && s.kind !== 'full_test') continue;
    const subtestFilter = filter !== 'all' && filter !== 'full_test' ? filter : null;
    // A subtest filter keeps any session with answers in that subtest: its drills, the
    // all-topics drills that included it, and its part of each Full Test.
    const mine = (bySession.get(s.id) ?? []).filter((a) => counts(a, s.kind) && (!subtestFilter || a.subtest === subtestFilter));
    if (!mine.length) continue;
    const correct = mine.filter(isRight).length;
    const timed = mine.filter((a) => a.msSpent !== null && a.msSpent > 0 && a.msSpent <= MAX_GAP_MS);
    out.push({
      sessionId: s.id, startedAt: s.startedAt, kind: s.kind, subtest: s.subtest, setNo: s.setNo,
      correct, counted: mine.length, pct: Math.round((correct / mine.length) * 100),
      secondsPerQuestion: subtestFilter
        ? (timed.length ? timed.reduce((t, a) => t + a.msSpent!, 0) / timed.length / 1000 : null)
        : s.secondsUsed > 0 ? s.secondsUsed / mine.length : null,
    });
  }
  return out;
}

/**
 * Questions the student missed, one entry per item (newest miss first). An item is fixed
 * when it was answered correctly after its last miss, by a retry or in later practice.
 */
export function missedItems(h: HistoryLike): MissedItem[] {
  const by = kinds(h);
  const map = new Map<string, MissedItem>();
  // Events in time order: scored attempts and retries.
  type Ev = { t: string; order: number; itemId: string; right: boolean; attempt?: AttemptLike; retry?: boolean };
  const evs: Ev[] = [];
  h.attempts.forEach((a, i) => {
    const kind = by.get(a.sessionId)?.kind;
    if (counts(a, kind)) evs.push({ t: a.timestamp, order: i, itemId: a.itemId, right: isRight(a), attempt: a });
  });
  h.reviews.forEach((r, i) => evs.push({ t: r.timestamp, order: h.attempts.length + i, itemId: r.itemId, right: r.choice === r.answer, retry: true }));
  evs.sort((a, b) => a.t.localeCompare(b.t) || a.order - b.order);
  for (const e of evs) {
    let m = map.get(e.itemId);
    if (e.attempt && !e.right) {
      const a = e.attempt;
      m = {
        itemId: a.itemId, subtest: a.subtest, choice: a.choice, answer: a.answer, when: a.timestamp,
        kind: by.get(a.sessionId)?.kind ?? 'drill', sessionId: a.sessionId,
        timesMissed: (m?.timesMissed ?? 0) + 1, fixed: false, retries: m?.retries ?? 0,
      };
      map.set(e.itemId, m);
    } else if (m) {
      if (e.retry) m.retries++;
      if (e.right) m.fixed = true;
      else if (e.retry) m.fixed = false;
    }
  }
  return [...map.values()].sort((a, b) => b.when.localeCompare(a.when) || b.sessionId - a.sessionId);
}

/** "On pace", or how far over the target (45 s Perceptual Ability, 60 s sciences). */
export function paceLabel(avgSeconds: number | null, target = TARGET_SECONDS): { text: string; onPace: boolean | null } {
  if (avgSeconds === null) return { text: 'no timing yet', onPace: null };
  const s = Math.round(avgSeconds);
  return s <= target
    ? { text: `on pace (${target - s} s under)`, onPace: true }
    : { text: `${s - target} s over target`, onPace: false };
}

/** Only the sessions, attempts and retries of one section (dashboard section switch). */
export function forSection<H extends HistoryLike>(h: H, section: AppSection): H {
  const attempts = h.attempts.filter((a) => sectionOfSubtest(a.subtest) === section);
  const withAttempts = new Set(attempts.map((a) => a.sessionId));
  const items = new Set(attempts.map((a) => a.itemId));
  return {
    ...h,
    sessions: h.sessions.filter((s) => (s.section ? s.section === section : withAttempts.has(s.id))),
    attempts,
    reviews: h.reviews.filter((r) => items.has(r.itemId)),
  };
}
