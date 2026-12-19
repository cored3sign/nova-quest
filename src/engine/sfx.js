/**
 * Nova Quest — Offline Web Audio Engine (v4.2.0)
 * 100% self-contained procedural Web Audio synthesizer:
 *  - Game Sound FX (state.sound): tactile UI clicks, warp whooshes, probe sonar, comic turns, star fanfares
 *  - Cosmic MIDI-Style Synth Music (state.music): serene, civilization-harmonized polyphonic arpeggios
 *  - Ambient Space Hum (state.ambient): gentle filtered starship-observatory background shimmer
 * All three audio layers can be independently toggled ON/OFF in Settings.
 */
import { state } from './state.js';
import { PlatformBridge } from './platformBridge.js';
import { getSystemArchetype } from './planetaryLore.js';

let audioCtx = null;
let unlocked = false;

// --- MIDI Music Sequencer State ---
let musicTimer = null;
let musicStep = 0;

// --- Ambient Space Bed Nodes ---
let ambientActive = false;
let ambientGain = null;
let ambientNodes = [];

const ARCHETYPE_SCORES = {
  cyber: {
    tempoMs: 420,
    wave: 'triangle',
    melody: [60, 63, 67, 70, 74, 70, 67, 65, 60, 67, 72, 70, 67, 63, 62, 65],
    bass: [36, 36, 41, 41, 43, 43, 34, 34]
  },
  biosphere: {
    tempoMs: 480,
    wave: 'sine',
    melody: [65, 69, 72, 76, 79, 76, 72, 71, 65, 72, 77, 76, 72, 69, 67, 69],
    bass: [41, 41, 48, 48, 43, 43, 45, 45]
  },
  archive: {
    tempoMs: 510,
    wave: 'triangle',
    melody: [62, 66, 69, 71, 74, 69, 66, 64, 62, 69, 74, 73, 71, 69, 66, 64],
    bass: [38, 38, 45, 45, 47, 47, 43, 43]
  },
  ethereal: {
    tempoMs: 540,
    wave: 'sine',
    melody: [63, 67, 70, 74, 77, 74, 70, 67, 68, 72, 75, 74, 70, 67, 65, 67],
    bass: [39, 39, 44, 44, 46, 46, 36, 36]
  },
  resonance: {
    tempoMs: 460,
    wave: 'triangle',
    melody: [67, 71, 74, 78, 81, 78, 74, 71, 67, 74, 79, 78, 74, 71, 69, 71],
    bass: [43, 43, 48, 48, 50, 50, 47, 47]
  }
};

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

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

function playMidiNote(midi, dur, wave, vol, cutoff = 1500) {
  try {
    const ctx = ensureAudioContext();
    if (!ctx || ctx.state !== 'running') return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(midiToFreq(midi), t);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, t);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0004, t + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.04);
  } catch (_) {}
}

function getCurrentScore() {
  const arch = getSystemArchetype(state.activeModuleId || 'physics');
  return ARCHETYPE_SCORES[arch.id] || ARCHETYPE_SCORES.biosphere;
}

function scheduleNextMusicStep() {
  if (!state.music || !unlocked || (typeof document !== 'undefined' && document.hidden)) {
    stopMusicLoop();
    return;
  }
  const score = getCurrentScore();
  const melNote = score.melody[musicStep % score.melody.length];
  if (melNote) {
    playMidiNote(melNote, (score.tempoMs / 1000) * 1.45, score.wave, 0.026, 1450);
  }
  if (musicStep % 2 === 0) {
    const bassNote = score.bass[Math.floor(musicStep / 2) % score.bass.length];
    if (bassNote) {
      playMidiNote(bassNote, (score.tempoMs / 1000) * 2.4, 'sine', 0.022, 520);
    }
  }
  musicStep = (musicStep + 1) % 64;
  musicTimer = window.setTimeout(scheduleNextMusicStep, score.tempoMs);
}

function startMusicLoop() {
  if (musicTimer || !state.music || !unlocked) return;
  if (typeof document !== 'undefined' && document.hidden) return;
  ensureAudioContext();
  musicTimer = window.setTimeout(scheduleNextMusicStep, 220);
}

function stopMusicLoop() {
  if (musicTimer) {
    window.clearTimeout(musicTimer);
    musicTimer = null;
  }
}

function startAmbientBed() {
  if (ambientActive || !state.ambient || !unlocked) return;
  if (typeof document !== 'undefined' && document.hidden) return;
  try {
    const ctx = ensureAudioContext();
    if (!unlocked || !ctx || ctx.state !== 'running') return;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, ctx.currentTime);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.017, ctx.currentTime + 1.4);

    const oscA = ctx.createOscillator();
    oscA.type = 'sine';
    oscA.frequency.setValueAtTime(65.41, ctx.currentTime); // C2

    const oscB = ctx.createOscillator();
    oscB.type = 'triangle';
    oscB.frequency.setValueAtTime(98.0, ctx.currentTime); // G2

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.11, ctx.currentTime);
    lfoGain.gain.setValueAtTime(0.005, ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(master.gain);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(master);
    master.connect(ctx.destination);

    oscA.start();
    oscB.start();
    lfo.start();

    ambientGain = master;
    ambientNodes = [oscA, oscB, lfo, filter, lfoGain, master];
    ambientActive = true;
  } catch (_) {}
}

