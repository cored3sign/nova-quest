export const STORE_ITEMS = {
  boosts: [
    {
      id: 'hint-beacon',
      category: 'boosts',
      inventoryKey: 'hintBeacons',
      name: 'Nova Hint Beacon',
      price: 40,
      icon: 'radar',
      accent: '#A78BFA',
      desc: 'Reveals a deep Coach Nova clue during Check-In without breaking your 3-Star first-try streak.'
    },
    {
      id: 'streak-shield',
      category: 'boosts',
      inventoryKey: 'streakShields',
      name: 'Orbital Streak Shield',
      price: 75,
      icon: 'shield',
      accent: '#38BDF8',
      desc: 'Automatically protects your global and star-system streaks if you miss a day.'
    },
    {
      id: 'time-warp',
      category: 'boosts',
      inventoryKey: 'timeWarps',
      name: 'Time Warp Pass',
      price: 95,
      icon: 'fast-forward',
      accent: '#FBBF24',
      desc: 'Unlock any 1 locked Moon ahead of schedule on any Star System map.'
    }
  ],
  emblems: [
    {
      id: 'atom-orb',
      category: 'emblems',
      name: 'Nebula Atom',
      price: 0,
      icon: 'atom',
      accent: '#38BDF8',
      desc: 'Standard-issue Nova Quest starship crest.'
    },
    {
      id: 'astrolabe',
      category: 'emblems',
      name: 'Chronos Astrolabe',
      price: 60,
      icon: 'compass',
      accent: '#FBBF24',
      desc: 'Brass celestial navigator forged in the House of Wisdom.'
    },
    {
      id: 'comet-cruiser',
      category: 'emblems',
      name: 'Comet Cruiser',
      price: 90,
      icon: 'rocket',
      accent: '#34D399',
      desc: 'High-delta-v explorer built for leaping across worlds.'
    },
    {
      id: 'solar-phoenix',
      category: 'emblems',
      name: 'Solar Flare Crown',
      price: 120,
      icon: 'flame',
      accent: '#FB7185',
      desc: 'Radiant emblem forged from unbroken daily streaks.'
    },
    {
      id: 'voyager-probe',
      category: 'emblems',
      name: 'Interstellar Probe',
      price: 150,
      icon: 'satellite',
      accent: '#A78BFA',
      desc: 'Carries golden records across every known galaxy.'
    },
    {
      id: 'quantum-owl',
      category: 'emblems',
      name: 'Astral Scholar',
      price: 180,
      icon: 'graduation-cap',
      accent: '#FCD34D',
      desc: 'Reserved for polymaths mastering multiple star systems.'
    }
  ],
  themes: [
    {
      id: 'nebula',
      category: 'themes',
      name: 'Obsidian Nebula',
      price: 0,
      icon: 'sparkles',
      accent: '#38BDF8',
      swatches: ['#0B1020', '#141B33', '#38BDF8'],
      desc: 'Classic deep-space obsidian with electric cyan highlights.'
    },
    {
      id: 'aurora',
      category: 'themes',
      name: 'Emerald Aurora',
      price: 85,
      icon: 'waves',
      accent: '#34D399',
      swatches: ['#061519', '#0E242B', '#34D399'],
      desc: 'Polar teal cockpit inspired by planetary magnetospheres.'
    },
    {
      id: 'solar',
      category: 'themes',
      name: 'Solar Observatory',
      price: 110,
      icon: 'sun',
      accent: '#FBBF24',
      swatches: ['#15100A', '#241B11', '#FBBF24'],
      desc: 'Warm bronze observatory crafted for late-night star charting.'
    },
    {
      id: 'supernova',
      category: 'themes',
      name: 'Violet Supernova',
      price: 140,
      icon: 'orbit',
      accent: '#C084FC',
      swatches: ['#120A22', '#1F1338', '#C084FC'],
      desc: 'High-energy amethyst deck glowing with cosmic nebula dust.'
    }
  ],
  bursts: [
    {
      id: 'gold',
      category: 'bursts',
      name: 'Golden Flare',
      price: 0,
      icon: 'star',
      accent: '#FBBF24',
      desc: 'Classic warm gold star-victory glow.'
    },
    {
      id: 'prism',
      category: 'bursts',
      name: 'Prism Spectrum',
      price: 70,
      icon: 'palette',
      accent: '#38BDF8',
      desc: 'Refracted cyan, mint, and violet celebration aura.'
    },
    {
      id: 'comet',
      category: 'bursts',
      name: 'Stardust Shower',
      price: 110,
      icon: 'zap',
      accent: '#F472B6',
      desc: 'Supercharged animated stardust celebration ring.'
    }
  ]
};

