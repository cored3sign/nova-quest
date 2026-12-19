import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.2,
    theta: 0.35,
    phi: 1.06,
    target: new THREE.Vector3(0, 2.0, 0),
    minRadius: 6.5,
    maxRadius: 22
  });

  const floorGrid = new THREE.GridHelper(14, 14, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- Materials ---
  const padMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65, metalness: 0.35 });
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.28, metalness: 0.55 });
  const carbonMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.45 });
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.7,
    roughness: 0.2
  });

  // Launch Pad
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.35, 0.24, 24), padMat);
  pad.position.set(0, 0.12, 0);
  scene.add(pad);

  // Target Altitude Ring (y = 2.8)
  const targetY = 2.8;
  const targetRing = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.06, 8, 28), ringMat);
  targetRing.rotation.x = Math.PI * 0.5;
  targetRing.position.set(0, targetY, 0);
  scene.add(targetRing);

  // Reference Pillar Marks
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.4, 8), carbonMat);
  pole.position.set(-2.1, 2.2, -1.6);
  scene.add(pole);

  // --- Hovering Quad-Drone ---
  const drone = new THREE.Group();
  drone.position.set(0, 0.8, 0);
  scene.add(drone);

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.24, 0.85), bodyMat);
  drone.add(chassis);

  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), ringMat);
  dome.position.y = 0.14;
  drone.add(dome);

  const rotors = [];
  const armOffsets = [
    [0.72, 0.72],
    [-0.72, 0.72],
    [0.72, -0.72],
    [-0.72, -0.72]
  ];
  for (let i = 0; i < 4; i++) {
    const ax = armOffsets[i][0];
    const az = armOffsets[i][1];
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 0.1), carbonMat);
    arm.position.set(ax * 0.5, 0, az * 0.5);
    arm.rotation.y = Math.atan2(az, ax) * -1;
    drone.add(arm);

    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.14, 10), carbonMat);
    motor.position.set(ax, 0.09, az);
    drone.add(motor);

    const prop = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.03, 0.09), new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45
    }));
    prop.position.set(ax, 0.19, az);
    drone.add(prop);
    rotors.push(prop);
  }

  // --- State & PD Physics ---
  let kp = 2.0; // Proportional gain (0.5..6.0)
  let kd = 0.4; // Damping (0.1..5.0)
  let y = 0.8;
  let vy = 0;
  let lockTimer = 0;
  let missionDone = false;

  const colMint = new THREE.Color(0x34d399);
  const colMintEm = new THREE.Color(0x059669);
  const colSky = new THREE.Color(0x38bdf8);
  const colSkyEm = new THREE.Color(0x0284c7);
  const colAmber = new THREE.Color(0xfbbf24);
  const colAmberEm = new THREE.Color(0xb45309);

  function isWellTuned() {
    // Critical-ish damping: good Kp and strong enough Kd to avoid oscillation
    return kp >= 2.2 && kp <= 5.5 && kd >= 2.2 && kd <= 4.6;
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="alt" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">Alt: 0.8m</span>
    <span data-hud="err" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-slate-300">Err: 2.0m</span>
    <span data-hud="lock" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-goldStar">Target: 2.8m</span>
  `;
  const hudAlt = hudEl.querySelector('[data-hud="alt"]');
  const hudErr = hudEl.querySelector('[data-hud="err"]');
  const hudLock = hudEl.querySelector('[data-hud="lock"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-3">
        <label class="block space-y-1">
          <div class="flex justify-between text-[11px] font-mono">
            <span class="text-slate-300">Proportional (Kp)</span>
            <span data-ctrl="kpVal" class="text-skyPop font-bold">2.0</span>
          </div>
          <input data-ctrl="kpSlider" type="range" min="0.5" max="6.0" step="0.2" value="2.0" class="w-full accent-skyPop" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-[11px] font-mono">
            <span class="text-slate-300">Damping (Kd)</span>
            <span data-ctrl="kdVal" class="text-mintPop font-bold">0.4</span>
          </div>
          <input data-ctrl="kdSlider" type="range" min="0.1" max="5.0" step="0.2" value="0.4" class="w-full accent-mintPop" />
        </label>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <button type="button" data-ctrl="gustBtn" class="btn-game btn-slate py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="wind" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Pulse Wind</span>
        </button>
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Raise Damping (Kd) to stop overshoot and lock altitude.</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const kpSlider = controlsEl.querySelector('[data-ctrl="kpSlider"]');
  const kdSlider = controlsEl.querySelector('[data-ctrl="kdSlider"]');
  const kpVal = controlsEl.querySelector('[data-ctrl="kpVal"]');
  const kdVal = controlsEl.querySelector('[data-ctrl="kdVal"]');
  const gustBtn = controlsEl.querySelector('[data-ctrl="gustBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Engineering Level 7 (Feedback Control): Kp=${kp.toFixed(1)}, Kd=${kd.toFixed(1)}, Altitude=${y.toFixed(2)}m, Target=${targetY}m.`
    );
  }

  function onInput() {
    kp = Number(kpSlider.value);
    kd = Number(kdSlider.value);
    kpVal.textContent = kp.toFixed(1);
    kdVal.textContent = kd.toFixed(1);
    SFX.tap();
    reportLiveState();
  }
  function onGust() {
    SFX.tap();
    vy -= 2.8;
    lockTimer = 0;
  }
  function onReset() {
    SFX.tap();
    kp = 2.0;
    kd = 0.4;
    kpSlider.value = '2.0';
    kdSlider.value = '0.4';
    kpVal.textContent = '2.0';
    kdVal.textContent = '0.4';
    y = 0.8;
    vy = 0;
    lockTimer = 0;
    hintEl.textContent = 'Raise Damping (Kd) to stop overshoot and lock altitude.';
    reportLiveState();
  }

  kpSlider.addEventListener('input', onInput);
  kdSlider.addEventListener('input', onInput);
  gustBtn.addEventListener('click', onGust);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let lastAltStr = '';

  lab.startLoop((dt, elapsed) => {
    const step = Math.min(dt, 0.04);
    const err = targetY - y;
    const acc = kp * err - kd * vy;
    vy += acc * step;
    y += vy * step;
    if (y < 0.45) {
      y = 0.45;
      vy = Math.abs(vy) * 0.2;
    }
    if (y > 4.6) {
      y = 4.6;
      vy = -Math.abs(vy) * 0.2;
    }

    drone.position.y = y;
    drone.rotation.z = Math.sin(elapsed * 2.2) * 0.03 + vy * 0.025;
    for (let i = 0; i < 4; i++) {
      rotors[i].rotation.y += step * (22 + Math.max(0, acc) * 4) * (i % 2 === 0 ? 1 : -1);
    }

    const absErr = Math.abs(err);
    const locked = absErr < 0.14 && Math.abs(vy) < 0.22;
    if (locked && isWellTuned()) {
      lockTimer += step;
    } else {
      lockTimer = Math.max(0, lockTimer - step * 0.5);
    }

    const smooth = 1 - Math.exp(-8 * step);
    const targetCol = locked && isWellTuned() ? colMint : absErr > 0.6 ? colAmber : colSky;
    const targetEm = locked && isWellTuned() ? colMintEm : absErr > 0.6 ? colAmberEm : colSkyEm;
    ringMat.color.lerp(targetCol, smooth);
    ringMat.emissive.lerp(targetEm, smooth);

    if (lockTimer >= 1.1 && !missionDone) {
      missionDone = true;
      SFX.correct();
      hintEl.textContent = 'Smooth altitude lock achieved with minimal overshoot!';
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Control Pilot');
      }
      reportLiveState();
    }

    const altStr = y.toFixed(1);
    if (altStr !== lastAltStr) {
      lastAltStr = altStr;
      hudAlt.textContent = `Alt: ${altStr}m`;
      hudErr.textContent = `Err: ${absErr.toFixed(2)}m`;
      if (missionDone || (locked && isWellTuned())) {
        hudLock.textContent = 'ALTITUDE LOCKED!';
        hudLock.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
      } else {
        hudLock.textContent = 'Target: 2.8m';
        hudLock.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-goldStar';
      }
    }
  });

  function dispose() {
    kpSlider.removeEventListener('input', onInput);
    kdSlider.removeEventListener('input', onInput);
    gustBtn.removeEventListener('click', onGust);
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
