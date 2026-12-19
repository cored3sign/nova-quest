import { GRADE_BANDS } from '../engine/gradeBands.js';
import { getActiveModule } from '../modules/registry.js';
import {
  state,
  saveState,
  resetState,
  setGradeLevel,
  setEasyMode,
  recordEcoOrSafe3DUse,
  exportProgressCode,
  importProgressCode
} from '../engine/state.js';
import { PlatformBridge } from '../engine/platformBridge.js';
import { resetRendererProbe } from '../engine/renderer3d.js';
import { applyMotionPreference } from '../engine/gameFeel.js';
import { SFX } from '../engine/sfx.js';
import { refreshIcons } from './icons.js';
import { showToast } from './toast.js';

let settingsOpen = false;
let settingsHooks = {};
let confirmResetStep = false;
let showKeyPlain = false;
let syncPanelOpen = false;
let exportedPreviewCode = '';
let syncFeedback = null;
let backdropWired = false;

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

async function copyTextSafe(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {}
  }

  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return Boolean(ok);
  } catch (_) {
    return false;
  }
}

function wireBackdrop() {
  if (backdropWired) return;
  const mod = document.getElementById('settingsModal');
  if (!mod) return;
  backdropWired = true;
  mod.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'settingsModal') {
      closeSettings();
    }
  });
}

