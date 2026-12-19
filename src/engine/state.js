import { PlatformBridge } from './platformBridge.js';
import {
  MODULE_CATALOG,
  getActiveModule,
  getLoadedModule,
  getCatalogEntry
} from '../modules/registry.js';
import { GRADE_BANDS } from './gradeBands.js';
import { STORE_ITEMS, SECRET_BADGES, getStoreItem } from './storeCatalog.js';

export const SAVE_KEY = 'kinetic_quest_v2';

function createDefaultModuleState(moduleId = 'physics') {
  const welcomes = {
    'world-history':
      "Greetings, Chrono Explorer! I'm Coach Nova. Ask me how empires rose, why trade routes transformed continents, or for a crisp hint on any 3D diorama.",
    'algebra-functions':
      "Welcome aboard EQUINOX! I'm Coach Nova. Ask me to unpack slopes, parabolas, or logarithms visually—or for a gentle clue on any 3D function lab.",
    'psychology-mind':
      "Welcome to SYNAPSE! I'm Coach Nova. Ask me how optical illusions trick our eyes, how spaced repetition locks in memory, or for a hint on any 3D mind lab.",
    'visual-art-design':
      "Welcome to ATELIER! I'm Coach Nova. Ask me about light and shadow, color harmony, perspective vanishing points, or for a tip inside any 3D studio.",
    'computer-science':
      "System ready on CIPHER! I'm Coach Nova. Ask me how binary becomes Python or C#, how blockchains verify hashes, how neural networks and LLMs learn, or for a clue on any 3D tech lab.",
    chemistry:
      "Welcome to VALENCE! I'm Coach Nova. Ask me how atoms share electrons, why acids and bases neutralize, how catalysts speed reactions, or for a hint inside any 3D chemistry lab.",
    'engineering-architecture':
      "Blueprints open on FOUNDATION! I'm Coach Nova. Ask me how triangles lock up bridges, why gear ratios trade speed for torque, how passive solar cools buildings, or for a clue in any 3D build lab."
  };
  const welcome =
    welcomes[moduleId] ||
    "Hey! I'm Coach Nova. Ask me for a no-math analogy, a hint on any 3D lab, or help unpacking a tricky concept anytime.";
  return {
    stars: {},
    streak: 1,
    lastPlayDate: null,
    dailySparkDate: null,
    dailySparkCount: 0,
    missedQuestions: [],
    completedHistory: [],
    recentRuns: [],
    justUnlockedLevel: null,
    warpedLevels: [],
    baselineResult: null,
    chatHistory: [{ role: 'model', text: welcome }]
  };
}

function createDefaultState() {
  const modules = {};
  MODULE_CATALOG.forEach((m) => {
    modules[m.id] = createDefaultModuleState(m.id);
  });

  return {
    schemaVersion: 3,
    onboarded: false,
    gradeLevel: 'navigator',
    goal: 'Turn my B into an A',
    activeModuleId: 'physics',
    activeNav: 'map',
    sound: true,
    music: true,
    ambient: true,
    easyMode: false,
    reduceMotion: false,
    sandboxAll: false,
    ecoMode: false,
    forceSafe3D: false,
    streak: 1,
    lastPlayDate: null,
    xp: 0,
    stardust: 30,
    unlockedFeatures: {
      nova: false,
      vault: false,
      profile: false
    },
    inventory: {
      hintBeacons: 1,
      streakShields: 0,
      timeWarps: 0,
      ownedEmblems: ['atom-orb'],
      ownedThemes: ['nebula'],
      ownedBursts: ['gold']
    },
    equipped: {
      emblem: 'atom-orb',
      theme: 'nebula',
      burst: 'gold'
    },
    secretsUnlocked: [],
    probedSystems: [],
    decodedProbes: [],
    unlockedPersonas: [],
    seenWorldIntros: [],
    deepDivesClaimed: [],
    claimedCoreChests: [],
    discoveredRelics: [],
    stats: {
      timeMachineReads: 0,
      perfectStreak: 0,
      labRotations: 0,
      dailySparkPerfects: 0,
      headerTaps: 0,
      usedEcoOrSafe3D: false
    },
    modules
  };
}

export const state = createDefaultState();

function getTodayStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function daysBetween(dateStrA, dateStrB) {
  if (!dateStrA || !dateStrB) return null;
  const a = new Date(`${dateStrA}T00:00:00`);
  const b = new Date(`${dateStrB}T00:00:00`);
  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return null;
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

function resolveModuleLevels(moduleId) {
  const mod = getLoadedModule(moduleId) || (moduleId === state.activeModuleId ? getActiveModule() : null);
  if (mod && mod.id === moduleId && Array.isArray(mod.levels)) {
    return mod.levels;
  }
  const cat = getCatalogEntry(moduleId);
  const count = cat ? cat.levelCount : 10;
  const placeholders = [];
  for (let i = 1; i <= count; i += 1) {
    placeholders.push({ id: i, world: i <= 2 ? 1 : i <= 5 ? 2 : i <= 7 ? 3 : 4 });
  }
  return placeholders;
}

export function getModuleState(moduleId = state.activeModuleId) {
  const id = moduleId || state.activeModuleId || 'physics';
  if (!state.modules || typeof state.modules !== 'object') {
    state.modules = {};
  }
  if (!state.modules[id] || typeof state.modules[id] !== 'object') {
    state.modules[id] = createDefaultModuleState(id);
  }
  return state.modules[id];
}

function sanitizeModuleState(raw, moduleId) {
  const def = createDefaultModuleState(moduleId);
  if (!raw || typeof raw !== 'object') return def;

  const stars = {};
  if (raw.stars && typeof raw.stars === 'object') {
    Object.keys(raw.stars).forEach((k) => {
      const id = Number(k);
      const val = Number(raw.stars[k]);
      if (Number.isFinite(id) && id >= 1 && Number.isFinite(val) && val > 0) {
        stars[id] = Math.min(3, Math.max(0, Math.round(val)));
      }
    });
  }

  const cleanChat = Array.isArray(raw.chatHistory)
    ? raw.chatHistory
        .filter(
          (m) =>
            m &&
            typeof m === 'object' &&
            m.pending !== true &&
            typeof m.text === 'string' &&
            m.text.trim().length > 0
        )
        .slice(-40)
    : [];

  return {
    ...def,
    stars,
    streak: Number.isFinite(Number(raw.streak)) ? Math.max(1, Number(raw.streak)) : 1,
    lastPlayDate: typeof raw.lastPlayDate === 'string' ? raw.lastPlayDate : null,
    dailySparkDate: typeof raw.dailySparkDate === 'string' ? raw.dailySparkDate : null,
    dailySparkCount: Number.isFinite(Number(raw.dailySparkCount))
      ? Math.max(0, Number(raw.dailySparkCount))
      : 0,
    missedQuestions: Array.isArray(raw.missedQuestions) ? raw.missedQuestions.slice(0, 40) : [],
    completedHistory: Array.isArray(raw.completedHistory) ? raw.completedHistory.slice(0, 50) : [],
    recentRuns: Array.isArray(raw.recentRuns) ? raw.recentRuns.slice(0, 5) : [],
    justUnlockedLevel: raw.justUnlockedLevel || null,
    warpedLevels: Array.isArray(raw.warpedLevels)
      ? Array.from(new Set(raw.warpedLevels.map((n) => Number(n)).filter((n) => Number.isFinite(n) && n >= 1)))
      : [],
    baselineResult: raw.baselineResult && typeof raw.baselineResult === 'object' ? raw.baselineResult : null,
    chatHistory: cleanChat.length > 0 ? cleanChat : def.chatHistory
  };
}

function updateStreaksOnPlay(moduleId = state.activeModuleId) {
  const today = getTodayStr();
  const modState = getModuleState(moduleId);
  let shieldConsumed = false;

  // Global streak update with Orbital Streak Shield auto-save
  if (!state.lastPlayDate) {
    state.lastPlayDate = today;
    state.streak = Math.max(1, Number(state.streak) || 1);
  } else {
    const diff = daysBetween(state.lastPlayDate, today);
    if (diff === 1) {
      state.streak = (Number(state.streak) || 1) + 1;
      state.lastPlayDate = today;
    } else if (diff === 2 && (Number(state.inventory.streakShields) || 0) > 0) {
      state.inventory.streakShields -= 1;
      state.streak = (Number(state.streak) || 1) + 1;
      state.lastPlayDate = today;
      shieldConsumed = true;
    } else if (diff !== null && diff > 1) {
      state.streak = 1;
      state.lastPlayDate = today;
    }
  }

  // Per-module topic streak update
  if (!modState.lastPlayDate) {
    modState.lastPlayDate = today;
    modState.streak = Math.max(1, Number(modState.streak) || 1);
  } else {
    const mDiff = daysBetween(modState.lastPlayDate, today);
    if (mDiff === 1) {
      modState.streak = (Number(modState.streak) || 1) + 1;
      modState.lastPlayDate = today;
    } else if (mDiff === 2 && (shieldConsumed || (Number(state.inventory.streakShields) || 0) > 0)) {
      if (!shieldConsumed) {
        state.inventory.streakShields -= 1;
        shieldConsumed = true;
      }
      modState.streak = (Number(modState.streak) || 1) + 1;
      modState.lastPlayDate = today;
    } else if (mDiff !== null && mDiff > 1) {
      modState.streak = 1;
      modState.lastPlayDate = today;
    }
  }

  return shieldConsumed;
}

export function loadState() {
  const defaults = createDefaultState();
  Object.assign(state, defaults);

  try {
    const raw = PlatformBridge.loadSavedJson();
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const isLegacyV2 = !parsed.modules || typeof parsed.modules !== 'object';

        state.schemaVersion = 3;
        state.onboarded = Boolean(parsed.onboarded);
        state.gradeLevel = GRADE_BANDS.some((g) => g.id === parsed.gradeLevel)
          ? parsed.gradeLevel
          : defaults.gradeLevel;
        state.goal = typeof parsed.goal === 'string' && parsed.goal.trim() ? parsed.goal : defaults.goal;
        state.activeModuleId = MODULE_CATALOG.some((m) => m.id === parsed.activeModuleId)
          ? parsed.activeModuleId
          : 'physics';
        state.activeNav = ['map', 'nova', 'vault', 'profile'].includes(parsed.activeNav)
          ? parsed.activeNav
          : 'map';
        state.sound = parsed.sound !== undefined ? Boolean(parsed.sound) : true;
        state.music = parsed.music !== undefined ? Boolean(parsed.music) : true;
        state.ambient = parsed.ambient !== undefined ? Boolean(parsed.ambient) : true;
        state.easyMode = Boolean(parsed.easyMode);
        state.reduceMotion = Boolean(parsed.reduceMotion);
        state.sandboxAll = Boolean(parsed.sandboxAll);
        state.ecoMode = Boolean(parsed.ecoMode);
        state.forceSafe3D = Boolean(parsed.forceSafe3D);
        state.streak = Number.isFinite(Number(parsed.streak)) ? Math.max(1, Number(parsed.streak)) : 1;
        state.lastPlayDate = typeof parsed.lastPlayDate === 'string' ? parsed.lastPlayDate : null;
        state.xp = Number.isFinite(Number(parsed.xp)) ? Math.max(0, Number(parsed.xp)) : 0;

        state.unlockedFeatures = {
          ...defaults.unlockedFeatures,
          ...(parsed.unlockedFeatures && typeof parsed.unlockedFeatures === 'object'
            ? parsed.unlockedFeatures
            : {})
        };

        state.inventory = {
          ...defaults.inventory,
          ...(parsed.inventory && typeof parsed.inventory === 'object' ? parsed.inventory : {})
        };
        if (!Array.isArray(state.inventory.ownedEmblems) || !state.inventory.ownedEmblems.includes('atom-orb')) {
          state.inventory.ownedEmblems = Array.from(new Set(['atom-orb', ...(state.inventory.ownedEmblems || [])]));
        }
        if (!Array.isArray(state.inventory.ownedThemes) || !state.inventory.ownedThemes.includes('nebula')) {
          state.inventory.ownedThemes = Array.from(new Set(['nebula', ...(state.inventory.ownedThemes || [])]));
        }
        if (!Array.isArray(state.inventory.ownedBursts) || !state.inventory.ownedBursts.includes('gold')) {
          state.inventory.ownedBursts = Array.from(new Set(['gold', ...(state.inventory.ownedBursts || [])]));
        }

        state.equipped = {
          ...defaults.equipped,
          ...(parsed.equipped && typeof parsed.equipped === 'object' ? parsed.equipped : {})
        };

        state.secretsUnlocked = Array.isArray(parsed.secretsUnlocked)
          ? Array.from(new Set(parsed.secretsUnlocked))
          : [];
        state.probedSystems = Array.isArray(parsed.probedSystems)
          ? Array.from(new Set(parsed.probedSystems.map((s) => String(s)).filter(Boolean))).slice(0, 40)
          : [];
        state.decodedProbes = Array.isArray(parsed.decodedProbes)
          ? Array.from(new Set(parsed.decodedProbes.map((s) => String(s)).filter(Boolean))).slice(0, 40)
          : [];
        state.unlockedPersonas = Array.isArray(parsed.unlockedPersonas)
          ? Array.from(new Set(parsed.unlockedPersonas.map((s) => String(s)).filter(Boolean))).slice(0, 60)
          : [];
        state.seenWorldIntros = Array.isArray(parsed.seenWorldIntros)
          ? Array.from(new Set(parsed.seenWorldIntros.map((s) => String(s)).filter(Boolean))).slice(0, 60)
          : [];
        state.deepDivesClaimed = Array.isArray(parsed.deepDivesClaimed)
          ? Array.from(new Set(parsed.deepDivesClaimed.map((s) => String(s)).filter(Boolean))).slice(0, 120)
          : [];
        state.claimedCoreChests = Array.isArray(parsed.claimedCoreChests)
          ? Array.from(new Set(parsed.claimedCoreChests.map((s) => String(s)).filter(Boolean))).slice(0, 160)
          : [];
        state.discoveredRelics = Array.isArray(parsed.discoveredRelics)
          ? Array.from(new Set(parsed.discoveredRelics.map((s) => String(s)).filter(Boolean))).slice(0, 120)
          : [];
        state.stats = {
          ...defaults.stats,
          ...(parsed.stats && typeof parsed.stats === 'object' ? parsed.stats : {})
        };

        if (isLegacyV2) {
          // Zero-loss v2 -> v3 migration into state.modules.physics
          const migratedPhysics = sanitizeModuleState(
            {
              stars: parsed.stars || {},
              streak: parsed.streak || 1,
              lastPlayDate: parsed.lastPlayDate || null,
              dailySparkDate: parsed.dailySparkDate || null,
              dailySparkCount: parsed.dailySparkCount || 0,
              missedQuestions: parsed.missedQuestions || [],
              completedHistory: parsed.completedHistory || [],
              justUnlockedLevel: parsed.justUnlockedLevel || null,
              chatHistory: parsed.chatHistory || []
            },
            'physics'
          );
          state.modules.physics = migratedPhysics;
          const legacyStars = Object.values(migratedPhysics.stars).reduce(
            (sum, v) => sum + (Number(v) || 0),
            0
          );
          state.stardust = legacyStars * 25 + 30;
          saveState();
        } else {
          MODULE_CATALOG.forEach((m) => {
            state.modules[m.id] = sanitizeModuleState(parsed.modules[m.id], m.id);
          });
          // Also preserve any custom future module keys
          Object.keys(parsed.modules).forEach((k) => {
            if (!state.modules[k]) {
              state.modules[k] = sanitizeModuleState(parsed.modules[k], k);
            }
          });
          state.stardust =
            parsed.stardust !== null && parsed.stardust !== '' && Number.isFinite(Number(parsed.stardust))
              ? Math.max(0, Number(parsed.stardust))
              : defaults.stardust;
        }
      }
    }
  } catch (_) {}

  // Respect native macOS / Android menu flags
  if (PlatformBridge.isEcoMode()) {
    state.ecoMode = true;
  } else {
    PlatformBridge.setEcoMode(state.ecoMode);
  }

  if (PlatformBridge.isSafe3DForced()) {
    state.forceSafe3D = true;
  } else {
    PlatformBridge.setSafe3DForced(state.forceSafe3D);
  }

  // Reconcile stale display streaks unless an Orbital Streak Shield covers a 1-day miss
  if (state.onboarded) {
    const today = getTodayStr();
    const shields = Number(state.inventory.streakShields) || 0;
    if (state.lastPlayDate) {
      const gap = daysBetween(state.lastPlayDate, today);
      if (gap !== null && (gap > 2 || (gap === 2 && shields <= 0))) {
        state.streak = 1;
      }
    }
    Object.values(state.modules || {}).forEach((ms) => {
      if (ms && ms.lastPlayDate) {
        const mGap = daysBetween(ms.lastPlayDate, today);
        if (mGap !== null && (mGap > 2 || (mGap === 2 && shields <= 0))) {
          ms.streak = 1;
        }
      }
    });
  }

  return state;
}

