import { MODULE_CATALOG, UNCHARTED_SYSTEMS } from '../modules/registry.js';
import { getProbeTransmission } from '../modules/probeTransmissions.js';
import { getGradeBand } from '../engine/gradeBands.js';
import { getSystemArchetype, renderMiniPlanetSvg } from '../engine/planetaryLore.js';
import { mountGalaxy3DBrowser } from './galaxy3dBrowser.js';
import {
  state,
  getModuleState,
  totalStars,
  maxStars,
  globalTotalStars,
  globalMaxStars,
  isSystemProbed,
  toggleProbedSystem,
  isProbeDecoded,
  recordProbeDecoded
} from '../engine/state.js';
import { SFX } from '../engine/sfx.js';
import { spawnFloatingReward, burstAt } from '../engine/gameFeel.js';
import { refreshIcons } from './icons.js';
import { showToast } from './toast.js';

let switcherOpen = false;
let switcherBackdropWired = false;
let switcherActions = {};
let activeSectorFilter = 'all';
let expandedProbeId = null;
let wrongAttemptsBySys = {};
let show3DPlanetaryView = true;
let active3DBrowser = null;

function dispose3DBrowser() {
  if (active3DBrowser) {
    try {
      active3DBrowser.dispose();
    } catch (_) {}
    active3DBrowser = null;
  }
}

const SECTOR_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'math', label: 'Math & Logic' },
  { id: 'science', label: 'Sciences' },
  { id: 'languages', label: 'Languages' },
  { id: 'culture', label: 'Culture & Ideas' },
  { id: 'arts', label: 'Arts, Mind & Making' }
];

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function matchesSectorFilter(sys, filterId) {
  if (!filterId || filterId === 'all') return true;
  const sector = String((sys && sys.sector) || '');
  if (filterId === 'math') return sector === 'Math & Logic';
  if (filterId === 'science') return sector === 'Sciences';
  if (filterId === 'languages') return sector === 'Languages';
  if (filterId === 'culture') return sector === 'Culture & Ideas';
  if (filterId === 'arts') return sector === 'Arts, Mind & Making';
  return true;
}

function wireBackdrop() {
  if (switcherBackdropWired) return;
  const ov = document.getElementById('cosmosSwitcherOverlay');
  if (!ov) return;
  switcherBackdropWired = true;
  ov.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'cosmosSwitcherOverlay') {
      closeCosmosSwitcher();
    }
  });
}

export function isCosmosSwitcherOpen() {
  return switcherOpen;
}

export function closeCosmosSwitcher() {
  switcherOpen = false;
  expandedProbeId = null;
  dispose3DBrowser();
  const ov = document.getElementById('cosmosSwitcherOverlay');
  if (!ov) return;
  ov.classList.add('hidden');
  ov.classList.remove('flex');
}

function syncHeaderAndChrome() {
  const stardustEl = document.getElementById('hdrStardust');
  if (stardustEl) {
    stardustEl.textContent = String(Number(state.stardust) || 0);
  }
  if (typeof switcherActions.onStateChange === 'function') {
    switcherActions.onStateChange();
  }
}

