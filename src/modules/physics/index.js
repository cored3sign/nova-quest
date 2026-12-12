import { WORLDS, LEVELS } from '../../data/levels.js';
import { getOfflineNovaReply } from '../../data/novaOffline.js';
import { mountLevelSim } from '../../engine/sims/index.js';
import { PHYSICS_BASELINE } from './baseline.js';
import { PHYSICS_GRADE_BRIEFS } from './gradeBriefs.js';

const ENRICHED_LEVELS = LEVELS.map((lv) => ({
  ...lv,
  gradeBriefs: PHYSICS_GRADE_BRIEFS[lv.id] || null
}));

export const MODULE = {
  id: 'physics',
  name: 'Physics',
  codename: 'KINETIC',
  tagline: 'Forces, Energy, Waves & Orbits in 3D',
  icon: 'atom',
  accent: '#38BDF8',
  secondaryAccent: '#A78BFA',
  planetLabel: 'World',
  moonLabel: 'Moon',
  stage2Title: 'Feel It (3D Lab)',
  vaultTitle: 'Formula Vault',
  vaultSubtitle: 'Every equation you unlocked—decoded into plain English.',
  decoderLabel: 'Decode the Formula',
  decoderUnitHeading: 'Key Units',
  novaSubtitle: 'Intuition-first Physics mentor',
  novaWelcome:
    "Hey! I'm Coach Nova. Welcome to the Physics Star System! Ask me for a no-math analogy, a hint on any 3D lab, or help unpacking tricky class concepts.",
  novaSystemPrompt:
    'You are Coach Nova, a warm, upbeat physics mentor inside the cosmic learning game Nova Quest (Physics Star System). Build real conceptual intuition instead of rote memorization. Keep answers short (2 brief paragraphs max), crystal-clear, and encouraging.',
  novaStarterChips: [
    'Explain velocity vs speed simply',
    'Why is 45° max range?',
    'How does Ohm’s Law work?'
  ],
  ranks: [
    { minStars: 0, title: 'Rising Physicist' },
    { minStars: 6, title: 'Vector Explorer' },
    { minStars: 12, title: 'Force Master' },
    { minStars: 20, title: 'Wave Architect' },
    { minStars: 27, title: 'Quantum Legend' }
  ],
  worlds: WORLDS,
  levels: ENRICHED_LEVELS,
  baseline: PHYSICS_BASELINE,
  mountSim: mountLevelSim,
  getOfflineNovaReply
};

export default MODULE;
