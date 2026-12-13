import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

const OBSERVERS = [
  {
    id: 0,
    name: 'Observer A',
    colorHex: 0x38bdf8,
    angle: 0,
    sees: 'Sees a glowing Cylinder (Circle silhouette)'
  },
  {
    id: 1,
    name: 'Observer B',
    colorHex: 0xfbbf24,
    angle: (Math.PI * 2) / 3,
    sees: 'Sees a sharp Cube Face (Square silhouette)'
  },
  {
    id: 2,
    name: 'Observer C',
    colorHex: 0xa78bfa,
    angle: (Math.PI * 4) / 3,
    sees: 'Sees a pointed Prism (Triangle silhouette)'
  }
];

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.8,
    theta: 0.0,
    phi: 1.06,
    target: new THREE.Vector3(0, 1.3, 0),
    minRadius: 7,
    maxRadius: 23
  });

  // --- Circular Stage Floor ---
  const stageBase = new THREE.Mesh(
    new THREE.CylinderGeometry(5.2, 5.4, 0.22, 28),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8, metalness: 0.18 })
  );
  stageBase.position.y = -0.11;
  scene.add(stageBase);

  // --- Rotating Multi-Viewpoint Stage (rotates smoothly to face the selected observer) ---
  const stageGroup = new THREE.Group();
  scene.add(stageGroup);

  // Central Composite 3D "Truth Sculpture" (looks distinct from each of the 3 sides!)
  const sculptureGroup = new THREE.Group();
  sculptureGroup.position.set(0, 1.4, 0);
  stageGroup.add(sculptureGroup);

  const pedMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.3 });
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 0.4, 18), pedMat);
  pedestal.position.y = -1.2;
  sculptureGroup.add(pedestal);

  // Side A facet: Cyan Cylinder core facing +Z (angle 0)
  const facetAMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    roughness: 0.28
  });
  const facetA = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 1.55, 18), facetAMat);
  facetA.rotation.x = Math.PI / 2;
  facetA.position.set(0, 0, 0.35);
  sculptureGroup.add(facetA);

  // Side B facet: Gold Cube Wing facing angle 120 deg
  const facetBMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xb45309,
    emissiveIntensity: 0.35,
    roughness: 0.28
  });
  const facetB = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.35, 0.65), facetBMat);
  facetB.position.set(0.45, 0, -0.25);
  facetB.rotation.y = (Math.PI * 2) / 3;
  sculptureGroup.add(facetB);

  // Side C facet: Violet Pyramid Cone facing angle 240 deg
  const facetCMat = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0x6d28d9,
    emissiveIntensity: 0.35,
    roughness: 0.28
  });
  const facetC = new THREE.Mesh(new THREE.ConeGeometry(0.88, 1.65, 4), facetCMat);
  facetC.position.set(-0.45, 0.1, -0.25);
  sculptureGroup.add(facetC);

  // Synthesis Halo (glows emerald-gold when all 3 perspectives are synthesized)
  const synthRingMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.0
  });
  const synthRing = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.07, 10, 36), synthRingMat);
  synthRing.rotation.x = Math.PI / 2;
  sculptureGroup.add(synthRing);

  // --- 3 Observer Lighthouse Beacons + Sight-Cone Beams ---
  const beamMats = [];
  const beaconMats = [];
  const obsRadius = 4.15;

  for (let i = 0; i < OBSERVERS.length; i++) {
    const ob = OBSERVERS[i];
    const ox = Math.sin(ob.angle) * obsRadius;
    const oz = Math.cos(ob.angle) * obsRadius;

    const towerGrp = new THREE.Group();
    towerGrp.position.set(ox, 0, oz);
    towerGrp.lookAt(0, 0, 0);
    stageGroup.add(towerGrp);

    const bMat = new THREE.MeshStandardMaterial({
      color: ob.colorHex,
      emissive: ob.colorHex,
      emissiveIntensity: 0.35,
      roughness: 0.3
    });
    const baseCol = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 1.35, 12), bMat);
    baseCol.position.y = 0.675;
    towerGrp.add(baseCol);

    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), bMat);
    lamp.position.y = 1.5;
    towerGrp.add(lamp);
    beaconMats.push(bMat);

    // Translucent sight beam pointing inward toward the central sculpture
    const lMat = new THREE.MeshStandardMaterial({
      color: ob.colorHex,
      emissive: ob.colorHex,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide
    });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(1.1, 3.6, 16, 1, true), lMat);
    cone.rotation.x = -Math.PI / 2;
    cone.position.set(0, 1.45, 2.0);
    towerGrp.add(cone);
    beamMats.push(lMat);
  }

  // --- Simulation State ---
  let activeObserver = 0; // 0, 1, 2
  const visited = [true, false, false]; // Observer A visited initially
  let synthesized = false;
  let missionDone = false;

  function visitedCount() {
    return (visited[0] ? 1 : 0) + (visited[1] ? 1 : 0) + (visited[2] ? 1 : 0);
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="view" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">View: Observer A</span>
    <span data-hud="vis" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar">Perspectives: 1 / 3</span>
    <span data-hud="syn" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">Partial View</span>
  `;
  const hudView = hudEl.querySelector('[data-hud="view"]');
  const hudVis = hudEl.querySelector('[data-hud="vis"]');
  const hudSyn = hudEl.querySelector('[data-hud="syn"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="p-2 rounded-xl bg-night/80 border border-white/10 text-xs text-slate-200 flex items-center justify-between gap-2">
        <span data-ctrl="seesTxt">${OBSERVERS[0].sees}</span>
      </div>
      <div class="grid grid-cols-3 gap-2">
        <button type="button" data-ctrl="ob0" class="btn-game btn-cyan py-2 px-2 rounded-xl text-xs font-display font-bold">Observer A</button>
        <button type="button" data-ctrl="ob1" class="btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10">Observer B</button>
        <button type="button" data-ctrl="ob2" class="btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10">Observer C</button>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" data-ctrl="synBtn" class="btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
          <span data-ctrl="synLbl">Synthesize (Inspect All 3 First)</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>Reset
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const seesTxt = controlsEl.querySelector('[data-ctrl="seesTxt"]');
  const obBtns = [
    controlsEl.querySelector('[data-ctrl="ob0"]'),
    controlsEl.querySelector('[data-ctrl="ob1"]'),
    controlsEl.querySelector('[data-ctrl="ob2"]')
  ];
  const synBtn = controlsEl.querySelector('[data-ctrl="synBtn"]');
  const synLbl = controlsEl.querySelector('[data-ctrl="synLbl"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function syncUI() {
    for (let i = 0; i < 3; i++) {
      const check = visited[i] ? ' ✓' : '';
      obBtns[i].textContent = `${OBSERVERS[i].name}${check}`;
      obBtns[i].className =
        activeObserver === i && !synthesized
          ? 'btn-game btn-cyan py-2 px-2 rounded-xl text-xs font-display font-bold'
          : 'btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10';
    }

    if (synthesized) {
      seesTxt.textContent = 'Full 3D Truth: All 3 viewpoints were partial slices of one unified form!';
      synLbl.textContent = 'Perspectives Synthesized!';
      synBtn.className =
        'btn-game btn-mint flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5';
    } else if (visitedCount() >= 3) {
      seesTxt.textContent = OBSERVERS[activeObserver].sees;
      synLbl.textContent = 'Synthesize Perspective!';
      synBtn.className =
        'btn-game btn-mint flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5';
    } else {
      seesTxt.textContent = OBSERVERS[activeObserver].sees;
      synLbl.textContent = `Synthesize (${visitedCount()}/3 Inspected)`;
      synBtn.className =
        'btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10';
    }
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Psychology Lab 10 (Empathy & Social Perspective): Active=${OBSERVERS[activeObserver].name}, Inspected=${visitedCount()}/3, Synthesized=${synthesized ? 'YES' : 'NO'}.`
    );
  }

  function selectObserver(idx) {
    activeObserver = idx;
    visited[idx] = true;
    synthesized = false;
    SFX.tick();
    syncUI();
    reportLiveState();
  }

  function onOb0() { selectObserver(0); }
  function onOb1() { selectObserver(1); }
  function onOb2() { selectObserver(2); }

  function onSynthClick() {
    if (visitedCount() < 3) {
      SFX.locked();
      return;
    }
    synthesized = true;
    syncUI();
    if (!missionDone) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Perspective Synthesizer');
      }
    } else {
      SFX.tap();
    }
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    activeObserver = 0;
    visited[0] = true;
    visited[1] = false;
    visited[2] = false;
    synthesized = false;
    syncUI();
    reportLiveState();
  }

  obBtns[0].addEventListener('click', onOb0);
  obBtns[1].addEventListener('click', onOb1);
  obBtns[2].addEventListener('click', onOb2);
  synBtn.addEventListener('click', onSynthClick);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  let lastViewStr = '';
  let lastVisStr = '';
  let lastSynStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-5.5 * dt);

    // Rotate the stage so the active observer's line of sight faces the camera (+Z),
    // or slowly orbit continuously in Synthesized Full-Picture mode
    if (synthesized) {
      stageGroup.rotation.y += dt * 0.65;
    } else {
      const targetRotY = -OBSERVERS[activeObserver].angle;
      // Shortest angular interpolation
      let delta = targetRotY - stageGroup.rotation.y;
      while (delta > Math.PI) delta -= Math.PI * 2;
      while (delta < -Math.PI) delta += Math.PI * 2;
      stageGroup.rotation.y += delta * smooth;
    }

    // Highlight active observer's beam (or all 3 beams when synthesized)
    for (let i = 0; i < 3; i++) {
      const lit = synthesized || i === activeObserver;
      const targetOp = synthesized ? 0.34 : lit ? 0.28 : 0.06;
      beamMats[i].opacity += (targetOp - beamMats[i].opacity) * smooth;
      beaconMats[i].emissiveIntensity = lit ? 0.72 + Math.sin(elapsed * 4 + i) * 0.14 : 0.18;
    }

    // Synthesis emerald halo ring
    const targetRingOp = synthesized ? 0.85 : 0.0;
    synthRingMat.opacity += (targetRingOp - synthRingMat.opacity) * smooth;
    synthRing.rotation.z = elapsed * 1.4;
    sculptureGroup.position.y = 1.4 + Math.sin(elapsed * 2.2) * 0.08;

    // HUD updates
    const vStr = synthesized ? 'View: Unified 3D' : `View: ${OBSERVERS[activeObserver].name}`;
    if (vStr !== lastViewStr) {
      lastViewStr = vStr;
      hudView.textContent = vStr;
    }

    const pStr = `Perspectives: ${visitedCount()} / 3`;
    if (pStr !== lastVisStr) {
      lastVisStr = pStr;
      hudVis.textContent = pStr;
      hudVis.className =
        visitedCount() >= 3
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono tabular-nums text-mintPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar';
    }

    const sStr = synthesized ? 'Full Picture Unlocked!' : 'Partial View';
    if (sStr !== lastSynStr) {
      lastSynStr = sStr;
      hudSyn.textContent = sStr;
      hudSyn.className = synthesized
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';
    }
  });

  function dispose() {
    obBtns[0].removeEventListener('click', onOb0);
    obBtns[1].removeEventListener('click', onOb1);
    obBtns[2].removeEventListener('click', onOb2);
    synBtn.removeEventListener('click', onSynthClick);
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
