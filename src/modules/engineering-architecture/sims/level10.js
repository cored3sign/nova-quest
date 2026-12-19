import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 14.2,
    theta: 0.56,
    phi: 0.98,
    target: new THREE.Vector3(0, 1.0, 0),
    minRadius: 8.0,
    maxRadius: 24
  });

  const floorGrid = new THREE.GridHelper(16, 16, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- Architectural Materials ---
  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8, metalness: 0.15 });
  const bldgMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35, metalness: 0.45 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.25,
    roughness: 0.15,
    metalness: 0.6,
    transparent: true,
    opacity: 0.72
  });
  const parkMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.85, metalness: 0.05 });
  const treeMat = new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.75 });
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85 });
  const solarMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.55,
    roughness: 0.2,
    metalness: 0.7
  });
  const railMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.35, metalness: 0.68 });
  const podMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.6,
    roughness: 0.2
  });

  // City District Plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.34, 7.6), plinthMat);
  plinth.position.y = 0.17;
  scene.add(plinth);

  // --- Modular Eco-Buildings with Solar Roofs ---
  const bldgDefs = [
    { x: -2.8, z: -1.8, w: 1.5, h: 2.6, d: 1.5 },
    { x: -0.6, z: -2.0, w: 1.6, h: 3.3, d: 1.4 },
    { x: 1.9, z: -1.7, w: 1.5, h: 2.2, d: 1.5 },
    { x: 3.0, z: 1.6, w: 1.4, h: 2.0, d: 1.4 },
    { x: -3.0, z: 1.6, w: 1.4, h: 1.8, d: 1.4 }
  ];
  const solarRoofs = [];
  for (let i = 0; i < bldgDefs.length; i++) {
    const b = bldgDefs[i];
    const body = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), i % 2 === 0 ? glassMat : bldgMat);
    body.position.set(b.x, 0.34 + b.h * 0.5, b.z);
    scene.add(body);

    const roofCap = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.86, 0.1, b.d * 0.86), solarMat);
    roofCap.position.set(b.x, 0.34 + b.h + 0.08, b.z);
    scene.add(roofCap);
    solarRoofs.push(roofCap);
  }

  // --- Central Green Park Plaza & Trees ---
  const park = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.08, 3.0), parkMat);
  park.position.set(0, 0.38, 1.5);
  scene.add(park);

  const trees = [];
  const treeCoords = [
    [-1.2, 1.1],
    [0.0, 2.1],
    [1.1, 1.2],
    [-0.5, 0.6],
    [0.8, 2.3],
    [-1.3, 2.2]
  ];
  for (let i = 0; i < treeCoords.length; i++) {
    const t = new THREE.Group();
    t.position.set(treeCoords[i][0], 0.42, treeCoords[i][1]);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.38, 6), trunkMat);
    trunk.position.y = 0.19;
    t.add(trunk);
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 7), treeMat);
    canopy.position.y = 0.65;
    t.add(canopy);
    scene.add(t);
    trees.push(t);
  }

  // --- Elevated Transit Rail & Electric Pod ---
  const railDeck = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.14, 0.55), railMat);
  railDeck.position.set(0, 1.15, -0.15);
  scene.add(railDeck);

  const railPiers = [];
  for (let x = -3.6; x <= 3.6; x += 2.4) {
    const pier = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.85, 8), plinthMat);
    pier.position.set(x, 0.72, -0.15);
    scene.add(pier);
    railPiers.push(pier);
  }

  const transitPod = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.36, 0.42), podMat);
  transitPod.position.set(-2.5, 1.4, -0.15);
  scene.add(transitPod);

  // --- State ---
  let greenPct = 35;
  let transitPct = 40;
  let energyPct = 40;
  let missionDone = false;

  const colMint = new THREE.Color(0x34d399);
  const colMintEm = new THREE.Color(0x059669);
  const colSky = new THREE.Color(0x38bdf8);
  const colSkyEm = new THREE.Color(0x0284c7);

  function computeLivability() {
    // Weighted average with slight penalty for extreme imbalance
    const avg = greenPct * 0.34 + transitPct * 0.33 + energyPct * 0.33;
    const minVal = Math.min(greenPct, transitPct, energyPct);
    const balanceBonus = minVal >= 70 ? 6 : minVal < 40 ? -8 : 0;
    return Math.max(0, Math.min(100, Math.round(avg + balanceBonus)));
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="score" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Livability: 38%</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-slate-300">Goal: &gt; 85%</span>
  `;
  const hudScore = hudEl.querySelector('[data-hud="score"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2">
      <div class="grid grid-cols-3 gap-2">
        <label class="block space-y-1">
          <div class="flex justify-between text-[10px] font-mono">
            <span class="text-slate-300">Green</span>
            <span data-ctrl="gVal" class="text-mintPop font-bold">35%</span>
          </div>
          <input data-ctrl="gSlider" type="range" min="10" max="100" step="5" value="35" class="w-full accent-mintPop" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-[10px] font-mono">
            <span class="text-slate-300">Transit</span>
            <span data-ctrl="tVal" class="text-skyPop font-bold">40%</span>
          </div>
          <input data-ctrl="tSlider" type="range" min="10" max="100" step="5" value="40" class="w-full accent-skyPop" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-[10px] font-mono">
            <span class="text-slate-300">Energy</span>
            <span data-ctrl="eVal" class="text-goldStar font-bold">40%</span>
          </div>
          <input data-ctrl="eSlider" type="range" min="10" max="100" step="5" value="40" class="w-full accent-goldStar" />
        </label>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Balance all three pillars above 80% to create a thriving eco-district.</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const gSlider = controlsEl.querySelector('[data-ctrl="gSlider"]');
  const tSlider = controlsEl.querySelector('[data-ctrl="tSlider"]');
  const eSlider = controlsEl.querySelector('[data-ctrl="eSlider"]');
  const gVal = controlsEl.querySelector('[data-ctrl="gVal"]');
  const tVal = controlsEl.querySelector('[data-ctrl="tVal"]');
  const eVal = controlsEl.querySelector('[data-ctrl="eVal"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Engineering Level 10 (Sustainable City): Green=${greenPct}%, Transit=${transitPct}%, CleanEnergy=${energyPct}%, Livability=${computeLivability()}%.`
    );
  }

  function syncUI() {
    gVal.textContent = `${greenPct}%`;
    tVal.textContent = `${transitPct}%`;
    eVal.textContent = `${energyPct}%`;
    const score = computeLivability();
    hudScore.textContent = `Livability: ${score}%`;

    if (score > 85) {
      hudScore.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop';
      hudGoal.textContent = 'ECO-CITY THRIVING!';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = `Livability hit ${score}% — sustainable masterplan complete!`;
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Master Urbanist');
        }
      }
    } else {
      hudScore.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
      hudGoal.textContent = 'Goal: > 85%';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-slate-300';
      hintEl.textContent = 'Keep Green Space, Transit & Clean Energy balanced to clear 85%.';
    }
  }

  function onInput() {
    greenPct = Number(gSlider.value);
    transitPct = Number(tSlider.value);
    energyPct = Number(eSlider.value);
    SFX.tap();
    syncUI();
    reportLiveState();
  }
  function onReset() {
    SFX.tap();
    greenPct = 35;
    transitPct = 40;
    energyPct = 40;
    gSlider.value = '35';
    tSlider.value = '40';
    eSlider.value = '40';
    syncUI();
    reportLiveState();
  }

  gSlider.addEventListener('input', onInput);
  tSlider.addEventListener('input', onInput);
  eSlider.addEventListener('input', onInput);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);
    const score = computeLivability();

    // Electric transit pod glides faster with higher transit access
    const speed = 0.35 + (transitPct / 100) * 1.15;
    transitPod.position.x = Math.sin(elapsed * speed) * 3.5;

    // Trees grow/appear with Green Space slider
    const visibleTrees = Math.max(1, Math.round((greenPct / 100) * trees.length));
    for (let i = 0; i < trees.length; i++) {
      trees[i].visible = i < visibleTrees;
      const tScale = 0.7 + (greenPct / 100) * 0.45;
      trees[i].scale.setScalar(trees[i].scale.x + (tScale - trees[i].scale.x) * smooth);
    }

    // Solar roof panels glow brighter & scale with Clean Energy
    const sScale = 0.45 + (energyPct / 100) * 0.62;
    for (let i = 0; i < solarRoofs.length; i++) {
      solarRoofs[i].scale.x += (sScale - solarRoofs[i].scale.x) * smooth;
      solarRoofs[i].scale.z = solarRoofs[i].scale.x;
    }

    solarMat.emissiveIntensity = 0.15 + (energyPct / 100) * 0.75;
    podMat.color.lerp(score > 85 ? colMint : colSky, smooth);
    podMat.emissive.lerp(score > 85 ? colMintEm : colSkyEm, smooth);
  });

  function dispose() {
    gSlider.removeEventListener('input', onInput);
    tSlider.removeEventListener('input', onInput);
    eSlider.removeEventListener('input', onInput);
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
