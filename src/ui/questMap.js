import { getActiveModule } from '../modules/registry.js';
import { getGradeBand } from '../engine/gradeBands.js';
import { renderWorldVistaBanner } from '../engine/worldVistas.js';
import {
  state,
  setEasyMode,
  getModuleState,
  totalStars,
  isLevelUnlocked,
  isFeatureUnlocked,
  currentPlayableLevelId,
  isDailySparkReady,
  getWorldProgress,
  useTimeWarpOnLevel
} from '../engine/state.js';
import { SFX } from '../engine/sfx.js';
import { staggerIn, burstAt } from '../engine/gameFeel.js';
import { refreshIcons } from './icons.js';
import { showToast } from './toast.js';
import { mountQuestMap3D } from './questMap3d.js';

let mapResizeObserver = null;
let map3dInstance = null;
let mapViewMode = '3d';
let focusedLevelId = null;
let currentActions = {};
let sheetWired = false;

const CURVE_OFFSETS = [0, -54, -72, -16, 52, 70, 14, -52, -66, 0];

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, function (ch) {
    return ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]);
  });
}

function wireOverlayBackdrop() {
  if (sheetWired) return;
  const ov = document.getElementById('levelSheetOverlay');
  if (!ov) return;
  sheetWired = true;
  ov.addEventListener('click', function (e) {
    if (e.target && e.target.id === 'levelSheetOverlay') {
      closeLevelSheet();
    }
  });
}

export function isLevelSheetOpen() {
  const ov = document.getElementById('levelSheetOverlay');
  return Boolean(ov && !ov.classList.contains('hidden'));
}

export function closeLevelSheet() {
  const ov = document.getElementById('levelSheetOverlay');
  if (!ov) return;
  ov.classList.add('hidden');
  ov.classList.remove('flex');
}

function openLockedWarpSheet(lv, mod) {
  wireOverlayBackdrop();
  const ov = document.getElementById('levelSheetOverlay');
  const card = document.getElementById('levelSheetCard');
  if (!ov || !card) return;

  const warps = Number(state.inventory.timeWarps) || 0;
  ov.classList.remove('hidden');
  ov.classList.add('flex');

  card.innerHTML = `
    <div class="w-10 h-1 rounded-full bg-white/20 mx-auto -mt-2 mb-1"></div>
    <div class="flex items-start justify-between gap-3">
      <div class="min-w-0">
        <span class="font-mono text-[11px] font-bold text-goldStar">LOCKED ${escapeHtml(mod.moonLabel.toUpperCase())} ${lv.id}</span>
        <h3 class="font-display text-2xl font-bold text-white mt-0.5 leading-tight">${escapeHtml(lv.title)}</h3>
        <p class="text-xs text-slate-300 mt-1 leading-relaxed">
          Normally unlocks after earning at least 1 Star in ${escapeHtml(mod.moonLabel)} ${lv.id - 1}.
        </p>
      </div>
      <button id="sheetCloseBtn" type="button" aria-label="Close" class="w-11 h-11 rounded-xl bg-night border border-white/10 text-slate-300 hover:text-white flex items-center justify-center shrink-0">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>

    <div class="p-4 rounded-2xl bg-goldStar/10 border border-goldStar/35 flex items-center gap-3 text-xs text-amber-100">
      <div class="w-10 h-10 rounded-xl bg-goldStar/20 text-goldStar flex items-center justify-center shrink-0">
        <i data-lucide="fast-forward" class="w-5 h-5"></i>
      </div>
      <div>
        <strong class="text-white block font-display text-sm">Time Warp Pass Ready (${warps} owned)</strong>
        <span>Jump straight to this ${escapeHtml(mod.moonLabel)} ahead of schedule!</span>
      </div>
    </div>

    <button id="sheetWarpBtn" type="button" class="btn-game btn-gold w-full py-3.5 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2">
      <i data-lucide="fast-forward" class="w-4 h-4"></i>
      <span>Use 1 Time Warp Pass to Unlock Early</span>
    </button>
  `;

  refreshIcons(card);

  const closeBtn = card.querySelector('#sheetCloseBtn');
  if (closeBtn) closeBtn.addEventListener('click', function () { SFX.tap(); closeLevelSheet(); });

  const warpBtn = card.querySelector('#sheetWarpBtn');
  if (warpBtn) {
    warpBtn.addEventListener('click', function () {
      const res = useTimeWarpOnLevel(lv.id, mod.id);
      if (!res.ok) {
        SFX.locked();
        showToast(res.reason, 'warn');
        return;
      }
      SFX.unlock();
      closeLevelSheet();
      showToast('Time Warp engaged! ' + mod.moonLabel + ' ' + lv.id + ' unlocked!', 'unlock');
      if (typeof currentActions.onRefresh === 'function') {
        currentActions.onRefresh();
      }
    });
  }
}

