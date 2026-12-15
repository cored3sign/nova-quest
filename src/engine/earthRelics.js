/**
 * Nova Quest — Earth History Relics (Interactive Reading Discovery Collectibles, v4.7.0)
 *
 * Turns real-world Earth historical figures & milestones inside lessons into glowing,
 * clickable discovery links. Tapping one opens an ornate Relic Popup Reward and awards
 * +8 ✦ Stardust & +10 XP on first discovery—rewarding attentive reading across all 60 Moons!
 */
import { SFX } from './sfx.js';
import { spawnFloatingReward } from './gameFeel.js';
import { claimEarthRelic, isRelicDiscovered } from './state.js';
import { refreshIcons } from '../ui/icons.js';

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

export function getRelicId(moduleId, levelId) {
  return `${moduleId}-r${levelId}`;
}

/**
 * Extracts searchable historical keywords from lv.history.who (e.g. "Isaac Newton", "Al-Khwarizmi",
 * "Nikola Tesla", "Grace Hopper", "Uruk") and turns the first match inside lesson text into a
 * glowing clickable Earth Relic link. Always safe against HTML injection.
 */
export function linkifyEarthRelicInText(plainText, moduleId, level) {
  const safe = escapeHtml(plainText || '');
  if (!level || !level.history || !level.history.who) return safe;

  const relicId = getRelicId(moduleId, level.id);
  const discovered = isRelicDiscovered(relicId);
  const whoRaw = String(level.history.who);

  // Build candidate phrases from lv.history.who (full name, parentheticals stripped, last name >= 5 chars)
  const cleaned = whoRaw.replace(/\([^)]*\)/g, '').trim();
  const candidates = [];
  if (cleaned.length >= 4) candidates.push(cleaned);
  cleaned.split(/,|&|\band\b|\//i).forEach((part) => {
    const p = part.trim();
    if (p.length >= 4) candidates.push(p);
    const words = p.split(/\s+/);
    const last = words[words.length - 1];
    if (last && last.length >= 5 && !/^(Builders|Scholars|Engineers|Thinkers|Ancient|Early|Modern)$/i.test(last)) {
      candidates.push(last);
    }
  });

  // Deduplicate & sort longest-first so full names match before surnames
  const unique = Array.from(new Set(candidates)).sort((a, b) => b.length - a.length);

  for (let i = 0; i < unique.length; i += 1) {
    const term = escapeHtml(unique[i]);
    const idx = safe.toLowerCase().indexOf(term.toLowerCase());
    if (idx !== -1) {
      const matched = safe.slice(idx, idx + term.length);
      const pill = `<button type="button" data-open-relic="${escapeHtml(relicId)}" class="inline-flex items-center gap-1 px-1.5 py-0.5 mx-0.5 rounded-md font-semibold border transition align-baseline cursor-pointer ${
        discovered
          ? 'bg-mintPop/15 border-mintPop/40 text-emerald-200 hover:bg-mintPop/25'
          : 'bg-goldStar/15 border-goldStar/45 text-amber-200 hover:bg-goldStar/25 animate-pulse'
      }"><span>${matched}</span><span class="font-mono text-[9px] opacity-90">${discovered ? '✓' : '✦'}</span></button>`;
      return safe.slice(0, idx) + pill + safe.slice(idx + term.length);
    }
  }
  return safe;
}

/**
 * Renders a compact clickable Earth Relic discovery chip (shown inside Stage 1 comic cards
 * so every single Moon has a guaranteed, rewarding Earth History discovery link).
 */
export function renderEarthRelicChip(moduleId, level) {
  if (!level || !level.history || !level.history.who) return '';
  const relicId = getRelicId(moduleId, level.id);
  const discovered = isRelicDiscovered(relicId);

  return `
    <button
      type="button"
      data-open-relic="${escapeHtml(relicId)}"
      class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border transition ${
        discovered
          ? 'bg-mintPop/12 border-mintPop/35 text-mintPop hover:bg-mintPop/20'
          : 'bg-goldStar/15 border-goldStar/45 text-goldStar hover:bg-goldStar/25'
      }"
    >
      <i data-lucide="${discovered ? 'check-circle-2' : 'sparkles'}" class="w-3.5 h-3.5 shrink-0"></i>
      <span class="truncate max-w-[210px]">Earth Relic: ${escapeHtml(level.history.who)}</span>
      ${discovered ? '' : '<span class="px-1.5 py-0.2 rounded-full bg-goldStar/20 text-[9px]">+8 ✦</span>'}
    </button>
  `;
}

