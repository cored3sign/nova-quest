import { getActiveModule } from '../modules/registry.js';
import { getGradeBand } from '../engine/gradeBands.js';
import { formatMathHtml } from '../engine/mathFormat.js';
import { getLessonGuideData } from '../engine/planetaryLore.js';
import {
  getPersonaForWorld,
  getDialogueBeatsForGrade,
  renderPersonaPortraitSvg,
  renderWorldStageBackdrop,
  renderCollectiblePersonaCard,
  openPersonaRevealModal,
  NANO_ART_IDS,
  RARITY_STYLES
} from '../engine/personaCards.js';
import {
  linkifyEarthRelicInText,
  renderEarthRelicChip,
  openEarthRelicModal
} from '../engine/earthRelics.js';
import * as gradeExtensions from '../data/gradeExtensions.js';
import {
  state,
  setEasyMode,
  isFeatureUnlocked,
  recordQuizMistake,
  recordLevelCompletion,
  recordTimeMachineRead,
  consumeHintBeacon,
  awardBonusStardust,
  isPersonaUnlocked,
  unlockPersonaCard,
  hasSeenWorldIntro,
  markWorldIntroSeen,
  isDeepDiveClaimed,
  claimDeepDiveBonus,
  isCoreChestClaimed,
  claimCoreChest,
  recordRecentRun
} from '../engine/state.js';

function getScholarExtensionSafe(moduleId, levelId) {
  if (typeof gradeExtensions.getScholarExtension === 'function') {
    return gradeExtensions.getScholarExtension(moduleId, levelId);
  }
  return null;
}

function getExplorerScaffoldSafe(moduleId, levelId) {
  const fn = gradeExtensions.getExplorerScaffold || gradeExtensions.getExplorerScaffoldTip;
  return typeof fn === 'function' ? fn(moduleId, levelId) || '' : '';
}
import { isWebGLAvailable } from '../engine/renderer3d.js';
import { PlatformBridge } from '../engine/platformBridge.js';
import { SFX } from '../engine/sfx.js';
import {
  spawnFloatingReward,
  celebrateLabComplete,
  launchCelebrationFireworks,
  triggerScreenShake,
  showComboBanner,
  flyOrbToHeader,
  tweenNumber,
  burstAt,
  staggerIn,
  typewriter,
  prefersReducedMotion
} from '../engine/gameFeel.js';
import { renderWorldVistaBanner } from '../engine/worldVistas.js';
import { openNovaHintDrawer, closeNovaHintDrawer } from './novaChat.js';
import { mountConceptExplainer } from './explainer3d.js';
import { refreshIcons } from './icons.js';
import { showToast } from './toast.js';

let run = null;
let activeSim = null;
let activeExplainer = null;
let unsubRenderBadge = null;
let activeContextLostCleanup = null;
let playerHooks = {};
let unlockOpen = false;
let novaBtnWired = false;
let unlockBackdropWired = false;

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function disposeActiveSim() {
  if (typeof unsubRenderBadge === 'function') {
    unsubRenderBadge();
    unsubRenderBadge = null;
  }
  if (typeof activeContextLostCleanup === 'function') {
    activeContextLostCleanup();
    activeContextLostCleanup = null;
  }
  if (activeExplainer) {
    try {
      if (typeof activeExplainer.dispose === 'function') activeExplainer.dispose();
    } catch (_) {}
    activeExplainer = null;
  }
  if (activeSim) {
    try {
      if (typeof activeSim.dispose === 'function') activeSim.dispose();
    } catch (_) {}
    activeSim = null;
  }
}

function getRunQuizList(activeRun) {
  if (!activeRun || !activeRun.lv) return [];
  const base = Array.isArray(activeRun.lv.quiz) ? activeRun.lv.quiz : [];
  if (state.gradeLevel === 'scholar' && activeRun.mod) {
    const ext = getScholarExtensionSafe(activeRun.mod.id, activeRun.lv.id);
    if (ext && typeof ext === 'object' && ext.q && Array.isArray(ext.opts) && ext.opts.length > 0) {
      return [...base, { ...ext, scholar: true }];
    }
  }
  return base;
}

function getCurrentNovaContext() {
  if (!run) return {};
  const ctx = {
    moduleId: run.mod.id,
    levelId: run.lv.id,
    stage: run.stage,
    labState: run.liveStatus
  };
  const qList = getRunQuizList(run);
  if (run.stage === 3 && qList[run.quizIdx]) {
    ctx.quizQuestion = qList[run.quizIdx].q;
  }
  return ctx;
}

function wireNovaHeaderButton() {
  if (novaBtnWired) return;
  const btn = document.getElementById('lvlNovaHintBtn');
  if (!btn) return;
  novaBtnWired = true;
  btn.addEventListener('click', () => {
    SFX.tap();
    openNovaHintDrawer(getCurrentNovaContext());
  });
}

function syncNovaHeaderButton() {
  const btn = document.getElementById('lvlNovaHintBtn');
  if (!btn) return;
  const shouldShow = Boolean(
    run && isFeatureUnlocked('nova') && (run.stage === 2 || run.stage === 3)
  );
  if (shouldShow) {
    btn.classList.remove('hidden');
    btn.classList.add('flex');
  } else {
    btn.classList.add('hidden');
    btn.classList.remove('flex');
  }
}

function markLabMissionComplete(badgeText) {
  if (!run || run.labComplete) return;
  run.labComplete = true;
  SFX.star(0);
  showToast(badgeText || 'Star 1 Earned! 3D Mission Complete!', 'success');
  const stageBox = document.getElementById('stage3DCanvas') && document.getElementById('stage3DCanvas').parentElement;
  celebrateLabComplete(stageBox, document.getElementById('stage3DCanvas'));
  spawnFloatingReward('★ 3D MISSION COMPLETE!', {
    anchorEl: document.getElementById('labMissionCard'),
    color: '#34D399'
  });

  const card = document.getElementById('labMissionCard');
  const iconWrap = document.getElementById('labMissionIcon');
  const btn = document.getElementById('labContinueBtn');

  if (card) {
    card.className =
      'px-3.5 py-2.5 rounded-2xl border flex items-center gap-2.5 text-xs transition bg-mintPop/15 border-mintPop/50 text-emerald-100 animate-spring';
  }
  if (iconWrap) {
    iconWrap.className =
      'w-7 h-7 rounded-full flex items-center justify-center shrink-0 bg-mintPop text-night';
    iconWrap.innerHTML = '<i data-lucide="star" class="w-4 h-4 fill-current"></i>';
    refreshIcons(iconWrap);
  }
  if (btn) {
    btn.className =
      'btn-game btn-mint flex-1 py-3.5 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2';
    btn.innerHTML = `
      <i data-lucide="star" class="w-4 h-4 fill-current"></i>
      <span>Mission Complete — Continue</span>
      <i data-lucide="arrow-right" class="w-4 h-4"></i>
    `;
    refreshIcons(btn);
  }
}

function renderStageIntro(container) {
  const lv = run.lv;
  const mod = run.mod;
  const persona = getPersonaForWorld(mod.id, lv.world);
  const beats = getDialogueBeatsForGrade(persona, state.gradeLevel);
  if (!beats.length) {
    run.stage = 1;
    renderLevelStage();
    return;
  }

  const beatIdx = Math.min(run.introIdx || 0, beats.length - 1);
  const isLastBeat = beatIdx >= beats.length - 1;
  const rStyle = RARITY_STYLES[persona.rarity] || RARITY_STYLES.Common;
  const introKey = `${mod.id}-w${lv.world}`;

  let activeTw = null;

  function finishIntro() {
    if (activeTw) activeTw.cancel();
    markWorldIntroSeen(introKey);
    const unlockRes = unlockPersonaCard(persona.id, 15);
    if (unlockRes.newlyUnlocked) {
      SFX.unlock();
      if (typeof playerHooks.onChromeSync === 'function') playerHooks.onChromeSync();
      openPersonaRevealModal(persona, unlockRes.stardustGain, () => {
        run.stage = 1;
        renderLevelStage();
      });
      return;
    }
    SFX.tap();
    run.stage = 1;
    renderLevelStage();
  }

  const hasFullArt = NANO_ART_IDS.has(persona.id);

  container.innerHTML = `
    <div class="relative flex-1 flex flex-col justify-between p-5 gap-4 overflow-hidden animate-fade-in">
      ${renderWorldStageBackdrop(persona)}

      <div class="relative z-10 flex items-center justify-between">
        <span class="px-2.5 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider border backdrop-blur-md" style="background:${rStyle.bg}; border-color:${rStyle.border}; color:${rStyle.text};">
          ${escapeHtml(persona.civilization)} · ${escapeHtml(persona.rarity)} Guide
        </span>
        <button id="introSkipBtn" type="button" class="px-3 py-1 rounded-xl bg-night/75 backdrop-blur-md border border-white/15 text-xs font-mono text-slate-200 hover:text-white transition">
          Skip
        </button>
      </div>

      <div class="relative z-10 mt-auto flex flex-col items-center text-center space-y-4 pt-12">
        ${!hasFullArt ? `
          <div class="relative p-1.5 rounded-3xl animate-spring" style="background:linear-gradient(135deg, ${persona.accent}55, ${persona.secondary}33); box-shadow: 0 12px 36px ${persona.accent}35;">
            ${renderPersonaPortraitSvg(persona, 118, false)}
          </div>
        ` : '<div class="h-24 sm:h-32"></div>'}

        <div class="space-y-0.5 anim-breathe">
          <h3 class="font-display text-3xl font-bold text-white leading-tight drop-shadow">${escapeHtml(persona.name)}</h3>
          <p class="font-mono text-xs font-bold drop-shadow" style="color:${persona.accent};">
            ${escapeHtml(persona.title)} · ${escapeHtml(lv.worldName || `World ${lv.world}`)}
          </p>
        </div>

        <!-- Game-Style Speech Bubble Floating Over Full-Bleed Art -->
        <div id="introSpeechTap" role="button" tabindex="0" aria-label="Advance dialogue" class="relative w-full p-5 rounded-3xl bg-night/85 backdrop-blur-md border text-left space-y-3 shadow-2xl cursor-pointer transition hover:border-skyPop/60 animate-slide-up" style="border-color:${persona.accent}66;">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-[10px] font-bold uppercase tracking-wider" style="color:${persona.accent};">
              Incoming Transmission
            </span>
            <div class="flex items-center gap-1.5">
              ${beats.map((_, i) => `
                <span class="h-1.5 rounded-full transition-all ${i === beatIdx ? 'w-5 bg-skyPop' : 'w-1.5 bg-white/25'}"></span>
              `).join('')}
            </div>
          </div>
          <p class="font-display text-lg font-semibold text-white leading-snug min-h-[3.2rem]">
            &ldquo;<span id="introSpeechText"></span>&rdquo;
          </p>
        </div>
      </div>

      <button id="introContinueBtn" type="button" class="relative z-10 btn-game btn-cyan w-full py-4 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2 min-h-[52px]">
        <span>${isLastBeat ? `Start ${escapeHtml(lv.title)}` : 'Tap to Continue'}</span>
        <i data-lucide="arrow-right" class="w-4 h-4"></i>
      </button>
    </div>
  `;

  refreshIcons(container);

  const speechTextEl = container.querySelector('#introSpeechText');
  activeTw = typewriter(speechTextEl, beats[beatIdx], { cps: 58 });

  const advance = () => {
    if (activeTw && !activeTw.isDone()) {
      activeTw.finish();
      return;
    }
    if (!isLastBeat) {
      SFX.panelFlip();
      run.introIdx = beatIdx + 1;
      renderStageIntro(container);
    } else {
      finishIntro();
    }
  };

  const contBtn = container.querySelector('#introContinueBtn');
  if (contBtn) contBtn.addEventListener('click', advance);

  const bubble = container.querySelector('#introSpeechTap');
  if (bubble) {
    bubble.addEventListener('click', advance);
    bubble.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        advance();
      }
    });
  }

  const skipBtn = container.querySelector('#introSkipBtn');
  if (skipBtn) skipBtn.addEventListener('click', finishIntro);
}