function openLevelSheet(lv, mod) {
  if (!lv || !mod) return;
  wireOverlayBackdrop();

  const modState = getModuleState(mod.id);
  const stars = Number(modState.stars[lv.id]) || 0;
  const grade = getGradeBand(state.gradeLevel);
  const gradeLens = lv.gradeBriefs && lv.gradeBriefs[state.gradeLevel];

  const ov = document.getElementById('levelSheetOverlay');
  const card = document.getElementById('levelSheetCard');
  if (!ov || !card) return;

  ov.classList.remove('hidden');
  ov.classList.add('flex');

  const showReward = lv.unlockReward && !isFeatureUnlocked(lv.unlockReward.key);

  card.innerHTML = `
    <div class="w-10 h-1 rounded-full bg-white/20 mx-auto -mt-2 mb-1"></div>
    ${renderWorldVistaBanner(mod, {
      heightClass: 'h-24',
      badge: `${mod.moonLabel.toUpperCase()} ${lv.id} · ${lv.worldName}`,
      title: lv.title
    })}
    <div class="flex items-start justify-between gap-3">
      <div class="min-w-0">
        <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(lv.subtitle)}</p>
      </div>
      <button id="sheetCloseBtn" type="button" aria-label="Close Preview" class="w-9 h-9 rounded-xl bg-night/80 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center shrink-0 transition">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>

    ${gradeLens ? `
      <div class="p-3 rounded-2xl bg-night/85 border border-white/10 flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed">
        <div class="w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5" style="background:${grade.accent}22; color:${grade.accent};">
          <i data-lucide="${escapeHtml(grade.icon)}" class="w-4 h-4"></i>
        </div>
        <div>
          <span class="font-semibold text-white block mb-0.5">${escapeHtml(grade.label)} Lens (${escapeHtml(grade.grades)})</span>
          <span>${escapeHtml(gradeLens)}</span>
        </div>
      </div>
    ` : ''}

    ${lv.realWorld ? `
      <div class="p-3.5 rounded-2xl bg-night/80 border border-white/10 flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed">
        <div class="w-7 h-7 rounded-xl bg-skyPop/15 text-skyPop flex items-center justify-center shrink-0 mt-0.5">
          <i data-lucide="globe" class="w-4 h-4"></i>
        </div>
        <div>
          <span class="font-semibold text-white block mb-0.5">Why It Matters</span>
          <span>${escapeHtml(lv.realWorld)}</span>
        </div>
      </div>
    ` : ''}

    <div class="p-3.5 rounded-2xl bg-night/80 border border-white/10 space-y-2.5 text-xs">
      <div class="flex items-center justify-between">
        <span class="text-white font-semibold">3-Star Mastery Checklist</span>
        <div class="flex gap-1">
          ${[1, 2, 3].map(function (s) {
            return `<i data-lucide="star" class="w-4 h-4 ${stars >= s ? 'text-goldStar fill-goldStar' : 'text-slate-600'}"></i>`;
          }).join('')}
        </div>
      </div>
      <div class="space-y-1.5 text-slate-300">
        <div class="flex items-center gap-2">
          <i data-lucide="${stars >= 1 ? 'check-circle-2' : 'circle'}" class="w-3.5 h-3.5 shrink-0 ${stars >= 1 ? 'text-mintPop' : 'text-slate-500'}"></i>
          <span>Complete the interactive ${escapeHtml(mod.stage2Title)}</span>
        </div>
        <div class="flex items-center gap-2">
          <i data-lucide="${stars >= 2 ? 'check-circle-2' : 'circle'}" class="w-3.5 h-3.5 shrink-0 ${stars >= 2 ? 'text-mintPop' : 'text-slate-500'}"></i>
          <span>Pass the pain-free 4-question Check-In</span>
        </div>
        <div class="flex items-center gap-2">
          <i data-lucide="${stars >= 3 ? 'check-circle-2' : 'circle'}" class="w-3.5 h-3.5 shrink-0 ${stars >= 3 ? 'text-goldStar' : 'text-slate-500'}"></i>
          <span>First-try intuition mastery (+40 bonus Stardust!)</span>
        </div>
      </div>
    </div>

    ${showReward ? `
      <div class="px-3.5 py-2.5 rounded-2xl bg-violetPop/15 border border-violetPop/35 flex items-center gap-2.5 text-xs text-violet-100">
        <i data-lucide="gift" class="w-4 h-4 text-violetPop shrink-0"></i>
        <span>Unlocks globally across ALL Star Systems: <strong>${escapeHtml(lv.unlockReward.title.replace(' Unlocked!', ''))}</strong></span>
      </div>
    ` : ''}

    <button id="sheetStartBtn" type="button" class="btn-game btn-cyan w-full py-3.5 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2">
      <span>${stars === 0 ? ('Launch ' + mod.moonLabel + ' ' + lv.id) : (stars < 3 ? 'Replay for 3 Stars' : 'Play Again')}</span>
      <i data-lucide="${stars === 0 ? 'arrow-right' : 'star'}" class="w-4 h-4 ${stars > 0 ? 'fill-current' : ''}"></i>
    </button>
  `;

  refreshIcons(card);

  const closeBtn = document.getElementById('sheetCloseBtn');
  if (closeBtn) closeBtn.addEventListener('click', function () { SFX.tap(); closeLevelSheet(); });

  const startBtn = document.getElementById('sheetStartBtn');
  if (startBtn) {
    startBtn.addEventListener('click', function () {
      SFX.tap();
      closeLevelSheet();
      if (typeof currentActions.onStartLevel === 'function') {
        currentActions.onStartLevel(lv.id);
      }
    });
  }
}

function drawWindingTrail(trackEl, mod) {
  if (!trackEl || !mod) return;
  const svg = trackEl.querySelector('#questTrailSvg');
  if (!svg) return;

  const trackRect = trackEl.getBoundingClientRect();
  if (!trackRect.width || !trackRect.height) return;

  svg.setAttribute('viewBox', '0 0 ' + Math.round(trackRect.width) + ' ' + Math.round(trackRect.height));
  svg.setAttribute('width', String(Math.round(trackRect.width)));
  svg.setAttribute('height', String(Math.round(trackRect.height)));

  const points = [];
  mod.levels.forEach(function (lv) {
    const btn = trackEl.querySelector('#map-node-' + lv.id);
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    points.push({
      id: lv.id,
      unlocked: isLevelUnlocked(lv.id, mod.id),
      x: r.left - trackRect.left + r.width * 0.5,
      y: r.top - trackRect.top + r.height * 0.5
    });
  });

  if (points.length < 2) return;

  const segments = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    const dy = (b.y - a.y) * 0.5;
    const d = 'M ' + a.x.toFixed(1) + ' ' + a.y.toFixed(1) + ' C ' + a.x.toFixed(1) + ' ' + (a.y + dy).toFixed(1) + ', ' + b.x.toFixed(1) + ' ' + (b.y - dy).toFixed(1) + ', ' + b.x.toFixed(1) + ' ' + b.y.toFixed(1);
    const isLit = a.unlocked && b.unlocked;
    const stroke = isLit ? 'rgba(56, 189, 248, 0.55)' : 'rgba(148, 163, 184, 0.22)';
    const width = isLit ? 3.5 : 2.5;
    segments.push(
      '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + width + '" stroke-linecap="round" stroke-dasharray="7 8" />'
    );
  }

  svg.innerHTML = segments.join('');
}

