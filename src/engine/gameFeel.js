/**
 * Nova Quest — Game-Feel & Juice Engine (v4.9.0, guided by HKUDS/Game-Anything feel budgets)
 *
 * Shared motion toolkit: floating rewards, rolling counters, bursts, lab celebration,
 * staggered entrances, typewriter text, and the warp transition.
 *
 * Rules every helper follows:
 *  - Only `transform` and `opacity` are animated (cheap on the 2013 iMac and Moto X4).
 *  - Particle counts are capped, and halved in Eco mode.
 *  - Reduce Motion (in-app setting OR the OS preference) swaps motion for a steady cue
 *    that carries the same information.
 */
import { state } from './state.js';

export function prefersReducedMotion() {
  if (state && state.reduceMotion) return true;
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (_) {
    return false;
  }
}

/** Mirrors the in-app Reduce Motion setting onto <html> so CSS can calm every animation. */
export function applyMotionPreference() {
  if (typeof document === 'undefined' || !document.documentElement) return;
  document.documentElement.classList.toggle('reduce-motion', Boolean(state && state.reduceMotion));
}

function particleBudget(n) {
  const capped = Math.min(n, 40);
  return state && state.ecoMode ? Math.max(4, Math.round(capped / 2)) : capped;
}

function canAnimate(el) {
  return Boolean(el && typeof el.animate === 'function');
}

function centerOf(anchorEl) {
  if (anchorEl && typeof anchorEl.getBoundingClientRect === 'function') {
    const rect = anchorEl.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, rect };
    }
  }
  return { x: window.innerWidth / 2, y: window.innerHeight * 0.42, rect: null };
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

/**
 * Tweens a number inside an element over 300–600 ms (Game-Anything budget).
 * format(n) controls the text, e.g. (n) => `+${n} XP`.
 * Under Reduce Motion the final value is shown immediately.
 */
export function tweenNumber(el, to, options = {}) {
  if (!el) return;
  const target = Math.round(Number(to) || 0);
  const format = typeof options.format === 'function' ? options.format : (n) => String(n);
  const duration = Number(options.duration) || 500;
  const from = Number.isFinite(Number(options.from))
    ? Math.round(Number(options.from))
    : Number.isFinite(el._tweenValue)
      ? el._tweenValue
      : target;

  if (el._tweenRaf) {
    window.cancelAnimationFrame(el._tweenRaf);
    el._tweenRaf = 0;
  }

  if (prefersReducedMotion() || from === target) {
    el._tweenValue = target;
    el.textContent = format(target);
    return;
  }

  const start = window.performance.now();
  el.textContent = format(from);

  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const value = Math.round(from + (target - from) * eased);
    el._tweenValue = value;
    el.textContent = format(value);
    if (t < 1) {
      el._tweenRaf = window.requestAnimationFrame(step);
    } else {
      el._tweenRaf = 0;
      el._tweenValue = target;
      el.textContent = format(target);
    }
  };
  el._tweenRaf = window.requestAnimationFrame(step);

  if (canAnimate(el) && target > from) {
    el.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.18)', offset: 0.3 }, { transform: 'scale(1)' }],
      { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  }
}

/**
 * Radial sparkle burst around an element or point. Cheap DOM particles driven by WAAPI.
 */
