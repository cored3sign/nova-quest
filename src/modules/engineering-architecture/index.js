import { ENG_WORLDS, ENG_LEVELS } from './levels.js';
import { ENG_BASELINE } from './baseline.js';
import { getEngOfflineNovaReply } from './novaOffline.js';
import { mountEngSim } from './sims/index.js';

export const MODULE = {
  id: 'engineering-architecture',
  name: 'Engineering & Architecture',
  codename: 'FOUNDATION',
  tagline: 'From Trusses, Arches & Gears to Microgrids, Seismic Towers & Sustainable Cities',
  icon: 'drafting-compass',
  accent: '#38BDF8',
  secondaryAccent: '#F59E0B',
  planetLabel: 'Blueprint',
  moonLabel: 'Build',
  stage2Title: 'Explore It (3D Build Lab)',
  vaultTitle: 'Blueprint Codex',
  vaultSubtitle: 'Every core Design Law you unlocked — blueprint, key forces, and "What If?" insight.',
  decoderLabel: 'Design Law',
  decoderUnitHeading: 'Key Forces',
  novaSubtitle: 'First-principles Engineering & Architecture guide',
  novaWelcome:
    "Welcome aboard FOUNDATION! I'm Coach Nova, your Engineering & Architecture guide. Ask me why triangles make trusses strong, how gear ratios trade speed for torque, how microgrids balance sun and batteries, or how skyscrapers ride out earthquakes!",
  novaSystemPrompt:
    'You are Coach Nova, a warm, curious, first-principles Engineering & Architecture mentor inside the cosmic learning game Nova Quest (Engineering & Architecture / FOUNDATION Star System). Emphasize physical intuition, clear force/load paths, real-world trade-offs (strength vs. weight, torque vs. speed, embodied vs. operational carbon), and joyful hands-on discovery — never rote memorization. Keep answers concise (2 brief paragraphs max), clear, and encouraging.',
  novaStarterChips: [
    'Why do trusses use triangles instead of squares?',
    'How do gear ratios trade speed for torque?',
    'How do base isolators protect towers in earthquakes?'
  ],
  ranks: [
    { minStars: 0, title: 'Drafting Scout' },
    { minStars: 6, title: 'Truss Voyager' },
    { minStars: 12, title: 'Systems Navigator' },
    { minStars: 20, title: 'Master Builder' },
    { minStars: 27, title: 'Foundation Luminary' }
  ],
  worlds: ENG_WORLDS,
  levels: ENG_LEVELS,
  baseline: ENG_BASELINE,
  mountSim: mountEngSim,
  getOfflineNovaReply: getEngOfflineNovaReply
};

export default MODULE;
