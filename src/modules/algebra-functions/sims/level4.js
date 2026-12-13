import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.5,
    theta: 0.42,
    phi: 1.02,
    target: new THREE.Vector3(0, 0.3, 0),
    minRadius: 7,
    maxRadius: 23
  });

  // Terrain Plane represents (x in [-4..4], y in [0..6] mapped to 3D X = x, Z = 3 - y)
  function toWX(mx) { return mx; }
  function toWZ(my) { return 3 - my; }

  const terrainBase = new THREE.Mesh(
    new THREE.BoxGeometry(9.2, 0.24, 7.2),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85, metalness: 0.15 })
  );
  terrainBase.position.set(0, -0.14, 0);
  scene.add(terrainBase);

  const grid = new THREE.GridHelper(8, 8, 0x38bdf8, 0x334155);
  grid.position.set(0, 0.01, 0);
  scene.add(grid);

  // --- Rover Landing Pad centered at (0, 3) spanning x in [-1..1] ---
  const padGroup = new THREE.Group();
  padGroup.position.set(toWX(0), 0.05, toWZ(3));
  scene.add(padGroup);

  const padBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 0.1, 1.0),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.4 })
  );
  padGroup.add(padBase);

  const padRingMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.85 });
  const padRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 8, 20), padRingMat);
  padRing.rotation.x = Math.PI / 2;
  padRing.position.y = 0.08;
  padGroup.add(padRing);

  // Miniature Rover on Pad
  const roverBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.26, 0.38),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, emissive: 0x38bdf8, emissiveIntensity: 0.2, roughness: 0.35 })
  );
  roverBody.position.y = 0.26;
  padGroup.add(roverBody);

  // 3 Landing Pad Check Beacons at (-1, 3), (0, 3), (1, 3)
  const checkPts = [
    { mx: -1, my: 3 },
    { mx: 0, my: 3 },
    { mx: 1, my: 3 }
  ];
  const beaconMats = [];
  const beaconMeshes = [];
  for (let i = 0; i < checkPts.length; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      emissive: 0xbe123c,
      emissiveIntensity: 0.45,
      roughness: 0.3
    });
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), mat);
    orb.position.set(toWX(checkPts[i].mx), 0.32, toWZ(checkPts[i].my));
    scene.add(orb);
    beaconMats.push(mat);
    beaconMeshes.push(orb);
  }

  // --- Upper & Lower Linear Boundary Walls ---
  // Upper boundary: y <= -0.5x + u
  // Lower boundary: y >= 0.5x + l
  const upperWallMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.4,
    transparent: true,
    opacity: 0.55,
    roughness: 0.3
  });
  const upperWall = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.72, 0.1), upperWallMat);
  scene.add(upperWall);

  const lowerWallMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xb45309,
    emissiveIntensity: 0.4,
    transparent: true,
    opacity: 0.55,
    roughness: 0.3
  });
  const lowerWall = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.72, 0.1), lowerWallMat);
  scene.add(lowerWall);

  // --- Shaded Feasible Safe Zone (14 vertical slices along x in [-3.25..3.25]) ---
  const SLICE_COUNT = 14;
  const safeSliceMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: 0.42,
    roughness: 0.4
  });
  const safeSlices = [];
  for (let i = 0; i < SLICE_COUNT; i++) {
    const sl = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 1), safeSliceMat);
    scene.add(sl);
    safeSlices.push(sl);
  }

  // --- State ---
  let upperU = 2.0; // y <= -0.5x + upperU
  let lowerL = 3.5; // y >= 0.5x + lowerL
  let missionDone = false;

  function upperY(x) { return -0.5 * x + upperU; }
  function lowerY(x) { return 0.5 * x + lowerL; }

  function countSafeBeacons() {
    let n = 0;
    for (let i = 0; i < checkPts.length; i++) {
      const p = checkPts[i];
      if (p.my <= upperY(p.mx) + 0.01 && p.my >= lowerY(p.mx) - 0.01) {
        n++;
      }
    }
    return n;
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="upper" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-skyPop">y ≤ -0.5x + 2.0</span>
    <span data-hud="lower" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar">y ≥ 0.5x + 3.5</span>
    <span data-hud="safe" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-coralPop">Pad: 0/3 Safe</span>
  `;
  const hudUpper = hudEl.querySelector('[data-hud="upper"]');
  const hudLower = hudEl.querySelector('[data-hud="lower"]');
  const hudSafe = hudEl.querySelector('[data-hud="safe"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="arrow-down-to-line" class="w-3.5 h-3.5"></i>Upper Wall (y ≤ -0.5x + u)
          </span>
          <span data-ctrl="uVal" class="font-mono tabular-nums font-bold text-skyPop">u = 2.0</span>
        </div>
        <input data-ctrl="uRng" type="range" min="1" max="6" step="0.5" value="2" aria-label="Upper Wall Intercept" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="arrow-up-to-line" class="w-3.5 h-3.5"></i>Lower Wall (y ≥ 0.5x + l)
          </span>
          <span data-ctrl="lVal" class="font-mono tabular-nums font-bold text-goldStar">l = 3.5</span>
        </div>
        <input data-ctrl="lRng" type="range" min="0" max="5" step="0.5" value="3.5" aria-label="Lower Wall Intercept" />
      </div>
      <div class="flex items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-slate-400">Enclose all 3 landing pad beacons in the green zone</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const uRng = controlsEl.querySelector('[data-ctrl="uRng"]');
  const lRng = controlsEl.querySelector('[data-ctrl="lRng"]');
  const uVal = controlsEl.querySelector('[data-ctrl="uVal"]');
  const lVal = controlsEl.querySelector('[data-ctrl="lVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const safe = countSafeBeacons();
    onLiveStateChange(
      `Algebra Level 4 (Inequalities & Safe Zones): Upper y <= -0.5x + ${upperU.toFixed(1)}, Lower y >= 0.5x + ${lowerL.toFixed(1)}, Landing Pad Beacons Safe=${safe}/3.`
    );
  }

  function onUInput(e) {
    upperU = parseFloat(e.target.value);
    uVal.textContent = `u = ${upperU.toFixed(1)}`;
    SFX.tick();
    reportLiveState();
  }

  function onLInput(e) {
    lowerL = parseFloat(e.target.value);
    lVal.textContent = `l = ${lowerL.toFixed(1)}`;
    SFX.tick();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    upperU = 2.0;
    lowerL = 3.5;
    uRng.value = '2';
    lRng.value = '3.5';
    uVal.textContent = 'u = 2.0';
    lVal.textContent = 'l = 3.5';
    reportLiveState();
  }

  uRng.addEventListener('input', onUInput);
  lRng.addEventListener('input', onLInput);
  rstBtn.addEventListener('click', onReset);
  reportLiveState();

  const colMint = new THREE.Color(0x34d399);
  const colCoral = new THREE.Color(0xfb7185);
  const colGold = new THREE.Color(0xfbbf24);

  let lastUStr = '';
  let lastLStr = '';
  let lastSafeStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);

    // Position boundary walls in XZ plane
    // Upper line: z = 3 - (-0.5x + upperU) = 3 - upperU + 0.5x -> angle atan2(-0.5, 1)
    const uAngle = Math.atan2(-0.5, 1);
    upperWall.position.set(0, 0.38, toWZ(upperU));
    upperWall.rotation.y = uAngle;

    // Lower line: z = 3 - (0.5x + lowerL) = 3 - lowerL - 0.5x -> angle atan2(0.5, 1)
    const lAngle = Math.atan2(0.5, 1);
    lowerWall.position.set(0, 0.38, toWZ(lowerL));
    lowerWall.rotation.y = lAngle;

    // Update shaded feasible region slices
    for (let i = 0; i < SLICE_COUNT; i++) {
      const mx = -3.25 + (i / (SLICE_COUNT - 1)) * 6.5;
      const uy = Math.min(6, upperY(mx));
      const ly = Math.max(0, lowerY(mx));
      const span = uy - ly;
      const sl = safeSlices[i];
      if (span > 0.08) {
        sl.visible = true;
        const midY = (uy + ly) * 0.5;
        sl.position.set(toWX(mx), 0.04, toWZ(midY));
        sl.scale.set(1, 1, span);
      } else {
        sl.visible = false;
      }
    }

    // Check beacons
    let safeCount = 0;
    for (let i = 0; i < checkPts.length; i++) {
      const p = checkPts[i];
      const ok = p.my <= upperY(p.mx) + 0.01 && p.my >= lowerY(p.mx) - 0.01;
      if (ok) safeCount++;
      beaconMats[i].color.lerp(ok ? colMint : colCoral, smooth);
      beaconMeshes[i].scale.setScalar(ok ? 1.15 + Math.sin(elapsed * 5 + i) * 0.08 : 0.9);
    }

    const allSafe = safeCount === 3;
    padRingMat.color.lerp(allSafe ? colMint : colGold, smooth);

    if (!missionDone && allSafe) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Feasible Zone Commander');
      }
      reportLiveState();
    }

    const uStr = `y ≤ -0.5x + ${upperU.toFixed(1)}`;
    if (uStr !== lastUStr) { lastUStr = uStr; hudUpper.textContent = uStr; }
    const lStr = `y ≥ 0.5x + ${lowerL.toFixed(1)}`;
    if (lStr !== lastLStr) { lastLStr = lStr; hudLower.textContent = lStr; }
    const sStr = allSafe ? 'Pad: 3/3 SAFE' : `Pad: ${safeCount}/3 Safe`;
    if (sStr !== lastSafeStr) {
      lastSafeStr = sStr;
      hudSafe.textContent = sStr;
      hudSafe.className = allSafe
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono font-bold text-coralPop';
    }
  });

  function dispose() {
    uRng.removeEventListener('input', onUInput);
    lRng.removeEventListener('input', onLInput);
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
