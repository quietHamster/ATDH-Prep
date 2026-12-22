// Module 2: the two ATDH science sections and their topic areas. Module 4 (Language Usage)
// reuses the same machinery: topic drills, Full Test forms, written four-choice questions.
// Source: ADA ATDH Candidate Guide (2024) and ATDH User's Guide (March 2026):
// Biology 30 items / 30 min, General Chemistry 30 items / 30 min. ADA does not publish how
// many items come from each area, so FULL_TEST_MIX below is our estimate from the outline.

export type SciSection = 'BIO' | 'CHEM' | 'LU' | 'QR';
/** Item-id generator name per section (`bio.v1.cell-001`). */
export const SCI_GEN: Record<SciSection, 'bio' | 'chem' | 'lu' | 'qr'> = { BIO: 'bio', CHEM: 'chem', LU: 'lu', QR: 'qr' };

export interface Topic {
  id: string;          // saved as `subtest` on every attempt, e.g. 'bio-cell'
  section: SciSection;
  name: string;
  short: string;
  /** What the official outline lists under this area. */
  covers: string;
}

export const TOPICS: Topic[] = [
  { id: 'bio-cell', section: 'BIO', name: 'Cell and Molecular Biology', short: 'Cell & molecular', covers: 'cell metabolism, cellular processes, organelles, mitosis and meiosis, cell structure, biomolecules' },
  { id: 'bio-div', section: 'BIO', name: 'Diversity of Life', short: 'Diversity of life', covers: 'plants, animals, protists, fungi, bacteria, viruses' },
  { id: 'bio-sf', section: 'BIO', name: 'Structure and Function', short: 'Structure & function', covers: 'homeostasis, communication, nutrient processing, water balance, gas exchange, movement' },
  { id: 'bio-gen', section: 'BIO', name: 'Genetics', short: 'Genetics', covers: 'molecular, human and Mendelian genetics, gene expression' },
  { id: 'bio-evo', section: 'BIO', name: 'Evolution and Ecology', short: 'Evolution & ecology', covers: 'natural selection, ecology' },

  { id: 'chem-stoich', section: 'CHEM', name: 'Stoichiometry and General Concepts', short: 'Stoichiometry', covers: 'percent composition, balancing equations, moles and molar mass, density, calculations from equations, nomenclature, redox, periodic trends' },
  { id: 'chem-gas', section: 'CHEM', name: 'Gases', short: 'Gases', covers: "kinetic molecular theory, Dalton's, Boyle's, Charles's and ideal gas laws" },
  { id: 'chem-ls', section: 'CHEM', name: 'Liquids and Solids', short: 'Liquids & solids', covers: 'intermolecular forces, phase changes, vapor pressure, polarity, properties' },
  { id: 'chem-sol', section: 'CHEM', name: 'Solutions', short: 'Solutions', covers: 'polarity, colligative properties, concentration calculations' },
  { id: 'chem-ab', section: 'CHEM', name: 'Acids and Bases', short: 'Acids & bases', covers: 'pH, strength, Bronsted-Lowry reactions, calculations' },
  { id: 'chem-kte', section: 'CHEM', name: 'Kinetics, Thermodynamics and Equilibria', short: 'Kinetics, thermo & equilibria', covers: "Le Chatelier's principle, laws of thermodynamics, enthalpy and entropy, heat transfer, activation energy, half-life" },
  { id: 'chem-atom', section: 'CHEM', name: 'Atomic and Molecular Structure', short: 'Atomic & molecular', covers: 'electron configuration, Lewis dot diagrams, molecular geometry, bond types, subatomic particles' },
  { id: 'chem-nuc', section: 'CHEM', name: 'Nuclear Reactions', short: 'Nuclear', covers: 'balancing equations, decay processes, particles, terminology' },
  { id: 'chem-lab', section: 'CHEM', name: 'Laboratory', short: 'Laboratory', covers: 'basic techniques, equipment, error analysis, safety, data analysis' },

  // Language Usage: the six content areas of the ATDH User's Guide (March 2026).
  { id: 'lu-mech', section: 'LU', name: 'Spelling, Punctuation and Capitalization', short: 'Spelling & punctuation', covers: 'commonly misspelled words, commas, semicolons, colons, apostrophes, quotation marks, capital letters' },
  { id: 'lu-word', section: 'LU', name: 'Word Usage', short: 'Word usage', covers: 'commonly confused words (affect/effect, fewer/less), the right word for the meaning, idioms and prepositions' },
  { id: 'lu-gram', section: 'LU', name: 'Grammar', short: 'Grammar', covers: 'subject-verb agreement, pronoun-antecedent agreement, pronoun case, verb tense and form, adjectives and adverbs' },
  { id: 'lu-syn', section: 'LU', name: 'Syntax', short: 'Syntax', covers: 'sentence fragments, run-ons and comma splices, dangling and misplaced modifiers, parallel structure' },
  { id: 'lu-org', section: 'LU', name: 'Organization of Ideas', short: 'Organization', covers: 'combining sentences, transitions, showing how ideas relate, revising awkward sentences' },
  // Quantitative Reasoning: the four content areas of the ATDH User's Guide (March 2026).
  { id: 'qr-alg', section: 'QR', name: 'Algebra', short: 'Algebra', covers: 'equations and expressions, inequalities, systems of equations, exponents, factoring and quadratics' },
  { id: 'qr-prob', section: 'QR', name: 'Probability and Statistics', short: 'Probability & statistics', covers: 'probability of one or more events, counting, mean, median, mode, range and spread' },
  { id: 'qr-data', section: 'QR', name: 'Interpreting Tables and Graphs', short: 'Tables & graphs', covers: 'reading and comparing values in tables, bar graphs and line graphs; percents, totals, averages and changes from data' },
  { id: 'qr-word', section: 'QR', name: 'Word Problems', short: 'Word problems', covers: 'percents, ratios and proportions, rates and work, mixtures, money and measurement, setting up equations from words' },
  { id: 'lu-style', section: 'LU', name: 'Style and Tone', short: 'Style & tone', covers: 'formal and objective tone, replacing slang and nonstandard words, wordiness, consistent style' },
];

