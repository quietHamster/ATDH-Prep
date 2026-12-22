// The ATDH sections the app covers, and which section a saved subtest belongs to.
// Perceptual Ability subtests are 'aper', 'view', ...; science topics are 'bio-cell', ...
// Drill sessions over every topic of a science section are saved as 'bio-all' / 'chem-all'.
// Language Usage topics are 'lu-mech', ...; an all-topics drill is saved as 'lu-all'.
// Quantitative Reasoning topics are 'qr-alg', ...; an all-topics drill is saved as 'qr-all'.
// Reading Comprehension attempts are saved by question type ('rc-main', ...); a passage
// drill session is saved as 'rc-passage'.
import { SECTIONS as PAT_SUBTESTS } from './prototype/generators.js';
import { SECTION_INFO, topicById, topicsOf } from './sci/topics';
import { RC_INFO, RC_TYPES, rcTypeById } from './rc/topics';

export type AppSection = 'RC' | 'LU' | 'QR' | 'PAT' | 'BIO' | 'CHEM';

/** In official ATDH order: Reading, Language Usage, Quantitative Reasoning, Perceptual Ability, Biology, Chemistry. */
export const APP_SECTIONS: Array<{ id: AppSection; name: string; short: string; targetSeconds: number }> = [
  { id: 'RC', name: RC_INFO.name, short: RC_INFO.short, targetSeconds: RC_INFO.secondsPerItem },
  { id: 'LU', name: SECTION_INFO.LU.name, short: SECTION_INFO.LU.short, targetSeconds: SECTION_INFO.LU.secondsPerItem },
  { id: 'QR', name: SECTION_INFO.QR.name, short: SECTION_INFO.QR.short, targetSeconds: SECTION_INFO.QR.secondsPerItem },
  { id: 'PAT', name: 'Perceptual Ability', short: 'Perceptual Ability', targetSeconds: 45 },
  { id: 'BIO', name: SECTION_INFO.BIO.name, short: SECTION_INFO.BIO.short, targetSeconds: SECTION_INFO.BIO.secondsPerItem },
  { id: 'CHEM', name: SECTION_INFO.CHEM.name, short: SECTION_INFO.CHEM.short, targetSeconds: SECTION_INFO.CHEM.secondsPerItem },
];
export const sectionInfo = (s: AppSection) => APP_SECTIONS.find((x) => x.id === s)!;

/** Subtests (PAT), topics (science) or question types (reading) of a section, in display order. */
export function subtestsOf(s: AppSection): string[] {
  if (s === 'PAT') return PAT_SUBTESTS.map((x) => x.id);
  if (s === 'RC') return RC_TYPES.map((t) => t.id);
  return topicsOf(s).map((t) => t.id);
}

export function sectionOfSubtest(id: string): AppSection {
  if (PAT_SUBTESTS.some((x) => x.id === id)) return 'PAT';
  const t = topicById(id);
  if (t) return t.section;
  if (id === 'bio-all') return 'BIO';
  if (id === 'chem-all') return 'CHEM';
  if (id === 'lu-all') return 'LU';
  if (id === 'qr-all') return 'QR';
  if (id === 'rc-passage' || rcTypeById(id)) return 'RC';
  return 'PAT';
}

export function subtestLabel(id: string | null): string {
  if (!id) return 'Full Test';
  const p = PAT_SUBTESTS.find((x) => x.id === id);
  if (p) return p.short;
  const t = topicById(id);
  if (t) return t.short;
  const r = rcTypeById(id);
  if (r) return r.short;
  if (id === 'bio-all') return 'All Biology topics';
  if (id === 'chem-all') return 'All Chemistry topics';
  if (id === 'lu-all') return 'All Language Usage topics';
  if (id === 'qr-all') return 'All Quantitative Reasoning topics';
  if (id === 'rc-passage') return 'Passage drill';
  return id;
}
