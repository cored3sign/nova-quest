/**
 * VALENCE — Chemistry Deep Curriculum (4 Worlds · 10 Moons · 40 Check-In Questions)
 * Grade-band adaptive (Explorer Gr 5–6 -> Scholar Gr 11–12) with foundational conceptual clarity,
 * real-world lab intuition, and Chemistry Origin flashbacks. Zero test-prep clutter.
 */
import { CHEMISTRY_COMICS } from './comics.js';

export const CHEMISTRY_WORLDS = [
  {
    id: 1,
    name: 'World 1 · Atoms & Elements',
    sub: 'Subatomic Structure, Electron Shells & Periodic Patterns',
    accent: '#2DD4BF',
    badge: 'ATOMS'
  },
  {
    id: 2,
    name: 'World 2 · Bonds & 3D Molecules',
    sub: 'Ionic Lattices, Covalent Sharing, Shapes & Polarity',
    accent: '#38BDF8',
    badge: 'BONDS'
  },
  {
    id: 3,
    name: 'World 3 · Reactions, Energy & Solutions',
    sub: 'Balanced Equations, Acids & Bases, States of Matter',
    accent: '#F59E0B',
    badge: 'REACTIONS'
  },
  {
    id: 4,
    name: 'World 4 · Rates, Equilibrium & Materials',
    sub: 'Collision Kinetics, Catalysts, Le Chatelier & Polymers',
    accent: '#A78BFA',
    badge: 'FRONTIERS'
  }
];

