import { STORE_ITEMS } from '../engine/storeCatalog.js';
import { state, purchaseStoreItem, equipStoreItem } from '../engine/state.js';
import { SFX } from '../engine/sfx.js';
import { spawnFloatingReward, burstAt, staggerIn } from '../engine/gameFeel.js';
import { refreshIcons } from './icons.js';
import { showToast } from './toast.js';

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function isOwned(item) {
  if (item.category === 'emblems') return state.inventory.ownedEmblems.includes(item.id);
  if (item.category === 'themes') return state.inventory.ownedThemes.includes(item.id);
  if (item.category === 'bursts') return state.inventory.ownedBursts.includes(item.id);
  return false;
}

function isEquipped(item) {
  if (item.category === 'emblems') return state.equipped.emblem === item.id;
  if (item.category === 'themes') return state.equipped.theme === item.id;
  if (item.category === 'bursts') return state.equipped.burst === item.id;
  return false;
}

export function renderOutpostStore(container, actions = {}) {
  if (!container) return;

  const dust = Number(state.stardust) || 0;

  function renderCosmeticCard(item) {
    const owned = isOwned(item);
    const equipped = isEquipped(item);
    const canAfford = dust >= item.price;

    return `
      <div class="p-3.5 rounded-2xl bg-surface border ${equipped ? 'border-mintPop/50' : 'border-white/10'} flex flex-col justify-between gap-3">
        <div class="space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style="background:${item.accent}24; color:${item.accent};">
              <i data-lucide="${escapeHtml(item.icon)}" class="w-5 h-5"></i>
            </div>
            ${Array.isArray(item.swatches) ? `
              <div class="flex items-center gap-1 pt-1">
                ${item.swatches.map((sw) => `<span class="w-3.5 h-3.5 rounded-full border border-white/25" style="background:${sw};"></span>`).join('')}
              </div>
            ` : ''}
          </div>
          <div>
            <p class="font-display font-bold text-xs text-white leading-snug">${escapeHtml(item.name)}</p>
            <p class="text-[11px] text-slate-300 mt-0.5 leading-snug">${escapeHtml(item.desc)}</p>
          </div>
        </div>

        ${equipped ? `
          <span class="w-full py-2 rounded-xl bg-mintPop/15 border border-mintPop/35 text-mintPop font-display font-bold text-[11px] flex items-center justify-center gap-1">
            <i data-lucide="check" class="w-3.5 h-3.5"></i>
            <span>Equipped</span>
          </span>
        ` : owned ? `
          <button type="button" data-store-equip="${escapeHtml(item.id)}" class="btn-game btn-slate w-full py-2 rounded-xl font-display font-bold text-xs">
            Equip
          </button>
        ` : `
          <button type="button" data-store-buy="${escapeHtml(item.id)}" class="btn-game ${canAfford ? 'btn-violet' : 'btn-slate opacity-75'} w-full py-2 rounded-xl font-display font-bold text-xs flex items-center justify-center gap-1 tabular-nums">
            <i data-lucide="gem" class="w-3 h-3"></i>
            <span>${item.price}</span>
          </button>
        `}
      </div>
    `;
  }

  container.innerHTML = `
    <div class="space-y-5">
      <div class="p-4 rounded-3xl bg-surface border border-violetPop/35 space-y-3">
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-11 h-11 rounded-2xl bg-violetPop/20 text-violetPop flex items-center justify-center shrink-0">
              <i data-lucide="store" class="w-5 h-5"></i>
            </div>
            <div class="min-w-0">
              <h3 class="font-display text-lg font-bold text-white leading-tight">Cosmic Outpost</h3>
              <p class="text-xs text-slate-300">Spend Stardust earned from Stars, Sparks &amp; Secrets.</p>
            </div>
          </div>
          <div class="px-3 py-1.5 rounded-2xl bg-night border border-violetPop/40 flex items-center gap-1.5 font-mono text-sm font-bold text-violetPop tabular-nums shrink-0">
            <i data-lucide="gem" class="w-4 h-4"></i>
            <span>${dust}</span>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-2 text-center">
          <div class="px-2 py-2 rounded-xl bg-night border border-white/10">
            <div class="flex items-center justify-center gap-1 text-violetPop font-mono text-sm font-bold tabular-nums">
              <i data-lucide="radar" class="w-3.5 h-3.5"></i>
              <span>${Number(state.inventory.hintBeacons) || 0}</span>
            </div>
            <p class="text-[10px] text-slate-300 mt-0.5">Hint Beacons</p>
          </div>
          <div class="px-2 py-2 rounded-xl bg-night border border-white/10">
            <div class="flex items-center justify-center gap-1 text-skyPop font-mono text-sm font-bold tabular-nums">
              <i data-lucide="shield" class="w-3.5 h-3.5"></i>
              <span>${Number(state.inventory.streakShields) || 0}</span>
            </div>
            <p class="text-[10px] text-slate-300 mt-0.5">Streak Shields</p>
          </div>
          <div class="px-2 py-2 rounded-xl bg-night border border-white/10">
            <div class="flex items-center justify-center gap-1 text-goldStar font-mono text-sm font-bold tabular-nums">
              <i data-lucide="fast-forward" class="w-3.5 h-3.5"></i>
              <span>${Number(state.inventory.timeWarps) || 0}</span>
            </div>
            <p class="text-[10px] text-slate-300 mt-0.5">Time Warps</p>
          </div>
        </div>
      </div>

      <section class="space-y-2.5">
        <h4 class="font-display font-bold text-sm text-white">Mission Boosts</h4>
        <div class="space-y-2.5">
          ${STORE_ITEMS.boosts.map((item) => {
            const count = Number(state.inventory[item.inventoryKey]) || 0;
            const canAfford = dust >= item.price;
            return `
              <div class="p-3.5 rounded-2xl bg-surface border border-white/10 flex items-center justify-between gap-3">
                <div class="flex items-start gap-3 min-w-0">
                  <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5" style="background:${item.accent}24; color:${item.accent};">
                    <i data-lucide="${escapeHtml(item.icon)}" class="w-5 h-5"></i>
                  </div>
                  <div class="min-w-0">
                    <div class="flex items-center gap-2">
                      <p class="font-display font-bold text-sm text-white truncate">${escapeHtml(item.name)}</p>
                      <span class="px-1.5 py-0.5 rounded-md bg-night font-mono text-[10px] text-slate-200 tabular-nums shrink-0">Owned: ${count}</span>
                    </div>
                    <p class="text-xs text-slate-300 mt-0.5 leading-snug">${escapeHtml(item.desc)}</p>
                  </div>
                </div>
                <button type="button" data-store-buy="${escapeHtml(item.id)}" class="btn-game ${canAfford ? 'btn-gold' : 'btn-slate opacity-75'} px-3 py-2 rounded-xl font-display font-bold text-xs flex items-center gap-1 shrink-0 tabular-nums">
                  <i data-lucide="gem" class="w-3.5 h-3.5"></i>
                  <span>${item.price}</span>
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <section class="space-y-2.5">
        <h4 class="font-display font-bold text-sm text-white">Cosmos Themes</h4>
        <div class="grid grid-cols-2 gap-2.5">
          ${STORE_ITEMS.themes.map(renderCosmeticCard).join('')}
        </div>
      </section>

      <section class="space-y-2.5">
        <h4 class="font-display font-bold text-sm text-white">Starship Emblems</h4>
        <div class="grid grid-cols-2 gap-2.5">
          ${STORE_ITEMS.emblems.map(renderCosmeticCard).join('')}
        </div>
      </section>

      <section class="space-y-2.5">
        <h4 class="font-display font-bold text-sm text-white">Victory Burst FX</h4>
        <div class="grid grid-cols-2 gap-2.5">
          ${STORE_ITEMS.bursts.map(renderCosmeticCard).join('')}
        </div>
      </section>
    </div>
  `;

  refreshIcons(container);
  staggerIn(container, '[data-store-buy], [data-store-equip]', { step: 32, max: 12, distance: 10 });

  container.querySelectorAll('[data-store-buy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-store-buy');
      const res = purchaseStoreItem(id);
      if (!res.ok) {
        SFX.locked();
        showToast(res.reason, 'warn');
        return;
      }
      SFX.unlock();
      burstAt(btn, { count: 16, distance: 66, colors: ['#FDE68A', '#38BDF8', '#A78BFA'] });
      spawnFloatingReward(`-${res.item.cost} ✦`, { anchorEl: btn, color: '#F472B6' });
      showToast(`Acquired ${res.item.name}!`, 'success');
      if (res.item.category === 'themes' && typeof document !== 'undefined') {
        document.documentElement.dataset.theme = res.item.id;
      }
      if (typeof actions.onStoreUpdate === 'function') actions.onStoreUpdate();
      renderOutpostStore(container, actions);
    });
  });

  container.querySelectorAll('[data-store-equip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-store-equip');
      const res = equipStoreItem(id);
      if (!res.ok) {
        SFX.locked();
        showToast(res.reason, 'warn');
        return;
      }
      SFX.tap();
      showToast(`Equipped ${res.item.name}`, 'info');
      if (res.item.category === 'themes' && typeof document !== 'undefined') {
        document.documentElement.dataset.theme = res.item.id;
      }
      if (typeof actions.onStoreUpdate === 'function') actions.onStoreUpdate();
      renderOutpostStore(container, actions);
    });
  });
}
