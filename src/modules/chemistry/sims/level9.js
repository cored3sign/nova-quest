import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

// Level 9: Chemical Equilibrium — Dual-Chamber Dynamic Vessel (50/50 ±5%)
export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 10.6,
    theta: 0.2,
    phi: 1.12,
    target: new THREE.Vector3(0, 1.4, 0),
    minRadius: 6,
    maxRadius: 20
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.16,
    roughness: 0.12
  });
  const leftVessel = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 2.7, 24), glassMat);
  leftVessel.position.set(-2.15, 1.45, 0);
  scene.add(leftVessel);

  const rightVessel = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 2.7, 24), glassMat);
  rightVessel.position.set(2.15, 1.45, 0);
  scene.add(rightVessel);

  const bridgePipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 2.1, 14),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.3, metalness: 0.55, transparent: true, opacity: 0.55 })
  );
  bridgePipe.rotation.z = Math.PI * 0.5;
  bridgePipe.position.set(0, 1.45, 0);
  scene.add(bridgePipe);

  const leftLiqMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.4,
    transparent: true,
    opacity: 0.72,
    roughness: 0.2
  });
  const rightLiqMat = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.4,
    transparent: true,
    opacity: 0.72,
    roughness: 0.2
  });
  const leftLiq = new THREE.Mesh(new THREE.CylinderGeometry(1.36, 1.36, 2.2, 22), leftLiqMat);
  leftLiq.position.set(-2.15, 1.2, 0);
  scene.add(leftLiq);

  const rightLiq = new THREE.Mesh(new THREE.CylinderGeometry(1.36, 1.36, 2.2, 22), rightLiqMat);
  rightLiq.position.set(2.15, 1.2, 0);
  scene.add(rightLiq);

  // Flowing Exchange Particles
  const fwdMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.8 });
  const revMat = new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 0.8 });
  const fwdDots = [];
  const revDots = [];
  for (let i = 0; i < 4; i++) {
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), fwdMat);
    const r = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), revMat);
    scene.add(f);
    scene.add(r);
    fwdDots.push({ mesh: f, phase: i / 4 });
    revDots.push({ mesh: r, phase: i / 4 });
  }

  let kFwd = 75;
  let kRev = 25;
  let leftFrac = 0.75; // animated share in Reactants
  let missionDone = false;

  function getEqLeftPct() {
    const sum = kFwd + kRev;
    if (sum <= 0) return 50;
    return Math.round((kRev / sum) * 100);
  }

  function isBalanced() {
    const pct = getEqLeftPct();
    return pct >= 45 && pct <= 55;
  }

  // HUD
  hudEl.innerHTML = `
    <span data-hud="ratio" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">React: 25% | Prod: 75%</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar">Target: 50/50 ±5%</span>
  `;
  const hudRatio = hudEl.querySelector('[data-hud="ratio"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // Controls
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="flex items-center gap-3">
        <span class="text-xs font-bold text-skyPop shrink-0 w-16">Fwd Rate</span>
        <input data-ctrl="fwd" type="range" min="10" max="100" step="5" value="75" class="flex-1 accent-sky-400" />
        <span data-val="fwd" class="w-8 text-right font-mono text-xs text-skyPop">75</span>
      </div>
      <div class="flex items-center gap-3">
        <span class="text-xs font-bold text-violet-300 shrink-0 w-16">Rev Rate</span>
        <input data-ctrl="rev" type="range" min="10" max="100" step="5" value="25" class="flex-1 accent-violet-400" />
        <span data-val="rev" class="w-8 text-right font-mono text-xs text-violet-300">25</span>
      </div>
      <div class="flex items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Match forward and reverse rates for dynamic 50/50 equilibrium.</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const fwdSlider = controlsEl.querySelector('[data-ctrl="fwd"]');
  const revSlider = controlsEl.querySelector('[data-ctrl="rev"]');
  const valFwd = controlsEl.querySelector('[data-val="fwd"]');
  const valRev = controlsEl.querySelector('[data-val="rev"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const lp = getEqLeftPct();
    onLiveStateChange(
      `Chemistry Level 9 (Chemical Equilibrium): kFwd=${kFwd}, kRev=${kRev}, reactants=${lp}%, products=${100 - lp}%.`
    );
  }

  function updateUI() {
    valFwd.textContent = String(kFwd);
    valRev.textContent = String(kRev);
    fwdSlider.value = String(kFwd);
    revSlider.value = String(kRev);

    const lp = getEqLeftPct();
    const rp = 100 - lp;
    hudRatio.textContent = `React: ${lp}% | Prod: ${rp}%`;

    if (isBalanced()) {
      hudGoal.textContent = 'Dynamic Equilibrium!';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = 'Both directions still flow equally fast — concentrations hold steady!';
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Equilibrium Keeper');
        }
      }
    } else {
      hudGoal.textContent = 'Target: 50/50 ±5%';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar';
      hintEl.textContent = `Adjust forward and reverse rates until the vessels balance at 50/50.`;
    }
    reportLiveState();
  }

  function onFwd() { kFwd = Number(fwdSlider.value); updateUI(); }
  function onRev() { kRev = Number(revSlider.value); updateUI(); }
  function onReset() { SFX.tap(); kFwd = 75; kRev = 25; updateUI(); }

  fwdSlider.addEventListener('input', onFwd);
  revSlider.addEventListener('input', onRev);
  rstBtn.addEventListener('click', onReset);

  updateUI();

  lab.startLoop((dt) => {
    const smooth = 1 - Math.exp(-3.5 * dt);
    const targetLeft = getEqLeftPct() / 100;
    leftFrac += (targetLeft - leftFrac) * smooth;

    const lScale = Math.max(0.12, leftFrac * 1.1);
    const rScale = Math.max(0.12, (1 - leftFrac) * 1.1);
    leftLiq.scale.y = lScale;
    leftLiq.position.y = 0.1 + lScale * 1.1;
    rightLiq.scale.y = rScale;
    rightLiq.position.y = 0.1 + rScale * 1.1;

    const fwdSpd = 0.25 + (kFwd / 100) * 0.9;
    const revSpd = 0.25 + (kRev / 100) * 0.9;
    for (let i = 0; i < fwdDots.length; i++) {
      fwdDots[i].phase = (fwdDots[i].phase + dt * fwdSpd) % 1;
      fwdDots[i].mesh.position.set(-1.1 + fwdDots[i].phase * 2.2, 1.56, 0.1);

      revDots[i].phase = (revDots[i].phase + dt * revSpd) % 1;
      revDots[i].mesh.position.set(1.1 - revDots[i].phase * 2.2, 1.34, -0.1);
    }
  });

  function dispose() {
    fwdSlider.removeEventListener('input', onFwd);
    revSlider.removeEventListener('input', onRev);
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