function renderStageComic(container) {
  if (activeExplainer) {
    try { activeExplainer.dispose(); } catch (_) {}
    activeExplainer = null;
  }
  const lv = run.lv;
  const mod = run.mod;
  const grade = getGradeBand(state.gradeLevel);
  const gradeBrief = lv.gradeBriefs && lv.gradeBriefs[state.gradeLevel];
  const panels = Array.isArray(lv.comic) ? lv.comic : [];
  const p = panels[run.comicIdx] || { title: lv.title, text: lv.subtitle, svg: '' };
  const isLast = run.comicIdx >= panels.length - 1;
  const showHistory = isFeatureUnlocked('profile') && Boolean(lv.history);
  const guideData = getLessonGuideData(mod.id, lv, state.gradeLevel);
  const arch = guideData.archetype;
  const persona = getPersonaForWorld(mod.id, lv.world);
  const deepKey = `${mod.id}-${lv.id}`;
  const deepClaimed = isDeepDiveClaimed(deepKey);
  const deepOpen = Boolean(run.deepDiveOpen);
  const viewMode = run.stage1View || (state.easyMode ? '3d' : 'story');
  const easySource = viewMode === '3d' ? (panels[0] ? panels[0].text : lv.subtitle) : p.text;
  const rawTakeaway = String(easySource || lv.subtitle || '').trim();
  const sentenceMatch = rawTakeaway.match(/^[^.!?]+[.!?]/);
  const shortTakeaway = sentenceMatch ? sentenceMatch[0] : rawTakeaway;
  const easyLine = shortTakeaway.length > 140 ? `${shortTakeaway.slice(0, 137)}...` : shortTakeaway;

  if (showHistory && deepOpen && !run.countedTimeMachine) {
    run.countedTimeMachine = true;
    const newSecrets = recordTimeMachineRead();
    if (Array.isArray(newSecrets) && newSecrets.length > 0) {
      SFX.unlock();
      showToast(`Secret Unlocked: ${newSecrets[0].title} (+${newSecrets[0].reward} Stardust)`, 'unlock');
    }
  }

  let compactGuideChip = '';
  if (run.comicIdx === 0) {
    if (guideData.mode === 'full' || guideData.mode === 'moderate') {
      compactGuideChip = `
        <button id="replayGuideIntroBtn" type="button" class="w-full px-3 py-2 rounded-2xl bg-surface/90 border flex items-center justify-between gap-2.5 text-left transition hover:border-skyPop/50" style="border-color:${persona.accent}35;">
          <div class="flex items-center gap-2.5 min-w-0">
            ${renderPersonaPortraitSvg(persona, 32, false)}
            <div class="min-w-0">
              <span class="font-display font-bold text-xs text-white block leading-tight">${escapeHtml(persona.name)} · ${escapeHtml(persona.title)}</span>
              <span class="text-[11px] text-slate-300 truncate block">${escapeHtml(persona.introLines[0])}</span>
            </div>
          </div>
          <span class="font-mono text-[10px] font-bold text-skyPop shrink-0">Chat</span>
        </button>
      `;
    } else if (guideData.mode === 'sparse') {
      compactGuideChip = `
        <div class="px-3 py-1.5 rounded-xl bg-surface/80 border text-[11px] font-mono text-slate-300 flex items-center gap-2" style="border-color:${arch.accent}28;">
          <span class="w-2 h-2 rounded-full shrink-0" style="background:${arch.accent};"></span>
          <span class="truncate">${escapeHtml(arch.civilization)} · ${escapeHtml(lv.worldName || '')}</span>
        </div>
      `;
    }
  }

  container.innerHTML = `
    <div class="flex-1 flex flex-col justify-between p-5 gap-4 animate-slide-up">
      <div class="space-y-3.5">
        <div class="flex items-center justify-between gap-2">
          <div class="inline-flex p-1 rounded-xl bg-night border border-white/10" role="tablist" aria-label="Concept View Mode">
            <button id="view3DBtn" type="button" role="tab" aria-selected="${viewMode === '3d' ? 'true' : 'false'}" class="px-3 py-2 min-h-[38px] rounded-lg text-[11px] font-display font-bold flex items-center gap-1.5 transition ${
              viewMode === '3d' ? 'bg-skyPop/20 text-skyPop border border-skyPop/40' : 'text-slate-300 hover:text-white border border-transparent'
            }">
              <i data-lucide="box" class="w-3.5 h-3.5"></i>
              <span>3D Explainer</span>
            </button>
            <button id="viewStoryBtn" type="button" role="tab" aria-selected="${viewMode === 'story' ? 'true' : 'false'}" class="px-3 py-2 min-h-[38px] rounded-lg text-[11px] font-display font-bold flex items-center gap-1.5 transition ${
              viewMode === 'story' ? 'bg-skyPop/20 text-skyPop border border-skyPop/40' : 'text-slate-300 hover:text-white border border-transparent'
            }">
              <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
              <span>Story Card</span>
            </button>
          </div>
          <button id="stageEasyToggleBtn" type="button" aria-pressed="${state.easyMode ? 'true' : 'false'}" class="inline-flex items-center gap-1 px-3 py-2 min-h-[38px] rounded-full font-mono text-[10px] font-bold border transition ${
            state.easyMode
              ? 'easy-pill-on bg-mintPop/20 border-mintPop/50 text-mintPop'
              : 'bg-night border-white/15 text-slate-300 hover:border-mintPop/40 hover:text-white'
          }">
            <i data-lucide="sparkles" class="w-3 h-3"></i>
            <span>${state.easyMode ? 'Play Mode ON' : 'Easy Mode'}</span>
          </button>
        </div>

        ${viewMode === 'story' ? `
          <div class="flex items-center justify-center gap-2" role="tablist" aria-label="Story Panels">
            ${panels.map((_, i) => `
              <button
                type="button"
                role="tab"
                aria-selected="${i === run.comicIdx ? 'true' : 'false'}"
                data-panel-dot="${i}"
                aria-label="Panel ${i + 1} of ${panels.length}"
                class="h-2 rounded-full transition-all ${i === run.comicIdx ? 'w-8 bg-skyPop' : 'w-2.5 bg-white/20 hover:bg-white/35'}"
              ></button>
            `).join('')}
          </div>
        ` : ''}

        ${compactGuideChip}

        ${viewMode === '3d' ? `
          <div class="p-3 sm:p-4 rounded-3xl bg-surface card-dimensional border space-y-3" style="border-color:${arch.accent}44;">
            <div class="stage-3d-frame relative w-full h-[340px] sm:h-[400px] rounded-2xl overflow-hidden border border-white/15">
              <canvas id="explainer3DCanvas" class="w-full h-full touch-canvas cursor-grab active:cursor-grabbing"></canvas>
              <div id="explainerPinOverlay" class="absolute top-0 right-0 bottom-0 left-0 pointer-events-none overflow-hidden"></div>
              <div class="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-night/75 border border-white/15 text-[10px] font-mono text-skyPop" style="-webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);">
                <i data-lucide="orbit" class="w-3 h-3"></i>
                <span>Drag to orbit · Tap pins</span>
              </div>
              <button id="explainerResetBtn" type="button" aria-label="Reset 3D Camera" title="Reset Camera" class="absolute top-2.5 right-2.5 w-9 h-9 rounded-xl bg-night/80 hover:bg-card border border-white/15 text-slate-200 flex items-center justify-center transition">
                <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
              </button>
            </div>

            <!-- Tactile Unity 3D Tool Dock -->
            <div class="grid grid-cols-4 gap-1.5 sm:gap-2" role="toolbar" aria-label="3D Model Controls">
              <button id="explainerExplodeBtn" type="button" aria-pressed="${run.explainerExploded ? 'true' : 'false'}" class="unity-chip-btn px-1.5 sm:px-2.5 ${run.explainerExploded ? 'is-active' : ''}">
                <i data-lucide="layers" class="w-3.5 h-3.5 shrink-0"></i>
                <span>Explode</span>
              </button>
              <button id="explainerHotspotsBtn" type="button" aria-pressed="${run.explainerHotspots ? 'true' : 'false'}" class="unity-chip-btn ${run.explainerHotspots ? 'is-active' : ''}">
                <i data-lucide="target" class="w-3.5 h-3.5 shrink-0"></i>
                <span>Hotspots</span>
              </button>
              <button id="explainerSpinBtn" type="button" aria-pressed="${run.explainerSpin ? 'true' : 'false'}" class="unity-chip-btn ${run.explainerSpin ? 'is-active' : ''}">
                <i data-lucide="orbit" class="w-3.5 h-3.5 shrink-0"></i>
                <span>Spin</span>
              </button>
              <button id="explainerPulseBtn" type="button" class="unity-chip-btn">
                <i data-lucide="sparkles" class="w-3.5 h-3.5 shrink-0"></i>
                <span>Pulse</span>
              </button>
            </div>

            <!-- Floating Glassmorphic Hotspot Caption Card -->
            <div id="hotspotCaptionCard" class="hotspot-caption-glass p-3.5 rounded-2xl space-y-1.5">
              <div class="flex items-center justify-between gap-2 text-[11px] font-mono text-mintPop">
                <span id="hotspotCaptionTag">${state.easyMode ? 'QUICK VISUAL TAKEAWAY' : '3D CONCEPT MODEL'}</span>
                <span id="discoveryCorePill" class="discovery-core-pill inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold shrink-0 ${
                  run.coreChestClaimed ? 'is-charged text-mintPop' : 'text-goldStar'
                }">
                  <i data-lucide="${run.coreChestClaimed ? 'check-circle-2' : 'gem'}" class="w-3 h-3"></i>
                  <span>${run.coreChestClaimed ? 'CORE +10✦' : `CORE ${run.discoveredHotspots.size}/3`}</span>
                </span>
              </div>
              <h3 id="hotspotCaptionTitle" class="font-display text-xl sm:text-2xl font-bold text-white leading-tight">${escapeHtml(lv.title)}</h3>
              <p id="hotspotCaptionBody" class="text-sm text-slate-200 leading-relaxed">${linkifyEarthRelicInText(easyLine, mod.id, lv)}</p>
              ${lv.history && lv.history.who ? `
                <div class="pt-1.5">
                  ${renderEarthRelicChip(mod.id, lv)}
                </div>
              ` : ''}
            </div>
          </div>
        ` : `
          <div id="comicSwipeCard" class="p-4 rounded-3xl bg-surface card-dimensional border space-y-3.5" style="border-color:${arch.accent}33;">
            <div class="overflow-hidden rounded-2xl">${p.svg || ''}</div>
            <div class="space-y-1 px-1">
              <div class="flex items-center justify-between gap-2 text-[11px] font-mono text-skyPop">
                <span>Panel ${run.comicIdx + 1} of ${panels.length}</span>
                ${p.caption ? `<span class="text-slate-300 truncate">${escapeHtml(p.caption)}</span>` : ''}
              </div>
              <h3 class="font-display text-2xl font-bold text-white leading-tight">${escapeHtml(p.title)}</h3>
              <p class="text-sm text-slate-200 leading-relaxed">${linkifyEarthRelicInText(state.easyMode ? easyLine : p.text, mod.id, lv)}</p>
              ${lv.history && lv.history.who ? `
                <div class="pt-2">
                  ${renderEarthRelicChip(mod.id, lv)}
                </div>
              ` : ''}
            </div>
          </div>
        `}

        <!-- Optional Dive Deeper Drawer (+5 Stardust reward for curious explorers!) -->
        <div class="rounded-2xl bg-surface/85 border ${deepOpen ? 'border-skyPop/40' : 'border-white/10'} overflow-hidden transition">
          <button id="diveDeeperToggleBtn" type="button" aria-expanded="${deepOpen ? 'true' : 'false'}" class="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-white/5 transition">
            <div class="flex items-center gap-2 min-w-0">
              <i data-lucide="telescope" class="w-4 h-4 text-skyPop shrink-0"></i>
              <span class="font-display font-bold text-xs text-white truncate">
                ${deepOpen ? 'Hide Deeper Lore' : 'Dive Deeper (Notes, Trap & Earth History)'}
              </span>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              ${!deepClaimed ? `
                <span class="px-2 py-0.5 rounded-full bg-goldStar/15 border border-goldStar/35 font-mono text-[10px] font-bold text-goldStar tabular-nums">+5 ✦</span>
              ` : `
                <span class="px-2 py-0.5 rounded-full bg-mintPop/15 border border-mintPop/35 font-mono text-[10px] font-bold text-mintPop">Earned</span>
              `}
              <i data-lucide="${deepOpen ? 'chevron-up' : 'chevron-down'}" class="w-4 h-4 text-slate-400"></i>
            </div>
          </button>

          ${deepOpen ? `
            <div class="px-3.5 pb-3.5 pt-1 space-y-2.5 border-t border-white/10 animate-fade-in">
              ${gradeBrief ? `
                <div class="p-3 rounded-xl bg-night/75 border border-white/10 text-xs text-slate-200 flex items-start gap-2.5">
                  <div class="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style="background:${grade.accent}22; color:${grade.accent};">
                    <i data-lucide="${escapeHtml(grade.icon)}" class="w-3.5 h-3.5"></i>
                  </div>
                  <div class="leading-relaxed">
                    <span class="font-display font-bold text-white block mb-0.5">${escapeHtml(grade.label)} Lens (${escapeHtml(grade.grades)})</span>
                    <span>${escapeHtml(gradeBrief)}</span>
                  </div>
                </div>
              ` : ''}

              ${lv.realWorld ? `
                <div class="p-3 rounded-xl bg-skyPop/10 border border-skyPop/25 text-xs text-sky-100 leading-relaxed">
                  <span class="font-display font-bold text-white block mb-0.5">Real-World Connection</span>
                  <span>${linkifyEarthRelicInText(lv.realWorld, mod.id, lv)}</span>
                </div>
              ` : ''}

              ${lv.commonTrap ? `
                <div class="p-3 rounded-xl bg-amber-400/10 border border-amber-400/25 text-xs text-amber-50 space-y-1 leading-relaxed">
                  <span class="font-display font-bold text-white block">Common Trap</span>
                  <p class="text-amber-200">Myth: ${escapeHtml(lv.commonTrap.myth)}</p>
                  <p class="text-slate-100">Truth: ${escapeHtml(lv.commonTrap.truth)}</p>
                </div>
              ` : ''}

              ${showHistory ? `
                <div class="p-3 rounded-xl bg-violetPop/15 border border-violetPop/30 text-xs text-violet-100 space-y-1">
                  <div class="flex items-center gap-1.5 font-mono text-[10px] text-violetPop font-bold">
                    <i data-lucide="clock" class="w-3.5 h-3.5"></i>
                    <span>${guideData.mode === 'full' ? 'Earth Archive Dispatch' : 'Time Machine'} · ${escapeHtml(lv.history.era)} (${escapeHtml(lv.history.who)})</span>
                  </div>
                  ${guideData.mode === 'full' && guideData.earthDispatch ? `
                    <p class="text-[11px] italic text-sky-200 leading-snug">${escapeHtml(guideData.earthDispatch)}</p>
                  ` : ''}
                  <p class="leading-relaxed text-slate-200">${escapeHtml(lv.history.story)}</p>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>
      </div>

      <div class="flex gap-2.5 pt-2">
        ${viewMode === '3d' ? `
          <button id="comicLaunchLabBtn" type="button" class="btn-game btn-mint flex-1 py-3.5 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2 min-h-[48px]">
            <i data-lucide="play" class="w-4 h-4 fill-current"></i>
            <span>Play ${escapeHtml(mod.stage2Title)}</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        ` : `
          ${run.comicIdx > 0 ? `
            <button id="comicPrevBtn" type="button" aria-label="Previous Panel" class="btn-game btn-slate px-4 py-3.5 rounded-2xl font-display font-bold text-sm flex items-center justify-center min-h-[48px]">
              <i data-lucide="arrow-left" class="w-4 h-4"></i>
            </button>
          ` : ''}
          ${!isLast ? `
            <button id="comicNextBtn" type="button" class="btn-game btn-cyan flex-1 py-3.5 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2 min-h-[48px]">
              <span>Next Panel</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
            <button id="comicQuickPlayBtn" type="button" title="Jump straight into the 3D Lab" class="btn-game btn-mint px-3.5 py-3.5 rounded-2xl font-display font-bold text-xs flex items-center justify-center gap-1.5 shrink-0 min-h-[48px]">
              <i data-lucide="box" class="w-4 h-4"></i>
              <span>3D Lab</span>
            </button>
          ` : `
            <button id="comicLaunchLabBtn" type="button" class="btn-game btn-mint flex-1 py-3.5 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2 min-h-[48px]">
              <span>Launch ${escapeHtml(mod.stage2Title)}</span>
              <i data-lucide="box" class="w-4 h-4"></i>
            </button>
          `}
        `}
      </div>
    </div>
  `;

  refreshIcons(container);

  const view3DBtn = container.querySelector('#view3DBtn');
  if (view3DBtn) {
    view3DBtn.addEventListener('click', () => {
      if (viewMode === '3d') return;
      SFX.tap();
      run.stage1View = '3d';
      renderStageComic(container);
    });
  }

  const viewStoryBtn = container.querySelector('#viewStoryBtn');
  if (viewStoryBtn) {
    viewStoryBtn.addEventListener('click', () => {
      if (viewMode === 'story') return;
      SFX.tap();
      run.stage1View = 'story';
      renderStageComic(container);
    });
  }

  const stageEasyBtn = container.querySelector('#stageEasyToggleBtn');
  if (stageEasyBtn) {
    stageEasyBtn.addEventListener('click', () => {
      SFX.tap();
      setEasyMode(!state.easyMode);
      run.stage1View = state.easyMode ? '3d' : 'story';
      showToast(
        state.easyMode ? 'Play Mode ON — 3D first, less reading!' : 'Standard Mode restored',
        state.easyMode ? 'success' : 'info'
      );
      renderStageComic(container);
    });
  }

  if (viewMode === '3d') {
    const exCanvas = container.querySelector('#explainer3DCanvas');
    const pinOverlay = container.querySelector('#explainerPinOverlay');
    const capTag = container.querySelector('#hotspotCaptionTag');
    const capTitle = container.querySelector('#hotspotCaptionTitle');
    const capBody = container.querySelector('#hotspotCaptionBody');
    const explodeBtn = container.querySelector('#explainerExplodeBtn');
    const hotspotsBtn = container.querySelector('#explainerHotspotsBtn');
    const spinBtn = container.querySelector('#explainerSpinBtn');
    const pulseBtn = container.querySelector('#explainerPulseBtn');
    const resetCamBtn = container.querySelector('#explainerResetBtn');

    function syncToolChip(btnEl, isOn) {
      if (!btnEl) return;
      btnEl.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      if (isOn) {
        btnEl.classList.add('is-active');
      } else {
        btnEl.classList.remove('is-active');
      }
    }

    function updateHotspotCaption(hs, idx) {
      if (!capTitle || !capBody || !capTag) return;
      if (hs && typeof hs === 'object') {
        const pinNum = typeof idx === 'number' && idx >= 0 ? idx + 1 : 1;
        capTag.textContent = `HOTSPOT ${pinNum} · INSPECTING`;
        capTag.className = 'text-goldStar font-bold';
        capTitle.textContent = hs.title || hs.label || lv.title;
        capBody.textContent = hs.tip || hs.desc || hs.text || hs.detail || easyLine;
      } else {
        capTag.textContent = state.easyMode ? 'QUICK VISUAL TAKEAWAY' : '3D CONCEPT MODEL';
        capTag.className = 'text-mintPop';
        capTitle.textContent = lv.title;
        capBody.innerHTML = linkifyEarthRelicInText(easyLine, mod.id, lv);
      }
    }

    if (exCanvas) {
      activeExplainer = mountConceptExplainer(exCanvas, {
        moduleId: mod.id,
        levelId: lv.id,
        accent: mod.accent || arch.accent,
        secondaryAccent: mod.secondaryAccent || arch.secondary || '#A78BFA',
        overlayEl: pinOverlay,
        onHotspotSelect: (hs, idx) => {
          if (!run) return;
          const pinIdx = typeof idx === 'number' ? idx : -1;
          run.activeHotspotIdx = pinIdx;
          updateHotspotCaption(hs, idx);
          if (pinIdx >= 0 && run.discoveredHotspots && !run.discoveredHotspots.has(pinIdx)) {
            run.discoveredHotspots.add(pinIdx);
            const pillEl = container.querySelector('#discoveryCorePill');
            if (run.discoveredHotspots.size >= 3 && !run.coreChestClaimed) {
              const chestKey = `${mod.id}:${lv.id}`;
              const chestRes = claimCoreChest(chestKey);
              run.coreChestClaimed = true;
              if (chestRes.claimedNow) {
                if (SFX && typeof SFX.chestOpen === 'function') SFX.chestOpen();
                else SFX.unlock();
                showComboBanner('3D CORE CHARGED! +10 ✦', '#34D399');
                flyOrbToHeader(pillEl || exCanvas, '#34D399', 6);
                launchCelebrationFireworks({ bursts: 3 });
                if (typeof playerHooks.onChromeSync === 'function') playerHooks.onChromeSync();
              } else {
                SFX.tap();
              }
              if (pillEl) {
                pillEl.className = 'discovery-core-pill is-charged inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold shrink-0 text-mintPop animate-spring';
                pillEl.innerHTML = '<i data-lucide="check-circle-2" class="w-3 h-3"></i><span>CORE +10✦</span>';
                refreshIcons(pillEl);
              }
            } else if (pillEl) {
              pillEl.innerHTML = `<i data-lucide="gem" class="w-3 h-3"></i><span>CORE ${run.discoveredHotspots.size}/3</span>`;
              refreshIcons(pillEl);
            }
          }
        },
        onInteract: () => {
          if (!run) return;
          if (run.explainerSpin) {
            run.explainerSpin = false;
            syncToolChip(spinBtn, false);
          }
        }
      });

      if (activeExplainer) {
        if (run.explainerExploded && typeof activeExplainer.setExploded === 'function') {
          activeExplainer.setExploded(true);
        }
        if (typeof activeExplainer.setHotspotsVisible === 'function') {
          activeExplainer.setHotspotsVisible(Boolean(run.explainerHotspots));
        }
        if (typeof activeExplainer.setAutoSpin === 'function') {
          activeExplainer.setAutoSpin(Boolean(run.explainerSpin));
        }
      }
    }

    if (explodeBtn) {
      explodeBtn.addEventListener('click', () => {
        if (!run) return;
        SFX.tap();
        run.explainerExploded = !run.explainerExploded;
        syncToolChip(explodeBtn, run.explainerExploded);
        if (activeExplainer && typeof activeExplainer.setExploded === 'function') {
          activeExplainer.setExploded(run.explainerExploded);
        }
      });
    }

    if (hotspotsBtn) {
      hotspotsBtn.addEventListener('click', () => {
        if (!run) return;
        SFX.tap();
        run.explainerHotspots = !run.explainerHotspots;
        syncToolChip(hotspotsBtn, run.explainerHotspots);
        if (activeExplainer && typeof activeExplainer.setHotspotsVisible === 'function') {
          activeExplainer.setHotspotsVisible(run.explainerHotspots);
        }
        if (!run.explainerHotspots) {
          run.activeHotspotIdx = -1;
          updateHotspotCaption(null, -1);
        }
      });
    }

    if (spinBtn) {
      spinBtn.addEventListener('click', () => {
        if (!run) return;
        SFX.tap();
        run.explainerSpin = !run.explainerSpin;
        syncToolChip(spinBtn, run.explainerSpin);
        if (activeExplainer) {
          if (typeof activeExplainer.setAutoSpin === 'function') {
            activeExplainer.setAutoSpin(run.explainerSpin);
          } else if (typeof activeExplainer.toggleAutoSpin === 'function') {
            activeExplainer.toggleAutoSpin();
          }
        }
      });
    }

    if (pulseBtn && activeExplainer) {
      pulseBtn.addEventListener('click', () => {
        SFX.tap();
        if (typeof activeExplainer.pulse === 'function') activeExplainer.pulse();
      });
    }

    if (resetCamBtn && activeExplainer) {
      resetCamBtn.addEventListener('click', () => {
        SFX.tap();
        if (typeof activeExplainer.resetCamera === 'function') activeExplainer.resetCamera();
      });
    }
  }

  const replayIntroBtn = container.querySelector('#replayGuideIntroBtn');
  if (replayIntroBtn) {
    replayIntroBtn.addEventListener('click', () => {
      SFX.tap();
      run.introIdx = 0;
      run.stage = 0;
      renderLevelStage();
    });
  }

  container.querySelectorAll('[data-open-relic]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openEarthRelicModal(mod.id, lv, btn, () => {
        if (typeof playerHooks.onChromeSync === 'function') playerHooks.onChromeSync();
        renderStageComic(container);
      });
    });
  });

  const deepBtn = container.querySelector('#diveDeeperToggleBtn');
  if (deepBtn) {
    deepBtn.addEventListener('click', () => {
      run.deepDiveOpen = !run.deepDiveOpen;
      if (run.deepDiveOpen) {
        const res = claimDeepDiveBonus(deepKey);
        if (res.claimedNow) {
          SFX.star(1);
          spawnFloatingReward('+5 ✦ DIVE DEEPER', { anchorEl: deepBtn, color: '#FDE68A' });
          showToast(`Dive Deeper Bonus! +${res.stardustGain} ✦ Stardust`, 'success');
          if (typeof playerHooks.onChromeSync === 'function') playerHooks.onChromeSync();
        } else {
          SFX.tap();
        }
      } else {
        SFX.tap();
      }
      renderStageComic(container);
    });
  }

  container.querySelectorAll('[data-panel-dot]').forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.getAttribute('data-panel-dot'));
      if (idx !== run.comicIdx) {
        SFX.tap();
        run.comicIdx = idx;
        renderLevelStage();
      }
    });
  });

  const prevBtn = container.querySelector('#comicPrevBtn');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      SFX.panelFlip();
      run.comicIdx = Math.max(0, run.comicIdx - 1);
      renderLevelStage();
    });
  }

  const nextBtn = container.querySelector('#comicNextBtn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      SFX.panelFlip();
      run.comicIdx = Math.min(panels.length - 1, run.comicIdx + 1);
      renderLevelStage();
    });
  }

  const launchBtn = container.querySelector('#comicLaunchLabBtn');
  if (launchBtn) {
    launchBtn.addEventListener('click', () => {
      SFX.tap();
      run.stage = 2;
      renderLevelStage();
    });
  }

  const quickPlayBtn = container.querySelector('#comicQuickPlayBtn');
  if (quickPlayBtn) {
    quickPlayBtn.addEventListener('click', () => {
      SFX.launch();
      run.stage = 2;
      renderLevelStage();
    });
  }

  const swipeCard = container.querySelector('#comicSwipeCard');
  if (swipeCard) {
    let startX = null;
    let startY = null;
    swipeCard.addEventListener('pointerdown', (e) => {
      startX = e.clientX;
      startY = e.clientY;
    });
    swipeCard.addEventListener('pointerup', (e) => {
      if (startX === null || startY === null) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      startX = null;
      startY = null;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      if (dx < 0 && run.comicIdx < panels.length - 1) {
        SFX.tap();
        run.comicIdx += 1;
        renderLevelStage();
      } else if (dx > 0 && run.comicIdx > 0) {
        SFX.tap();
        run.comicIdx -= 1;
        renderLevelStage();
      }
    });
  }
}

