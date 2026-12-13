/**
 * Nova Quest — Planetary Civilization Archetypes, Color Harmonies & Grade-Scaled Guides
 *
 * Maps every Star System (5 playable + 25 uncharted) to a cohesive civilization archetype
 * with harmonized planetary palettes, miniature SVG planet emblems, and optional fictional
 * planetary guides that gently frame Earth's real history ("On your home world, Earth...").
 *
 * Grade-Band Character Presence Policy:
 *  - explorer  (Grades 5–6):  'full'     — Portrait + warm in-world greeting & Earth Dispatch framing
 *  - voyager   (Grades 7–8):  'moderate' — Compact avatar chip + concise thematic hook
 *  - navigator (Grades 9–10): 'sparse'   — Minimal single-line celestial tag, no character portrait
 *  - scholar   (Grades 11–12):'none'     — Zero fictional characters; retains planetary color harmony only
 */

export const PLANET_ARCHETYPES = {
  cyber: {
    id: 'cyber',
    sector: 'Math & Logic',
    civilization: 'Cyber-Lattice Civilization',
    shortTag: 'Cyber-Lattice',
    worldStyle: 'Geometric orbital grids & precision logic spires',
    accent: '#38BDF8',
    secondary: '#2DD4BF',
    deep: '#0C4A6E',
    glow: 'rgba(56, 189, 248, 0.35)',
    ringColor: '#7DD3FC',
    planetHex: 0x38bdf8,
    emissiveHex: 0x0284c7,
    ringHex: 0x2dd4bf,
    guide: {
      name: 'VEX-9',
      title: 'Lattice Architect',
      origin: 'Prime-Grid Spire',
      voiceLine:
        'Our Cyber-Lattice cities run on pure pattern and balance—the exact same math your home world, Earth, used to build bridges, rockets, and computers.',
      earthPrefix: 'Transmission from your home world, Earth:'
    }
  },
  biosphere: {
    id: 'biosphere',
    sector: 'Sciences',
    civilization: 'Observatory & Biosphere Worlds',
    shortTag: 'Observatory World',
    worldStyle: 'Crystalline atmospheres, living biospheres & magnetic rings',
    accent: '#34D399',
    secondary: '#38BDF8',
    deep: '#064E3B',
    glow: 'rgba(52, 211, 153, 0.34)',
    ringColor: '#6EE7B7',
    planetHex: 0x34d399,
    emissiveHex: 0x059669,
    ringHex: 0x38bdf8,
    guide: {
      name: 'LYRA',
      title: 'Orbital Naturalist',
      origin: 'Helios Observatory',
      voiceLine:
        'Every star and falling apple obeys the same cosmic laws! Let us trace how observers on your home world, Earth, decoded them.',
      earthPrefix: 'Field log from your home world, Earth:'
    }
  },
  resonance: {
    id: 'resonance',
    sector: 'Languages',
    civilization: 'Resonance Spire Worlds',
    shortTag: 'Resonance World',
    worldStyle: 'Acoustic sky-bridges & luminous twin script rings',
    accent: '#F59E0B',
    secondary: '#FB923C',
    deep: '#78350F',
    glow: 'rgba(245, 158, 11, 0.34)',
    ringColor: '#FDE68A',
    planetHex: 0xf59e0b,
    emissiveHex: 0xb45309,
    ringHex: 0xfb923c,
    guide: {
      name: 'KAIRO',
      title: 'Resonance Envoy',
      origin: 'Echo Spire',
      voiceLine:
        'Across our Resonance Worlds, every new language opens a bridge of friendship—just like the thousands of living tongues spoken on your home world, Earth.',
      earthPrefix: 'Voice bridge from your home world, Earth:'
    }
  },
  archive: {
    id: 'archive',
    sector: 'Culture & Ideas',
    civilization: 'Living Archive & Lantern Worlds',
    shortTag: 'Archive World',
    worldStyle: 'Terraced temple-libraries & golden astrolabe orbits',
    accent: '#FBBF24',
    secondary: '#C084FC',
    deep: '#713F12',
    glow: 'rgba(251, 191, 36, 0.34)',
    ringColor: '#FCD34D',
    planetHex: 0xfbbf24,
    emissiveHex: 0xb45309,
    ringHex: 0xc084fc,
    guide: {
      name: 'ORION',
      title: 'Archive Chronicler',
      origin: 'Lantern Citadel',
      voiceLine:
        'Our Lantern Archives preserve the grand stories of civilizations across space—and few histories are as inventive and surprising as your home world, Earth.',
      earthPrefix: 'Chronicle from your home world, Earth:'
    }
  },
  ethereal: {
    id: 'ethereal',
    sector: 'Arts, Mind & Making',
    civilization: 'Ethereal Atelier Worlds',
    shortTag: 'Ethereal World',
    worldStyle: 'Luminous aurora halos, prism petals & calm studio skies',
    accent: '#FB7185',
    secondary: '#A78BFA',
    deep: '#4C1D95',
    glow: 'rgba(251, 113, 133, 0.34)',
    ringColor: '#F9A8D4',
    planetHex: 0xfb7185,
    emissiveHex: 0x9d174d,
    ringHex: 0xa78bfa,
    guide: {
      name: 'SERA',
      title: 'Atelier Muse',
      origin: 'Prism Sanctuary',
      voiceLine:
        'Here on the Ethereal Worlds, perception, color, and imagination dance together—just as artists and thinkers on your home world, Earth, shape beauty and ideas.',
      earthPrefix: 'Studio note from your home world, Earth:'
    }
  }
};

