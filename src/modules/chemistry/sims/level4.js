import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

// Level 4: Molecular Shapes & Polarity — VSEPR Geometry Studio (Linear 180°, Bent 104.5°, Tetrahedral 109.5°)
export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 9.8,
    theta: 0.45,
    phi: 1.08,
    target: new THREE.Vector3(0, 1.5, 0),
    minRadius: 5.5,
    maxRadius: 18
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x2dd4bf, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  const stage = new THREE.Mesh(
    new THREE.CylinderGeometry(2.6, 2.9, 0.24, 24),
    new THREE.MeshStandardMaterial({ color: 0x0f2537, roughness: 0.4, metalness: 0.55 })
  );
  stage.position.y = 0.12;
  scene.add(stage);

  const molGroup = new THREE.Group();
  molGroup.position.set(0, 1.95, 0);
  scene.add(molGroup);

  const centerMat = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x0d9488,
    emissiveIntensity: 0.4,
    roughness: 0.24,
    metalness: 0.45
  });
  const centerAtom = new THREE.Mesh(new THREE.SphereGeometry(0.68, 18, 14), centerMat);
  molGroup.add(centerAtom);

  const ligandMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0x334155,
    emissiveIntensity: 0.25,
    roughness: 0.28,
    metalness: 0.3
  });
  const bondMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.5
  });
  const loneMat = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.5,
    transparent: true,
    opacity: 0.48,
    roughness: 0.15
  });

  const ligandMeshes = [];
  const bondMeshes = [];
  const loneMeshes = [];

  for (let i = 0; i < 4; i++) {
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), ligandMat);
    molGroup.add(l);
    ligandMeshes.push(l);

    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.95, 10), bondMat);
    molGroup.add(b);
    bondMeshes.push(b);
  }
  for (let i = 0; i < 2; i++) {
    const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), loneMat);
    lobe.scale.set(0.75, 1.15, 0.75);
    molGroup.add(lobe);
    loneMeshes.push(lobe);
  }

  let bonded = 2;
  let lonePairs = 0;
  let seenLinear = true;
  let seenBent = false;
  let seenTetra = false;
  let missionDone = false;

  const upVec = new THREE.Vector3(0, 1, 0);

  function getShapeInfo() {
    if (bonded === 2 && lonePairs === 0) return { name: 'Linear', angle: '180°', ex: 'CO₂', polar: 'Nonpolar' };
    if (bonded === 2 && lonePairs >= 1) return { name: 'Bent', angle: '104.5°', ex: 'H₂O', polar: 'Polar' };
    if (bonded === 3 && lonePairs === 0) return { name: 'Trigonal Planar', angle: '120°', ex: 'BF₃', polar: 'Nonpolar' };
    if (bonded === 3 && lonePairs >= 1) return { name: 'Trigonal Pyramidal', angle: '107°', ex: 'NH₃', polar: 'Polar' };
    return { name: 'Tetrahedral', angle: '109.5°', ex: 'CH₄', polar: 'Nonpolar' };
  }

  function getBondDirs() {
    if (bonded === 2 && lonePairs === 0) {
      return [
        new THREE.Vector3(-1, 0, 0),
        new THREE.Vector3(1, 0, 0)
      ];
    }
    if (bonded === 2 && lonePairs >= 1) {
      const ha = 104.5 * 0.5 * (Math.PI / 180);
      return [
        new THREE.Vector3(-Math.sin(ha), -Math.cos(ha), 0),
        new THREE.Vector3(Math.sin(ha), -Math.cos(ha), 0)
      ];
    }
    if (bonded === 3 && lonePairs === 0) {
      return [
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(0.866, -0.5, 0),
        new THREE.Vector3(-0.866, -0.5, 0)
      ];
    }
    if (bonded === 3 && lonePairs >= 1) {
      return [
        new THREE.Vector3(0.94, -0.34, 0),
        new THREE.Vector3(-0.47, -0.34, 0.81),
        new THREE.Vector3(-0.47, -0.34, -0.81)
      ];
    }
    // Tetrahedral 4
    const s = 1 / Math.sqrt(3);
    return [
      new THREE.Vector3(s, s, s),
      new THREE.Vector3(s, -s, -s),
      new THREE.Vector3(-s, s, -s),
      new THREE.Vector3(-s, -s, s)
    ];
  }

  // HUD
  hudEl.innerHTML = `
    <span data-hud="shape" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">Linear (180°)</span>
    <span data-hud="polar" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-slate-200">CO₂ • Nonpolar</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar">Shapes: 1/3</span>
  `;
  const hudShape = hudEl.querySelector('[data-hud="shape"]');
  const hudPolar = hudEl.querySelector('[data-hud="polar"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // Controls
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-2">
        <div class="p-2 rounded-xl bg-night/70 border border-white/10 flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-300">Bonds</span>
          <div class="flex items-center gap-1.5">
            <button type="button" data-act="b-" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">-</button>
            <span data-val="b" class="w-4 text-center font-mono text-sm font-bold text-skyPop">2</span>
            <button type="button" data-act="b+" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">+</button>
          </div>
        </div>
        <div class="p-2 rounded-xl bg-night/70 border border-white/10 flex items-center justify-between">
          <span class="text-[11px] font-bold text-violet-300">Lone Pairs</span>
          <div class="flex items-center gap-1.5">
            <button type="button" data-act="l-" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">-</button>
            <span data-val="l" class="w-4 text-center font-mono text-sm font-bold text-violet-300">0</span>
            <button type="button" data-act="l+" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">+</button>
          </div>
        </div>
      </div>
      <div class="grid grid-cols-3 gap-2 text-[11px] font-mono text-center">
        <div data-pill="lin" class="py-1 rounded-lg bg-mintPop/20 border border-mintPop/60 text-mintPop font-bold">Linear 180°</div>
        <div data-pill="bent" class="py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400">Bent 104.5°</div>
        <div data-pill="tet" class="py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400">Tetra 109.5°</div>
      </div>
      <div class="flex items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Sculpt Linear, Bent (2 bonds + 2 lone pairs), and Tetrahedral (4 bonds).</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const valB = controlsEl.querySelector('[data-val="b"]');
  const valL = controlsEl.querySelector('[data-val="l"]');
  const pillLin = controlsEl.querySelector('[data-pill="lin"]');
  const pillBent = controlsEl.querySelector('[data-pill="bent"]');
  const pillTet = controlsEl.querySelector('[data-pill="tet"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const bMinus = controlsEl.querySelector('[data-act="b-"]');
  const bPlus = controlsEl.querySelector('[data-act="b+"]');
  const lMinus = controlsEl.querySelector('[data-act="l-"]');
  const lPlus = controlsEl.querySelector('[data-act="l+"]');

  const targetDirs = [
    new THREE.Vector3(-1, 0, 0),
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(0, -1, 0)
  ];
  const curDirs = targetDirs.map((v) => v.clone());

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const s = getShapeInfo();
    onLiveStateChange(
      `Chemistry Level 4 (VSEPR): bonded=${bonded}, lonePairs=${lonePairs}, shape=${s.name}, angle=${s.angle}, polarity=${s.polar}.`
    );
  }

  function updateUI() {
    valB.textContent = String(bonded);
    valL.textContent = String(lonePairs);
    const s = getShapeInfo();
    hudShape.textContent = `${s.name} (${s.angle})`;
    hudPolar.textContent = `${s.ex} • ${s.polar}`;

    if (s.name === 'Linear') seenLinear = true;
    if (s.name === 'Bent') seenBent = true;
    if (s.name === 'Tetrahedral') seenTetra = true;

    const dirs = getBondDirs();
    for (let i = 0; i < 4; i++) {
      if (i < dirs.length) targetDirs[i].copy(dirs[i]);
      ligandMeshes[i].visible = i < bonded;
      bondMeshes[i].visible = i < bonded;
    }

    const count = (seenLinear ? 1 : 0) + (seenBent ? 1 : 0) + (seenTetra ? 1 : 0);
    pillLin.className = seenLinear
      ? 'py-1 rounded-lg bg-mintPop/20 border border-mintPop/60 text-mintPop font-bold'
      : 'py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400';
    pillBent.className = seenBent
      ? 'py-1 rounded-lg bg-mintPop/20 border border-mintPop/60 text-mintPop font-bold'
      : 'py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400';
    pillTet.className = seenTetra
      ? 'py-1 rounded-lg bg-mintPop/20 border border-mintPop/60 text-mintPop font-bold'
      : 'py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400';

    if (count === 3) {
      hudGoal.textContent = 'VSEPR Mastered!';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = 'Linear 180°, Bent 104.5°, and Tetrahedral 109.5° sculpted!';
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('VSEPR Sculptor');
        }
      }
    } else {
      hudGoal.textContent = `Shapes: ${count}/3`;
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar';
      hintEl.textContent = `Try 2 bonds + 2 lone pairs for Bent, or 4 bonds for Tetrahedral.`;
    }
    reportLiveState();
  }

  function onBMinus() { SFX.tap(); bonded = Math.max(2, bonded - 1); updateUI(); }
  function onBPlus() { SFX.tap(); bonded = Math.min(4, bonded + 1); if (bonded === 4) lonePairs = 0; updateUI(); }
  function onLMinus() { SFX.tap(); lonePairs = Math.max(0, lonePairs - 1); updateUI(); }
  function onLPlus() { SFX.tap(); lonePairs = Math.min(bonded === 4 ? 0 : 2, lonePairs + 1); updateUI(); }
  function onReset() {
    SFX.tap();
    bonded = 2;
    lonePairs = 0;
    seenLinear = true;
    seenBent = false;
    seenTetra = false;
    updateUI();
  }

  bMinus.addEventListener('click', onBMinus);
  bPlus.addEventListener('click', onBPlus);
  lMinus.addEventListener('click', onLMinus);
  lPlus.addEventListener('click', onLPlus);
  rstBtn.addEventListener('click', onReset);

  updateUI();

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);
    molGroup.rotation.y = elapsed * 0.38;

    for (let i = 0; i < 4; i++) {
      if (!ligandMeshes[i].visible) continue;
      curDirs[i].lerp(targetDirs[i], smooth).normalize();
      ligandMeshes[i].position.copy(curDirs[i]).multiplyScalar(1.95);
      bondMeshes[i].position.copy(curDirs[i]).multiplyScalar(0.975);
      bondMeshes[i].quaternion.setFromUnitVectors(upVec, curDirs[i]);
    }

    for (let i = 0; i < 2; i++) {
      const show = i < lonePairs;
      loneMeshes[i].visible = show;
      if (show) {
        const zOff = lonePairs === 2 ? (i === 0 ? 0.55 : -0.55) : 0;
        loneMeshes[i].position.set(0, 1.15 + Math.sin(elapsed * 2.5 + i) * 0.06, zOff);
      }
    }
  });

  function dispose() {
    bMinus.removeEventListener('click', onBMinus);
    bPlus.removeEventListener('click', onBPlus);
    lMinus.removeEventListener('click', onLMinus);
    lPlus.removeEventListener('click', onLPlus);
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