function renderStage3DLab(container) {
  const lv = run.lv;
  const mod = run.mod;
  const showFormula = isFeatureUnlocked('vault') && Boolean(lv.formula);
  const initialSafeMode = !isWebGLAvailable();

  container.innerHTML = `
    <div class="flex-1 flex flex-col p-4 gap-3 animate-fade-in">
      <div id="labMissionCard" class="px-3.5 py-2.5 rounded-2xl border flex items-center gap-2.5 text-xs transition ${
        run.labComplete
          ? 'bg-mintPop/15 border-mintPop/50 text-emerald-100'
          : 'bg-surface border-white/10 text-slate-200'
      }">
        <span id="labMissionIcon" class="w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
          run.labComplete ? 'bg-mintPop text-night' : 'bg-goldStar/20 text-goldStar'
        }">
          <i data-lucide="${run.labComplete ? 'star' : 'target'}" class="w-4 h-4 ${run.labComplete ? 'fill-current' : ''}"></i>
        </span>
        <span class="flex-1 leading-snug">
          <strong class="text-white">Star 1 Mission:</strong> ${escapeHtml(lv.missionText)}
        </span>
      </div>

      <div class="stage-3d-frame relative w-full h-[330px] sm:h-[400px] rounded-3xl border border-white/15 overflow-hidden shrink-0">
        <canvas id="stage3DCanvas" class="w-full h-full touch-canvas cursor-grab active:cursor-grabbing"></canvas>
        <div id="stage3DHud" class="absolute top-2.5 left-2.5 right-[132px] flex flex-wrap gap-1.5 pointer-events-none"></div>

        <div class="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <span id="labRendererBadge" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-night/80 border border-white/15 text-[10px] font-mono font-bold ${
            initialSafeMode ? 'text-amber-300' : 'text-skyPop'
          }" style="-webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);">
            <i data-lucide="${initialSafeMode ? 'layers' : 'box'}" class="w-3 h-3"></i>
            <span>${initialSafeMode ? 'Safe 3D' : '3D'}</span>
          </span>
          <button id="labPauseBtn" type="button" aria-label="Pause 3D Lab" title="Pause / Resume" class="w-10 h-10 rounded-xl bg-night/85 hover:bg-card border border-white/15 text-slate-200 flex items-center justify-center transition">
            <i data-lucide="pause" class="w-4 h-4"></i>
          </button>
          <button id="labCamResetBtn" type="button" aria-label="Reset 3D Camera" title="Reset Camera" class="w-10 h-10 rounded-xl bg-night/85 hover:bg-card border border-white/15 text-slate-200 flex items-center justify-center transition">
            <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
          </button>
        </div>

        <div id="labPauseOverlay" class="hidden absolute top-0 right-0 bottom-0 left-0 bg-night/85 z-10 flex flex-col items-center justify-center gap-3 p-4 text-center" style="-webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);">
          <p class="font-display text-lg font-bold text-white">3D Lab Paused</p>
          <div class="flex items-center gap-2">
            <button id="labResumeBtn" type="button" class="btn-game btn-cyan px-4 py-2.5 rounded-xl font-display font-bold text-xs flex items-center gap-1.5">
              <i data-lucide="play" class="w-3.5 h-3.5"></i>
              <span>Resume</span>
            </button>
            <button id="labRestartBtn" type="button" class="btn-game btn-slate px-4 py-2.5 rounded-xl font-display font-bold text-xs flex items-center gap-1.5">
              <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
              <span>Restart Lab</span>
            </button>
          </div>
        </div>

        <div class="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-night/75 border border-white/10 text-[10px] font-mono text-slate-300 pointer-events-none" style="-webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);">
          Drag to orbit · Pinch to zoom
        </div>
      </div>

      <div id="stage3DControls" class="cockpit-console p-4 rounded-3xl space-y-3"></div>

      ${showFormula ? `
        <details class="p-3.5 rounded-2xl bg-surface border border-white/10 text-xs group">
          <summary class="font-display font-bold text-skyPop cursor-pointer flex items-center justify-between gap-2 list-none">
            <span class="flex items-center gap-2 min-w-0">
              <i data-lucide="book-open" class="w-4 h-4 shrink-0"></i>
              <span class="truncate">${escapeHtml(mod.decoderLabel)}: <span class="font-mono text-white ml-1">${formatMathHtml(lv.formula.eq)}</span></span>
            </span>
            <i data-lucide="chevron-down" class="w-4 h-4 text-slate-300 shrink-0 transition-transform group-open:rotate-180"></i>
          </summary>
          <div class="mt-3 pt-3 border-t border-white/10 space-y-3">
            <p class="text-slate-200 leading-relaxed">${formatMathHtml(lv.formula.plain)}</p>

            ${Array.isArray(lv.formula.units) && lv.formula.units.length > 0 ? `
              <div class="space-y-1.5">
                <p class="font-mono text-[10px] font-bold text-slate-400 uppercase">${escapeHtml(mod.decoderUnitHeading)}</p>
                <div class="flex flex-wrap gap-1.5">
                  ${lv.formula.units.map((u) => `
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-night border border-white/10 text-[11px] text-slate-200">
                      <strong class="font-mono text-skyPop">${formatMathHtml(u.sym)}</strong>
                      <span>${formatMathHtml(u.name)}</span>
                    </span>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${lv.formula.whatIf ? `
              <div class="p-2.5 rounded-xl bg-night/90 border border-skyPop/25 text-slate-200 leading-relaxed flex items-start gap-2">
                <i data-lucide="sparkles" class="w-3.5 h-3.5 text-skyPop shrink-0 mt-0.5"></i>
                <span><strong class="text-white">What If?</strong> ${formatMathHtml(lv.formula.whatIf)}</span>
              </div>
            ` : ''}
          </div>
        </details>
      ` : ''}

      <div class="mt-auto pt-1 flex gap-2">
        <button id="labContinueBtn" type="button" class="btn-game flex-1 py-3.5 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2 ${
          run.labComplete ? 'btn-mint' : 'btn-slate'
        }">
          ${run.labComplete
            ? '<i data-lucide="star" class="w-4 h-4 fill-current"></i><span>Mission Complete — Continue</span><i data-lucide="arrow-right" class="w-4 h-4"></i>'
            : '<span>Skip to Check-In</span><i data-lucide="arrow-right" class="w-4 h-4"></i>'}
        </button>
      </div>
    </div>
  `;

  refreshIcons(container);

  const canvas = container.querySelector('#stage3DCanvas');
  const hudEl = container.querySelector('#stage3DHud');
  const controlsEl = container.querySelector('#stage3DControls');

  try {
    activeSim = mod.mountSim(lv.id, {
      canvas,
      hudEl,
      controlsEl,
      onMissionComplete: (badgeText) => markLabMissionComplete(badgeText),
      onLiveStateChange: (summary) => {
        if (run && typeof summary === 'string' && summary.trim()) {
          run.liveStatus = summary.trim();
        }
      }
    });
  } catch (_) {
    if (controlsEl) {
      controlsEl.innerHTML =
        '<p class="text-xs text-slate-300">Unable to initialize 3D view on this device. Try enabling Safe 3D Mode in Settings, or continue to Check-In.</p>';
    }
  }

  function updateRendererBadge(isFb) {
    const badgeEl = container.querySelector('#labRendererBadge');
    if (!badgeEl) return;
    badgeEl.className = `inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-night/80 border border-white/10 text-[10px] font-mono font-bold ${
      isFb ? 'text-amber-300' : 'text-skyPop'
    }`;
    badgeEl.innerHTML = `<i data-lucide="${isFb ? 'layers' : 'box'}" class="w-3 h-3"></i><span>${isFb ? 'Safe 3D' : '3D'}</span>`;
    refreshIcons(badgeEl);
  }

  updateRendererBadge(Boolean((activeSim && activeSim.isFallback) || !isWebGLAvailable()));

  if (canvas) {
    const onLost = () => updateRendererBadge(true);
    canvas.addEventListener('webglcontextlost', onLost, false);
    activeContextLostCleanup = () => canvas.removeEventListener('webglcontextlost', onLost, false);
  }

  unsubRenderBadge = PlatformBridge.onRenderSettingsChange(({ forceSafe3D }) => {
    updateRendererBadge(Boolean(forceSafe3D || (activeSim && activeSim.isFallback) || !isWebGLAvailable()));
  });

  const resetBtn = container.querySelector('#labCamResetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      SFX.tap();
      if (activeSim && typeof activeSim.resetCamera === 'function') {
        activeSim.resetCamera();
      }
    });
  }

  const pauseBtn = container.querySelector('#labPauseBtn');
  const pauseOverlay = container.querySelector('#labPauseOverlay');
  const resumeBtn = container.querySelector('#labResumeBtn');
  const restartLabBtn = container.querySelector('#labRestartBtn');
  if (pauseBtn && pauseOverlay) {
    pauseBtn.addEventListener('click', () => {
      SFX.tap();
      pauseOverlay.classList.remove('hidden');
    });
  }
  if (resumeBtn && pauseOverlay) {
    resumeBtn.addEventListener('click', () => {
      SFX.tap();
      pauseOverlay.classList.add('hidden');
    });
  }
  if (restartLabBtn) {
    restartLabBtn.addEventListener('click', () => {
      SFX.launch();
      renderLevelStage();
    });
  }

  const contBtn = container.querySelector('#labContinueBtn');
  if (contBtn) {
    contBtn.addEventListener('click', () => {
      SFX.tap();
      run.stage = 3;
      renderLevelStage();
    });
  }

  refreshIcons(controlsEl);
}