export function saveState() {
  try {
    const json = JSON.stringify(state);
    PlatformBridge.saveJson(json);
  } catch (_) {}
}

export function resetState() {
  const defaults = createDefaultState();
  Object.assign(state, defaults);
  PlatformBridge.setEcoMode(false);
  PlatformBridge.setSafe3DForced(false);
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch (_) {}
  saveState();
  return state;
}

export function setGradeLevel(bandId) {
  if (!GRADE_BANDS.some((g) => g.id === bandId)) return state.gradeLevel;
  state.gradeLevel = bandId;
  saveState();
  return state.gradeLevel;
}

export function setActiveModuleId(moduleId) {
  const valid = MODULE_CATALOG.some((m) => m.id === moduleId) ? moduleId : 'physics';
  state.activeModuleId = valid;
  getModuleState(valid);
  saveState();
  return valid;
}

export function totalStars(moduleId = state.activeModuleId) {
  const modState = getModuleState(moduleId);
  return Object.values(modState.stars || {}).reduce((sum, v) => sum + (Number(v) || 0), 0);
}

export function maxStars(moduleId = state.activeModuleId) {
  const cat = getCatalogEntry(moduleId);
  return (cat ? cat.levelCount : 10) * 3;
}

export function globalTotalStars() {
  return MODULE_CATALOG.reduce((sum, m) => sum + totalStars(m.id), 0);
}

export function globalMaxStars() {
  return MODULE_CATALOG.reduce((sum, m) => sum + maxStars(m.id), 0);
}

export function isLevelUnlocked(levelId, moduleId = state.activeModuleId) {
  const numId = Number(levelId);
  if (state.sandboxAll || numId === 1) return true;
  const modState = getModuleState(moduleId);
  if ((Number(modState.stars[numId]) || 0) >= 1) return true;
  if ((Number(modState.stars[numId - 1]) || 0) >= 1) return true;
  if (Array.isArray(modState.warpedLevels) && modState.warpedLevels.includes(numId)) return true;
  return false;
}

export function isFeatureUnlocked(key) {
  return Boolean(state.sandboxAll || (state.unlockedFeatures && state.unlockedFeatures[key]));
}

export function currentPlayableLevelId(moduleId = state.activeModuleId) {
  const levels = resolveModuleLevels(moduleId);
  const modState = getModuleState(moduleId);

  // If baseline gave a recommended Focus Moon that's unlocked & 0 stars, guide them right there!
  const rec = modState.baselineResult && Number(modState.baselineResult.recommendedLevelId);
  if (rec && isLevelUnlocked(rec, moduleId) && (Number(modState.stars[rec]) || 0) === 0) {
    return rec;
  }

  for (let i = 0; i < levels.length; i += 1) {
    const lv = levels[i];
    if ((Number(modState.stars[lv.id]) || 0) === 0 && isLevelUnlocked(lv.id, moduleId)) {
      return lv.id;
    }
  }
  return levels.length > 0 ? levels[levels.length - 1].id : 1;
}

export function useTimeWarpOnLevel(levelId, moduleId = state.activeModuleId) {
  const numId = Number(levelId);
  if ((Number(state.inventory.timeWarps) || 0) <= 0) {
    return { ok: false, reason: 'No Time Warp Passes in inventory. Visit the Cosmic Outpost Store!' };
  }
  if (isLevelUnlocked(numId, moduleId)) {
    return { ok: false, reason: 'This Moon is already unlocked!' };
  }
  const modState = getModuleState(moduleId);
  state.inventory.timeWarps -= 1;
  modState.warpedLevels = Array.from(new Set([...(modState.warpedLevels || []), numId]));
  modState.justUnlockedLevel = numId;
  saveState();
  return { ok: true, remaining: state.inventory.timeWarps };
}

