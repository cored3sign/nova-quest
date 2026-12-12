import { state } from './state.js';
import { PlatformBridge } from './platformBridge.js';

let audioCtx = null;
let unlocked = false;

function ensureAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      try {
        audioCtx = new AC();
      } catch (_) {
        return null;
      }
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    try {
      audioCtx.resume();
    } catch (_) {}
  }
  return audioCtx;
}

function setupGestureUnlock() {
  if (unlocked || typeof window === 'undefined') return;
  const unlockHandler = () => {
    unlocked = true;
    ensureAudioContext();
    window.removeEventListener('pointerdown', unlockHandler, true);
    window.removeEventListener('keydown', unlockHandler, true);
  };
  window.addEventListener('pointerdown', unlockHandler, true);
  window.addEventListener('keydown', unlockHandler, true);
}

setupGestureUnlock();

function playTone(freq, dur, type = 'sine', vol = 0.08, delay = 0, slideToFreq = null) {
  if (!state.sound) return;
  try {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (typeof slideToFreq === 'number') {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideToFreq), t + dur);
    }

    gain.gain.setValueAtTime(Math.max(0.0001, vol), t);
    gain.gain.exponentialRampToValueAtTime(0.0008, t + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.01);
  } catch (_) {}
}

export const SFX = {
  tap() {
    PlatformBridge.haptic('tap');
    playTone(540, 0.045, 'sine', 0.055);
  },

  tick() {
    PlatformBridge.haptic('tick');
    playTone(760, 0.025, 'sine', 0.032);
  },

  locked() {
    PlatformBridge.haptic('error');
    playTone(195, 0.085, 'triangle', 0.068, 0);
    playTone(150, 0.11, 'triangle', 0.058, 0.06);
  },

  correct() {
    PlatformBridge.haptic('success');
    playTone(587.33, 0.1, 'triangle', 0.085, 0);
    playTone(880, 0.19, 'triangle', 0.085, 0.075);
  },

  star(idx = 0) {
    PlatformBridge.haptic('star');
    const notes = [523.25, 659.25, 783.99, 1046.5];
    playTone(notes[Math.abs(idx) % notes.length], 0.26, 'sine', 0.095);
  },

  victory() {
    PlatformBridge.haptic('star');
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      playTone(f, 0.24, 'triangle', 0.085, i * 0.085);
    });
  },

  unlock() {
    PlatformBridge.haptic('unlock');
    [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => {
      playTone(f, 0.27, 'sine', 0.085, i * 0.075);
    });
  },

  launch() {
    PlatformBridge.haptic('tap');
    playTone(210, 0.22, 'sawtooth', 0.045, 0, 740);
    playTone(320, 0.18, 'triangle', 0.05, 0.03, 920);
  },

  impact() {
    PlatformBridge.haptic('success');
    playTone(155, 0.13, 'triangle', 0.11, 0, 52);
    playTone(460, 0.09, 'sine', 0.055, 0.02, 220);
  }
};
