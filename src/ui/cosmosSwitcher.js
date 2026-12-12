import { MODULE_CATALOG, UNCHARTED_SYSTEMS } from '../modules/registry.js';
import { getGradeBand } from '../engine/gradeBands.js';
import {
  state,
  getModuleState,
  totalStars,
  maxStars,
  globalTotalStars,
  globalMaxStars,
  isSystemProbed,
  toggleProbedSystem
} from '../engine/state.js';
import { SFX } from '../engine/sfx.js';
import { refreshIcons } from './icons.js';
import { showToast } from './toast.js';

let switcherOpen = false;
let switcherBackdropWired = false;
let switcherActions = {};
let activeSectorFilter = 'all';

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
  const ov = document.getElementById('cosmosSwitcherOverlay');
  if (!ov) return;
  ov.classList.add('hidden');
  ov.classList.remove('flex');
}

function renderCosmosSwitcherCard(preserveScroll = false) {
  const card = document.getElementById('cosmosSwitcherCard');
  if (!card) return;

  const prevScrollTop = preserveScroll ? card.scrollTop : 0;
  const grade = getGradeBand(state.gradeLevel);
  const totalSystems = MODULE_CATALOG.length + UNCHARTED_SYSTEMS.length;
  const probedCount = UNCHARTED_SYSTEMS.filter((sys) => isSystemProbed(sys.id)).length;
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

          return `
            <div class="p-4 rounded-2xl bg-night border ${isActive ? 'border-skyPop/60' : 'border-white/10'} space-y-3">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-start gap-3 min-w-0 flex-1">
                  <div class="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style="background:${m.accent}22; color:${m.accent};">
                    <i data-lucide="${escapeHtml(m.icon)}" class="w-6 h-6"></i>
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <h5 class="font-display text-lg font-bold text-white leading-tight">${escapeHtml(m.name)}</h5>
                      <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-surface text-slate-300">${escapeHtml(m.codename)}</span>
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
          ${probedCount > 0 ? `
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-skyPop/15 border border-skyPop/30 text-skyPop font-mono text-[10px] font-bold tabular-nums">
              <i data-lucide="satellite" class="w-3 h-3"></i>
              <span>${probedCount} Probed</span>
            </span>
          ` : ''}
        </div>
        <p class="text-xs text-slate-300 leading-relaxed">
          Deep-space probes are charting ${UNCHARTED_SYSTEMS.length} more worlds spanning math, sciences, languages, culture, arts, and lateral thinking. Dispatch a probe to mark the frontiers you’re most curious to explore next!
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
          return `
            <div class="p-3.5 rounded-2xl bg-night/60 border border-dashed ${
              probed ? 'border-skyPop/40 opacity-95' : 'border-white/15 opacity-85'
            } space-y-2.5 transition">
              <div class="flex items-start gap-3">
                <div class="relative w-11 h-11 rounded-2xl bg-slate-800/80 border border-white/10 text-slate-400 flex items-center justify-center shrink-0">
                  <i data-lucide="${escapeHtml(sys.icon)}" class="w-5 h-5"></i>
                  <span class="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-surface border border-white/15 text-slate-400 flex items-center justify-center" aria-hidden="true">
                    <i data-lucide="lock" class="w-2.5 h-2.5"></i>
                  </span>
                </div>

                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <h5 class="font-display font-bold text-base text-slate-200 leading-tight">${escapeHtml(sys.name)}</h5>
                    <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-surface/90 text-slate-400">${escapeHtml(sys.codename)}</span>
                    <span class="px-2 py-0.5 rounded-full bg-slate-800/90 border border-white/10 text-slate-300 font-mono text-[10px] font-bold tracking-wide">
                      UNDISCOVERED
                    </span>
                  </div>
                  <p class="inline-flex items-start gap-1 text-[11px] font-medium text-skyPop/85 mt-1">
                    <i data-lucide="compass" class="w-3 h-3 mt-0.5 shrink-0"></i>
                    <span>${escapeHtml(sys.focusTag || '')}</span>
                  </p>
                  <p class="text-xs text-slate-300 leading-snug mt-1">${escapeHtml(sys.tagline)}</p>
                </div>
              </div>

              <div class="flex items-center justify-between gap-2 pt-1 border-t border-white/5">
                <span class="font-mono text-[10px] uppercase tracking-wider text-slate-400 truncate">
                  ${escapeHtml(sys.sector)}
                </span>
                <button
                  type="button"
                  data-probe-system="${escapeHtml(sys.id)}"
                  aria-pressed="${probed ? 'true' : 'false'}"
                  class="px-3 py-1.5 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border transition shrink-0 ${
                    probed
                      ? 'bg-skyPop/15 border-skyPop/45 text-skyPop hover:bg-skyPop/20'
                      : 'bg-surface hover:bg-card border-white/15 text-slate-200'
                  }"
                >
                  <i data-lucide="${probed ? 'check-circle-2' : 'radar'}" class="w-3.5 h-3.5 text-skyPop"></i>
                  <span>${probed ? 'Probe Sent' : 'Send Probe'}</span>
                </button>
              </div>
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

  card.querySelectorAll('[data-warp-module]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-warp-module');
      SFX.launch();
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

  card.querySelectorAll('[data-probe-system]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sysId = btn.getAttribute('data-probe-system');
      const sys = UNCHARTED_SYSTEMS.find((item) => item.id === sysId);
      if (!sys) return;
      const nowProbed = toggleProbedSystem(sys.id);
      SFX.tap();
      renderCosmosSwitcherCard(true);
      if (nowProbed) {
        showToast(
          `Deep-space probe dispatched to ${sys.name} (${sys.codename}) — queued for discovery!`,
          'info'
        );
      } else {
        showToast(`Deep-space probe recalled from ${sys.name} (${sys.codename}).`, 'info');
      }
    });
  });
}

export function openCosmosSwitcher(actions = {}) {
  wireBackdrop();
  switcherActions = actions || {};
  switcherOpen = true;
  activeSectorFilter = 'all';

  const ov = document.getElementById('cosmosSwitcherOverlay');
  if (!ov) return;

  ov.classList.remove('hidden');
  ov.classList.add('flex');

  renderCosmosSwitcherCard(false);
}
