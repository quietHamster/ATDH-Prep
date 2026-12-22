// Item contract shared by generated items now and hand-written items later.
// Item id = generator + version + seed, so saved history always points at the exact
// question the student saw, even after a generator is rebuilt under a new version.
import { buildSet, type ProtoQuestion, type ProtoSection } from './prototype/generators.js';

export type SectionId = 'PAT' | 'RC' | 'LU' | 'QR' | 'BIO' | 'CHEM';

export interface Item {
  id: string;
  section: SectionId;
  subtest: string;
  difficulty: number | null; // hand-set levels arrive with the Phase 3+ generators
  stem: string;              // HTML
  figure: string;            // HTML/SVG
  options: string[];         // HTML/SVG
  layout: 'row' | 'list' | 'column'; // column: science choices, one per line
  answer: number;            // 0-based
  explanation: string;       // HTML
  /**
   * Question group: several questions on one figure (Cube Counting now, Reading later),
   * each scored separately. `index` is this question's place in the group (0-based).
   */
  group?: { key: string; index: number; size: number };
}

/** Generator version tag for everything carried over from the prototype. */
export const PROTO_VERSION = 'proto1';

/**
 * Prototype generators draw a whole set from one seeded stream, so the seed of a single
 * item is (set number, position in set). Full Test forms use set numbers offset by 1000.
 */
export function protoItemId(subtest: string, seedSet: number, index: number): string {
  return `${subtest}.${PROTO_VERSION}.s${seedSet}.q${index + 1}`;
}

export function parseItemId(id: string): { generator: string; version: string; seed: string } | null {
  const m = /^([a-z0-9_-]+)\.([a-z0-9_-]+)\.(.+)$/i.exec(id);
  return m ? { generator: m[1], version: m[2], seed: m[3] } : null;
}

export function fromPrototype(q: ProtoQuestion, sec: ProtoSection, seedSet: number, index: number): Item {
  return {
    id: protoItemId(sec.id, seedSet, index),
    section: 'PAT',
    subtest: sec.id,
    difficulty: null,
    stem: q.prompt,
    figure: q.figure,
    options: q.options,
    layout: q.layout,
    answer: q.answer,
    explanation: q.explain,
  };
}

export function buildItems(sec: ProtoSection, seedSet: number, n: number): Item[] {
  return buildSet(sec, seedSet, n).map((q, i) => fromPrototype(q, sec, seedSet, i));
}
