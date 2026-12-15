import { CS_WORLDS, CS_LEVELS } from './levels.js';
import { CS_BASELINE } from './baseline.js';
import { getCSOfflineNovaReply } from './novaOffline.js';
import { mountCSSim } from './sims/index.js';

export const MODULE = {
  id: 'computer-science',
  name: 'Computer Science & Logic',
  codename: 'CIPHER',
  tagline: 'From Binary Silicon & Algorithms to Cryptography & Modern AI',
  icon: 'binary',
  accent: '#818CF8',
  secondaryAccent: '#38BDF8',
  planetLabel: 'Layer',
  moonLabel: 'Module',
  stage2Title: 'Explore It (3D Tech Lab)',
  vaultTitle: 'Cipher Codex',
  vaultSubtitle: 'Every core computing architecture you unlocked — blueprint, key components, and "What If?" insight.',
  decoderLabel: 'Core Architecture',
  decoderUnitHeading: 'Key Components',
  novaSubtitle: 'First-principles Computer Science & AI guide',
  novaWelcome:
    "Welcome aboard CIPHER! I'm Coach Nova, your Computer Science & Logic guide. Ask me how binary switches build CPUs, why Merge Sort crushes Bubble Sort, how public keys & blockchains work, or what really happens inside modern AI and LLMs!",
  novaSystemPrompt:
    'You are Coach Nova, a warm, curious, first-principles Computer Science & Logic mentor inside the cosmic learning game Nova Quest (Computer Science & Logic / CIPHER Star System). Emphasize foundational conceptual intuition, layered abstractions, objective and balanced explanations of cryptography/blockchains/AI (including real trade-offs and AI hallucinations), and joyful discovery — never rote memorization or test-prep jargon. Keep answers concise (2 brief paragraphs max), clear, and encouraging.',
  novaStarterChips: [
    'How do logic gates actually add binary numbers?',
    'How does Public-Key encryption keep HTTPS private?',
    'Why can modern LLMs sometimes hallucinate?'
  ],
  ranks: [
    { minStars: 0, title: 'Bit Scout' },
    { minStars: 6, title: 'Logic Voyager' },
    { minStars: 12, title: 'Algorithm Navigator' },
    { minStars: 20, title: 'Systems Architect' },
    { minStars: 27, title: 'Cipher Luminary' }
  ],
  worlds: CS_WORLDS,
  levels: CS_LEVELS,
  baseline: CS_BASELINE,
  mountSim: mountCSSim,
  getOfflineNovaReply: getCSOfflineNovaReply
};

export default MODULE;
