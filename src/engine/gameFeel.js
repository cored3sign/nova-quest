/**
 * Nova Quest — Game-Feel & Juice Engine (v4.4.0, inspired by HKUDS/Game-Anything)
 * Provides floating reward popups (+5 ✦, COMBO ×3!), micro-celebration bursts,
 * and automatic prefers-reduced-motion accessibility compliance.
 */

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (_) {
    return false;
  }
}

/**
 * Spawns a crisp floating reward popup near an element (or screen center) that rises and fades.
 */
export function spawnFloatingReward(text, options = {}) {
  if (typeof document === 'undefined' || !text) return;
  const { anchorEl = null, color = '#FDE68A', bg = 'rgba(15, 23, 42, 0.92)' } = options;

  let left = window.innerWidth / 2;
  let top = window.innerHeight * 0.42;

  if (anchorEl && typeof anchorEl.getBoundingClientRect === 'function') {
    const rect = anchorEl.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      left = rect.left + rect.width / 2;
      top = Math.max(64, rect.top - 8);
    }
  }

  const el = document.createElement('div');
  el.textContent = String(text);
  el.setAttribute('aria-hidden', 'true');
  el.style.position = 'fixed';
  el.style.left = `${Math.round(left)}px`;
  el.style.top = `${Math.round(top)}px`;
  el.style.transform = 'translate(-50%, 0) scale(0.92)';
  el.style.zIndex = '9999';
  el.style.pointerEvents = 'none';
  el.style.padding = '5px 12px';
  el.style.borderRadius = '9999px';
  el.style.fontFamily = '"JetBrains Mono", monospace';
  el.style.fontSize = '12px';
  el.style.fontWeight = '700';
  el.style.letterSpacing = '0.02em';
  el.style.color = color;
  el.style.background = bg;
  el.style.border = `1px solid ${color}66`;
  el.style.boxShadow = `0 8px 24px rgba(0, 0, 0, 0.45), 0 0 12px ${color}33`;
  el.style.opacity = '1';

  const reduced = prefersReducedMotion();
  el.style.transition = reduced
    ? 'opacity 280ms ease-out'
    : 'transform 760ms cubic-bezier(0.22, 1, 0.36, 1), opacity 760ms ease-out';

  document.body.appendChild(el);

  window.requestAnimationFrame(() => {
    if (reduced) {
      el.style.opacity = '0';
    } else {
      el.style.transform = 'translate(-50%, -44px) scale(1.06)';
      el.style.opacity = '0';
    }
  });

  window.setTimeout(() => {
    if (el.parentNode) el.parentNode.removeChild(el);
  }, reduced ? 320 : 800);
}