export function burstAt(anchorEl, options = {}) {
  if (typeof document === 'undefined') return;
  if (prefersReducedMotion()) return;
  const {
    count = 14,
    colors = ['#FDE68A', '#38BDF8', '#34D399', '#F472B6'],
    distance = 64,
    duration = 640
  } = options;

  const { x, y } = centerOf(anchorEl);
  const n = particleBudget(count);

  for (let i = 0; i < n; i += 1) {
    const dot = document.createElement('div');
    const size = 4 + (i % 3) * 2;
    dot.setAttribute('aria-hidden', 'true');
    dot.style.position = 'fixed';
    dot.style.left = `${Math.round(x - size / 2)}px`;
    dot.style.top = `${Math.round(y - size / 2)}px`;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.borderRadius = '9999px';
    dot.style.background = colors[i % colors.length];
    dot.style.boxShadow = `0 0 8px ${colors[i % colors.length]}`;
    dot.style.pointerEvents = 'none';
    dot.style.zIndex = '9998';
    document.body.appendChild(dot);

    const angle = (i / n) * Math.PI * 2 + (i % 2 ? 0.2 : -0.2);
    const dist = distance * (0.6 + (i % 4) * 0.18);
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;

    if (canAnimate(dot)) {
      const anim = dot.animate(
        [
          { transform: 'translate(0, 0) scale(1)', opacity: 1 },
          { transform: `translate(${dx}px, ${dy}px) scale(0.2)`, opacity: 0 }
        ],
        { duration: duration + (i % 5) * 40, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
      );
      anim.onfinish = () => {
        if (dot.parentNode) dot.parentNode.removeChild(dot);
      };
    } else if (dot.parentNode) {
      dot.parentNode.removeChild(dot);
    }
  }
}

/**
 * Celebration for a completed 3D mission. Works for every lab because it lives in the view layer:
 * an expanding ring, a sparkle burst, and a brief canvas push. The HUD does not move.
 * Reduce Motion: a steady soft glow that fades, no particles and no push.
 */
export function celebrateLabComplete(stageEl, canvasEl) {
  if (typeof document === 'undefined' || !stageEl) return;

  if (!stageEl.style.position) stageEl.style.position = 'relative';

  const ring = document.createElement('div');
  ring.setAttribute('aria-hidden', 'true');
  ring.style.cssText =
    'position:absolute;left:50%;top:50%;width:120px;height:120px;margin:-60px 0 0 -60px;' +
    'border-radius:9999px;border:3px solid #34D399;pointer-events:none;z-index:5;' +
    'box-shadow:0 0 24px rgba(52,211,153,0.55), inset 0 0 18px rgba(52,211,153,0.35);';
  stageEl.appendChild(ring);

  if (prefersReducedMotion()) {
    ring.style.opacity = '0.7';
    ring.style.transform = 'scale(1.6)';
    ring.style.transition = 'opacity 600ms ease-out';
    window.requestAnimationFrame(() => {
      ring.style.opacity = '0';
    });
    window.setTimeout(() => {
      if (ring.parentNode) ring.parentNode.removeChild(ring);
    }, 680);
    return;
  }

  if (canAnimate(ring)) {
    const a = ring.animate(
      [
        { transform: 'scale(0.2)', opacity: 0.95 },
        { transform: 'scale(2.6)', opacity: 0 }
      ],
      { duration: 720, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
    );
    a.onfinish = () => {
      if (ring.parentNode) ring.parentNode.removeChild(ring);
    };
  }

  if (canvasEl && canAnimate(canvasEl)) {
    canvasEl.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.035)', offset: 0.3 }, { transform: 'scale(1)' }],
      { duration: 460, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  }

  burstAt(stageEl, {
    count: 26,
    distance: 96,
    duration: 760,
    colors: ['#34D399', '#FDE68A', '#38BDF8', '#A78BFA']
  });
}

/**
 * Staggers the entrance of matching children. Plays once; safe to call after every render.
 */
export function staggerIn(root, selector, options = {}) {
  if (!root || typeof root.querySelectorAll !== 'function') return;
  if (prefersReducedMotion()) return;
  const { step = 45, max = 12, distance = 14 } = options;
  const items = Array.prototype.slice.call(root.querySelectorAll(selector), 0, max);
  items.forEach((el, i) => {
    if (!canAnimate(el)) return;
    el.animate(
      [
        { opacity: 0, transform: `translateY(${distance}px)` },
        { opacity: 1, transform: 'translateY(0)' }
      ],
      {
        duration: 320,
        delay: i * step,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'backwards'
      }
    );
  });
}

/**
 * Types text into an element one character at a time. Returns { finish, cancel }.
 * Under Reduce Motion the full text appears immediately.
 */
export function typewriter(el, text, options = {}) {
  const full = String(text || '');
  const cps = Number(options.cps) || 55;
  const onDone = typeof options.onDone === 'function' ? options.onDone : null;
  let timer = 0;
  let done = false;

  const complete = () => {
    if (done) return;
    done = true;
    if (timer) window.clearTimeout(timer);
    timer = 0;
    if (el) el.textContent = full;
    if (onDone) onDone();
  };

  if (!el || prefersReducedMotion()) {
    complete();
    return { finish: complete, cancel: complete, isDone: () => true };
  }

  let i = 0;
  el.textContent = '';
  const tick = () => {
    if (done) return;
    i += 1;
    el.textContent = full.slice(0, i);
    if (i >= full.length) {
      complete();
      return;
    }
    const ch = full.charAt(i - 1);
    const pause = ch === ',' || ch === '.' || ch === '!' || ch === '?' ? 140 : 0;
    timer = window.setTimeout(tick, Math.round(1000 / cps) + pause);
  };
  timer = window.setTimeout(tick, 60);

  return {
    finish: complete,
    cancel: () => {
      done = true;
      if (timer) window.clearTimeout(timer);
      timer = 0;
    },
    isDone: () => done
  };
}

/**
 * Full-screen warp streak transition. onMidpoint fires when the screen is fully covered
 * (about 420 ms), so the caller can swap the Star System unseen. Reduce Motion: a quick fade.
 */
export function playWarpTransition(onMidpoint, accent = '#38BDF8') {
  const run = typeof onMidpoint === 'function' ? onMidpoint : () => {};
  if (typeof document === 'undefined') {
    run();
    return;
  }

  const overlay = document.createElement('div');
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.cssText =
    'position:fixed;top:0;right:0;bottom:0;left:0;z-index:10000;pointer-events:none;overflow:hidden;' +
    'background:radial-gradient(circle at 50% 50%, rgba(6,9,19,0.0) 0%, rgba(6,9,19,0.92) 70%);opacity:0;';
  document.body.appendChild(overlay);

  const finish = () => {
    if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
  };

  if (prefersReducedMotion() || !canAnimate(overlay)) {
    overlay.style.background = 'rgba(6,9,19,0.96)';
    overlay.style.transition = 'opacity 160ms ease-out';
    window.requestAnimationFrame(() => {
      overlay.style.opacity = '1';
    });
    window.setTimeout(() => {
      run();
      overlay.style.opacity = '0';
      window.setTimeout(finish, 220);
    }, 180);
    return;
  }

  const streaks = particleBudget(32);
  for (let i = 0; i < streaks; i += 1) {
    const s = document.createElement('div');
    const angle = (i / streaks) * 360 + (i % 3) * 4;
    const len = 90 + (i % 5) * 40;
    s.style.cssText =
      `position:absolute;left:50%;top:50%;width:${len}px;height:2px;margin-top:-1px;` +
      `transform-origin:0 50%;transform:rotate(${angle}deg) translateX(0);` +
      `background:linear-gradient(90deg, rgba(255,255,255,0), ${i % 4 === 0 ? accent : '#E0F2FE'});border-radius:2px;`;
    overlay.appendChild(s);
    s.animate(
      [
        { transform: `rotate(${angle}deg) translateX(20px) scaleX(0.2)`, opacity: 0 },
        { transform: `rotate(${angle}deg) translateX(40vmax) scaleX(1.6)`, opacity: 1, offset: 0.7 },
        { transform: `rotate(${angle}deg) translateX(70vmax) scaleX(2)`, opacity: 0 }
      ],
      { duration: 720, delay: (i % 6) * 22, easing: 'cubic-bezier(0.55, 0, 0.9, 0.4)', fill: 'forwards' }
    );
  }

  overlay.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 380,
    easing: 'ease-in',
    fill: 'forwards'
  });

  window.setTimeout(() => {
    run();
    const out = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 340,
      easing: 'ease-out',
      fill: 'forwards'
    });
    out.onfinish = finish;
  }, 420);

  window.setTimeout(finish, 1500);
}

