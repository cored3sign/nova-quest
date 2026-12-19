import '@fontsource/fredoka/latin-500.css';
import '@fontsource/fredoka/latin-600.css';
import '@fontsource/fredoka/latin-700.css';
import '@fontsource/fredoka/latin-ext-500.css';
import '@fontsource/fredoka/latin-ext-600.css';
import '@fontsource/fredoka/latin-ext-700.css';
import '@fontsource/plus-jakarta-sans/latin-400.css';
import '@fontsource/plus-jakarta-sans/latin-500.css';
import '@fontsource/plus-jakarta-sans/latin-600.css';
import '@fontsource/plus-jakarta-sans/latin-700.css';
import '@fontsource/plus-jakarta-sans/latin-ext-400.css';
import '@fontsource/plus-jakarta-sans/latin-ext-500.css';
import '@fontsource/plus-jakarta-sans/latin-ext-600.css';
import '@fontsource/plus-jakarta-sans/latin-ext-700.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import '@fontsource/jetbrains-mono/latin-700.css';
import '@fontsource/jetbrains-mono/latin-ext-500.css';
import '@fontsource/jetbrains-mono/latin-ext-700.css';
import '@fontsource/jetbrains-mono/greek-500.css';
import '@fontsource/jetbrains-mono/greek-700.css';
import './styles/main.css';

import { PlatformBridge } from './engine/platformBridge.js';
import { loadModule, getActiveModule } from './modules/registry.js';
import { getEmblemById } from './engine/storeCatalog.js';
import {
  state,
  loadState,
  saveState,
  getModuleState,
  setActiveModuleId,
  totalStars,
  maxStars,
  isFeatureUnlocked,
  isLevelUnlocked,
  recordHeaderEmblemTap,
  recordEcoOrSafe3DUse
} from './engine/state.js';
import { resetRendererProbe } from './engine/renderer3d.js';
import {
  applyMotionPreference,
  tweenNumber,
  spawnFloatingReward,
  playWarpTransition
} from './engine/gameFeel.js';
import { getCatalogEntry } from './modules/registry.js';
import { SFX } from './engine/sfx.js';
import { refreshIcons } from './ui/icons.js';
import { showToast } from './ui/toast.js';
import { startSplash, isSplashActive } from './ui/splash.js';
import { startWelcome } from './ui/onboarding.js';
import { renderQuestMap, disposeQuestMap, closeLevelSheet, isLevelSheetOpen } from './ui/questMap.js';
import {
  startLevel,
  exitLevel,
  isLevelActive,
  handleLevelBack,
  isUnlockModalOpen,
  closeUnlockModal,
  syncEasyModeInPlayer
} from './ui/levelPlayer.js';
import { startDailySpark, isDailySparkActive, closeDailySpark } from './ui/dailySpark.js';
import { startBaselineTest, isBaselineActive, closeBaselineTest } from './ui/baselineTest.js';
import { startArcadeBlitz, isArcadeBlitzActive, closeArcadeBlitz } from './ui/arcadeChallenge.js';
import {
  openCosmosSwitcher,
  closeCosmosSwitcher,
  isCosmosSwitcherOpen
} from './ui/cosmosSwitcher.js';
import {
  renderNovaTab,
  closeNovaHintDrawer,
  isNovaHintOpen,
  cancelPendingNova
} from './ui/novaChat.js';
import { renderVaultTab } from './ui/vault.js';
import { renderProfileTab, setProfileSubTab } from './ui/profile.js';
import { openSettings, closeSettings, isSettingsOpen } from './ui/settings.js';

let lastDisplayedStardust = null;

function applyEquippedTheme() {
  if (typeof document === 'undefined' || !document.documentElement) return;
  const theme = (state.equipped && state.equipped.theme) || 'nebula';
  document.documentElement.dataset.theme = theme;
  applyMotionPreference();
}

