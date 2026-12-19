import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

// Level 8: Reaction Speed & Catalysts — Activation-Energy Hill & Catalyst Bridge
export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 11.2,
    theta: 0.14,
    phi: 1.12,
    target: new THREE.Vector3(0, 1.45, 0),
    minRadius: 6,
    maxRadius: 20
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0xfbbf24, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // Build Activation Energy Hill from smooth pillars
  const pillarMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    emissive: 0x0f172a,
    emissiveIntensity: 0.35,
    roughness: 0.4,
    metalness: 0.5
  });
  const catMat = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x0d9488,
    emissiveIntensity: 0.65,
    roughness: 0.2,
    metalness: 0.4,
    transparent: true,
    opacity: 0.9
  });

  function hillHeight(x, catalyzed) {
    const base = 0.65 + (x < 0 ? 0.25 : 0);
    const amp = catalyzed ? 1.15 : 2.65;
    return base + amp * Math.exp(-(x * x) / 2.2);
  }

  const SEG = 20;
  const hillColumns = [];
  for (let i = 0; i <= SEG; i++) {
    const x = -3.6 + (i / SEG) * 7.2;
    const h = hillHeight(x, false);
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.32, h, 1.3), pillarMat);
    col.position.set(x, h * 0.5, 0);
    scene.add(col);
    hillColumns.push({ mesh: col, x });
  }

  // Catalyst Glowing Bridge (lower path across center)
  const catBridge = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.18, 1.48), catMat);
  catBridge.position.set(0, 1.78, 0);
  catBridge.visible = false;
  scene.add(catBridge);

  // Climbing Reactant Spheres
  const sphereMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.65,
    roughness: 0.2
  });
  const prodMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.7,
    roughness: 0.2
  });
  const runners = [];
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), sphereMat.clone());
    scene.add(m);
    runners.push({ mesh: m, t: i / 6, success: true });
  }

  let catalyst = false;
  let temp = 45; // 10..100
  let missionDone = false;

  function getConversionRate() {
    const barrier = catalyst ? 32 : 76;
    const raw = (temp - barrier) * 1.9 + 55;
    return Math.round(Math.max(8, Math.min(98, raw)));
  }

  // HUD
  hudEl.innerHTML = `
    <span data-hud="rate" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">Success: 12%</span>
    <span data-hud="cat" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">Catalyst: OFF</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar">Goal: &ge;85%</span>
  `;
  const hudRate = hudEl.querySelector('[data-hud="rate"]');
  const hudCat = hudEl.querySelector('[data-hud="cat"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // Controls
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="flex items-center gap-3">
        <span class="text-xs font-bold text-slate-300 shrink-0">Energy / Temp</span>
        <input data-ctrl="slider" type="range" min="10" max="100" step="5" value="45" class="flex-1 accent-teal-400" />
        <span data-ctrl="val" class="w-9 text-right font-mono text-xs font-bold text-amber-300">45%</span>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" data-ctrl="catBtn" class="btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold border border-teal-400/40 text-teal-300">Enable Catalyst Bridge</button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div data-ctrl="hint" class="text-[11px] text-slate-400">Lower the activation-energy barrier with the catalyst and tune temperature to clear 85%.</div>
    </div>
  `;
  refreshIcons(controlsEl);

  const slider = controlsEl.querySelector('[data-ctrl="slider"]');
  const valEl = controlsEl.querySelector('[data-ctrl="val"]');
  const catBtn = controlsEl.querySelector('[data-ctrl="catBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Chemistry Level 8 (Reaction Speed & Catalysts): catalyst=${catalyst}, temperature=${temp}%, conversionRate=${getConversionRate()}%.`
    );
  }

  function updateUI() {
    const rate = getConversionRate();
    valEl.textContent = `${temp}%`;
    slider.value = String(temp);
    hudRate.textContent = `Success: ${rate}%`;
    hudCat.textContent = catalyst ? 'Catalyst: ON' : 'Catalyst: OFF';
    hudCat.className = catalyst
      ? 'px-2.5 py-1 rounded-lg bg-teal-500/20 border border-teal-400/60 text-xs font-mono font-bold text-teal-300'
      : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';

    catBridge.visible = catalyst;
    catBtn.textContent = catalyst ? 'Catalyst Bridge Active' : 'Enable Catalyst Bridge';
    catBtn.className = catalyst
      ? 'btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold border border-teal-300/70'
      : 'btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold border border-teal-400/40 text-teal-300';

    if (catalyst && rate >= 85) {
      hudGoal.textContent = 'Reaction Accelerated!';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = `Catalyst lowered Ea so ${rate}% of collisions successfully convert to products!`;
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Catalyst Ace');
        }
      }
    } else {
      hudGoal.textContent = 'Goal: ≥85%';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar';
      hintEl.textContent = catalyst
        ? 'Increase temperature slightly until product conversion clears 85%!'
        : 'Enable the Catalyst Bridge to dramatically lower the activation-energy hill.';
    }
    reportLiveState();
  }

  function onSlider() { temp = Number(slider.value); updateUI(); }
  function onCat() { SFX.tap(); catalyst = !catalyst; updateUI(); }
  function onReset() {
    SFX.tap();
    catalyst = false;
    temp = 45;
    updateUI();
  }

  slider.addEventListener('input', onSlider);
  catBtn.addEventListener('click', onCat);
  rstBtn.addEventListener('click', onReset);

  updateUI();

  lab.startLoop((dt) => {
    const smooth = 1 - Math.exp(-6 * dt);
    const rate = getConversionRate();

    for (let i = 0; i < hillColumns.length; i++) {
      const c = hillColumns[i];
      const targetH = hillHeight(c.x, catalyst);
      const curH = c.mesh.scale.y * hillHeight(c.x, false);
      const nextH = curH + (targetH - curH) * smooth;
      c.mesh.scale.y = nextH / hillHeight(c.x, false);
      c.mesh.position.y = nextH * 0.5;
    }

    const speed = 0.25 + (temp / 100) * 0.45;
    for (let i = 0; i < runners.length; i++) {
      const r = runners[i];
      r.t += dt * speed;
      if (r.t > 1) {
        r.t -= 1;
        r.success = Math.random() * 100 < rate;
      }
      const x = r.success
        ? -3.4 + r.t * 6.8
        : -3.4 + Math.sin(r.t * Math.PI) * 3.1;
      const y = hillHeight(x, catalyst) + 0.25;
      r.mesh.position.set(x, y, (i % 2 === 0 ? -0.35 : 0.35));
      r.mesh.material.color.copy(x > 0 && r.success ? prodMat.color : sphereMat.color);
      r.mesh.material.emissive.copy(x > 0 && r.success ? prodMat.emissive : sphereMat.emissive);
    }
  });

  function dispose() {
    slider.removeEventListener('input', onSlider);
    catBtn.removeEventListener('click', onCat);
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
