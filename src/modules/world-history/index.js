import { HISTORY_WORLDS, HISTORY_LEVELS } from './levels.js';
import { HISTORY_BASELINE } from './baseline.js';
import { getHistoryOfflineNovaReply } from './novaOffline.js';
import { mountHistorySim } from './sims/index.js';

export const MODULE = {
  id: 'world-history',
  name: 'World History',
  codename: 'CHRONOS',
  tagline: 'Civilizations, Trade & Revolutions in 3D',
  icon: 'landmark',
  accent: '#F59E0B',
  secondaryAccent: '#34D399',
  planetLabel: 'Era',
  moonLabel: 'Milestone',
  stage2Title: 'Explore It (3D Scene)',
  vaultTitle: 'Chronicle Codex',
  vaultSubtitle: 'Every turning point you unlocked—cause, spark, and ripple effect.',
  decoderLabel: 'Key Turning Point',
  decoderUnitHeading: 'Core Drivers',
  novaSubtitle: 'Story-first World History guide',
  novaWelcome:
    "Welcome aboard CHRONOS! I'm Coach Nova, your World History guide. Ask me why civilizations rose by rivers, how trade routes reshaped empires, or for a clue on any 3D historical scene.",
  novaSystemPrompt:
    'You are Coach Nova, a warm, vivid World History mentor inside the cosmic learning game Nova Quest (World History / CHRONOS Star System). Focus on cause-and-effect, geography, trade-offs, and human stories instead of dry date memorization. Keep answers concise (2 brief paragraphs max), clear, and encouraging.',
  novaStarterChips: [
    'Why did cities start by rivers?',
    'How did the Silk Road spread ideas?',
    'What are Checks & Balances?'
  ],
  ranks: [
    { minStars: 0, title: 'Time Scout' },
    { minStars: 6, title: 'Archive Voyager' },
    { minStars: 12, title: 'Silk Road Navigator' },
    { minStars: 20, title: 'Era Architect' },
    { minStars: 27, title: 'Grand Historian' }
  ],
  worlds: HISTORY_WORLDS,
  levels: HISTORY_LEVELS,
  baseline: HISTORY_BASELINE,
  mountSim: mountHistorySim,
  getOfflineNovaReply: getHistoryOfflineNovaReply
};

export default MODULE;