function stopAmbientBed() {
  if (!ambientActive) return;
  ambientActive = false;
  try {
    if (ambientGain && audioCtx) {
      ambientGain.gain.cancelScheduledValues(audioCtx.currentTime);
      ambientGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);
    }
    const toStop = ambientNodes.slice();
    ambientNodes = [];
    ambientGain = null;
    window.setTimeout(() => {
      toStop.forEach((n) => {
        try {
          if (typeof n.stop === 'function') n.stop();
          if (typeof n.disconnect === 'function') n.disconnect();
        } catch (_) {}
      });
    }, 180);
  } catch (_) {
    ambientNodes = [];
    ambientGain = null;
  }
}

function syncAudioBeds() {
  if (typeof document !== 'undefined' && document.hidden) {
    stopMusicLoop();
    stopAmbientBed();
    return;
  }
  if (state.music && unlocked) {
    startMusicLoop();
  } else {
    stopMusicLoop();
  }
  if (state.ambient && unlocked) {
    startAmbientBed();
  } else {
    stopAmbientBed();
  }
}

function setupGestureUnlock() {
  if (unlocked || typeof window === 'undefined') return;
  const unlockHandler = () => {
    unlocked = true;
    ensureAudioContext();
    syncAudioBeds();
    window.removeEventListener('pointerdown', unlockHandler, true);
    window.removeEventListener('keydown', unlockHandler, true);
  };
  window.addEventListener('pointerdown', unlockHandler, true);
  window.addEventListener('keydown', unlockHandler, true);

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopMusicLoop();
        stopAmbientBed();
      } else if (unlocked) {
        ensureAudioContext();
        syncAudioBeds();
      }
    });
  }
}

setupGestureUnlock();

function playTone(freq, dur, type = 'sine', vol = 0.08, delay = 0, slideToFreq = null) {
  if (!state.sound) return;
  try {
    const ctx = ensureAudioContext();
    if (!unlocked || !ctx || ctx.state !== 'running') return;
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
  syncAudio() {
    if (unlocked) {
      ensureAudioContext();
    }
    syncAudioBeds();
  },

  tap() {
    PlatformBridge.haptic('tap');
    playTone(540, 0.045, 'sine', 0.055);
    playTone(810, 0.03, 'triangle', 0.022, 0.01);
  },

  tick() {
    PlatformBridge.haptic('tick');
    playTone(760, 0.025, 'sine', 0.032);
  },

  panelFlip() {
    PlatformBridge.haptic('tap');
    playTone(380, 0.06, 'sine', 0.04, 0, 560);
    playTone(620, 0.05, 'triangle', 0.024, 0.025, 760);
  },

  probe() {
    PlatformBridge.haptic('tap');
    playTone(880, 0.16, 'sine', 0.075, 0);
    playTone(1318.5, 0.22, 'sine', 0.045, 0.09);
    playTone(880, 0.18, 'sine', 0.026, 0.22);
  },

  warp() {
    PlatformBridge.haptic('success');
    playTone(180, 0.34, 'triangle', 0.06, 0, 720);
    playTone(360, 0.28, 'sine', 0.05, 0.06, 1080);
    playTone(523.25, 0.24, 'sine', 0.045, 0.16);
    playTone(783.99, 0.28, 'triangle', 0.04, 0.22);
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
    playTone(1174.66, 0.16, 'sine', 0.04, 0.11);
  },

  star(idx = 0) {
    PlatformBridge.haptic('star');
    const notes = [523.25, 659.25, 783.99, 1046.5];
    const base = notes[Math.abs(idx) % notes.length];
    playTone(base, 0.26, 'sine', 0.095);
    playTone(base * 1.5, 0.18, 'triangle', 0.032, 0.04);
  },

  victory() {
    PlatformBridge.haptic('star');
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      playTone(f, 0.26, 'triangle', 0.08, i * 0.08);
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
    playTone(210, 0.22, 'sawtooth', 0.042, 0, 740);
    playTone(320, 0.18, 'triangle', 0.05, 0.03, 920);
  },

  impact() {
    PlatformBridge.haptic('success');
    playTone(155, 0.13, 'triangle', 0.11, 0, 52);
    playTone(460, 0.09, 'sine', 0.055, 0.02, 220);
  },

  combo(level = 1) {
    PlatformBridge.haptic('success');
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const lvl = Math.max(1, Math.floor(Number(level) || 1));
    const idx = Math.min(scale.length - 1, lvl - 1);
    const root = scale[idx];
    playTone(root, 0.18, 'triangle', 0.075, 0);
    playTone(root * 1.5, 0.2, 'sine', 0.042, 0.045);
    if (lvl >= 2) {
      const next = scale[Math.min(scale.length - 1, idx + 1)] || root * 1.25;
      playTone(next, 0.22, 'sine', 0.052, 0.085);
    }
    if (lvl >= 4) {
      playTone(root * 2, 0.26, 'sine', 0.036, 0.13);
    }
  },

  chestOpen() {
    PlatformBridge.haptic('star');
    const maj9 = [523.25, 659.25, 783.99, 1174.66];
    maj9.forEach((f, i) => {
      playTone(f, 0.36 + i * 0.04, 'triangle', 0.072, i * 0.07);
      playTone(f * 2, 0.24, 'sine', 0.024, i * 0.07 + 0.04);
    });
  },

  arcadeHit() {
    PlatformBridge.haptic('tap');
    playTone(240, 0.11, 'triangle', 0.088, 0, 92);
    playTone(520, 0.075, 'sine', 0.038, 0.01, 260);
  },

  warpDrop() {
    PlatformBridge.haptic('unlock');
    playTone(260, 0.42, 'sine', 0.095, 0, 56);
    playTone(440, 0.34, 'triangle', 0.05, 0.03, 112);
    playTone(1318.5, 0.38, 'sine', 0.05, 0.22);
    playTone(1760.0, 0.28, 'sine', 0.026, 0.25);
  }
};