export function disposeQuestMap() {
  if (mapResizeObserver) {
    mapResizeObserver.disconnect();
    mapResizeObserver = null;
  }
  if (map3dInstance) {
    try {
      map3dInstance.dispose();
    } catch (_) {}
    map3dInstance = null;
  }
}

function buildViewToggleHtml() {
  const is3d = mapViewMode === '3d';
  return `
    <div class="inline-flex items-center p-0.5 rounded-full bg-night/80 border border-white/15 shrink-0" role="group" aria-label="Map View Mode">
      <button type="button" data-map-mode="3d" aria-pressed="${is3d ? 'true' : 'false'}" class="inline-flex items-center gap-1 px-2.5 py-1 min-h-[32px] rounded-full font-mono text-[10px] font-bold transition ${
        is3d ? 'bg-skyPop text-night shadow' : 'text-slate-300 hover:text-white'
      }">
        <i data-lucide="orbit" class="w-3 h-3"></i>
        <span>3D</span>
      </button>
      <button type="button" data-map-mode="list" aria-pressed="${!is3d ? 'true' : 'false'}" class="inline-flex items-center gap-1 px-2.5 py-1 min-h-[32px] rounded-full font-mono text-[10px] font-bold transition ${
        !is3d ? 'bg-skyPop text-night shadow' : 'text-slate-300 hover:text-white'
      }">
        <i data-lucide="layers" class="w-3 h-3"></i>
        <span>List</span>
      </button>
    </div>
  `;
}

function renderSelectedMoonCardHtml(lv, mod, modState, nextId) {
  if (!lv) return '';
  const unlocked = isLevelUnlocked(lv.id, mod.id);
  const stars = Number(modState.stars[lv.id]) || 0;
  const isCurrent = lv.id === nextId && unlocked;
  const warps = Number(state.inventory.timeWarps) || 0;

  let ctaHtml = '';
  if (!unlocked) {
    ctaHtml = warps > 0
      ? `
        <button id="dockLaunchBtn" type="button" class="btn-game btn-gold px-4 py-2.5 min-h-[42px] rounded-xl font-display font-bold text-xs flex items-center gap-1.5 shrink-0 shadow-lg">
          <i data-lucide="fast-forward" class="w-3.5 h-3.5"></i>
          <span>Warp</span>
        </button>
      `
      : `
        <button id="dockLaunchBtn" type="button" class="px-3.5 py-2.5 min-h-[42px] rounded-xl bg-slate-800/90 border border-white/10 text-slate-400 font-display font-bold text-xs flex items-center gap-1.5 shrink-0">
          <i data-lucide="lock" class="w-3.5 h-3.5"></i>
          <span>Locked</span>
        </button>
      `;
  } else {
    ctaHtml = `
      <button id="dockLaunchBtn" type="button" class="btn-game ${stars === 3 ? 'btn-gold' : 'btn-cyan'} px-4 py-2.5 min-h-[42px] rounded-xl font-display font-bold text-xs flex items-center gap-1.5 shrink-0 shadow-lg">
        <span>${stars === 0 ? 'Launch' : (stars < 3 ? 'Replay' : 'Play')}</span>
        <i data-lucide="${stars === 0 ? 'rocket' : 'star'}" class="w-3.5 h-3.5 ${stars > 0 ? 'fill-current' : ''}"></i>
      </button>
    `;
  }

  return `
    <div class="flex items-center justify-between gap-3">
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="font-mono text-[10px] font-bold tracking-wide" style="color:${unlocked ? (lv.accent || mod.accent) : '#94A3B8'};">
            ${escapeHtml(mod.moonLabel.toUpperCase())} ${lv.id}
          </span>
          ${isCurrent ? '<span class="px-1.5 py-0.5 rounded bg-skyPop/20 border border-skyPop/40 text-skyPop font-mono text-[9px] font-bold">NEXT</span>' : ''}
          <span class="inline-flex items-center gap-0.5">
            ${[1, 2, 3].map(function (s) {
              return '<i data-lucide="star" class="w-3 h-3 ' + (stars >= s ? 'text-goldStar fill-goldStar' : 'text-slate-600') + '"></i>';
            }).join('')}
          </span>
        </div>
        <p class="font-display font-bold text-sm text-white truncate mt-0.5">${escapeHtml(lv.title)}</p>
        <p class="text-[11px] text-slate-300 truncate">${escapeHtml(lv.subtitle)}</p>
      </div>
      ${ctaHtml}
    </div>
  `;
}

function handleLevelActivate(lv, mod, sourceEl) {
  if (!lv || !mod) return;
  if (!isLevelUnlocked(lv.id, mod.id)) {
    if ((Number(state.inventory.timeWarps) || 0) > 0) {
      SFX.tap();
      openLockedWarpSheet(lv, mod);
      return;
    }
    SFX.locked();
    if (sourceEl) {
      sourceEl.classList.remove('animate-shake');
      void sourceEl.offsetWidth;
      sourceEl.classList.add('animate-shake');
    }
    showToast(
      'Earn 1 Star in ' + mod.moonLabel + ' ' + (lv.id - 1) + ' to unlock — or use a Time Warp Pass from the Outpost!',
      'warn'
    );
    return;
  }
  SFX.tap();
  openLevelSheet(lv, mod);
}

