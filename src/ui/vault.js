import { getActiveModule } from '../modules/registry.js';
import { formatMathHtml } from '../engine/mathFormat.js';
import {
  getModuleState,
  isLevelUnlocked,
  isFeatureUnlocked
} from '../engine/state.js';
import { SFX } from '../engine/sfx.js';
import { refreshIcons } from './icons.js';

let activeWorldFilter = 0;
let lastModuleId = null;

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

export function renderVaultTab(container, actions = {}) {
  if (!container) return;
  const mod = getActiveModule();
  if (!mod) return;

  if (lastModuleId !== mod.id) {
    lastModuleId = mod.id;
    activeWorldFilter = 0;
  }

  const modState = getModuleState(mod.id);
  const unlockedAll = mod.levels.filter((lv) => isLevelUnlocked(lv.id, mod.id));
  const filtered =
    activeWorldFilter === 0
      ? unlockedAll
      : unlockedAll.filter((lv) => lv.world === activeWorldFilter);
  const lockedCount = mod.levels.length - unlockedAll.length;
  const showHistory = isFeatureUnlocked('profile');
  const shortPrefix = mod.planetLabel === 'Era' ? 'E' : 'W';

  const filters = [
    { id: 0, label: `All ${mod.planetLabel}s` },
    ...mod.worlds.map((w) => ({ id: w.id, label: `${shortPrefix}${w.id}` }))
  ];

  container.innerHTML = `
    <div class="p-5 pb-10 space-y-4">
      <div class="space-y-1">
        <div class="flex items-center gap-2">
          <h2 class="font-display text-2xl font-bold text-white tracking-tight">${escapeHtml(mod.vaultTitle)}</h2>
          <span class="px-2 py-0.5 rounded-full font-mono text-[10px] font-bold" style="background:${mod.accent}22; color:${mod.accent};">${escapeHtml(mod.name)}</span>
        </div>
        <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(mod.vaultSubtitle)}</p>
      </div>

      <div class="flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Filter entries by ${escapeHtml(mod.planetLabel.toLowerCase())}">
        ${filters.map((f) => {
          const active = activeWorldFilter === f.id;
          return `
            <button
              type="button"
              role="tab"
              aria-selected="${active ? 'true' : 'false'}"
              data-vault-filter="${f.id}"
              class="shrink-0 px-3 py-1.5 rounded-full text-xs font-display font-semibold border transition ${
                active
                  ? 'bg-skyPop text-night border-skyPop'
                  : 'bg-surface text-slate-200 border-white/10 hover:border-white/25'
              }"
            >
              ${escapeHtml(f.label)}
            </button>
          `;
        }).join('')}
      </div>

      ${filtered.length === 0 ? `
        <div class="p-6 rounded-3xl bg-surface border border-white/10 text-center space-y-2">
          <div class="w-11 h-11 rounded-2xl bg-night text-slate-400 flex items-center justify-center mx-auto">
            <i data-lucide="lock" class="w-5 h-5"></i>
          </div>
          <p class="font-display font-bold text-base text-white">No ${escapeHtml(mod.planetLabel)} ${activeWorldFilter} cards unlocked yet</p>
          <p class="text-xs text-slate-300 leading-relaxed">
            Keep earning Stars on the Star Chart to unlock ${escapeHtml(mod.planetLabel)} ${activeWorldFilter} and decode its insights here.
          </p>
        </div>
      ` : `
        <div class="space-y-3.5">
          ${filtered.map((lv) => {
            const s = Number(modState.stars[lv.id]) || 0;
            const units = lv.formula && Array.isArray(lv.formula.units) ? lv.formula.units : [];
            return `
              <article class="p-4 rounded-2xl bg-surface border border-white/10 space-y-3">
                <div class="flex items-start justify-between gap-2">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style="background:${lv.accent}22; color:${lv.accent};">
                      <i data-lucide="${escapeHtml(lv.icon)}" class="w-4 h-4"></i>
                    </div>
                    <div class="min-w-0">
                      <h3 class="font-display font-bold text-sm text-white truncate">${escapeHtml(mod.moonLabel)} ${lv.id} · ${escapeHtml(lv.title)}</h3>
                      <p class="text-[11px] text-slate-300 truncate">${escapeHtml(lv.worldName)}</p>
                    </div>
                  </div>

                  <div class="flex items-center gap-2 shrink-0">
                    <div class="flex gap-0.5" aria-label="${s} of 3 stars">
                      ${[1, 2, 3].map((n) => `
                        <i data-lucide="star" class="w-3.5 h-3.5 ${s >= n ? 'text-goldStar fill-goldStar' : 'text-slate-600'}"></i>
                      `).join('')}
                    </div>
                    <button
                      type="button"
                      data-vault-play="${lv.id}"
                      aria-label="Practice ${escapeHtml(mod.moonLabel)} ${lv.id}"
                      title="Practice ${escapeHtml(mod.moonLabel)} ${lv.id}"
                      class="w-7 h-7 rounded-lg bg-night border border-white/10 hover:border-skyPop/50 text-skyPop flex items-center justify-center transition"
                    >
                      <i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i>
                    </button>
                  </div>
                </div>

                ${lv.formula ? `
                  <div class="px-3.5 py-2.5 rounded-xl bg-night font-mono text-sm font-bold text-skyPop tracking-tight overflow-x-auto">
                    ${formatMathHtml(lv.formula.eq)}
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed">${formatMathHtml(lv.formula.plain)}</p>
                ` : ''}

                ${units.length > 0 ? `
                  <div class="space-y-1.5">
                    <p class="font-mono text-[10px] font-bold text-slate-400 uppercase">${escapeHtml(mod.decoderUnitHeading)}</p>
                    <div class="flex flex-wrap gap-1.5">
                      ${units.map((u) => `
                        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-night border border-white/10 text-[11px] text-slate-200" title="${escapeHtml(u.desc || '')}">
                          <strong class="font-mono text-skyPop">${formatMathHtml(u.sym)}</strong>
                          <span>${formatMathHtml(u.name)}</span>
                        </span>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

                ${lv.formula && lv.formula.whatIf ? `
                  <div class="p-3 rounded-xl bg-night/80 border border-skyPop/25 text-xs text-slate-200 flex items-start gap-2 leading-relaxed">
                    <i data-lucide="sparkles" class="w-3.5 h-3.5 text-skyPop shrink-0 mt-0.5"></i>
                    <span><strong class="text-white">What If?</strong> ${formatMathHtml(lv.formula.whatIf)}</span>
                  </div>
                ` : ''}

                ${lv.commonTrap ? `
                  <div class="p-3 rounded-xl bg-amber-400/10 border border-amber-400/25 text-xs text-amber-50 flex items-start gap-2 leading-relaxed">
                    <i data-lucide="shield-alert" class="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5"></i>
                    <div class="space-y-0.5">
                      <p class="text-amber-200"><strong class="text-white">Common Trap:</strong> ${escapeHtml(lv.commonTrap.myth)}</p>
                      <p class="text-slate-200">${escapeHtml(lv.commonTrap.truth)}</p>
                    </div>
                  </div>
                ` : ''}

                ${showHistory && lv.history ? `
                  <div class="p-3 rounded-xl bg-violetPop/10 border border-violetPop/25 text-xs text-violet-100 space-y-1">
                    <div class="flex items-center gap-1.5 font-mono text-[10px] font-bold text-violetPop">
                      <i data-lucide="clock" class="w-3 h-3"></i>
                      <span>${escapeHtml(lv.history.era)} · ${escapeHtml(lv.history.who)}</span>
                    </div>
                    <p class="text-slate-200 leading-relaxed">${escapeHtml(lv.history.story)}</p>
                  </div>
                ` : ''}
              </article>
            `;
          }).join('')}
        </div>
      `}

      ${lockedCount > 0 ? `
        <div class="p-3.5 rounded-2xl bg-surface/60 border border-white/10 flex items-center gap-2.5 text-xs text-slate-300">
          <i data-lucide="lock" class="w-4 h-4 text-slate-400 shrink-0"></i>
          <span><strong class="text-white tabular-nums">${lockedCount}</strong> more ${escapeHtml(mod.vaultTitle.toLowerCase())} card${lockedCount === 1 ? '' : 's'} waiting to be unlocked.</span>
        </div>
      ` : ''}
    </div>
  `;

  refreshIcons(container);

  container.querySelectorAll('[data-vault-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      SFX.tap();
      activeWorldFilter = Number(btn.getAttribute('data-vault-filter'));
      renderVaultTab(container, actions);
    });
  });

  container.querySelectorAll('[data-vault-play]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lvId = Number(btn.getAttribute('data-vault-play'));
      SFX.tap();
      if (typeof actions.onStartLevel === 'function') {
        actions.onStartLevel(lvId);
      }
    });
  });
}
