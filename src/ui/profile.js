import { MODULE_CATALOG, UNCHARTED_SYSTEMS, getActiveModule } from '../modules/registry.js';
import { getGradeBand } from '../engine/gradeBands.js';
import { SECRET_BADGES, getEmblemById } from '../engine/storeCatalog.js';
import {
  PERSONA_CARDS,
  getPersonasByModule,
  renderCollectiblePersonaCard
} from '../engine/personaCards.js';
import {
  state,
  getModuleState,
  totalStars,
  maxStars,
  globalTotalStars,
  globalMaxStars,
  isLevelUnlocked,
  isProbeDecoded,
  isPersonaUnlocked,
  isRelicDiscovered,
  getUnlockedBadges,
  getWorldProgress
} from '../engine/state.js';
import { getRelicId } from '../engine/earthRelics.js';
import { SFX } from '../engine/sfx.js';
import { renderOutpostStore } from './outpostStore.js';
import { refreshIcons } from './icons.js';
import { showToast } from './toast.js';

let activeSubTab = 'mastery'; // 'mastery' | 'outpost' | 'secrets'

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

export function setProfileSubTab(tab) {
  if (['mastery', 'outpost', 'secrets'].includes(tab)) {
    activeSubTab = tab;
  }
}

function getHeroRank(mod, stars) {
  const ranks = Array.isArray(mod && mod.ranks) && mod.ranks.length > 0
    ? mod.ranks
    : [{ minStars: 0, title: 'Star Explorer' }];
  let title = ranks[0].title;
  ranks.forEach((r) => {
    if (stars >= r.minStars) title = r.title;
  });
  return title;
}

function findWeakestUnlockedLevel(mod) {
  const modState = getModuleState(mod.id);
  const unlocked = mod.levels.filter((lv) => isLevelUnlocked(lv.id, mod.id));
  const oneStar = unlocked.find((lv) => (Number(modState.stars[lv.id]) || 0) === 1);
  if (oneStar) return oneStar;
  const twoStar = unlocked.find((lv) => (Number(modState.stars[lv.id]) || 0) === 2);
  if (twoStar) return twoStar;
  const zeroStar = unlocked.find((lv) => (Number(modState.stars[lv.id]) || 0) === 0);
  if (zeroStar) return zeroStar;
  return null;
}