export function consumeHintBeacon() {
  if ((Number(state.inventory.hintBeacons) || 0) <= 0) return false;
  state.inventory.hintBeacons -= 1;
  saveState();
  return true;
}

export function purchaseStoreItem(itemId) {
  const item = getStoreItem(itemId);
  if (!item) return { ok: false, reason: 'Item not found in Cosmic Outpost.' };

  if (item.category === 'emblems' && state.inventory.ownedEmblems.includes(item.id)) {
    return { ok: false, reason: 'You already own this Starship Emblem.' };
  }
  if (item.category === 'themes' && state.inventory.ownedThemes.includes(item.id)) {
    return { ok: false, reason: 'You already own this Cosmos Theme.' };
  }
  if (item.category === 'bursts' && state.inventory.ownedBursts.includes(item.id)) {
    return { ok: false, reason: 'You already own this Victory Burst FX.' };
  }

  const price = Number(item.price) || 0;
  if ((Number(state.stardust) || 0) < price) {
    return {
      ok: false,
      reason: `Need ${price - (Number(state.stardust) || 0)} more Stardust! Earn Stars or Daily Sparks to collect more.`
    };
  }

  state.stardust -= price;

  if (item.category === 'boosts' && item.inventoryKey) {
    state.inventory[item.inventoryKey] = (Number(state.inventory[item.inventoryKey]) || 0) + 1;
  } else if (item.category === 'emblems') {
    state.inventory.ownedEmblems.push(item.id);
    state.equipped.emblem = item.id;
  } else if (item.category === 'themes') {
    state.inventory.ownedThemes.push(item.id);
    state.equipped.theme = item.id;
  } else if (item.category === 'bursts') {
    state.inventory.ownedBursts.push(item.id);
    state.equipped.burst = item.id;
  }

  saveState();
  return { ok: true, item };
}

export function equipStoreItem(itemId) {
  const item = getStoreItem(itemId);
  if (!item) return { ok: false, reason: 'Item not found.' };

  if (item.category === 'emblems' && state.inventory.ownedEmblems.includes(item.id)) {
    state.equipped.emblem = item.id;
    saveState();
    return { ok: true, item };
  }
  if (item.category === 'themes' && state.inventory.ownedThemes.includes(item.id)) {
    state.equipped.theme = item.id;
    saveState();
    return { ok: true, item };
  }
  if (item.category === 'bursts' && state.inventory.ownedBursts.includes(item.id)) {
    state.equipped.burst = item.id;
    saveState();
    return { ok: true, item };
  }
  return { ok: false, reason: 'Purchase this item in the Cosmic Outpost first.' };
}

export function checkAndAwardSecrets() {
  const newlyUnlocked = [];
  const has = (id) => state.secretsUnlocked.includes(id);

  function grant(id) {
    if (has(id)) return;
    const meta = SECRET_BADGES.find((b) => b.id === id);
    if (!meta) return;
    state.secretsUnlocked.push(id);
    state.stardust = (Number(state.stardust) || 0) + (Number(meta.reward) || 75);
    newlyUnlocked.push(meta);
  }

  // 1. Dual-Galaxy Explorer
  const systemsWithStars = MODULE_CATALOG.filter((m) => totalStars(m.id) >= 1).length;
  if (systemsWithStars >= 2) grant('polymath');

  // 2. Chrono Archivist
  if ((Number(state.stats.timeMachineReads) || 0) >= 5) grant('time-traveler');

  // 3. Zero-Gravity Ace
  if ((Number(state.stats.perfectStreak) || 0) >= 3) grant('zero-g-ace');

  // 4. Solar Flare
  if ((Number(state.stats.dailySparkPerfects) || 0) >= 1) grant('spark-flawless');

  // 5. Star Cartographer
  const anyCalibrated = Object.values(state.modules || {}).some((ms) => Boolean(ms && ms.baselineResult));
  if (anyCalibrated) grant('horizon-calibrated');

  // 6. Green Thrusters
  if (state.stats.usedEcoOrSafe3D) grant('eco-astronaut');

  // 7. Curiosity Constant
  if ((Number(state.stats.headerTaps) || 0) >= 5) grant('curiosity-constant');

  // 8. Deep-Space Scout
  if (Array.isArray(state.probedSystems) && state.probedSystems.length >= 3) {
    grant('deep-space-scout');
  }

  if (newlyUnlocked.length > 0) {
    saveState();
  }
  return newlyUnlocked;
}

export function recordTimeMachineRead() {
  state.stats.timeMachineReads = (Number(state.stats.timeMachineReads) || 0) + 1;
  const newSecrets = checkAndAwardSecrets();
  saveState();
  return newSecrets;
}

export function recordHeaderEmblemTap() {
  state.stats.headerTaps = (Number(state.stats.headerTaps) || 0) + 1;
  const newSecrets = checkAndAwardSecrets();
  saveState();
  return newSecrets;
}

export function recordEcoOrSafe3DUse() {
  state.stats.usedEcoOrSafe3D = true;
  const newSecrets = checkAndAwardSecrets();
  saveState();
  return newSecrets;
}

export function recordBaselineResult(moduleId = state.activeModuleId, answers = []) {
  const modState = getModuleState(moduleId);
  const levels = resolveModuleLevels(moduleId);
  const wasFirstCalibration = !modState.baselineResult;

  const worldStatus = {};
  let firstFocusWorld = null;

  for (let w = 1; w <= 4; w += 1) {
    const wAnswers = answers.filter((a) => Number(a.world) === w);
    const allRight = wAnswers.length > 0 && wAnswers.every((a) => Boolean(a.correct));
    if (allRight) {
      worldStatus[w] = 'known';
    } else if (firstFocusWorld === null) {
      firstFocusWorld = w;
      worldStatus[w] = 'focus';
    } else {
      worldStatus[w] = 'horizon';
    }
  }

  // Unlock skipped worlds up through the first focus world's opening level
  const warped = new Set(modState.warpedLevels || []);
  let recommendedLevelId = 1;

  if (firstFocusWorld === null) {
    // Mastered all 4 worlds in baseline! Unlock every first level + keep Level 10 highlighted
    levels.forEach((lv) => warped.add(lv.id));
    recommendedLevelId = levels.length > 0 ? levels[levels.length - 1].id : 1;
  } else {
    // Unlock all levels in worlds strictly before firstFocusWorld, plus first level of firstFocusWorld
    levels.forEach((lv) => {
      if (lv.world < firstFocusWorld || worldStatus[lv.world] === 'known') {
        warped.add(lv.id);
      }
    });
    const firstFocusLv = levels.find((lv) => lv.world === firstFocusWorld);
    if (firstFocusLv) {
      warped.add(firstFocusLv.id);
      recommendedLevelId = firstFocusLv.id;
    }
  }

  modState.warpedLevels = Array.from(warped);

  // Seed missed baseline topics into missedQuestions only for Focus or unlocked levels (never locked Horizon worlds)
  const modObj = getLoadedModule(moduleId) || (moduleId === state.activeModuleId ? getActiveModule() : null);
  answers
    .filter((a) => !a.correct)
    .forEach((a) => {
      const lvId = Number(a.levelId);
      const wId = Number(a.world);
      if (worldStatus[wId] !== 'focus' && !isLevelUnlocked(lvId, moduleId)) {
        return;
      }
      const lvObj = modObj && Array.isArray(modObj.levels)
        ? modObj.levels.find((l) => l.id === lvId)
        : null;
      const firstQId = lvObj && Array.isArray(lvObj.quiz) && lvObj.quiz[0]
        ? lvObj.quiz[0].id || `l${lvObj.id}q1`
        : `l${lvId}q1`;
      recordQuizMistake(lvId, firstQId, moduleId);
    });

  const score = answers.filter((a) => Boolean(a.correct)).length;
  const total = answers.length;

  const result = {
    date: getTodayStr(),
    score,
    total,
    worldStatus,
    recommendedLevelId
  };

  modState.baselineResult = result;

  const stardustGain = wasFirstCalibration ? 60 : 0;
  const xpGain = wasFirstCalibration ? 40 : 0;
  state.stardust = (Number(state.stardust) || 0) + stardustGain;
  state.xp = (Number(state.xp) || 0) + xpGain;

  const newSecrets = checkAndAwardSecrets();
  saveState();
  return { result, stardustGain, xpGain, wasFirstCalibration, newSecrets };
}