function wireCommonControls(container) {
  const easyBtn = container.querySelector('#mapEasyModeBtn');
  if (easyBtn) {
    easyBtn.addEventListener('click', function () {
      SFX.tap();
      setEasyMode(!state.easyMode);
      showToast(
        state.easyMode
          ? 'Easy / Play Mode ON — jump right into 3D play!'
          : 'Standard Mode restored',
        state.easyMode ? 'success' : 'info'
      );
      if (typeof currentActions.onRefresh === 'function') {
        currentActions.onRefresh();
      } else {
        renderQuestMap(container, currentActions);
      }
    });
  }

  const switchBtn = container.querySelector('#mapSwitchSystemBtn');
  if (switchBtn) {
    switchBtn.addEventListener('click', function () {
      SFX.tap();
      if (typeof currentActions.onOpenCosmosSwitcher === 'function') {
        currentActions.onOpenCosmosSwitcher();
      }
    });
  }

  const baseBtn = container.querySelector('#mapBaselineBtn');
  if (baseBtn) {
    baseBtn.addEventListener('click', function () {
      SFX.tap();
      if (typeof currentActions.onStartBaseline === 'function') {
        currentActions.onStartBaseline();
      }
    });
  }

  const sparkBtn = container.querySelector('#dailySparkLaunchBtn');
  if (sparkBtn) {
    sparkBtn.addEventListener('click', function () {
      SFX.tap();
      if (typeof currentActions.onStartDailySpark === 'function') {
        currentActions.onStartDailySpark();
      }
    });
  }

  container.querySelectorAll('[data-map-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const nextMode = btn.getAttribute('data-map-mode');
      if (nextMode !== '3d' && nextMode !== 'list') return;
      if (nextMode === mapViewMode) return;
      SFX.tap();
      mapViewMode = nextMode;
      renderQuestMap(container, currentActions);
    });
  });
}

