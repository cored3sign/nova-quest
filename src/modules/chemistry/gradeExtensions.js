/**
 * VALENCE — Chemistry Grade-Band Extensions
 * - CHEMISTRY_SCHOLAR_EXTENSIONS: Optional 5th analytical synthesis question per Moon (1..10)
 *   for Scholar (Grades 11–12) learners.
 * - CHEMISTRY_EXPLORER_TIPS: Warm, story-first framing tips for Explorer (Grades 5–6) learners.
 */

export const CHEMISTRY_SCHOLAR_EXTENSIONS = {
  1: {
    id: 'ch-s1',
    q: 'SCHOLAR SYNTHESIS: Chlorine has two common isotopes: Cl-35 (about 75%) and Cl-37 (about 25%). Why is Chlorine’s periodic-table atomic mass 35.45 amu instead of exactly 36.0 amu?',
    opts: [
      'Because atomic mass is a weighted average of isotopic masses based on natural abundance — Cl-35 is three times more abundant than Cl-37',
      'Because electrons weigh 0.55 amu inside Chlorine',
      'Because half of all Chlorine atoms lose a proton every second'
    ],
    ans: 0,
    hint: 'Compute 0.75 × 35 + 0.25 × 37 — notice which isotope pulls the average closer!',
    exp: 'Clean isotopic weighting! Weighted abundance explains why nearly every element displays a decimal atomic mass on the Periodic Table.',
    scholar: true
  },
  2: {
    id: 'ch-s2',
    q: 'SCHOLAR SYNTHESIS: Moving from Sodium (Na) to Magnesium (Mg) across Period 3 sharply increases first ionization energy, yet moving to Aluminum (Al) dips slightly. What explains that subtle dip?',
    opts: [
      'Aluminum’s outermost electron enters the higher-energy, slightly shielded 3p subshell, making it marginally easier to remove than a paired 3s electron in Mg',
      'Aluminum has fewer protons than Magnesium',
      'Magnesium is a noble gas'
    ],
    ans: 0,
    hint: 'Compare electron configurations: Mg ends in 3s², while Al begins filling 3p¹!',
    exp: 'Quantum shell elegance! Subshell energy jumps (s → p) create predictable micro-exceptions inside the broad periodic trend.',
    scholar: true
  },
  3: {
    id: 'ch-s3',
    q: 'SCHOLAR SYNTHESIS: MgO melts near 2,850°C while NaCl melts near 801°C. Which factor from Coulomb’s Law (E ∝ q₁q₂ / r) dominates this huge lattice-energy gap?',
    opts: [
      'Mg²⁺ and O²⁻ carry double charges (±2) compared to Na⁺ and Cl⁻ (±1), quadrupling the numerator q₁q₂ and locking the lattice far tighter',
      'MgO is a weak nonpolar gas',
      'NaCl contains covalent triple bonds'
    ],
    ans: 0,
    hint: 'Compare q₁ · q₂ for (+1)(−1) versus (+2)(−2)!',
    exp: 'Electrostatic precision! Charge magnitude dominates lattice energy, explaining why doubly charged ionic ceramics survive extreme furnace temperatures.',
    scholar: true
  },
  4: {
    id: 'ch-s4',
    q: 'SCHOLAR SYNTHESIS: Compare the bond angles of CH₄ (109.5°), NH₃ (107°), and H₂O (104.5°). All three share tetrahedral electron geometry (sp³). Why does the bond angle steadily shrink?',
    opts: [
      'Each added non-bonding lone pair occupies a wider angular cloud than a bonding pair, compressing the remaining bond angles tighter',
      'Hydrogen atoms shrink as you move right across Period 2',
      'Carbon has more lone pairs than Oxygen'
    ],
    ans: 0,
    hint: 'Count lone pairs on the central atom: CH₄ has 0, NH₃ has 1, and H₂O has 2!',
    exp: 'VSEPR refinement! Lone-pair–bonding-pair repulsion exceeds bonding–bonding repulsion, stepping the angle down by ~2.5° per lone pair.',
    scholar: true
  },
  5: {
    id: 'ch-s5',
    q: 'SCHOLAR SYNTHESIS: Using bond energies, a reaction has ΣE(bonds broken) = 900 kJ/mol and ΣE(bonds formed) = 1,150 kJ/mol. What is ΔH and is the reaction exothermic or endothermic?',
    opts: [
      'ΔH = −250 kJ/mol (exothermic), because forming stronger product bonds releases more energy than breaking reactant bonds cost',
      'ΔH = +250 kJ/mol (endothermic)',
      'ΔH = +2,050 kJ/mol (endothermic)'
    ],
    ans: 0,
    hint: 'Breaking bonds costs energy (+); forming bonds releases energy (−): ΔH = Broken − Formed.',
    exp: 'Thermochemistry clarity! Net energy released = 900 − 1,150 = −250 kJ/mol.',
    scholar: true
  },
  6: {
    id: 'ch-s6',
    q: 'SCHOLAR SYNTHESIS: How does a carbonic-acid / bicarbonate buffer (H₂CO₃ / HCO₃⁻) keep blood pH steady when a small amount of strong acid (H⁺) enters the bloodstream?',
    opts: [
      'The conjugate base (HCO₃⁻) absorbs incoming H⁺ ions to form weak H₂CO₃, preventing a drastic spike in free [H⁺]',
      'It boils the blood to vent H⁺ as steam',
      'It permanently converts all water into NaOH'
    ],
    ans: 0,
    hint: 'A buffer pairs a weak acid with its conjugate base so either incoming H⁺ or OH⁻ gets mopped up immediately!',
    exp: 'Buffer mastery! Biological chemistry survives because weak acid–base conjugate pairs absorb pH shocks silently.',
    scholar: true
  },
  7: {
    id: 'ch-s7',
    q: 'SCHOLAR SYNTHESIS: At extremely HIGH pressure and LOW temperature, why does a real gas deviate from the Ideal Gas Law (PV = nRT)?',
    opts: [
      'At close quarters, gas molecules occupy non-negligible finite volume AND experience intermolecular attractions that pull them together',
      'Atoms suddenly disappear into pure vacuum',
      'The gas constant R drops to zero'
    ],
    ans: 0,
    hint: 'Which two ideal-gas assumptions break first when molecules are jammed shoulder-to-shoulder moving slowly?',
    exp: 'Real-gas intuition! Van der Waals corrections adjust for molecular volume (b) and sticky attractions (a) when ideality breaks down.',
    scholar: true
  },
  8: {
    id: 'ch-s8',
    q: 'SCHOLAR SYNTHESIS: In a two-step reaction mechanism where Step 1 is SLOW and Step 2 is FAST, which step determines the overall rate law of the reaction?',
    opts: [
      'The slow Step 1 (the rate-determining step) acts as the bottleneck governing the overall reaction speed',
      'The fast Step 2, because it finishes earliest',
      'Neither step affects the rate law'
    ],
    ans: 0,
    hint: 'Think of a highway merging from 4 lanes into a single narrow bridge — which section sets the traffic flow rate?',
    exp: 'Mechanism rigor! Just like a bottleneck on a highway, the slowest elementary step caps the entire reaction rate.',
    scholar: true
  },
  9: {
    id: 'ch-s9',
    q: 'SCHOLAR SYNTHESIS: A reaction has equilibrium constant K = 1,000 at 298 K, and right now its reaction quotient is Q = 10. Which direction will the reaction spontaneously shift?',
    opts: [
      'Forward (→ toward products) until Q climbs up to match K',
      'Reverse (← toward reactants) to shrink Q',
      'It stays frozen because Q already exists'
    ],
    ans: 0,
    hint: 'Compare Q = 10 against K = 1,000 — are there currently too few products or too many?',
    exp: 'Thermodynamic mastery! Since Q < K, the forward reaction proceeds spontaneously (ΔG < 0) until Q = K.',
    scholar: true
  },
  10: {
    id: 'ch-s10',
    q: 'SCHOLAR SYNTHESIS: Compare addition polymerization (like polyethylene) with condensation polymerization (like nylon or proteins). What key byproduct marks condensation polymerization?',
    opts: [
      'A small molecule (most commonly H₂O) is released each time two monomers link together',
      'Pure metallic sodium is always precipitated',
      'Carbon atoms drop from 4 bonds down to 1 bond'
    ],
    ans: 0,
    hint: 'Think of "condensation" as squeezing out a tiny water molecule as two functional groups snap together!',
    exp: 'Polymer engineering nailed! Addition simply opens double bonds, while condensation eliminates a small molecule like water per link.',
    scholar: true
  }
};