let activeComboBanner = null;
let activeComboTimer = 0;

/**
 * Full-screen lightweight canvas fireworks celebration overlay.
 * Launches staggered radial multi-color bursts with trailing particles, gentle gravity,
 * twinkle fade, and guaranteed DOM cleanup (~1.9s max safety timeout).
 */
export function launchCelebrationFireworks(opts = {}) {
  if (typeof document === 'undefined' || prefersReducedMotion()) return;
  if (typeof window === 'undefined' || !document.body) return;

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.right = '0';
  canvas.style.bottom = '0';
  canvas.style.left = '0';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';

  const width = window.innerWidth || 1024;
  const height = window.innerHeight || 768;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const ctx = canvas.getContext && canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(dpr, dpr);

  document.body.appendChild(canvas);

  const palette = ['#38BDF8', '#FBBF24', '#34D399', '#A78BFA', '#FB7185'];
  const burstCount = Math.max(1, Math.min(8, Number(opts.bursts) || 4));
  const perBurst = state && state.ecoMode ? 16 : 26;
  const particles = [];
  const timers = [];
  let rafId = 0;
  let cleaned = false;
  let lastTime = window.performance && typeof window.performance.now === 'function'
    ? window.performance.now()
    : Date.now();
  let safetyTimer = 0;

  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (safetyTimer) {
      window.clearTimeout(safetyTimer);
      safetyTimer = 0;
    }
    for (let i = 0; i < timers.length; i += 1) {
      window.clearTimeout(timers[i]);
    }
    if (canvas.parentNode) {
      canvas.parentNode.removeChild(canvas);
    }
  };

  const spawnBurst = (cx, cy, primaryColor, secondaryColor) => {
    if (cleaned) return;
    for (let i = 0; i < perBurst; i += 1) {
      const angle = (i / perBurst) * Math.PI * 2 + (Math.random() - 0.5) * 0.28;
      const speed = 115 + Math.random() * 195;
      particles.push({
        x: cx,
        y: cy,
        px: cx,
        py: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 0.72 + Math.random() * 0.42,
        size: 1.8 + Math.random() * 2.2,
        color: i % 3 === 0 ? '#FFFFFF' : i % 2 === 0 ? primaryColor : secondaryColor,
        twinkleOffset: Math.random() * Math.PI * 2
      });
    }
  };

  for (let b = 0; b < burstCount; b += 1) {
    const delay = b * 175;
    const xRatio = 0.22 + ((b + 0.5) / burstCount) * 0.56 + (Math.random() - 0.5) * 0.1;
    const yRatio = 0.2 + Math.random() * 0.28;
    const cx = Math.max(80, Math.min(width - 80, width * xRatio));
    const cy = Math.max(70, Math.min(height * 0.58, height * yRatio));
    const primary = palette[b % palette.length];
    const secondary = palette[(b + 2) % palette.length];

    if (delay === 0) {
      spawnBurst(cx, cy, primary, secondary);
    } else {
      const t = window.setTimeout(() => {
        spawnBurst(cx, cy, primary, secondary);
      }, delay);
      timers.push(t);
    }
  }

  let spawnedAll = burstCount <= 1;
  if (!spawnedAll) {
    timers.push(window.setTimeout(() => {
      spawnedAll = true;
    }, (burstCount - 1) * 175 + 20));
  }

  const tick = (now) => {
    if (cleaned) return;
    const ts = typeof now === 'number' ? now : Date.now();
    const dt = Math.min(0.05, Math.max(0.004, (ts - lastTime) / 1000));
    lastTime = ts;

    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        particles.splice(i, 1);
        continue;
      }

      p.px = p.x;
      p.py = p.y;
      p.vx *= Math.pow(0.28, dt);
      p.vy = p.vy * Math.pow(0.32, dt) + 210 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      const progress = p.life / p.maxLife;
      const fade = 1 - progress;
      const twinkle = 0.65 + 0.35 * Math.sin(p.life * 28 + p.twinkleOffset);
      const alpha = Math.max(0, fade * fade * twinkle);

      ctx.save();
      ctx.globalAlpha = alpha * 0.72;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1, p.size * fade);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.px, p.py);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.8, p.size * (0.45 + 0.55 * fade)), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (particles.length === 0 && spawnedAll) {
      cleanup();
      return;
    }

    rafId = window.requestAnimationFrame(tick);
  };

  rafId = window.requestAnimationFrame(tick);
  safetyTimer = window.setTimeout(cleanup, 1950);
}

