import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

// Level 1: Inside the Atom — 3D Bohr/Orbital Atom Builder (Carbon-12: 6p / 6n / 6e)
export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 10.2,
    theta: 0.4,
    phi: 1.12,
    target: new THREE.Vector3(0, 1.35, 0),
    minRadius: 5.5,
    maxRadius: 19
  });

  // Floor & Lab Pedestal
  const floorGrid = new THREE.GridHelper(12, 12, 0x2dd4bf, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x0f2537,
    emissive: 0x082f49,
    emissiveIntensity: 0.25,
    roughness: 0.4,
    metalness: 0.55
  });
  const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.0, 0.26, 24), baseMat);
  basePlate.position.y = 0.13;
  scene.add(basePlate);

  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x0d9488,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.65
  });
  const baseRim = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.06, 10, 32), rimMat);
  baseRim.rotation.x = Math.PI * 0.5;
  baseRim.position.y = 0.27;
  scene.add(baseRim);

  // Atom Center Group
  const atomGroup = new THREE.Group();
  atomGroup.position.set(0, 2.25, 0);
  scene.add(atomGroup);

  const nucleusGroup = new THREE.Group();
  atomGroup.add(nucleusGroup);

  const coreGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    transparent: true,
    opacity: 0.22,
    roughness: 0.15
  });
  const coreGlow = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 12), coreGlowMat);
  atomGroup.add(coreGlow);

  // Materials for particles
  const protonMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0x9f1239,
    emissiveIntensity: 0.55,
    roughness: 0.28,
    metalness: 0.35
  });
  const neutronMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    emissive: 0x334155,
    emissiveIntensity: 0.25,
    roughness: 0.38,
    metalness: 0.5
  });
  const electronMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.9,
    roughness: 0.15,
    metalness: 0.2
  });
  const ringMatInner = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.5,
    transparent: true,
    opacity: 0.72
  });
  const ringMatOuter = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x0d9488,
    emissiveIntensity: 0.4,
    roughness: 0.25,
    metalness: 0.5,
    transparent: true,
    opacity: 0.65
  });

  // Electron orbital shells (tilted gyroscopically)
  const shell1Group = new THREE.Group();
  shell1Group.rotation.set(0.32, 0.1, 0.18);
  atomGroup.add(shell1Group);
  const shell1Ring = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.032, 8, 40), ringMatInner);
  shell1Group.add(shell1Ring);

  const shell2Group = new THREE.Group();
  shell2Group.rotation.set(-0.55, 0.35, -0.4);
  atomGroup.add(shell2Group);
  const shell2Ring = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.032, 8, 48), ringMatOuter);
  shell2Group.add(shell2Ring);

  const nucleonGeo = new THREE.SphereGeometry(0.28, 12, 10);
  const electronGeo = new THREE.SphereGeometry(0.16, 12, 10);

  // Precomputed Fibonacci-like packed positions for up to 16 nucleons
  const nucleonOffsets = [];
  for (let i = 0; i < 16; i++) {
    const t = (i + 0.5) / 16;
    const phi = Math.acos(1 - 2 * t);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = i < 4 ? 0.24 : 0.48 + (i % 2) * 0.08;
    nucleonOffsets.push(
      new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * r,
        Math.cos(phi) * r,
        Math.sin(phi) * Math.sin(theta) * r
      )
    );
  }

  // Pools
  const MAX_P = 8;
  const MAX_N = 8;
  const MAX_E = 8;

  const protonMeshes = [];
  const neutronMeshes = [];
  const electronNodes = [];

  for (let i = 0; i < MAX_P; i++) {
    const m = new THREE.Mesh(nucleonGeo, protonMat);
    m.visible = false;
    nucleusGroup.add(m);
    protonMeshes.push(m);
  }
  for (let i = 0; i < MAX_N; i++) {
    const m = new THREE.Mesh(nucleonGeo, neutronMat);
    m.visible = false;
    nucleusGroup.add(m);
    neutronMeshes.push(m);
  }
  for (let i = 0; i < MAX_E; i++) {
    const m = new THREE.Mesh(electronGeo, electronMat);
    m.visible = false;
    if (i < 2) {
      shell1Group.add(m);
    } else {
      shell2Group.add(m);
    }
    electronNodes.push({
      mesh: m,
      shell: i < 2 ? 1 : 2,
      radius: i < 2 ? 1.75 : 2.75,
      indexInShell: i < 2 ? i : i - 2
    });
  }

  const ELEMENTS = ['—', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O'];
  let protons = 1;
  let neutrons = 0;
  let electrons = 1;
  let missionDone = false;

  const colMint = new THREE.Color(0x34d399);
  const colTeal = new THREE.Color(0x2dd4bf);
  const colSky = new THREE.Color(0x38bdf8);
  const colRose = new THREE.Color(0xf43f5e);
  const colMintEm = new THREE.Color(0x059669);
  const colTealEm = new THREE.Color(0x0d9488);
  const colSkyEm = new THREE.Color(0x0284c7);
  const colRoseEm = new THREE.Color(0x9f1239);

  function syncParticles() {
    let offsetIdx = 0;
    for (let i = 0; i < MAX_P; i++) {
      const show = i < protons;
      protonMeshes[i].visible = show;
      if (show) {
        const off = nucleonOffsets[offsetIdx % nucleonOffsets.length];
        protonMeshes[i].position.copy(off);
        offsetIdx++;
      }
    }
    for (let i = 0; i < MAX_N; i++) {
      const show = i < neutrons;
      neutronMeshes[i].visible = show;
      if (show) {
        const off = nucleonOffsets[offsetIdx % nucleonOffsets.length];
        neutronMeshes[i].position.copy(off);
        offsetIdx++;
      }
    }
    for (let i = 0; i < MAX_E; i++) {
      electronNodes[i].mesh.visible = i < electrons;
    }
    shell2Ring.visible = electrons > 2;
  }

  function isCarbon12() {
    return protons === 6 && neutrons === 6 && electrons === 6;
  }

  function getChargeText() {
    const ch = protons - electrons;
    if (ch === 0) return '0 (Neutral)';
    return ch > 0 ? `+${ch} Ion` : `${ch} Ion`;
  }

  // HUD
  hudEl.innerHTML = `
    <span data-hud="el" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">H-1</span>
    <span data-hud="counts" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-slate-200">1p / 0n / 1e</span>
    <span data-hud="status" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar">Goal: Carbon-12 (6/6/6)</span>
  `;
  const hudElBadge = hudEl.querySelector('[data-hud="el"]');
  const hudCounts = hudEl.querySelector('[data-hud="counts"]');
  const hudStatus = hudEl.querySelector('[data-hud="status"]');

  // Controls
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-3 gap-2">
        <div class="p-2 rounded-xl bg-night/70 border border-rose-500/30 flex flex-col items-center gap-1">
          <div class="text-[10px] font-bold text-rose-400">PROTONS (+)</div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-act="p-" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">-</button>
            <span data-val="p" class="w-5 text-center font-mono text-sm font-bold text-white">1</span>
            <button type="button" data-act="p+" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">+</button>
          </div>
        </div>
        <div class="p-2 rounded-xl bg-night/70 border border-slate-500/30 flex flex-col items-center gap-1">
          <div class="text-[10px] font-bold text-slate-300">NEUTRONS (0)</div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-act="n-" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">-</button>
            <span data-val="n" class="w-5 text-center font-mono text-sm font-bold text-white">0</span>
            <button type="button" data-act="n+" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">+</button>
          </div>
        </div>
        <div class="p-2 rounded-xl bg-night/70 border border-skyPop/30 flex flex-col items-center gap-1">
          <div class="text-[10px] font-bold text-skyPop">ELECTRONS (-)</div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-act="e-" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">-</button>
            <span data-val="e" class="w-5 text-center font-mono text-sm font-bold text-white">1</span>
            <button type="button" data-act="e+" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">+</button>
          </div>
        </div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Add 6 protons, 6 neutrons, and 6 electrons for stable neutral Carbon-12.</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const valP = controlsEl.querySelector('[data-val="p"]');
  const valN = controlsEl.querySelector('[data-val="n"]');
  const valE = controlsEl.querySelector('[data-val="e"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  const actBtns = ['p-', 'p+', 'n-', 'n+', 'e-', 'e+'].map((k) => controlsEl.querySelector(`[data-act="${k}"]`));

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const sym = ELEMENTS[protons] || 'X';
    onLiveStateChange(
      `Chemistry Level 1 (Inside the Atom): ${sym}-${protons + neutrons}, protons=${protons}, neutrons=${neutrons}, electrons=${electrons}, charge=${getChargeText()}.`
    );
  }

  function updateUI() {
    syncParticles();
    const mass = protons + neutrons;
    const sym = ELEMENTS[protons] || 'X';
    valP.textContent = String(protons);
    valN.textContent = String(neutrons);
    valE.textContent = String(electrons);

    hudElBadge.textContent = `${sym}-${mass}`;
    hudCounts.textContent = `${protons}p / ${neutrons}n / ${electrons}e`;

    const solved = isCarbon12();
    if (solved) {
      hudStatus.textContent = 'Carbon-12 Stable!';
      hudStatus.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = 'Neutral Carbon-12 (6p/6n/6e) assembled with 2 inner + 4 valence electrons!';
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Atomic Architect');
        }
      }
    } else {
      hudStatus.textContent = `Charge: ${getChargeText()}`;
      hudStatus.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar';
      hintEl.textContent = `Target: 6p / 6n / 6e (Carbon-12). Currently ${sym}-${mass}.`;
    }
    reportLiveState();
  }

  function changeCount(kind, delta) {
    SFX.tap();
    if (kind === 'p') protons = Math.max(1, Math.min(MAX_P, protons + delta));
    if (kind === 'n') neutrons = Math.max(0, Math.min(MAX_N, neutrons + delta));
    if (kind === 'e') electrons = Math.max(0, Math.min(MAX_E, electrons + delta));
    updateUI();
  }

  const handlers = [
    () => changeCount('p', -1),
    () => changeCount('p', 1),
    () => changeCount('n', -1),
    () => changeCount('n', 1),
    () => changeCount('e', -1),
    () => changeCount('e', 1)
  ];
  for (let i = 0; i < actBtns.length; i++) {
    actBtns[i].addEventListener('click', handlers[i]);
  }

  function onReset() {
    SFX.tap();
    protons = 1;
    neutrons = 0;
    electrons = 1;
    updateUI();
  }
  rstBtn.addEventListener('click', onReset);

  updateUI();

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);
    const solved = isCarbon12();
    const balanced = protons === electrons;

    nucleusGroup.rotation.y = elapsed * 0.45;
    nucleusGroup.rotation.x = Math.sin(elapsed * 0.6) * 0.2;
    atomGroup.position.y = 2.25 + Math.sin(elapsed * 1.4) * 0.08;

    shell1Group.rotation.z += dt * 0.35;
    shell2Group.rotation.z -= dt * 0.24;

    const innerCount = Math.min(2, electrons);
    const outerCount = Math.max(0, electrons - 2);

    for (let i = 0; i < MAX_E; i++) {
      const node = electronNodes[i];
      if (!node.mesh.visible) continue;
      if (node.shell === 1) {
        const ang = elapsed * 2.1 + (node.indexInShell / Math.max(1, innerCount)) * Math.PI * 2;
        node.mesh.position.set(Math.cos(ang) * node.radius, Math.sin(ang) * node.radius, 0);
      } else {
        const ang = -elapsed * 1.35 + (node.indexInShell / Math.max(1, outerCount)) * Math.PI * 2;
        node.mesh.position.set(Math.cos(ang) * node.radius, Math.sin(ang) * node.radius, 0);
      }
    }

    const targetCol = solved ? colMint : balanced ? colTeal : colRose;
    const targetEm = solved ? colMintEm : balanced ? colTealEm : colRoseEm;
    rimMat.color.lerp(targetCol, smooth);
    rimMat.emissive.lerp(targetEm, smooth);
    coreGlowMat.color.lerp(solved ? colMint : colSky, smooth);
    coreGlowMat.emissive.lerp(solved ? colMintEm : colSkyEm, smooth);
    coreGlow.scale.setScalar(1 + Math.sin(elapsed * (solved ? 4.2 : 2.2)) * 0.08);
  });

  function dispose() {
    for (let i = 0; i < actBtns.length; i++) {
      actBtns[i].removeEventListener('click', handlers[i]);
    }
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
