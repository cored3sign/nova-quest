import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.0,
    theta: 0.45,
    phi: 1.08,
    target: new THREE.Vector3(0.4, 1.35, 0),
    minRadius: 7.0,
    maxRadius: 23
  });

  const floorGrid = new THREE.GridHelper(15, 15, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- Architectural Materials ---
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85, metalness: 0.1 });
  const thermalSlabMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    emissive: 0x0f172a,
    emissiveIntensity: 0.25,
    roughness: 0.72,
    metalness: 0.15
  });
  const timberMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.65, metalness: 0.06 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.15,
    roughness: 0.12,
    metalness: 0.5,
    transparent: true,
    opacity: 0.36
  });
  const summerRayMat = new THREE.MeshStandardMaterial({
    color: 0xf87171,
    emissive: 0xef4444,
    emissiveIntensity: 0.75,
    transparent: true,
    opacity: 0.5
  });
  const winterRayMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.75,
    transparent: true,
    opacity: 0.55
  });

  // Ground Plinth & Thermal Mass Slab
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.24, 5.8), concreteMat);
  plinth.position.set(0, 0.12, 0);
  scene.add(plinth);

  const thermalSlab = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.26, 4.0), thermalSlabMat);
  thermalSlab.position.set(-1.3, 0.36, 0);
  scene.add(thermalSlab);

  // Back Insulated Wall
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.75, 4.0), concreteMat);
  backWall.position.set(-3.35, 1.85, 0);
  scene.add(backWall);

  // Timber Structural Columns
  const colPositions = [
    [0.75, 1.82, 1.82],
    [0.75, 1.82, -1.82],
    [-1.3, 1.82, 1.82],
    [-1.3, 1.82, -1.82]
  ];
  for (let i = 0; i < colPositions.length; i++) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.7, 0.18), timberMat);
    col.position.set(colPositions[i][0], colPositions[i][1], colPositions[i][2]);
    scene.add(col);
  }

  // South-Facing Glass Facade (at x = +0.75)
  const southGlass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.55, 3.64), glassMat);
  southGlass.position.set(0.75, 1.76, 0);
  scene.add(southGlass);

  // Fixed Roof Deck
  const roofMain = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.24, 4.4), timberMat);
  roofMain.position.set(-1.3, 3.28, 0);
  scene.add(roofMain);

  // Sliding Roof Overhang Eave (extends right past x = +1.0)
  const overhangMesh = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.18, 4.4), new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.55,
    metalness: 0.1
  }));
  overhangMesh.position.set(1.5, 3.28, 0);
  scene.add(overhangMesh);

  // --- Summer High Sun (~68°) & Winter Low Sun (~26°) ---
  const summerSun = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xef4444,
    emissiveIntensity: 0.85
  }));
  summerSun.position.set(2.8, 5.2, 0.4);
  scene.add(summerSun);

  const winterSun = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.85
  }));
  winterSun.position.set(5.4, 2.5, -0.4);
  scene.add(winterSun);

  // Ray beam cylinders (reoriented dynamically)
  function makeRay(mat) {
    return new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1, 8), mat);
  }
  const sRay1 = makeRay(summerRayMat);
  const sRay2 = makeRay(summerRayMat);
  const wRay1 = makeRay(winterRayMat);
  const wRay2 = makeRay(winterRayMat);
  scene.add(sRay1, sRay2, wRay1, wRay2);

  const _up = new THREE.Vector3(0, 1, 0);
  const _diff = new THREE.Vector3();
  const _sT1 = new THREE.Vector3();
  const _sT2 = new THREE.Vector3();
  const _wT1 = new THREE.Vector3();
  const _wT2 = new THREE.Vector3();

  function orientRay(mesh, p1, p2) {
    _diff.subVectors(p2, p1);
    const len = _diff.length();
    mesh.scale.set(1, Math.max(0.1, len), 1);
    mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(_up, _diff.normalize());
  }

  // --- State ---
  let overhangDepth = 0.4; // 0.2m to 2.8m
  let missionDone = false;

  const colCool = new THREE.Color(0x475569);
  const colWarm = new THREE.Color(0xd97706);
  const colHot = new THREE.Color(0xf87171);

  function computeSolar() {
    // High summer rays (68°) hit roof overhang if depth >= 1.2m
    const summerBlocked = overhangDepth >= 1.2;
    // Low winter rays (26°) pass beneath overhang if depth <= 2.1m
    const winterAdmitted = overhangDepth <= 2.1;
    const optimal = summerBlocked && winterAdmitted;
    return { summerBlocked, winterAdmitted, optimal };
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="summer" class="px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/50 text-xs font-mono font-bold text-rose-300">Summer: GLARE</span>
    <span data-hud="winter" class="px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop">Winter: WARM</span>
    <span data-hud="depth" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar">Eave: 0.4m</span>
  `;
  const hudSummer = hudEl.querySelector('[data-hud="summer"]');
  const hudWinter = hudEl.querySelector('[data-hud="winter"]');
  const hudDepth = hudEl.querySelector('[data-hud="depth"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <label class="block space-y-1">
        <div class="flex justify-between text-[11px] font-mono">
          <span class="text-slate-300">Roof Overhang Depth</span>
          <span data-ctrl="ohVal" class="text-goldStar font-bold">0.4 m</span>
        </div>
        <input data-ctrl="ohSlider" type="range" min="0.2" max="2.8" step="0.1" value="0.4" class="w-full accent-goldStar" />
      </label>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Extend the eave to block high summer rays (red) &amp; keep low winter sun (gold).</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const ohSlider = controlsEl.querySelector('[data-ctrl="ohSlider"]');
  const ohVal = controlsEl.querySelector('[data-ctrl="ohVal"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const s = computeSolar();
    onLiveStateChange(
      `Engineering Level 8 (Passive Solar): Overhang=${overhangDepth.toFixed(1)}m, SummerShaded=${s.summerBlocked ? 'YES' : 'NO'}, WinterWarmed=${s.winterAdmitted ? 'YES' : 'NO'}.`
    );
  }

  function syncUI() {
    ohVal.textContent = `${overhangDepth.toFixed(1)} m`;
    hudDepth.textContent = `Eave: ${overhangDepth.toFixed(1)}m`;
    const s = computeSolar();

    hudSummer.textContent = s.summerBlocked ? 'Summer: SHADED' : 'Summer: GLARE';
    hudSummer.className = s.summerBlocked
      ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
      : 'px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/50 text-xs font-mono font-bold text-rose-300';

    hudWinter.textContent = s.winterAdmitted ? 'Winter: WARM' : 'Winter: BLOCKED';
    hudWinter.className = s.winterAdmitted
      ? 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/50 text-xs font-mono font-bold text-goldStar'
      : 'px-2.5 py-1 rounded-lg bg-slate-700/60 border border-white/10 text-xs font-mono font-bold text-slate-300';

    if (s.optimal) {
      hintEl.textContent = 'Perfect passive solar balance: cool summer shade + warm winter light!';
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Bioclimatic Designer');
        }
      }
    } else if (!s.summerBlocked) {
      hintEl.textContent = 'High summer sun is overheating the glass! Extend the roof overhang.';
    } else {
      hintEl.textContent = 'Overhang is too deep — blocking low winter warmth! Trim slightly.';
    }
  }

  function onInput() {
    overhangDepth = Number(ohSlider.value);
    SFX.tap();
    syncUI();
    reportLiveState();
  }
  function onReset() {
    SFX.tap();
    overhangDepth = 0.4;
    ohSlider.value = '0.4';
    syncUI();
    reportLiveState();
  }

  ohSlider.addEventListener('input', onInput);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-9 * dt);
    const s = computeSolar();

    overhangMesh.scale.x += (overhangDepth - overhangMesh.scale.x) * smooth;
    overhangMesh.position.x = 1.0 + overhangMesh.scale.x * 0.5;
    const eaveTipX = 1.0 + overhangMesh.scale.x;

    // Gentle breathing motion on suns
    summerSun.position.y = 5.2 + Math.sin(elapsed * 1.4) * 0.08;
    winterSun.position.y = 2.5 + Math.cos(elapsed * 1.2) * 0.08;

    // Summer rays stop on overhang if shaded, else hit glass/floor
    if (s.summerBlocked) {
      _sT1.set(Math.min(eaveTipX, 1.55), 3.35, 0.7);
      _sT2.set(Math.min(eaveTipX, 1.85), 3.35, -0.5);
    } else {
      _sT1.set(0.15, 0.48, 0.7);
      _sT2.set(0.4, 0.48, -0.5);
    }
    orientRay(sRay1, summerSun.position, _sT1);
    orientRay(sRay2, summerSun.position, _sT2);

    // Winter rays pass beneath overhang to warm thermal mass floor if admitted
    if (s.winterAdmitted) {
      _wT1.set(-1.4, 0.49, 0.4);
      _wT2.set(-0.6, 0.49, -0.7);
    } else {
      _wT1.set(eaveTipX, 3.22, 0.4);
      _wT2.set(eaveTipX, 3.22, -0.7);
    }
    orientRay(wRay1, winterSun.position, _wT1);
    orientRay(wRay2, winterSun.position, _wT2);

    thermalSlabMat.color.lerp(s.optimal ? colWarm : !s.summerBlocked ? colHot : colCool, smooth);
  });

  function dispose() {
    ohSlider.removeEventListener('input', onInput);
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
