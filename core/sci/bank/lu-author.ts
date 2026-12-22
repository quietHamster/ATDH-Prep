// Builds Language Usage questions from the compact draft format described in ./lu.ts.
import type { AuthoredQ, Level } from '../types';

export type W = [string, string];
export interface Draft { k: string; l: Level; p: 0 | 1 | 2 | 3; q: string; a: string; w: [W, W, W]; y: string; r: string }

const TOPIC_OF: Record<string, string> = { mech: 'lu-mech', word: 'lu-word', gram: 'lu-gram', syn: 'lu-syn', org: 'lu-org', style: 'lu-style' };

export function buildLu(drafts: Draft[]): AuthoredQ[] {
  return drafts.map((d) => {
    const topic = TOPIC_OF[d.k.split('-')[0]];
    if (!topic) throw new Error(`${d.k}: key prefix is not a Language Usage topic`);
    return {
      key: d.k, topic, level: d.l, pos: d.p, stem: d.q, right: d.a,
      wrong: d.w.map(([t, why]) => ({ t, why })) as AuthoredQ['wrong'],
      why: d.y, ref: d.r,
    };
  });
}

