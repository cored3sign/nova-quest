/**
 * VALENCE Offline Coach Nova — Grade-Adaptive Chemistry Mentor
 * 100% offline, Chrome 69 / Safari 15 safe (no regex lookbehinds), concise
 * (max 2 short paragraphs), joyful conceptual intuition, and strictly
 * spoiler-free during Stage 3 check-ins.
 */
import { getChemistryLevelById } from './levels.js';

const GRADE_EXTEND = {
  explorer: {
    opener: 'Picture what the atoms are doing right inside the beaker:',
    nudge: 'What happens if you tweak one dial in the 3D Chem Lab?',
    study: 'The best way to master Chemistry is imagining tiny atoms as building blocks with magnetic personalities! Protons name the element, outer electrons handle bonding, and heat makes particles wiggle faster.\n\nWhenever a formula looks intimidating, picture ONE real example — like salt in water, lemon juice, or bouncing gas particles — and the whole pattern snaps into focus!'
  },
  voyager: {
    opener: 'Here is the clean atomic intuition behind this reaction:',
    nudge: 'Try testing one variable at a time in the lab — what shifts first?',
    study: 'Chemistry connects tiny hidden structure to everything you can see and feel: outer valence electrons drive bonding, 3D shape drives polarity, balanced equations conserve every atom, and energy drives speed and phase changes.\n\nAlways ask two questions: "Where are the valence electrons going?" and "Does this process absorb or release energy?"'
  },
  navigator: {
    opener: 'Here is the core chemical principle behind this module:',
    nudge: 'Which microscopic force or ratio controls the macroscopic behavior you observe?',
    study: 'Strong chemistry fluency means translating smoothly between three levels: symbolic equations, microscopic particle cartoons, and real-world lab behavior.\n\nKeep checking conservation of mass, charge balance, and energy flow — if those three agree, your reasoning is rock solid!'
  },
  scholar: {
    opener: 'Molecular & thermodynamic lens (electrostatics, kinetics & equilibrium):',
    nudge: 'What boundary condition or competing energy term shifts this system’s behavior?',
    study: 'Deep chemical mastery links Coulombic electrostatics (Z_eff, lattice energy, polarity) with thermodynamics (ΔH, ΔG, K) and kinetics (Eₐ, rate-determining steps).\n\nWhenever you analyze a reaction, separate two distinct questions: "HOW FAR does it go?" (equilibrium/ΔG) versus "HOW FAST does it get there?" (kinetics/Eₐ)!'
  }
};

function getBand(gradeLevel) {
  return GRADE_EXTEND[gradeLevel] || GRADE_EXTEND.navigator;
}

const CHEM_LAB_COACH = {
  1: 'Dial protons, neutrons, and electrons in the 3D Chem Lab! Watch the element symbol update the instant you change protons — neutrons change the isotope mass without renaming the element, and electrons control the net charge (p⁺ − e⁻).\n\nMatch the target element AND aim for the requested charge or mass number!',
  2: 'Click across periods (rows) and groups (columns) in the 3D Chem Lab! Notice how atomic radius shrinks moving left → right as extra protons tug the same shell tighter, yet balloons moving down as new shells stack on.\n\nCompare valence electrons in the same vertical column to spot matching chemical personalities!',
  3: 'Pair elements in the 3D Chem Lab to compare electron transfer (ionic) versus electron sharing (covalent)! Notice metals + nonmetals snap into repeating crystal ions, while nonmetals share 1, 2, or 3 electron pairs into discrete molecules.\n\nWatch how higher bond order pulls atoms closer and stronger!',
  4: 'Rotate the 3D molecule and toggle bonding pairs vs. lone pairs! Notice how electron domains repel to maximize 3D distance — lone pairs on Oxygen shove H₂O into its famous 104.5° bent shape.\n\nCheck the net dipole arrow too: symmetric CO₂ cancels to nonpolar, while bent H₂O stays polar!',
  5: 'Adjust ONLY the front coefficients (never subscripts!) until every element count matches identically on the left and right sides of the 3D atomic scale.\n\nStart with the element that appears in the fewest places (often carbon or oxygen), then finish hydrogen last!',
  6: 'Add drops of acid (H⁺) or base (OH⁻) in the 3D Chem Lab and watch the pH indicator shift along the 0–14 rainbow! Remember every single pH unit changes [H⁺] by 10×.\n\nTo neutralize an acidic beaker, add base carefully until the indicator hits calm green near pH 7!',
  7: 'Crank the heat slider and resize the 3D chamber! Watch vibrating solid crystals melt into sliding liquids and zip free as bouncing gas molecules.\n\nNotice the flat temperature plateaus while melting or boiling — incoming heat is loosening attractions between molecules before speeding them up again!',
  8: 'Adjust Temperature, Concentration, Surface Area, and the Catalyst toggle in the 3D Chem Lab! Watch how collisions must hit with enough energy (≥ Eₐ) to react.\n\nFlip the Catalyst ON to see the Activation Energy hill shrink while the starting and ending energies stay identical!',
  9: 'Poke the 3D equilibrium chamber with extra reactant, pressure, or heat! Watch the forward and reverse arrows respond as Le Chatelier’s Principle shifts the balance to relieve your stress.\n\nNotice at steady state BOTH arrows keep running at equal speed — dynamic equilibrium never stops moving!',
  10: 'Snap Carbon’s 4 bonding arms into chains, add a functional group tag (like –OH or –COOH), and link monomers into a giant polymer!\n\nToggle cross-linking to watch soft flexible chains lock together into stronger, springier material!'
};

