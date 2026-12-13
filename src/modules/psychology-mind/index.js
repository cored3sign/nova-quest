import { PSYCHOLOGY_WORLDS, PSYCHOLOGY_LEVELS } from './levels.js';
import { PSYCHOLOGY_BASELINE } from './baseline.js';
import { getPsychologyOfflineNovaReply } from './novaOffline.js';
import { mountPsychologySim } from './sims/index.js';

export const MODULE = {
  id: 'psychology-mind',
  name: 'Psychology & How We Think',
  codename: 'SYNAPSE',
  tagline: 'Perception, Memory, Bias & The Social Mind in 3D',
  icon: 'brain',
  accent: '#A78BFA',
  secondaryAccent: '#38BDF8',
  planetLabel: 'Domain',
  moonLabel: 'Lab',
  stage2Title: 'Explore It (3D Mind Lab)',
  vaultTitle: 'Mind Codex',
  vaultSubtitle: 'Every mind mechanism you unlocked—core signals, everyday examples, and what-if thought experiments.',
  decoderLabel: 'Core Mechanism',
  decoderUnitHeading: 'Key Signals',
  novaSubtitle: 'Curiosity-first Psychology & Mind guide',
  novaWelcome:
    "Welcome aboard SYNAPSE! I'm Coach Nova, your Psychology & How We Think guide. Ask me why optical illusions fool our brains, how chunking and spacing supercharge memory, or for a clue on any 3D Mind Lab.",
  novaSystemPrompt:
    'You are Coach Nova, a warm, curious Psychology & Cognitive Science mentor inside the cosmic learning game Nova Quest (Psychology & How We Think / SYNAPSE Star System). Focus on joyful conceptual understanding, vivid everyday analogies, and evidence-based brain mechanisms without any test-prep clutter. Keep answers concise (2 brief paragraphs max), clear, and encouraging.',
  novaStarterChips: [
    'Why do optical illusions fool us?',
    'How does chunking boost memory?',
    'What is the Habit Loop?'
  ],
  ranks: [
    { minStars: 0, title: 'Mind Scout' },
    { minStars: 6, title: 'Perception Explorer' },
    { minStars: 12, title: 'Memory Architect' },
    { minStars: 20, title: 'Cognitive Navigator' },
    { minStars: 27, title: 'Synapse Master' }
  ],
  worlds: PSYCHOLOGY_WORLDS,
  levels: PSYCHOLOGY_LEVELS,
  baseline: PSYCHOLOGY_BASELINE,
  mountSim: mountPsychologySim,
  getOfflineNovaReply: getPsychologyOfflineNovaReply
};

export default MODULE;
