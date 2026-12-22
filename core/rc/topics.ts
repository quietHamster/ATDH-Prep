// Module 3: Reading Comprehension. Source: ADA ATDH User's Guide (March 2026) and the ADA
// practice questions: 40 items in 50 minutes, passages of about 450-500 words on scientific
// topics (no prior knowledge needed), typically 8 items per passage, numbered paragraphs.
// Question types: Main Ideas; Inferences and Conclusions; Relationships Among Ideas;
// Meaning of Words and Phrases.
import type { RcArea, RcType } from './types';

export const RC_INFO = {
  name: 'Reading Comprehension',
  short: 'Reading',
  items: 40,
  minutes: 50,
  passagesPerTest: 5,
  questionsPerPassage: 8,
  /** 50 minutes / 40 questions, reading time included. */
  secondsPerItem: 75,
  /** Pace target for one passage and its 8 questions. */
  passageSeconds: 600,
};

export const RC_TYPES: Array<{ id: RcType; name: string; short: string; covers: string }> = [
  { id: 'rc-main', name: 'Main Ideas', short: 'Main ideas', covers: 'the point of the passage or a paragraph, and the key facts that support it' },
  { id: 'rc-infer', name: 'Inferences and Conclusions', short: 'Inferences', covers: 'what the passage implies or supports without saying it outright' },
  { id: 'rc-rel', name: 'Relationships Among Ideas', short: 'Relationships', covers: 'cause and effect, comparisons, why the author includes a detail, how paragraphs connect' },
  { id: 'rc-word', name: 'Meaning of Words and Phrases', short: 'Word meaning', covers: 'what a word or phrase means as it is used in the passage' },
];
export const rcTypeById = (id: string) => RC_TYPES.find((t) => t.id === id);

export const RC_AREAS: Record<RcArea, string> = {
  oral: 'Oral health', body: 'Human body', life: 'Life science', earth: 'Earth and space', physical: 'Physical science', history: 'History of science',
};