const CHEM_QUIZ_FALLBACK = {
  1: 'Separate the three jobs: protons (Z) name the element, protons + neutrons give mass (A), and p⁺ − e⁻ gives the electric charge!',
  2: 'Columns (groups) share valence electrons; rows (periods) count shells. Right shrinks radius via stronger pull; down grows radius with extra shells!',
  3: 'Metal + nonmetal transfers electrons (ionic lattice). Nonmetal + nonmetal shares pairs (covalent molecule): 2 e⁻ single, 4 e⁻ double, 6 e⁻ triple!',
  4: 'Count both bonding AND lone pairs around the center to find 3D shape — then check whether symmetry cancels the bond pulls!',
  5: 'Balance by adjusting ONLY front coefficients so left = right for every element; remember exothermic releases heat (ΔH < 0) and endothermic absorbs heat!',
  6: 'Lower pH = more H⁺ (acidic < 7); higher pH = basic (> 7). Every 1-unit pH shift is a 10× jump in [H⁺]!',
  7: 'Temperature tracks average particle speed. Phase plateaus spend energy loosening attractions, and PV = nRT links pressure to bounces on container walls!',
  8: 'Successful collisions need enough energy (≥ Eₐ) AND proper angle. Catalysts lower Eₐ without being consumed or changing ΔH!',
  9: 'Dynamic equilibrium = equal forward & reverse RATES (not necessarily equal amounts). Catalysts speed arrival without shifting K!',
  10: 'Carbon builds 4 covalent bonds. Functional groups tune solubility/reactivity, and polymers link repeating monomers (both natural and synthetic)!'
};

