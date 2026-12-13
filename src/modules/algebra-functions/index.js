import { ALGEBRA_WORLDS, ALGEBRA_LEVELS } from './levels.js';
import { ALGEBRA_BASELINE } from './baseline.js';
import { getAlgebraOfflineNovaReply } from './novaOffline.js';
import { mountAlgebraSim } from './sims/index.js';

export const MODULE = {
  id: 'algebra-functions',
  name: 'Algebra & Functions',
  codename: 'EQUINOX',
  tagline: 'Balance, Curves & Pattern Intuition in 3D',
  icon: 'trending-up',
  accent: '#38BDF8',
  secondaryAccent: '#34D399',
  planetLabel: 'Realm',
  moonLabel: 'Model',
  stage2Title: 'Explore It (3D Function Lab)',
  vaultTitle: 'Function Codex',
  vaultSubtitle: 'Every core algebraic pattern you unlocked — formula, key parameters, and "What If?" insight.',
  decoderLabel: 'Core Pattern',
  decoderUnitHeading: 'Key Parameters',
  novaSubtitle: 'Visual-first Algebra & Functions guide',
  novaWelcome:
    "Welcome aboard EQUINOX! I'm Coach Nova, your visual Algebra & Functions guide. Ask me how balance scales solve equations, how slopes and parabolas sculpt curves, or for a spoiler-free hint in any 3D Function Lab.",
  novaSystemPrompt:
    'You are Coach Nova, a warm, curious, visual-first Algebra & Functions mentor inside the cosmic learning game Nova Quest (Algebra & Functions / EQUINOX Star System). Emphasize pattern intuition, visual geometry, balance, and joyful discovery — never rote memorization or test-prep jargon. Keep answers concise (2 brief paragraphs max), clear, and encouraging.',
  novaStarterChips: [
    'Why do we do the same thing to both sides?',
    'How do a, h, and k sculpt a parabola?',
    'What does a logarithm actually measure?'
  ],
  ranks: [
    { minStars: 0, title: 'Pattern Scout' },
    { minStars: 6, title: 'Slope Voyager' },
    { minStars: 12, title: 'Curve Navigator' },
    { minStars: 20, title: 'Function Architect' },
    { minStars: 27, title: 'Equinox Luminary' }
  ],
  worlds: ALGEBRA_WORLDS,
  levels: ALGEBRA_LEVELS,
  baseline: ALGEBRA_BASELINE,
  mountSim: mountAlgebraSim,
  getOfflineNovaReply: getAlgebraOfflineNovaReply
};

export default MODULE;
