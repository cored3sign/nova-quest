/**
 * VALENCE — Chemistry Baseline Star Chart Calibration (6 diagnostic questions across Worlds 1–4)
 * Probes foundational chemical intuition from atomic structure & bonding to pH, kinetics & polymers
 * so learners start right at their true edge.
 */

export const CHEMISTRY_BASELINE = [
  {
    id: 'ch-b1',
    world: 1,
    levelId: 1,
    minGrade: 'explorer',
    topic: 'Inside the Atom',
    q: 'Which subatomic particle strictly decides which element an atom is (its Atomic Number Z)?',
    opts: [
      'The number of protons inside the nucleus',
      'The number of neutrons inside the nucleus',
      'The total number of electrons orbiting the outer edge'
    ],
    ans: 0,
    tip: 'Protons set the element’s ID card! Neutrons change the isotope mass, and electrons change the electric charge.'
  },
  {
    id: 'ch-b2',
    world: 1,
    levelId: 2,
    minGrade: 'voyager',
    topic: 'The Periodic Table Patterns',
    q: 'Why do elements sitting in the same vertical column (group) of the Periodic Table react in similar ways?',
    opts: [
      'Because they all have the exact same atomic mass',
      'Because they share the same number of outer valence electrons',
      'Because they are all liquids at room temperature'
    ],
    ans: 1,
    tip: 'Vertical groups share outer valence electrons — and those outer electrons run chemical bonding!'
  },
  {
    id: 'ch-b3',
    world: 2,
    levelId: 3,
    minGrade: 'voyager',
    topic: 'Ionic & Covalent Bonding',
    q: 'Table salt (NaCl) forms when Sodium transfers one electron to Chlorine. What type of chemical bond holds Na⁺ and Cl⁻ together?',
    opts: [
      'A covalent bond sharing electrons equally',
      'An ionic bond formed by attraction between opposite charges',
      'A metallic bond floating in an electron sea'
    ],
    ans: 1,
    tip: 'Transfer of electrons (metal → nonmetal) creates opposite charges (+ and −) that lock together as an ionic bond!'
  },
  {
    id: 'ch-b4',
    world: 3,
    levelId: 5,
    minGrade: 'navigator',
    topic: 'Balancing Chemical Reactions',
    q: 'Why do chemists balance equations by changing coefficients (like 2 H₂O) instead of changing subscripts (like H₂O₂)?',
    opts: [
      'Because changing a subscript creates a totally different chemical substance',
      'Because subscripts are only allowed for metals',
      'Because coefficients are easier to erase'
    ],
    ans: 0,
    tip: 'Front coefficients count how many molecules participate; subscripts are locked into the molecule’s identity!'
  },
  {
    id: 'ch-b5',
    world: 3,
    levelId: 6,
    minGrade: 'navigator',
    topic: 'Acids, Bases & The pH Scale',
    q: 'Lemon juice sits around pH 2, while black coffee sits around pH 5. How much MORE acidic (higher [H⁺]) is lemon juice?',
    opts: [
      '3 times more acidic',
      '30 times more acidic',
      '1,000 times more acidic (10³)'
    ],
    ans: 2,
    tip: 'Every single step down the pH scale multiplies [H⁺] by 10! Three steps = 10 × 10 × 10 = 1,000×.'
  },
  {
    id: 'ch-b6',
    world: 4,
    levelId: 9,
    minGrade: 'scholar',
    topic: 'Chemical Equilibrium',
    q: 'A reversible reaction has reached dynamic equilibrium. Which statement is ALWAYS true?',
    opts: [
      'The reaction has completely stopped moving',
      'The forward and reverse reaction rates are equal',
      'There are equal amounts of reactants and products'
    ],
    ans: 1,
    tip: 'Dynamic equilibrium means equal RATES (forward = reverse), not necessarily equal concentrations!'
  }
];