export function recordQuizMistake(levelId, questionId, moduleId = state.activeModuleId) {
  const lvId = Number(levelId);
  const qId = String(questionId || '');
  if (!lvId || !qId) return;

  const modState = getModuleState(moduleId);
  const list = Array.isArray(modState.missedQuestions) ? modState.missedQuestions : [];
  const existingIdx = list.findIndex((item) => item.levelId === lvId && item.questionId === qId);
  const now = Date.now();

  if (existingIdx >= 0) {
    const existing = list.splice(existingIdx, 1)[0];
    list.unshift({
      levelId: lvId,
      questionId: qId,
      count: (Number(existing.count) || 1) + 1,
      lastMissed: now
    });
  } else {
    list.unshift({
      levelId: lvId,
      questionId: qId,
      count: 1,
      lastMissed: now
    });
  }

  modState.missedQuestions = list.slice(0, 40);
  saveState();
}

export function clearMissedQuestion(questionId, moduleId = state.activeModuleId) {
  const qId = String(questionId || '');
  if (!qId) return false;

  const modState = getModuleState(moduleId);
  if (!Array.isArray(modState.missedQuestions) || modState.missedQuestions.length === 0) {
    return false;
  }

  const before = modState.missedQuestions.length;
  modState.missedQuestions = modState.missedQuestions.filter(
    (item) => item && String(item.questionId) !== qId
  );

  if (modState.missedQuestions.length !== before) {
    saveState();
    return true;
  }
  return false;
}

function countDistinctClearedLevelsAllModules() {
  let count = 0;
  Object.values(state.modules || {}).forEach((ms) => {
    if (!ms || !ms.stars) return;
    Object.values(ms.stars).forEach((s) => {
      if ((Number(s) || 0) >= 1) count += 1;
    });
  });
  return count;
}

const GLOBAL_FEATURE_REWARDS = {
  nova: {
    key: 'nova',
    icon: 'sparkles',
    title: 'Coach Nova Unlocked!',
    desc: 'Your cosmic intuition mentor is now live across EVERY Star System — tap Nova AI anytime for crisp analogies or lab hints!'
  },
  vault: {
    key: 'vault',
    icon: 'book-open',
    title: 'Vault & Chronicle Codex Unlocked!',
    desc: 'Every physics equation and historical turning point you discover is decoded into plain English inside your pocket reference!'
  },
  profile: {
    key: 'profile',
    icon: 'trophy',
    title: 'Hero Profile, Outpost Store & Time Machine Unlocked!',
    desc: 'Spend Stardust on Boosts & Starship Themes, hunt Hidden Secret Badges, and unlock Time Machine flashbacks across every Star System!'
  }
};

export function recordLevelCompletion(
  levelId,
  { labComplete = false, hadMistake = false } = {},
  moduleId = state.activeModuleId
) {
  const lvId = Number(levelId);
  const modState = getModuleState(moduleId);
  const levels = resolveModuleLevels(moduleId);

  const shieldConsumed = updateStreaksOnPlay(moduleId);

  const prevStars = Number(modState.stars[lvId]) || 0;
  const star1 = labComplete ? 1 : 0;
  const star2 = 1;
  const star3 = !hadMistake && labComplete ? 1 : 0;
  const earned = star1 + star2 + star3;
  const finalStars = Math.max(prevStars, earned);
  const wasFirstClear = prevStars === 0 && finalStars >= 1;
  const starGain = Math.max(0, finalStars - prevStars);
  const isNew3Star = prevStars < 3 && finalStars === 3;

  const xpGain = (wasFirstClear ? 100 : 35) + earned * 25 + starGain * 30;
  const stardustGain = starGain * 25 + (isNew3Star ? 40 : 0) + (starGain === 0 ? 10 : 0);

  modState.stars[lvId] = finalStars;
  state.xp = (Number(state.xp) || 0) + xpGain;
  state.stardust = (Number(state.stardust) || 0) + stardustGain;

  if (wasFirstClear && lvId < levels.length) {
    modState.justUnlockedLevel = lvId + 1;
  }

  // Track consecutive 3-star perfect victories for Zero-Gravity Ace secret
  if (earned === 3) {
    state.stats.perfectStreak = (Number(state.stats.perfectStreak) || 0) + 1;
  } else {
    state.stats.perfectStreak = 0;
  }

  // Global One-Time Feature Unlocks across ALL Star Systems!
  let newFeatureUnlock = null;
  const distinctCleared = countDistinctClearedLevelsAllModules();
  if (!state.unlockedFeatures.nova && (lvId === 1 || distinctCleared >= 1)) {
    state.unlockedFeatures.nova = true;
    newFeatureUnlock = GLOBAL_FEATURE_REWARDS.nova;
  } else if (!state.unlockedFeatures.vault && distinctCleared >= 2) {
    state.unlockedFeatures.vault = true;
    newFeatureUnlock = GLOBAL_FEATURE_REWARDS.vault;
  } else if (!state.unlockedFeatures.profile && distinctCleared >= 3) {
    state.unlockedFeatures.profile = true;
    newFeatureUnlock = GLOBAL_FEATURE_REWARDS.profile;
  }

  if (!hadMistake && Array.isArray(modState.missedQuestions)) {
    modState.missedQuestions = modState.missedQuestions.filter((m) => m.levelId !== lvId);
  }

  modState.completedHistory = [
    { levelId: lvId, stars: earned, xpEarned: xpGain, stardustGain, ts: Date.now() },
    ...(Array.isArray(modState.completedHistory) ? modState.completedHistory : [])
  ].slice(0, 50);

  const newSecrets = checkAndAwardSecrets();
  saveState();

  return {
    earned,
    prevStars,
    finalStars,
    wasFirstClear,
    xpEarned: xpGain,
    xpGain,
    stardustGain,
    shieldConsumed,
    newFeatureUnlock,
    newSecrets
  };
}

