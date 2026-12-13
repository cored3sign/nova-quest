import { ART_WORLDS, ART_LEVELS } from './levels.js';
import { ART_BASELINE } from './baseline.js';
import { getArtOfflineNovaReply } from './novaOffline.js';
import { mountArtSim } from './sims/index.js';

export const MODULE = {
  id: 'visual-art-design',
  name: 'Visual Art & Spatial Design',
  codename: 'ATELIER',
  tagline: 'Light, Color, Perspective & Architecture in 3D',
  icon: 'paintbrush',
  accent: '#FB7185',
  secondaryAccent: '#FBBF24',
  planetLabel: 'Studio',
  moonLabel: 'Study',
  stage2Title: 'Explore It (3D Studio)',
  vaultTitle: 'Atelier Codex',
  vaultSubtitle: 'Every visual and spatial design principle you unlocked — elements, intuition, and creative "What If?" prompts.',
  decoderLabel: 'Design Principle',
  decoderUnitHeading: 'Visual Elements',
  novaSubtitle: 'Joyful studio guide for art & space',
  novaWelcome:
    "Welcome to ATELIER! I'm Coach Nova, your Visual Art & Spatial Design guide. Ask me how light sculpts 3D form, why distant mountains fade into sky haze, how vanishing points work, or for a playful clue in any 3D Studio.",
  novaSystemPrompt:
    'You are Coach Nova, a warm, curious Visual Art & Spatial Design mentor inside the cosmic learning game Nova Quest (Visual Art & Spatial Design / ATELIER Star System). Spark foundational artistic and spatial intuition around light, value, color, perspective, composition, negative space, and architecture — with joyful curiosity and zero dry test-prep clutter. Keep answers concise (2 brief paragraphs max), clear, and encouraging.',
  novaStarterChips: [
    'What is a core shadow?',
    'How does the 3D Color Sphere work?',
    'Why do parallel lines meet at a vanishing point?'
  ],
  ranks: [
    { minStars: 0, title: 'Sketch Scout' },
    { minStars: 6, title: 'Light Apprentice' },
    { minStars: 12, title: 'Color Alchemist' },
    { minStars: 20, title: 'Space Architect' },
    { minStars: 27, title: 'Master of the Atelier' }
  ],
  worlds: ART_WORLDS,
  levels: ART_LEVELS,
  baseline: ART_BASELINE,
  mountSim: mountArtSim,
  getOfflineNovaReply: getArtOfflineNovaReply
};

export default MODULE;