export const CHEMISTRY_EXPLORER_TIPS = {
  1: 'Picture an atom like a tiny sports stadium: the protons and neutrons sit bundled like a marble at the center, while electrons zoom around the outer stands!',
  2: 'Read the Periodic Table like a seating chart — elements sitting in the same column are chemical cousins who share the same outer-ring electron style.',
  3: 'Ionic bonds are like giving away a sticker (snap together with + and −!). Covalent bonds are like holding hands and sharing a pair of stickers!',
  4: 'Electron clouds act like puffed-out balloons tied at the center — they naturally push apart to claim their own 3D space!',
  5: 'Count each color dot on the left and right like a game score — add whole molecules in front until both sides tie perfectly!',
  6: 'Use the pH rainbow as a clue: red/orange = tangy acid (< 7), green = calm pure water (7), blue/purple = soapy base (> 7)!',
  7: 'Wiggle your hands gently for a solid, wave them smoothly for a liquid, and zoom them everywhere for a gas — that’s heat energy in action!',
  8: 'Imagine molecules climbing a hill to react. A catalyst is like discovering a secret flat tunnel right through the mountain!',
  9: 'Think of walking UP a down escalator at the exact same speed — you stay in one spot even though your feet never stop moving!',
  10: 'Carbon is nature’s favorite LEGO brick with 4 snap connectors — chain hundreds together and you get trees, DNA, rubber, and jackets!'
};