export const CHEMISTRY_LEVELS = [
  {
    id: 1,
    world: 1,
    worldName: 'World 1 · Atoms & Elements',
    worldSub: 'Subatomic Structure, Electron Shells & Periodic Patterns',
    accent: '#2DD4BF',
    icon: 'atom',
    title: 'Inside the Atom',
    subtitle: 'Peek inside matter’s smallest building blocks — protons, neutrons, and orbiting electrons — to see what gives every element its identity.',
    unlockReward: {
      key: 'nova',
      icon: 'sparkles',
      title: 'Coach Nova Unlocked!',
      desc: 'Meet your curious Chemistry guide! Ask Coach Nova anytime for clear analogies, molecular intuition, or spoiler-free lab hints.'
    },
    comic: CHEMISTRY_COMICS[1],
    gradeBriefs: {
      explorer: 'Build real atoms by stacking protons, neutrons, and electrons — discover which particle picks the element’s name!',
      voyager: 'Connect atomic number (Z), mass number (A), and electron shells to identify neutral atoms, ions, and isotopes.',
      navigator: 'Distinguish nuclear identity (protons) from isotope stability (neutrons) and valence-shell reactivity (electrons).',
      scholar: 'Connect quantum shell filling (2n²), average atomic mass weighting from isotopic abundance, and electrostatic nuclear binding.'
    },
    realWorld: 'Everything you touch — your phone screen, the air you breathe, and the calcium in your bones — is built from the exact same three subatomic ingredients arranged in different counts!',
    commonTrap: {
      myth: 'Electrons weigh about the same as protons and neutrons and sit packed evenly inside the atom.',
      truth: 'Protons and neutrons carry 99.9%+ of an atom’s mass inside a tiny nucleus, while virtually weightless electrons move through mostly empty space!'
    },
    missionText: 'Adjust proton, neutron, and electron counts in the 3D Chem Lab to construct the target element and stabilize its charge!',
    formula: {
      eq: 'Z = p⁺    |    A = p⁺ + n⁰    |    Charge = p⁺ − e⁻',
      plain: 'Protons (Z) name the element, protons + neutrons give the mass number (A), and comparing protons to electrons gives the electric charge!',
      units: [
        { sym: 'p⁺', name: 'Proton', desc: 'Charge +1, mass ≈ 1 amu — lives in the nucleus and defines the element' },
        { sym: 'n⁰', name: 'Neutron', desc: 'Charge 0, mass ≈ 1 amu — stabilizes the nucleus and creates isotopes' },
        { sym: 'e⁻', name: 'Electron', desc: 'Charge −1, tiny mass (1/1836 amu) — fills outer shells and drives bonding' }
      ],
      whatIf: 'What if you add 2 extra neutrons to a Carbon-12 atom without changing its protons? It stays Carbon — just heavier Carbon-14, the radioactive isotope scientists use to date ancient artifacts!'
    },
    history: {
      era: '1911 CE',
      who: 'Ernest Rutherford (Gold Foil Experiment)',
      story: 'When Rutherford fired positive alpha particles at razor-thin gold foil, almost all passed straight through — yet a few bounced right back! That shock revealed atoms are mostly empty space with a dense, tiny positive nucleus.'
    },
    quiz: [
      {
        id: 'ch1q1',
        q: 'An atom contains 8 protons, 9 neutrons, and 8 electrons. Which element is it?',
        opts: [
          'Oxygen (Z = 8), because protons set the element identity',
          'Fluorine (Z = 9), because it has 9 neutrons',
          'Carbon (Z = 6), because it is neutral'
        ],
        ans: 0,
        hint: 'Ignore the neutrons and electrons for a moment — only ONE particle sets the Atomic Number Z!',
        exp: 'Spot on! 8 protons always means Oxygen; the 9 neutrons simply make it the Oxygen-17 isotope.',
        boss: false
      },
      {
        id: 'ch1q2',
        q: 'What is the mass number (A) of an atom with 6 protons, 8 neutrons, and 6 electrons?',
        opts: [
          '6',
          '14 (protons + neutrons)',
          '20 (all particles combined)'
        ],
        ans: 1,
        hint: 'Electrons are nearly weightless compared to nuclear particles — add only the heavy particles in the nucleus!',
        exp: 'Clean calculation! Mass number A = 6 protons + 8 neutrons = 14 (Carbon-14).',
        boss: false
      },
      {
        id: 'ch1q3',
        q: 'A Sodium atom normally has 11 protons and 11 electrons. If it loses 1 electron, what is its net electric charge?',
        opts: [
          '−1 (negative ion)',
          '0 (still neutral)',
          '+1 (positive cation, Na⁺)'
        ],
        ans: 2,
        hint: 'Losing a negative (−1) leaves one extra positive proton unmatched: 11 − 10 = ?',
        exp: 'You got it! Charge = p⁺ − e⁻ = 11 − 10 = +1, creating the Na⁺ cation.',
        boss: false
      },
      {
        id: 'ch1q4',
        q: 'BOSS CHECK: In Rutherford’s gold foil experiment, almost all fast particles zipped straight through, while a tiny fraction deflected sharply backward. What did that prove?',
        opts: [
          'Atoms are solid, uniform spheres all the way through',
          'Atoms are mostly empty space with a tiny, dense, positively charged nucleus at the center',
          'Electrons are heavier than protons'
        ],
        ans: 1,
        hint: 'Picture firing tiny marbles through a giant net with a single heavy steel ball hanging in the center!',
        exp: 'World 1 breakthrough! Most space is empty (particles passed right through), while rare direct hits bounced off the dense positive nucleus.',
        boss: true
      }
    ]
  },
  {
    id: 2,
    world: 1,
    worldName: 'World 1 · Atoms & Elements',
    worldSub: 'Subatomic Structure, Electron Shells & Periodic Patterns',
    accent: '#2DD4BF',
    icon: 'layers',
    title: 'The Periodic Table Patterns',
    subtitle: 'Read the Periodic Table like a treasure map where rows stack shells and columns reveal chemical personality, size, and reactivity.',
    unlockReward: {
      key: 'vault',
      icon: 'book-open',
      title: 'Valence Codex Unlocked!',
      desc: 'Every core chemical principle you master now lives in your Valence Codex — complete with key components and "What If?" thought experiments.'
    },
    comic: CHEMISTRY_COMICS[2],
    gradeBriefs: {
      explorer: 'Explore the Periodic Table grid to spot why elements in the same column act like cousins — from fizzy Alkali metals to calm Noble gases!',
      voyager: 'Use periods (rows) and groups (columns) to predict valence electrons, atomic size trends, and metal vs. nonmetal behavior.',
      navigator: 'Explain atomic radius, ionization energy, and electronegativity trends using nuclear charge and electron shielding.',
      scholar: 'Link periodic trends directly to effective nuclear charge (Z_eff), subshell configurations (s, p, d, f), and Coulombic attraction.'
    },
    realWorld: 'Engineers pick Silicon for computer chips because it sits right below Carbon in Group 14 — giving it 4 valence electrons that form ideal crystalline semiconductors!',
    commonTrap: {
      myth: 'Atoms get BIGGER as you move left to right across a row because you keep adding more electrons.',
      truth: 'Atoms actually SHRINK left to right! New electrons enter the SAME shell while extra protons pull that shell tighter toward the nucleus.'
    },
    missionText: 'Select elements across periods and groups in the 3D Chem Lab to compare atomic radius, valence electrons, and reactivity trends!',
    formula: {
      eq: 'Right → smaller radius, higher EN    |    Down ↓ larger radius, lower EN',
      plain: 'Moving across a row adds protons to the same shell (stronger pull → smaller atom); moving down a column adds brand-new shells (bigger atom, weaker outer grip).',
      units: [
        { sym: 'Group', name: 'Vertical Column', desc: 'Shares outer valence electron count and similar chemical reactivity' },
        { sym: 'Period', name: 'Horizontal Row', desc: 'Counts the total number of occupied electron shells (energy levels)' },
        { sym: 'EN', name: 'Electronegativity', desc: 'How strongly an atom pulls shared electrons (peaks at Fluorine, 4.0)' }
      ],
      whatIf: 'What if you drop Potassium (Group 1, Period 4) into water vs. Lithium (Group 1, Period 2)? Both have 1 outer electron, yet Potassium’s electron sits farther from the nucleus — so it escapes faster and reacts far more dramatically!'
    },
    history: {
      era: '1869 CE',
      who: 'Dmitri Mendeleev',
      story: 'Mendeleev sorted 63 known elements by properties and boldly left BLANK gaps for undiscovered elements — predicting the exact mass and density of Gallium and Germanium years before anyone found them!'
    },
    quiz: [
      {
        id: 'ch2q1',
        q: 'Oxygen (O) and Sulfur (S) sit in the same vertical column (Group 16). What do they share?',
        opts: [
          'The exact same atomic mass',
          'The same number of outer valence electrons (6), giving them similar chemical behavior',
          'The same total number of electron shells'
        ],
        ans: 1,
        hint: 'Columns (groups) match outer electrons; rows (periods) match total shells!',
        exp: 'Nice reading! Group 16 elements all carry 6 valence electrons, so they form very similar compounds.',
        boss: false
      },
      {
        id: 'ch2q2',
        q: 'As you move from LEFT to RIGHT across Period 2 (from Lithium to Fluorine), what happens to atomic radius?',
        opts: [
          'It shrinks, because extra protons pull the same electron shell tighter',
          'It doubles in size at every step',
          'It stays completely frozen'
        ],
        ans: 0,
        hint: 'All Period 2 elements use just 2 shells — what does adding more positive protons in the center do to those shells?',
        exp: 'Exact trend! Stronger nuclear charge pulls the electrons inward, shrinking the radius across a period.',
        boss: false
      },
      {
        id: 'ch2q3',
        q: 'Which family of elements (Group 18) is famously unreactive because its outer electron shells are already full?',
        opts: [
          'Alkali metals (Group 1)',
          'Halogens (Group 17)',
          'Noble gases (Group 18)'
        ],
        ans: 2,
        hint: 'Think of Helium, Neon, and Argon — they already sit at stable full shells!',
        exp: 'Correct! Full valence shells make Noble gases remarkably calm and reluctant to bond.',
        boss: false
      },
      {
        id: 'ch2q4',
        q: 'BOSS CHECK: Why is Fluorine (top-right, excluding noble gases) the most electronegative element on the entire Periodic Table?',
        opts: [
          'It is the largest atom with the most electron shells',
          'Its tiny radius and high nuclear pull let its nucleus grip incoming bonding electrons super tightly',
          'It has zero protons'
        ],
        ans: 1,
        hint: 'Picture a magnet: does it pull strongest when the target electron is far away behind many shells, or super close to a strongly positive core?',
        exp: 'Periodic mastery! Small radius + strong effective nuclear pull + 1 spot left in its shell gives Fluorine unmatched electron hunger.',
        boss: true
      }
    ]
  },
  {
    id: 3,
    world: 2,
    worldName: 'World 2 · Bonds & 3D Molecules',
    worldSub: 'Ionic Lattices, Covalent Sharing, Shapes & Polarity',
    accent: '#38BDF8',
    icon: 'network',
    title: 'Ionic & Covalent Bonding',
    subtitle: 'Watch atoms team up by transferring electrons (ionic crystals) or sharing electron pairs (covalent molecules) to reach stable full shells.',
    unlockReward: {
      key: 'profile',
      icon: 'trophy',
      title: 'Hero Profile & Chemistry Origins Unlocked!',
      desc: 'Track your Star mastery across every World, earn lab badges, and unlock Chemistry Origin Flashbacks inside every reaction!'
    },
    comic: CHEMISTRY_COMICS[3],
    gradeBriefs: {
      explorer: 'Snap metals and nonmetals together to build salt crystals, then share electrons between nonmetals to build water and oxygen!',
      voyager: 'Distinguish ionic, covalent, and metallic bonds and predict everyday properties like melting point and conductivity.',
      navigator: 'Use electronegativity differences (ΔEN) to classify ionic, polar covalent, and nonpolar covalent bonds.',
      scholar: 'Connect lattice energy (Coulomb’s law), bond order vs. bond length/enthalpy, and Lewis octet structures with formal charge.'
    },
    realWorld: 'Salt dissolves into moving ions that let water conduct electricity, while sugar stays neutral covalent molecules — that’s why a tiny pinch of salt completely changes water’s electrical behavior!',
    commonTrap: {
      myth: 'Ionic compounds like table salt exist as lonely separate "Na–Cl" pairs floating around like molecules.',
      truth: 'Solid ionic compounds lock into gigantic repeating 3D crystal lattices where every Na⁺ is surrounded by Cl⁻ neighbors on all sides!'
    },
    missionText: 'Pair atoms in the 3D Chem Lab to form stable ionic crystals and single/double/triple covalent bonds!',
    formula: {
      eq: 'Metal + Nonmetal → Ionic (transfer)    |    Nonmetal + Nonmetal → Covalent (share)',
      plain: 'Atoms bond to lower their energy and fill outer valence shells — transferring electrons makes charged ions, while sharing pairs glues atoms into molecules.',
      units: [
        { sym: 'Ionic', name: 'Electron Transfer', desc: 'Large ΔEN (≥ ~1.7); forms high-melting crystalline solids like NaCl' },
        { sym: 'Covalent', name: 'Electron Sharing', desc: 'Small ΔEN; forms discrete molecules like H₂O, CO₂, and O₂' },
        { sym: 'Octet', name: 'Full Outer Shell', desc: 'Many main-group atoms aim for 8 valence electrons (2 for H and He)' }
      ],
      whatIf: 'What if Nitrogen (N₂) used a single bond instead of a triple bond (6 shared electrons)? Air would react far more easily! The ultra-strong triple bond keeps 78% of our atmosphere calm and stable.'
    },
    history: {
      era: '1916 CE',
      who: 'Gilbert N. Lewis',
      story: 'While teaching students at UC Berkeley, Lewis sketched tiny dots around element symbols to visualize outer valence electrons — inventing the Lewis dot diagrams still drawn in every lab on Earth!'
    },
    quiz: [
      {
        id: 'ch3q1',
        q: 'Which pair of elements is MOST likely to form an ionic bond?',
        opts: [
          'Potassium (metal) and Fluorine (nonmetal)',
          'Carbon (nonmetal) and Oxygen (nonmetal)',
          'Two Hydrogen atoms (H and H)'
        ],
        ans: 0,
        hint: 'Ionic bonds pair an eager electron-giver (metal) with an eager electron-taker (nonmetal)!',
        exp: 'Exact match! Potassium transfers an electron to Fluorine, forming K⁺ and F⁻ ions.',
        boss: false
      },
      {
        id: 'ch3q2',
        q: 'How many total electrons are shared in a DOUBLE covalent bond (like O=O)?',
        opts: [
          '2 electrons (1 pair)',
          '4 electrons (2 pairs)',
          '6 electrons (3 pairs)'
        ],
        ans: 1,
        hint: 'Each single bond line represents ONE shared pair (2 electrons).',
        exp: 'Clean count! Two shared pairs = 4 shared electrons.',
        boss: false
      },
      {
        id: 'ch3q3',
        q: 'Why does dissolved table salt (NaCl) conduct electricity in water while dissolved sugar does not?',
        opts: [
          'Salt releases free-moving charged ions (Na⁺ and Cl⁻); sugar stays neutral molecules',
          'Sugar creates magnetic fields that block current',
          'Water turns salt into pure metal'
        ],
        ans: 0,
        hint: 'Electricity in water needs mobile charged particles to carry current!',
        exp: 'Yes! Dissociated ions act like tiny charge carriers swimming through the solution.',
        boss: false
      },
      {
        id: 'ch3q4',
        q: 'BOSS CHECK: Compare a Carbon–Carbon single bond (C–C), double bond (C=C), and triple bond (C≡C). Which statement is TRUE?',
        opts: [
          'Triple bonds are the longest and easiest to snap apart',
          'Triple bonds are the shortest and strongest because 6 shared electrons pull the nuclei closest together',
          'All three bonds have identical length and strength'
        ],
        ans: 1,
        hint: 'Picture holding hands with 1 arm vs. 2 arms vs. 3 strong elastic bands — which pulls closest and strongest?',
        exp: 'Bonding boss cleared! Higher bond order packs more electron glue between nuclei, shortening the bond and boosting strength.',
        boss: true
      }
    ]
  },
  {
    id: 4,
    world: 2,
    worldName: 'World 2 · Bonds & 3D Molecules',
    worldSub: 'Ionic Lattices, Covalent Sharing, Shapes & Polarity',
    accent: '#38BDF8',
    icon: 'box',
    title: 'Molecular Shapes & Polarity',
    subtitle: 'Discover why electron pairs sculpt molecules into exact 3D geometries — and why water’s bent shape powers all life on Earth.',
    unlockReward: {
      key: 'store',
      icon: 'store',
      title: 'Starlight Supply Store Unlocked!',
      desc: 'Spend the Starlight you earn from mastering reactions on cosmic themes, glowing molecular trails, and lab upgrades!'
    },
    comic: CHEMISTRY_COMICS[4],
    gradeBriefs: {
      explorer: 'Spin 3D molecules in space to see why CO₂ is straight, H₂O is bent like a boomerang, and methane looks like a 3D tripod!',
      voyager: 'Use VSEPR repulsion to predict linear, bent, trigonal planar, and tetrahedral shapes from bonding and lone pairs.',
      navigator: 'Combine 3D molecular symmetry with bond polarity to decide whether an entire molecule is polar or nonpolar.',
      scholar: 'Connect hybridization (sp, sp², sp³), lone-pair compression of bond angles, and hydrogen bonding to boiling-point anomalies.'
    },
    realWorld: 'Soap works because every soap molecule is half polar (loves water) and half nonpolar (loves grease) — bridging oil and water so dirt rinses right off your hands!',
    commonTrap: {
      myth: 'If a molecule contains polar bonds, the entire molecule is automatically polar.',
      truth: 'Symmetry can cancel polar pulls! CO₂ has two polar C=O bonds, yet because it is linear (180°), the equal opposite pulls cancel out cleanly.'
    },
    missionText: 'Rotate and tune electron domains and lone pairs in the 3D Chem Lab to build linear, bent, trigonal, and tetrahedral molecules!',
    formula: {
      eq: 'VSEPR: 2 → 180° Linear  |  3 → 120° Planar  |  4 → 109.5° Tetrahedral',
      plain: 'Electron domains (bonds + lone pairs) repel each other to maximize 3D distance — and lone pairs shove bonding pairs even closer together.',
      units: [
        { sym: 'δ+ / δ−', name: 'Partial Charge', desc: 'Slight uneven charge created when one atom pulls shared electrons harder' },
        { sym: 'Lone Pair', name: 'Non-Bonding Pair', desc: 'Occupies extra space on the central atom, bending angles smaller' },
        { sym: 'Dipole', name: 'Molecular Polarity', desc: 'Net directional charge shift — zero if symmetric pulls cancel' }
      ],
      whatIf: 'What if water (H₂O) were straight (180°) instead of bent (104.5°)? Its dipoles would cancel, hydrogen bonds would vanish, and water would boil around −80°C instead of +100°C — no liquid oceans at all!'
    },
    history: {
      era: '1957 CE',
      who: 'Ronald Gillespie & Ronald Nyholm',
      story: 'Expanding earlier repulsion sketches into full VSEPR theory, Gillespie and Nyholm proved you can predict the exact 3D shape of almost any small molecule just by counting electron clouds around the center.'
    },
    quiz: [
      {
        id: 'ch4q1',
        q: 'Why does a water molecule (H₂O) have a bent shape (104.5°) instead of a straight line?',
        opts: [
          'Because two lone pairs on Oxygen push the bonding pairs closer together',
          'Because Hydrogen atoms attract each other into a loop',
          'Because Oxygen only forms ionic bonds'
        ],
        ans: 0,
        hint: 'Remember: non-bonding lone pairs still take up 3D space and repel bonds!',
        exp: 'Exact geometry! Two lone pairs repel strongly, bending H–O–H down to 104.5°.',
        boss: false
      },
      {
        id: 'ch4q2',
        q: 'Which 3D shape forms when a central atom has 4 bonding pairs and 0 lone pairs (like methane, CH₄)?',
        opts: [
          'Linear (180°)',
          'Tetrahedral (109.5°)',
          'Flat square (90°)'
        ],
        ans: 1,
        hint: 'Think in full 3D space — spreading 4 legs evenly beats squishing them onto a flat sheet!',
        exp: 'Spot on! Tetrahedral symmetry maximizes separation at 109.5° in 3D.',
        boss: false
      },
      {
        id: 'ch4q3',
        q: 'Carbon dioxide (CO₂) has two polar C=O bonds, yet the CO₂ molecule is NONPOLAR. Why?',
        opts: [
          'Its straight, symmetric 180° shape makes the two equal pulls cancel out',
          'Carbon and Oxygen have zero electronegativity difference',
          'CO₂ dissolves instantly in pure salt'
        ],
        ans: 0,
        hint: 'Picture two equally strong players pulling a rope in exact opposite directions!',
        exp: 'Clean physics-meets-chemistry! Opposite bond dipoles cancel to a net zero dipole.',
        boss: false
      },
      {
        id: 'ch4q4',
        q: 'BOSS CHECK: Why do oil and water stubbornly separate into two distinct layers?',
        opts: [
          'Water molecules strongly attract other polar water molecules via hydrogen bonds, squeezing nonpolar oil molecules out ("like dissolves like")',
          'Oil molecules are positively charged metals',
          'Water cannot exist as a liquid near carbon atoms'
        ],
        ans: 0,
        hint: 'Ask which molecules can form strong δ+/δ− attractions with each other!',
        exp: 'World 2 mastered! Polar water prefers bonding with polar neighbors, leaving nonpolar oil floating separately.',
        boss: true
      }
    ]
  },
  {
    id: 5,
    world: 3,
    worldName: 'World 3 · Reactions, Energy & Solutions',
    worldSub: 'Balanced Equations, Acids & Bases, States of Matter',
    accent: '#F59E0B',
    icon: 'scale',
    title: 'Balancing Chemical Reactions',
    subtitle: 'Track every atom across reactions to obey Conservation of Mass — and see why bond changes release or absorb heat.',
    comic: CHEMISTRY_COMICS[5],
    gradeBriefs: {
      explorer: 'Act like an atomic referee! Add whole molecules on both sides until every color dot matches cleanly.',
      voyager: 'Balance synthesis, combustion, and single-replacement equations using coefficients — never altering subscripts.',
      navigator: 'Connect balanced mole ratios (stoichiometry) to limiting reactants and exothermic vs. endothermic enthalpy (ΔH).',
      scholar: 'Calculate reaction enthalpy from bond energies (ΔH ≈ ΣE_broken − ΣE_formed) and analyze limiting-reagent yields.'
    },
    realWorld: 'Car airbags deploy in milliseconds using a carefully balanced chemical reaction that converts a tiny solid pellet into exact measured liters of harmless nitrogen gas!',
    commonTrap: {
      myth: 'When a log burns down to a tiny pile of ash, the missing mass was destroyed forever.',
      truth: 'Zero atoms vanish! The "missing" mass escaped into the air as invisible CO₂ and H₂O vapor — total mass stays identical.'
    },
    missionText: 'Tune reactant and product coefficients in the 3D Chem Lab until the atomic scales lock in perfect balance!',
    formula: {
      eq: 'Mass(reactants) = Mass(products)    |    ΔH = ΣBonds broken − ΣBonds formed',
      plain: 'Balance atoms using ONLY front coefficients (like 2 H₂O). Reactions with ΔH < 0 release heat (exothermic); ΔH > 0 absorb heat (endothermic).',
      units: [
        { sym: 'Coeff', name: 'Coefficient', desc: 'Big front number multiplying the entire molecule formula' },
        { sym: 'Sub', name: 'Subscript', desc: 'Locked small number defining atoms inside a single molecule' },
        { sym: 'ΔH', name: 'Enthalpy Change', desc: 'Net heat released (−) or absorbed (+) during the reaction' }
      ],
      whatIf: 'What if you burn hydrogen fuel with too little oxygen? Hydrogen becomes the excess reactant and oxygen becomes the LIMITING reactant — stopping the reaction the instant O₂ runs out!'
    },
    history: {
      era: '1789 CE',
      who: 'Antoine Lavoisier',
      story: 'Using ultra-precise glass scales inside sealed flasks, Lavoisier proved that even dramatic fires and rusting never create or destroy mass — founding modern quantitative chemistry.'
    },
    quiz: [
      {
        id: 'ch5q1',
        q: 'Which coefficients correctly balance the water-forming equation: __ H₂ + __ O₂ → __ H₂O?',
        opts: [
          '1, 1, 1',
          '2, 1, 2',
          '2, 2, 2'
        ],
        ans: 1,
        hint: 'Count the Oxygen atoms first: O₂ has 2 oxygens on the left, so start by putting a 2 in front of H₂O!',
        exp: 'Perfect balance! 2 H₂ + 1 O₂ → 2 H₂O gives 4 H and 2 O on both sides.',
        boss: false
      },
      {
        id: 'ch5q2',
        q: 'Why must you NEVER change a subscript (like turning H₂O into H₂O₂) while balancing an equation?',
        opts: [
          'Because changing a subscript transforms the substance into a completely different chemical',
          'Because subscripts are only used in biology',
          'Because coefficients can only be odd numbers'
        ],
        ans: 0,
        hint: 'H₂O is safe drinking water; H₂O₂ is hydrogen peroxide!',
        exp: 'Golden rule locked in! Only adjust front coefficients to count molecules.',
        boss: false
      },
      {
        id: 'ch5q3',
        q: 'A cold pack snaps and immediately turns icy as it absorbs heat from the room. What type of reaction is this?',
        opts: [
          'Exothermic (releases heat)',
          'Endothermic (absorbs heat, ΔH > 0)',
          'Nuclear fusion'
        ],
        ans: 1,
        hint: 'Heat is entering the reaction pack from your hand — "endo" means inward!',
        exp: 'Right on! Absorbing thermal energy from the surroundings makes the pack feel cold.',
        boss: false
      },
      {
        id: 'ch5q4',
        q: 'BOSS CHECK: You react 3 moles of H₂ with 1 mole of O₂ (2 H₂ + O₂ → 2 H₂O). How many moles of H₂O can form, and which reactant is left over?',
        opts: [
          '2 moles of H₂O form; 1 mole of H₂ is left over (O₂ is limiting)',
          '3 moles of H₂O form with nothing left over',
          '1 mole of H₂O forms; O₂ is left over'
        ],
        ans: 0,
        hint: 'Every 1 mole of O₂ pairs with exactly 2 moles of H₂ to make 2 moles of H₂O — compare with the 3 moles of H₂ you started with!',
        exp: 'Stoichiometry mastery! O₂ runs out first after producing 2 moles of H₂O, leaving 1 mole of H₂ untouched.',
        boss: true
      }
    ]
  },
  {
    id: 6,
    world: 3,
    worldName: 'World 3 · Reactions, Energy & Solutions',
    worldSub: 'Balanced Equations, Acids & Bases, States of Matter',
    accent: '#F59E0B',
    icon: 'droplets',
    title: 'Acids, Bases & The pH Scale',
    subtitle: 'Explore the 0–14 pH rainbow, uncover its 10× logarithmic power, and watch acids and bases neutralize into salt and water.',
    comic: CHEMISTRY_COMICS[6],
    gradeBriefs: {
      explorer: 'Test everyday liquids from lemon juice to soap and watch the glowing pH indicator shift colors across 0 to 14!',
      voyager: 'Compare H⁺-donating acids with OH⁻-producing bases and predict the outcome of neutralization reactions.',
      navigator: 'Use the logarithmic nature of pH (ΔpH = 1 → 10× change) to compare ion concentrations quantitatively.',
      scholar: 'Connect pH = −log₁₀[H⁺], K_w = [H⁺][OH⁻] = 10⁻¹⁴, strong vs. weak dissociation, and biological buffer systems.'
    },
    realWorld: 'Your blood stays locked in a razor-thin window between pH 7.35 and 7.45 using natural carbonic-acid buffers — even tiny shifts can disrupt vital enzymes!',
    commonTrap: {
      myth: 'A solution at pH 3 is only "1 unit" stronger than pH 4.',
      truth: 'pH is logarithmic (base 10): pH 3 contains 10 TIMES more H⁺ ions than pH 4, and 100 TIMES more than pH 5!'
    },
    missionText: 'Blend acids, bases, and water in the 3D Chem Lab to hit the target pH indicator color and neutralize the beaker!',
    formula: {
      eq: 'pH = −log₁₀[H⁺]    |    Acid + Base → Salt + H₂O',
      plain: 'Lower pH means higher [H⁺] (acidic < 7); higher pH means higher [OH⁻] (basic > 7); pH 7 is neutral pure water.',
      units: [
        { sym: 'pH < 7', name: 'Acidic', desc: 'Donates H⁺ (protons); sour taste, turns litmus red' },
        { sym: 'pH = 7', name: 'Neutral', desc: 'Balanced [H⁺] = [OH⁻], like pure water at 25°C' },
        { sym: 'pH > 7', name: 'Basic (Alkaline)', desc: 'Accepts H⁺ / yields OH⁻; slippery feel, turns litmus blue' }
      ],
      whatIf: 'What if you dilute a strong acid beaker with 10× more pure water? Its pH moves up by 1 full step (e.g., pH 2 → pH 3) because the H⁺ ions are spread across 10× the volume!'
    },
    history: {
      era: '1909 CE',
      who: 'Søren Sørensen (Carlsberg Laboratory)',
      story: 'Tired of writing tiny decimals like 0.0000001 M for hydrogen ions while studying fermentation, Sørensen invented the clean "pH" shorthand — turning ugly scientific notation into a simple 0–14 scale.'
    },
    quiz: [
      {
        id: 'ch6q1',
        q: 'Which pH value represents a strongly BASIC (alkaline) solution?',
        opts: [
          'pH 2',
          'pH 7',
          'pH 12'
        ],
        ans: 2,
        hint: 'Pure water sits in the middle at 7 — acids are below 7 and bases climb above 7!',
        exp: 'Clean read! pH 12 is strongly basic and rich in OH⁻ ions.',
        boss: false
      },
      {
        id: 'ch6q2',
        q: 'Vinegar has a pH of about 3, while pure water has a pH of 7. How many times more H⁺ ions are in vinegar?',
        opts: [
          '4 times more',
          '40 times more',
          '10,000 times more (10⁴)'
        ],
        ans: 2,
        hint: 'Each pH step is a factor of 10: 7 − 3 = 4 steps → multiply 10 by itself 4 times!',
        exp: 'Logarithm nailed! 10 × 10 × 10 × 10 = 10,000× more hydrogen ions.',
        boss: false
      },
      {
        id: 'ch6q3',
        q: 'What are the two typical products when a strong acid (like HCl) neutralizes a strong base (like NaOH)?',
        opts: [
          'Salt and water (NaCl + H₂O)',
          'Pure oxygen gas and carbon',
          'Two stronger acids'
        ],
        ans: 0,
        hint: 'Pair H⁺ with OH⁻ first — what familiar liquid forms?',
        exp: 'Exactly right! H⁺ + OH⁻ forms water, and the remaining ions pair into an ionic salt.',
        boss: false
      },
      {
        id: 'ch6q4',
        q: 'BOSS CHECK: Why is a "strong" acid (like HCl) different from a "concentrated" acid?',
        opts: [
          'Strength measures how completely molecules dissociate into ions; concentration measures how many moles are dissolved per liter of water',
          'They mean the exact same thing',
          'Strong acids have a pH above 10'
        ],
        ans: 0,
        hint: 'Can you have a very dilute bottle of a strong acid — or a very concentrated bottle of a weak acid?',
        exp: 'Precision chemistry! A 0.001 M HCl solution is still a STRONG acid (100% ionized), just dilute!',
        boss: true
      }
    ]
  },
  {
    id: 7,
    world: 3,
    worldName: 'World 3 · Reactions, Energy & Solutions',
    worldSub: 'Balanced Equations, Acids & Bases, States of Matter',
    accent: '#F59E0B',
    icon: 'flame',
    title: 'States of Matter & Kinetic Energy',
    subtitle: 'Heat particles up to see solids melt, liquids boil along flat temperature plateaus, and bouncing gas molecules build pressure.',
    comic: CHEMISTRY_COMICS[7],
    gradeBriefs: {
      explorer: 'Crank the heat slider in the 3D particle chamber and watch vibrating ice crystals loosen into liquid and zip away as gas!',
      voyager: 'Connect kinetic energy to temperature, heating-curve plateaus, and how volume & temperature shift gas pressure.',
      navigator: 'Apply the Ideal Gas Law (PV = nRT) and distinguish intermolecular forces from intramolecular covalent bonds.',
      scholar: 'Link Maxwell–Boltzmann speed distributions, latent heat (ΔH_fus / ΔH_vap), and real-gas deviations at high pressure.'
    },
    realWorld: 'Pressure cookers boil food faster because trapping steam raises pressure above 1 atm — forcing water to stay liquid above 100°C so food cooks at higher heat!',
    commonTrap: {
      myth: 'When water boils at 100°C, the covalent O–H bonds inside water molecules break apart into H₂ and O₂ gas.',
      truth: 'Boiling only separates whole H₂O molecules from EACH OTHER (breaking intermolecular hydrogen bonds) — steam is still intact H₂O!'
    },
    missionText: 'Adjust heat energy and container volume in the 3D Chem Lab to trigger phase transitions and track pressure (PV = nRT)!',
    formula: {
      eq: 'PV = nRT    |    KE_avg ∝ T (Kelvin)',
      plain: 'Temperature measures average particle motion. Higher T, more gas moles (n), or smaller volume (V) increases wall collisions — raising pressure (P).',
      units: [
        { sym: 'P', name: 'Pressure', desc: 'Force of gas particles colliding with container walls (atm or kPa)' },
        { sym: 'V', name: 'Volume', desc: '3D space available for gas particles to roam (liters)' },
        { sym: 'T', name: 'Kelvin Temp', desc: 'Absolute temperature (K = °C + 273.15); 0 K stops classical motion' }
      ],
      whatIf: 'What if you double the Kelvin temperature of a rigid, sealed gas tank (keeping V and n fixed)? Particle speeds climb, collisions hit harder and more often, and pressure exactly DOUBLES!'
    },
    history: {
      era: '1662 CE',
      who: 'Robert Boyle',
      story: 'Using a J-shaped glass tube and trapped air, Boyle discovered one of the cleanest inverse laws in science: squeeze a gas to half its volume at steady temperature and its pressure doubles!'
    },
    quiz: [
      {
        id: 'ch7q1',
        q: 'While a pot of pure water is actively boiling at 100°C, why does its thermometer stay flat at 100°C?',
        opts: [
          'Because added heat is spent breaking attractions between molecules rather than speeding them up',
          'Because the stove suddenly stopped sending energy',
          'Because steam destroys thermometers'
        ],
        ans: 0,
        hint: 'Energy can either raise kinetic energy (temperature) OR loosen attractions (phase change)!',
        exp: 'Exact insight! During a phase-change plateau, all heat becomes latent energy separating molecules.',
        boss: false
      },
      {
        id: 'ch7q2',
        q: 'You squeeze a flexible syringe full of gas down to HALF its original volume at constant temperature. What happens to its pressure?',
        opts: [
          'It drops to half',
          'It stays unchanged',
          'It doubles (Boyle’s Law: PV = constant)'
        ],
        ans: 2,
        hint: 'Same number of bouncing particles trapped inside half the room — do wall hits go up or down?',
        exp: 'Spot on! Halving volume doubles collision frequency, doubling pressure.',
        boss: false
      },
      {
        id: 'ch7q3',
        q: 'When liquid water turns into steam, what actually breaks apart?',
        opts: [
          'Intermolecular attractions (hydrogen bonds) between separate H₂O molecules',
          'The covalent O–H bonds inside every water molecule',
          'The protons inside the oxygen nucleus'
        ],
        ans: 0,
        hint: 'Is steam made of H₂O vapor, or explosive hydrogen + oxygen gas?',
        exp: 'Great catch! Phase changes are physical — each H₂O molecule stays completely intact.',
        boss: false
      },
      {
        id: 'ch7q4',
        q: 'BOSS CHECK: Using PV = nRT, a sealed tank holds gas at 300 K and 2.0 atm. If you heat the rigid tank to 600 K, what is the new pressure?',
        opts: [
          '1.0 atm',
          '4.0 atm (doubles because Kelvin temperature doubled)',
          '2.0 atm'
        ],
        ans: 1,
        hint: 'With V and n constant, P is directly proportional to Kelvin temperature T!',
        exp: 'World 3 cleared! 600 K is 2 × 300 K, so pressure doubles from 2.0 atm to 4.0 atm.',
        boss: true
      }
    ]
  },
  {
    id: 8,
    world: 4,
    worldName: 'World 4 · Rates, Equilibrium & Materials',
    worldSub: 'Collision Kinetics, Catalysts, Le Chatelier & Polymers',
    accent: '#A78BFA',
    icon: 'zap',
    title: 'Reaction Speed & Catalysts',
    subtitle: 'Control how fast chemistry happens using collision theory — and watch catalysts carve a low-energy shortcut without getting consumed.',
    comic: CHEMISTRY_COMICS[8],
    gradeBriefs: {
      explorer: 'Turn up temperature, crowd more particles in, and drop in a catalyst to see collisions spark into products way faster!',
      voyager: 'Explain all four speed dials (temperature, concentration, surface area, catalyst) using collision theory.',
      navigator: 'Read reaction-coordinate diagrams to distinguish activation energy (Eₐ) from overall enthalpy change (ΔH).',
      scholar: 'Connect the Arrhenius equation (k = Ae^(−Eₐ/RT)) to rate laws, reaction orders, and multi-step rate-determining steps.'
    },
    realWorld: 'Enzymes inside your stomach are nature’s precision catalysts — breaking down lunch in hours instead of the decades it would take without them!',
    commonTrap: {
      myth: 'A catalyst gives extra energy to reactants and gets permanently used up once the reaction ends.',
      truth: 'A catalyst lowers the Activation Energy (Eₐ) barrier via an alternate pathway and pops right back out unchanged, ready to repeat millions of times!'
    },
    missionText: 'Adjust temperature, concentration, and catalyst mode in the 3D Chem Lab to clear the Eₐ barrier and hit the target rate!',
    formula: {
      eq: 'Rate ∝ effective collisions/s    |    k = A · e^(−Eₐ / RT)',
      plain: 'Reactions speed up when more collisions occur AND a bigger fraction clear the Activation Energy (Eₐ) hill with the right orientation.',
      units: [
        { sym: 'Eₐ', name: 'Activation Energy', desc: 'Minimum collision energy needed to start transforming reactants' },
        { sym: 'k', name: 'Rate Constant', desc: 'Speed multiplier — jumps exponentially when T rises or Eₐ drops' },
        { sym: 'Cat', name: 'Catalyst', desc: 'Reusable helper that lowers Eₐ without changing ΔH' }
      ],
      whatIf: 'What if you grind a solid tablet into fine powder before dropping it into water? You keep the exact same mass, yet multiply the exposed surface area — launching the reaction speed sky-high!'
    },
    history: {
      era: '1889 CE',
      who: 'Svante Arrhenius',
      story: 'Arrhenius noticed that raising temperature by just 10°C often doubled reaction speed — leading to the famous Eₐ "energy hill" equation that guides every chemical plant and battery design today.'
    },
    quiz: [
      {
        id: 'ch8q1',
        q: 'Which two conditions must a collision meet in order to successfully form products?',
        opts: [
          'Enough energy (≥ Eₐ) AND the proper molecular orientation',
          'Sub-zero temperature and zero pressure',
          'Matching atomic masses only'
        ],
        ans: 0,
        hint: 'Imagine fitting a key into a lock: it needs enough push AND the right angle!',
        exp: 'Clean collision theory! Hard enough + right angle = successful reaction.',
        boss: false
      },
      {
        id: 'ch8q2',
        q: 'How does adding a catalyst speed up a chemical reaction?',
        opts: [
          'It raises the temperature of the beaker automatically',
          'It provides an alternate pathway with a lower Activation Energy (Eₐ) without being consumed',
          'It changes the final products into a new element'
        ],
        ans: 1,
        hint: 'Think of carving a tunnel through a mountain instead of climbing over the peak!',
        exp: 'Yes! Lowering Eₐ lets way more collisions clear the barrier every second.',
        boss: false
      },
      {
        id: 'ch8q3',
        q: 'Why does powdered sugar dissolve and react much faster than a solid sugar cube of the same mass?',
        opts: [
          'Powder has a much larger exposed surface area for collisions',
          'Powder is a different chemical formula',
          'A cube has lower density than powder'
        ],
        ans: 0,
        hint: 'Where can water molecules actually touch the sugar — inside the block or on its outer faces?',
        exp: 'Exact intuition! Breaking solids apart multiplies collision contact sites.',
        boss: false
      },
      {
        id: 'ch8q4',
        q: 'BOSS CHECK: Compare an uncatalyzed reaction with a catalyzed version of the exact same reaction. Which quantity stays COMPLETELY UNCHANGED?',
        opts: [
          'The activation energy (Eₐ)',
          'The overall enthalpy change (ΔH) between reactants and products',
          'The time needed to finish the reaction'
        ],
        ans: 1,
        hint: 'A tunnel through a mountain lowers the climb — does it change the height of the starting valley or ending valley?',
        exp: 'Kinetics mastery! Catalysts lower the peak (Eₐ) and boost speed, never shifting start or end energies (ΔH).',
        boss: true
      }
    ]
  },
  {
    id: 9,
    world: 4,
    worldName: 'World 4 · Rates, Equilibrium & Materials',
    worldSub: 'Collision Kinetics, Catalysts, Le Chatelier & Polymers',
    accent: '#A78BFA',
    icon: 'arrow-left-right',
    title: 'Chemical Equilibrium',
    subtitle: 'See how reversible reactions balance in nonstop two-way traffic — and predict which way a system shifts when poked.',
    comic: CHEMISTRY_COMICS[9],
    gradeBriefs: {
      explorer: 'Watch molecules trade back and forth nonstop in a closed box — discover why the colors settle steady even though particles keep moving!',
      voyager: 'Distinguish equal forward/reverse rates from equal amounts and predict shifts using Le Chatelier’s Principle.',
      navigator: 'Write equilibrium expressions (K = [products]/[reactants]) and predict temperature, concentration, and pressure shifts.',
      scholar: 'Compare reaction quotient Q vs. K, link ΔG° = −RT ln K, and optimize industrial yields like the Haber–Bosch process.'
    },
    realWorld: 'A sealed soda bottle sits in equilibrium between dissolved CO₂ and gas CO₂ above the liquid. Crack the cap, drop the pressure, and Le Chatelier shifts CO₂ right out as fizzy bubbles!',
    commonTrap: {
      myth: 'At equilibrium, there must be an exact 50/50 split of reactants and products, and all motion stops.',
      truth: 'Dynamic equilibrium means forward RATE equals reverse RATE nonstop — concentrations stay steady, yet can easily be 90% products and 10% reactants!'
    },
    missionText: 'Perturb reactant concentration, pressure, and temperature in the 3D Chem Lab and watch Le Chatelier restore balance!',
    formula: {
      eq: 'Rate_f = Rate_r    |    K = [Products]ⁿ / [Reactants]ᵐ',
      plain: 'At dynamic equilibrium, forward and reverse speeds match. Poke the system (concentration, pressure, or heat) and it shifts to oppose the change.',
      units: [
        { sym: 'K', name: 'Equilibrium Constant', desc: 'Ratio of products to reactants at balance; depends ONLY on temperature' },
        { sym: 'Q', name: 'Reaction Quotient', desc: 'Current ratio right now; if Q < K, reaction shifts forward (→)' },
        { sym: '⇄', name: 'Reversible Arrow', desc: 'Shows both forward and reverse reactions occur simultaneously' }
      ],
      whatIf: 'What if you add a catalyst to a system already at equilibrium? Forward AND reverse rates speed up identically — so equilibrium does NOT shift left or right at all!'
    },
    history: {
      era: '1884 CE',
      who: 'Henri Louis Le Chatelier',
      story: 'Studying blast-furnace chemistry, Le Chatelier formulated one of science’s most reliable instincts: any system in equilibrium pushes back against outside stress to find a fresh balance.'
    },
    quiz: [
      {
        id: 'ch9q1',
        q: 'Which statement is ALWAYS true when a closed chemical system reaches dynamic equilibrium?',
        opts: [
          'All chemical reactions freeze completely',
          'Forward and reverse reaction rates are equal',
          'Reactant and product concentrations are equal'
        ],
        ans: 1,
        hint: 'Picture walking UP a down escalator so you stay level — is anyone standing still?',
        exp: 'Nailed it! Equal rates keep macro amounts constant while micro traffic runs nonstop.',
        boss: false
      },
      {
        id: 'ch9q2',
        q: 'For the equilibrium N₂ + 3 H₂ ⇄ 2 NH₃ (gas), what happens if you inject EXTRA N₂ gas?',
        opts: [
          'Equilibrium shifts RIGHT (toward NH₃) to consume the extra N₂',
          'Equilibrium shifts LEFT to make even more N₂',
          'Nothing changes'
        ],
        ans: 0,
        hint: 'Le Chatelier always pushes back against what you just added!',
        exp: 'Clean shift! Extra reactant pushes forward traffic up, producing more NH₃.',
        boss: false
      },
      {
        id: 'ch9q3',
        q: 'In that same gas reaction (4 moles of gas on left ⇄ 2 moles of gas on right), what happens if you INCREASE pressure by shrinking the container?',
        opts: [
          'Shifts toward the side with fewer gas moles (RIGHT, toward 2 NH₃)',
          'Shifts toward the side with more gas moles (LEFT)',
          'Stops the reaction permanently'
        ],
        ans: 0,
        hint: 'Less crowded gas moles relieve the squeeze!',
        exp: 'Spot on! Shifting right turns 4 gas molecules into 2, easing the pressure.',
        boss: false
      },
      {
        id: 'ch9q4',
        q: 'BOSS CHECK: An engineer adds an iron catalyst to the Haber–Bosch equilibrium chamber. How does the catalyst affect the equilibrium constant K and final NH₃ yield?',
        opts: [
          'It doubles K and produces twice as much NH₃ at balance',
          'It leaves K and the equilibrium position unchanged — it only helps the chamber reach equilibrium much faster',
          'It forces the reaction to reverse completely'
        ],
        ans: 1,
        hint: 'Remember: catalysts lower the SAME Eₐ hill for both the forward AND reverse trips!',
        exp: 'Equilibrium master! Catalysts accelerate arrival at equilibrium without altering K.',
        boss: true
      }
    ]
  },
  {
    id: 10,
    world: 4,
    worldName: 'World 4 · Rates, Equilibrium & Materials',
    worldSub: 'Collision Kinetics, Catalysts, Le Chatelier & Polymers',
    accent: '#A78BFA',
    icon: 'dna',
    title: 'Organic Chains & Materials',
    subtitle: 'Snap Carbon’s four bonds into chains, rings, functional groups, and giant polymers that power modern medicine, textiles, and life.',
    comic: CHEMISTRY_COMICS[10],
    gradeBriefs: {
      explorer: 'Snap Carbon blocks together into chains and loops, then link identical monomers into a giant flexible polymer!',
      voyager: 'Identify why Carbon forms 4 covalent bonds and recognize everyday functional groups (–OH, –COOH) and polymers.',
      navigator: 'Connect polymer chain structure (branching vs. cross-linking) and functional groups to real material properties.',
      scholar: 'Distinguish addition vs. condensation polymerization, structural isomers, and how intermolecular forces dictate glass/melting behavior.'
    },
    realWorld: 'Everything from biodegradable plant-based cups and breathable athletic fabrics to the DNA double helix in your cells is built from modular Carbon-based polymers!',
    commonTrap: {
      myth: 'Every polymer is a harmful synthetic plastic made only in factories.',
      truth: 'Nature invented polymers first! Starch, cellulose in trees, silk, rubber, proteins, and DNA are all natural organic polymers.'
    },
    missionText: 'Assemble carbon backbones, attach functional groups, and cross-link monomers into custom materials in the 3D Chem Lab!',
    formula: {
      eq: 'Carbon: 4 covalent bonds    |    n (Monomer) → (Polymer)ₙ',
      plain: 'Carbon’s 4 outer electrons build endless stable backbones. Adding small functional groups tunes chemistry, and linking monomers creates macro-scale materials.',
      units: [
        { sym: '–OH', name: 'Hydroxyl (Alcohol)', desc: 'Polar tag that helps small organic molecules dissolve in water' },
        { sym: '–COOH', name: 'Carboxyl (Acid)', desc: 'Gives vinegar (acetic acid) and amino acids their acidic bite' },
        { sym: 'Polymer', name: 'Macromolecule', desc: 'Long repeating chain built from hundreds or thousands of monomers' }
      ],
      whatIf: 'What if you cross-link soft, stretchy polymer strands together with occasional sulfur bridges (vulcanization)? Soft sticky sap transforms into tough, springy car-tire rubber!'
    },
    history: {
      era: '1920 CE',
      who: 'Hermann Staudinger',
      story: 'Staudinger stunned skeptics by proving rubber and plastics weren’t clumped small molecules — they were true giant covalent chains ("macromolecules"), earning the 1953 Nobel Prize and launching modern materials science.'
    },
    quiz: [
      {
        id: 'ch10q1',
        q: 'What unique atomic feature lets Carbon form such an enormous variety of chains, branches, and rings?',
        opts: [
          'It has 4 valence electrons, allowing it to form 4 sturdy covalent bonds with itself and other elements',
          'It is a noble gas with a full outer shell',
          'It only forms weak ionic bonds'
        ],
        ans: 0,
        hint: 'Check Carbon in Group 14 — how many more electrons does it share to hit an octet of 8?',
        exp: 'Foundation locked! Four versatile covalent bonds make Carbon the ultimate architectural atom.',
        boss: false
      },
      {
        id: 'ch10q2',
        q: 'Which everyday example is a NATURAL polymer (built by living organisms)?',
        opts: [
          'Table salt (NaCl)',
          'Cellulose in wood and DNA in your cells',
          'Pure oxygen gas (O₂)'
        ],
        ans: 1,
        hint: 'Look for giant repeating chains of small organic building blocks inside living things!',
        exp: 'Yes! Cellulose (repeating sugars) and DNA (repeating nucleotides) are masterpiece natural polymers.',
        boss: false
      },
      {
        id: 'ch10q3',
        q: 'Attaching a polar hydroxyl (–OH) group to a tiny hydrocarbon chain generally makes it:',
        opts: [
          'More soluble in polar water',
          'Completely radioactive',
          'Unable to form any covalent bonds'
        ],
        ans: 0,
        hint: 'Remember "like dissolves like" — what can a polar –OH group do with polar H₂O?',
        exp: 'Spot on! –OH forms hydrogen bonds with water, pulling small alcohols smoothly into solution.',
        boss: false
      },
      {
        id: 'ch10q4',
        q: 'SYNTHESIS BOSS: Looking across all of VALENCE — from protons and periodic trends to 3D bonds, balanced reactions, pH, kinetics, equilibrium, and polymers — what single idea ties ALL of Chemistry together?',
        opts: [
          'How atoms arrange and rearrange their outer valence electrons directly drives molecular shape, energy flow, reaction speed, and every material property you can touch',
          'Chemistry is just memorizing isolated element names with no underlying patterns',
          'Macroscopic properties have nothing to do with atomic structure'
        ],
        ans: 0,
        hint: 'Every single Moon — from ionic salt to water’s bend to catalysts and polymers — came back to the exact same outer-electron story!',
        exp: 'VALENCE Luminary! You now see the invisible architecture behind all matter — from subatomic shells straight up to living materials.',
        boss: true
      }
    ]
  }
];

export function getChemistryLevelById(id) {
  const num = Number(id);
  return CHEMISTRY_LEVELS.find((lv) => lv.id === num);
}