function renderSettingsCard() {
  const card = document.getElementById('settingsCard');
  if (!card) return;

  const activeMod = getActiveModule();
  const currentKey = PlatformBridge.getApiKey();
  const hasKey = Boolean(currentKey);
  const platformLabel =
    PlatformBridge.platform === 'macos'
      ? 'macOS Native App'
      : PlatformBridge.platform === 'android'
        ? 'Android App'
        : 'Web App';

  card.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <i data-lucide="sliders-horizontal" class="w-4 h-4 text-skyPop"></i>
        <h3 class="font-display text-xl font-bold text-white">Settings</h3>
      </div>
      <button id="settingsCloseBtn" type="button" aria-label="Close Settings" class="w-11 h-11 rounded-xl bg-night border border-white/10 text-slate-300 hover:text-white flex items-center justify-center transition">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>

    <div class="space-y-2.5 text-sm">
      <div class="p-3.5 rounded-2xl bg-night border border-white/10 space-y-2.5">
        <div class="flex items-center gap-2 text-white font-medium">
          <i data-lucide="graduation-cap" class="w-4 h-4 text-skyPop shrink-0"></i>
          <span>Grade Level Band</span>
        </div>
        <div class="grid grid-cols-2 gap-1.5">
          ${GRADE_BANDS.map((b) => {
            const active = state.gradeLevel === b.id;
            return `
              <button
                type="button"
                data-set-grade="${b.id}"
                aria-pressed="${active ? 'true' : 'false'}"
                class="p-2.5 rounded-xl border text-left transition ${
                  active ? 'bg-skyPop/15 border-skyPop text-white' : 'bg-surface border-white/10 text-slate-300 hover:border-white/25'
                }"
              >
                <p class="font-display font-bold text-xs text-white leading-tight">${escapeHtml(b.label)}</p>
                <p class="font-mono text-[10px] text-slate-300 mt-0.5">${escapeHtml(b.grades)}</p>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <button id="setEasyModeBtn" type="button" aria-pressed="${state.easyMode ? 'true' : 'false'}" class="w-full p-3.5 rounded-2xl bg-night border ${state.easyMode ? 'border-mintPop/45' : 'border-white/10'} flex items-center justify-between gap-3 text-left hover:border-mintPop/40 transition">
        <div class="flex items-center gap-3 min-w-0">
          <i data-lucide="sparkles" class="w-4 h-4 ${state.easyMode ? 'text-mintPop' : 'text-slate-400'} shrink-0"></i>
          <div class="min-w-0">
            <span class="font-medium text-white block">Easy / Play Mode</span>
            <span class="text-[11px] text-slate-300 block">Less reading, more 3D play &amp; free visual clues</span>
          </div>
        </div>
        <span class="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold shrink-0 ${
          state.easyMode ? 'bg-mintPop/20 text-mintPop' : 'bg-slate-700 text-slate-300'
        }">${state.easyMode ? 'ON' : 'OFF'}</span>
      </button>

      ${activeMod ? `
        <button id="setRetakeBaselineBtn" type="button" class="w-full p-3.5 rounded-2xl bg-night border border-violetPop/35 hover:border-violetPop/60 flex items-center justify-between gap-3 text-left transition">
          <div class="flex items-center gap-3 min-w-0">
            <i data-lucide="telescope" class="w-4 h-4 text-violetPop shrink-0"></i>
            <div class="min-w-0">
              <span class="font-medium text-white block">Star Chart Calibration</span>
              <span class="text-[11px] text-slate-300 block">Retake ${escapeHtml(activeMod.name)} 60s baseline check</span>
            </div>
          </div>
          <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400 shrink-0"></i>
        </button>
      ` : ''}

      <div class="p-3.5 rounded-2xl bg-night border border-white/10 space-y-2">
        <div class="flex items-center gap-2 text-white font-medium mb-1">
          <i data-lucide="music" class="w-4 h-4 text-skyPop shrink-0"></i>
          <span>Audio &amp; Cosmic Soundtrack</span>
        </div>

        <button id="setSoundBtn" type="button" aria-pressed="${state.sound ? 'true' : 'false'}" class="w-full p-2.5 rounded-xl bg-surface border border-white/10 flex items-center justify-between gap-3 text-left hover:border-white/20 transition">
          <div class="flex items-center gap-2.5 min-w-0">
            <i data-lucide="${state.sound ? 'volume-2' : 'volume-x'}" class="w-4 h-4 ${state.sound ? 'text-mintPop' : 'text-slate-400'} shrink-0"></i>
            <div class="min-w-0">
              <span class="font-medium text-white text-xs block">Game Sound FX</span>
              <span class="text-[10px] text-slate-300 block">Taps, warps, probe sonar &amp; star chimes</span>
            </div>
          </div>
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold shrink-0 ${
            state.sound ? 'bg-mintPop/20 text-mintPop' : 'bg-slate-700 text-slate-300'
          }">${state.sound ? 'ON' : 'OFF'}</span>
        </button>

        <button id="setMusicBtn" type="button" aria-pressed="${state.music ? 'true' : 'false'}" class="w-full p-2.5 rounded-xl bg-surface border border-white/10 flex items-center justify-between gap-3 text-left hover:border-white/20 transition">
          <div class="flex items-center gap-2.5 min-w-0">
            <i data-lucide="music" class="w-4 h-4 ${state.music ? 'text-skyPop' : 'text-slate-400'} shrink-0"></i>
            <div class="min-w-0">
              <span class="font-medium text-white text-xs block">Cosmic Synth Music</span>
              <span class="text-[10px] text-slate-300 block">Gentle MIDI arpeggios harmonized per world</span>
            </div>
          </div>
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold shrink-0 ${
            state.music ? 'bg-skyPop/20 text-skyPop' : 'bg-slate-700 text-slate-300'
          }">${state.music ? 'ON' : 'OFF'}</span>
        </button>

        <button id="setAmbientBtn" type="button" aria-pressed="${state.ambient ? 'true' : 'false'}" class="w-full p-2.5 rounded-xl bg-surface border border-white/10 flex items-center justify-between gap-3 text-left hover:border-white/20 transition">
          <div class="flex items-center gap-2.5 min-w-0">
            <i data-lucide="radio" class="w-4 h-4 ${state.ambient ? 'text-violetPop' : 'text-slate-400'} shrink-0"></i>
            <div class="min-w-0">
              <span class="font-medium text-white text-xs block">Ambient Space Hum</span>
              <span class="text-[10px] text-slate-300 block">Soft background starship atmosphere</span>
            </div>
          </div>
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold shrink-0 ${
            state.ambient ? 'bg-violetPop/20 text-violetPop' : 'bg-slate-700 text-slate-300'
          }">${state.ambient ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      <button id="setEcoBtn" type="button" aria-pressed="${state.ecoMode ? 'true' : 'false'}" class="w-full p-3.5 rounded-2xl bg-night border border-white/10 flex items-center justify-between gap-3 text-left hover:border-white/20 transition">
        <div class="flex items-center gap-3 min-w-0">
          <i data-lucide="leaf" class="w-4 h-4 ${state.ecoMode ? 'text-mintPop' : 'text-slate-400'} shrink-0"></i>
          <div class="min-w-0">
            <span class="font-medium text-white block">Eco 30fps Mode</span>
            <span class="text-[11px] text-slate-300 block">Saves battery and keeps fans quiet</span>
          </div>
        </div>
        <span class="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold shrink-0 ${
          state.ecoMode ? 'bg-mintPop/20 text-mintPop' : 'bg-slate-700 text-slate-300'
        }">${state.ecoMode ? 'ON' : 'OFF'}</span>
      </button>

      <button id="setSafe3DBtn" type="button" aria-pressed="${state.forceSafe3D ? 'true' : 'false'}" class="w-full p-3.5 rounded-2xl bg-night border border-white/10 flex items-center justify-between gap-3 text-left hover:border-white/20 transition">
        <div class="flex items-center gap-3 min-w-0">
          <i data-lucide="layers" class="w-4 h-4 ${state.forceSafe3D ? 'text-amber-300' : 'text-slate-400'} shrink-0"></i>
          <div class="min-w-0">
            <span class="font-medium text-white block">Force Safe 3D Mode</span>
            <span class="text-[11px] text-slate-300 block">Use software Canvas 2D renderer</span>
          </div>
        </div>
        <span class="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold shrink-0 ${
          state.forceSafe3D ? 'bg-amber-400/20 text-amber-300' : 'bg-slate-700 text-slate-300'
        }">${state.forceSafe3D ? 'ON' : 'OFF'}</span>
      </button>

      <button id="setReduceMotionBtn" type="button" aria-pressed="${state.reduceMotion ? 'true' : 'false'}" class="w-full p-3.5 rounded-2xl bg-night border border-white/10 flex items-center justify-between gap-3 text-left hover:border-white/20 transition">
        <div class="flex items-center gap-3 min-w-0">
          <i data-lucide="eye" class="w-4 h-4 ${state.reduceMotion ? 'text-skyPop' : 'text-slate-400'} shrink-0"></i>
          <div class="min-w-0">
            <span class="font-medium text-white block">Reduce Motion</span>
            <span class="text-[11px] text-slate-300 block">Calm bursts, drift, and warp transitions</span>
          </div>
        </div>
        <span class="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold shrink-0 ${
          state.reduceMotion ? 'bg-skyPop/20 text-skyPop' : 'bg-slate-700 text-slate-300'
        }">${state.reduceMotion ? 'ON' : 'OFF'}</span>
      </button>

      <button id="setSandboxBtn" type="button" aria-pressed="${state.sandboxAll ? 'true' : 'false'}" class="w-full p-3.5 rounded-2xl bg-night border border-white/10 flex items-center justify-between gap-3 text-left hover:border-white/20 transition">
        <div class="flex items-center gap-3 min-w-0">
          <i data-lucide="compass" class="w-4 h-4 ${state.sandboxAll ? 'text-skyPop' : 'text-slate-400'} shrink-0"></i>
          <div class="min-w-0">
            <span class="font-medium text-white block">Free Explore Mode</span>
            <span class="text-[11px] text-slate-300 block">Unlock all moons &amp; tools across all systems</span>
          </div>
        </div>
        <span class="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold shrink-0 ${
          state.sandboxAll ? 'bg-skyPop/20 text-skyPop' : 'bg-slate-700 text-slate-300'
        }">${state.sandboxAll ? 'ON' : 'OFF'}</span>
      </button>

      <div class="p-3.5 rounded-2xl bg-night border border-white/10 space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 text-white font-medium">
            <i data-lucide="key-round" class="w-4 h-4 text-violetPop shrink-0"></i>
            <span>Gemini API Key (Optional)</span>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
            hasKey ? 'bg-mintPop/20 text-mintPop' : 'bg-skyPop/15 text-skyPop'
          }">${hasKey ? 'Live AI' : 'Offline Tutor'}</span>
        </div>
        <p class="text-[11px] text-slate-300 leading-snug">
          Stored locally on this device only. Without a key, Coach Nova runs 100% offline.
        </p>
        <div class="flex gap-1.5">
          <input
            id="setApiKeyInput"
            type="${showKeyPlain ? 'text' : 'password'}"
            value="${escapeHtml(currentKey)}"
            placeholder="AIza..."
            autocomplete="off"
            spellcheck="false"
            class="flex-1 min-w-0 bg-surface border border-white/15 rounded-xl px-3 py-2 text-xs font-mono text-white placeholder-slate-400 focus:outline-none focus:border-violetPop"
          />
          <button id="setApiKeyEyeBtn" type="button" aria-label="Toggle API key visibility" class="w-11 h-11 rounded-xl bg-surface border border-white/15 text-slate-300 hover:text-white flex items-center justify-center shrink-0">
            <i data-lucide="${showKeyPlain ? 'eye-off' : 'eye'}" class="w-4 h-4"></i>
          </button>
        </div>
        <div class="flex gap-2">
          <button id="setApiKeySaveBtn" type="button" class="btn-game btn-violet flex-1 py-2 rounded-xl font-display font-bold text-xs">
            Save Key
          </button>
          <button id="setApiKeyClearBtn" type="button" class="btn-game btn-slate px-3.5 py-2 rounded-xl font-display font-bold text-xs" ${hasKey ? '' : 'disabled'}>
            Clear
          </button>
        </div>
      </div>

      <div class="p-3.5 rounded-2xl bg-night border border-white/10 space-y-2.5">
        <button id="setSyncToggleBtn" type="button" aria-expanded="${syncPanelOpen ? 'true' : 'false'}" class="w-full flex items-center justify-between gap-2 text-left">
          <div class="flex items-center gap-2 text-white font-medium">
            <i data-lucide="arrow-left-right" class="w-4 h-4 text-skyPop shrink-0"></i>
            <span>Cross-Device Sync</span>
          </div>
          <i data-lucide="chevron-down" class="w-4 h-4 text-slate-300 transition-transform ${syncPanelOpen ? 'rotate-180' : ''}"></i>
        </button>

        ${syncPanelOpen ? `
          <div class="space-y-2.5 pt-1 animate-fade-in">
            <p class="text-[11px] text-slate-300 leading-snug">
              Move your stars, Stardust, themes, and streaks between Mac and Android.
            </p>
            <button id="setExportBtn" type="button" class="btn-game btn-cyan w-full py-2.5 rounded-xl font-display font-bold text-xs flex items-center justify-center gap-1.5">
              <i data-lucide="copy" class="w-3.5 h-3.5"></i>
              <span>Copy Export Code</span>
            </button>

            ${exportedPreviewCode ? `
              <textarea readonly rows="2" aria-label="Exported Nova Quest sync code" class="w-full bg-surface border border-skyPop/30 rounded-xl p-2 text-[10px] font-mono text-skyPop select-all focus:border-skyPop">${escapeHtml(exportedPreviewCode)}</textarea>
            ` : ''}

            <div class="space-y-2 pt-1 border-t border-white/10">
              <textarea
                id="setImportTextarea"
                rows="2"
                placeholder="Paste NOVA3:... or KINETIC2:... sync code"
                class="w-full bg-surface border border-white/15 rounded-xl p-2.5 text-xs font-mono text-white placeholder-slate-400 focus:outline-none focus:border-skyPop"
              ></textarea>
              <button id="setImportBtn" type="button" class="btn-game btn-mint w-full py-2.5 rounded-xl font-display font-bold text-xs flex items-center justify-center gap-1.5">
                <i data-lucide="download" class="w-3.5 h-3.5"></i>
                <span>Import Progress</span>
              </button>
              ${syncFeedback ? `
                <p class="text-[11px] leading-snug ${syncFeedback.ok ? 'text-mintPop' : 'text-coralPop'}">
                  ${escapeHtml(syncFeedback.msg)}
                </p>
              ` : ''}
            </div>
          </div>
        ` : ''}
      </div>

      <div class="pt-1 space-y-2">
        <button id="setResetBtn" type="button" class="w-full p-3.5 rounded-2xl border flex items-center justify-center gap-2 font-semibold text-xs transition ${
          confirmResetStep
            ? 'btn-game btn-coral border-coralPop'
            : 'bg-coralPop/10 text-coralPop border-coralPop/35 hover:bg-coralPop/15'
        }">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
          <span>${confirmResetStep ? 'Tap Again to Confirm Full Reset' : 'Reset Progress & Replay Onboarding'}</span>
        </button>
        ${confirmResetStep ? `
          <button id="setResetCancelBtn" type="button" class="w-full py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition">
            Cancel Reset
          </button>
        ` : ''}
      </div>
    </div>

    <div class="pt-1 flex items-center justify-between text-[11px] font-mono text-slate-400">
      <span>${escapeHtml(platformLabel)}</span>
      <span>Nova Quest v6.0.0</span>
    </div>
  `;

  refreshIcons(card);

  const closeBtn = card.querySelector('#settingsCloseBtn');
  if (closeBtn) closeBtn.addEventListener('click', () => { SFX.tap(); closeSettings(); });

  card.querySelectorAll('[data-set-grade]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-set-grade');
      if (!id || id === state.gradeLevel) return;
      SFX.tap();
      setGradeLevel(id);
      renderSettingsCard();
      if (typeof settingsHooks.onStateChange === 'function') settingsHooks.onStateChange();
      showToast('Grade band updated across lessons & Coach Nova', 'info');
    });
  });

  const baselineBtn = card.querySelector('#setRetakeBaselineBtn');
  if (baselineBtn) {
    baselineBtn.addEventListener('click', () => {
      SFX.tap();
      closeSettings();
      if (typeof settingsHooks.onStartBaseline === 'function') settingsHooks.onStartBaseline();
    });
  }

  const soundBtn = card.querySelector('#setSoundBtn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      state.sound = !state.sound;
      saveState();
      if (state.sound) SFX.tap();
      renderSettingsCard();
    });
  }

  const musicBtn = card.querySelector('#setMusicBtn');
  if (musicBtn) {
    musicBtn.addEventListener('click', () => {
      state.music = !state.music;
      saveState();
      SFX.tap();
      SFX.syncAudio();
      renderSettingsCard();
    });
  }

  const ambientBtn = card.querySelector('#setAmbientBtn');
  if (ambientBtn) {
    ambientBtn.addEventListener('click', () => {
      state.ambient = !state.ambient;
      saveState();
      SFX.tap();
      SFX.syncAudio();
      renderSettingsCard();
    });
  }

  const easyModeBtn = card.querySelector('#setEasyModeBtn');
  if (easyModeBtn) {
    easyModeBtn.addEventListener('click', () => {
      SFX.tap();
      setEasyMode(!state.easyMode);
      showToast(
        state.easyMode
          ? 'Easy / Play Mode ON — 3D explainers & visual clues active!'
          : 'Standard Explorer Mode restored',
        state.easyMode ? 'success' : 'info'
      );
      renderSettingsCard();
      if (typeof settingsHooks.onEasyModeChange === 'function') settingsHooks.onEasyModeChange(state.easyMode);
      if (typeof settingsHooks.onStateChange === 'function') settingsHooks.onStateChange();
    });
  }

  const ecoBtn = card.querySelector('#setEcoBtn');
  if (ecoBtn) {
    ecoBtn.addEventListener('click', () => {
      SFX.tap();
      state.ecoMode = !state.ecoMode;
      PlatformBridge.setEcoMode(state.ecoMode);
      saveState();
      if (state.ecoMode) {
        const secrets = recordEcoOrSafe3DUse();
        if (secrets.length > 0) {
          SFX.unlock();
          showToast(`Secret Unlocked: ${secrets[0].title} (+${secrets[0].reward} Stardust)`, 'unlock');
        } else {
          showToast('Eco 30fps Mode enabled', 'info');
        }
      } else {
        showToast('Standard 60fps rendering restored', 'info');
      }
      renderSettingsCard();
      if (typeof settingsHooks.onStateChange === 'function') settingsHooks.onStateChange();
    });
  }

  const safeBtn = card.querySelector('#setSafe3DBtn');
  if (safeBtn) {
    safeBtn.addEventListener('click', () => {
      SFX.tap();
      state.forceSafe3D = !state.forceSafe3D;
      PlatformBridge.setSafe3DForced(state.forceSafe3D);
      resetRendererProbe();
      saveState();
      if (state.forceSafe3D) {
        const secrets = recordEcoOrSafe3DUse();
        if (secrets.length > 0) {
          SFX.unlock();
          showToast(`Secret Unlocked: ${secrets[0].title} (+${secrets[0].reward} Stardust)`, 'unlock');
        } else {
          showToast('Safe 3D Canvas2D Mode enabled', 'info');
        }
      } else {
        showToast('Hardware WebGL 3D restored', 'info');
      }
      renderSettingsCard();
      if (typeof settingsHooks.onStateChange === 'function') settingsHooks.onStateChange();
    });
  }

  const reduceMotionBtn = card.querySelector('#setReduceMotionBtn');
  if (reduceMotionBtn) {
    reduceMotionBtn.addEventListener('click', () => {
      SFX.tap();
      state.reduceMotion = !state.reduceMotion;
      applyMotionPreference();
      saveState();
      showToast(state.reduceMotion ? 'Reduce Motion enabled' : 'Full motion restored', 'info');
      renderSettingsCard();
      if (typeof settingsHooks.onStateChange === 'function') settingsHooks.onStateChange();
    });
  }

  const sandboxBtn = card.querySelector('#setSandboxBtn');
  if (sandboxBtn) {
    sandboxBtn.addEventListener('click', () => {
      SFX.tap();
      state.sandboxAll = !state.sandboxAll;
      saveState();
      renderSettingsCard();
      if (typeof settingsHooks.onStateChange === 'function') settingsHooks.onStateChange();
      showToast(state.sandboxAll ? 'Free Explore Mode ON — all moons open' : 'Progressive 3-Star Mode active', 'info');
    });
  }

  const eyeBtn = card.querySelector('#setApiKeyEyeBtn');
  if (eyeBtn) {
    eyeBtn.addEventListener('click', () => {
      SFX.tap();
      showKeyPlain = !showKeyPlain;
      renderSettingsCard();
    });
  }

  const saveKeyBtn = card.querySelector('#setApiKeySaveBtn');
  if (saveKeyBtn) {
    saveKeyBtn.addEventListener('click', () => {
      const inp = card.querySelector('#setApiKeyInput');
      const val = inp ? inp.value.trim() : '';
      PlatformBridge.setApiKey(val);
      SFX.correct();
      renderSettingsCard();
      if (typeof settingsHooks.onStateChange === 'function') settingsHooks.onStateChange();
      showToast(val ? 'Gemini key saved — Coach Nova Live AI active' : 'Key cleared — Offline Tutor active', 'success');
    });
  }

  const clearKeyBtn = card.querySelector('#setApiKeyClearBtn');
  if (clearKeyBtn) {
    clearKeyBtn.addEventListener('click', () => {
      SFX.tap();
      PlatformBridge.setApiKey('');
      renderSettingsCard();
      if (typeof settingsHooks.onStateChange === 'function') settingsHooks.onStateChange();
      showToast('API key removed — Offline Tutor active', 'info');
    });
  }

  const syncToggle = card.querySelector('#setSyncToggleBtn');
  if (syncToggle) {
    syncToggle.addEventListener('click', () => {
      SFX.tap();
      syncPanelOpen = !syncPanelOpen;
      renderSettingsCard();
    });
  }

  const exportBtn = card.querySelector('#setExportBtn');
  if (exportBtn) {
    exportBtn.addEventListener('click', async () => {
      SFX.tap();
      const code = exportProgressCode();
      exportedPreviewCode = code;
      const copied = await copyTextSafe(code);
      syncFeedback = copied
        ? { ok: true, msg: 'Sync code copied! Paste it in Settings on your other device.' }
        : { ok: true, msg: 'Sync code generated below — tap and copy it manually.' };
      renderSettingsCard();
      showToast(copied ? 'Sync code copied to clipboard' : 'Sync code ready below', 'success');
    });
  }

  const importBtn = card.querySelector('#setImportBtn');
  if (importBtn) {
    importBtn.addEventListener('click', () => {
      const ta = card.querySelector('#setImportTextarea');
      const code = ta ? ta.value : '';
      const res = importProgressCode(code);
      if (res.ok) {
        SFX.victory();
        syncFeedback = { ok: true, msg: `Imported successfully! Restored ${res.starsCount} Stars.` };
        renderSettingsCard();
        if (typeof settingsHooks.onStateChange === 'function') settingsHooks.onStateChange();
        showToast(`Progress synced (${res.starsCount} Stars)`, 'success');
      } else {
        SFX.locked();
        syncFeedback = { ok: false, msg: res.error };
        renderSettingsCard();
      }
    });
  }

  const resetBtn = card.querySelector('#setResetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (!confirmResetStep) {
        SFX.locked();
        confirmResetStep = true;
        renderSettingsCard();
        return;
      }
      SFX.tap();
      confirmResetStep = false;
      resetState();
      closeSettings();
      if (typeof settingsHooks.onReset === 'function') {
        settingsHooks.onReset();
      }
    });
  }

  const cancelResetBtn = card.querySelector('#setResetCancelBtn');
  if (cancelResetBtn) {
    cancelResetBtn.addEventListener('click', () => {
      SFX.tap();
      confirmResetStep = false;
      renderSettingsCard();
    });
  }
}

export function isSettingsOpen() {
  return settingsOpen;
}

export function closeSettings() {
  settingsOpen = false;
  confirmResetStep = false;
  const mod = document.getElementById('settingsModal');
  if (mod) {
    mod.classList.add('hidden');
    mod.classList.remove('flex');
  }
}

export function openSettings(hooks = {}) {
  wireBackdrop();
  settingsHooks = hooks || {};
  confirmResetStep = false;
  syncFeedback = null;
  exportedPreviewCode = '';
  settingsOpen = true;

  SFX.tap();
  const mod = document.getElementById('settingsModal');
  if (mod) {
    mod.classList.remove('hidden');
    mod.classList.add('flex');
  }
  renderSettingsCard();
}