function renderAppChrome() {
  applyEquippedTheme();

  const mod = getActiveModule();
  const modState = getModuleState(mod ? mod.id : state.activeModuleId);
  const emblem = getEmblemById(state.equipped && state.equipped.emblem);

  const emblemBtn = document.getElementById('hdrEmblemBtn');
  if (emblemBtn) {
    emblemBtn.style.background = `linear-gradient(135deg, ${emblem.accent}, #7C3AED)`;
    emblemBtn.innerHTML = `<i data-lucide="${emblem.icon}" class="w-4 h-4 text-white"></i>`;
    refreshIcons(emblemBtn);
  }

  const modNameEl = document.getElementById('hdrModuleName');
  if (modNameEl && mod) {
    modNameEl.textContent = mod.name;
  }

  const stardustEl = document.getElementById('hdrStardust');
  if (stardustEl) {
    const nextDust = Number(state.stardust) || 0;
    if (lastDisplayedStardust === null) {
      stardustEl.textContent = String(nextDust);
      stardustEl._tweenValue = nextDust;
    } else if (nextDust !== lastDisplayedStardust) {
      const delta = nextDust - lastDisplayedStardust;
      tweenNumber(stardustEl, nextDust, { from: lastDisplayedStardust, duration: 480 });
      const dustBtn = document.getElementById('hdrStardustBtn') || stardustEl;
      spawnFloatingReward(`${delta > 0 ? '+' : ''}${delta} ✦`, {
        anchorEl: dustBtn,
        color: delta > 0 ? '#FDE68A' : '#F472B6'
      });
    }
    lastDisplayedStardust = nextDust;
  }

  const starsEl = document.getElementById('hdrStars');
  if (starsEl) {
    starsEl.textContent = `${totalStars()}/${maxStars()}`;
  }

  const streakEl = document.getElementById('hdrStreak');
  if (streakEl) {
    streakEl.textContent = String(Number(modState.streak) || 1);
  }

  const vaultLabel = mod && mod.vaultTitle && mod.vaultTitle.includes('Codex') ? 'Codex' : 'Vault';
  const navItems = [
    { id: 'map', label: 'Quest', icon: 'map', unlocked: true, unlockAt: 0 },
    { id: 'nova', label: 'Nova AI', icon: 'sparkles', unlocked: isFeatureUnlocked('nova'), unlockAt: 1 },
    { id: 'vault', label: vaultLabel, icon: 'book-open', unlocked: isFeatureUnlocked('vault'), unlockAt: 2 },
    { id: 'profile', label: 'Profile', icon: 'trophy', unlocked: isFeatureUnlocked('profile'), unlockAt: 3 }
  ];

  const currentTabItem = navItems.find((item) => item.id === state.activeNav);
  if (!currentTabItem || !currentTabItem.unlocked) {
    state.activeNav = 'map';
  }

  const nav = document.getElementById('bottomNav');
  if (!nav) return;

  nav.innerHTML = navItems
    .map((it) => {
      const active = state.activeNav === it.id;
      if (!it.unlocked) {
        return `
          <button
            type="button"
            data-locked-nav="${it.id}"
            data-unlock-at="${it.unlockAt}"
            data-label="${it.label}"
            aria-label="${it.label} locked until ${it.unlockAt} Moon${it.unlockAt === 1 ? '' : 's'} cleared"
            class="flex-1 flex flex-col items-center justify-center gap-0.5 py-1.5 text-slate-400 hover:text-slate-300 transition"
          >
            <div class="w-9 h-7 rounded-xl bg-night/70 flex items-center justify-center">
              <i data-lucide="lock" class="w-3.5 h-3.5"></i>
            </div>
            <span class="text-[10px] font-mono tabular-nums">Lv.${it.unlockAt}</span>
          </button>
        `;
      }

      return `
        <button
          type="button"
          data-nav-id="${it.id}"
          aria-current="${active ? 'page' : 'false'}"
          class="flex-1 flex flex-col items-center justify-center gap-0.5 py-1.5 transition ${
            active ? 'text-skyPop' : 'text-slate-300 hover:text-white'
          }"
        >
          <div class="w-11 h-7 rounded-xl flex items-center justify-center transition ${
            active ? 'bg-skyPop/20' : ''
          }">
            <i data-lucide="${it.icon}" class="w-5 h-5"></i>
          </div>
          <span class="text-[11px] font-display font-semibold">${it.label}</span>
        </button>
      `;
    })
    .join('');

  refreshIcons(nav);

  nav.querySelectorAll('[data-nav-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-nav-id');
      if (id) switchNav(id);
    });
  });

  nav.querySelectorAll('[data-locked-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const at = Number(btn.getAttribute('data-unlock-at')) || 1;
      const label = btn.getAttribute('data-label');
      SFX.locked();
      showToast(`Clear ${at} Moon${at === 1 ? '' : 's'} in any Star System to unlock ${label}!`, 'warn');
    });
  });
}

