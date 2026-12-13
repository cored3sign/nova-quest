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
    theta: 0.36,
    phi: 1.15,
    target: new THREE.Vector3(0, 1.8, 0),
    minRadius: 7.5,
    maxRadius: 24
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- 6 Decay Cascade Cylinders for n = 0..5 (100, 50, 25, 12.5, 6.25, 3.125) ---
  const MAX_N = 5;
  const MAX_H = 4.6;
  function colX(n) { return (n - 2.5) * 1.55; }
  function valToH(v) { return Math.max(0.18, (v / 100) * MAX_H); }

  const cyls = [];
  const cylMats = [];
  for (let n = 0; n <= MAX_N; n++) {
    const rem = 100 * Math.pow(0.5, n);
    const h = valToH(rem);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.25,
      roughness: 0.3,
      metalness: 0.3
    });
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, h, 16), mat);
    c.position.set(colX(n), h * 0.5, 0);
    scene.add(c);
    cyls.push(c);
    cylMats.push(mat);
  }

  // Target Stabilization Plane at 12.5% (n = 3)
  const targetH = valToH(12.5);
  const targetPlane = new THREE.Mesh(
    new THREE.BoxGeometry(9.4, 0.05, 1.6),
    new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.5
    })
  );
  targetPlane.position.set(0, targetH, 0);
  scene.add(targetPlane);

  // Active Beacon Orb floating above selected n
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.65,
    roughness: 0.2
  });
  const beaconOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), beaconMat);
  scene.add(beaconOrb);

  const beaconRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.56, 0.045, 8, 22),
    new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.85 })
  );
  beaconRing.rotation.x = Math.PI / 2;
  scene.add(beaconRing);

  // --- State ---
  let halfLives = 0;
  let stabilized = false;
  let missionDone = false;
  let feedbackMsg = 'Find n where 100 × (0.5)ⁿ = 12.5';

  function remainingAt(n) {
    return 100 * Math.pow(0.5, n);
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="rem" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">Rem: 100.0</span>
    <span data-hud="log" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">log₂(1) = 0</span>
    <span data-hud="status" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">Target: 12.5</span>
  `;
  const hudRem = hudEl.querySelector('[data-hud="rem"]');
  const hudLog = hudEl.querySelector('[data-hud="log"]');
  const hudStatus = hudEl.querySelector('[data-hud="status"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="hourglass" class="w-3.5 h-3.5"></i>Half-Lives Elapsed (n)
          </span>
          <span data-ctrl="nVal" class="font-mono tabular-nums font-bold text-skyPop">n = 0</span>
        </div>
        <input data-ctrl="nRng" type="range" min="0" max="5" step="1" value="0" aria-label="Half-Lives n" />
      </div>
      <div class="flex items-center gap-2">
        <button type="button" data-ctrl="lockBtn" class="btn-game btn-gold flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>
          <span>Stabilize Beacon</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div class="text-[11px] text-slate-400" data-ctrl="hint">
        Find n where 100 × (0.5)ⁿ = 12.5 (i.e. log₂(8))
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const nRng = controlsEl.querySelector('[data-ctrl="nRng"]');
  const nVal = controlsEl.querySelector('[data-ctrl="nVal"]');
  const lockBtn = controlsEl.querySelector('[data-ctrl="lockBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const rem = remainingAt(halfLives);
    const factor = Math.pow(2, halfLives);
    onLiveStateChange(
      `Algebra Level 9 (Logarithms & Half-Life): n=${halfLives}, Remaining=${rem.toFixed(2)}, log2(${factor})=${halfLives}, Stabilized=${stabilized ? 'YES' : 'NO'}.`
    );
  }

  function onN(e) {
    halfLives = parseInt(e.target.value, 10);
    nVal.textContent = `n = ${halfLives}`;
    SFX.tick();
    reportLiveState();
  }

  function onStabilize() {
    if (halfLives === 3) {
      stabilized = true;
      feedbackMsg = 'Stabilized! 100 × (0.5)³ = 12.5 because log₂(8) = 3.';
      hintEl.textContent = feedbackMsg;
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Logarithm Guardian');
        }
      } else {
        SFX.tap();
      }
    } else {
      SFX.locked();
      const rem = remainingAt(halfLives);
      feedbackMsg = rem > 12.5
        ? `Too high (${rem.toFixed(1)} > 12.5) — try more half-lives!`
        : `Too low (${rem.toFixed(2)} < 12.5) — try fewer half-lives!`;
      hintEl.textContent = feedbackMsg;
    }
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    halfLives = 0;
    stabilized = false;
    nRng.value = '0';
    nVal.textContent = 'n = 0';
    feedbackMsg = 'Find n where 100 × (0.5)ⁿ = 12.5 (i.e. log₂(8))';
    hintEl.textContent = feedbackMsg;
    reportLiveState();
  }

  nRng.addEventListener('input', onN);
  lockBtn.addEventListener('click', onStabilize);
  rstBtn.addEventListener('click', onReset);
  reportLiveState();

  const colSlate = new THREE.Color(0x334155);
  const colCyan = new THREE.Color(0x38bdf8);
  const colGold = new THREE.Color(0xfbbf24);
  const colMint = new THREE.Color(0x34d399);

  let lastRemStr = '';
  let lastLogStr = '';
  let lastStatusStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);

    for (let n = 0; n <= MAX_N; n++) {
      const isSelected = n === halfLives;
      const isPast = n < halfLives;
      const targetCol = isSelected
        ? (stabilized ? colMint : colGold)
        : isPast
          ? colCyan
          : colSlate;
      cylMats[n].color.lerp(targetCol, smooth);
      cylMats[n].emissiveIntensity += ((isSelected ? 0.65 : isPast ? 0.25 : 0.08) - cylMats[n].emissiveIntensity) * smooth;
    }

    const curH = valToH(remainingAt(halfLives));
    const bx = colX(halfLives);
    beaconOrb.position.x += (bx - beaconOrb.position.x) * smooth;
    beaconOrb.position.y += (curH + 0.62 + Math.sin(elapsed * 3.5) * 0.08 - beaconOrb.position.y) * smooth;
    beaconOrb.rotation.y = elapsed * (stabilized ? 2.6 : 1.1);
    beaconMat.color.lerp(stabilized ? colMint : colGold, smooth);

    beaconRing.position.set(beaconOrb.position.x, curH + 0.04, 0);
    beaconRing.rotation.z = elapsed * 1.4;

    const rem = remainingAt(halfLives);
    const remStr = `Rem: ${rem >= 10 ? rem.toFixed(1) : rem.toFixed(2)}`;
    if (remStr !== lastRemStr) { lastRemStr = remStr; hudRem.textContent = remStr; }

    const factor = Math.pow(2, halfLives);
    const logStr = `log₂(${factor}) = ${halfLives}`;
    if (logStr !== lastLogStr) { lastLogStr = logStr; hudLog.textContent = logStr; }

    const stStr = stabilized ? 'Beacon Stabilized!' : halfLives === 3 ? 'At 12.5 — Click Stabilize!' : 'Target: 12.5';
    if (stStr !== lastStatusStr) {
      lastStatusStr = stStr;
      hudStatus.textContent = stStr;
      hudStatus.className = stabilized
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : halfLives === 3
          ? 'px-2.5 py-1 rounded-lg bg-goldStar/25 border border-goldStar/60 text-xs font-mono font-bold text-goldStar'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';
    }
  });

  function dispose() {
    nRng.removeEventListener('input', onN);
    lockBtn.removeEventListener('click', onStabilize);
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
