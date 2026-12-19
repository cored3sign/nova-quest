import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

// Level 2: The Periodic Table Patterns — Group Pillar & Valence Shell Ring
export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 10.6,
    theta: 0.3,
    phi: 1.06,
    target: new THREE.Vector3(0, 1.4, 0),
    minRadius: 6,
    maxRadius: 20
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0xa78bfa, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // 8 Periodic Group Pillars in a gentle arc
  const GROUP_DATA = [
    { group: '1', name: 'Alkali Metal', ex: 'Na', react: 0.96, color: 0xf43f5e },
    { group: '2', name: 'Alkaline Earth', ex: 'Mg', react: 0.72, color: 0xfb923c },
    { group: '13', name: 'Boron Group', ex: 'Al', react: 0.48, color: 0xfbbf24 },
    { group: '14', name: 'Carbon Group', ex: 'Si', react: 0.36, color: 0x34d399 },
    { group: '15', name: 'Pnictogen', ex: 'P', react: 0.5, color: 0x2dd4bf },
    { group: '16', name: 'Chalcogen', ex: 'S', react: 0.74, color: 0x38bdf8 },
    { group: '17', name: 'Halogen', ex: 'Cl', react: 0.95, color: 0x818cf8 },
    { group: '18', name: 'Noble Gas', ex: 'Ar', react: 0.08, color: 0xc084fc }
  ];

  const pillars = [];
  const pillarMats = [];
  const pillarX = [-3.15, -2.25, -1.35, -0.45, 0.45, 1.35, 2.25, 3.15];

  const basePlinth = new THREE.Mesh(
    new THREE.BoxGeometry(7.8, 0.24, 3.4),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.45, metalness: 0.5 })
  );
  basePlinth.position.set(0, 0.12, 0);
  scene.add(basePlinth);

  for (let i = 0; i < 8; i++) {
    const info = GROUP_DATA[i];
    const h = 0.55 + info.react * 2.1;
    const mat = new THREE.MeshStandardMaterial({
      color: info.color,
      emissive: info.color,
      emissiveIntensity: 0.16,
      roughness: 0.3,
      metalness: 0.45
    });
    pillarMats.push(mat);

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.68, h, 0.9), mat);
    mesh.position.set(pillarX[i], 0.24 + h * 0.5, -0.85);
    scene.add(mesh);
    pillars.push(mesh);
  }

  // Hero Valence Shell Ring floating forward
  const shellGroup = new THREE.Group();
  shellGroup.position.set(0, 2.35, 1.05);
  scene.add(shellGroup);

  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x818cf8,
    emissive: 0x4f46e5,
    emissiveIntensity: 0.5,
    roughness: 0.22,
    metalness: 0.5
  });
  const coreMesh = new THREE.Mesh(new THREE.SphereGeometry(0.48, 16, 12), coreMat);
  shellGroup.add(coreMesh);

  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.45,
    roughness: 0.2,
    metalness: 0.55
  });
  const valenceRing = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.045, 10, 40), ringMat);
  shellGroup.add(valenceRing);

  const electronGeo = new THREE.SphereGeometry(0.16, 12, 10);
  const electronMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.85,
    roughness: 0.15
  });
  const electronMeshes = [];
  for (let i = 0; i < 8; i++) {
    const m = new THREE.Mesh(electronGeo, electronMat);
    shellGroup.add(m);
    electronMeshes.push(m);
  }

  // State
  let valence = 4;
  let visitedAlkali = false;
  let visitedHalogen = false;
  let visitedNoble = false;
  let missionDone = false;

  // HUD
  hudEl.innerHTML = `
    <span data-hud="family" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">Carbon Group (Si)</span>
    <span data-hud="val" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-slate-200">Valence: 4e⁻</span>
    <span data-hud="checks" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar">Test: 1, 7, 8</span>
  `;
  const hudFamily = hudEl.querySelector('[data-hud="family"]');
  const hudVal = hudEl.querySelector('[data-hud="val"]');
  const hudChecks = hudEl.querySelector('[data-hud="checks"]');

  // Controls
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="flex items-center gap-3">
        <span class="text-xs font-bold text-slate-300 shrink-0">Valence e⁻</span>
        <input data-ctrl="slider" type="range" min="1" max="8" step="1" value="4" class="flex-1 accent-violet-400" />
        <span data-ctrl="num" class="w-6 text-center font-mono text-sm font-bold text-violet-300">4</span>
      </div>
      <div class="grid grid-cols-3 gap-2 text-[11px] font-mono text-center">
        <div data-pill="alkali" class="py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400">Alkali (1)</div>
        <div data-pill="halogen" class="py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400">Halogen (7)</div>
        <div data-pill="noble" class="py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400">Noble (8)</div>
      </div>
      <div class="flex items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Slide across groups 1 → 7 → 8 to compare reactivity vs. full octet stability.</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const slider = controlsEl.querySelector('[data-ctrl="slider"]');
  const numEl = controlsEl.querySelector('[data-ctrl="num"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const pillAlkali = controlsEl.querySelector('[data-pill="alkali"]');
  const pillHalogen = controlsEl.querySelector('[data-pill="halogen"]');
  const pillNoble = controlsEl.querySelector('[data-pill="noble"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const d = GROUP_DATA[valence - 1];
    onLiveStateChange(
      `Chemistry Level 2 (Periodic Patterns): valence=${valence}, family=${d.name} (${d.ex}), reactivity=${Math.round(d.react * 100)}%.`
    );
  }

  function updateUI() {
    const d = GROUP_DATA[valence - 1];
    numEl.textContent = String(valence);
    slider.value = String(valence);
    hudFamily.textContent = `${d.name} (${d.ex})`;
    hudVal.textContent = `Valence: ${valence}e⁻ | React: ${Math.round(d.react * 100)}%`;

    if (valence === 1) visitedAlkali = true;
    if (valence === 7) visitedHalogen = true;
    if (valence === 8) visitedNoble = true;

    const doneCount = (visitedAlkali ? 1 : 0) + (visitedHalogen ? 1 : 0) + (visitedNoble ? 1 : 0);
    pillAlkali.className = visitedAlkali
      ? 'py-1 rounded-lg bg-rose-500/20 border border-rose-400/60 text-rose-300 font-bold'
      : 'py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400';
    pillHalogen.className = visitedHalogen
      ? 'py-1 rounded-lg bg-indigo-500/20 border border-indigo-400/60 text-indigo-300 font-bold'
      : 'py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400';
    pillNoble.className = visitedNoble
      ? 'py-1 rounded-lg bg-mintPop/20 border border-mintPop/60 text-mintPop font-bold'
      : 'py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400';

    if (doneCount === 3) {
      hudChecks.textContent = 'Octet Pattern Unlocked!';
      hudChecks.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = 'Alkali (1) & Halogen (7) peak in reactivity; Noble Gas (8) is inert!';
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Element Navigator');
        }
      }
    } else {
      hudChecks.textContent = `Visited: ${doneCount}/3`;
      hudChecks.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar';
      hintEl.textContent = valence === 1
        ? 'Alkali (1e⁻): eager to lose 1 electron — highly reactive!'
        : valence === 7
          ? 'Halogen (7e⁻): hungry to gain 1 electron — highly reactive!'
          : valence === 8
            ? 'Noble Gas (8e⁻): full stable octet — virtually unreactive!'
            : 'Visit Alkali (1), Halogen (7), and Noble Gas (8) to complete the scan.';
    }

    for (let i = 0; i < 8; i++) {
      electronMeshes[i].visible = i < valence;
    }
    reportLiveState();
  }

  function onSlider() {
    valence = Number(slider.value);
    SFX.tap();
    updateUI();
  }

  function onReset() {
    SFX.tap();
    valence = 4;
    visitedAlkali = false;
    visitedHalogen = false;
    visitedNoble = false;
    updateUI();
  }

  slider.addEventListener('input', onSlider);
  rstBtn.addEventListener('click', onReset);

  updateUI();

  const tempColor = new THREE.Color();

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);
    const activeIdx = valence - 1;
    const activeInfo = GROUP_DATA[activeIdx];

    for (let i = 0; i < 8; i++) {
      const isActive = i === activeIdx;
      const targetScaleY = isActive ? 1.18 + Math.sin(elapsed * 4) * 0.04 : 0.92;
      pillars[i].scale.y += (targetScaleY - pillars[i].scale.y) * smooth;
      const targetEm = isActive ? 0.68 : 0.12;
      pillarMats[i].emissiveIntensity += (targetEm - pillarMats[i].emissiveIntensity) * smooth;
    }

    tempColor.setHex(activeInfo.color);
    coreMat.color.lerp(tempColor, smooth);
    coreMat.emissive.lerp(tempColor, smooth);
    ringMat.color.lerp(tempColor, smooth);
    ringMat.emissive.lerp(tempColor, smooth);

    const spinSpeed = 0.5 + activeInfo.react * 2.2;
    shellGroup.position.y = 2.35 + Math.sin(elapsed * 1.8) * 0.08;
    for (let i = 0; i < 8; i++) {
      if (!electronMeshes[i].visible) continue;
      const ang = elapsed * spinSpeed + (i / valence) * Math.PI * 2;
      electronMeshes[i].position.set(Math.cos(ang) * 1.42, Math.sin(ang) * 1.42, 0);
    }
  });

  function dispose() {
    slider.removeEventListener('input', onSlider);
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