async function switchStarSystem(moduleId) {
  if (isSplashActive() || !state.onboarded || !moduleId) return;
  if (isLevelActive()) exitLevel({ suppressUnlock: true });
  if (isDailySparkActive()) closeDailySpark({ silent: true });
  if (isBaselineActive()) closeBaselineTest({ silent: true });
  if (isArcadeBlitzActive()) closeArcadeBlitz({ silent: true });
  closeLevelSheet();
  closeCosmosSwitcher();
  closeSettings();
  cancelPendingNova();

  const cat = getCatalogEntry(moduleId);
  const accent = (cat && cat.accent) || '#38BDF8';

  playWarpTransition(async () => {
    setActiveModuleId(moduleId);
    await loadModule(state.activeModuleId);
    const mod = getActiveModule();
    renderAppChrome();
    renderActiveNav();
    if (mod) {
      showToast(`Arrived in ${mod.name} (${mod.codename})`, 'info');
    }
  }, accent);
}

function launchBaseline() {
  closeLevelSheet();
  closeSettings();
  closeCosmosSwitcher();
  if (isDailySparkActive()) closeDailySpark({ silent: true });
  startBaselineTest(() => {
    renderAppChrome();
    renderActiveNav();
  });
}

function launchLevel(levelId) {
  if (isSplashActive() || !state.onboarded) return;
  const numId = Number(levelId);
  const mod = getActiveModule();
  if (!isLevelUnlocked(numId, mod ? mod.id : state.activeModuleId)) {
    SFX.locked();
    showToast(`Earn at least 1 Star in ${mod ? mod.moonLabel : 'Moon'} ${numId - 1} to unlock!`, 'warn');
    return;
  }

  closeLevelSheet();
  closeSettings();
  closeCosmosSwitcher();
  if (isDailySparkActive()) closeDailySpark({ silent: true });
  if (isBaselineActive()) closeBaselineTest({ silent: true });
  if (isArcadeBlitzActive()) closeArcadeBlitz({ silent: true });

  startLevel(numId, {
    onChromeSync: () => {
      renderAppChrome();
    },
    onExit: () => {
      renderAppChrome();
      renderActiveNav();
    },
    onSwitchNav: (tabId) => {
      switchNav(tabId);
    },
    onStartArcade: () => {
      launchArcadeBlitz();
    }
  });
}

function launchArcadeBlitz() {
  const mod = getActiveModule();
  closeLevelSheet();
  closeSettings();
  closeCosmosSwitcher();
  startArcadeBlitz({
    overlayEl: document.getElementById('arcadeOverlay'),
    moduleId: mod ? mod.id : state.activeModuleId,
    moduleName: mod ? mod.name : 'Nova Quest',
    accent: (mod && mod.accent) || '#38BDF8',
    onReward: () => {
      renderAppChrome();
    },
    onClose: () => {
      renderAppChrome();
      if (state.activeNav === 'map' && !isLevelActive()) {
        renderActiveNav();
      }
    }
  });
}

function launchDailySpark() {
  closeLevelSheet();
  closeSettings();
  closeCosmosSwitcher();
  startDailySpark(() => {
    renderAppChrome();
    renderActiveNav();
  });
}

function openGalaxySwitcher() {
  if (isSplashActive()) return;
  SFX.tap();
  openCosmosSwitcher({
    onSwitchModule: switchStarSystem,
    onStateChange: () => {
      renderAppChrome();
      if (state.activeNav === 'profile') {
        renderActiveNav();
      }
    }
  });
}