export function recordDailySparkComplete(score = 0, total = 3, moduleId = state.activeModuleId) {
  const shieldConsumed = updateStreaksOnPlay(moduleId);
  const modState = getModuleState(moduleId);
  const today = getTodayStr();
  const firstToday = modState.dailySparkDate !== today;
  const isPerfect = total > 0 && score >= total;

  const xpEarned = (firstToday ? 45 : 20) + (isPerfect ? 15 : 0);
  const stardustGain = firstToday ? 50 : 15;

  state.xp = (Number(state.xp) || 0) + xpEarned;
  state.stardust = (Number(state.stardust) || 0) + stardustGain;
  modState.dailySparkDate = today;
  modState.dailySparkCount = (Number(modState.dailySparkCount) || 0) + 1;

  if (isPerfect) {
    state.stats.dailySparkPerfects = (Number(state.stats.dailySparkPerfects) || 0) + 1;
  }

  const newSecrets = checkAndAwardSecrets();
  saveState();

  return {
    xpEarned,
    stardustGain,
    firstToday,
    shieldConsumed,
    streak: modState.streak,
    globalStreak: state.streak,
    dailySparkCount: modState.dailySparkCount,
    newSecrets
  };
}

export function isDailySparkReady(moduleId = state.activeModuleId) {
  const modState = getModuleState(moduleId);
  const hasPlayedAny = totalStars(moduleId) >= 1 || state.sandboxAll;
  if (!hasPlayedAny) return false;
  return modState.dailySparkDate !== getTodayStr();
}

export function getWorldProgress(worldId, moduleId = state.activeModuleId) {
  const levels = resolveModuleLevels(moduleId);
  const modState = getModuleState(moduleId);
  const wLevels = levels.filter((lv) => lv.world === Number(worldId));
  const totalLevels = wLevels.length;
  const max = totalLevels * 3;
  let earned = 0;
  let completedLevels = 0;

  wLevels.forEach((lv) => {
    const s = Number(modState.stars[lv.id]) || 0;
    earned += s;
    if (s >= 1) completedLevels += 1;
  });

  const pct = max > 0 ? Math.round((earned / max) * 100) : 0;
  return { worldId: Number(worldId), earned, max, completedLevels, totalLevels, pct };
}

export function getUnlockedBadges(moduleId = state.activeModuleId) {
  const mod = getLoadedModule(moduleId) || getActiveModule();
  const modState = getModuleState(moduleId);
  const levels = resolveModuleLevels(moduleId);
  const worlds = mod && mod.id === moduleId && Array.isArray(mod.worlds) ? mod.worlds : [];

  const stars = totalStars(moduleId);
  const max = maxStars(moduleId);
  const count3Star = levels.filter((lv) => (Number(modState.stars[lv.id]) || 0) === 3).length;
  const w1 = getWorldProgress(1, moduleId);
  const w2 = getWorldProgress(2, moduleId);
  const w3 = getWorldProgress(3, moduleId);
  const w4 = getWorldProgress(4, moduleId);

  const wMeta = (id, fallback) => {
    const found = worlds.find((w) => w.id === id);
    return found || { name: fallback, accent: '#38BDF8' };
  };

  const isHistory = moduleId === 'world-history';

  return [
    {
      id: 'first-star',
      title: 'First Spark',
      desc: `Earn your first Star in ${mod ? mod.name : 'this Star System'}.`,
      icon: 'star',
      accent: '#FBBF24',
      unlocked: stars >= 1,
      progressText: stars >= 1 ? 'Earned' : '0 / 1 Star'
    },
    {
      id: 'perfectionist',
      title: 'Flawless Intuition',
      desc: 'Achieve 3-Star mastery on at least 3 moons.',
      icon: 'award',
      accent: '#38BDF8',
      unlocked: count3Star >= 3,
      progressText: `${Math.min(count3Star, 3)} / 3 moons`
    },
    {
      id: 'world-1',
      title: isHistory ? 'Cradle Chronicler' : 'Foundation Builder',
      desc: `Clear every moon in ${wMeta(1, 'World 1').name}.`,
      icon: isHistory ? 'landmark' : 'ruler',
      accent: wMeta(1).accent,
      unlocked: w1.totalLevels > 0 && w1.completedLevels === w1.totalLevels,
      progressText: `${w1.completedLevels} / ${w1.totalLevels} cleared`
    },
    {
      id: 'world-2',
      title: isHistory ? 'Silk & Empire Navigator' : 'Mechanics Virtuoso',
      desc: `Clear every moon in ${wMeta(2, 'World 2').name}.`,
      icon: isHistory ? 'compass' : 'rocket',
      accent: wMeta(2).accent,
      unlocked: w2.totalLevels > 0 && w2.completedLevels === w2.totalLevels,
      progressText: `${w2.completedLevels} / ${w2.totalLevels} cleared`
    },
    {
      id: 'world-3',
      title: isHistory ? 'Renaissance Reformer' : 'Wave & Momentum Pro',
      desc: `Clear every moon in ${wMeta(3, 'World 3').name}.`,
      icon: isHistory ? 'scroll-text' : 'waves',
      accent: wMeta(3).accent,
      unlocked: w3.totalLevels > 0 && w3.completedLevels === w3.totalLevels,
      progressText: `${w3.completedLevels} / ${w3.totalLevels} cleared`
    },
    {
      id: 'world-4',
      title: isHistory ? 'Modern Era Architect' : 'Cosmos Explorer',
      desc: `Clear every moon in ${wMeta(4, 'World 4').name}.`,
      icon: isHistory ? 'globe' : 'orbit',
      accent: wMeta(4).accent,
      unlocked: w4.totalLevels > 0 && w4.completedLevels === w4.totalLevels,
      progressText: `${w4.completedLevels} / ${w4.totalLevels} cleared`
    },
    {
      id: 'daily-spark',
      title: 'Streak Keeper',
      desc: 'Complete a 60-second Daily Spark review.',
      icon: 'flame',
      accent: '#FB923C',
      unlocked: (Number(modState.dailySparkCount) || 0) >= 1,
      progressText: modState.dailySparkCount >= 1 ? `${modState.dailySparkCount} completed` : '0 / 1 Spark'
    },
    {
      id: 'grand-master',
      title: isHistory ? 'CHRONOS Grand Historian' : 'KINETIC Grand Master',
      desc: `Master all ${max} Stars across every world here.`,
      icon: 'crown',
      accent: '#FBBF24',
      unlocked: max > 0 && stars >= max,
      progressText: `${stars} / ${max} Stars`
    }
  ];
}