const CHEM_TOPIC_RULES = [
  {
    levelId: 1,
    keys: ['proton', 'neutron', 'electron', 'nucleus', 'isotope', 'atomic number', 'mass number', 'rutherford', 'ion', 'cation', 'anion'],
    reply: 'Every atom has two zones: a tiny dense nucleus holding positive protons (p⁺) and neutral neutrons (n⁰), surrounded by nearly weightless negative electrons (e⁻) in mostly empty space!\n\nRemember the golden trio: protons set the element name (Z), protons + neutrons set mass (A), and p⁺ − e⁻ gives the electric charge.'
  },
  {
    levelId: 2,
    keys: ['periodic table', 'group', 'period', 'atomic radius', 'electronegativity', 'halogen', 'alkali', 'noble gas', 'mendeleev', 'valence'],
    reply: 'Read the Periodic Table by direction: columns (groups) share outer valence electrons and act like chemical cousins, while rows (periods) stack new electron shells!\n\nMoving right shrinks atoms (stronger nuclear pull on the same shell) and boosts electronegativity; moving down balloons atoms as extra shells pile on.'
  },
  {
    levelId: 3,
    keys: ['ionic', 'covalent', 'bond', 'nacl', 'salt', 'double bond', 'triple bond', 'octet', 'lewis', 'lattice', 'conduct electricity'],
    reply: 'Atoms bond to fill their outer valence shells: metals transfer electrons to nonmetals (forming opposite-charge ionic crystal lattices like NaCl), while nonmetals SHARE electron pairs (forming covalent molecules like H₂O).\n\nHigher bond order packs more electron glue between nuclei — making triple bonds shorter and stronger than double or single bonds!'
  },
  {
    levelId: 4,
    keys: ['vsepr', 'shape', 'bent', 'linear', 'tetrahedral', 'polar', 'nonpolar', 'dipole', 'lone pair', 'water', 'co2', 'oil'],
    reply: 'Negative electron clouds repel each other to maximize 3D distance (VSEPR)! Lone pairs push hardest — bending H₂O into 104.5° so its δ− and δ+ ends never cancel.\n\nSymmetry can cancel polar bonds though: straight 180° CO₂ pulls equally in opposite directions, making the whole molecule nonpolar!'
  },
  {
    levelId: 5,
    keys: ['balance', 'equation', 'coefficient', 'subscript', 'conservation of mass', 'exothermic', 'endothermic', 'enthalpy', 'limiting', 'stoichiometry', 'lavoisier'],
    reply: 'Balancing obeys Conservation of Mass — atoms never vanish, they just rearrange! Adjust ONLY big front coefficients (like 2 H₂O); changing a subscript creates a different chemical.\n\nOn energy: exothermic reactions release heat (ΔH < 0, warming the room), while endothermic reactions absorb heat (ΔH > 0, cooling the room).'
  },
  {
    levelId: 6,
    keys: ['ph', 'acid', 'base', 'alkaline', 'neutral', 'neutralize', 'buffer', 'logarithm', 'lemon', 'soap', 'indicator', 'hydroxide'],
    reply: 'The pH scale measures how crowded water is with H⁺ ions: below 7 is acidic, 7 is neutral pure water, and above 7 is basic (OH⁻ rich).\n\nEvery single pH step is a 10× jump in acidity! Mix an acid and base together and H⁺ + OH⁻ neutralize into water plus an ionic salt.'
  },
  {
    levelId: 7,
    keys: ['solid', 'liquid', 'gas', 'boiling', 'melting', 'plateau', 'phase change', 'kinetic', 'pressure', 'boyle', 'pv=nrt', 'kelvin', 'ideal gas'],
    reply: 'Temperature measures average kinetic energy of jiggling particles! While ice melts or water boils, the thermometer stays flat because incoming heat loosens attractions between molecules rather than speeding them up.\n\nGas pressure comes from wall collisions — shrink volume or raise Kelvin temperature and pressure climbs (PV = nRT)!'
  },
  {
    levelId: 8,
    keys: ['rate', 'speed', 'catalyst', 'activation energy', 'enzyme', 'collision', 'surface area', 'concentration', 'arrhenius', 'powder'],
    reply: 'For molecules to react, they need BOTH enough collision energy (≥ Eₐ) AND the right angle! You can speed a reaction with higher temperature, higher concentration, bigger surface area (powder vs. cube), or a catalyst.\n\nA catalyst carves a lower-Eₐ shortcut without getting consumed — and never changes the start or end energy (ΔH)!'
  },
  {
    levelId: 9,
    keys: ['equilibrium', 'reversible', 'le chatelier', 'haber', 'shift', 'quotient', 'dynamic', 'constant k'],
    reply: 'At dynamic equilibrium, forward and reverse traffic keep running nonstop at the exact SAME rate — so macro amounts stay steady even if they aren’t a 50/50 split!\n\nPoke the system (extra reactant, higher pressure, or heat) and Le Chatelier shifts it to oppose your poke. A catalyst speeds arrival without shifting K!'
  },
  {
    levelId: 10,
    keys: ['organic', 'carbon', 'polymer', 'monomer', 'functional group', 'alcohol', 'hydroxyl', 'carboxyl', 'cross-link', 'dna', 'plastic', 'rubber'],
    reply: 'Carbon’s 4 valence electrons let it snap into endless chains, branches, and rings! Attach small functional groups like –OH (polar alcohol) or –COOH (organic acid) to tune its chemistry.\n\nLink repeating monomers end-to-end and you build giant polymers — from natural DNA and cellulose to tough cross-linked rubber!'
  }
];

function findBestChemTopicReply(text, activeLevelId) {
  const lower = text.toLowerCase();
  let best = null;
  for (let i = 0; i < CHEM_TOPIC_RULES.length; i += 1) {
    const rule = CHEM_TOPIC_RULES[i];
    let hits = 0;
    for (let j = 0; j < rule.keys.length; j += 1) {
      if (lower.indexOf(rule.keys[j]) !== -1) hits += 1;
    }
    if (hits > 0) {
      const score = hits * 10 + (rule.levelId === activeLevelId ? 3 : 0);
      if (!best || score > best.score) {
        best = { score, hits, levelId: rule.levelId, reply: rule.reply };
      }
    }
  }
  return best;
}

function buildChemQuizHint(cleanPrompt, context) {
  const levelId = Number(context.levelId) || 1;
  const baseHint = CHEM_QUIZ_FALLBACK[levelId] || CHEM_QUIZ_FALLBACK[1];
  const lower = cleanPrompt.toLowerCase();
  if (lower.indexOf('answer') !== -1 || lower.indexOf('tell me') !== -1) {
    return `I won’t spoil the answer during your check-in — you’ve got this! Here’s a quick nudge:\n\n${baseHint}`;
  }
  return `Good check-in question! Focus on the core clue without peeking at the answer:\n\n${baseHint}`;
}