function renderActiveNav() {
  disposeQuestMap();
  const view = document.getElementById('mainView');
  if (!view) return;
  view.scrollTop = 0;

  if (state.activeNav === 'map') {
    renderQuestMap(view, {
      onStartLevel: launchLevel,
      onStartDailySpark: launchDailySpark,
      onStartBaseline: launchBaseline,
      onStartArcade: launchArcadeBlitz,
      onOpenCosmosSwitcher: openGalaxySwitcher,
      onRefresh: () => {
        renderAppChrome();
        renderActiveNav();
      }
    });
  } else if (state.activeNav === 'nova') {
    renderNovaTab(view);
  } else if (state.activeNav === 'vault') {
    renderVaultTab(view, { onStartLevel: launchLevel });
  } else if (state.activeNav === 'profile') {
    renderProfileTab(view, {
      onStartLevel: launchLevel,
      onSwitchModule: switchStarSystem,
      onOpenGalaxy: openGalaxySwitcher,
      onStoreUpdate: () => {
        renderAppChrome();
      }
    });
  }
}

function switchNav(id) {
  if (isSplashActive() || !state.onboarded) return;
  const valid = ['map', 'nova', 'vault', 'profile'];
  if (!valid.includes(id)) return;
  if (id !== 'map' && !isFeatureUnlocked(id)) {
    SFX.locked();
    const lvMap = { nova: 1, vault: 2, profile: 3 };
    const n = lvMap[id] || 1;
    showToast(`Clear ${n} Moon${n === 1 ? '' : 's'} to unlock this tab!`, 'warn');
    return;
  }

  if (state.activeNav === 'nova' && id !== 'nova') cancelPendingNova();
  if (isLevelActive()) exitLevel();
  if (isDailySparkActive()) closeDailySpark({ silent: true });
  if (isBaselineActive()) closeBaselineTest({ silent: true });
  if (isArcadeBlitzActive()) closeArcadeBlitz({ silent: true });
  closeLevelSheet();
  closeCosmosSwitcher();

  SFX.tap();
  state.activeNav = id;
  saveState();
  renderAppChrome();
  renderActiveNav();
}

function openSettingsModal() {
  if (isSplashActive()) return;
  openSettings({
    onStateChange: async () => {
      await loadModule(state.activeModuleId);
      renderAppChrome();
      renderActiveNav();
    },
    onEasyModeChange: () => {
      syncEasyModeInPlayer();
    },
    onStartBaseline: launchBaseline,
    onReset: async () => {
      cancelPendingNova();
      closeUnlockModal(null);
      closeCosmosSwitcher();
      if (isLevelActive()) exitLevel({ suppressUnlock: true });
      if (isDailySparkActive()) closeDailySpark({ silent: true });
      if (isBaselineActive()) closeBaselineTest({ silent: true });
      closeLevelSheet();
      closeNovaHintDrawer();
      disposeQuestMap();
      await loadModule('physics');
      renderAppChrome();
      startWelcome(async ({ moduleId, startBaseline }) => {
        await loadModule(moduleId || state.activeModuleId);
        renderAppChrome();
        renderActiveNav();
        if (startBaseline) {
          launchBaseline();
        }
      });
    }
  });
}

function handleHardwareBack() {
  if (isSplashActive()) return false;
  if (isSettingsOpen()) {
    closeSettings();
    return true;
  }
  if (isNovaHintOpen()) {
    closeNovaHintDrawer();
    return true;
  }
  if (isUnlockModalOpen()) {
    closeUnlockModal(null);
    return true;
  }
  if (isCosmosSwitcherOpen()) {
    closeCosmosSwitcher();
    return true;
  }
  if (isLevelSheetOpen()) {
    closeLevelSheet();
    return true;
  }
  if (isArcadeBlitzActive()) {
    closeArcadeBlitz();
    return true;
  }
  if (isBaselineActive()) {
    closeBaselineTest();
    return true;
  }
  if (isDailySparkActive()) {
    closeDailySpark();
    return true;
  }
  if (isLevelActive()) {
    return handleLevelBack();
  }
  if (state.activeNav !== 'map') {
    switchNav('map');
    return true;
  }
  return false;
}

