// Compact authoring format for the full science bank (Phase 7). Each draft becomes a normal
// AuthoredQ, so the registry, tests and review sheets treat every question the same way.
//
//   k  key ('cell-007')         l  level 1-3           p  place of the right answer (0 = A)
//   s  numeric choices, shown in ascending order (then p is not used)
//   q  stem   a  right answer   w  three [wrong answer, why it is wrong]
//   y  why the right answer is right            c  OpenStax chapter number
//
// Shipped questions keep their key, right answer and p (see ../types.ts).
import type { AuthoredQ, Level } from '../types';

export type W = [string, string];
export interface Draft {
  k: string; l: Level; p?: 0 | 1 | 2 | 3; s?: true;
  q: string; a: string; w: [W, W, W]; y: string; c: number;
}

export const BIO_CHAPTERS: Record<number, string> = {
  1: 'The Study of Life', 2: 'The Chemical Foundation of Life', 3: 'Biological Macromolecules', 4: 'Cell Structure',
  5: 'Structure and Function of Plasma Membranes', 6: 'Metabolism', 7: 'Cellular Respiration', 8: 'Photosynthesis',
  9: 'Cell Communication', 10: 'Cell Reproduction', 11: 'Meiosis and Sexual Reproduction', 12: 'Mendel’s Experiments and Heredity',
  13: 'Modern Understandings of Inheritance', 14: 'DNA Structure and Function', 15: 'Genes and Proteins', 16: 'Gene Expression',
  17: 'Biotechnology and Genomics', 18: 'Evolution and the Origin of Species', 19: 'The Evolution of Populations',
  20: 'Phylogenies and the History of Life', 21: 'Viruses', 22: 'Prokaryotes: Bacteria and Archaea', 23: 'Protists', 24: 'Fungi',
  25: 'Seedless Plants', 26: 'Seed Plants', 27: 'Introduction to Animal Diversity', 28: 'Invertebrates', 29: 'Vertebrates',
  30: 'Plant Form and Physiology', 31: 'Soil and Plant Nutrition', 32: 'Plant Reproduction', 33: 'The Animal Body: Basic Form and Function',
  34: 'Animal Nutrition and the Digestive System', 35: 'The Nervous System', 36: 'Sensory Systems', 37: 'The Endocrine System',
  38: 'The Musculoskeletal System', 39: 'The Respiratory System', 40: 'The Circulatory System', 41: 'Osmotic Regulation and Excretion',
  42: 'The Immune System', 43: 'Animal Reproduction and Development', 44: 'Ecology and the Biosphere', 45: 'Population and Community Ecology',
  46: 'Ecosystems', 47: 'Biodiversity and Conservation',
};

export const CHEM_CHAPTERS: Record<number, string> = {
  1: 'Essential Ideas', 2: 'Atoms, Molecules, and Ions', 3: 'Composition of Substances and Solutions', 4: 'Stoichiometry of Chemical Reactions',
  5: 'Thermochemistry', 6: 'Electronic Structure and Periodic Properties of Elements', 7: 'Chemical Bonding and Molecular Geometry',
  8: 'Advanced Theories of Covalent Bonding', 9: 'Gases', 10: 'Liquids and Solids', 11: 'Solutions and Colloids', 12: 'Kinetics',
  13: 'Fundamental Equilibrium Concepts', 14: 'Acid-Base Equilibria', 15: 'Equilibria of Other Reaction Classes', 16: 'Thermodynamics',
  17: 'Electrochemistry', 18: 'Representative Metals, Metalloids, and Nonmetals', 19: 'Transition Metals and Coordination Chemistry',
  20: 'Organic Chemistry', 21: 'Nuclear Chemistry',
};

export function build(book: 'Biology' | 'Chemistry', topic: string, drafts: Draft[]): AuthoredQ[] {
  const chapters = book === 'Biology' ? BIO_CHAPTERS : CHEM_CHAPTERS;
  return drafts.map((d) => {
    const title = chapters[d.c];
    if (!title) throw new Error(`${d.k}: no OpenStax ${book} 2e chapter ${d.c}`);
    const q: AuthoredQ = {
      key: d.k, topic, level: d.l, stem: d.q, right: d.a,
      wrong: d.w.map(([t, why]) => ({ t, why })) as AuthoredQ['wrong'],
      why: d.y, ref: `OpenStax ${book} 2e, ch. ${d.c} ${title}`,
    };
    if (d.s) q.sorted = true; else q.pos = d.p;
    return q;
  });
}
