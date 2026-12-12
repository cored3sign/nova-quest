import { refreshIcons } from './icons.js';

let toastTimer = null;

const VARIANT_STYLES = {
  info: {
    icon: 'info',
    iconClass: 'text-skyPop',
    borderClass: 'border-skyPop/40'
  },
  success: {
    icon: 'check-circle-2',
    iconClass: 'text-mintPop',
    borderClass: 'border-mintPop/45'
  },
  warn: {
    icon: 'lock',
    iconClass: 'text-goldStar',
    borderClass: 'border-goldStar/45'
  },
  error: {
    icon: 'alert-circle',
    iconClass: 'text-coralPop',
    borderClass: 'border-coralPop/45'
  },
  unlock: {
    icon: 'sparkles',
    iconClass: 'text-violetPop',
    borderClass: 'border-violetPop/45'
  }
};

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

export function showToast(msg, variant = 'info') {
  const el = document.getElementById('toast');
  if (!el) return;

  const style = VARIANT_STYLES[variant] || VARIANT_STYLES.info;
  el.className = `absolute left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2 w-max max-w-[92%] rounded-2xl bg-card border ${style.borderClass} text-xs font-semibold text-white shadow-xl animate-fade-in`;
  el.style.top = 'calc(4rem + var(--safe-top, 0px))';
  el.style.top = 'calc(4rem + max(env(safe-area-inset-top, 0px), var(--safe-top, 0px)))';
  el.innerHTML = `
    <i data-lucide="${style.icon}" class="w-3.5 h-3.5 shrink-0 ${style.iconClass}"></i>
    <span class="leading-snug">${escapeHtml(msg)}</span>
  `;

  refreshIcons(el);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add('hidden');
    el.classList.remove('flex');
  }, 2600);
}
