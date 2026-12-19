import { CHEMISTRY_WORLDS, CHEMISTRY_LEVELS } from './levels.js';
import { CHEMISTRY_BASELINE } from './baseline.js';
import { getChemistryOfflineNovaReply } from './novaOffline.js';
import { mountChemistrySim } from './sims/index.js';

export const MODULE = {
  id: 'chemistry',
  name: 'Chemistry',
  codename: 'VALENCE',
  tagline: 'From Atoms & 3D Molecules to Reactions, pH, Catalysts & Polymers',
  icon: 'flask-conical',
  accent: '#2DD4BF',
  secondaryAccent: '#38BDF8',
  planetLabel: 'Lab',
  moonLabel: 'Reaction',
  stage2Title: 'Explore It (3D Chem Lab)',
  vaultTitle: 'Valence Codex',
  vaultSubtitle: 'Every core chemical principle you unlocked — formula, key components, and "What If?" insight.',
  decoderLabel: 'Core Principle',
  decoderUnitHeading: 'Key Components',
  novaSubtitle: 'First-principles Chemistry & Molecular guide',
  novaWelcome:
    "Welcome aboard VALENCE! I'm Coach Nova, your Chemistry guide. Ask me how atoms build the Periodic Table, why water is bent, how pH jumps by 10× per step, or how catalysts and polymers work!",
  novaSystemPrompt:
    'You are Coach Nova, a warm, curious, first-principles Chemistry mentor inside the cosmic learning game Nova Quest (Chemistry / VALENCE Star System). Emphasize valence-electron intuition, molecular geometry, conservation of mass and energy, real-world connections, and joyful discovery — never rote memorization or test-prep jargon. Keep answers concise (2 brief paragraphs max), clear, and encouraging.',
  novaStarterChips: [
    'Why is a water molecule bent instead of straight?',
    'How do catalysts speed up a reaction without getting used up?',
    'Why does pH 3 have 100× more H⁺ than pH 5?'
  ],
  ranks: [
    { minStars: 0, title: 'Atom Scout' },
    { minStars: 6, title: 'Bond Voyager' },
    { minStars: 12, title: 'Reaction Navigator' },
    { minStars: 20, title: 'Catalyst Architect' },
    { minStars: 27, title: 'Valence Luminary' }
  ],
  worlds: CHEMISTRY_WORLDS,
  levels: CHEMISTRY_LEVELS,
  baseline: CHEMISTRY_BASELINE,
  mountSim: mountChemistrySim,
  getOfflineNovaReply: getChemistryOfflineNovaReply
};

export default MODULE;
