import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.6,
    theta: 0.28,
    phi: 1.12,
    target: new THREE.Vector3(0.3, 1.5, 0),
    minRadius: 6.5,
    maxRadius: 22
  });

  const floorGrid = new THREE.GridHelper(14, 14, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- Materials ---
  const housingMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.5 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.72 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.68 });
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.4, roughness: 0.3 });
  const cargoGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.55,
    roughness: 0.22
  });

  // Base Plate & Back Frame
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.28, 4.4), housingMat);
  basePlate.position.set(0, 0.14, 0);
  scene.add(basePlate);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(7.2, 4.2, 0.32), new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.75,
    metalness: 0.3
  }));
  backWall.position.set(-0.2, 2.24, -0.9);
  scene.add(backWall);

  // --- Dynamic Gear Builder ---
  function buildGearGroup(teeth, pitchRadius, thickness, mat, accentMat) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(pitchRadius, pitchRadius, thickness, Math.max(12, teeth)), mat);
    body.rotation.x = Math.PI * 0.5;
    g.add(body);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(pitchRadius * 0.72, 0.055, 8, 22), accentMat);
    rim.position.z = thickness * 0.5 + 0.02;
    g.add(rim);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(pitchRadius * 0.28, pitchRadius * 0.28, thickness + 0.24, 12), steelMat);
    hub.rotation.x = Math.PI * 0.5;
    g.add(hub);

    const toothH = 0.2;
    const toothW = Math.min(0.24, (2 * Math.PI * pitchRadius) / (teeth * 2.15));
    const toothGeom = new THREE.BoxGeometry(toothW, toothH, thickness * 0.92);
    for (let i = 0; i < teeth; i++) {
      const ang = (i / teeth) * Math.PI * 2;
      const t = new THREE.Mesh(toothGeom, mat);
      t.position.set(
        Math.cos(ang) * (pitchRadius + toothH * 0.42),
        Math.sin(ang) * (pitchRadius + toothH * 0.42),
        0
      );
      t.rotation.z = ang + Math.PI * 0.5;
      g.add(t);
    }
    return g;
  }

  let driverTeeth = 16;
  let drivenTeeth = 24;
  let driverMesh = null;
  let drivenMesh = null;

  const gearMountY = 2.45;
  const gearMountZ = -0.35;
  const moduleScale = 0.072; // radius per tooth

  function disposeGroupGeos(group) {
    const seen = new Set();
    group.traverse((obj) => {
      if (obj.geometry && !seen.has(obj.geometry)) {
        seen.add(obj.geometry);
        obj.geometry.dispose();
      }
    });
  }

  function rebuildGears() {
    if (driverMesh) {
      disposeGroupGeos(driverMesh);
      scene.remove(driverMesh);
    }
    if (drivenMesh) {
      disposeGroupGeos(drivenMesh);
      scene.remove(drivenMesh);
    }

    const r1 = driverTeeth * moduleScale * 0.5;
    const r2 = drivenTeeth * moduleScale * 0.5;
    const centerDist = r1 + r2 + 0.14;
    const x1 = -centerDist * 0.5 - 0.5;
    const x2 = x1 + centerDist;

    driverMesh = buildGearGroup(driverTeeth, r1, 0.34, cyanMat, steelMat);
    driverMesh.position.set(x1, gearMountY, gearMountZ);
    scene.add(driverMesh);

    drivenMesh = buildGearGroup(drivenTeeth, r2, 0.34, bronzeMat, steelMat);
    drivenMesh.position.set(x2, gearMountY, gearMountZ);
    scene.add(drivenMesh);

    winchDrum.position.set(x2, gearMountY, 0.45);
    cableLine.position.x = x2;
    cargoDrum.position.x = x2;
    targetRing.position.x = x2;
  }

  // Winch Drum & Hoisted Glowing Cargo
  const winchDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.9, 14), steelMat);
  winchDrum.rotation.x = Math.PI * 0.5;
  winchDrum.position.set(1.5, gearMountY, 0.45);
  scene.add(winchDrum);

  const cableLine = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 6), steelMat);
  cableLine.position.set(1.5, 1.6, 0.45);
  scene.add(cableLine);

  const cargoDrum = new THREE.Group();
  const drumCore = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.65, 16), cargoGlowMat);
  cargoDrum.add(drumCore);
  const drumCapT = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.09, 16), steelMat);
  drumCapT.position.y = 0.34;
  cargoDrum.add(drumCapT);
  const drumCapB = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.09, 16), steelMat);
  drumCapB.position.y = -0.34;
  cargoDrum.add(drumCapB);
  cargoDrum.position.set(1.5, 0.72, 0.45);
  scene.add(cargoDrum);

  const targetRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.05, 8, 22), new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.6
  }));
  targetRing.rotation.x = Math.PI * 0.5;
  targetRing.position.set(1.5, 1.68, 0.45);
  scene.add(targetRing);

  rebuildGears();

  // --- State ---
  let cargoY = 0.72;
  let missionDone = false;
  const colMint = new THREE.Color(0x34d399);
  const colMintEm = new THREE.Color(0x059669);
  const colSky = new THREE.Color(0x38bdf8);
  const colSkyEm = new THREE.Color(0x0284c7);

  function getRatio() {
    return drivenTeeth / Math.max(1, driverTeeth);
  }
  function isOptimalRatio() {
    const r = getRatio();
    return r >= 2.8 && r <= 3.2;
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="ratio" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">Ratio: 1.5 : 1</span>
    <span data-hud="torque" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-slate-300">Torque: 1.5×</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-goldStar">Target: 3 : 1</span>
  `;
  const hudRatio = hudEl.querySelector('[data-hud="ratio"]');
  const hudTorque = hudEl.querySelector('[data-hud="torque"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-3">
        <label class="block space-y-1">
          <div class="flex justify-between text-[11px] font-mono">
            <span class="text-slate-300">Driver Teeth (Cyan)</span>
            <span data-ctrl="t1Val" class="text-skyPop font-bold">16</span>
          </div>
          <input data-ctrl="t1Slider" type="range" min="8" max="24" step="2" value="16" class="w-full accent-skyPop" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-[11px] font-mono">
            <span class="text-slate-300">Driven Teeth (Bronze)</span>
            <span data-ctrl="t2Val" class="text-goldStar font-bold">24</span>
          </div>
          <input data-ctrl="t2Slider" type="range" min="16" max="48" step="2" value="24" class="w-full accent-goldStar" />
        </label>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Ratio = Driven / Driver. Hit 3:1 (e.g. 12 &amp; 36) to hoist the cargo!</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const t1Slider = controlsEl.querySelector('[data-ctrl="t1Slider"]');
  const t2Slider = controlsEl.querySelector('[data-ctrl="t2Slider"]');
  const t1Val = controlsEl.querySelector('[data-ctrl="t1Val"]');
  const t2Val = controlsEl.querySelector('[data-ctrl="t2Val"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Engineering Level 4 (Gear Ratios): Driver=${driverTeeth}T, Driven=${drivenTeeth}T, Ratio=${getRatio().toFixed(2)}:1, Optimal=${isOptimalRatio() ? 'YES' : 'NO'}.`
    );
  }

  function syncUI() {
    t1Val.textContent = `${driverTeeth}`;
    t2Val.textContent = `${drivenTeeth}`;
    rebuildGears();
    const r = getRatio();
    hudRatio.textContent = `Ratio: ${r.toFixed(1)} : 1`;
    hudTorque.textContent = `Torque: ${r.toFixed(1)}×`;

    if (isOptimalRatio()) {
      hudRatio.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop';
      hudGoal.textContent = '3:1 HIGH TORQUE!';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = '3:1 High-Torque ratio locked! Hoisting glowing cargo drum...';
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Gearsmith');
        }
      }
    } else {
      hudRatio.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop';
      hudGoal.textContent = 'Target: 3 : 1';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-goldStar';
      hintEl.textContent = r < 2.8
        ? 'Need more torque! Increase Driven teeth or reduce Driver teeth.'
        : 'Ratio is above 3:1 — trim slightly toward 3.0 : 1!';
    }
  }

  function onInput() {
    driverTeeth = Number(t1Slider.value);
    drivenTeeth = Number(t2Slider.value);
    SFX.tap();
    syncUI();
    reportLiveState();
  }
  function onReset() {
    SFX.tap();
    driverTeeth = 16;
    drivenTeeth = 24;
    t1Slider.value = '16';
    t2Slider.value = '24';
    syncUI();
    reportLiveState();
  }

  t1Slider.addEventListener('input', onInput);
  t2Slider.addEventListener('input', onInput);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  lab.startLoop((dt) => {
    const smooth = 1 - Math.exp(-6 * dt);
    const r = getRatio();
    const omega1 = 1.6;
    const omega2 = -omega1 / r;

    if (driverMesh) driverMesh.rotation.z += omega1 * dt;
    if (drivenMesh) drivenMesh.rotation.z += omega2 * dt;
    winchDrum.rotation.z += omega2 * dt;

    const ok = isOptimalRatio();
    const targetY = ok ? 1.68 : 0.72 + Math.min(0.45, Math.max(0, (r - 1.0) * 0.2));
    cargoY += (targetY - cargoY) * smooth;
    cargoDrum.position.y = cargoY;

    const cableLen = Math.max(0.2, gearMountY - (cargoY + 0.34));
    cableLine.scale.y = cableLen / 1.5;
    cableLine.position.y = cargoY + 0.34 + cableLen * 0.5;

    cargoGlowMat.color.lerp(ok ? colMint : colSky, smooth);
    cargoGlowMat.emissive.lerp(ok ? colMintEm : colSkyEm, smooth);
  });

  function dispose() {
    t1Slider.removeEventListener('input', onInput);
    t2Slider.removeEventListener('input', onInput);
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