export function renderProfileTab(container, actions = {}) {
  if (!container) return;
  const mod = getActiveModule();
  if (!mod) return;

  const subTabs = [
    { id: 'mastery', label: 'Mastery', icon: 'trophy' },
    { id: 'outpost', label: 'Outpost', icon: 'store' },
    { id: 'secrets', label: 'Badges', icon: 'award' }
  ];

  container.innerHTML = `
    <div class="p-5 pb-10 space-y-5">
      <div class="p-1 rounded-2xl bg-surface border border-white/10 grid grid-cols-3 gap-1" role="tablist" aria-label="Profile sections">
        ${subTabs.map((t) => {
          const selected = activeSubTab === t.id;
          return `
            <button
              type="button"
              role="tab"
              aria-selected="${selected ? 'true' : 'false'}"
              data-profile-subtab="${t.id}"
              class="py-2 px-2 rounded-xl font-display font-bold text-xs flex items-center justify-center gap-1.5 transition ${
                selected ? 'bg-skyPop text-night shadow' : 'text-slate-300 hover:text-white'
              }"
            >
              <i data-lucide="${t.icon}" class="w-3.5 h-3.5"></i>
              <span>${t.label}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div id="profileSubBody"></div>
    </div>
  `;

  refreshIcons(container);

  container.querySelectorAll('[data-profile-subtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-profile-subtab');
      if (id && id !== activeSubTab) {
        SFX.tap();
        activeSubTab = id;
        renderProfileTab(container, actions);
      }
    });
  });

  const subBody = container.querySelector('#profileSubBody');
  if (!subBody) return;

  if (activeSubTab === 'outpost') {
    renderOutpostStore(subBody, {
      onStoreUpdate: () => {
        if (typeof actions.onStoreUpdate === 'function') actions.onStoreUpdate();
      }
    });
    return;
  }

  if (activeSubTab === 'secrets') {
    const badges = getUnlockedBadges(mod.id);
    const earnedBadges = badges.filter((b) => b.unlocked).length;
    const unlockedSecretIds = Array.isArray(state.secretsUnlocked) ? state.secretsUnlocked : [];
    const totalUnlockedPersonas = PERSONA_CARDS.filter((c) => isPersonaUnlocked(c.id)).length;
    const modPersonas = getPersonasByModule(mod.id);
    const totalRelicsFound = Array.isArray(state.discoveredRelics) ? state.discoveredRelics.length : 0;
    const totalRelicsPossible = MODULE_CATALOG.length * 10;
    const modRelics = (mod.levels || []).filter((lv) => lv && lv.history && lv.history.who);

    subBody.innerHTML = `
      <div class="space-y-5">
        <section class="space-y-2.5">
          <div class="flex items-center justify-between">
            <h3 class="font-display font-bold text-base text-white">Collectible Persona Cards</h3>
            <span class="font-mono text-xs text-skyPop font-bold tabular-nums">${totalUnlockedPersonas} / ${PERSONA_CARDS.length}</span>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed">
            Meet guides across all ${MODULE_CATALOG.length} Star Systems to collect their character cards—each new card awards <strong class="text-goldStar">+15 ✦ Stardust</strong>! Showing <strong>${escapeHtml(mod.name)}</strong>:
          </p>
          <div class="space-y-2.5">
            ${modPersonas.map((card) => renderCollectiblePersonaCard(card, isPersonaUnlocked(card.id))).join('')}
          </div>
        </section>

        <section class="space-y-2.5 pt-2 border-t border-white/10">
          <div class="flex items-center justify-between">
            <h3 class="font-display font-bold text-base text-white">Earth History Relics</h3>
            <span class="font-mono text-xs text-goldStar font-bold tabular-nums">${totalRelicsFound} / ${totalRelicsPossible}</span>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed">
            Tap glowing golden historical links while reading lessons to uncover real Earth breakthroughs (<strong class="text-goldStar">+8 ✦</strong> each)!
          </p>
          <div class="grid grid-cols-2 gap-2">
            ${modRelics.map((lv) => {
              const found = isRelicDiscovered(getRelicId(mod.id, lv.id));
              return `
                <div class="p-2.5 rounded-xl border text-left ${
                  found ? 'bg-surface border-goldStar/40' : 'bg-night/60 border-dashed border-white/10 opacity-70'
                }">
                  <p class="font-mono text-[9px] font-bold ${found ? 'text-goldStar' : 'text-slate-500'} truncate">
                    ${found ? escapeHtml(lv.history.era) : `Moon ${lv.id} · Unfound`}
                  </p>
                  <p class="font-display font-bold text-xs ${found ? 'text-white' : 'text-slate-400'} truncate mt-0.5">
                    ${found ? escapeHtml(lv.history.who) : 'Hidden Earth Relic'}
                  </p>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <section class="space-y-2.5 pt-2 border-t border-white/10">
          <div class="flex items-center justify-between">
            <h3 class="font-display font-bold text-base text-white">Hidden Secret Badges</h3>
            <span class="font-mono text-xs text-violetPop font-bold tabular-nums">${unlockedSecretIds.length} / ${SECRET_BADGES.length}</span>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed">
            Discover hidden milestones across the galaxy — each secret awards <strong class="text-violetPop">+75 Stardust</strong>!
          </p>
          <div class="space-y-2.5">
            ${SECRET_BADGES.map((sec) => {
              const found = unlockedSecretIds.includes(sec.id);
              return `
                <div class="p-3.5 rounded-2xl border flex items-start gap-3 ${
                  found ? 'bg-surface border-violetPop/40' : 'bg-surface/45 border-white/10 opacity-80'
                }">
                  <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style="background:${found ? `${sec.accent}24` : 'rgba(15,23,42,0.85)'}; color:${found ? sec.accent : '#94A3B8'};">
                    <i data-lucide="${found ? escapeHtml(sec.icon) : 'circle-help'}" class="w-5 h-5"></i>
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-2">
                      <p class="font-display font-bold text-sm text-white truncate">${found ? escapeHtml(sec.title) : '??? Mystery Secret'}</p>
                      <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        found ? 'bg-mintPop/20 text-mintPop' : 'bg-night text-violetPop'
                      }">${found ? 'DISCOVERED' : `+${sec.reward} ✦`}</span>
                    </div>
                    <p class="text-xs text-slate-300 mt-0.5 leading-snug">
                      ${found ? escapeHtml(sec.desc) : `Clue: ${escapeHtml(sec.clue)}`}
                    </p>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <section class="space-y-2.5">
          <div class="flex items-center justify-between">
            <h3 class="font-display font-bold text-base text-white">${escapeHtml(mod.name)} Badges</h3>
            <span class="font-mono text-xs text-slate-300 tabular-nums">${earnedBadges} / ${badges.length}</span>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            ${badges.map((b) => `
              <div class="p-3.5 rounded-2xl border space-y-2 ${
                b.unlocked ? 'bg-surface border-white/15' : 'bg-surface/45 border-white/5 opacity-60'
              }">
                <div class="flex items-center justify-between">
                  <div class="w-9 h-9 rounded-xl flex items-center justify-center" style="background:${b.unlocked ? `${b.accent}26` : 'rgba(15,23,42,0.8)'}; color:${b.unlocked ? b.accent : '#64748B'};">
                    <i data-lucide="${escapeHtml(b.icon)}" class="w-4 h-4"></i>
                  </div>
                  <span class="font-mono text-[10px] font-bold tabular-nums ${b.unlocked ? 'text-mintPop' : 'text-slate-400'}">
                    ${escapeHtml(b.progressText)}
                  </span>
                </div>
                <div>
                  <p class="font-display font-bold text-xs text-white leading-snug">${escapeHtml(b.title)}</p>
                  <p class="text-[11px] text-slate-300 mt-0.5 leading-snug">${escapeHtml(b.desc)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;

    refreshIcons(subBody);
    return;
  }

  // Default sub-tab: Mastery
  const modState = getModuleState(mod.id);
  const stars = totalStars(mod.id);
  const maxS = maxStars(mod.id);
  const pct = maxS > 0 ? Math.round((stars / maxS) * 100) : 0;
  const rank = getHeroRank(mod, stars);
  const grade = getGradeBand(state.gradeLevel);
  const emblem = getEmblemById(state.equipped && state.equipped.emblem);
  const boostLevel = findWeakestUnlockedLevel(mod);
  const probedIds = Array.isArray(state.probedSystems) ? state.probedSystems : [];
  const probedFrontiers = probedIds
    .map((id) => UNCHARTED_SYSTEMS.find((s) => s.id === id))
    .filter(Boolean);
  const decodedFrontierCount = probedFrontiers.filter((s) => isProbeDecoded(s.id)).length;

  subBody.innerHTML = `
    <div class="space-y-5">
      <section class="p-5 rounded-3xl bg-surface border border-white/10 space-y-4">
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shrink-0" style="background:${emblem.accent}26; color:${emblem.accent};">
            <i data-lucide="${escapeHtml(emblem.icon)}" class="w-7 h-7"></i>
          </div>
          <div class="min-w-0 flex-1">
            <h2 class="font-display text-2xl font-bold text-white leading-tight truncate">${escapeHtml(rank)}</h2>
            <p class="text-xs text-slate-300 mt-0.5 truncate">${escapeHtml(mod.name)} · ${escapeHtml(grade.label)} (${escapeHtml(grade.grades)})</p>
          </div>
        </div>

        <div class="space-y-1.5">
          <div class="flex justify-between text-xs font-mono tabular-nums">
            <span class="text-goldStar font-bold">${stars} / ${maxS} Stars</span>
            <span class="text-slate-300">${pct}% Mastery</span>
          </div>
          <div class="h-2.5 rounded-full bg-night overflow-hidden">
            <div class="h-full bg-gradient-to-r from-goldStar to-mintPop rounded-full transition-all duration-300" style="width:${pct}%"></div>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-2 pt-1 text-center">
          <div class="p-2.5 rounded-2xl bg-night border border-white/10">
            <p class="font-mono text-base font-bold text-skyPop tabular-nums">${Number(state.xp) || 0}</p>
            <p class="text-[11px] text-slate-300">Total XP</p>
          </div>
          <div class="p-2.5 rounded-2xl bg-night border border-white/10">
            <p class="font-mono text-base font-bold text-violetPop tabular-nums">${Number(state.stardust) || 0}</p>
            <p class="text-[11px] text-slate-300">Stardust</p>
          </div>
          <div class="p-2.5 rounded-2xl bg-night border border-white/10">
            <p class="font-mono text-base font-bold text-amber-400 tabular-nums">${Number(state.streak) || 1}d</p>
            <p class="text-[11px] text-slate-300">Galaxy Streak</p>
          </div>
        </div>

        ${boostLevel ? `
          <button id="profileBoostBtn" type="button" data-boost-level="${boostLevel.id}" class="btn-game btn-cyan w-full py-3 rounded-2xl font-display font-bold text-sm flex items-center justify-center gap-2">
            <i data-lucide="zap" class="w-4 h-4"></i>
            <span>Boost ${escapeHtml(mod.moonLabel)} ${boostLevel.id} · ${escapeHtml(boostLevel.title)}</span>
          </button>
        ` : ''}
      </section>

      <section class="p-4 rounded-2xl bg-surface border border-white/10 space-y-3">
        <div class="flex items-center justify-between text-xs">
          <span class="font-display font-bold text-sm text-white">All-Galaxy Overview</span>
          <span class="font-mono font-bold text-goldStar tabular-nums">${globalTotalStars()} / ${globalMaxStars()} ★</span>
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          ${MODULE_CATALOG.map((m) => {
            const ms = getModuleState(m.id);
            const mStars = totalStars(m.id);
            const mMax = maxStars(m.id);
            const active = m.id === mod.id;
            return `
              <button
                type="button"
                data-profile-switch-mod="${escapeHtml(m.id)}"
                class="p-3 rounded-xl bg-night border text-left space-y-1 transition ${
                  active ? 'border-skyPop/50' : 'border-white/10 hover:border-white/25'
                }"
              >
                <div class="flex items-center justify-between gap-1">
                  <i data-lucide="${escapeHtml(m.icon)}" class="w-4 h-4" style="color:${m.accent}"></i>
                  <span class="font-mono text-[10px] font-bold text-amber-400 tabular-nums">${Number(ms.streak) || 1}d</span>
                </div>
                <p class="font-display font-bold text-xs text-white truncate">${escapeHtml(m.name)}</p>
                <p class="font-mono text-[11px] text-goldStar font-bold tabular-nums">${mStars} / ${mMax} ★</p>
              </button>
            `;
          }).join('')}
        </div>
      </section>

      <section class="p-4 rounded-2xl bg-surface border border-white/10 space-y-3" aria-label="Next Horizons Probed Frontiers">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <i data-lucide="radar" class="w-4 h-4 text-skyPop shrink-0"></i>
            <h3 class="font-display font-bold text-sm text-white truncate">Next Horizons (Probed Frontiers)</h3>
          </div>
          <span class="font-mono text-[11px] font-bold text-skyPop tabular-nums shrink-0">
            ${probedFrontiers.length} / ${UNCHARTED_SYSTEMS.length}
          </span>
        </div>

        ${probedFrontiers.length > 0 ? `
          <div class="space-y-2">
            ${probedFrontiers.map((sys) => {
              const decoded = isProbeDecoded(sys.id);
              return `
                <div class="px-3 py-2.5 rounded-xl bg-night border ${decoded ? 'border-mintPop/35' : 'border-white/10'} flex items-center justify-between gap-2.5">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style="background:${sys.accent}22; color:${sys.accent};">
                      <i data-lucide="${escapeHtml(sys.icon)}" class="w-4 h-4"></i>
                    </div>
                    <div class="min-w-0">
                      <div class="flex items-center gap-1.5">
                        <p class="font-display font-bold text-xs text-white truncate">${escapeHtml(sys.name)}</p>
                        <span class="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-surface text-slate-300 shrink-0">${escapeHtml(sys.codename)}</span>
                      </div>
                      <p class="text-[11px] text-slate-400 truncate">${escapeHtml(sys.sector)}</p>
                    </div>
                  </div>
                  ${decoded ? `
                    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-mintPop/15 border border-mintPop/35 text-mintPop font-mono text-[10px] font-bold shrink-0">
                      <i data-lucide="check-circle-2" class="w-3 h-3"></i>
                      <span>Decoded</span>
                    </span>
                  ` : `
                    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-skyPop/15 border border-skyPop/30 text-skyPop font-mono text-[10px] font-bold shrink-0">
                      <i data-lucide="radio" class="w-3 h-3"></i>
                      <span>Probed</span>
                    </span>
                  `}
                </div>
              `;
            }).join('')}
          </div>
          ${decodedFrontierCount > 0 ? `
            <p class="text-[11px] text-slate-300 font-mono tabular-nums">
              ${decodedFrontierCount} of ${probedFrontiers.length} probe transmission${probedFrontiers.length === 1 ? '' : 's'} decoded.
            </p>
          ` : ''}
        ` : `
          <p class="text-xs text-slate-300 leading-relaxed">
            Explore ${UNCHARTED_SYSTEMS.length} uncharted worlds in the Galaxy Switcher — dispatch probes to intercept curiosity signals and decode riddles for +10 ✦!
          </p>
        `}

        <button id="profileExploreGalaxyBtn" type="button" class="btn-game btn-slate w-full py-2.5 rounded-xl border border-skyPop/35 font-display font-bold text-xs text-skyPop flex items-center justify-center gap-2">
          <i data-lucide="radar" class="w-3.5 h-3.5"></i>
          <span>Explore Galaxy Catalog</span>
          <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
        </button>
      </section>

      <section class="space-y-2.5">
        <h3 class="font-display font-bold text-base text-white">${escapeHtml(mod.planetLabel)} Mastery</h3>
        <div class="space-y-2.5">
          ${mod.worlds.map((w) => {
            const wp = getWorldProgress(w.id, mod.id);
            return `
              <div class="p-3.5 rounded-2xl bg-surface border border-white/10 space-y-2">
                <div class="flex items-center justify-between gap-2 text-xs">
                  <span class="font-display font-bold text-white truncate">${escapeHtml(w.name)}</span>
                  <span class="font-mono font-bold tabular-nums shrink-0" style="color:${w.accent}">${wp.earned} / ${wp.max} ★</span>
                </div>
                <div class="h-2 rounded-full bg-night overflow-hidden">
                  <div class="h-full rounded-full transition-all duration-300" style="width:${wp.pct}%; background-color:${w.accent};"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <section class="space-y-2.5">
        <h3 class="font-display font-bold text-base text-white">All ${mod.levels.length} ${escapeHtml(mod.moonLabel)}s</h3>
        <div class="space-y-2">
          ${mod.levels.map((lv) => {
            const s = Number(modState.stars[lv.id]) || 0;
            const u = isLevelUnlocked(lv.id, mod.id);
            return `
              <button
                type="button"
                data-profile-level="${lv.id}"
                class="w-full px-4 py-3 rounded-2xl bg-surface border border-white/10 flex items-center justify-between gap-3 text-left transition ${
                  u ? 'hover:border-skyPop/45 cursor-pointer' : 'opacity-50'
                }"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <span class="w-8 h-8 rounded-xl bg-night flex items-center justify-center font-mono text-xs font-bold tabular-nums shrink-0" style="color:${u ? lv.accent : '#64748B'}">
                    ${lv.id}
                  </span>
                  <div class="min-w-0">
                    <p class="font-display font-semibold text-sm text-white truncate">${escapeHtml(lv.title)}</p>
                    <p class="text-[11px] text-slate-300 truncate">${escapeHtml(lv.worldName)}</p>
                  </div>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <div class="flex gap-0.5">
                    ${[1, 2, 3].map((n) => `
                      <i data-lucide="star" class="w-4 h-4 ${s >= n ? 'text-goldStar fill-goldStar' : 'text-slate-600'}"></i>
                    `).join('')}
                  </div>
                  <i data-lucide="${u ? 'chevron-right' : 'lock'}" class="w-4 h-4 text-slate-400"></i>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </section>
    </div>
  `;

  refreshIcons(subBody);

  const boostBtn = subBody.querySelector('#profileBoostBtn');
  if (boostBtn) {
    boostBtn.addEventListener('click', () => {
      const id = Number(boostBtn.getAttribute('data-boost-level'));
      SFX.tap();
      if (typeof actions.onStartLevel === 'function') actions.onStartLevel(id);
    });
  }

  const exploreGalaxyBtn = subBody.querySelector('#profileExploreGalaxyBtn');
  if (exploreGalaxyBtn) {
    exploreGalaxyBtn.addEventListener('click', () => {
      SFX.tap();
      if (typeof actions.onOpenGalaxy === 'function') actions.onOpenGalaxy();
    });
  }

  subBody.querySelectorAll('[data-profile-switch-mod]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-profile-switch-mod');
      if (targetId && targetId !== mod.id && typeof actions.onSwitchModule === 'function') {
        SFX.launch();
        actions.onSwitchModule(targetId);
      }
    });
  });

  subBody.querySelectorAll('[data-profile-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.getAttribute('data-profile-level'));
      if (!isLevelUnlocked(id, mod.id)) {
        SFX.locked();
        showToast(`Earn at least 1 Star in ${mod.moonLabel} ${id - 1} to unlock!`, 'warn');
        return;
      }
      SFX.tap();
      if (typeof actions.onStartLevel === 'function') actions.onStartLevel(id);
    });
  });
}