const SYSTEM_ARCHETYPE_OVERRIDES = {
  physics: 'biosphere',
  'world-history': 'archive',
  'algebra-functions': 'cyber',
  'psychology-mind': 'ethereal',
  'visual-art-design': 'ethereal',
  'geometry-trig': 'cyber',
  'precalc-calculus': 'cyber',
  'probability-stats': 'cyber',
  'computer-science': 'cyber',
  chemistry: 'biosphere',
  'biology-genetics': 'biosphere',
  'astronomy-planetary': 'biosphere',
  'earth-climate': 'biosphere',
  spanish: 'resonance',
  french: 'resonance',
  german: 'resonance',
  japanese: 'resonance',
  latin: 'resonance',
  'world-languages': 'resonance',
  'cultural-anthropology': 'archive',
  'world-religions': 'archive',
  'history-of-theism': 'archive',
  'contemplative-traditions': 'archive',
  'rhetoric-logic': 'archive',
  'philosophy-ethics': 'archive',
  'us-gov-civics': 'archive',
  'music-theory': 'ethereal',
  'economics-finance': 'cyber',
  'entrepreneurship-business': 'resonance',
  'engineering-architecture': 'cyber'
};

const SECTOR_TO_ARCHETYPE = {
  'Math & Logic': 'cyber',
  Sciences: 'biosphere',
  Languages: 'resonance',
  'Culture & Ideas': 'archive',
  'Arts, Mind & Making': 'ethereal'
};

export function getSystemArchetype(sysOrId) {
  const id = typeof sysOrId === 'string' ? sysOrId : (sysOrId && sysOrId.id) || '';
  const sector = typeof sysOrId === 'object' && sysOrId ? sysOrId.sector : '';
  const key = SYSTEM_ARCHETYPE_OVERRIDES[id] || SECTOR_TO_ARCHETYPE[sector] || 'biosphere';
  return PLANET_ARCHETYPES[key] || PLANET_ARCHETYPES.biosphere;
}

export function getGuidePresenceMode(gradeLevel) {
  if (gradeLevel === 'explorer') return 'full';
  if (gradeLevel === 'voyager') return 'moderate';
  if (gradeLevel === 'navigator') return 'sparse';
  return 'none'; // scholar (Grades 11–12): zero characters, pure planetary theme
}