function renderStageQuiz(container) {
  const lv = run.lv;
  const mod = run.mod;
  const qList = getRunQuizList(run);
  const q = qList[run.quizIdx];
  if (!q) {
    run.stage = 4;
    renderLevelStage();
    return;
  }

  run.answeredCurrent = false;
  run.beaconUsedOnCurrent = false;
  const isScholarQ = Boolean(q.scholar);
  const qId = q.id || `l${lv.id}q${run.quizIdx + 1}`;
  const cleanQuestionText = String(q.q || '').replace(/^(?:INTUITION BOSS|SCHOLAR SYNTHESIS):\s*/i, '');
  const beacons = Number(state.inventory.hintBeacons) || 0;
  const explorerScaffold =
    state.gradeLevel === 'explorer' && (run.quizIdx === 0 || Boolean(q.boss))
      ? getExplorerScaffoldSafe(mod.id, lv.id)
      : '';

  container.innerHTML = `
    <div class="flex-1 flex flex-col justify-between p-5 gap-4 animate-slide-up">
      <div class="space-y-4">
        <div class="flex items-center justify-between gap-2 text-xs flex-wrap">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="font-mono text-skyPop font-bold tabular-nums">CHECK-IN · ${run.quizIdx + 1} OF ${qList.length}</span>
            ${q.boss ? `
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-violetPop/20 border border-violetPop/40 text-violet-200 font-mono text-[10px] font-bold">
                <i data-lucide="zap" class="w-3 h-3 text-violetPop"></i>
                <span>Intuition Boss</span>
              </span>
            ` : ''}
            ${isScholarQ ? `
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-goldStar/20 border border-goldStar/45 text-goldStar font-mono text-[10px] font-bold">
                <i data-lucide="graduation-cap" class="w-3 h-3"></i>
                <span>SCHOLAR EXTENSION · +25 ✦ BONUS</span>
              </span>
            ` : ''}
          </div>
          <span id="quizStreakStatus" class="inline-flex items-center gap-1 text-slate-300 font-medium">
            ${isScholarQ
              ? (!run.hadMistake
                  ? '<i data-lucide="shield" class="w-3.5 h-3.5 text-mintPop"></i><span>3-Star Crown Safe</span>'
                  : '<i data-lucide="sparkles" class="w-3.5 h-3.5 text-goldStar"></i><span>Bonus Honors</span>')
              : (!run.hadMistake
                  ? '<i data-lucide="star" class="w-3.5 h-3.5 text-goldStar fill-goldStar"></i><span>3-Star Active</span>'
                  : '<span>Zero-Stress Mode</span>')}
          </span>
        </div>

        <!-- Arcade Combo Fever Meter -->
        <div class="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-night/70 border border-white/10">
          <span id="quizComboLabel" class="font-mono text-[10px] font-bold shrink-0 ${
            (run.quizCombo || 0) >= 3 ? 'text-goldStar' : 'text-skyPop'
          }">${
            (run.quizCombo || 0) >= 3
              ? `OVERDRIVE ×${run.quizCombo}!`
              : (run.quizCombo || 0) > 0
                ? `COMBO ×${run.quizCombo}`
                : 'COMBO METER'
          }</span>
          <div class="combo-fever-bar flex-1 h-2 rounded-full">
            <div id="quizComboFill" class="combo-fever-fill" style="width:${Math.min(100, ((run.quizCombo || 0) / 4) * 100)}%;"></div>
          </div>
        </div>

        ${explorerScaffold ? `
          <div class="p-3.5 rounded-2xl bg-mintPop/15 border border-mintPop/40 text-xs text-emerald-100 flex items-start gap-2.5 animate-fade-in">
            <div class="w-7 h-7 rounded-xl bg-mintPop/20 text-mintPop flex items-center justify-center shrink-0 mt-0.5">
              <i data-lucide="compass" class="w-4 h-4"></i>
            </div>
            <div class="leading-relaxed">
              <span class="font-display font-bold text-mintPop block mb-0.5">Explorer Spark</span>
              <span>${escapeHtml(explorerScaffold)}</span>
            </div>
          </div>
        ` : ''}

        <div class="p-5 rounded-3xl bg-surface border ${
          isScholarQ ? 'border-goldStar/45' : q.boss ? 'border-violetPop/40' : 'border-white/10'
        } space-y-4">
          ${isScholarQ ? `
            <div class="p-2.5 rounded-xl bg-goldStar/10 border border-goldStar/30 text-xs text-amber-100 leading-relaxed flex items-start gap-2">
              <i data-lucide="shield" class="w-3.5 h-3.5 text-goldStar shrink-0 mt-0.5"></i>
              <span>Zero-stress honors exploration — wrong guesses never risk your 3-Star First-Try Crown. Ace on first try for <strong class="text-goldStar">+25 ✦</strong>!</span>
            </div>
          ` : ''}
          <h3 class="font-display text-xl font-bold text-white leading-snug">${formatMathHtml(cleanQuestionText)}</h3>
          <div class="space-y-2.5" id="quizOptsList">
            ${q.opts.map((opt, idx) => `
              <button
                type="button"
                data-quiz-opt="${idx}"
                class="btn-game btn-slate w-full text-left px-4 py-3.5 rounded-2xl text-sm font-medium border border-white/10"
              >
                ${formatMathHtml(opt)}
              </button>
            `).join('')}
          </div>

          ${state.easyMode && q.hint ? `
            <button id="easyVisualClueBtn" type="button" class="w-full py-2.5 px-3.5 rounded-xl bg-mintPop/15 hover:bg-mintPop/25 border border-mintPop/40 text-mintPop text-xs font-display font-bold flex items-center justify-center gap-2 transition">
              <i data-lucide="lightbulb" class="w-4 h-4"></i>
              <span>Free Visual Clue (Easy Mode)</span>
            </button>
          ` : beacons > 0 ? `
            <button id="useHintBeaconBtn" type="button" class="w-full py-2.5 px-3.5 rounded-xl bg-violetPop/15 hover:bg-violetPop/25 border border-violetPop/35 text-violet-200 text-xs font-display font-bold flex items-center justify-center gap-2 transition">
              <i data-lucide="radar" class="w-4 h-4 text-violetPop"></i>
              <span>${
                isScholarQ
                  ? (run.scholarMistake
                      ? `Reveal Hint Beacon (${beacons} left)`
                      : `Use Hint Beacon (${beacons} left) — Keeps Honors Bonus!`)
                  : (run.hadMistake
                      ? `Reveal Hint Beacon (${beacons} left)`
                      : `Use Hint Beacon (${beacons} left) — Keeps 3-Star Streak!`)
              }</span>
            </button>
          ` : ''}

          <div id="quizBeaconBox" class="hidden p-3.5 rounded-2xl text-xs leading-relaxed bg-violetPop/15 border border-violetPop/40 text-violet-100"></div>
          <div id="quizFeedback" class="hidden p-3.5 rounded-2xl text-xs leading-relaxed"></div>
        </div>
      </div>

      ${isScholarQ ? `
        <div id="quizSkipScholarWrap" class="pt-1">
          <button id="quizSkipScholarBtn" type="button" class="w-full py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition flex items-center justify-center gap-1.5">
            <span>Skip Optional Extension &amp; See My Stars</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      ` : ''}

      <div id="quizNextWrap" class="hidden pt-1">
        <button id="quizNextBtn" type="button" class="btn-game btn-mint w-full py-4 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2">
          <span>${run.quizIdx < qList.length - 1 ? 'Next Question' : 'See My Stars'}</span>
          <i data-lucide="${run.quizIdx < qList.length - 1 ? 'arrow-right' : 'star'}" class="w-4 h-4 ${run.quizIdx >= qList.length - 1 ? 'fill-current' : ''}"></i>
        </button>
      </div>
    </div>
  `;

  refreshIcons(container);
  staggerIn(container, '[data-quiz-opt]', { step: 50, distance: 12 });

  const skipScholarBtn = container.querySelector('#quizSkipScholarBtn');
  if (skipScholarBtn) {
    skipScholarBtn.addEventListener('click', () => {
      SFX.tap();
      if (!run) return;
      run.stage = 4;
      renderLevelStage();
    });
  }

  const easyClueBtn = container.querySelector('#easyVisualClueBtn');
  if (easyClueBtn) {
    easyClueBtn.addEventListener('click', () => {
      if (!run || run.answeredCurrent) return;
      SFX.tap();
      easyClueBtn.classList.add('hidden');
      const box = container.querySelector('#quizBeaconBox');
      if (box) {
        box.classList.remove('hidden');
        box.classList.add('flex', 'items-start', 'gap-2', 'animate-spring');
        box.className = 'p-3.5 rounded-2xl text-xs leading-relaxed bg-mintPop/15 border border-mintPop/45 text-emerald-100 flex items-start gap-2 animate-spring';
        box.innerHTML = `
          <i data-lucide="lightbulb" class="w-4 h-4 text-mintPop shrink-0 mt-0.5"></i>
          <span><strong class="text-white">Visual Clue:</strong> ${formatMathHtml(q.hint)}</span>
        `;
        refreshIcons(box);
      }
    });
  }

  const beaconBtn = container.querySelector('#useHintBeaconBtn');
  if (beaconBtn) {
    beaconBtn.addEventListener('click', () => {
      if (!run || run.answeredCurrent || run.beaconUsedOnCurrent) return;
      if (!consumeHintBeacon()) return;
      run.beaconUsedOnCurrent = true;
      SFX.unlock();
      beaconBtn.classList.add('hidden');
      const box = container.querySelector('#quizBeaconBox');
      if (box) {
        box.classList.remove('hidden');
        box.classList.add('flex', 'items-start', 'gap-2', 'animate-spring');
        const protectText = isScholarQ
          ? (run.scholarMistake ? '' : ' (Honors bonus protected!)')
          : (run.hadMistake ? '' : ' (3-Star streak protected!)');
        box.innerHTML = `
          <i data-lucide="radar" class="w-4 h-4 text-violetPop shrink-0 mt-0.5"></i>
          <span><strong class="text-white">Nova Hint Beacon:</strong> ${formatMathHtml(q.hint)}${protectText}</span>
        `;
        refreshIcons(box);
      }
      if (typeof playerHooks.onChromeSync === 'function') playerHooks.onChromeSync();
    });
  }

  container.querySelectorAll('[data-quiz-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!run || run.answeredCurrent) return;
      const idx = Number(btn.getAttribute('data-quiz-opt'));
      const fb = container.querySelector('#quizFeedback');
      if (!fb) return;

      fb.classList.remove('hidden');

      if (idx === q.ans) {
        run.answeredCurrent = true;
        run.quizCombo = (run.quizCombo || 0) + 1;
        if (isScholarQ && !run.scholarMistake) {
          run.scholarAced = true;
        }
        SFX.correct();
        const cLabel = container.querySelector('#quizComboLabel');
        const cFill = container.querySelector('#quizComboFill');
        if (cLabel) {
          cLabel.textContent = run.quizCombo >= 3 ? `OVERDRIVE ×${run.quizCombo}!` : `COMBO ×${run.quizCombo}`;
          cLabel.className = `font-mono text-[10px] font-bold shrink-0 ${run.quizCombo >= 3 ? 'text-goldStar' : 'text-skyPop'}`;
        }
        if (cFill) {
          cFill.style.width = `${Math.min(100, (run.quizCombo / 4) * 100)}%`;
        }
        if (run.quizCombo >= 2) {
          if (SFX && typeof SFX.combo === 'function') SFX.combo(run.quizCombo);
          else SFX.star(run.quizCombo - 1);
          spawnFloatingReward(`COMBO ×${run.quizCombo}!`, { anchorEl: btn, color: '#38BDF8' });
          if (run.quizCombo >= 3) {
            showComboBanner(`OVERDRIVE ×${run.quizCombo}!`, '#FBBF24');
          }
          if (q.boss) {
            triggerScreenShake(container, 5, 220);
          }
        } else {
          spawnFloatingReward('NICE!', { anchorEl: btn, color: '#34D399' });
        }
        if (isScholarQ && run.scholarAced) {
          setTimeout(() => SFX.star(2), 140);
        }
        if (beaconBtn) beaconBtn.classList.add('hidden');
        const skipWrap = container.querySelector('#quizSkipScholarWrap');
        if (skipWrap) skipWrap.classList.add('hidden');
        container.querySelectorAll('[data-quiz-opt]').forEach((other) => {
          if (other !== btn) {
            other.disabled = true;
            other.classList.add('opacity-45');
          }
        });
        btn.className = 'btn-game btn-mint w-full text-left px-4 py-3.5 rounded-2xl text-sm font-bold flex items-center justify-between gap-2';
        btn.innerHTML = `<span>${formatMathHtml(q.opts[idx])}</span><i data-lucide="check-circle-2" class="w-5 h-5 shrink-0 check-pop"></i>`;
        refreshIcons(btn);
        burstAt(btn, { count: 12, distance: 56, colors: ['#34D399', '#FDE68A', '#38BDF8'] });
        fb.className =
          'p-3.5 rounded-2xl text-xs leading-relaxed bg-mintPop/15 border border-mintPop/40 text-emerald-100 flex items-start gap-2 animate-spring';
        const leadIn = isScholarQ && run.scholarAced
          ? 'Scholar Honors Aced (+25 ✦)!'
          : 'Spot on!';
        fb.innerHTML = `
          <i data-lucide="check-circle-2" class="w-4 h-4 text-mintPop shrink-0 mt-0.5"></i>
          <span><strong class="text-white">${leadIn}</strong> ${formatMathHtml(q.exp)}</span>
        `;
        refreshIcons(fb);

        const nextWrap = container.querySelector('#quizNextWrap');
        if (nextWrap) nextWrap.classList.remove('hidden');
      } else {
        if (isScholarQ) {
          run.scholarMistake = true;
        } else {
          run.hadMistake = true;
          const streakStatus = container.querySelector('#quizStreakStatus');
          if (streakStatus) streakStatus.innerHTML = '<span>Zero-Stress Mode</span>';
          recordQuizMistake(lv.id, qId, mod.id);
        }
        run.quizCombo = 0;
        const cLabelReset = container.querySelector('#quizComboLabel');
        const cFillReset = container.querySelector('#quizComboFill');
        if (cLabelReset) {
          cLabelReset.textContent = 'COMBO METER';
          cLabelReset.className = 'font-mono text-[10px] font-bold shrink-0 text-skyPop';
        }
        if (cFillReset) cFillReset.style.width = '0%';
        if (beaconBtn) beaconBtn.classList.add('hidden');
        SFX.locked();
        btn.disabled = true;
        btn.classList.add('animate-shake');
        fb.className =
          'p-3.5 rounded-2xl text-xs leading-relaxed bg-goldStar/15 border border-goldStar/40 text-amber-100 flex items-start gap-2';
        fb.innerHTML = `
          <i data-lucide="lightbulb" class="w-4 h-4 text-goldStar shrink-0 mt-0.5"></i>
          <span><strong class="text-white">Friendly Hint:</strong> ${formatMathHtml(q.hint)} Try another option!</span>
        `;
        refreshIcons(fb);
      }
    });
  });

  const nextBtn = container.querySelector('#quizNextBtn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      SFX.tap();
      if (!run) return;
      if (run.quizIdx < qList.length - 1) {
        run.quizIdx += 1;
      } else {
        run.stage = 4;
      }
      renderLevelStage();
    });
  }
}