function encodeBase64Utf8(str) {
  const bytes = encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_, p1) =>
    String.fromCharCode(parseInt(p1, 16))
  );
  return btoa(bytes);
}

function decodeBase64Utf8(b64) {
  const binary = atob(b64);
  const pct = Array.prototype.map
    .call(binary, (c) => `%${(`00${c.charCodeAt(0).toString(16)}`).slice(-2)}`)
    .join('');
  return decodeURIComponent(pct);
}

export function exportProgressCode() {
  const compactModules = {};
  Object.keys(state.modules || {}).forEach((id) => {
    const ms = state.modules[id];
    compactModules[id] = {
      stars: ms.stars || {},
      streak: ms.streak || 1,
      lastPlayDate: ms.lastPlayDate || null,
      dailySparkDate: ms.dailySparkDate || null,
      dailySparkCount: ms.dailySparkCount || 0,
      missedQuestions: (ms.missedQuestions || []).slice(0, 20),
      warpedLevels: ms.warpedLevels || [],
      baselineResult: ms.baselineResult || null
    };
  });

  const payload = {
    v: 3,
    onboarded: Boolean(state.onboarded),
    gradeLevel: state.gradeLevel,
    goal: state.goal,
    activeModuleId: state.activeModuleId,
    easyMode: Boolean(state.easyMode),
    streak: state.streak,
    lastPlayDate: state.lastPlayDate,
    xp: state.xp,
    stardust: state.stardust,
    unlockedFeatures: state.unlockedFeatures,
    inventory: state.inventory,
    equipped: state.equipped,
    secretsUnlocked: state.secretsUnlocked,
    probedSystems: Array.isArray(state.probedSystems) ? state.probedSystems : [],
    decodedProbes: Array.isArray(state.decodedProbes) ? state.decodedProbes : [],
    stats: state.stats,
    modules: compactModules
  };
  return `NOVA3:${encodeBase64Utf8(JSON.stringify(payload))}`;
}

export function importProgressCode(code) {
  const trimmed = typeof code === 'string' ? code.trim() : '';
  if (!trimmed) {
    return { ok: false, error: 'Paste a Nova Quest sync code before tapping Import.' };
  }

  let parsed = null;
  try {
    if (trimmed.startsWith('NOVA3:')) {
      const b64 = trimmed.slice('NOVA3:'.length).replace(/\s+/g, '');
      parsed = JSON.parse(decodeBase64Utf8(b64));
    } else if (trimmed.startsWith('KINETIC2:')) {
      const b64 = trimmed.slice('KINETIC2:'.length).replace(/\s+/g, '');
      parsed = JSON.parse(decodeBase64Utf8(b64));
    } else if (trimmed.startsWith('{')) {
      parsed = JSON.parse(trimmed);
    } else {
      return {
        ok: false,
        error: 'Unrecognized sync code format. Copy the full NOVA3:... or KINETIC2:... code from your other device.'
      };
    }
  } catch (_) {
    return {
      ok: false,
      error: 'That sync code looks incomplete or corrupted. Copy it again and retry.'
    };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, error: 'Sync code did not contain valid Nova Quest progress.' };
  }

  if (parsed.modules && typeof parsed.modules === 'object') {
    state.onboarded = true;
    if (GRADE_BANDS.some((g) => g.id === parsed.gradeLevel)) state.gradeLevel = parsed.gradeLevel;
    if (typeof parsed.goal === 'string' && parsed.goal.trim()) state.goal = parsed.goal.trim();
    if (MODULE_CATALOG.some((m) => m.id === parsed.activeModuleId)) state.activeModuleId = parsed.activeModuleId;
    if (parsed.easyMode !== undefined) state.easyMode = Boolean(parsed.easyMode);
    state.streak = Math.max(1, Number(parsed.streak) || 1);
    state.lastPlayDate = typeof parsed.lastPlayDate === 'string' ? parsed.lastPlayDate : getTodayStr();
    state.xp = Math.max(0, Number(parsed.xp) || 0);
    state.stardust =
      parsed.stardust !== null && parsed.stardust !== '' && Number.isFinite(Number(parsed.stardust))
        ? Math.max(0, Number(parsed.stardust))
        : 30;

    MODULE_CATALOG.forEach((m) => {
      if (parsed.modules[m.id]) {
        state.modules[m.id] = sanitizeModuleState(parsed.modules[m.id], m.id);
      }
    });

    if (parsed.inventory && typeof parsed.inventory === 'object') {
      state.inventory = { ...state.inventory, ...parsed.inventory };
    }
    if (parsed.equipped && typeof parsed.equipped === 'object') {
      state.equipped = { ...state.equipped, ...parsed.equipped };
    }
    if (Array.isArray(parsed.secretsUnlocked)) {
      state.secretsUnlocked = Array.from(new Set(parsed.secretsUnlocked));
    }
    if (Array.isArray(parsed.probedSystems)) {
      state.probedSystems = Array.from(
        new Set(parsed.probedSystems.map((s) => String(s)).filter(Boolean))
      ).slice(0, 40);
    }
    if (Array.isArray(parsed.decodedProbes)) {
      state.decodedProbes = Array.from(
        new Set(parsed.decodedProbes.map((s) => String(s)).filter(Boolean))
      ).slice(0, 40);
    }
    if (parsed.stats && typeof parsed.stats === 'object') {
      state.stats = { ...state.stats, ...parsed.stats };
    }
  } else if (parsed.stars && typeof parsed.stars === 'object') {
    // Legacy KINETIC2 import seamlessly populates Physics Star System!
    state.onboarded = true;
    state.modules.physics = sanitizeModuleState(parsed, 'physics');
    state.streak = Math.max(1, Number(parsed.streak) || 1);
    state.lastPlayDate =
      typeof parsed.lastPlayDate === 'string' && parsed.lastPlayDate.trim()
        ? parsed.lastPlayDate.trim()
        : getTodayStr();
    if (typeof parsed.goal === 'string' && parsed.goal.trim()) {
      state.goal = parsed.goal.trim();
    }
    state.xp = Math.max(0, Number(parsed.xp) || 0);
    state.stardust = Math.max(state.stardust, totalStars('physics') * 25 + 30);
  } else {
    return { ok: false, error: 'Sync code did not contain recognizable star progress.' };
  }

  const distinct = countDistinctClearedLevelsAllModules();
  state.unlockedFeatures = {
    nova: Boolean(parsed.unlockedFeatures && parsed.unlockedFeatures.nova) || distinct >= 1,
    vault: Boolean(parsed.unlockedFeatures && parsed.unlockedFeatures.vault) || distinct >= 2,
    profile: Boolean(parsed.unlockedFeatures && parsed.unlockedFeatures.profile) || distinct >= 3
  };

  saveState();
  return { ok: true, starsCount: globalTotalStars() };
}

export function isSystemProbed(systemId) {
  return Array.isArray(state.probedSystems) && state.probedSystems.includes(String(systemId));
}