function renderProbeTransmissionPanel(sys, tx, decoded) {
  if (!tx || typeof tx !== 'object') return '';
  const riddle = tx.riddle && typeof tx.riddle === 'object' ? tx.riddle : null;
  const opts = riddle && Array.isArray(riddle.opts) ? riddle.opts : [];
  const triedWrong = Array.isArray(wrongAttemptsBySys[sys.id]) ? wrongAttemptsBySys[sys.id] : [];
  const showHintNow = !decoded && triedWrong.length > 0 && Boolean(riddle && riddle.hint);

  return `
    <div class="mt-2 p-3.5 rounded-2xl bg-surface border ${decoded ? 'border-mintPop/40' : 'border-skyPop/35'} space-y-3 animate-fade-in" data-probe-panel="${escapeHtml(sys.id)}">
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <span class="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-skyPop">
          <i data-lucide="radio" class="w-3.5 h-3.5 shrink-0"></i>
          <span>Incoming Probe Transmission</span>
        </span>
        ${decoded ? `
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-mintPop/15 border border-mintPop/40 text-mintPop font-mono text-[10px] font-bold tabular-nums">
            <i data-lucide="check-circle-2" class="w-3 h-3"></i>
            <span>Signal Decoded · +10 ✦</span>
          </span>
        ` : `
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-goldStar/15 border border-goldStar/35 text-goldStar font-mono text-[10px] font-bold tabular-nums">
            <i data-lucide="sparkles" class="w-3 h-3"></i>
            <span>Decode for +10 ✦</span>
          </span>
        `}
      </div>

      <div class="space-y-1.5">
        <h6 class="font-display font-bold text-sm text-white leading-snug">${escapeHtml(tx.signalTitle || `${sys.name} Signal`)}</h6>
        <p class="text-xs text-slate-200 leading-relaxed">${escapeHtml(tx.signal || '')}</p>
        ${tx.gradeLens && tx.gradeLens[state.gradeLevel] ? `
          <div class="p-2.5 rounded-xl bg-night/75 border border-white/10 text-[11px] text-skyPop leading-relaxed flex items-start gap-2">
            <i data-lucide="compass" class="w-3.5 h-3.5 shrink-0 mt-0.5"></i>
            <span>${escapeHtml(tx.gradeLens[state.gradeLevel])}</span>
          </div>
        ` : ''}
      </div>

      ${riddle && opts.length > 0 ? `
        <div class="pt-2.5 border-t border-white/10 space-y-2.5">
          <div class="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-goldStar">
            <i data-lucide="lightbulb" class="w-3.5 h-3.5 shrink-0"></i>
            <span>Curiosity Riddle</span>
          </div>
          <p class="text-xs font-semibold text-white leading-snug">${escapeHtml(riddle.q)}</p>
          <div class="space-y-1.5">
            ${opts.map((opt, idx) => {
              const isCorrectOpt = idx === Number(riddle.ans);
              const isWrongTried = !decoded && triedWrong.includes(idx);
              let btnCls = 'bg-night hover:bg-card border-white/15 text-slate-100 hover:border-skyPop/50';
              if (decoded && isCorrectOpt) {
                btnCls = 'bg-mintPop/15 border-mintPop/50 text-emerald-100 font-bold';
              } else if (decoded) {
                btnCls = 'bg-night/60 border-white/10 text-slate-400 opacity-60';
              } else if (isWrongTried) {
                btnCls = 'bg-night/60 border-white/10 text-slate-400 opacity-50';
              }
              return `
                <button
                  type="button"
                  data-probe-riddle-sys="${escapeHtml(sys.id)}"
                  data-probe-opt="${idx}"
                  ${decoded || isWrongTried ? 'disabled' : ''}
                  class="w-full text-left px-3 py-2.5 rounded-xl text-xs border transition flex items-center justify-between gap-2 ${btnCls}"
                >
                  <span class="leading-snug">${escapeHtml(opt)}</span>
                  ${decoded && isCorrectOpt ? '<i data-lucide="check-circle-2" class="w-4 h-4 text-mintPop shrink-0"></i>' : ''}
                </button>
              `;
            }).join('')}
          </div>

          <div data-probe-feedback="${escapeHtml(sys.id)}" class="${decoded || showHintNow ? '' : 'hidden'}">
            ${decoded ? `
              <div class="p-3 rounded-xl bg-mintPop/15 border border-mintPop/40 text-emerald-100 text-xs leading-relaxed flex items-start gap-2 animate-spring">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-mintPop shrink-0 mt-0.5"></i>
                <span><strong class="text-white">Signal Decoded!</strong> ${escapeHtml(riddle.exp || '')}</span>
              </div>
            ` : showHintNow ? `
              <div class="p-3 rounded-xl bg-goldStar/15 border border-goldStar/40 text-amber-100 text-xs leading-relaxed flex items-start gap-2">
                <i data-lucide="lightbulb" class="w-4 h-4 text-goldStar shrink-0 mt-0.5"></i>
                <span><strong class="text-white">Signal Hint:</strong> ${escapeHtml(riddle.hint || '')} Try another option!</span>
              </div>
            ` : ''}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function renderCosmosSwitcherCard(preserveScroll = false) {
  const card = document.getElementById('cosmosSwitcherCard');
  if (!card) return;

  dispose3DBrowser();
  const prevScrollTop = preserveScroll ? card.scrollTop : 0;
  const grade = getGradeBand(state.gradeLevel);
  const totalSystems = MODULE_CATALOG.length + UNCHARTED_SYSTEMS.length;
  const probedCount = UNCHARTED_SYSTEMS.filter((sys) => isSystemProbed(sys.id)).length;
  const decodedCount = UNCHARTED_SYSTEMS.filter((sys) => isProbeDecoded(sys.id)).length;
  const filteredUncharted = UNCHARTED_SYSTEMS.filter((sys) =>
    matchesSectorFilter(sys, activeSectorFilter)
  );

  card.innerHTML = `
    <div class="w-10 h-1 rounded-full bg-white/20 mx-auto -mt-2 mb-1"></div>
    <div class="flex items-start justify-between gap-3">
      <div class="min-w-0">
        <h3 class="font-display text-2xl font-bold text-white leading-tight">Nova Quest Galaxy</h3>
        <div class="flex items-center gap-2 mt-1 flex-wrap">
          <span class="text-xs text-slate-300">${totalSystems}-Star-System Cosmic Catalog</span>
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono font-bold" style="background:${grade.accent}22; color:${grade.accent};">
            <i data-lucide="${escapeHtml(grade.icon)}" class="w-3 h-3"></i>
            <span>${escapeHtml(grade.label)} · ${escapeHtml(grade.grades)}</span>
          </span>
        </div>
      </div>
      <button id="cosmosCloseBtn" type="button" aria-label="Close Star Systems Switcher" class="w-9 h-9 rounded-xl bg-night border border-white/10 text-slate-300 hover:text-white flex items-center justify-center shrink-0 transition">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>

    <!-- INTERACTIVE 3D PLANETARY SYSTEM BROWSER -->
    <section class="space-y-2" aria-label="3D Planetary System Browser">
      <div class="flex items-center justify-between gap-2">
        <span class="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-skyPop">
          <i data-lucide="orbit" class="w-3.5 h-3.5"></i>
          <span>3D Planetary System Explorer</span>
        </span>
        <button id="toggleGalaxy3DBtn" type="button" class="px-2.5 py-1 rounded-lg bg-night border border-white/10 text-[10px] font-mono font-bold text-slate-300 hover:text-white transition">
          ${show3DPlanetaryView ? 'Hide 3D View' : 'Open 3D View'}
        </button>
      </div>
      ${show3DPlanetaryView ? '<div id="galaxy3dMount"></div>' : ''}
    </section>

    <!-- SECTION 1: CHARTED STAR SYSTEMS -->
    <section class="space-y-3" aria-label="Charted Star Systems">
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-1.5 min-w-0">
          <i data-lucide="sparkles" class="w-3.5 h-3.5 text-mintPop shrink-0"></i>
          <h4 class="font-mono text-[11px] font-bold uppercase tracking-wider text-mintPop leading-snug">
            Charted Systems · Ready to Visit (${MODULE_CATALOG.length})
          </h4>
        </div>
      </div>

      <div class="space-y-3">
        ${MODULE_CATALOG.map((m) => {
          const isActive = state.activeModuleId === m.id;
          const mState = getModuleState(m.id);
          const earned = totalStars(m.id);
          const max = maxStars(m.id);
          const pct = max > 0 ? Math.round((earned / max) * 100) : 0;
          const calibrated = Boolean(mState.baselineResult);
          const arch = getSystemArchetype(m);

          return `
            <div class="p-4 rounded-2xl bg-night border ${isActive ? 'border-skyPop/60' : 'border-white/10'} space-y-3" style="box-shadow: inset 0 0 0 1px ${arch.accent}18;">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-start gap-3 min-w-0 flex-1">
                  <div class="w-13 h-13 rounded-2xl flex items-center justify-center shrink-0 border" style="background:${arch.accent}14; border-color:${arch.accent}35;">
                    ${renderMiniPlanetSvg(m, 46, false)}
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <h5 class="font-display text-lg font-bold text-white leading-tight">${escapeHtml(m.name)}</h5>
                      <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-surface text-slate-300">${escapeHtml(m.codename)}</span>
                      <span class="px-1.5 py-0.5 rounded-md font-mono text-[9px] font-bold" style="background:${arch.accent}20; color:${arch.accent};">
                        ${escapeHtml(arch.shortTag)}
                      </span>
                      <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-mintPop/15 border border-mintPop/35 text-mintPop font-mono text-[10px] font-bold tracking-wide">
                        AVAILABLE TO VISIT
                      </span>
                    </div>
                    ${m.focusTag ? `
                      <p class="inline-flex items-start gap-1 text-[11px] font-semibold text-skyPop mt-1">
                        <i data-lucide="sparkles" class="w-3.5 h-3.5 mt-0.5 shrink-0"></i>
                        <span>${escapeHtml(m.focusTag)}</span>
                      </p>
                    ` : ''}
                    <p class="text-xs text-slate-300 leading-snug mt-1">${escapeHtml(m.tagline)}</p>
                  </div>
                </div>
              </div>

              <div class="space-y-1.5">
                <div class="flex items-center justify-between text-xs">
                  <div class="flex items-center gap-3 font-mono tabular-nums">
                    <span class="inline-flex items-center gap-1 text-goldStar font-bold">
                      <i data-lucide="star" class="w-3.5 h-3.5 fill-goldStar"></i>
                      <span>${earned} / ${max}</span>
                    </span>
                    <span class="inline-flex items-center gap-1 text-amber-400 font-bold">
                      <i data-lucide="flame" class="w-3.5 h-3.5 fill-amber-400"></i>
                      <span>${Number(mState.streak) || 1}d</span>
                    </span>
                  </div>
                  <span class="inline-flex items-center gap-1 text-[11px] font-mono font-bold ${calibrated ? 'text-mintPop' : 'text-slate-400'}">
                    <i data-lucide="${calibrated ? 'check-circle-2' : 'telescope'}" class="w-3 h-3"></i>
                    <span>${calibrated ? 'Charted' : 'Uncalibrated'}</span>
                  </span>
                </div>
                <div class="h-1.5 rounded-full bg-surface overflow-hidden">
                  <div class="h-full rounded-full transition-all duration-300" style="width:${pct}%; background-color:${m.accent};"></div>
                </div>
              </div>

              ${isActive ? `
                <div class="w-full py-2.5 rounded-xl bg-mintPop/15 border border-mintPop/35 text-mintPop font-display font-bold text-xs flex items-center justify-center gap-1.5">
                  <i data-lucide="check-circle-2" class="w-4 h-4"></i>
                  <span>Active Star System</span>
                </div>
              ` : `
                <button type="button" data-warp-module="${escapeHtml(m.id)}" class="btn-game btn-cyan w-full py-2.5 rounded-xl font-display font-bold text-sm flex items-center justify-center gap-2">
                  <span>Warp Here</span>
                  <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </button>
              `}
            </div>
          `;
        }).join('')}
      </div>
    </section>

    <!-- SECTION 2: UNCHARTED DEEP SPACE -->
    <section class="pt-3 border-t border-white/10 space-y-3" aria-label="Uncharted Deep Space">
      <div class="space-y-1.5">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div class="flex items-center gap-1.5 min-w-0">
            <i data-lucide="radar" class="w-3.5 h-3.5 text-slate-300 shrink-0"></i>
            <h4 class="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300 leading-snug">
              Uncharted Deep Space · Undiscovered (${UNCHARTED_SYSTEMS.length})
            </h4>
          </div>
          <div class="flex items-center gap-1.5 flex-wrap">
            ${probedCount > 0 ? `
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-skyPop/15 border border-skyPop/30 text-skyPop font-mono text-[10px] font-bold tabular-nums">
                <i data-lucide="satellite" class="w-3 h-3"></i>
                <span>${probedCount} Probed</span>
              </span>
            ` : ''}
            ${decodedCount > 0 ? `
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-mintPop/15 border border-mintPop/35 text-mintPop font-mono text-[10px] font-bold tabular-nums">
                <i data-lucide="radio" class="w-3 h-3"></i>
                <span>${decodedCount} Decoded</span>
              </span>
            ` : ''}
          </div>
        </div>
        <p class="text-xs text-slate-300 leading-relaxed">
          Deep-space probes are charting ${UNCHARTED_SYSTEMS.length} more worlds spanning math, sciences, languages, culture, arts, and lateral thinking. Dispatch a probe to intercept a live curiosity transmission and decode its riddle for <strong class="text-goldStar">+10 ✦</strong>!
        </p>
      </div>

      <!-- Compact Sector Filter Pills -->
      <div class="flex items-center gap-1.5 flex-wrap" role="tablist" aria-label="Filter Uncharted Systems by Sector">
        ${SECTOR_FILTERS.map((f) => {
          const count = UNCHARTED_SYSTEMS.filter((s) => matchesSectorFilter(s, f.id)).length;
          const selected = activeSectorFilter === f.id;
          return `
            <button
              type="button"
              role="tab"
              aria-selected="${selected ? 'true' : 'false'}"
              data-sector-filter="${f.id}"
              class="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border transition ${
                selected
                  ? 'bg-skyPop/20 border-skyPop/50 text-skyPop'
                  : 'bg-night/70 border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
              }"
            >
              ${escapeHtml(f.label)} (${count})
            </button>
          `;
        }).join('')}
      </div>

      <!-- 1-Column Scannable Cosmic Radar Cards -->
      <div class="space-y-2.5">
        ${filteredUncharted.map((sys) => {
          const probed = isSystemProbed(sys.id);
          const decoded = isProbeDecoded(sys.id);
          const isExpanded = probed && expandedProbeId === sys.id;
          const tx = isExpanded ? getProbeTransmission(sys.id) : null;
          const arch = getSystemArchetype(sys);
          return `
            <div data-uncharted-card="${escapeHtml(sys.id)}" class="p-3.5 rounded-2xl bg-night/60 border border-dashed ${
              decoded
                ? 'border-mintPop/45 opacity-100'
                : probed
                  ? 'border-skyPop/45 opacity-95'
                  : 'border-white/15 opacity-90'
            } space-y-2.5 transition">
              <div class="flex items-start gap-3">
                <div class="relative w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0" style="background:${arch.accent}14; border-color:${probed ? arch.accent + '66' : arch.accent + '28'};">
                  ${renderMiniPlanetSvg(sys, 38, !probed)}
                  <span class="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-surface border border-white/15 ${
                    decoded ? 'text-mintPop' : probed ? 'text-skyPop' : 'text-slate-400'
                  } flex items-center justify-center" aria-hidden="true">
                    <i data-lucide="${decoded ? 'check' : probed ? 'radio' : 'lock'}" class="w-2.5 h-2.5"></i>
                  </span>
                </div>

                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <h5 class="font-display font-bold text-base text-slate-100 leading-tight">${escapeHtml(sys.name)}</h5>
                    <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-surface/90 text-slate-300">${escapeHtml(sys.codename)}</span>
                    <span class="px-1.5 py-0.5 rounded font-mono text-[9px] font-bold" style="background:${arch.accent}18; color:${arch.accent};">
                      ${escapeHtml(arch.shortTag)}
                    </span>
                    ${decoded ? `
                      <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-mintPop/15 border border-mintPop/35 text-mintPop font-mono text-[10px] font-bold tracking-wide">
                        DECODED
                      </span>
                    ` : probed ? `
                      <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-skyPop/15 border border-skyPop/35 text-skyPop font-mono text-[10px] font-bold tracking-wide">
                        SIGNAL LIVE
                      </span>
                    ` : `
                      <span class="px-2 py-0.5 rounded-full bg-slate-800/90 border border-white/10 text-slate-300 font-mono text-[10px] font-bold tracking-wide">
                        UNDISCOVERED
                      </span>
                    `}
                  </div>
                  <p class="inline-flex items-start gap-1 text-[11px] font-medium text-skyPop/90 mt-1">
                    <i data-lucide="compass" class="w-3 h-3 mt-0.5 shrink-0"></i>
                    <span>${escapeHtml(sys.focusTag || '')}</span>
                  </p>
                  <p class="text-xs text-slate-300 leading-snug mt-1">${escapeHtml(sys.tagline)}</p>
                </div>
              </div>

              <div class="flex items-center justify-between gap-2 pt-1.5 border-t border-white/5">
                <span class="font-mono text-[10px] uppercase tracking-wider text-slate-400 truncate">
                  ${escapeHtml(sys.sector)}
                </span>
                ${probed ? `
                  <div class="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      data-toggle-signal="${escapeHtml(sys.id)}"
                      aria-expanded="${isExpanded ? 'true' : 'false'}"
                      class="px-3 py-1.5 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border transition shrink-0 ${
                        isExpanded
                          ? 'bg-skyPop/20 border-skyPop/55 text-white'
                          : decoded
                            ? 'bg-mintPop/15 border-mintPop/40 text-mintPop hover:bg-mintPop/20'
                            : 'bg-skyPop/15 border-skyPop/45 text-skyPop hover:bg-skyPop/20'
                      }"
                    >
                      <i data-lucide="${isExpanded ? 'chevron-up' : 'radio'}" class="w-3.5 h-3.5"></i>
                      <span>${isExpanded ? 'Hide Signal' : 'Open Signal'}</span>
                    </button>
                    <button
                      type="button"
                      data-probe-system="${escapeHtml(sys.id)}"
                      aria-pressed="true"
                      aria-label="Recall probe from ${escapeHtml(sys.name)}"
                      title="Recall Probe"
                      class="w-8 h-8 rounded-xl bg-surface hover:bg-card border border-white/15 text-slate-400 hover:text-coralPop flex items-center justify-center shrink-0 transition"
                    >
                      <i data-lucide="x" class="w-3.5 h-3.5"></i>
                    </button>
                  </div>
                ` : `
                  <button
                    type="button"
                    data-probe-system="${escapeHtml(sys.id)}"
                    aria-pressed="false"
                    class="px-3 py-1.5 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border transition shrink-0 bg-surface hover:bg-card border-white/15 text-slate-200"
                  >
                    <i data-lucide="radar" class="w-3.5 h-3.5 text-skyPop"></i>
                    <span>Send Probe</span>
                  </button>
                `}
              </div>

              ${isExpanded ? renderProbeTransmissionPanel(sys, tx, decoded) : ''}
            </div>
          `;
        }).join('')}
      </div>
    </section>

    <!-- GALAXY PROGRESS FOOTER -->
    <div class="px-4 py-3 rounded-2xl bg-night/80 border border-white/10 flex items-center justify-between gap-3 flex-wrap text-xs font-mono tabular-nums">
      <div class="space-y-0.5">
        <p class="text-slate-300 font-semibold">Galaxy Progress</p>
        <p class="text-[11px] text-slate-400">${MODULE_CATALOG.length} / ${totalSystems} Star Systems Charted</p>
      </div>
      <div class="flex items-center gap-3">
        <span class="text-goldStar font-bold inline-flex items-center gap-1">
          <i data-lucide="star" class="w-3.5 h-3.5 fill-goldStar"></i>
          <span>${globalTotalStars()} / ${globalMaxStars()}</span>
        </span>
        <span class="text-violetPop font-bold inline-flex items-center gap-1">
          <i data-lucide="gem" class="w-3.5 h-3.5"></i>
          <span>${Number(state.stardust) || 0}</span>
        </span>
      </div>
    </div>
  `;

  refreshIcons(card);

  if (preserveScroll) {
    card.scrollTop = prevScrollTop;
  }

  const closeBtn = card.querySelector('#cosmosCloseBtn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      SFX.tap();
      closeCosmosSwitcher();
    });
  }

  const toggle3DBtn = card.querySelector('#toggleGalaxy3DBtn');
  if (toggle3DBtn) {
    toggle3DBtn.addEventListener('click', () => {
      SFX.tap();
      show3DPlanetaryView = !show3DPlanetaryView;
      renderCosmosSwitcherCard(true);
    });
  }

  const mount3DEl = card.querySelector('#galaxy3dMount');
  if (show3DPlanetaryView && mount3DEl) {
    active3DBrowser = mountGalaxy3DBrowser(mount3DEl, {
      onWarp: (targetId) => {
        SFX.warp();
        closeCosmosSwitcher();
        if (targetId && typeof switcherActions.onSwitchModule === 'function') {
          switcherActions.onSwitchModule(targetId);
        }
      },
      onProbe: (sysId) => {
        const sys = UNCHARTED_SYSTEMS.find((item) => item.id === sysId);
        if (!sys) return;
        activeSectorFilter = 'all';
        if (!isSystemProbed(sys.id)) {
          const res = toggleProbedSystem(sys.id);
          if (res.probed) {
            expandedProbeId = sys.id;
            syncHeaderAndChrome();
            showToast(`Probe dispatched to ${sys.name} (${sys.codename})!`, 'info');
          }
        } else {
          expandedProbeId = sys.id;
        }
        SFX.tap();
        renderCosmosSwitcherCard(false);
        const targetCard = card.querySelector(`[data-uncharted-card="${sys.id}"]`);
        if (targetCard && typeof targetCard.scrollIntoView === 'function') {
          targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });
  }

  card.querySelectorAll('[data-warp-module]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-warp-module');
      SFX.warp();
      closeCosmosSwitcher();
      if (targetId && typeof switcherActions.onSwitchModule === 'function') {
        switcherActions.onSwitchModule(targetId);
      }
    });
  });

  card.querySelectorAll('[data-sector-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextFilter = btn.getAttribute('data-sector-filter') || 'all';
      if (nextFilter === activeSectorFilter) return;
      SFX.tap();
      activeSectorFilter = nextFilter;
      renderCosmosSwitcherCard(true);
    });
  });

  card.querySelectorAll('[data-toggle-signal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sysId = btn.getAttribute('data-toggle-signal');
      if (!sysId) return;
      SFX.tap();
      expandedProbeId = expandedProbeId === sysId ? null : sysId;
      renderCosmosSwitcherCard(true);
    });
  });

  card.querySelectorAll('[data-probe-system]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sysId = btn.getAttribute('data-probe-system');
      const sys = UNCHARTED_SYSTEMS.find((item) => item.id === sysId);
      if (!sys) return;
      const res = toggleProbedSystem(sys.id);
      if (res.probed) {
        expandedProbeId = sys.id;
        const unlockedSecret = Array.isArray(res.newSecrets) && res.newSecrets.length > 0
          ? res.newSecrets[0]
          : null;
        if (unlockedSecret) {
          SFX.unlock();
        } else {
          SFX.probe();
        }
        syncHeaderAndChrome();
        renderCosmosSwitcherCard(true);
        if (unlockedSecret) {
          showToast(
            `Secret Unlocked: ${unlockedSecret.title} (+${unlockedSecret.reward} Stardust)!`,
            'unlock'
          );
        } else {
          showToast(
            `Probe dispatched to ${sys.name} (${sys.codename}) — incoming transmission received!`,
            'info'
          );
        }
      } else {
        if (expandedProbeId === sys.id) {
          expandedProbeId = null;
        }
        SFX.tap();
        syncHeaderAndChrome();
        renderCosmosSwitcherCard(true);
        showToast(`Deep-space probe recalled from ${sys.name} (${sys.codename}).`, 'info');
      }
    });
  });

  card.querySelectorAll('[data-probe-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sysId = btn.getAttribute('data-probe-riddle-sys');
      const optIdx = Number(btn.getAttribute('data-probe-opt'));
      const sys = UNCHARTED_SYSTEMS.find((item) => item.id === sysId);
      if (!sys || isProbeDecoded(sys.id)) return;
      const tx = getProbeTransmission(sys.id);
      if (!tx || !tx.riddle) return;

      if (optIdx === Number(tx.riddle.ans)) {
        const res = recordProbeDecoded(sys.id);
        delete wrongAttemptsBySys[sys.id];
        SFX.correct();
        setTimeout(() => SFX.star(1), 150);
        syncHeaderAndChrome();
        renderCosmosSwitcherCard(true);
        if (res.firstDecode) {
          burstAt(btn, { count: 16, distance: 66, colors: ['#34D399', '#FDE68A', '#38BDF8'] });
          spawnFloatingReward(`+${res.stardustGain} ✦ DECODED`, { anchorEl: btn, color: '#34D399' });
          showToast(
            `Signal Decoded: ${sys.name}! +${res.stardustGain} Stardust · +${res.xpGain} XP`,
            'success'
          );
        }
      } else {
        SFX.locked();
        if (!Array.isArray(wrongAttemptsBySys[sys.id])) {
          wrongAttemptsBySys[sys.id] = [];
        }
        if (!wrongAttemptsBySys[sys.id].includes(optIdx)) {
          wrongAttemptsBySys[sys.id].push(optIdx);
        }
        btn.disabled = true;
        btn.classList.add('animate-shake', 'opacity-50');
        const fb = card.querySelector(`[data-probe-feedback="${sys.id}"]`);
        if (fb) {
          fb.classList.remove('hidden');
          fb.innerHTML = `
            <div class="p-3 rounded-xl bg-goldStar/15 border border-goldStar/40 text-amber-100 text-xs leading-relaxed flex items-start gap-2 animate-fade-in">
              <i data-lucide="lightbulb" class="w-4 h-4 text-goldStar shrink-0 mt-0.5"></i>
              <span><strong class="text-white">Signal Hint:</strong> ${escapeHtml(tx.riddle.hint || '')} Try another option!</span>
            </div>
          `;
          refreshIcons(fb);
        }
      }
    });
  });
}

export function openCosmosSwitcher(actions = {}) {
  wireBackdrop();
  switcherActions = actions || {};
  switcherOpen = true;
  activeSectorFilter = 'all';
  expandedProbeId = null;
  wrongAttemptsBySys = {};

  const ov = document.getElementById('cosmosSwitcherOverlay');
  if (!ov) return;

  ov.classList.remove('hidden');
  ov.classList.add('flex');

  renderCosmosSwitcherCard(false);
}