/**
 * Snappy damped sinusoidal micro-shake on a DOM element using translate3d(x, y, 0).
 * Preserves and restores the element's previous inline transform cleanly.
 */
export function triggerScreenShake(targetEl, intensity = 5, duration = 240) {
  if (!targetEl || typeof window === 'undefined' || prefersReducedMotion()) return;
  if (!targetEl.style) return;

  const amp = Number(intensity) || 5;
  const dur = Math.max(60, Number(duration) || 240);

  if (targetEl._nqShakeRaf) {
    window.cancelAnimationFrame(targetEl._nqShakeRaf);
    targetEl._nqShakeRaf = 0;
  }
  if (typeof targetEl._nqShakePrevTransform !== 'string') {
    targetEl._nqShakePrevTransform = targetEl.style.transform || '';
  }

  const baseTransform = targetEl._nqShakePrevTransform;
  const start = window.performance && typeof window.performance.now === 'function'
    ? window.performance.now()
    : Date.now();

  const restore = () => {
    targetEl._nqShakeRaf = 0;
    targetEl.style.transform = baseTransform;
    delete targetEl._nqShakePrevTransform;
  };

  const step = (now) => {
    const ts = typeof now === 'number' ? now : Date.now();
    const t = Math.min(1, (ts - start) / dur);
    if (t >= 1) {
      restore();
      return;
    }
    const damp = Math.pow(1 - t, 1.85);
    const waveX = Math.sin(t * Math.PI * 9.5);
    const waveY = Math.cos(t * Math.PI * 11.2);
    const x = (waveX * amp * damp).toFixed(2);
    const y = (waveY * amp * 0.65 * damp).toFixed(2);
    targetEl.style.transform = baseTransform
      ? `${baseTransform} translate3d(${x}px, ${y}px, 0)`
      : `translate3d(${x}px, ${y}px, 0)`;
    targetEl._nqShakeRaf = window.requestAnimationFrame(step);
  };

  targetEl._nqShakeRaf = window.requestAnimationFrame(step);
}