function wireUnlockBackdrop() {
  if (unlockBackdropWired) return;
  const mod = document.getElementById('unlockModal');
  if (!mod) return;
  unlockBackdropWired = true;
  mod.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'unlockModal') {
      closeUnlockModal();
    }
  });
}

export function isUnlockModalOpen() {
  return unlockOpen;
}

export function closeUnlockModal(switchToTabKey = null) {
  unlockOpen = false;
  const mod = document.getElementById('unlockModal');
  if (mod) {
    mod.classList.add('hidden');
    mod.classList.remove('flex');
  }
  if (switchToTabKey && typeof playerHooks.onSwitchNav === 'function') {
    playerHooks.onSwitchNav(switchToTabKey);
  }
}

function showUnlockModal(reward) {
  if (!reward) return;
  wireUnlockBackdrop();
  unlockOpen = true;
  SFX.unlock();

  const mod = document.getElementById('unlockModal');
  const card = document.getElementById('unlockModalCard');
  if (!mod || !card) return;

  mod.classList.remove('hidden');
  mod.classList.add('flex');

  card.innerHTML = `
    <div class="w-16 h-16 rounded-3xl bg-gradient-to-br from-skyPop to-violetPop flex items-center justify-center mx-auto shadow-xl animate-float">
      <i data-lucide="${escapeHtml(reward.icon)}" class="w-8 h-8 text-white"></i>
    </div>
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-goldStar/20 text-goldStar font-mono text-[11px] font-bold">
      <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
      <span>Global Tool Unlocked</span>
    </span>
    <h3 class="font-display text-2xl font-bold text-white">${escapeHtml(reward.title)}</h3>
    <p class="text-sm text-slate-200 leading-relaxed">${escapeHtml(reward.desc)}</p>
    <div class="space-y-2 pt-1">
      <button id="unlockCheckItBtn" type="button" class="btn-game btn-gold w-full py-3.5 rounded-2xl font-display font-bold text-sm flex items-center justify-center gap-2">
        <span>Check It Out</span>
        <i data-lucide="arrow-right" class="w-4 h-4"></i>
      </button>
      <button id="unlockStayMapBtn" type="button" class="w-full py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition">
        Stay on Quest Map
      </button>
    </div>
  `;

  refreshIcons(card);

  const goBtn = card.querySelector('#unlockCheckItBtn');
  if (goBtn) {
    goBtn.addEventListener('click', () => {
      SFX.tap();
      closeUnlockModal(reward.key);
    });
  }

  const stayBtn = card.querySelector('#unlockStayMapBtn');
  if (stayBtn) {
    stayBtn.addEventListener('click', () => {
      SFX.tap();
      closeUnlockModal(null);
    });
  }
}