export const SECRET_BADGES = [
  {
    id: 'polymath',
    title: 'Dual-Galaxy Explorer',
    clue: 'Earn at least 1 Star in two different Star Systems.',
    desc: 'Conquered challenges in both Physics and World History!',
    icon: 'globe',
    accent: '#34D399',
    reward: 75
  },
  {
    id: 'time-traveler',
    title: 'Chrono Archivist',
    clue: 'Uncover 5 historical flashbacks across your lessons.',
    desc: 'Read 5 Time Machine flashbacks across space and history!',
    icon: 'clock',
    accent: '#A78BFA',
    reward: 75
  },
  {
    id: 'zero-g-ace',
    title: 'Zero-Gravity Ace',
    clue: 'Score 3-Star mastery on 3 moons in a row.',
    desc: 'Achieved 3 consecutive 3-Star first-try victories!',
    icon: 'crown',
    accent: '#FBBF24',
    reward: 75
  },
  {
    id: 'spark-flawless',
    title: 'Solar Flare',
    clue: 'Ace a 60-second Daily Spark with zero mistakes.',
    desc: 'Completed a Daily Spark review with 100% accuracy!',
    icon: 'flame',
    accent: '#FB7185',
    reward: 75
  },
  {
    id: 'horizon-calibrated',
    title: 'Star Cartographer',
    clue: 'Chart your knowledge with a Baseline Calibration.',
    desc: 'Mapped your Known, Focus, and Horizon worlds!',
    icon: 'telescope',
    accent: '#38BDF8',
    reward: 75
  },
  {
    id: 'eco-astronaut',
    title: 'Green Thrusters',
    clue: 'Conserve ship power with Eco or Safe 3D mode.',
    desc: 'Tested ship power-saving rendering controls!',
    icon: 'leaf',
    accent: '#34D399',
    reward: 75
  },
  {
    id: 'curiosity-constant',
    title: 'Curiosity Constant',
    clue: 'Tap the ship emblem in the top header repeatedly...',
    desc: 'Found the hidden Nova Quest bridge Easter egg!',
    icon: 'sparkles',
    accent: '#FCD34D',
    reward: 75
  },
  {
    id: 'deep-space-scout',
    title: 'Deep-Space Scout',
    clue: 'Dispatch probes to 3 uncharted Star Systems in the Galaxy catalog.',
    desc: 'Charted curiosity signals across 3 undiscovered Star Systems!',
    icon: 'radar',
    accent: '#38BDF8',
    reward: 75
  }
];

export function getStoreItem(itemId) {
  const all = [
    ...STORE_ITEMS.boosts,
    ...STORE_ITEMS.emblems,
    ...STORE_ITEMS.themes,
    ...STORE_ITEMS.bursts
  ];
  return all.find((x) => x.id === itemId) || null;
}

export function getEmblemById(id) {
  return STORE_ITEMS.emblems.find((e) => e.id === id) || STORE_ITEMS.emblems[0];
}

export function getThemeById(id) {
  return STORE_ITEMS.themes.find((t) => t.id === id) || STORE_ITEMS.themes[0];
}
