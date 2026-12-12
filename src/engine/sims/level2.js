import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../renderer3d.js';
import { SFX } from '../sfx.js';
import { refreshIcons } from '../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.2,
    theta: 0.24,
    phi: 1.16,
    target: new THREE.Vector3(0.4, 0.9, 0),
    minRadius: 6,
    maxRadius: 22
  });

  // --- Marked Runway ---
  const runwayMat = new THREE.MeshStandardMaterial({
    color: 0x16203a,
    roughness: 0.55,
    metalness: 0.35
  });
  const runway = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.14, 2.8), runwayMat);
  runway.position.set(0, -0.07, 0);
  scene.add(runway);

  // Side guide rails
  const railMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.6,
    roughness: 0.3
  });
  for (let side = -1; side <= 1; side += 2) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.16, 0.14), railMat);
    rail.position.set(0, 0.04, side * 1.44);
    scene.add(rail);
  }

  // Meter tick lines across the runway (-5 m to +5 m)
  const tickPts = [];
  for (let m = -5; m <= 5; m++) {
    const zHalf = m === 0 ? 1.32 : 1.1;
    tickPts.push(new THREE.Vector3(m, 0.015, -zHalf), new THREE.Vector3(m, 0.015, zHalf));
  }
  const tickLines = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(tickPts),
    new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.55 })
  );
  scene.add(tickLines);

  // End-stop bumpers
  const bumperMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    metalness: 0.5,
    roughness: 0.4
  });
  for (let end = -1; end <= 1; end += 2) {
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.48, 2.7), bumperMat);
    bumper.position.set(end * 6.45, 0.24, 0);
    scene.add(bumper);
  }

  // Glowing emerald finish zone strip at x = +4.2 and finish flag at x = +5.0
  const finishStripMat = new THREE.MeshBasicMaterial({
    color: 0x34d399,
    transparent: true,
    opacity: 0.78
  });
  const finishStrip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, 2.72), finishStripMat);
  finishStrip.position.set(4.2, 0.02, 0);
  scene.add(finishStrip);

  const flagGroup = new THREE.Group();
  flagGroup.position.set(5.0, 0, -1.45);
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.09, 2.8, 10),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.7, roughness: 0.2 })
  );
  pole.position.y = 1.4;
  flagGroup.add(pole);

  const pennantMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.55,
    roughness: 0.3
  });
  const pennant = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.58, 0.08), pennantMat);
  pennant.position.set(0.56, 2.42, 0);
  flagGroup.add(pennant);

  const flagBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0x34d399 })
  );
  flagBeacon.position.y = 2.86;
  flagGroup.add(flagBeacon);
  scene.add(flagGroup);

  // --- Sleek Metallic 3D Sled ---
  const sled = new THREE.Group();
  sled.position.set(0, 0, 0);
  scene.add(sled);

  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    metalness: 0.55,
    roughness: 0.25
  });
  const canopyMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.65,
    roughness: 0.2
  });
  const runnerMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.8,
    roughness: 0.2
  });
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.66, 1.32), chassisMat);
  chassis.position.y = 0.52;
  sled.add(chassis);

  const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.34, 0.96), canopyMat);
  canopy.position.set(0, 0.98, 0);
  sled.add(canopy);

  const statusLed = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.32), ledMat);
  statusLed.position.set(0, 1.18, 0);
  sled.add(statusLed);

  for (let side = -1; side <= 1; side += 2) {
    const runner = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.14, 0.16), runnerMat);
    runner.position.set(0, 0.09, side * 0.58);
    sled.add(runner);
  }

  // Tow hooks
  const hookGeo = new THREE.TorusGeometry(0.14, 0.035, 8, 16);
  const hookL = new THREE.Mesh(hookGeo, runnerMat);
  hookL.position.set(-1.08, 0.52, 0);
  hookL.rotation.y = Math.PI / 2;
  sled.add(hookL);

  const hookR = new THREE.Mesh(hookGeo, runnerMat);
  hookR.position.set(1.08, 0.52, 0);
  hookR.rotation.y = Math.PI / 2;
  sled.add(hookR);

  // --- Live 3D Force Vectors ---
  const leftArr = new THREE.ArrowHelper(
    new THREE.Vector3(-1, 0, 0),
    new THREE.Vector3(-1.15, 0.56, 0),
    2,
    0x38bdf8,
    0.45,
    0.28
  );
  const rightArr = new THREE.ArrowHelper(
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(1.15, 0.56, 0),
    2,
    0xfbbf24,
    0.45,
    0.28
  );
  const netArr = new THREE.ArrowHelper(
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(0, 1.68, 0),
    1.5,
    0x34d399,
    0.45,
    0.3
  );
  const fricArr = new THREE.ArrowHelper(
    new THREE.Vector3(-1, 0, 0),
    new THREE.Vector3(0, 0.2, 0.92),
    1.0,
    0xa78bfa,
    0.35,
    0.22
  );
  fricArr.visible = false;
  scene.add(leftArr, rightArr, netArr, fricArr);

  // Physics constants & state
  const mass = 25; // kg (F_net = 100 N => a = 4.0 m/s^2)
  const g = 9.8;
  const muGrass = 0.2; // max friction = 49.0 N when grass toggle is ON
  let fL = 100;
  let fR = 100;
  let grassFriction = false;
  let x = 0;
  let vx = 0;
  let missionDone = false;

  // Build static HUD pills
  hudEl.innerHTML = `
    <span data-hud="fnet" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-mintPop">F_net: 0 N</span>
    <span data-hud="acc" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-skyPop">a: 0.0 m/s²</span>
    <span data-hud="vel" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-slate-200">v: 0.0 m/s</span>
  `;
  const hudFNet = hudEl.querySelector('[data-hud="fnet"]');
  const hudAcc = hudEl.querySelector('[data-hud="acc"]');
  const hudVel = hudEl.querySelector('[data-hud="vel"]');

  // Build controls deck
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-skyPop"></span>Left Pull
          </span>
          <span data-ctrl="lVal" class="font-mono tabular-nums font-bold text-skyPop">100 N</span>
        </div>
        <input data-ctrl="lRng" type="range" min="0" max="250" step="25" value="100" aria-label="Left Pull Force" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-goldStar"></span>Right Pull
          </span>
          <span data-ctrl="rVal" class="font-mono tabular-nums font-bold text-goldStar">100 N</span>
        </div>
        <input data-ctrl="rRng" type="range" min="0" max="250" step="25" value="100" aria-label="Right Pull Force" />
      </div>
      <div class="flex items-center gap-2 pt-0.5">
        <button type="button" data-ctrl="grassBtn" class="btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="layers" class="w-3.5 h-3.5"></i>
          <span data-ctrl="grassLbl">Grass Friction: OFF</span>
        </button>
        <button type="button" data-ctrl="resetBtn" class="btn-game btn-slate py-2 px-3.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
        <span>Sled mass: <strong class="font-mono text-slate-200">25 kg</strong></span>
        <span class="inline-flex items-center gap-1 text-mintPop font-semibold">
          <i data-lucide="flag" class="w-3 h-3"></i>Target: x ≥ 4.2 m (F_net ≥ +100 N)
        </span>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const lRng = controlsEl.querySelector('[data-ctrl="lRng"]');
  const rRng = controlsEl.querySelector('[data-ctrl="rRng"]');
  const lVal = controlsEl.querySelector('[data-ctrl="lVal"]');
  const rVal = controlsEl.querySelector('[data-ctrl="rVal"]');
  const grassBtn = controlsEl.querySelector('[data-ctrl="grassBtn"]');
  const grassLbl = controlsEl.querySelector('[data-ctrl="grassLbl"]');
  const resetBtn = controlsEl.querySelector('[data-ctrl="resetBtn"]');

  function computeForces() {
    const fApplied = fR - fL;
    const maxF = grassFriction ? muGrass * mass * g : 0;
    let fFric = 0;
    let fNet = fApplied;

    if (grassFriction) {
      if (Math.abs(vx) < 0.05) {
        if (Math.abs(fApplied) <= maxF) {
          fFric = -fApplied;
          fNet = 0;
        } else {
          fFric = -Math.sign(fApplied) * maxF;
          fNet = fApplied + fFric;
        }
      } else {
        fFric = -Math.sign(vx) * maxF;
        fNet = fApplied + fFric;
      }
    }
    return { fApplied, fFric, fNet, maxF };
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { fNet } = computeForces();
    const accel = fNet / mass;
    onLiveStateChange(
      `Level 2 Tug-of-War Sled (m=25 kg): Left Pull=${fL} N, Right Pull=${fR} N, Grass Friction=${grassFriction ? 'ON (49 N max)' : 'OFF'}, F_net=${fNet >= 0 ? '+' : ''}${Math.round(fNet)} N, a=${accel.toFixed(1)} m/s², position x=${x.toFixed(1)} m.`
    );
  }

  function onLeftInput(e) {
    fL = parseInt(e.target.value, 10);
    lVal.textContent = `${fL} N`;
    SFX.tick();
    reportLiveState();
  }

  function onRightInput(e) {
    fR = parseInt(e.target.value, 10);
    rVal.textContent = `${fR} N`;
    SFX.tick();
    reportLiveState();
  }

  function onGrassToggle() {
    grassFriction = !grassFriction;
    SFX.tap();
    grassLbl.textContent = grassFriction ? 'Grass Friction: ON' : 'Grass Friction: OFF';
    grassBtn.className = grassFriction
      ? 'btn-game btn-mint flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5'
      : 'btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10';
    runwayMat.color.setHex(grassFriction ? 0x12352c : 0x16203a);
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    x = 0;
    vx = 0;
    sled.position.x = 0;
    reportLiveState();
  }

  lRng.addEventListener('input', onLeftInput);
  rRng.addEventListener('input', onRightInput);
  grassBtn.addEventListener('click', onGrassToggle);
  resetBtn.addEventListener('click', onReset);

  reportLiveState();

  // Cached HUD strings to prevent redundant DOM writes
  let lastFNetTxt = '';
  let lastAccTxt = '';
  let lastVelTxt = '';
  const tmpDir = new THREE.Vector3();

  lab.startLoop((dt, elapsed) => {
    const { fApplied, fFric, fNet, maxF } = computeForces();
    const accel = fNet / mass;

    if (grassFriction && Math.abs(vx) < 0.05 && Math.abs(fApplied) <= maxF) {
      vx = 0;
    } else {
      const prevVx = vx;
      vx += accel * dt;
      // Static friction stops the sled cleanly instead of oscillating past 0
      if (
        grassFriction &&
        Math.abs(fApplied) <= maxF &&
        prevVx !== 0 &&
        Math.sign(vx) !== Math.sign(prevVx)
      ) {
        vx = 0;
      }
    }

    vx = Math.max(-14, Math.min(14, vx));
    x += vx * dt;
    if (x <= -5.1) {
      x = -5.1;
      if (vx < -0.6) SFX.impact();
      vx = 0;
    } else if (x >= 5.1) {
      x = 5.1;
      if (vx > 0.6) SFX.impact();
      vx = 0;
    }

    sled.position.x = x;

    // Update Left & Right Pull arrows
    leftArr.position.set(x - 1.15, 0.56, 0);
    leftArr.visible = fL > 0;
    if (fL > 0) {
      leftArr.setLength(Math.max(0.55, fL * 0.015), 0.42, 0.26);
    }

    rightArr.position.set(x + 1.15, 0.56, 0);
    rightArr.visible = fR > 0;
    if (fR > 0) {
      rightArr.setLength(Math.max(0.55, fR * 0.015), 0.42, 0.26);
    }

    // Update Net Force arrow floating above sled
    if (Math.abs(fNet) >= 1) {
      netArr.visible = true;
      netArr.position.set(x, 1.65, 0);
      tmpDir.set(Math.sign(fNet), 0, 0);
      netArr.setDirection(tmpDir);
      netArr.setColor(fNet > 0 ? 0x34d399 : 0xfb7185);
      netArr.setLength(Math.max(0.65, Math.abs(fNet) * 0.016), 0.44, 0.28);
      ledMat.color.setHex(fNet > 0 ? 0xfbbf24 : 0x38bdf8);
    } else {
      netArr.visible = false;
      ledMat.color.setHex(0x34d399);
    }

    // Update Friction arrow when Grass Friction resists motion or pull
    if (grassFriction && Math.abs(fFric) >= 1) {
      fricArr.visible = true;
      fricArr.position.set(x, 0.2, 0.92);
      tmpDir.set(Math.sign(fFric), 0, 0);
      fricArr.setDirection(tmpDir);
      fricArr.setLength(Math.max(0.55, Math.abs(fFric) * 0.022), 0.34, 0.22);
    } else {
      fricArr.visible = false;
    }

    // Gentle celebratory pulse on the emerald flag once mission is completed
    if (missionDone) {
      const pulse = 1 + Math.sin(elapsed * 6) * 0.14;
      flagBeacon.scale.setScalar(pulse);
      pennantMat.emissiveIntensity = 0.65 + Math.sin(elapsed * 6) * 0.25;
    }

    // Check Star 1 Mission: F_net >= +100 N right and sled past emerald finish threshold (x >= 4.2)
    if (!missionDone && x >= 4.2 && fNet >= 100) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Net Force Driver');
      }
      reportLiveState();
    }

    // Update HUD readouts cleanly without DOM thrashing
    const fNetRound = Math.round(fNet);
    const fNetStr = `F_net: ${fNetRound > 0 ? '+' : ''}${fNetRound} N`;
    if (fNetStr !== lastFNetTxt) {
      lastFNetTxt = fNetStr;
      hudFNet.textContent = fNetStr;
      hudFNet.className =
        fNetRound === 0
          ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-mintPop'
          : fNetRound > 0
            ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar'
            : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop';
    }

    const displayAcc = Math.abs(accel) < 0.05 ? 0 : accel;
    const accStr = `a: ${displayAcc > 0 ? '+' : ''}${displayAcc.toFixed(1)} m/s²`;
    if (accStr !== lastAccTxt) {
      lastAccTxt = accStr;
      hudAcc.textContent = accStr;
    }

    const displayVx = Math.abs(vx) < 0.05 ? 0 : vx;
    const velStr = `v: ${displayVx > 0 ? '+' : ''}${displayVx.toFixed(1)} m/s`;
    if (velStr !== lastVelTxt) {
      lastVelTxt = velStr;
      hudVel.textContent = velStr;
    }
  });

  function dispose() {
    lRng.removeEventListener('input', onLeftInput);
    rRng.removeEventListener('input', onRightInput);
    grassBtn.removeEventListener('click', onGrassToggle);
    resetBtn.removeEventListener('click', onReset);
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
