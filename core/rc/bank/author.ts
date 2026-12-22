// Compact authoring helpers for the full passage bank (the review sample, p01-p02, is written
// out in full). c(): four-choice question; tf(): true / false / not-enough-information item.
import type { RcChoiceQ, RcTfnQ, RcType } from '../types';

type T = 'main' | 'infer' | 'rel' | 'word';
const ty = (t: T) => `rc-${t}` as RcType;

export function c(type: T, cite: number[], pos: 0 | 1 | 2 | 3, stem: string, right: string, wrong: Array<[string, string]>, why: string): RcChoiceQ {
  if (wrong.length !== 3) throw new Error(`need 3 wrong choices: ${stem}`);
  return { type: ty(type), cite, pos, stem, right, wrong: wrong.map(([t, w]) => ({ t, why: w })) as RcChoiceQ['wrong'], why };
}

export function tf(type: T, cite: number[], answer: 'T' | 'F' | 'N', statement: string, why: string, whyNot: Partial<Record<'T' | 'F' | 'N', string>>): RcTfnQ {
  return {
    type: ty(type), cite, tfn: answer, why, whyNot,
    stem: `Refer to the passage. Decide whether this statement is true, false, or not covered by the passage: <i>${statement}</i>`,
  };
}
