// General Chemistry question bank (original questions written for Dolphin Preparation).
// Calculation questions with changing numbers live in ../chem-gen.ts.
import type { AuthoredQ } from '../types';
import STOICH from './full/chem-stoich';
import GAS from './full/chem-gas';
import LS from './full/chem-ls';
import SOL from './full/chem-sol';
import AB from './full/chem-ab';
import KTE from './full/chem-kte';
import ATOM from './full/chem-atom';
import NUC from './full/chem-nuc';
import LAB from './full/chem-lab';

const OS = 'OpenStax Chemistry 2e, ch.';

/** The 15 review-sample questions (Phase 7 sample, approved 2026-12-14). */
const SAMPLE: AuthoredQ[] = [
  // ---------------- Stoichiometry and General Concepts
  {
    key: 'stoich-001', topic: 'chem-stoich', level: 1, sorted: true,
    stem: 'When the equation __C<sub>3</sub>H<sub>8</sub> + __O<sub>2</sub> &rarr; __CO<sub>2</sub> + __H<sub>2</sub>O is balanced with the smallest whole numbers, what is the coefficient of O<sub>2</sub>?',
    right: '5',
    wrong: [
      { t: '3', why: 'Three is the coefficient of CO<sub>2</sub> (one per carbon atom).' },
      { t: '4', why: 'Four is the coefficient of H<sub>2</sub>O (8 hydrogen atoms &divide; 2).' },
      { t: '10', why: 'Ten is the number of oxygen <i>atoms</i> needed; each O<sub>2</sub> molecule brings two.' },
    ],
    why: 'Balance C first (3 CO<sub>2</sub>), then H (4 H<sub>2</sub>O). The products hold 3&times;2 + 4&times;1 = 10 O atoms, which is 5 O<sub>2</sub>: C<sub>3</sub>H<sub>8</sub> + 5 O<sub>2</sub> &rarr; 3 CO<sub>2</sub> + 4 H<sub>2</sub>O.',
    ref: `${OS} 4 Stoichiometry of Chemical Reactions`,
  },
  {
    key: 'stoich-002', topic: 'chem-stoich', level: 2, sorted: true,
    stem: 'What is the oxidation number of manganese in potassium permanganate, KMnO<sub>4</sub>?',
    right: '+7',
    wrong: [
      { t: '+2', why: '+2 is manganese in the Mn<sup>2+</sup> ion, not in permanganate.' },
      { t: '+4', why: '+4 is manganese in MnO<sub>2</sub>.' },
      { t: '+8', why: 'This balances only the four oxygens (&minus;8) and forgets potassium’s +1.' },
    ],
    why: 'The compound is neutral. K is +1 and each O is &minus;2, so +1 + Mn + 4(&minus;2) = 0, giving Mn = +7.',
    ref: `${OS} 4 Stoichiometry of Chemical Reactions (4.2 Classifying Chemical Reactions)`,
  },
  {
    key: 'stoich-003', topic: 'chem-stoich', level: 2, sorted: true,
    stem: 'What is the percent by mass of oxygen in water, H<sub>2</sub>O? (H = 1.0, O = 16.0)',
    right: '89%',
    wrong: [
      { t: '11%', why: 'About 11% is the mass percent of hydrogen.' },
      { t: '33%', why: 'One in three atoms is oxygen, but percent composition is by mass, not by number of atoms.' },
      { t: '50%', why: 'Two elements do not mean equal shares; the masses differ.' },
    ],
    why: 'Molar mass of H<sub>2</sub>O = 2(1.0) + 16.0 = 18.0 g/mol. Oxygen share = 16.0 &divide; 18.0 = 0.889, or about 89%.',
    ref: `${OS} 3 Composition of Substances and Solutions`,
  },
  // ---------------- Gases
  {
    key: 'gas-001', topic: 'chem-gas', level: 2, pos: 1,
    stem: 'According to the kinetic molecular theory, the average kinetic energy of the particles in a gas depends only on the:',
    right: 'absolute temperature of the gas',
    wrong: [
      { t: 'pressure of the gas', why: 'At a fixed temperature, changing the pressure does not change the average kinetic energy.' },
      { t: 'molar mass of the gas', why: 'Molar mass changes how fast particles move, but heavier and lighter gases at the same temperature have the same average kinetic energy.' },
      { t: 'volume of the container', why: 'Volume affects how often particles hit the walls, not their average kinetic energy.' },
    ],
    why: 'Average kinetic energy is proportional to the Kelvin temperature (KE<sub>avg</sub> = 3/2 RT per mole), whatever the gas.',
    ref: `${OS} 9 Gases (9.5 The Kinetic-Molecular Theory)`,
  },
  // ---------------- Liquids and Solids
  {
    key: 'ls-001', topic: 'chem-ls', level: 2, pos: 3,
    stem: 'Which of these substances has the highest boiling point?',
    right: 'H<sub>2</sub>O',
    wrong: [
      { t: 'CH<sub>4</sub>', why: 'Methane is nonpolar, with only weak dispersion forces; it boils near &minus;162 &deg;C.' },
      { t: 'HCl', why: 'HCl is polar but cannot hydrogen bond the way water does; it boils near &minus;85 &deg;C.' },
      { t: 'H<sub>2</sub>S', why: 'Sulfur is not electronegative enough for strong hydrogen bonds; H<sub>2</sub>S boils near &minus;60 &deg;C.' },
    ],
    why: 'Water molecules form strong hydrogen bonds (H bonded to O), so much more energy is needed to separate them. Water boils at 100 &deg;C.',
    ref: `${OS} 10 Liquids and Solids (10.1 Intermolecular Forces)`,
  },
  {
    key: 'ls-002', topic: 'chem-ls', level: 1, pos: 0,
    stem: 'What is the name for the phase change from a solid directly to a gas?',
    right: 'Sublimation',
    wrong: [
      { t: 'Deposition', why: 'Deposition is the reverse change, gas directly to solid.' },
      { t: 'Evaporation', why: 'Evaporation is liquid to gas.' },
      { t: 'Fusion', why: 'Fusion (melting) is solid to liquid.' },
    ],
    why: 'Sublimation skips the liquid phase; dry ice (solid CO<sub>2</sub>) sublimes at room pressure.',
    ref: `${OS} 10 Liquids and Solids (10.3 Phase Transitions)`,
  },
  // ---------------- Solutions
  {
    key: 'sol-001', topic: 'chem-sol', level: 2, pos: 2,
    stem: 'Dissolving a nonvolatile solute such as sugar in water does which of the following?',
    right: 'Raises the boiling point and lowers the freezing point',
    wrong: [
      { t: 'Lowers the boiling point and raises the freezing point', why: 'Both effects run the other way: the liquid range gets wider.' },
      { t: 'Raises both the boiling point and the freezing point', why: 'The freezing point goes down, not up (this is why salt melts ice).' },
      { t: 'Raises the vapor pressure of the water', why: 'A nonvolatile solute lowers the vapor pressure.' },
    ],
    why: 'These are colligative properties: dissolved particles lower the vapor pressure, which raises the boiling point and lowers the freezing point. The size of the change depends on the number of solute particles.',
    ref: `${OS} 11 Solutions and Colloids (11.4 Colligative Properties)`,
  },
  // ---------------- Acids and Bases
  {
    key: 'ab-001', topic: 'chem-ab', level: 1, pos: 0,
    stem: 'According to the Br&oslash;nsted-Lowry definition, an acid is a substance that:',
    right: 'donates a proton (H<sup>+</sup>)',
    wrong: [
      { t: 'accepts a proton (H<sup>+</sup>)', why: 'A proton acceptor is a Br&oslash;nsted-Lowry base.' },
      { t: 'accepts an electron pair', why: 'An electron-pair acceptor is a Lewis acid, a different definition.' },
      { t: 'releases hydroxide ions (OH<sup>-</sup>) in water', why: 'That is an Arrhenius base.' },
    ],
    why: 'Br&oslash;nsted-Lowry acids are proton donors and bases are proton acceptors.',
    ref: `${OS} 14 Acid-Base Equilibria (14.1 Brønsted-Lowry Acids and Bases)`,
  },
  {
    key: 'ab-002', topic: 'chem-ab', level: 2, pos: 1,
    stem: 'In the reaction NH<sub>3</sub> + H<sub>2</sub>O &#8652; NH<sub>4</sub><sup>+</sup> + OH<sup>-</sup>, which species is the conjugate acid of NH<sub>3</sub>?',
    right: 'NH<sub>4</sub><sup>+</sup>',
    wrong: [
      { t: 'H<sub>2</sub>O', why: 'Water is the acid in the forward reaction; it gives its proton to NH<sub>3</sub>.' },
      { t: 'OH<sup>-</sup>', why: 'Hydroxide is the conjugate base of water.' },
      { t: 'H<sub>3</sub>O<sup>+</sup>', why: 'Hydronium does not appear in this reaction.' },
    ],
    why: 'NH<sub>3</sub> accepts a proton (acts as a base) and becomes NH<sub>4</sub><sup>+</sup>. A conjugate acid is the base plus one H<sup>+</sup>.',
    ref: `${OS} 14 Acid-Base Equilibria (14.1 Brønsted-Lowry Acids and Bases)`,
  },
  // ---------------- Kinetics, Thermodynamics and Equilibria
  {
    key: 'kte-001', topic: 'chem-kte', level: 2, pos: 3,
    stem: 'For N<sub>2</sub>(g) + 3H<sub>2</sub>(g) &#8652; 2NH<sub>3</sub>(g), &Delta;H is negative. Which change shifts the equilibrium toward making more NH<sub>3</sub>?',
    right: 'Increasing the pressure by reducing the volume',
    wrong: [
      { t: 'Raising the temperature', why: 'The forward reaction releases heat, so adding heat shifts the equilibrium to the left.' },
      { t: 'Removing some H<sub>2</sub>', why: 'Removing a reactant shifts the equilibrium to the left to replace it.' },
      { t: 'Adding a catalyst', why: 'A catalyst speeds both directions equally; the equilibrium does not move.' },
    ],
    why: 'Le Chatelier’s principle: a smaller volume favors the side with fewer gas molecules. The left has 4 moles of gas and the right has 2, so the equilibrium shifts right.',
    ref: `${OS} 13 Fundamental Equilibrium Concepts (13.3 Shifting Equilibria)`,
  },
  {
    key: 'kte-002', topic: 'chem-kte', level: 1, pos: 1,
    stem: 'Which describes an endothermic reaction?',
    right: '&Delta;H is positive, and the reaction absorbs heat from its surroundings.',
    wrong: [
      { t: '&Delta;H is negative, and the reaction releases heat to its surroundings.', why: 'This describes an exothermic reaction.' },
      { t: '&Delta;H is positive, and the reaction releases heat to its surroundings.', why: 'A positive &Delta;H means the system gains heat, so it cannot release heat overall.' },
      { t: '&Delta;H is negative, and the reaction absorbs heat from its surroundings.', why: 'A negative &Delta;H means the system loses heat.' },
    ],
    why: 'Endothermic means heat flows into the system, so its enthalpy rises (&Delta;H &gt; 0) and the surroundings feel colder, as with an instant cold pack.',
    ref: `${OS} 5 Thermochemistry`,
  },
  // ---------------- Atomic and Molecular Structure
  {
    key: 'atom-001', topic: 'chem-atom', level: 2, pos: 2,
    stem: 'What is the molecular geometry of ammonia, NH<sub>3</sub>?',
    right: 'Trigonal pyramidal',
    wrong: [
      { t: 'Trigonal planar', why: 'Trigonal planar has three bonds and no lone pair on the center atom, as in BF<sub>3</sub>.' },
      { t: 'Tetrahedral', why: 'Tetrahedral is the electron-pair geometry of NH<sub>3</sub>; the molecular shape counts only the atoms.' },
      { t: 'Bent', why: 'Bent has two bonds and two lone pairs, as in H<sub>2</sub>O.' },
    ],
    why: 'Nitrogen has three bonding pairs and one lone pair: four electron groups arranged tetrahedrally. With one corner taken by the lone pair, the atoms form a pyramid (about 107&deg;).',
    ref: `${OS} 7 Chemical Bonding and Molecular Geometry (7.6 Molecular Structure and Polarity)`,
  },
  {
    key: 'atom-002', topic: 'chem-atom', level: 2, pos: 0,
    stem: 'Which is the ground-state electron configuration of a sulfur atom (atomic number 16)?',
    right: '1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>4</sup>',
    wrong: [
      { t: '1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>6</sup>', why: 'This has 18 electrons; it is argon.' },
      { t: '1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>2</sup> 3d<sup>2</sup>', why: '3d fills after 4s, and 3p must be full before that, so no 3d electrons appear here.' },
      { t: '1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>1</sup> 3p<sup>5</sup>', why: 'This has 16 electrons, but one moved up from 3s to 3p: an excited state, not the ground state.' },
    ],
    why: 'Fill orbitals in order of energy (1s, 2s, 2p, 3s, 3p) until 16 electrons are placed: 2 + 2 + 6 + 2 + 4 = 16.',
    ref: `${OS} 6 Electronic Structure and Periodic Properties of Elements (6.4 Electronic Structure of Atoms)`,
  },
  // ---------------- Nuclear Reactions
  {
    key: 'nuc-001', topic: 'chem-nuc', level: 2, pos: 3,
    stem: 'When a nucleus undergoes beta-minus (&beta;<sup>-</sup>) decay, what happens to its atomic number and mass number?',
    right: 'The atomic number goes up by 1, and the mass number stays the same.',
    wrong: [
      { t: 'The atomic number goes down by 2, and the mass number goes down by 4.', why: 'This is alpha decay (loss of a helium-4 nucleus).' },
      { t: 'The atomic number goes down by 1, and the mass number stays the same.', why: 'This is positron emission or electron capture.' },
      { t: 'Neither number changes.', why: 'This is gamma emission, which releases only energy.' },
    ],
    why: 'In &beta;<sup>-</sup> decay a neutron becomes a proton and an electron is emitted. One more proton raises the atomic number by 1; the total of protons plus neutrons is unchanged.',
    ref: `${OS} 21 Nuclear Chemistry (21.3 Radioactive Decay)`,
  },
  // ---------------- Laboratory
  {
    key: 'lab-001', topic: 'chem-lab', level: 1, pos: 2,
    stem: 'Which piece of glassware measures exactly 25.00 mL of a solution most precisely, for example for a titration?',
    right: 'A 25 mL volumetric pipet',
    wrong: [
      { t: 'A 50 mL beaker', why: 'Beaker markings are rough estimates (often &plusmn;5%).' },
      { t: 'A 50 mL graduated cylinder', why: 'A graduated cylinder is good to about &plusmn;0.5 mL here, much less precise than a pipet.' },
      { t: 'A 125 mL Erlenmeyer flask', why: 'Erlenmeyer flasks hold and swirl liquids; their marks are only approximate.' },
    ],
    why: 'A volumetric pipet is made to deliver one exact volume (about &plusmn;0.03 mL for 25 mL), which is why it is used to measure out samples for titrations.',
    ref: `${OS} 1 Essential Ideas (1.5 Measurement Uncertainty, Accuracy, and Precision)`,
  },
];

export const CHEM_BANK: AuthoredQ[] = [
  ...SAMPLE,
  ...STOICH, ...GAS, ...LS, ...SOL, ...AB, ...KTE, ...ATOM, ...NUC, ...LAB,
];
