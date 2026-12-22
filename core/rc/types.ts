// Module 3: Reading Comprehension passages and questions, all written for this app.
//
// Rules for authors (checked by tests/rc-bank.test.ts):
//   - original passages and questions only; never copy ADA samples, prep books or articles;
//   - each passage has 5 to 7 numbered paragraphs and 450 to 500 words, like the ATDH;
//   - each passage has 8 questions; most have four choices (A-D), and some are the ATDH's
//     three-choice "true / false / not enough information" kind;
//   - every question names the paragraph(s) that answer it (`cite`), and a word-meaning
//     question's quoted word must appear in the cited paragraph;
//   - a shipped question keeps its passage key, its number, its right answer and its `pos`,
//     so saved history still lines up. To change a question, retire the passage version.
import type { Wrong } from '../sci/types';

/** The four ATDH Reading Comprehension question types (saved as the attempt's subtest). */
export type RcType = 'rc-main' | 'rc-infer' | 'rc-rel' | 'rc-word';

/** Subject areas, for a varied mix in every Full Test form. */
export type RcArea = 'oral' | 'body' | 'life' | 'earth' | 'physical' | 'history';

interface Base {
  type: RcType;
  stem: string;          // HTML
  why: string;           // why the right answer is right
  cite: number[];        // paragraph numbers (1-based) that answer the question
}
/** Four-choice question: the right answer goes at `pos` (0 = A). */
export interface RcChoiceQ extends Base {
  right: string;
  wrong: [Wrong, Wrong, Wrong];
  pos: 0 | 1 | 2 | 3;
}
/** Three-choice ATDH item: is the statement true, false, or not covered by the passage? */
export interface RcTfnQ extends Base {
  tfn: 'T' | 'F' | 'N';
  /** Why each of the two other choices is wrong. */
  whyNot: Partial<Record<'T' | 'F' | 'N', string>>;
}
export type RcQ = RcChoiceQ | RcTfnQ;

export interface Passage {
  key: string;           // 'p01' ... never reused
  title: string;
  area: RcArea;
  paras: string[];       // plain text (HTML entities allowed), numbered on screen
  qs: RcQ[];             // exactly 8
}

export const isTfn = (q: RcQ): q is RcTfnQ => 'tfn' in q;
export const TFN_CHOICES: Array<{ k: 'T' | 'F' | 'N'; t: string }> = [
  { k: 'T', t: 'The statement is true.' },
  { k: 'F', t: 'The statement is false.' },
  { k: 'N', t: 'The passage does not give enough information to decide.' },
];