export function toggleProbedSystem(systemId) {
  const id = String(systemId || '');
  if (!id) return { probed: false, newSecrets: [] };
  if (!Array.isArray(state.probedSystems)) {
    state.probedSystems = [];
  }
  const idx = state.probedSystems.indexOf(id);
  let probed = false;
  let newSecrets = [];
  if (idx >= 0) {
    state.probedSystems.splice(idx, 1);
    probed = false;
  } else {
    state.probedSystems.push(id);
    if (state.probedSystems.length > 40) {
      state.probedSystems = state.probedSystems.slice(-40);
    }
    probed = true;
    newSecrets = checkAndAwardSecrets();
  }
  saveState();
  return { probed, newSecrets };
}

export function isProbeDecoded(systemId) {
  return Array.isArray(state.decodedProbes) && state.decodedProbes.includes(String(systemId));
}

export function recordProbeDecoded(systemId) {
  const id = String(systemId || '');
  if (!id) return { firstDecode: false, stardustGain: 0, xpGain: 0 };
  if (!Array.isArray(state.decodedProbes)) {
    state.decodedProbes = [];
  }
  if (state.decodedProbes.includes(id)) {
    return { firstDecode: false, stardustGain: 0, xpGain: 0 };
  }
  state.decodedProbes.push(id);
  if (state.decodedProbes.length > 40) {
    state.decodedProbes = state.decodedProbes.slice(-40);
  }
  const stardustGain = 10;
  const xpGain = 15;
  state.stardust = (Number(state.stardust) || 0) + stardustGain;
  state.xp = (Number(state.xp) || 0) + xpGain;
  saveState();
  return { firstDecode: true, stardustGain, xpGain };
}

export function awardBonusStardust(amount, xpAmount = 0) {
  const stardustGain = Math.max(0, Number(amount) || 0);
  const xpGain = Math.max(0, Number(xpAmount) || 0);
  if (stardustGain > 0 || xpGain > 0) {
    state.stardust = (Number(state.stardust) || 0) + stardustGain;
    state.xp = (Number(state.xp) || 0) + xpGain;
    saveState();
  }
  return {
    stardustGain,
    xpGain,
    stardust: state.stardust,
    xp: state.xp
  };
}

export function isPersonaUnlocked(cardId) {
  return Array.isArray(state.unlockedPersonas) && state.unlockedPersonas.includes(String(cardId));
}

export function unlockPersonaCard(cardId, bonusStardust = 15) {
  const id = String(cardId || '');
  if (!id) return { newlyUnlocked: false, stardustGain: 0 };
  if (!Array.isArray(state.unlockedPersonas)) {
    state.unlockedPersonas = [];
  }
  if (state.unlockedPersonas.includes(id)) {
    return { newlyUnlocked: false, stardustGain: 0 };
  }
  state.unlockedPersonas.push(id);
  const gain = Math.max(0, Number(bonusStardust) || 0);
  if (gain > 0) {
    state.stardust = (Number(state.stardust) || 0) + gain;
  }
  saveState();
  return { newlyUnlocked: true, stardustGain: gain };
}

export function hasSeenWorldIntro(key) {
  return Array.isArray(state.seenWorldIntros) && state.seenWorldIntros.includes(String(key));
}

export function markWorldIntroSeen(key) {
  const k = String(key || '');
  if (!k) return;
  if (!Array.isArray(state.seenWorldIntros)) {
    state.seenWorldIntros = [];
  }
  if (!state.seenWorldIntros.includes(k)) {
    state.seenWorldIntros.push(k);
    saveState();
  }
}

export function isDeepDiveClaimed(key) {
  return Array.isArray(state.deepDivesClaimed) && state.deepDivesClaimed.includes(String(key));
}

export function claimDeepDiveBonus(key) {
  const k = String(key || '');
  if (!k) return { claimedNow: false, stardustGain: 0 };
  if (!Array.isArray(state.deepDivesClaimed)) {
    state.deepDivesClaimed = [];
  }
  if (state.deepDivesClaimed.includes(k)) {
    return { claimedNow: false, stardustGain: 0 };
  }
  state.deepDivesClaimed.push(k);
  const stardustGain = 5;
  state.stardust = (Number(state.stardust) || 0) + stardustGain;
  saveState();
  return {
    claimedNow: true,
    stardustGain
  };
}

export function recordRecentRun(moduleId, entry) {
  const mState = getModuleState(moduleId);
  if (!Array.isArray(mState.recentRuns)) {
    mState.recentRuns = [];
  }
  mState.recentRuns.unshift({
    levelId: Number(entry.levelId) || 1,
    title: String(entry.title || ''),
    stars: Math.min(3, Math.max(0, Number(entry.stars) || 0)),
    stardust: Math.max(0, Number(entry.stardust) || 0),
    xp: Math.max(0, Number(entry.xp) || 0),
    ts: Date.now()
  });
  mState.recentRuns = mState.recentRuns.slice(0, 5);
  saveState();
  return mState.recentRuns;
}

export function getRecentRuns(moduleId = state.activeModuleId) {
  const mState = getModuleState(moduleId);
  return Array.isArray(mState.recentRuns) ? mState.recentRuns : [];
}

export function isRelicDiscovered(relicId) {
  return Array.isArray(state.discoveredRelics) && state.discoveredRelics.includes(String(relicId));
}

export function claimEarthRelic(relicId) {
  const id = String(relicId || '');
  if (!id) return { newlyFound: false, stardustGain: 0, xpGain: 0 };
  if (!Array.isArray(state.discoveredRelics)) {
    state.discoveredRelics = [];
  }
  if (state.discoveredRelics.includes(id)) {
    return { newlyFound: false, stardustGain: 0, xpGain: 0 };
  }
  state.discoveredRelics.push(id);
  const stardustGain = 8;
  const xpGain = 10;
  state.stardust = (Number(state.stardust) || 0) + stardustGain;
  state.xp = (Number(state.xp) || 0) + xpGain;
  saveState();
  return { newlyFound: true, stardustGain, xpGain };
}

export function isCoreChestClaimed(key) {
  return Array.isArray(state.claimedCoreChests) && state.claimedCoreChests.includes(String(key));
}

export function claimCoreChest(key) {
  const k = String(key || '');
  if (!k) return { claimedNow: false, stardustGain: 0, xpGain: 0 };
  if (!Array.isArray(state.claimedCoreChests)) {
    state.claimedCoreChests = [];
  }
  if (state.claimedCoreChests.includes(k)) {
    return { claimedNow: false, stardustGain: 0, xpGain: 0 };
  }
  state.claimedCoreChests.push(k);
  const stardustGain = 10;
  const xpGain = 10;
  state.stardust = (Number(state.stardust) || 0) + stardustGain;
  state.xp = (Number(state.xp) || 0) + xpGain;
  saveState();
  return { claimedNow: true, stardustGain, xpGain };
}

export function setEasyMode(enabled) {
  state.easyMode = Boolean(enabled);
  saveState();
  return state.easyMode;
}