function wireStaticHeaderControls() {
  const emblemBtn = document.getElementById('hdrEmblemBtn');
  if (emblemBtn) {
    emblemBtn.addEventListener('click', () => {
      SFX.tap();
      const newSecrets = recordHeaderEmblemTap();
      if (Array.isArray(newSecrets) && newSecrets.length > 0) {
        SFX.unlock();
        renderAppChrome();
        showToast(`Secret Discovered: ${newSecrets[0].title} (+${newSecrets[0].reward} Stardust)!`, 'unlock');
      }
    });
  }

  const moduleBtn = document.getElementById('hdrModuleBtn');
  if (moduleBtn) {
    moduleBtn.addEventListener('click', openGalaxySwitcher);
  }

  const stardustBtn = document.getElementById('hdrStardustBtn');
  if (stardustBtn) {
    stardustBtn.addEventListener('click', () => {
      if (isFeatureUnlocked('profile')) {
        setProfileSubTab('outpost');
        switchNav('profile');
      } else {
        SFX.tap();
        showToast('Keep collecting Stardust — Cosmic Outpost Store opens after clearing 3 Moons!', 'info');
      }
    });
  }

  const starsBtn = document.getElementById('hdrStarsBtn');
  if (starsBtn) {
    starsBtn.addEventListener('click', () => {
      if (isFeatureUnlocked('profile')) {
        setProfileSubTab('mastery');
        switchNav('profile');
      } else {
        SFX.locked();
        showToast('Clear 3 Moons to unlock your Hero Profile & Outpost Store!', 'warn');
      }
    });
  }

  const settingsBtn = document.getElementById('hdrSettingsBtn');
  if (settingsBtn) {
    settingsBtn.addEventListener('click', openSettingsModal);
  }

  const lvlExitBtn = document.getElementById('lvlExitBtn');
  if (lvlExitBtn) {
    lvlExitBtn.addEventListener('click', () => exitLevel());
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const active = document.activeElement;
      if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) {
        active.blur();
        return;
      }
      handleHardwareBack();
    }
  });
}

async function bootstrap() {
  loadState();
  applyEquippedTheme();

  await loadModule(state.activeModuleId);

  PlatformBridge.initGlobalHooks({
    switchNav,
    switchModule: switchStarSystem,
    startLevel: launchLevel,
    toggleSound: () => {
      state.sound = !state.sound;
      saveState();
      SFX.tap();
      showToast(state.sound ? 'Sound FX ON' : 'Sound FX OFF', 'info');
    },
    openSettings: openSettingsModal,
    setEcoMode: (val) => {
      const next = Boolean(val);
      if (state.ecoMode === next) return;
      state.ecoMode = next;
      saveState();
      if (next) {
        const secrets = recordEcoOrSafe3DUse();
        if (secrets.length > 0) {
          SFX.unlock();
          renderAppChrome();
          showToast(`Secret Unlocked: ${secrets[0].title} (+${secrets[0].reward} Stardust)`, 'unlock');
          return;
        }
      }
      showToast(state.ecoMode ? 'Eco 30fps Mode ON' : 'Eco 30fps Mode OFF', 'info');
    },
    setForceSafe3D: (val) => {
      const next = Boolean(val);
      if (state.forceSafe3D === next) return;
      state.forceSafe3D = next;
      resetRendererProbe();
      saveState();
      if (next) {
        const secrets = recordEcoOrSafe3DUse();
        if (secrets.length > 0) {
          SFX.unlock();
          renderAppChrome();
          showToast(`Secret Unlocked: ${secrets[0].title} (+${secrets[0].reward} Stardust)`, 'unlock');
          return;
        }
      }
      showToast(state.forceSafe3D ? 'Safe 3D Mode ON' : 'WebGL 3D Mode ON', 'info');
    },
    onApiKeyChange: () => {
      if (state.activeNav === 'nova') {
        renderActiveNav();
      }
    }
  });

  PlatformBridge.registerBackHandler(handleHardwareBack);

  wireStaticHeaderControls();
  renderAppChrome();
  refreshIcons(document);

  if (state.onboarded) {
    renderActiveNav();
  }

  startSplash(
    () => {
      if (state.onboarded) {
        renderAppChrome();
        renderActiveNav();
      }
    },
    () => {
      if (!state.onboarded) {
        startWelcome(async ({ moduleId, startBaseline }) => {
          await loadModule(moduleId || state.activeModuleId);
          renderAppChrome();
          renderActiveNav();
          if (startBaseline) {
            launchBaseline();
          }
        });
      }
    }
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
