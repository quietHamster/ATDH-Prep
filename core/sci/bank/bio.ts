// Biology question bank (original questions written for Dolphin Preparation).
import type { AuthoredQ } from '../types';
import CELL_1 from './full/bio-cell-1';
import CELL_2 from './full/bio-cell-2';
import DIV from './full/bio-div';
import SF_1 from './full/bio-sf-1';
import SF_2 from './full/bio-sf-2';
import GENET from './full/bio-gen';
import EVO from './full/bio-evo';

const OS = 'OpenStax Biology 2e, ch.';

/** The 20 review-sample questions (Phase 7 sample, approved 2026-12-14). */
const SAMPLE: AuthoredQ[] = [
  // ---------------- Cell and Molecular Biology
  {
    key: 'cell-001', topic: 'bio-cell', level: 1, pos: 0,
    stem: 'In a eukaryotic cell, which organelle makes most of the ATP produced by aerobic respiration?',
    right: 'Mitochondrion',
    wrong: [
      { t: 'Ribosome', why: 'Ribosomes build proteins from mRNA; they do not make ATP.' },
      { t: 'Golgi apparatus', why: 'The Golgi modifies, sorts and packages proteins and lipids.' },
      { t: 'Lysosome', why: 'Lysosomes break down worn-out parts and food particles with digestive enzymes.' },
    ],
    why: 'The citric acid cycle and the electron transport chain, which yield most of the ATP, run in the mitochondrion.',
    ref: `${OS} 4 Cell Structure; ch. 7 Cellular Respiration`,
  },
  {
    key: 'cell-002', topic: 'bio-cell', level: 2, pos: 2,
    stem: 'During which phase of mitosis do sister chromatids separate and move toward opposite poles of the cell?',
    right: 'Anaphase',
    wrong: [
      { t: 'Prophase', why: 'In prophase the chromosomes condense and the spindle starts to form.' },
      { t: 'Metaphase', why: 'In metaphase the chromosomes line up along the middle of the cell; they have not separated yet.' },
      { t: 'Telophase', why: 'In telophase the separated chromosomes are already at the poles and new nuclear envelopes form.' },
    ],
    why: 'Anaphase begins when the cohesin holding sister chromatids together is cut, and the spindle pulls each chromatid to a pole.',
    ref: `${OS} 10 Cell Reproduction`,
  },
  {
    key: 'cell-003', topic: 'bio-cell', level: 2, pos: 1,
    stem: 'A red blood cell is placed in a hypotonic solution. What will most likely happen?',
    right: 'Water moves into the cell, so it swells and may burst.',
    wrong: [
      { t: 'Water moves out of the cell, so it shrinks.', why: 'That happens in a hypertonic solution, where the outside has more solute.' },
      { t: 'There is no net movement of water, so the cell keeps its shape.', why: 'That describes an isotonic solution.' },
      { t: 'Solutes leave the cell by diffusion, so it shrinks.', why: 'The membrane controls solute movement; the big, fast change here is water moving in by osmosis.' },
    ],
    why: 'A hypotonic solution has a lower solute concentration than the cell, so water enters by osmosis. Animal cells have no cell wall to stop them from bursting (lysis).',
    ref: `${OS} 5 Structure and Function of Plasma Membranes`,
  },
  {
    key: 'cell-004', topic: 'bio-cell', level: 2, sorted: true,
    stem: 'What is the net number of ATP molecules made by glycolysis from one molecule of glucose?',
    right: '2',
    wrong: [
      { t: '1', why: 'One net ATP is the yield per pyruvate (half a glucose), not per glucose.' },
      { t: '4', why: 'Four ATP are made in total, but two were spent at the start, so the net gain is two.' },
      { t: '36', why: 'Thirty-some ATP is the approximate total for complete aerobic respiration, not glycolysis alone.' },
    ],
    why: 'Glycolysis spends 2 ATP in its first half and makes 4 ATP in its second half: 4 - 2 = 2 net ATP (plus 2 NADH).',
    ref: `${OS} 7 Cellular Respiration`,
  },
  {
    key: 'cell-005', topic: 'bio-cell', level: 3, pos: 3,
    stem: 'Which statement about enzymes is correct?',
    right: 'An enzyme lowers the activation energy of a reaction and is not used up.',
    wrong: [
      { t: 'An enzyme makes the free-energy change (&Delta;G) of a reaction more negative.', why: 'Enzymes do not change &Delta;G; the energy of reactants and products stays the same.' },
      { t: 'An enzyme shifts the equilibrium of a reaction toward the products.', why: 'Enzymes speed up the forward and reverse reactions alike, so equilibrium does not move; it is only reached sooner.' },
      { t: 'Raising the temperature always increases an enzyme’s activity.', why: 'Above its optimum temperature an enzyme denatures and activity drops.' },
    ],
    why: 'Enzymes are catalysts: they bind substrates at the active site and give the reaction a lower-energy path. They come out unchanged and can be reused.',
    ref: `${OS} 6 Metabolism`,
  },
  {
    key: 'cell-006', topic: 'bio-cell', level: 1, pos: 1,
    stem: 'Which type of biological molecule is made of amino acids joined by peptide bonds?',
    right: 'Proteins',
    wrong: [
      { t: 'Nucleic acids', why: 'Nucleic acids are chains of nucleotides joined by phosphodiester bonds.' },
      { t: 'Polysaccharides', why: 'Polysaccharides are chains of sugars joined by glycosidic bonds.' },
      { t: 'Triglycerides', why: 'A triglyceride is glycerol joined to three fatty acids by ester bonds.' },
    ],
    why: 'A peptide bond forms between the carboxyl group of one amino acid and the amino group of the next; a chain of them is a polypeptide.',
    ref: `${OS} 3 Biological Macromolecules`,
  },
  // ---------------- Diversity of Life
  {
    key: 'div-001', topic: 'bio-div', level: 1, pos: 3,
    stem: 'Which structure is found in both prokaryotic and eukaryotic cells?',
    right: 'Ribosomes',
    wrong: [
      { t: 'A nucleus', why: 'Prokaryotes have no nucleus; their DNA sits in the nucleoid region.' },
      { t: 'Mitochondria', why: 'Mitochondria are membrane-bound organelles found only in eukaryotes.' },
      { t: 'Endoplasmic reticulum', why: 'The ER is a membrane-bound organelle found only in eukaryotes.' },
    ],
    why: 'Every cell makes proteins, so every cell has ribosomes (prokaryotic ribosomes are smaller, 70S, than eukaryotic 80S ones).',
    ref: `${OS} 4 Cell Structure; ch. 22 Prokaryotes`,
  },
  {
    key: 'div-002', topic: 'bio-div', level: 2, pos: 0,
    stem: 'The cell walls of fungi are made mainly of which substance?',
    right: 'Chitin',
    wrong: [
      { t: 'Cellulose', why: 'Cellulose makes up plant cell walls.' },
      { t: 'Peptidoglycan', why: 'Peptidoglycan makes up bacterial cell walls.' },
      { t: 'Keratin', why: 'Keratin is a protein in animal hair, nails and skin, not a cell wall.' },
    ],
    why: 'Fungal walls are built from chitin, the same nitrogen-containing polysaccharide found in insect exoskeletons.',
    ref: `${OS} 24 Fungi`,
  },
  {
    key: 'div-003', topic: 'bio-div', level: 2, pos: 2,
    stem: 'Which statement describes a way viruses differ from bacteria?',
    right: 'Viruses can reproduce only inside a host cell.',
    wrong: [
      { t: 'Every virus particle contains both DNA and RNA.', why: 'A virus carries either DNA or RNA as its genome, not both.' },
      { t: 'Viruses have their own ribosomes.', why: 'Bacteria have ribosomes; viruses do not and use the host cell’s ribosomes.' },
      { t: 'Viruses are killed by antibiotics that block cell-wall synthesis.', why: 'Viruses have no cell wall, so these antibiotics act on bacteria, not viruses.' },
    ],
    why: 'Viruses are not cells. They lack metabolism and ribosomes, so they must take over a host cell to copy themselves.',
    ref: `${OS} 21 Viruses`,
  },
  // ---------------- Structure and Function
  {
    key: 'sf-001', topic: 'bio-sf', level: 1, pos: 1,
    stem: 'In the human lungs, gas exchange between air and blood takes place in the:',
    right: 'alveoli',
    wrong: [
      { t: 'bronchi', why: 'The bronchi carry air into each lung; their walls are too thick for gas exchange.' },
      { t: 'trachea', why: 'The trachea is the windpipe that conducts air to the bronchi.' },
      { t: 'larynx', why: 'The larynx is the voice box at the top of the trachea.' },
    ],
    why: 'Alveoli are tiny thin-walled sacs wrapped in capillaries; oxygen and carbon dioxide diffuse across their walls.',
    ref: `${OS} 39 The Respiratory System`,
  },
  {
    key: 'sf-002', topic: 'bio-sf', level: 2, pos: 3,
    stem: 'How does antidiuretic hormone (ADH) help the body conserve water?',
    right: 'It increases water reabsorption in the collecting ducts of the kidney.',
    wrong: [
      { t: 'It increases the volume of urine produced.', why: 'ADH does the opposite: it makes urine smaller in volume and more concentrated.' },
      { t: 'It increases glucose reabsorption in the proximal tubule.', why: 'Glucose is reabsorbed by transporters in the proximal tubule; ADH does not control this.' },
      { t: 'It widens blood vessels to lower blood pressure.', why: 'ADH (also called vasopressin) narrows blood vessels; it does not widen them.' },
    ],
    why: 'ADH from the posterior pituitary adds water channels (aquaporins) to collecting-duct cells, so more water returns to the blood.',
    ref: `${OS} 41 Osmotic Regulation and Excretion`,
  },
  {
    key: 'sf-003', topic: 'bio-sf', level: 2, pos: 0,
    stem: 'Which is an example of negative feedback?',
    right: 'Rising blood glucose triggers insulin release, which lowers blood glucose.',
    wrong: [
      { t: 'Contractions during labor trigger oxytocin release, which causes stronger contractions.', why: 'The response increases the change, so this is positive feedback.' },
      { t: 'Platelets at a wound release chemicals that attract more platelets.', why: 'Each step adds more of the same response, so this is positive feedback.' },
      { t: 'Rising estrogen before ovulation triggers a surge of LH, which drives estrogen still higher.', why: 'This build-up is a positive feedback loop.' },
    ],
    why: 'In negative feedback the response reverses the change and brings the body back toward its set point, which is how homeostasis is kept.',
    ref: `${OS} 33 The Animal Body: Basic Form and Function`,
  },
  {
    key: 'sf-004', topic: 'bio-sf', level: 1, pos: 2,
    stem: 'Where does most chemical digestion and nutrient absorption take place in humans?',
    right: 'Small intestine',
    wrong: [
      { t: 'Stomach', why: 'Protein digestion begins in the stomach, but little absorption happens there.' },
      { t: 'Large intestine', why: 'The large intestine mainly absorbs water and salts.' },
      { t: 'Esophagus', why: 'The esophagus only moves food to the stomach by peristalsis.' },
    ],
    why: 'Pancreatic enzymes and bile act in the small intestine, and its villi and microvilli give a huge surface for absorption.',
    ref: `${OS} 34 Animal Nutrition and the Digestive System`,
  },
  {
    key: 'sf-005', topic: 'bio-sf', level: 3, pos: 1,
    stem: 'During the rising (depolarization) phase of a neuron’s action potential, the inside of the membrane becomes positive mainly because:',
    right: 'voltage-gated sodium channels open and Na<sup>+</sup> flows into the cell.',
    wrong: [
      { t: 'voltage-gated potassium channels open and K<sup>+</sup> flows into the cell.', why: 'K<sup>+</sup> flows out, not in, and that happens during repolarization.' },
      { t: 'the sodium-potassium pump moves Na<sup>+</sup> into the cell.', why: 'The pump moves Na<sup>+</sup> out of the cell (3 Na<sup>+</sup> out, 2 K<sup>+</sup> in).' },
      { t: 'chloride channels open and Cl<sup>-</sup> flows into the cell.', why: 'Negative ions flowing in make the inside more negative (hyperpolarization).' },
    ],
    why: 'When the membrane reaches threshold, voltage-gated Na<sup>+</sup> channels open; Na<sup>+</sup> rushes in down its concentration and electrical gradient.',
    ref: `${OS} 35 The Nervous System`,
  },
  // ---------------- Genetics
  {
    key: 'genet-001', topic: 'bio-gen', level: 2, sorted: true,
    stem: 'In pea plants, purple flowers (P) are dominant over white flowers (p). Two Pp plants are crossed. What fraction of the offspring is expected to have white flowers?',
    right: '1/4',
    wrong: [
      { t: '0', why: 'Both parents carry a p allele, so pp offspring are possible.' },
      { t: '1/2', why: 'One half is the fraction of Pp (heterozygous) offspring, which are purple.' },
      { t: '3/4', why: 'Three quarters is the fraction with purple flowers (PP or Pp).' },
    ],
    why: 'A Punnett square for Pp &times; Pp gives 1 PP : 2 Pp : 1 pp. Only pp plants are white, so 1/4.',
    ref: `${OS} 12 Mendel's Experiments and Heredity`,
  },
  {
    key: 'genet-002', topic: 'bio-gen', level: 2, pos: 2,
    stem: 'A DNA template strand reads 3′-TACGGA-5′. What is the mRNA transcribed from it?',
    right: '5′-AUGCCU-3′',
    wrong: [
      { t: '5′-ATGCCT-3′', why: 'This uses T, but RNA has uracil (U) instead of thymine.' },
      { t: '5′-UACGGA-3′', why: 'This copies the template (with U for T) instead of pairing with it.' },
      { t: '5′-UCCGUA-3′', why: 'These are the right partner bases, but written backward: mRNA runs antiparallel to the template.' },
    ],
    why: 'RNA polymerase pairs A with U, T with A, C with G and G with C, building mRNA 5′ to 3′ opposite the 3′ to 5′ template: TAC GGA becomes AUG CCU.',
    ref: `${OS} 15 Genes and Proteins`,
  },
  {
    key: 'genet-003', topic: 'bio-gen', level: 3, sorted: true,
    stem: 'Hemophilia A is an X-linked recessive disorder. A woman who is a carrier has children with a man who does not have hemophilia. What is the probability that a son of theirs has hemophilia?',
    right: '1/2',
    wrong: [
      { t: '0', why: 'A son gets his X from his mother, and she carries the allele, so he can be affected.' },
      { t: '1/4', why: 'One quarter is the chance that any child (son or daughter) is an affected son; the question asks about a son.' },
      { t: '1', why: 'The mother has one normal X and one affected X; a son gets either one.' },
    ],
    why: 'A son receives the Y from his father and one of his mother’s two X chromosomes. Half her X chromosomes carry the allele, so each son has a 1/2 chance.',
    ref: `${OS} 13 Modern Understandings of Inheritance`,
  },
  // ---------------- Evolution and Ecology
  {
    key: 'evo-001', topic: 'bio-evo', level: 1, pos: 0,
    stem: 'In the food chain grass &rarr; grasshopper &rarr; frog &rarr; snake, the frog is a:',
    right: 'secondary consumer',
    wrong: [
      { t: 'primary consumer', why: 'The grasshopper eats the producer, so it is the primary consumer.' },
      { t: 'producer', why: 'The grass makes its own food by photosynthesis, so it is the producer.' },
      { t: 'tertiary consumer', why: 'The snake eats the frog, so the snake is the tertiary consumer.' },
    ],
    why: 'The frog eats a primary consumer (the grasshopper), which makes it a secondary consumer on the third trophic level.',
    ref: `${OS} 46 Ecosystems`,
  },
  {
    key: 'evo-002', topic: 'bio-evo', level: 2, pos: 3,
    stem: 'Which statement best describes natural selection?',
    right: 'Individuals with heritable traits that help them survive and reproduce in their environment tend to leave more offspring.',
    wrong: [
      { t: 'Individuals change their traits during their lives to fit the environment and pass those changes on.', why: 'Traits gained during life are not inherited; this is Lamarck’s idea, not natural selection.' },
      { t: 'Mutations happen when an organism needs a new trait.', why: 'Mutations happen at random, whether or not they are useful.' },
      { t: 'Allele frequencies change by chance, mostly in small populations.', why: 'This describes genetic drift, a different cause of evolution.' },
    ],
    why: 'Natural selection needs variation, inheritance and unequal reproductive success. Over generations, helpful heritable traits become more common.',
    ref: `${OS} 19 The Evolution of Populations`,
  },
  {
    key: 'evo-003', topic: 'bio-evo', level: 2, pos: 2,
    stem: 'Which term describes a relationship in which one species benefits and the other is neither helped nor harmed?',
    right: 'Commensalism',
    wrong: [
      { t: 'Mutualism', why: 'In mutualism both species benefit.' },
      { t: 'Parasitism', why: 'In parasitism one species benefits and the host is harmed.' },
      { t: 'Competition', why: 'In competition both species are harmed because they share a limited resource.' },
    ],
    why: 'Commensalism is a +/0 relationship, for example barnacles riding on a whale.',
    ref: `${OS} 45 Population and Community Ecology`,
  },
];

export const BIO_BANK: AuthoredQ[] = [
  ...SAMPLE,
  ...CELL_1, ...CELL_2, ...DIV, ...SF_1, ...SF_2, ...GENET, ...EVO,
];
