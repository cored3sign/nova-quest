import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.8,
    theta: 0.14,
    phi: 1.15,
    target: new THREE.Vector3(0, 1.8, 0),
    minRadius: 7,
    maxRadius: 23
  });

  // --- Base Deck ---
  const basePlate = new THREE.Mesh(
    new THREE.BoxGeometry(10.8, 0.22, 3.6),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8, metalness: 0.15 })
  );
  basePlate.position.set(0, -0.11, 0);
  scene.add(basePlate);

  // Helper: Inverted-U Yerkes-Dodson arch curve (u in 0..1 -> x in -4.4..4.4, y in 0.4..3.8)
  function archPoint(u) {
    const x = -4.4 + u * 8.8;
    // Bell-like arch peaking at u = 0.54
    const d = (u - 0.54) / 0.42;
    const perf = Math.exp(-d * d * 1.45);
    const y = 0.45 + perf * 3.35;
    return { x, y, perf };
  }

  // --- 3D Segmented Yerkes-Dodson Arch ---
  const ARCH_SEGS = 24;
  for (let i = 0; i < ARCH_SEGS; i++) {
    const u0 = i / ARCH_SEGS;
    const u1 = (i + 1) / ARCH_SEGS;
    const uMid = (u0 + u1) * 0.5;
    const p0 = archPoint(u0);
    const p1 = archPoint(u1);
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const len = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx);

    const isFlow = uMid >= 0.43 && uMid <= 0.65;
    const isBurnout = uMid > 0.65;
    const segColor = isFlow ? 0x34d399 : isBurnout ? 0xf43f5e : 0x38bdf8;
    const segEm = isFlow ? 0x10b981 : isBurnout ? 0xe11d48 : 0x0284c7;

    const seg = new THREE.Mesh(
      new THREE.BoxGeometry(len + 0.06, 0.18, 0.9),
      new THREE.MeshStandardMaterial({
        color: segColor,
        emissive: segEm,
        emissiveIntensity: isFlow ? 0.55 : 0.25,
        roughness: 0.3
      })
    );
    seg.position.set((p0.x + p1.x) * 0.5, (p0.y + p1.y) * 0.5, 0);
    seg.rotation.z = angle;
    scene.add(seg);
  }

  // Emerald Flow Zone Halo Ring hovering at the peak
  const peakPt = archPoint(0.54);
  const flowHaloMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.55,
    transparent: true,
    opacity: 0.55
  });
  const flowHalo = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.06, 10, 28), flowHaloMat);
  flowHalo.position.set(peakPt.x, peakPt.y + 0.52, 0);
  scene.add(flowHalo);

  // Glowing Performance Marble riding the arch
  const marbleMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.65,
    roughness: 0.2,
    metalness: 0.25
  });
  const marble = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 14), marbleMat);
  scene.add(marble);

  // --- Simulation State ---
  let challenge = 88; // 0..100 (starts in high stress/anxiety)
  let recovery = 15; // 0..100 (breath recovery dampens excess stress)
  let displayU = 0.84;
  let flowHoldSec = 0;
  let missionDone = false;

  const colLow = new THREE.Color(0x38bdf8);
  const colFlow = new THREE.Color(0x34d399);
  const colHigh = new THREE.Color(0xf43f5e);

  function evaluateArousal() {
    const effective = Math.max(0, Math.min(100, challenge - recovery * 0.42));
    const u = effective / 100;
    const { perf } = archPoint(u);
    const perfPct = Math.round(perf * 100);
    const inFlow = effective >= 44 && effective <= 64;
    const zone = inFlow ? 'Flow Zone!' : effective < 44 ? 'Under-Aroused' : 'Overstressed';
    return { effective: Math.round(effective), u, perfPct, inFlow, zone };
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="perf" class="px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono tabular-nums font-bold text-coralPop">Performance: 42%</span>
    <span data-hud="zone" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-coralPop">Overstressed</span>
    <span data-hud="hold" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-mintPop">Flow Hold: 0%</span>
  `;
  const hudPerf = hudEl.querySelector('[data-hud="perf"]');
  const hudZone = hudEl.querySelector('[data-hud="zone"]');
  const hudHold = hudEl.querySelector('[data-hud="hold"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-coralPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="flame" class="w-3.5 h-3.5"></i>Challenge &amp; Arousal
          </span>
          <span data-ctrl="chVal" class="font-mono tabular-nums font-bold text-coralPop">88%</span>
        </div>
        <input data-ctrl="chRng" type="range" min="0" max="100" step="2" value="88" aria-label="Challenge and Arousal" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="wind" class="w-3.5 h-3.5"></i>Breath Recovery
          </span>
          <span data-ctrl="recVal" class="font-mono tabular-nums font-bold text-skyPop">15%</span>
        </div>
        <input data-ctrl="recRng" type="range" min="0" max="100" step="5" value="15" aria-label="Breath Recovery" />
      </div>
      <div class="flex items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-mintPop font-semibold">Goal: Hold marble in the emerald Flow Peak</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>Reset
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const chRng = controlsEl.querySelector('[data-ctrl="chRng"]');
  const recRng = controlsEl.querySelector('[data-ctrl="recRng"]');
  const chVal = controlsEl.querySelector('[data-ctrl="chVal"]');
  const recVal = controlsEl.querySelector('[data-ctrl="recVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { effective, perfPct, zone } = evaluateArousal();
    onLiveStateChange(
      `Psychology Lab 8 (Yerkes-Dodson Stress Curve): Challenge/Arousal=${challenge}%, Breath Recovery=${recovery}%, Effective Arousal=${effective}%, Performance=${perfPct}%, Zone=${zone}.`
    );
  }

  function onChInput(e) {
    challenge = parseInt(e.target.value, 10);
    chVal.textContent = `${challenge}%`;
    SFX.tick();
    reportLiveState();
  }

  function onRecInput(e) {
    recovery = parseInt(e.target.value, 10);
    recVal.textContent = `${recovery}%`;
    SFX.tick();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    challenge = 88;
    recovery = 15;
    flowHoldSec = 0;
    chRng.value = '88';
    recRng.value = '15';
    chVal.textContent = '88%';
    recVal.textContent = '15%';
    reportLiveState();
  }

  chRng.addEventListener('input', onChInput);
  recRng.addEventListener('input', onRecInput);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let lastPerfStr = '';
  let lastZoneStr = '';
  let lastHoldStr = '';

  lab.startLoop((dt, elapsed) => {
    const { u, perfPct, inFlow, zone } = evaluateArousal();
    const smooth = 1 - Math.exp(-6.5 * dt);

    // Subtle stress jitter when overstressed
    const jitter = u > 0.68 ? Math.sin(elapsed * 22) * (u - 0.65) * 0.06 : 0;
    displayU += (u - displayU) * smooth;
    const pt = archPoint(Math.max(0.02, Math.min(0.98, displayU + jitter)));
    marble.position.set(pt.x, pt.y + 0.44, 0);

    const targetCol = inFlow ? colFlow : u < 0.44 ? colLow : colHigh;
    marbleMat.color.lerp(targetCol, smooth);
    marbleMat.emissive.lerp(targetCol, smooth);

    flowHalo.rotation.z = elapsed * (inFlow ? 2.4 : 0.7);
    flowHaloMat.emissiveIntensity = inFlow ? 0.85 + Math.sin(elapsed * 6) * 0.2 : 0.35;

    // Hold timer inside Flow Zone (1.8 seconds to lock)
    if (inFlow) {
      flowHoldSec = Math.min(1.8, flowHoldSec + dt);
      if (flowHoldSec >= 1.8 && !missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Flow State Pilot');
        }
        reportLiveState();
      }
    } else if (!missionDone) {
      flowHoldSec = Math.max(0, flowHoldSec - dt * 0.8);
    }

    const holdPct = missionDone ? 100 : Math.round((flowHoldSec / 1.8) * 100);

    const pStr = `Performance: ${perfPct}%`;
    if (pStr !== lastPerfStr) {
      lastPerfStr = pStr;
      hudPerf.textContent = pStr;
      hudPerf.className = inFlow
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
        : u > 0.65
          ? 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono tabular-nums font-bold text-coralPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop';
    }

    if (zone !== lastZoneStr) {
      lastZoneStr = zone;
      hudZone.textContent = zone;
      hudZone.className = inFlow
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
        : u > 0.65
          ? 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono font-bold text-coralPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop';
    }

    const hStr = `Flow Hold: ${holdPct}%`;
    if (hStr !== lastHoldStr) {
      lastHoldStr = hStr;
      hudHold.textContent = hStr;
    }
  });

  function dispose() {
    chRng.removeEventListener('input', onChInput);
    recRng.removeEventListener('input', onRecInput);
    rstBtn.removeEventListener('click', onReset);
    orbit.dispose();
    lab.dispose();
  }

  return {
    get isFallback() {
      return lab.isFallback;
    },
    dispose,
    resetCamera: () => orbit.reset()
  };
}