function renderQuestMap3D(container, mod, modState, grade, nextId, sparkReady, baseline) {
  const levels = Array.isArray(mod.levels) ? mod.levels : [];
  if (!focusedLevelId || !levels.some(function (l) { return l.id === focusedLevelId; })) {
    focusedLevelId = nextId || (levels[0] ? levels[0].id : 1);
  }
  const focusedLv = levels.find(function (l) { return l.id === focusedLevelId; }) || levels[0];

  const unlockedIds = new Set();
  const starsMap = {};
  levels.forEach(function (lv) {
    if (isLevelUnlocked(lv.id, mod.id)) {
      unlockedIds.add(lv.id);
    }
    starsMap[lv.id] = Number(modState.stars[lv.id]) || 0;
  });

  const moonPillsHtml = levels.map(function (lv) {
    const unlocked = unlockedIds.has(lv.id);
    const stars = starsMap[lv.id] || 0;
    const isSel = lv.id === focusedLevelId;
    const isCur = lv.id === nextId && unlocked;

    let indicator = '';
    if (!unlocked) {
      indicator = '<i data-lucide="lock" class="w-2.5 h-2.5 opacity-60"></i>';
    } else if (stars >= 3) {
      indicator = '<i data-lucide="star" class="w-2.5 h-2.5 text-goldStar fill-goldStar"></i>';
    } else if (stars > 0) {
      indicator = '<span class="text-[9px] font-mono text-goldStar">' + stars + '&#9733;</span>';
    } else if (isCur) {
      indicator = '<span class="w-1.5 h-1.5 rounded-full bg-skyPop animate-pulse"></span>';
    }

    return `
      <button
        type="button"
        data-dock-moon="${lv.id}"
        aria-label="Moon ${lv.id}: ${escapeHtml(lv.title)}"
        aria-pressed="${isSel ? 'true' : 'false'}"
        class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[38px] rounded-xl font-mono text-[11px] font-bold border transition ${
          isSel
            ? 'bg-skyPop/25 border-skyPop text-white shadow-[0_0_12px_rgba(56,189,248,0.35)]'
            : unlocked
              ? 'bg-night/80 border-white/15 text-slate-200 hover:border-skyPop/50 hover:text-white'
              : 'bg-night/55 border-white/10 text-slate-500'
        }"
      >
        <span>${lv.id}</span>
        ${indicator}
      </button>
    `;
  }).join('');

  const topActionBtnHtml = !baseline
    ? `
      <button id="mapBaselineBtn" type="button" class="inline-flex items-center gap-1 px-2.5 py-1 min-h-[34px] rounded-full bg-violetPop/25 hover:bg-violetPop/35 border border-violetPop/50 text-violet-100 font-display font-bold text-[11px] transition shrink-0">
        <i data-lucide="telescope" class="w-3.5 h-3.5 text-violetPop"></i>
        <span>Calibrate</span>
      </button>
    `
    : `
      <button id="dailySparkLaunchBtn" type="button" class="inline-flex items-center gap-1 px-2.5 py-1 min-h-[34px] rounded-full font-display font-bold text-[11px] border transition shrink-0 ${
        sparkReady
          ? 'bg-amber-400/20 border-amber-400/50 text-amber-200 hover:bg-amber-400/30'
          : 'bg-mintPop/15 border-mintPop/40 text-mintPop hover:bg-mintPop/25'
      }">
        <i data-lucide="${sparkReady ? 'flame' : 'check-circle-2'}" class="w-3.5 h-3.5"></i>
        <span>${sparkReady ? 'Spark' : 'Spark Done'}</span>
      </button>
    `;

  container.innerHTML = `
    <div class="relative w-full h-full min-h-[460px] flex flex-col overflow-hidden bg-night select-none">
      <!-- Full-bleed 3D Star System Stage -->
      <div class="stage-3d-frame absolute top-0 right-0 bottom-0 left-0 overflow-hidden">
        <canvas id="questMap3dCanvas" class="w-full h-full block"></canvas>
        <div id="questMap3dOverlay" class="pointer-events-none absolute top-0 right-0 bottom-0 left-0 overflow-hidden"></div>
      </div>

      <!-- Floating Glassmorphic Top HUD Strip -->
      <div class="relative z-20 p-3 pointer-events-none">
        <div class="unity-glass-hud pointer-events-auto rounded-2xl bg-night/75 backdrop-blur-md border border-white/15 shadow-2xl px-3 py-2 flex flex-col gap-2">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style="background:${mod.accent}25; color:${mod.accent};">
                <i data-lucide="${escapeHtml(mod.icon)}" class="w-4 h-4"></i>
              </div>
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <p class="font-display font-bold text-sm text-white truncate">${escapeHtml(mod.name)}</p>
                  <span class="hidden sm:inline font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-white/10 text-slate-200 shrink-0">${escapeHtml(mod.codename)}</span>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button id="mapArcadeBtn" type="button" aria-label="Play Star-Core Blitz 3D Runner" title="20s 3D Space Runner" class="arcade-pill-btn px-2.5 py-1 min-h-[34px] rounded-xl text-[11px] font-display font-bold text-amber-100 flex items-center gap-1 transition">
                <i data-lucide="zap" class="w-3.5 h-3.5 text-goldStar"></i>
                <span>Blitz</span>
              </button>
              <button id="mapSwitchSystemBtn" type="button" class="px-2.5 py-1 min-h-[34px] rounded-xl bg-white/10 border border-white/15 hover:border-skyPop/50 text-[11px] font-semibold text-skyPop flex items-center gap-1 transition">
                <i data-lucide="orbit" class="w-3.5 h-3.5"></i>
                <span>Galaxy</span>
              </button>
              <button id="mapResetCamBtn" type="button" aria-label="Reset 3D Camera" title="Reset Camera" class="w-8 h-8 min-h-[34px] min-w-[34px] rounded-xl bg-white/10 border border-white/15 hover:border-skyPop/50 text-slate-200 hover:text-white flex items-center justify-center transition">
                <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between gap-2 flex-wrap pt-1 border-t border-white/10">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[10px] font-bold" style="background:${grade.accent}25; color:${grade.accent};">
                <i data-lucide="${escapeHtml(grade.icon)}" class="w-3 h-3"></i>
                <span>${escapeHtml(grade.label)}</span>
              </span>
              <button id="mapEasyModeBtn" type="button" aria-pressed="${state.easyMode ? 'true' : 'false'}" class="inline-flex items-center gap-1 px-2.5 py-1 min-h-[34px] rounded-full font-mono text-[10px] font-bold border transition ${
                state.easyMode
                  ? 'easy-pill-on bg-mintPop/25 border-mintPop/60 text-mintPop'
                  : 'bg-night/75 border-white/15 text-slate-200 hover:border-mintPop/50 hover:text-white'
              }">
                <i data-lucide="sparkles" class="w-3 h-3"></i>
                <span>${state.easyMode ? 'Play Mode ON' : 'Easy Mode'}</span>
              </button>
              ${topActionBtnHtml}
            </div>
            ${buildViewToggleHtml()}
          </div>
        </div>
      </div>

      <!-- Spacer letting the 3D scene breathe & receive drag/tap input -->
      <div class="flex-1 pointer-events-none"></div>

      <!-- Floating Bottom Moon Dock -->
      <div class="relative z-20 p-3 pt-0 pointer-events-none">
        <div class="unity-dock pointer-events-auto rounded-2xl bg-night/80 backdrop-blur-md border border-white/15 shadow-2xl p-3 space-y-2.5">
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5" id="questDockPills">
            ${moonPillsHtml}
          </div>
          <div id="questDockCard" class="pt-2 border-t border-white/10">
            ${renderSelectedMoonCardHtml(focusedLv, mod, modState, nextId)}
          </div>
        </div>
      </div>
    </div>
  `;

  refreshIcons(container);
  wireCommonControls(container);

  function syncDockUI(levelId) {
    focusedLevelId = Number(levelId);
    const lv = levels.find(function (l) { return l.id === focusedLevelId; }) || levels[0];
    if (!lv) return;

    const pills = container.querySelectorAll('[data-dock-moon]');
    pills.forEach(function (btn) {
      const id = Number(btn.getAttribute('data-dock-moon'));
      const unlocked = unlockedIds.has(id);
      const isSel = id === focusedLevelId;
      btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
      btn.className = 'shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[38px] rounded-xl font-mono text-[11px] font-bold border transition ' + (
        isSel
          ? 'bg-skyPop/25 border-skyPop text-white shadow-[0_0_12px_rgba(56,189,248,0.35)]'
          : unlocked
            ? 'bg-night/80 border-white/15 text-slate-200 hover:border-skyPop/50 hover:text-white'
            : 'bg-night/55 border-white/10 text-slate-500'
      );
    });

    const dockCard = container.querySelector('#questDockCard');
    if (dockCard) {
      dockCard.innerHTML = renderSelectedMoonCardHtml(lv, mod, modState, nextId);
      refreshIcons(dockCard);
      const launchBtn = dockCard.querySelector('#dockLaunchBtn');
      if (launchBtn) {
        launchBtn.addEventListener('click', function () {
          handleLevelActivate(lv, mod, launchBtn);
        });
      }
    }
  }

  const initialLaunchBtn = container.querySelector('#dockLaunchBtn');
  if (initialLaunchBtn && focusedLv) {
    initialLaunchBtn.addEventListener('click', function () {
      handleLevelActivate(focusedLv, mod, initialLaunchBtn);
    });
  }

  const resetCamBtn = container.querySelector('#mapResetCamBtn');
  if (resetCamBtn) {
    resetCamBtn.addEventListener('click', function () {
      SFX.tap();
      if (map3dInstance && typeof map3dInstance.resetCamera === 'function') {
        map3dInstance.resetCamera();
      }
    });
  }

  container.querySelectorAll('[data-dock-moon]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const id = Number(btn.getAttribute('data-dock-moon'));
      SFX.tap();
      syncDockUI(id);
      if (map3dInstance && typeof map3dInstance.focusLevel === 'function') {
        map3dInstance.focusLevel(id);
      }
    });
  });

  const arcadeBtn = container.querySelector('#mapArcadeBtn');
  if (arcadeBtn) {
    arcadeBtn.addEventListener('click', function () {
      SFX.tap();
      if (typeof currentActions.onStartArcade === 'function') {
        currentActions.onStartArcade();
      }
    });
  }

  const canvas = container.querySelector('#questMap3dCanvas');
  const overlayEl = container.querySelector('#questMap3dOverlay');
  if (canvas) {
    try {
      map3dInstance = mountQuestMap3D(canvas, {
        mod: mod,
        levels: levels,
        unlockedIds: unlockedIds,
        starsMap: starsMap,
        currentLevelId: nextId,
        overlayEl: overlayEl,
        onFocusChange: function (levelId) {
          syncDockUI(levelId);
        },
        onSelectLevel: function (levelId) {
          const prev = focusedLevelId;
          syncDockUI(levelId);
          const lv = levels.find(function (l) { return l.id === levelId; });
          if (lv) {
            if (prev === levelId) {
              handleLevelActivate(lv, mod, container.querySelector('#dockLaunchBtn'));
            } else {
              SFX.tap();
            }
          }
        }
      });
      if (focusedLevelId && map3dInstance && typeof map3dInstance.focusLevel === 'function') {
        map3dInstance.focusLevel(focusedLevelId);
      }
    } catch (err) {
      // Graceful fallback to classic list if WebGL/3D init fails
      mapViewMode = 'list';
      renderQuestMapList(container, mod, modState, grade, nextId, totalStars(mod.id) > 0 || state.sandboxAll, sparkReady, Array.isArray(modState.missedQuestions) ? modState.missedQuestions.length : 0, baseline, (baseline && baseline.worldStatus) ? baseline.worldStatus : {});
    }
  }
}