/**
 * Center-top popping arcade combo/achievement banner (replaces any active banner cleanly).
 */
export function showComboBanner(text, color = '#FBBF24') {
  if (typeof document === 'undefined' || !document.body || !text) return;

  if (activeComboTimer) {
    window.clearTimeout(activeComboTimer);
    activeComboTimer = 0;
  }
  if (activeComboBanner && activeComboBanner.parentNode) {
    activeComboBanner.parentNode.removeChild(activeComboBanner);
  }
  activeComboBanner = null;

  const badge = document.createElement('div');
  badge.setAttribute('aria-hidden', 'true');
  badge.textContent = String(text);
  badge.style.position = 'fixed';
  badge.style.top = '72px';
  badge.style.left = '50%';
  badge.style.zIndex = '9999';
  badge.style.pointerEvents = 'none';
  badge.style.padding = '8px 20px';
  badge.style.borderRadius = '9999px';
  badge.style.fontFamily = '"Space Grotesk", "Inter", system-ui, sans-serif';
  badge.style.fontSize = '15px';
  badge.style.fontWeight = '800';
  badge.style.letterSpacing = '0.06em';
  badge.style.textTransform = 'uppercase';
  badge.style.whiteSpace = 'nowrap';
  badge.style.color = '#FFFBEB';
  badge.style.background = 'rgba(15, 23, 42, 0.92)';
  badge.style.border = `2px solid ${color}`;
  badge.style.boxShadow = `0 12px 30px rgba(0, 0, 0, 0.5), 0 0 22px ${color}88, inset 0 0 12px ${color}33`;
  badge.style.textShadow = `0 0 12px ${color}AA, 0 1px 2px rgba(0, 0, 0, 0.65)`;

  const reduced = prefersReducedMotion();
  badge.style.transform = reduced
    ? 'translate(-50%, 0)'
    : 'translate(-50%, -10px) scale(0.65)';
  badge.style.opacity = '0';

  document.body.appendChild(badge);
  activeComboBanner = badge;

  if (!reduced && canAnimate(badge)) {
    const anim = badge.animate(
      [
        { transform: 'translate(-50%, -10px) scale(0.62)', opacity: 0 },
        { transform: 'translate(-50%, 0) scale(1.1)', opacity: 1, offset: 0.16 },
        { transform: 'translate(-50%, 0) scale(1)', opacity: 1, offset: 0.28 },
        { transform: 'translate(-50%, 0) scale(1)', opacity: 1, offset: 0.74 },
        { transform: 'translate(-50%, -14px) scale(0.92)', opacity: 0 }
      ],
      { duration: 1150, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
    );
    anim.onfinish = () => {
      if (badge.parentNode) badge.parentNode.removeChild(badge);
      if (activeComboBanner === badge) activeComboBanner = null;
    };
  } else {
    badge.style.transition = 'opacity 180ms ease-out';
    window.requestAnimationFrame(() => {
      badge.style.opacity = '1';
    });
    activeComboTimer = window.setTimeout(() => {
      badge.style.opacity = '0';
      activeComboTimer = window.setTimeout(() => {
        if (badge.parentNode) badge.parentNode.removeChild(badge);
        if (activeComboBanner === badge) activeComboBanner = null;
        activeComboTimer = 0;
      }, 220);
    }, 880);
  }
}

/**
 * Spawns glowing orbs arcing via smooth quadratic Bezier curves from fromEl to #hdrStardustBtn
 * (falling back to the top-right corner if the button is absent), pulsing the target on arrival.
 */
export function flyOrbToHeader(fromEl, color = '#FDE68A', count = 5) {
  if (typeof document === 'undefined' || !document.body || prefersReducedMotion()) return;

  const start = centerOf(fromEl);
  const targetEl = document.getElementById('hdrStardustBtn');
  let endX = (window.innerWidth || 1024) - 56;
  let endY = 28;
  if (targetEl && typeof targetEl.getBoundingClientRect === 'function') {
    const r = targetEl.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      endX = r.left + r.width / 2;
      endY = r.top + r.height / 2;
    }
  }

  const orbCount = Math.max(1, Math.min(state && state.ecoMode ? 3 : 8, Number(count) || 5));
  let pulsedTarget = false;

  const pulseTarget = () => {
    if (pulsedTarget || !targetEl) return;
    pulsedTarget = true;
    if (canAnimate(targetEl)) {
      targetEl.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(1.22)', offset: 0.35 },
          { transform: 'scale(1)' }
        ],
        { duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
    }
  };

  for (let i = 0; i < orbCount; i += 1) {
    const orb = document.createElement('div');
    const size = 7 + (i % 2) * 3;
    orb.setAttribute('aria-hidden', 'true');
    orb.style.position = 'fixed';
    orb.style.left = `${Math.round(start.x - size / 2)}px`;
    orb.style.top = `${Math.round(start.y - size / 2)}px`;
    orb.style.width = `${size}px`;
    orb.style.height = `${size}px`;
    orb.style.borderRadius = '9999px';
    orb.style.background = `radial-gradient(circle, #FFFFFF 0%, ${color} 55%, ${color}00 100%)`;
    orb.style.boxShadow = `0 0 12px ${color}, 0 0 4px #FFFFFF`;
    orb.style.pointerEvents = 'none';
    orb.style.zIndex = '9999';
    orb.style.opacity = '0';
    document.body.appendChild(orb);

    const spread = (i - (orbCount - 1) / 2) * 36;
    const ctrlX = (start.x + endX) / 2 + spread;
    const ctrlY = Math.min(start.y, endY) - 48 - (i % 3) * 26;
    const delay = i * 55;
    const duration = 560 + (i % 3) * 65;

    const launch = () => {
      const t0 = window.performance && typeof window.performance.now === 'function'
        ? window.performance.now()
        : Date.now();

      const step = (now) => {
        const ts = typeof now === 'number' ? now : Date.now();
        const rawT = Math.min(1, (ts - t0) / duration);
        const t = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;
        const inv = 1 - t;

        const x = inv * inv * start.x + 2 * inv * t * ctrlX + t * t * endX;
        const y = inv * inv * start.y + 2 * inv * t * ctrlY + t * t * endY;
        const dx = x - start.x;
        const dy = y - start.y;
        const scale = rawT < 0.2 ? 0.6 + rawT * 2.5 : 1.1 - rawT * 0.5;
        const alpha = rawT < 0.12 ? rawT / 0.12 : rawT > 0.85 ? (1 - rawT) / 0.15 : 1;

        orb.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(2)})`;
        orb.style.opacity = String(Math.max(0, Math.min(1, alpha)));

        if (rawT < 1) {
          window.requestAnimationFrame(step);
        } else {
          pulseTarget();
          if (orb.parentNode) orb.parentNode.removeChild(orb);
        }
      };
      window.requestAnimationFrame(step);
    };

    if (delay === 0) {
      launch();
    } else {
      window.setTimeout(launch, delay);
    }
  }
}
