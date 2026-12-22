// Hand-written science questions. Each question is stored as the right answer plus three
// wrong answers, each wrong answer with the reason it is wrong. The app places the right
// answer at `pos` (A-D); the explanation names every choice by letter.
//
// Rules for authors (checked by tests/sci-bank.test.ts):
//   - original wording only; never copy ADA sample questions or prep-book material;
//   - four choices (the ATDH uses A-D), no "all/none of the above";
//   - `ref` points to the free OpenStax textbook chapter that backs the answer;
//   - a shipped question keeps its key, its right answer and its `pos`, so saved history
//     still lines up. To change what a question asks, retire it and add a new key.
export type Level = 1 | 2 | 3;

export interface Wrong { t: string; why: string }

export interface AuthoredQ {
  key: string;            // unique within the section, e.g. 'cell-001'
  topic: string;          // topic id, e.g. 'bio-cell'
  level: Level;
  stem: string;           // HTML (sub/sup allowed)
  right: string;
  wrong: [Wrong, Wrong, Wrong];
  why: string;            // why the right answer is right
  ref: string;            // e.g. 'OpenStax Biology 2e, ch. 7 Cellular Respiration'
  /** Where the right answer goes (0 = A). Ignored when `sorted` is set. */
  pos?: 0 | 1 | 2 | 3;
  /** Numeric choices: show them in ascending order (as the ATDH does). */
  sorted?: boolean;
  /** Quantitative Reasoning: a table or graph shown above the choices (HTML/SVG). */
  fig?: string;
}

/** A generated question (chemistry calculations): same parts, numbers made by code. */
export interface GenQ {
  stem: string;
  right: string;
  rightValue: number;
  wrong: Array<{ t: string; v: number; why: string }>;
  why: string;
  /** Quantitative Reasoning: a table or graph shown above the choices (HTML/SVG). */
  figure?: string;
}

export interface Template {
  key: string;            // e.g. 'gen-moles'
  topic: string;
  name: string;
  ref: string;
  make(seed: string, level: Level): GenQ;
}
