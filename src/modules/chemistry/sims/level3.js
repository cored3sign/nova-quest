import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

// Level 3: Ionic & Covalent Bonding — Molecular Bond Dock (Na+Cl- & H2O)
export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 10.2,
    theta: 0.25,
    phi: 1.12,
    target: new THREE.Vector3(0, 1.35, 0),
    minRadius: 5.8,
    maxRadius: 19
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  const dockMat = new THREE.MeshStandardMaterial({
    color: 0x0f2537,
    roughness: 0.42,
    metalness: 0.55
  });
  const dock = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.7, 0.26, 28), dockMat);
  dock.position.y = 0.13;
  scene.add(dock);

  // Ionic Group: Na + Cl
  const ionicGroup = new THREE.Group();
  ionicGroup.position.set(0, 1.9, 0);
  scene.add(ionicGroup);

  const naMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xb45309,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.65
  });
  const clMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x047857,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.4
  });

  const naAtom = new THREE.Mesh(new THREE.SphereGeometry(0.82, 18, 14), naMat);
  const clAtom = new THREE.Mesh(new THREE.SphereGeometry(0.95, 18, 14), clMat);
  naAtom.position.set(-2.1, 0, 0);
  clAtom.position.set(2.1, 0, 0);
  ionicGroup.add(naAtom);
  ionicGroup.add(clAtom);

  const ionArcMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.75,
    roughness: 0.2,
    transparent: true,
    opacity: 0.85
  });
  const transferElectron = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), ionArcMat);
  ionicGroup.add(transferElectron);

  const ionicRingNa = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.032, 8, 32),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.4, roughness: 0.25 })
  );
  ionicRingNa.rotation.x = Math.PI * 0.42;
  naAtom.add(ionicRingNa);

  const ionicRingCl = new THREE.Mesh(
    new THREE.TorusGeometry(1.3, 0.032, 8, 32),
    new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.4, roughness: 0.25 })
  );
  ionicRingCl.rotation.x = Math.PI * 0.42;
  clAtom.add(ionicRingCl);

  // Covalent Group: H2O (Oxygen center + 2 Hydrogens + 2 shared electron pairs)
  const covalentGroup = new THREE.Group();
  covalentGroup.position.set(0, 1.9, 0);
  covalentGroup.visible = false;
  scene.add(covalentGroup);

  const oMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0x9f1239,
    emissiveIntensity: 0.35,
    roughness: 0.26,
    metalness: 0.35
  });
  const hMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0x475569,
    emissiveIntensity: 0.25,
    roughness: 0.3,
    metalness: 0.25
  });
  const bondCylMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.65,
    roughness: 0.2,
    metalness: 0.4,
    transparent: true,
    opacity: 0.85
  });

  const oAtom = new THREE.Mesh(new THREE.SphereGeometry(0.82, 18, 14), oMat);
  const hLeft = new THREE.Mesh(new THREE.SphereGeometry(0.52, 16, 12), hMat);
  const hRight = new THREE.Mesh(new THREE.SphereGeometry(0.52, 16, 12), hMat);
  covalentGroup.add(oAtom);
  covalentGroup.add(hLeft);
  covalentGroup.add(hRight);

  const bondLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.5, 10), bondCylMat);
  const bondRight = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.5, 10), bondCylMat);
  covalentGroup.add(bondLeft);
  covalentGroup.add(bondRight);

  const sharedPairs = [];
  for (let i = 0; i < 4; i++) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), ionArcMat);
    covalentGroup.add(e);
    sharedPairs.push(e);
  }

  // State
  let mode = 'ionic'; // 'ionic' | 'covalent'
  let ionicBonded = false;
  let covalentBonded = false;
  let transferProg = 0;
  let shareProg = 0;
  let missionDone = false;

  // HUD
  hudEl.innerHTML = `
    <span data-hud="mode" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">Ionic: Na + Cl</span>
    <span data-hud="ionic" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-slate-300">NaCl: Open</span>
    <span data-hud="cov" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-slate-300">H₂O: Open</span>
  `;
  const hudMode = hudEl.querySelector('[data-hud="mode"]');
  const hudIonic = hudEl.querySelector('[data-hud="ionic"]');
  const hudCov = hudEl.querySelector('[data-hud="cov"]');

  // Controls
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-2">
        <button type="button" data-mode="ionic" class="btn-game btn-cyan py-2 px-3 rounded-xl text-xs font-display font-bold border border-skyPop/60">Ionic (Na⁺Cl⁻)</button>
        <button type="button" data-mode="covalent" class="btn-game btn-slate py-2 px-3 rounded-xl text-xs font-display font-bold border border-white/10">Covalent (H₂O)</button>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" data-ctrl="bondBtn" class="btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold border border-skyPop/60">Transfer Electron (Na → Cl)</button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div data-ctrl="hint" class="text-[11px] text-slate-400">Complete both the Na⁺Cl⁻ electron transfer and the H₂O shared-pair bond!</div>
    </div>
  `;
  refreshIcons(controlsEl);

  const btnIonic = controlsEl.querySelector('[data-mode="ionic"]');
  const btnCov = controlsEl.querySelector('[data-mode="covalent"]');
  const bondBtn = controlsEl.querySelector('[data-ctrl="bondBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Chemistry Level 3 (Bonding): mode=${mode}, ionicBonded=${ionicBonded}, covalentBonded=${covalentBonded}.`
    );
  }

  function updateUI() {
    ionicGroup.visible = mode === 'ionic';
    covalentGroup.visible = mode === 'covalent';

    btnIonic.className = mode === 'ionic'
      ? 'btn-game btn-cyan py-2 px-3 rounded-xl text-xs font-display font-bold border border-skyPop/60'
      : 'btn-game btn-slate py-2 px-3 rounded-xl text-xs font-display font-bold border border-white/10';
    btnCov.className = mode === 'covalent'
      ? 'btn-game btn-cyan py-2 px-3 rounded-xl text-xs font-display font-bold border border-skyPop/60'
      : 'btn-game btn-slate py-2 px-3 rounded-xl text-xs font-display font-bold border border-white/10';

    hudMode.textContent = mode === 'ionic'
      ? (ionicBonded ? 'Ionic: Na⁺Cl⁻ Bonded' : 'Ionic: Na + Cl')
      : (covalentBonded ? 'Covalent: H₂O Bonded' : 'Covalent: 2H + O');

    hudIonic.textContent = ionicBonded ? 'NaCl: Done' : 'NaCl: Open';
    hudIonic.className = ionicBonded
      ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
      : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-slate-300';

    hudCov.textContent = covalentBonded ? 'H₂O: Done' : 'H₂O: Open';
    hudCov.className = covalentBonded
      ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
      : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-slate-300';

    if (mode === 'ionic') {
      bondBtn.textContent = ionicBonded ? 'Na⁺Cl⁻ Bond Formed!' : 'Transfer Electron (Na → Cl)';
    } else {
      bondBtn.textContent = covalentBonded ? 'H₂O Shared Pairs Formed!' : 'Share Electron Pairs (H—O—H)';
    }

    if (ionicBonded && covalentBonded) {
      hintEl.textContent = 'Both Ionic (electron transfer) and Covalent (electron sharing) bonds mastered!';
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Bond Alchemist');
        }
      }
    } else if (ionicBonded) {
      hintEl.textContent = 'Na⁺Cl⁻ complete! Switch to Covalent (H₂O) to share electrons.';
    } else if (covalentBonded) {
      hintEl.textContent = 'H₂O complete! Switch to Ionic (Na⁺Cl⁻) to transfer an electron.';
    } else {
      hintEl.textContent = 'Trigger bonding in both Ionic and Covalent modes.';
    }
    reportLiveState();
  }

  function onModeIonic() {
    SFX.tap();
    mode = 'ionic';
    updateUI();
  }
  function onModeCov() {
    SFX.tap();
    mode = 'covalent';
    updateUI();
  }
  function onBond() {
    SFX.tap();
    if (mode === 'ionic') ionicBonded = true;
    else covalentBonded = true;
    updateUI();
  }
  function onReset() {
    SFX.tap();
    ionicBonded = false;
    covalentBonded = false;
    transferProg = 0;
    shareProg = 0;
    updateUI();
  }

  btnIonic.addEventListener('click', onModeIonic);
  btnCov.addEventListener('click', onModeCov);
  bondBtn.addEventListener('click', onBond);
  rstBtn.addEventListener('click', onReset);

  updateUI();

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-6 * dt);

    // Ionic animation
    transferProg += ((ionicBonded ? 1 : 0) - transferProg) * smooth;
    naAtom.position.x = -2.1 + transferProg * 1.1;
    clAtom.position.x = 2.1 - transferProg * 1.15;
    naAtom.scale.setScalar(1 - transferProg * 0.14);
    clAtom.scale.setScalar(1 + transferProg * 0.12);
    ionicRingNa.rotation.z = elapsed * 1.1;
    ionicRingCl.rotation.z = -elapsed * 0.9;

    if (transferProg < 0.95) {
      const x = THREE.MathUtils.lerp(-1.15, 1.05, transferProg);
      const y = Math.sin(transferProg * Math.PI) * 1.1 + Math.sin(elapsed * 3) * 0.06;
      transferElectron.position.set(x, y, 0.2);
    } else {
      const ang = elapsed * 2.4;
      transferElectron.position.set(clAtom.position.x + Math.cos(ang) * 1.3, Math.sin(ang) * 0.55, Math.sin(ang) * 1.3);
    }

    // Covalent animation
    shareProg += ((covalentBonded ? 1 : 0) - shareProg) * smooth;
    const dist = THREE.MathUtils.lerp(2.7, 1.55, shareProg);
    const halfAngle = 104.5 * 0.5 * (Math.PI / 180);
    const hx = Math.sin(halfAngle) * dist;
    const hy = -Math.cos(halfAngle) * dist;
    hLeft.position.set(-hx, hy, 0);
    hRight.position.set(hx, hy, 0);

    bondLeft.visible = shareProg > 0.2;
    bondRight.visible = shareProg > 0.2;
    bondLeft.position.set(-hx * 0.5, hy * 0.5, 0);
    bondLeft.rotation.z = -halfAngle;
    bondLeft.scale.y = Math.max(0.01, shareProg);
    bondRight.position.set(hx * 0.5, hy * 0.5, 0);
    bondRight.rotation.z = halfAngle;
    bondRight.scale.y = Math.max(0.01, shareProg);

    for (let i = 0; i < 4; i++) {
      const side = i < 2 ? -1 : 1;
      const pairIdx = i % 2;
      const ang = elapsed * 3.1 + pairIdx * Math.PI;
      const cx = side * hx * (0.45 + 0.1 * Math.cos(ang));
      const cy = hy * 0.45 + Math.sin(ang) * 0.16;
      sharedPairs[i].position.set(cx, cy, Math.cos(ang) * 0.16);
    }
    covalentGroup.rotation.y = Math.sin(elapsed * 0.55) * 0.35;
  });

  function dispose() {
    btnIonic.removeEventListener('click', onModeIonic);
    btnCov.removeEventListener('click', onModeCov);
    bondBtn.removeEventListener('click', onBond);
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