function buildDecodeReply(context) {
  const level = context.levelId ? getChemistryLevelById(context.levelId) : null;
  if (!level) {
    return 'Pick any Reaction in VALENCE and ask me to decode its Core Principle — I’ll break down the formula, key components, and "What If?" thought experiment!';
  }
  return `Core Principle for ${level.title}: ${level.formula.eq}\n\n${level.formula.plain} ${level.formula.whatIf}`;
}

function countTotalStars(stars) {
  if (!stars || typeof stars !== 'object') return 0;
  return Object.values(stars).reduce((acc, v) => acc + (Number(v) || 0), 0);
}

export function getChemistryOfflineNovaReply(userText, context = {}) {
  const cleanPrompt = String(userText || '').trim();
  const lower = cleanPrompt.toLowerCase();
  const levelId = Number(context.levelId) || 0;
  const stage = Number(context.stage) || 0;
  const gradeLevel = context.gradeLevel || 'navigator';
  const band = getBand(gradeLevel);
  const level = levelId ? getChemistryLevelById(levelId) : null;

  // 1. Stage 3 Quiz Mode: Strictly spoiler-free Socratic nudges
  if (stage === 3) {
    return buildChemQuizHint(cleanPrompt, context);
  }

  // 2. Stage 2 Live 3D Chem Lab Coaching
  const asksLabHelp = /\b(hint|stuck|help|mission|slider|how do i|what do i|beat|complete|target|star|lab|scene|try|next)\b/.test(lower);
  if (stage === 2 && levelId && CHEM_LAB_COACH[levelId] && (asksLabHelp || cleanPrompt.length < 18)) {
    const liveNote = context.labState ? `Checking your live 3D Chem Lab (${context.labState}): ` : '';
    const parts = CHEM_LAB_COACH[levelId].split('\n\n');
    return `${liveNote}${parts[0]}\n\n${parts[1] || 'Tweak one parameter at a time and watch how the atoms respond!'}`;
  }

  // 3. Core Principle / Valence Codex Decoding
  if (/\b(core principle|codex|decode|what if|components|formula|key components)\b/.test(lower)) {
    return buildDecodeReply(context);
  }

  // 4. High-Confidence Chemistry Topic Match
  const topicMatch = findBestChemTopicReply(cleanPrompt, levelId);
  const explicitStudyAsk = /\b(study tip|study tips|how do i study|practice|learn faster|remember)\b/.test(lower);
  if (topicMatch && topicMatch.hits > 0 && !explicitStudyAsk) {
    return `${band.opener} ${topicMatch.reply}`;
  }

  // 5. Grade-Adapted Study Coaching
  if (/\b(study tip|study tips|how do i study|confus[a-z]*|memoriz[a-z]*|study|homework|understand chem)\b/.test(lower)) {
    return band.study;
  }

  // 6. Warm Greetings
  if (/^(hi|hey|hello|yo|sup|good morning|good evening|thanks|thank you|thx)\b/.test(lower) || /\bwho are you\b/.test(lower)) {
    const earned = countTotalStars(context.stars);
    const starNote = earned > 0
      ? `You’ve already charted ${earned} stars across VALENCE — awesome momentum!`
      : 'Ready to explore atoms, 3D molecules, reactions, pH, kinetics, and polymers together!';
    const invite = level
      ? `Want an intuitive breakdown for Reaction ${level.id} (${level.title}), or a live walkthrough of its 3D Chem Lab?`
      : 'Ask me about atomic structure, periodic trends, ionic vs. covalent bonds, VSEPR shapes, balancing equations, pH, gas laws, catalysts, equilibrium, or polymers!';
    return `Hey! I’m Coach Nova, your Chemistry guide. ${starNote}\n\n${invite}`;
  }

  // 7. Active Level Fallback
  if (level) {
    if (stage === 2 && CHEM_LAB_COACH[level.id]) {
      const livePrefix = context.labState ? `Right now your 3D Chem Lab reads ${context.labState}. ` : '';
      return `${livePrefix}${CHEM_LAB_COACH[level.id]}`;
    }
    const brief = (level.gradeBriefs && level.gradeBriefs[gradeLevel]) || level.formula.plain;
    return `${band.opener} In Reaction ${level.id} (${level.title}), ${brief}\n\nWatch out for a common myth too — ${level.commonTrap.truth} ${band.nudge}`;
  }

  // 8. Global Fallback
  const goalLine = context.goal
    ? `We’re building awesome momentum toward your goal ("${context.goal}")!`
    : 'Chemistry is all about how outer valence electrons drive shape, energy, speed, and materials!';
  return `${goalLine} Ask me about any Reaction in VALENCE — from atoms and the Periodic Table to bonding, pH, gas laws, catalysts, equilibrium, and organic polymers.\n\n${band.nudge}`;
}
