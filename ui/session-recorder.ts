// Turns what happened on screen into one SessionInput for the database.
//
// Time per item (msSpent) is approximate: the prototype shows all questions on one
// scrolling page, so we take the time between the student's first pick on this item and
// their previous first pick on any item (or the session start). Changing an answer later
// does not add time. Unanswered items get null.
import type { AttemptInput, SessionInput } from './storage';

export interface RecItem { id: string; subtest: string; answer: number }

export class SessionRecorder {
  private readonly startedMs: number;
  private lastPickMs: number;
  private readonly firstPickGap = new Map<number, number>();
  private readonly revealed = new Set<number>();

  constructor(
    private readonly items: RecItem[],
    private readonly meta: Pick<SessionInput, 'kind' | 'section' | 'subtest' | 'setNo' | 'timeLimitS'>,
    private readonly now: () => number = Date.now,
  ) {
    this.startedMs = now();
    this.lastPickMs = this.startedMs;
  }

  pick(index: number): void {
    if (this.firstPickGap.has(index)) return;
    const t = this.now();
    this.firstPickGap.set(index, t - this.lastPickMs);
    this.lastPickMs = t;
  }

  /** "Show answer" pressed before grading. */
  reveal(index: number): void {
    this.revealed.add(index);
  }

  finish(answers: Record<number, number>, secondsUsed?: number): SessionInput {
    const endMs = this.now();
    const ended = new Date(endMs).toISOString();
    const attempts: AttemptInput[] = this.items.map((it, i) => ({
      position: i + 1,
      itemId: it.id,
      subtest: it.subtest,
      choice: answers[i] ?? null,
      answer: it.answer,
      revealed: this.revealed.has(i),
      msSpent: answers[i] === undefined ? null : (this.firstPickGap.get(i) ?? null),
      timestamp: ended,
    }));
    return {
      ...this.meta,
      startedAt: new Date(this.startedMs).toISOString(),
      endedAt: ended,
      secondsUsed: secondsUsed ?? Math.floor((endMs - this.startedMs) / 1000),
      attempts,
    };
  }
}