/**
 * Opens an ornate Earth History Relic Popup Reward modal and awards +8 ✦ Stardust on first find.
 */
export function openEarthRelicModal(moduleId, level, anchorEl = null, onChromeSync = null) {
  if (!level || !level.history || typeof document === 'undefined') return;
  const relicId = getRelicId(moduleId, level.id);
  const res = claimEarthRelic(relicId);

  if (res.newlyFound) {
    SFX.unlock();
    spawnFloatingReward('+8 ✦ EARTH RELIC FOUND!', { anchorEl, color: '#FDE68A' });
    if (typeof onChromeSync === 'function') onChromeSync();
  } else {
    SFX.tap();
  }

  // Remove any existing relic modal
  const prev = document.getElementById('earthRelicOverlay');
  if (prev && prev.parentNode) prev.parentNode.removeChild(prev);

  const overlay = document.createElement('div');
  overlay.id = 'earthRelicOverlay';
  overlay.className =
    'fixed inset-0 z-[90] bg-night/80 backdrop-blur-sm flex items-center justify-center p-5 animate-fade-in';
  overlay.innerHTML = `
    <div class="w-full max-w-sm rounded-3xl bg-surface border border-goldStar/45 p-5 space-y-4 shadow-2xl animate-spring" style="background:linear-gradient(155deg, rgba(251,191,36,0.14), rgba(15,23,42,0.96) 48%); box-shadow: 0 20px 50px rgba(0,0,0,0.6), inset 0 1px 0 rgba(254,243,199,0.2);">
      <div class="flex items-start justify-between gap-2">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-goldStar/15 border border-goldStar/40 font-mono text-[10px] font-bold uppercase tracking-wider text-goldStar">
          <i data-lucide="globe" class="w-3.5 h-3.5"></i>
          <span>${res.newlyFound ? 'Earth Relic Discovered!' : 'Earth History Relic'}</span>
        </span>
        <button id="relicCloseBtn" type="button" aria-label="Close Earth Relic" class="w-8 h-8 rounded-xl bg-night/80 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
      </div>

      <div class="space-y-1.5">
        <p class="font-mono text-xs font-bold text-amber-300">${escapeHtml(level.history.era || 'Earth Archive')}</p>
        <h3 class="font-display text-2xl font-bold text-white leading-tight">${escapeHtml(level.history.who)}</h3>
      </div>

      <div class="p-3.5 rounded-2xl bg-night/75 border border-white/10 text-sm text-slate-200 leading-relaxed">
        ${escapeHtml(level.history.story)}
      </div>

      <div class="flex items-center justify-between gap-2 pt-1">
        ${res.newlyFound ? `
          <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-mintPop/15 border border-mintPop/40 font-mono text-xs font-bold text-mintPop">
            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
            <span>+${res.stardustGain} ✦ · +${res.xpGain} XP</span>
          </span>
        ` : `
          <span class="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-mintPop">
            <i data-lucide="check-circle-2" class="w-4 h-4"></i>
            <span>Collected in Archive</span>
          </span>
        `}
        <button id="relicCollectBtn" type="button" class="btn-game btn-cyan px-4 py-2.5 rounded-xl font-display font-bold text-xs">
          Awesome!
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  refreshIcons(overlay);

  const close = () => {
    SFX.tap();
    if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
  };

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  const closeBtn = overlay.querySelector('#relicCloseBtn');
  if (closeBtn) closeBtn.addEventListener('click', close);
  const okBtn = overlay.querySelector('#relicCollectBtn');
  if (okBtn) okBtn.addEventListener('click', close);
}