function sanitizeId(raw) {
  return String(raw || 'p').replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Renders a crisp, hand-crafted miniature SVG planet emblem harmonized to the
 * Star System's civilization archetype. Uncharted worlds keep their sector harmony
 * with a subtle deep-space mist treatment.
 */
export function renderMiniPlanetSvg(sysOrId, size = 46, isUncharted = false) {
  const arch = getSystemArchetype(sysOrId);
  const sysId = typeof sysOrId === 'string' ? sysOrId : (sysOrId && sysOrId.id) || arch.id;
  const uid = `pl_${sanitizeId(sysId)}_${size}_${isUncharted ? 'u' : 'a'}`;
  const accent = (typeof sysOrId === 'object' && sysOrId && sysOrId.accent) || arch.accent;
  const secondary = arch.secondary;
  const deep = arch.deep;
  const opacity = isUncharted ? 0.72 : 1;

  let surfaceDetail = '';
  let ringMarkup = '';

  if (arch.id === 'cyber') {
    surfaceDetail = `
      <path d="M13 24 H35 M15 18 H33 M15 30 H33" stroke="#E0F2FE" stroke-opacity="0.45" stroke-width="1" />
      <path d="M24 12 V36 M18 14 V34 M30 14 V34" stroke="#7DD3FC" stroke-opacity="0.32" stroke-width="0.9" />
    `;
    ringMarkup = `
      <ellipse cx="24" cy="24" rx="20" ry="6.2" transform="rotate(-20 24 24)" fill="none" stroke="${arch.ringColor}" stroke-width="1.6" stroke-dasharray="6 3" opacity="0.85" />
    `;
  } else if (arch.id === 'biosphere') {
    surfaceDetail = `
      <path d="M15 21 C18 17, 23 18, 25 22 C27 25, 22 28, 17 26 Z" fill="#A7F3D0" fill-opacity="0.52" />
      <path d="M27 16 C31 17, 33 21, 31 25 C28 24, 26 20, 27 16 Z" fill="#BAE6FD" fill-opacity="0.45" />
    `;
    ringMarkup = `
      <ellipse cx="24" cy="24" rx="19.5" ry="5.5" transform="rotate(-24 24 24)" fill="none" stroke="${arch.ringColor}" stroke-width="1.5" opacity="0.75" />
      <circle cx="40" cy="18" r="2.2" fill="#E0F2FE" />
    `;
  } else if (arch.id === 'resonance') {
    surfaceDetail = `
      <path d="M14 24 Q19 20, 24 24 T34 24" fill="none" stroke="#FEF3C7" stroke-width="1.4" stroke-opacity="0.7" />
      <path d="M15 28 Q20 25, 25 28 T33 28" fill="none" stroke="#FDBA74" stroke-width="1.1" stroke-opacity="0.55" />
    `;
    ringMarkup = `
      <ellipse cx="24" cy="24" rx="19.5" ry="5.4" transform="rotate(18 24 24)" fill="none" stroke="${arch.ringColor}" stroke-width="1.35" opacity="0.8" />
      <ellipse cx="24" cy="24" rx="16.5" ry="4.2" transform="rotate(-18 24 24)" fill="none" stroke="${secondary}" stroke-width="1.1" opacity="0.65" />
    `;
  } else if (arch.id === 'archive') {
    surfaceDetail = `
      <ellipse cx="24" cy="24" rx="6" ry="11.5" fill="none" stroke="#FEF3C7" stroke-width="1" stroke-opacity="0.55" />
      <path d="M13 24 H35" stroke="#FEF3C7" stroke-width="1" stroke-opacity="0.5" />
    `;
    ringMarkup = `
      <ellipse cx="24" cy="24" rx="19" ry="6.2" transform="rotate(-14 24 24)" fill="none" stroke="${arch.ringColor}" stroke-width="1.5" opacity="0.85" />
      <circle cx="8" cy="28" r="2" fill="#E9D5FF" />
    `;
  } else {
    // ethereal
    surfaceDetail = `
      <path d="M14 21 C18 16, 29 17, 34 22 C30 26, 20 26, 14 21 Z" fill="#FDE7F3" fill-opacity="0.38" />
      <path d="M16 28 C21 25, 28 26, 33 29" fill="none" stroke="#E9D5FF" stroke-width="1.3" stroke-opacity="0.65" />
    `;
    ringMarkup = `
      <ellipse cx="24" cy="24" rx="20.2" ry="6.6" transform="rotate(-28 24 24)" fill="none" stroke="${arch.ringColor}" stroke-width="1.5" opacity="0.8" />
      <circle cx="38" cy="13" r="1.8" fill="#FDE68A" />
      <circle cx="10" cy="34" r="1.5" fill="#C4B5FD" />
    `;
  }

  return `
    <svg viewBox="0 0 48 48" width="${size}" height="${size}" class="shrink-0 block" style="opacity:${opacity};" aria-hidden="true">
      <defs>
        <radialGradient id="${uid}_g" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95" />
          <stop offset="32%" stop-color="${accent}" />
          <stop offset="78%" stop-color="${secondary}" stop-opacity="0.9" />
          <stop offset="100%" stop-color="${deep}" />
        </radialGradient>
        <radialGradient id="${uid}_halo" cx="50%" cy="50%" r="50%">
          <stop offset="45%" stop-color="${accent}" stop-opacity="${isUncharted ? '0.2' : '0.42'}" />
          <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="21" fill="url(#${uid}_halo)" />
      <circle cx="24" cy="24" r="12" fill="url(#${uid}_g)" />
      ${surfaceDetail}
      ${ringMarkup}
    </svg>
  `;
}

/**
 * Renders a crisp, friendly inline SVG portrait for the civilization's planetary guide.
 */
export function renderGuidePortraitSvg(archetypeId, size = 44) {
  const arch = PLANET_ARCHETYPES[archetypeId] || PLANET_ARCHETYPES.biosphere;
  const uid = `gd_${archetypeId}_${size}`;

  if (archetypeId === 'cyber') {
    // VEX-9: Geometric Holographic Lattice Navigator
    return `
      <svg viewBox="0 0 48 48" width="${size}" height="${size}" class="shrink-0 block" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}_bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0EA5E9" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#1E293B" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="14" fill="url(#${uid}_bg)" stroke="#38BDF8" stroke-opacity="0.55" stroke-width="1.5" />
        <polygon points="24,8 36,15 36,31 24,38 12,31 12,15" fill="#0F172A" stroke="#38BDF8" stroke-width="1.6" />
        <rect x="16" y="19" width="16" height="7" rx="3.5" fill="#38BDF8" fill-opacity="0.22" stroke="#7DD3FC" stroke-width="1.2" />
        <circle cx="20.5" cy="22.5" r="1.9" fill="#38BDF8" />
        <circle cx="27.5" cy="22.5" r="1.9" fill="#2DD4BF" />
        <path d="M20 30 Q24 32.5 28 30" fill="none" stroke="#7DD3FC" stroke-width="1.4" stroke-linecap="round" />
        <line x1="24" y1="4" x2="24" y2="8" stroke="#2DD4BF" stroke-width="1.6" stroke-linecap="round" />
        <circle cx="24" cy="4" r="1.8" fill="#2DD4BF" />
      </svg>
    `;
  }

  if (archetypeId === 'archive') {
    // ORION: Lantern-Bearing Archive Chronicler
    return `
      <svg viewBox="0 0 48 48" width="${size}" height="${size}" class="shrink-0 block" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}_bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#1E1B2E" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="14" fill="url(#${uid}_bg)" stroke="#FBBF24" stroke-opacity="0.55" stroke-width="1.5" />
        <path d="M12 36 C12 27, 17 24, 24 24 C31 24, 36 27, 36 36" fill="#451A03" stroke="#FBBF24" stroke-width="1.4" />
        <circle cx="24" cy="19" r="8.5" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.4" />
        <path d="M15 16 C18 9, 30 9, 33 16" fill="#78350F" stroke="#FBBF24" stroke-width="1.2" />
        <circle cx="21" cy="19.5" r="1.5" fill="#1E293B" />
        <circle cx="27" cy="19.5" r="1.5" fill="#1E293B" />
        <path d="M21 23 Q24 25 27 23" fill="none" stroke="#92400E" stroke-width="1.3" stroke-linecap="round" />
        <circle cx="37" cy="13" r="3" fill="#FDE68A" />
      </svg>
    `;
  }

  if (archetypeId === 'ethereal') {
    // SERA: Prism-Haloed Ethereal Atelier Muse
    return `
      <svg viewBox="0 0 48 48" width="${size}" height="${size}" class="shrink-0 block" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}_bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FB7185" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#2E1065" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="14" fill="url(#${uid}_bg)" stroke="#FB7185" stroke-opacity="0.55" stroke-width="1.5" />
        <ellipse cx="24" cy="13" rx="12" ry="3.2" fill="none" stroke="#F9A8D4" stroke-width="1.3" opacity="0.85" />
        <circle cx="24" cy="21" r="8.5" fill="#FCE7F3" stroke="#F472B6" stroke-width="1.3" />
        <path d="M14 37 C15 29, 20 27, 24 27 C28 27, 33 29, 34 37" fill="#6D28D9" stroke="#C4B5FD" stroke-width="1.3" />
        <circle cx="21" cy="21" r="1.5" fill="#3B0764" />
        <circle cx="27" cy="21" r="1.5" fill="#3B0764" />
        <path d="M21.5 24.5 Q24 26.5 26.5 24.5" fill="none" stroke="#9D174D" stroke-width="1.3" stroke-linecap="round" />
        <polygon points="37,11 39,14 37,17 35,14" fill="#FDE68A" />
      </svg>
    `;
  }

  // Default: LYRA (Biosphere Naturalist) / KAIRO (Resonance Envoy)
  return `
    <svg viewBox="0 0 48 48" width="${size}" height="${size}" class="shrink-0 block" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}_bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${arch.accent}" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#0F172A" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="14" fill="url(#${uid}_bg)" stroke="${arch.accent}" stroke-opacity="0.55" stroke-width="1.5" />
      <circle cx="24" cy="20" r="10.5" fill="none" stroke="${arch.ringColor}" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.7" />
      <circle cx="24" cy="20" r="8" fill="#E0F2FE" stroke="${arch.accent}" stroke-width="1.4" />
      <path d="M14 37 C15 29, 19 27, 24 27 C29 27, 33 29, 34 37" fill="${arch.deep}" stroke="${arch.accent}" stroke-width="1.3" />
      <circle cx="21" cy="20" r="1.5" fill="#0F172A" />
      <circle cx="27" cy="20" r="1.5" fill="#0F172A" />
      <path d="M21 23.5 Q24 25.5 27 23.5" fill="none" stroke="#0369A1" stroke-width="1.3" stroke-linecap="round" />
    </svg>
  `;
}

/**
 * Builds the grade-band-scaled planetary guide payload for a lesson's Stage 1.
 * Returns null for Scholar (Grades 11–12) so zero fictional characters appear.
 */
export function getLessonGuideData(moduleId, level, gradeLevel) {
  const mode = getGuidePresenceMode(gradeLevel);
  const archetype = getSystemArchetype(moduleId);

  if (mode === 'none') {
    return { mode: 'none', archetype, guide: null, greeting: '', earthDispatch: '' };
  }

  const guide = archetype.guide;
  const who = level && level.history && level.history.who ? level.history.who : '';
  const era = level && level.history && level.history.era ? level.history.era : '';

  let greeting = '';
  if (mode === 'full') {
    greeting = `${guide.voiceLine}`;
  } else if (mode === 'moderate') {
    greeting = `${guide.name} (${archetype.shortTag}): Explore how "${level.title}" works across the cosmos—and on your home world, Earth.`;
  } else {
    // sparse (Navigator 9–10): single-line subtle theme cue, no character portrait
    greeting = `${archetype.civilization} · Connecting cosmic principles to real-world foundations on Earth.`;
  }

  let earthDispatch = '';
  if (who) {
    if (mode === 'full') {
      earthDispatch = `${guide.name} notes: "On your home world, Earth (${era}), ${who} sparked a breakthrough we still study from orbit!"`;
    } else if (mode === 'moderate') {
      earthDispatch = `Earth Archive (${era}) · ${who}`;
    } else {
      earthDispatch = `Earth Historical Record · ${era}`;
    }
  }

  return { mode, archetype, guide, greeting, earthDispatch };
}