export const topicsOf = (s: SciSection) => TOPICS.filter((t) => t.section === s);
export const topicById = (id: string) => TOPICS.find((t) => t.id === id);
export const isSciTopic = (id: string) => TOPICS.some((t) => t.id === id);

export const SECTION_INFO: Record<SciSection, { name: string; short: string; items: number; minutes: number; secondsPerItem: number; formSeedOffset: number }> = {
  BIO: { name: 'Biology', short: 'Biology', items: 30, minutes: 30, secondsPerItem: 60, formSeedOffset: 1000 },
  CHEM: { name: 'General Chemistry', short: 'Chemistry', items: 30, minutes: 30, secondsPerItem: 60, formSeedOffset: 1000 },
  // ATDH User's Guide (March 2026): Language Usage 40 items in 30 minutes.
  LU: { name: 'Language Usage', short: 'Language Usage', items: 40, minutes: 30, secondsPerItem: 45, formSeedOffset: 1000 },
  // ATDH User's Guide (March 2026): Quantitative Reasoning 40 items in 45 minutes (67.5 s each).
  QR: { name: 'Quantitative Reasoning', short: 'Quantitative', items: 40, minutes: 45, secondsPerItem: 68, formSeedOffset: 1000 },
};

/** Estimated questions per topic on a Full Test (sums to SECTION_INFO.items per section). */
export const FULL_TEST_MIX: Record<string, number> = {
  'bio-cell': 9, 'bio-div': 5, 'bio-sf': 7, 'bio-gen': 5, 'bio-evo': 4,
  'qr-alg': 10, 'qr-prob': 10, 'qr-data': 10, 'qr-word': 10,
  'lu-mech': 7, 'lu-word': 7, 'lu-gram': 7, 'lu-syn': 7, 'lu-org': 6, 'lu-style': 6,
  'chem-stoich': 6, 'chem-gas': 3, 'chem-ls': 3, 'chem-sol': 3, 'chem-ab': 4, 'chem-kte': 4, 'chem-atom': 4, 'chem-nuc': 2, 'chem-lab': 1,
};