function renderQuestMapList(container, mod, modState, grade, nextId, hasAnyStar, sparkReady, missedCount, baseline, worldStatus) {
  const systemBannerHtml = `
    <div class="p-4 rounded-2xl bg-surface border border-white/10 space-y-3 animate-fade-in">
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0" style="background:${mod.accent}22; color:${mod.accent};">
            <i data-lucide="${escapeHtml(mod.icon)}" class="w-5 h-5"></i>
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <p class="font-display font-bold text-base text-white truncate">${escapeHtml(mod.name)}</p>
              <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-night text-slate-300">${escapeHtml(mod.codename)}</span>
            </div>
            <p class="text-xs text-slate-300 truncate">${escapeHtml(mod.tagline)}</p>
          </div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${buildViewToggleHtml()}
          <button id="mapSwitchSystemBtn" type="button" class="px-2.5 py-1.5 min-h-[34px] rounded-xl bg-night border border-white/10 hover:border-skyPop/40 text-xs font-semibold text-skyPop flex items-center gap-1 shrink-0 transition">
            <i data-lucide="orbit" class="w-3.5 h-3.5"></i>
            <span>Galaxy</span>
          </button>
        </div>
      </div>

      <div class="flex items-center justify-between gap-2 pt-2 border-t border-white/10 text-[11px] flex-wrap">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono font-bold" style="background:${grade.accent}22; color:${grade.accent};">
            <i data-lucide="${escapeHtml(grade.icon)}" class="w-3 h-3"></i>
            <span>${escapeHtml(grade.label)}</span>
          </span>
          <button id="mapEasyModeBtn" type="button" aria-pressed="${state.easyMode ? 'true' : 'false'}" class="inline-flex items-center gap-1 px-3 py-1.5 min-h-[34px] rounded-full font-mono font-bold border transition ${
            state.easyMode
              ? 'easy-pill-on bg-mintPop/20 border-mintPop/50 text-mintPop'
              : 'bg-night border-white/15 text-slate-300 hover:border-mintPop/40 hover:text-white'
          }">
            <i data-lucide="sparkles" class="w-3 h-3"></i>
            <span>${state.easyMode ? 'Play Mode ON' : 'Easy Mode'}</span>
          </button>
          <span class="inline-flex items-center gap-1 text-amber-300 font-mono font-bold tabular-nums">
            <i data-lucide="flame" class="w-3 h-3 fill-amber-400"></i>
            <span>${Number(modState.streak) || 1}d streak</span>
          </span>
        </div>

        ${!baseline ? `
          <button id="mapBaselineBtn" type="button" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-violetPop/20 hover:bg-violetPop/30 border border-violetPop/40 text-violet-200 font-display font-bold text-[11px] transition">
            <i data-lucide="telescope" class="w-3.5 h-3.5 text-violetPop"></i>
            <span>Calibrate Star Chart</span>
          </button>
        ` : `
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-mintPop/15 text-mintPop font-mono font-bold">
            <i data-lucide="check-circle-2" class="w-3 h-3"></i>
            <span>Charted (${baseline.score}/${baseline.total})</span>
          </span>
        `}
      </div>
    </div>
  `;

  let actionBannerHtml = '';
  if (!hasAnyStar) {
    actionBannerHtml = `
      <div class="p-4 rounded-2xl bg-surface border border-skyPop/35 flex items-center gap-3.5 animate-slide-up">
        <div class="w-11 h-11 rounded-2xl bg-skyPop/20 flex items-center justify-center text-skyPop shrink-0">
          <i data-lucide="compass" class="w-5 h-5"></i>
        </div>
        <div class="text-xs leading-relaxed text-slate-200">
          <strong class="text-white block font-display text-sm mb-0.5">Tap ${escapeHtml(mod.moonLabel)} ${nextId} to begin!</strong>
          Earn <strong class="text-white">1 Star</strong> to unlock the next ${escapeHtml(mod.moonLabel.toLowerCase())}, or aim for <strong class="text-goldStar">3 Stars</strong> for bonus Stardust!
        </div>
      </div>
    `;
  } else {
    actionBannerHtml = `
      <div class="p-4 rounded-2xl bg-surface border ${sparkReady ? 'border-amber-400/40' : 'border-mintPop/35'} flex items-center justify-between gap-3 animate-slide-up">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-11 h-11 rounded-2xl ${sparkReady ? 'bg-amber-400/20 text-amber-300' : 'bg-mintPop/20 text-mintPop'} flex items-center justify-center shrink-0">
            <i data-lucide="${sparkReady ? 'flame' : 'check-circle-2'}" class="w-5 h-5"></i>
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <p class="font-display font-bold text-sm text-white">Daily Spark</p>
              <span class="px-2 py-0.5 rounded-full font-mono text-[10px] font-bold tabular-nums ${sparkReady ? 'bg-amber-400/20 text-amber-300' : 'bg-mintPop/20 text-mintPop'}">
                ${sparkReady ? '+50 &#10022;' : 'DONE TODAY'}
              </span>
            </div>
            <p class="text-xs text-slate-300 mt-0.5 leading-snug">
              ${sparkReady
                ? (missedCount > 0
                  ? '60-sec adaptive boost targeting ' + missedCount + ' focus spot' + (missedCount === 1 ? '' : 's') + '.'
                  : '60-sec 3-question boost for ' + escapeHtml(mod.name) + ' intuition & Stardust.')
                : 'Streak locked in for today. Replay anytime for extra XP.'}
            </p>
          </div>
        </div>
        <button id="dailySparkLaunchBtn" type="button" class="btn-game ${sparkReady ? 'btn-gold' : 'btn-slate'} px-3.5 py-2.5 rounded-xl font-display font-bold text-xs shrink-0">
          ${sparkReady ? 'Start 60s' : 'Replay'}
        </button>
      </div>
    `;
  }

  let lastWorld = 0;
  let nodesHtml = '';

  mod.levels.forEach(function (lv, idx) {
    if (lv.world !== lastWorld) {
      lastWorld = lv.world;
      const worldMeta = mod.worlds.find(function (w) { return w.id === lv.world; }) || {
        id: lv.world,
        name: lv.worldName,
        sub: lv.worldSub,
        accent: lv.accent
      };
      const wp = getWorldProgress(lv.world, mod.id);
      const bStatus = worldStatus[lv.world];
      const statusBadge =
        bStatus === 'focus'
          ? '<span class="px-2 py-0.5 rounded-full bg-goldStar/20 border border-goldStar/40 text-goldStar font-mono text-[10px] font-bold shrink-0">FOCUS ORBIT</span>'
          : bStatus === 'known'
            ? '<span class="px-2 py-0.5 rounded-full bg-mintPop/15 border border-mintPop/35 text-mintPop font-mono text-[10px] font-bold shrink-0">KNOWN</span>'
            : bStatus === 'horizon'
              ? '<span class="px-2 py-0.5 rounded-full bg-violetPop/15 border border-violetPop/35 text-violet-200 font-mono text-[10px] font-bold shrink-0">HORIZON</span>'
              : '';

      nodesHtml += `
        <div class="relative z-10 w-full pt-3 pb-1">
          <div class="px-4 py-3 rounded-2xl bg-surface border ${bStatus === 'focus' ? 'border-goldStar/40' : 'border-white/10'} flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <p class="font-display font-bold text-sm text-white truncate">${escapeHtml(worldMeta.name)}</p>
                ${statusBadge}
              </div>
              <p class="text-xs text-slate-300 truncate mt-0.5">${escapeHtml(worldMeta.sub)}</p>
            </div>
            <span class="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold tabular-nums shrink-0 flex items-center gap-1" style="background:${worldMeta.accent}22; color:${worldMeta.accent};">
              <span>${wp.earned} / ${wp.max}</span>
              <i data-lucide="star" class="w-3 h-3 fill-current"></i>
            </span>
          </div>
        </div>
      `;
    }

    const unlocked = isLevelUnlocked(lv.id, mod.id);
    const stars = Number(modState.stars[lv.id]) || 0;
    const isCurrent = lv.id === nextId && unlocked;
    const justUnlocked = modState.justUnlockedLevel === lv.id;
    const offsetX = CURVE_OFFSETS[idx % CURVE_OFFSETS.length];
    const showUnlockHint = lv.unlockReward && !isFeatureUnlocked(lv.unlockReward.key);

    let btnTone = 'bg-surface border-slate-700/80 text-slate-500 shadow-[0_6px_0_0_#0A0F1F]';
    if (unlocked) {
      if (isCurrent) {
        btnTone = 'bg-gradient-to-b from-skyPop to-blue-500 border-sky-200 text-night shadow-[0_7px_0_0_#0369A1] node-pulse';
      } else if (stars === 3) {
        btnTone = 'bg-gradient-to-b from-amber-300 to-amber-500 border-amber-100 text-amber-950 shadow-[0_7px_0_0_#B45309]';
      } else if (stars > 0) {
        btnTone = 'bg-gradient-to-b from-emerald-400 to-emerald-600 border-emerald-200 text-emerald-950 shadow-[0_7px_0_0_#047857]';
      } else {
        btnTone = 'bg-gradient-to-b from-violet-400 to-violet-600 border-violet-200 text-white shadow-[0_7px_0_0_#5B21B6]';
      }
    }

    nodesHtml += `
      <div class="relative z-10 flex flex-col items-center" data-map-node-wrap style="transform: translateX(${offsetX}px);">
        ${isCurrent ? `
          <div class="mb-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-skyPop/20 border border-skyPop/50 text-skyPop text-[10px] font-mono font-bold quest-marker-bob" aria-hidden="true">
            <i data-lucide="rocket" class="w-3 h-3"></i>
            <span>HERE</span>
          </div>
        ` : ''}
        <div class="flex items-center gap-1 mb-1.5 ${unlocked ? '' : 'opacity-30'}">
          ${[1, 2, 3].map(function (s) {
            return '<i data-lucide="star" class="w-4 h-4 ' + (s === 2 ? '-translate-y-1 ' : '') + (stars >= s ? 'text-goldStar fill-goldStar' : 'text-slate-600') + '"></i>';
          }).join('')}
        </div>

        <button
          id="map-node-${lv.id}"
          type="button"
          data-level-id="${lv.id}"
          aria-label="${escapeHtml(mod.moonLabel)} ${lv.id}: ${escapeHtml(lv.title)}"
          class="btn-game relative w-20 h-20 rounded-full flex items-center justify-center border-4 transition ${btnTone} ${justUnlocked ? 'animate-spring' : ''}"
        >
          <i data-lucide="${unlocked ? lv.icon : 'lock'}" class="${unlocked ? 'w-8 h-8' : 'w-7 h-7'}"></i>
          <span class="absolute -bottom-2 px-2 py-0.5 rounded-full bg-night border border-white/15 font-mono text-[10px] font-bold text-white tabular-nums">LV ${lv.id}</span>
        </button>

        <div class="mt-3 text-center max-w-[168px]">
          <p class="font-display font-bold text-sm leading-tight ${unlocked ? 'text-white' : 'text-slate-400'}">${escapeHtml(lv.title)}</p>
          ${isCurrent ? `
            <span class="inline-flex items-center gap-1 mt-1 px-2.5 py-0.5 rounded-full bg-skyPop/20 text-skyPop font-mono text-[10px] font-bold">
              PLAY NOW
            </span>
          ` : ''}
          ${showUnlockHint ? `
            <p class="inline-flex items-center justify-center gap-1 text-[11px] text-violetPop mt-1 font-medium">
              <i data-lucide="gift" class="w-3 h-3 shrink-0"></i>
              <span>Unlocks ${escapeHtml(lv.unlockReward.title.replace(' Unlocked!', ''))}</span>
            </p>
          ` : ''}
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <div class="px-5 pt-4 pb-12 space-y-4">
      ${systemBannerHtml}
      ${actionBannerHtml}
      <div id="questMapTrack" class="relative flex flex-col items-center gap-7 pb-4">
        <svg id="questTrailSvg" class="absolute top-0 right-0 bottom-0 left-0 w-full h-full pointer-events-none z-0" aria-hidden="true"></svg>
        ${nodesHtml}
      </div>
    </div>
  `;

  const justUnlockedId = modState.justUnlockedLevel;
  modState.justUnlockedLevel = null;
  refreshIcons(container);
  staggerIn(container, '[data-map-node-wrap]', { step: 38, max: 10, distance: 12 });
  if (justUnlockedId) {
    const newNode = container.querySelector('#map-node-' + justUnlockedId);
    if (newNode) {
      burstAt(newNode, { count: 18, distance: 72, colors: ['#38BDF8', '#34D399', '#FDE68A'] });
    }
  }

  wireCommonControls(container);

  container.querySelectorAll('[data-level-id]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const levelId = Number(btn.getAttribute('data-level-id'));
      const lv = mod.levels.find(function (x) { return x.id === levelId; });
      handleLevelActivate(lv, mod, btn);
    });
  });

  const trackEl = container.querySelector('#questMapTrack');
  if (trackEl) {
    requestAnimationFrame(function () { drawWindingTrail(trackEl, mod); });
    if (typeof ResizeObserver === 'function') {
      mapResizeObserver = new ResizeObserver(function () { drawWindingTrail(trackEl, mod); });
      mapResizeObserver.observe(trackEl);
    }
  }
}

export function renderQuestMap(container, actions) {
  if (!container) return;
  const mod = getActiveModule();
  if (!mod) return;

  currentActions = actions || {};
  wireOverlayBackdrop();
  disposeQuestMap();

  const modState = getModuleState(mod.id);
  const grade = getGradeBand(state.gradeLevel);
  const nextId = currentPlayableLevelId(mod.id);
  const hasAnyStar = totalStars(mod.id) > 0 || state.sandboxAll;
  const sparkReady = isDailySparkReady(mod.id);
  const missedCount = Array.isArray(modState.missedQuestions) ? modState.missedQuestions.length : 0;
  const baseline = modState.baselineResult;
  const worldStatus = baseline && baseline.worldStatus ? baseline.worldStatus : {};

  if (mapViewMode === '3d') {
    renderQuestMap3D(container, mod, modState, grade, nextId, sparkReady, baseline);
  } else {
    renderQuestMapList(container, mod, modState, grade, nextId, hasAnyStar, sparkReady, missedCount, baseline, worldStatus);
  }
}
