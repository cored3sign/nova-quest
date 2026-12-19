import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

// Level 10: Organic Chains & Materials — Carbon Allotrope Forge (Polymer, Graphite, Diamond)
export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 10.2,
    theta: 0.45,
    phi: 1.08,
    target: new THREE.Vector3(0, 1.65, 0),
    minRadius: 5.5,
    maxRadius: 19
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x2dd4bf, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  const stage = new THREE.Mesh(
    new THREE.CylinderGeometry(2.7, 3.0, 0.24, 24),
    new THREE.MeshStandardMaterial({ color: 0x0f2537, roughness: 0.42, metalness: 0.55 })
  );
  stage.position.y = 0.12;
  scene.add(stage);

  const cMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    emissive: 0x0f766e,
    emissiveIntensity: 0.35,
    roughness: 0.22,
    metalness: 0.72
  });
  const diamondAtomMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    roughness: 0.12,
    metalness: 0.55
  });
  const bondMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.5
  });

  const upVec = new THREE.Vector3(0, 1, 0);
  function addBond(parent, p1, p2, mat) {
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, len, 8), mat || bondMat);
    mesh.position.copy(mid);
    mesh.quaternion.setFromUnitVectors(upVec, dir.clone().normalize());
    parent.add(mesh);
    return mesh;
  }

  // 1) Polymer Zig-Zag Chain
  const polymerGroup = new THREE.Group();
  polymerGroup.position.set(0, 1.7, 0);
  scene.add(polymerGroup);
  const polyPts = [];
  for (let i = 0; i < 6; i++) {
    const p = new THREE.Vector3(-2.25 + i * 0.9, (i % 2 === 0 ? -0.35 : 0.35), 0);
    polyPts.push(p);
    const atom = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), cMat);
    atom.position.copy(p);
    polymerGroup.add(atom);
    if (i > 0) addBond(polymerGroup, polyPts[i - 1], p);
  }

  // 2) Graphite Layered Sheets
  const graphiteGroup = new THREE.Group();
  graphiteGroup.position.set(0, 1.7, 0);
  graphiteGroup.visible = false;
  scene.add(graphiteGroup);
  const sheetY = [-0.65, 0.65];
  for (let s = 0; s < 2; s++) {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const p = new THREE.Vector3(Math.cos(ang) * 1.15, sheetY[s], Math.sin(ang) * 1.15);
      pts.push(p);
      const atom = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), cMat);
      atom.position.copy(p);
      graphiteGroup.add(atom);
    }
    for (let i = 0; i < 6; i++) {
      addBond(graphiteGroup, pts[i], pts[(i + 1) % 6]);
    }
  }

  // 3) Diamond 4-Carbon Tetrahedral Lattice
  const diamondGroup = new THREE.Group();
  diamondGroup.position.set(0, 1.85, 0);
  diamondGroup.visible = false;
  scene.add(diamondGroup);

  const dCenter = new THREE.Vector3(0, 0, 0);
  const centerNode = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 14), diamondAtomMat);
  diamondGroup.add(centerNode);

  const s = 1.05;
  const tetCorners = [
    new THREE.Vector3(s, s, s),
    new THREE.Vector3(s, -s, -s),
    new THREE.Vector3(-s, s, -s),
    new THREE.Vector3(-s, -s, s)
  ];
  const tetAtoms = [];
  const tetBonds = [];
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), diamondAtomMat);
    m.position.copy(tetCorners[i]);
    m.visible = false;
    diamondGroup.add(m);
    tetAtoms.push(m);

    const b = addBond(diamondGroup, dCenter, tetCorners[i], bondMat);
    b.visible = false;
    tetBonds.push(b);
  }

  let mode = 'polymer'; // 'polymer' | 'graphite' | 'diamond'
  let tetCount = 1;
  let seenPolymer = true;
  let seenGraphite = false;
  let seenDiamond = false;
  let missionDone = false;

  // HUD
  hudEl.innerHTML = `
    <span data-hud="mode" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">Polymer Chain</span>
    <span data-hud="strength" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-slate-200">Strength: Flexible</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar">Build 4-C Diamond</span>
  `;
  const hudMode = hudEl.querySelector('[data-hud="mode"]');
  const hudStrength = hudEl.querySelector('[data-hud="strength"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // Controls
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-3 gap-2">
        <button type="button" data-mode="polymer" class="btn-game btn-cyan py-2 px-2 rounded-xl text-xs font-display font-bold border border-skyPop/60">Polymer</button>
        <button type="button" data-mode="graphite" class="btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10">Graphite</button>
        <button type="button" data-mode="diamond" class="btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10">Diamond</button>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" data-ctrl="addC" class="btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold border border-skyPop/50">Add Tetrahedral Carbon (<span data-val="tc">1</span>/4)</button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div data-ctrl="hint" class="text-[11px] text-slate-400">Inspect Polymer, Graphite, and Diamond — then assemble all 4 tetrahedral carbons!</div>
    </div>
  `;
  refreshIcons(controlsEl);

  const btnPoly = controlsEl.querySelector('[data-mode="polymer"]');
  const btnGraph = controlsEl.querySelector('[data-mode="graphite"]');
  const btnDiam = controlsEl.querySelector('[data-mode="diamond"]');
  const addCBtn = controlsEl.querySelector('[data-ctrl="addC"]');
  const valTc = controlsEl.querySelector('[data-val="tc"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Chemistry Level 10 (Organic Chains & Materials): mode=${mode}, tetrahedralCarbons=${tetCount}/4.`
    );
  }

  function updateUI() {
    polymerGroup.visible = mode === 'polymer';
    graphiteGroup.visible = mode === 'graphite';
    diamondGroup.visible = mode === 'diamond';

    if (mode === 'polymer') seenPolymer = true;
    if (mode === 'graphite') seenGraphite = true;
    if (mode === 'diamond') seenDiamond = true;

    btnPoly.className = mode === 'polymer'
      ? 'btn-game btn-cyan py-2 px-2 rounded-xl text-xs font-display font-bold border border-skyPop/60'
      : 'btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10';
    btnGraph.className = mode === 'graphite'
      ? 'btn-game btn-cyan py-2 px-2 rounded-xl text-xs font-display font-bold border border-skyPop/60'
      : 'btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10';
    btnDiam.className = mode === 'diamond'
      ? 'btn-game btn-cyan py-2 px-2 rounded-xl text-xs font-display font-bold border border-skyPop/60'
      : 'btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10';

    for (let i = 0; i < 4; i++) {
      tetAtoms[i].visible = i < tetCount;
      tetBonds[i].visible = i < tetCount;
    }
    valTc.textContent = String(tetCount);

    if (mode === 'polymer') {
      hudMode.textContent = 'Polymer Chain';
      hudStrength.textContent = 'Strength: Flexible';
    } else if (mode === 'graphite') {
      hudMode.textContent = 'Graphite Sheets';
      hudStrength.textContent = 'Strength: Slippery Layers';
    } else {
      hudMode.textContent = 'Diamond Lattice';
      hudStrength.textContent = tetCount === 4 ? 'Strength: Peak 10/10' : `Strength: ${tetCount * 2.5}/10`;
    }

    if (mode === 'diamond' && tetCount === 4) {
      hudGoal.textContent = 'Lattice Complete!';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = '4-carbon tetrahedral sp³ network locked for extreme diamond hardness!';
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Molecular Designer');
        }
      }
    } else {
      const seen = (seenPolymer ? 1 : 0) + (seenGraphite ? 1 : 0) + (seenDiamond ? 1 : 0);
      hudGoal.textContent = `Seen: ${seen}/3 • 4-C`;
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar';
      hintEl.textContent = 'Switch to Diamond and add all 4 tetrahedral carbons for peak strength.';
    }
    reportLiveState();
  }

  function onPoly() { SFX.tap(); mode = 'polymer'; updateUI(); }
  function onGraph() { SFX.tap(); mode = 'graphite'; updateUI(); }
  function onDiam() { SFX.tap(); mode = 'diamond'; updateUI(); }
  function onAddC() {
    SFX.tap();
    mode = 'diamond';
    if (tetCount < 4) tetCount++;
    updateUI();
  }
  function onReset() {
    SFX.tap();
    mode = 'polymer';
    tetCount = 1;
    updateUI();
  }

  btnPoly.addEventListener('click', onPoly);
  btnGraph.addEventListener('click', onGraph);
  btnDiam.addEventListener('click', onDiam);
  addCBtn.addEventListener('click', onAddC);
  rstBtn.addEventListener('click', onReset);

  updateUI();

  lab.startLoop((dt, elapsed) => {
    polymerGroup.rotation.y = Math.sin(elapsed * 0.5) * 0.35;
    graphiteGroup.rotation.y = elapsed * 0.35;
    diamondGroup.rotation.y = elapsed * 0.45;
    diamondGroup.rotation.x = Math.sin(elapsed * 0.5) * 0.16;
  });

  function dispose() {
    btnPoly.removeEventListener('click', onPoly);
    btnGraph.removeEventListener('click', onGraph);
    btnDiam.removeEventListener('click', onDiam);
    addCBtn.removeEventListener('click', onAddC);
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