function renderStageVictory(container) {
  const lv = run.lv;
  const mod = run.mod;
  const result = recordLevelCompletion(
    lv.id,
    { labComplete: run.labComplete, hadMistake: run.hadMistake },
    mod.id
  );

  let scholarBonusStardust = 0;
  let scholarBonusXp = 0;
  if (run.scholarAced && !run.scholarAwarded) {
    run.scholarAwarded = true;
    awardBonusStardust(25, 25);
    scholarBonusStardust = 25;
    scholarBonusXp = 25;
  }

  const totalXpGain = result.xpGain + scholarBonusXp;
  const totalStardustGain = result.stardustGain + scholarBonusStardust;

  if (result.newFeatureUnlock) {
    run.pendingUnlockReward = result.newFeatureUnlock;
  }

  SFX.victory();

  if (result.shieldConsumed) {
    setTimeout(() => showToast('Orbital Streak Shield protected your daily streak!', 'info'), 400);
  }

  const earned = result.earned;
  const recentRuns = recordRecentRun(mod.id, {
    levelId: lv.id,
    title: lv.title,
    stars: earned,
    stardust: totalStardustGain,
    xp: totalXpGain
  });
  const hasNextLevel = result.wasFirstClear && lv.id < mod.levels.length;
  const burstKey = (state.equipped && state.equipped.burst) || 'gold';
  const burstClass = `victory-burst-ring victory-burst-${burstKey}`;

  // Collectible Persona Card comeback reward (toned down on Navigator, hidden on Scholar)
  const worldPersona = getPersonaForWorld(mod.id, lv.world);
  const personaUnlock = worldPersona ? unlockPersonaCard(worldPersona.id, 15) : { newlyUnlocked: false, stardustGain: 0 };
  const showVictoryCharacter =
    Boolean(worldPersona) &&
    (state.gradeLevel === 'explorer' || state.gradeLevel === 'voyager' || (state.gradeLevel === 'navigator' && personaUnlock.newlyUnlocked));
  if (personaUnlock.newlyUnlocked) {
    setTimeout(() => {
      SFX.unlock();
      showToast(`Collectible Persona Card: ${worldPersona.name} (+${personaUnlock.stardustGain} ✦)!`, 'unlock');
    }, 550);
  }

  container.innerHTML = `
    <div class="flex-1 flex flex-col justify-between p-6 text-center animate-slide-up">
      <div class="my-auto space-y-4">
        ${renderWorldVistaBanner(mod, {
          heightClass: 'h-24',
          badge: `${mod.name} · ${lv.worldName}`,
          title: lv.title
        })}
        <div class="flex items-center justify-center pt-1">
          <div class="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-full ${burstClass}">
            ${[1, 2, 3].map((s) => `
              <div class="${s === 2 ? '-translate-y-3 scale-125' : ''} ${earned >= s ? 'animate-spring' : 'opacity-25'}" style="animation-delay:${(s - 1) * 90}ms">
                <i data-lucide="star" class="w-12 h-12 ${earned >= s ? 'text-goldStar fill-goldStar' : 'text-slate-600'}"></i>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="space-y-2">
          <div class="flex items-center justify-center gap-2 flex-wrap">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-mintPop/15 border border-mintPop/35 font-mono text-xs font-bold text-mintPop tabular-nums">
              <span id="victoryXpNum">+${totalXpGain} XP</span>
            </span>
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violetPop/20 border border-violetPop/40 font-mono text-xs font-bold text-violet-200 tabular-nums">
              <i data-lucide="gem" class="w-3.5 h-3.5 text-violetPop"></i>
              <span id="victoryDustNum">+${totalStardustGain} Stardust</span>
            </span>
          </div>
          <h2 class="font-display text-3xl font-bold text-white">
            ${earned === 3 ? '3-Star Mastery!' : earned === 2 ? 'Great Job!' : `${escapeHtml(mod.moonLabel)} Cleared!`}
          </h2>
          ${hasNextLevel ? `
            <p class="text-sm text-skyPop font-semibold inline-flex items-center justify-center gap-1.5">
              <i data-lucide="unlock" class="w-4 h-4"></i>
              <span>${escapeHtml(mod.moonLabel)} ${lv.id + 1} is now unlocked on your Star Chart!</span>
            </p>
          ` : ''}
        </div>

        ${showVictoryCharacter ? `
          <div class="text-left space-y-2 animate-spring">
            <div class="flex items-center justify-between gap-2 px-1">
              <span class="font-mono text-[10px] font-bold uppercase tracking-wider" style="color:${worldPersona.accent};">
                ${personaUnlock.newlyUnlocked ? `New Persona Card Collected! (+${personaUnlock.stardustGain} ✦)` : `${escapeHtml(worldPersona.name)} Salutes You!`}
              </span>
            </div>
            <div class="p-3 rounded-2xl bg-night/80 border border-white/10 text-xs text-slate-200 italic">
              &ldquo;${escapeHtml(worldPersona.victoryLine)}&rdquo;
            </div>
            ${renderCollectiblePersonaCard(worldPersona, true)}
          </div>
        ` : ''}

        ${Array.isArray(result.newSecrets) && result.newSecrets.length > 0 ? `
          <div class="space-y-2">
            ${result.newSecrets.map((sec) => `
              <div class="p-3 rounded-2xl bg-violetPop/15 border border-violetPop/45 flex items-center gap-3 text-left animate-spring">
                <div class="w-9 h-9 rounded-xl bg-violetPop/25 text-violetPop flex items-center justify-center shrink-0">
                  <i data-lucide="${escapeHtml(sec.icon)}" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <p class="font-mono text-[10px] font-bold text-violet-200 uppercase">Hidden Secret Unlocked! (+${sec.reward} ✦)</p>
                  <p class="font-display font-bold text-sm text-white truncate">${escapeHtml(sec.title)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="p-4 rounded-2xl bg-surface border border-white/10 text-left space-y-2.5 text-xs">
          <div class="flex items-center justify-between gap-2">
            <span class="${run.labComplete ? 'text-white font-medium' : 'text-slate-400'}">3D Mission Completed</span>
            <span class="inline-flex items-center gap-1 font-bold ${run.labComplete ? 'text-goldStar' : 'text-slate-400'}">
              <i data-lucide="${run.labComplete ? 'star' : 'rotate-ccw'}" class="w-3.5 h-3.5 ${run.labComplete ? 'fill-current' : ''}"></i>
              <span>${run.labComplete ? 'Earned' : 'Replay'}</span>
            </span>
          </div>
          <div class="flex items-center justify-between gap-2">
            <span class="text-white font-medium">Pain-Free Check-In Passed</span>
            <span class="inline-flex items-center gap-1 font-bold text-goldStar">
              <i data-lucide="star" class="w-3.5 h-3.5 fill-current"></i>
              <span>Earned</span>
            </span>
          </div>
          <div class="flex items-center justify-between gap-2">
            <span class="${!run.hadMistake && run.labComplete ? 'text-white font-medium' : 'text-slate-400'}">First-Try Intuition Crown</span>
            <span class="inline-flex items-center gap-1 font-bold ${!run.hadMistake && run.labComplete ? 'text-goldStar' : 'text-slate-400'}">
              <i data-lucide="${!run.hadMistake && run.labComplete ? 'star' : 'rotate-ccw'}" class="w-3.5 h-3.5 ${!run.hadMistake && run.labComplete ? 'fill-current' : ''}"></i>
              <span>${!run.hadMistake && run.labComplete ? 'Earned' : 'Replay'}</span>
            </span>
          </div>
          ${run.scholarAced ? `
            <div class="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
              <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
                <i data-lucide="graduation-cap" class="w-3.5 h-3.5"></i>
                <span>Scholar Honors Extension</span>
              </span>
              <span class="inline-flex items-center gap-1 font-mono font-bold text-goldStar tabular-nums">
                <span>+25 ✦</span>
              </span>
            </div>
          ` : ''}
          ${recentRuns.length > 1 ? `
            <div class="pt-2.5 border-t border-white/10 space-y-1.5">
              <div class="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400">
                <span>Recent Runs (Last ${recentRuns.length})</span>
                <span>Stars</span>
              </div>
              <div class="flex items-center gap-1.5 flex-wrap">
                ${recentRuns.map((r, i) => `
                  <span class="px-2 py-1 rounded-lg bg-night border ${i === 0 ? 'border-skyPop/45 text-white' : 'border-white/10 text-slate-300'} font-mono text-[10px] tabular-nums">
                    M${r.levelId} · ${'★'.repeat(r.stars)}${'☆'.repeat(3 - r.stars)}
                  </span>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>

      <div class="space-y-2.5 pt-4">
        <button id="victoryContinueBtn" type="button" class="btn-game btn-cyan w-full py-4 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2">
          <span>Continue on Star Chart</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
        <button id="victoryArcadeBtn" type="button" class="btn-game btn-gold w-full py-3.5 rounded-2xl font-display font-bold text-sm flex items-center justify-center gap-2">
          <i data-lucide="zap" class="w-4 h-4"></i>
          <span>Play 20s Star-Core Blitz Bonus!</span>
        </button>
        ${earned < 3 ? `
          <button id="victoryReplayBtn" type="button" class="btn-game btn-slate w-full py-3 rounded-2xl font-display font-bold text-sm flex items-center justify-center gap-2">
            <i data-lucide="rotate-ccw" class="w-4 h-4 text-goldStar"></i>
            <span>Replay for 3 Stars</span>
          </button>
        ` : ''}
      </div>
    </div>
  `;

  refreshIcons(container);
  if (typeof playerHooks.onChromeSync === 'function') playerHooks.onChromeSync();

  const vXpEl = container.querySelector('#victoryXpNum');
  const vDustEl = container.querySelector('#victoryDustNum');
  if (vXpEl) tweenNumber(vXpEl, totalXpGain, { from: 0, duration: 540, format: (n) => `+${n} XP` });
  if (vDustEl) tweenNumber(vDustEl, totalStardustGain, { from: 0, duration: 580, format: (n) => `+${n} Stardust` });
  if (earned >= 2) {
    burstAt(container.querySelector('.victory-burst-ring'), {
      count: earned === 3 ? 28 : 16,
      distance: 100,
      colors: ['#FDE68A', '#38BDF8', '#34D399', '#F472B6']
    });
    launchCelebrationFireworks({ bursts: earned === 3 ? 5 : 3 });
  }

  const arcadeBtn = container.querySelector('#victoryArcadeBtn');
  if (arcadeBtn) {
    arcadeBtn.addEventListener('click', () => {
      SFX.launch();
      const launchFn = playerHooks.onStartArcade;
      exitLevel();
      if (typeof launchFn === 'function') launchFn();
    });
  }

  const contBtn = container.querySelector('#victoryContinueBtn');
  if (contBtn) {
    contBtn.addEventListener('click', () => {
      exitLevel();
    });
  }

  const replayBtn = container.querySelector('#victoryReplayBtn');
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      SFX.tap();
      const pending = run ? run.pendingUnlockReward : null;
      const id = lv.id;
      const hooks = playerHooks;
      startLevel(id, hooks);
      if (pending && run) {
        run.pendingUnlockReward = pending;
      }
    });
  }
}

function renderLevelStage() {
  disposeActiveSim();
  if (!run) return;

  const lv = run.lv;
  const mod = run.mod;
  const titleEl = document.getElementById('lvlTopTitle');
  const stageEl = document.getElementById('lvlTopStage');
  const barEl = document.getElementById('lvlProgressBar');
  const body = document.getElementById('levelBody');

  if (titleEl) titleEl.textContent = `${mod.moonLabel} ${lv.id} · ${lv.title}`;
  syncNovaHeaderButton();

  if (!body) return;

  const swapNow = () => {
    if (!run) return;
    body.scrollTop = 0;
    if (run.stage === 0) {
      if (stageEl) stageEl.textContent = 'World Briefing';
      if (barEl) barEl.style.width = '12%';
      renderStageIntro(body);
    } else if (run.stage === 1) {
      if (stageEl) stageEl.textContent = '1 / 3 · See It';
      if (barEl) barEl.style.width = '33%';
      renderStageComic(body);
    } else if (run.stage === 2) {
      if (stageEl) stageEl.textContent = `2 / 3 · ${mod.stage2Title}`;
      if (barEl) barEl.style.width = '66%';
      renderStage3DLab(body);
    } else if (run.stage === 3) {
      if (stageEl) stageEl.textContent = '3 / 3 · Nail It';
      if (barEl) barEl.style.width = '90%';
      renderStageQuiz(body);
    } else {
      if (stageEl) stageEl.textContent = 'Complete';
      if (barEl) barEl.style.width = '100%';
      renderStageVictory(body);
    }
  };

  const hasContent = body.childElementCount > 0;
  if (hasContent && !prefersReducedMotion()) {
    body.classList.add('stage-out');
    window.setTimeout(() => {
      swapNow();
      window.requestAnimationFrame(() => body.classList.remove('stage-out'));
    }, 115);
  } else {
    body.classList.remove('stage-out');
    swapNow();
  }
}

export function startLevel(levelId, hooks = {}) {
  const mod = getActiveModule();
  if (!mod || !Array.isArray(mod.levels)) return;
  const lv = mod.levels.find((x) => x.id === Number(levelId));
  if (!lv) return;

  wireNovaHeaderButton();
  playerHooks = hooks || {};
  closeNovaHintDrawer();
  disposeActiveSim();

  const worldPersona = getPersonaForWorld(mod.id, lv.world);
  const introBeats = getDialogueBeatsForGrade(worldPersona, state.gradeLevel);
  const introKey = `${mod.id}-w${lv.world}`;
  const shouldPlayIntro = introBeats.length > 0 && !hasSeenWorldIntro(introKey);

  run = {
    mod,
    lv,
    stage: shouldPlayIntro ? 0 : 1,
    introIdx: 0,
    comicIdx: 0,
    stage1View: state.easyMode ? '3d' : 'story',
    explainerExploded: false,
    explainerSpin: true,
    explainerHotspots: true,
    activeHotspotIdx: -1,
    discoveredHotspots: new Set(),
    coreChestClaimed: isCoreChestClaimed(`${mod.id}:${lv.id}`),
    deepDiveOpen: false,
    labComplete: false,
    quizIdx: 0,
    quizCombo: 0,
    hadMistake: false,
    scholarAced: false,
    scholarMistake: false,
    scholarAwarded: false,
    answeredCurrent: false,
    beaconUsedOnCurrent: false,
    countedTimeMachine: false,
    liveStatus: `${lv.title} 3D Scene`,
    pendingUnlockReward: null
  };

  const el = document.getElementById('levelPlayer');
  if (el) {
    el.classList.remove('hidden');
    el.classList.add('flex');
  }

  renderLevelStage();
}

export function exitLevel(options = {}) {
  const pendingReward = run && !options.suppressUnlock ? run.pendingUnlockReward : null;

  SFX.tap();
  closeNovaHintDrawer();
  disposeActiveSim();

  const el = document.getElementById('levelPlayer');
  if (el) {
    el.classList.add('hidden');
    el.classList.remove('flex');
  }

  const body = document.getElementById('levelBody');
  if (body) body.innerHTML = '';

  run = null;
  syncNovaHeaderButton();

  if (typeof playerHooks.onExit === 'function') {
    playerHooks.onExit();
  }

  if (pendingReward) {
    showUnlockModal(pendingReward);
  }
}

export function isLevelActive() {
  return Boolean(run);
}

export function syncEasyModeInPlayer() {
  if (!run) return;
  run.stage1View = state.easyMode ? '3d' : 'story';
  if (run.stage === 1 || run.stage === 3) {
    renderLevelStage();
  }
}

export function handleLevelBack() {
  if (unlockOpen) {
    closeUnlockModal(null);
    return true;
  }
  if (!run) return false;
  if (run.stage === 1 && run.comicIdx > 0) {
    SFX.tap();
    run.comicIdx -= 1;
    renderLevelStage();
    return true;
  }
  exitLevel();
  return true;
}
