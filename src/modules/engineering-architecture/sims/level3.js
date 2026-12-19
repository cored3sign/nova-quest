import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.8,
    theta: 0.25,
    phi: 1.08,
    target: new THREE.Vector3(0, 1.35, 0),
    minRadius: 7.0,
    maxRadius: 22
  });

  const floorGrid = new THREE.GridHelper(14, 14, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- Materials ---
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85, metalness: 0.12 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.72 });
  const timberMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.62, metalness: 0.08 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.6 });
  const cableMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    roughness: 0.3
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.55,
    roughness: 0.22
  });

  // Base platform
  const base = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.26, 4.2), concreteMat);
  base.position.set(0, 0.13, 0);
  scene.add(base);

  // --- Movable Triangular Fulcrum ---
  const fulcrum = new THREE.Mesh(new THREE.ConeGeometry(0.58, 1.15, 4), goldMat);
  fulcrum.rotation.y = Math.PI * 0.25;
  fulcrum.position.set(0, 0.82, 0);
  scene.add(fulcrum);

  // --- Lever Beam Pivot ---
  const leverPivot = new THREE.Group();
  leverPivot.position.set(0, 1.4, 0);
  scene.add(leverPivot);

  const beam = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.22, 0.65), timberMat);
  leverPivot.add(beam);

  const beamEdge = new THREE.Mesh(new THREE.BoxGeometry(7.28, 0.08, 0.72), steelMat);
  beamEdge.position.y = -0.09;
  leverPivot.add(beamEdge);

  // Space Capsule sitting on left end of lever (world x = -3.0)
  const capsuleGroup = new THREE.Group();
  capsuleGroup.position.set(-3.0, 0.12, 0);
  leverPivot.add(capsuleGroup);

  const capBody = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.68, 1.05, 16), steelMat);
  capBody.position.y = 0.52;
  capsuleGroup.add(capBody);

  const capBand = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.06, 8, 18), glowMat);
  capBand.rotation.x = Math.PI * 0.5;
  capBand.position.y = 0.58;
  capsuleGroup.add(capBand);

  const capNose = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.25,
    metalness: 0.5
  }));
  capNose.position.y = 1.06;
  capsuleGroup.add(capNose);

  // Effort plunger cylinder on right end (world x = +3.0)
  const effortCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.42, 14), glowMat);
  effortCyl.position.set(3.0, 0.32, 0);
  leverPivot.add(effortCyl);

  // --- Overhead Pulley Gantry (above left side) ---
  const gantryX = -3.0;
  const gantryZ = -1.25;
  const colL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.4, 0.22), steelMat);
  colL.position.set(gantryX - 1.1, 2.35, gantryZ);
  scene.add(colL);
  const colR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.4, 0.22), steelMat);
  colR.position.set(gantryX + 1.1, 2.35, gantryZ);
  scene.add(colR);
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.24, 0.36), steelMat);
  topBar.position.set(gantryX, 4.55, gantryZ);
  scene.add(topBar);

  // Dynamic Pulley Sheaves
  const sheaves = [];
  const cables = [];
  for (let i = 0; i < 4; i++) {
    const sx = gantryX - 0.6 + i * 0.4;
    const sheave = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 8, 16), goldMat);
    sheave.position.set(sx, 4.18, gantryZ + 0.16);
    sheave.visible = i === 0;
    scene.add(sheave);
    sheaves.push(sheave);

    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.6, 6), cableMat);
    cable.position.set(sx, 2.85, gantryZ + 0.16);
    cable.visible = i === 0;
    scene.add(cable);
    cables.push(cable);
  }

  // --- State ---
  let fulcrumPos = 0.0; // -1.8 (closer to load = high MA) to +1.2 (closer to effort = low MA)
  let numSheaves = 1; // 1 to 4
  let missionDone = false;

  const colMint = new THREE.Color(0x34d399);
  const colMintEm = new THREE.Color(0x059669);
  const colSky = new THREE.Color(0x38bdf8);
  const colSkyEm = new THREE.Color(0x0284c7);

  function computeMetrics() {
    const loadArm = Math.max(0.7, fulcrumPos - (-3.0));
    const effortArm = Math.max(0.7, 3.0 - fulcrumPos);
    const leverMA = effortArm / loadArm;
    const totalMA = leverMA * numSheaves;
    const effortPct = Math.min(100, Math.round((100 / totalMA) * 10) / 10);
    const passed = effortPct < 25;
    return { loadArm, effortArm, leverMA, totalMA, effortPct, passed };
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="ma" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">MA: 1.0×</span>
    <span data-hud="force" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Force: 100%</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-slate-300">Goal: &lt; 25%</span>
  `;
  const hudMA = hudEl.querySelector('[data-hud="ma"]');
  const hudForce = hudEl.querySelector('[data-hud="force"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-3 items-center">
        <label class="block space-y-1">
          <div class="flex justify-between text-[11px] font-mono">
            <span class="text-slate-300">Fulcrum Position</span>
            <span data-ctrl="fpVal" class="text-goldStar font-bold">0.0 m</span>
          </div>
          <input data-ctrl="fpSlider" type="range" min="-2.0" max="1.2" step="0.2" value="0.0" class="w-full accent-goldStar" />
        </label>
        <div class="space-y-1">
          <div class="flex justify-between text-[11px] font-mono">
            <span class="text-slate-300">Pulley Sheaves</span>
            <span data-ctrl="shVal" class="text-skyPop font-bold">1</span>
          </div>
          <div class="grid grid-cols-4 gap-1">
            <button type="button" data-sheave="1" class="btn-game btn-cyan py-1 rounded-lg text-xs font-mono font-bold border border-skyPop/60">1</button>
            <button type="button" data-sheave="2" class="btn-game btn-slate py-1 rounded-lg text-xs font-mono font-bold border border-white/10">2</button>
            <button type="button" data-sheave="3" class="btn-game btn-slate py-1 rounded-lg text-xs font-mono font-bold border border-white/10">3</button>
            <button type="button" data-sheave="4" class="btn-game btn-slate py-1 rounded-lg text-xs font-mono font-bold border border-white/10">4</button>
          </div>
        </div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Move fulcrum toward the capsule &amp; add sheaves to drop force below 25%.</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const fpSlider = controlsEl.querySelector('[data-ctrl="fpSlider"]');
  const fpVal = controlsEl.querySelector('[data-ctrl="fpVal"]');
  const shVal = controlsEl.querySelector('[data-ctrl="shVal"]');
  const sheaveBtns = [1, 2, 3, 4].map((n) => controlsEl.querySelector(`[data-sheave="${n}"]`));
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const m = computeMetrics();
    onLiveStateChange(
      `Engineering Level 3 (Levers & Pulleys): Fulcrum=${fulcrumPos.toFixed(1)}m, Sheaves=${numSheaves}, MA=${m.totalMA.toFixed(1)}x, RequiredForce=${m.effortPct}%.`
    );
  }

  function syncUI() {
    fpVal.textContent = `${fulcrumPos.toFixed(1)} m`;
    shVal.textContent = `${numSheaves}`;
    for (let i = 0; i < 4; i++) {
      const active = i + 1 === numSheaves;
      sheaveBtns[i].className = active
        ? 'btn-game btn-cyan py-1 rounded-lg text-xs font-mono font-bold border border-skyPop/60'
        : 'btn-game btn-slate py-1 rounded-lg text-xs font-mono font-bold border border-white/10';
      sheaves[i].visible = i < numSheaves;
      cables[i].visible = i < numSheaves;
    }

    const m = computeMetrics();
    hudMA.textContent = `MA: ${m.totalMA.toFixed(1)}×`;
    hudForce.textContent = `Force: ${m.effortPct}%`;

    if (m.passed) {
      hudForce.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop';
      hudGoal.textContent = 'CAPSULE LIFTED!';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = `Only ${m.effortPct}% force needed! Mechanical advantage unlocked.`;
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Force Multiplier');
        }
      }
    } else {
      hudForce.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
      hudGoal.textContent = 'Goal: < 25%';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-slate-300';
      hintEl.textContent = 'Slide fulcrum left toward the capsule and add pulley sheaves.';
    }
  }

  function onFpInput() {
    fulcrumPos = Number(fpSlider.value);
    SFX.tap();
    syncUI();
    reportLiveState();
  }
  const sheaveHandlers = [1, 2, 3, 4].map((n) => () => {
    numSheaves = n;
    SFX.tap();
    syncUI();
    reportLiveState();
  });
  function onReset() {
    SFX.tap();
    fulcrumPos = 0.0;
    numSheaves = 1;
    fpSlider.value = '0.0';
    syncUI();
    reportLiveState();
  }

  fpSlider.addEventListener('input', onFpInput);
  for (let i = 0; i < 4; i++) sheaveBtns[i].addEventListener('click', sheaveHandlers[i]);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);
    const m = computeMetrics();

    fulcrum.position.x += (fulcrumPos - fulcrum.position.x) * smooth;
    leverPivot.position.x += (fulcrumPos - leverPivot.position.x) * smooth;
    beam.position.x = -fulcrumPos;
    beamEdge.position.x = -fulcrumPos;
    capsuleGroup.position.x = -3.0 - fulcrumPos;
    effortCyl.position.x = 3.0 - fulcrumPos;

    // Tilt beam up on capsule side once lift force < 25%
    const targetTilt = m.passed ? -0.14 - Math.sin(elapsed * 2) * 0.015 : 0.1 - Math.min(0.16, (m.totalMA - 1) * 0.04);
    leverPivot.rotation.z += (targetTilt - leverPivot.rotation.z) * smooth;

    for (let i = 0; i < 4; i++) {
      if (sheaves[i].visible) {
        sheaves[i].rotation.z += dt * (m.passed ? 1.8 : 0.4);
      }
    }

    glowMat.color.lerp(m.passed ? colMint : colSky, smooth);
    glowMat.emissive.lerp(m.passed ? colMintEm : colSkyEm, smooth);
  });

  function dispose() {
    fpSlider.removeEventListener('input', onFpInput);
    for (let i = 0; i < 4; i++) sheaveBtns[i].removeEventListener('click', sheaveHandlers[i]);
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
