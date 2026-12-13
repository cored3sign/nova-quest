import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 14.5,
    theta: 0.0,
    phi: 1.34,
    target: new THREE.Vector3(0, 1.5, 0),
    minRadius: 8,
    maxRadius: 24
  });

  // --- Street Corner Plaza ---
  const plaza = new THREE.Mesh(
    new THREE.BoxGeometry(15.5, 0.24, 10.5),
    new THREE.MeshStandardMaterial({ color: 0x1e2536, roughness: 0.85 })
  );
  plaza.position.set(0, -0.12, -1.0);
  scene.add(plaza);

  // --- 3D Corner Architecture Block (Rotated 45° so vertical corner leads) ---
  const blockGroup = new THREE.Group();
  blockGroup.position.set(0, 0, 1.2);
  scene.add(blockGroup);

  const facadeMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    roughness: 0.55,
    metalness: 0.1
  });
  const sideWingMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.62,
    metalness: 0.12
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    roughness: 0.25,
    metalness: 0.3
  });

  const mainTower = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.6, 2.6), facadeMat);
  mainTower.position.set(0, 1.8, 0);
  mainTower.rotation.y = Math.PI * 0.25;
  blockGroup.add(mainTower);

  // Glowing horizontal window bands around the corner tower
  for (let f = 0; f < 3; f++) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.36, 2.68), glassMat);
    band.position.set(0, 0.95 + f * 0.95, 0);
    band.rotation.y = Math.PI * 0.25;
    blockGroup.add(band);
  }

  // Flanking lower wings
  const leftWing = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.1, 1.7), sideWingMat);
  leftWing.position.set(-2.35, 1.05, -2.35);
  leftWing.rotation.y = Math.PI * 0.25;
  blockGroup.add(leftWing);

  const rightWing = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.3, 2.1), sideWingMat);
  rightWing.position.set(2.35, 1.15, -2.35);
  rightWing.rotation.y = Math.PI * 0.25;
  blockGroup.add(rightWing);

  // --- Horizon Bar + Left & Right Vanishing Point Beacons ---
  const HORIZON_Y = 1.65;
  const VP_Z = -3.8;

  const horizonGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-12.5, HORIZON_Y, VP_Z),
    new THREE.Vector3(12.5, HORIZON_Y, VP_Z)
  ]);
  const horizonBar = new THREE.Line(
    horizonGeo,
    new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.7 })
  );
  scene.add(horizonBar);

  const leftVpBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xfb7185 })
  );
  scene.add(leftVpBeacon);

  const rightVpBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  scene.add(rightVpBeacon);

  // 8 Converging Two-Point Perspective Rays (4 to Left VP, 4 to Right VP)
  const leftRayPos = new Float32Array(4 * 2 * 3);
  const leftRayGeo = new THREE.BufferGeometry();
  leftRayGeo.setAttribute('position', new THREE.BufferAttribute(leftRayPos, 3));
  const leftRays = new THREE.LineSegments(
    leftRayGeo,
    new THREE.LineBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.85 })
  );
  scene.add(leftRays);

  const rightRayPos = new Float32Array(4 * 2 * 3);
  const rightRayGeo = new THREE.BufferGeometry();
  rightRayGeo.setAttribute('position', new THREE.BufferAttribute(rightRayPos, 3));
  const rightRays = new THREE.LineSegments(
    rightRayGeo,
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 })
  );
  scene.add(rightRays);

  // --- Simulation State ---
  let leftSpread = 3.2; // 2.5..12.0
  let rightSpread = 3.5; // 2.5..12.0
  let missionDone = false;

  function evaluatePerspective() {
    const totalSpread = leftSpread + rightSpread;
    const imbalance = Math.abs(leftSpread - rightSpread);
    const pinchDistortion = Math.max(0, Math.round(((16 - totalSpread) / 11) * 78));
    const skewPenalty = Math.max(0, Math.round((imbalance - 2.0) * 6));
    const distortion = Math.min(95, Math.max(4, pinchDistortion + skewPenalty));
    const goalMet = leftSpread >= 7.5 && rightSpread >= 7.5 && imbalance <= 3.0;

    let label = 'Pinched Wide-Angle';
    if (goalMet) {
      label = 'Natural 2-Point Horizon';
    } else if (leftSpread < 7.5 || rightSpread < 7.5) {
      label = 'Extreme Corner Distortion';
    } else {
      label = 'Unbalanced VP Spread';
    }
    return { distortion, label, goalMet };
  }

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="dist" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-coralPop">Distortion: 66%</span>
    <span data-hud="label" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar">Extreme Corner Distortion</span>
  `;
  const hudDist = hudEl.querySelector('[data-hud="dist"]');
  const hudLabel = hudEl.querySelector('[data-hud="label"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-coralPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i>Left VP Spread
          </span>
          <span data-ctrl="lVal" class="font-mono tabular-nums font-bold text-coralPop">3.2 m</span>
        </div>
        <input data-ctrl="lRng" type="range" min="2.5" max="12.0" step="0.5" value="3.2" aria-label="Left VP Spread" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>Right VP Spread
          </span>
          <span data-ctrl="rVal" class="font-mono tabular-nums font-bold text-skyPop">3.5 m</span>
        </div>
        <input data-ctrl="rRng" type="range" min="2.5" max="12.0" step="0.5" value="3.5" aria-label="Right VP Spread" />
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-slate-400">Goal: Space both VPs ≥ 7.5 m evenly on horizon</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const lRng = controlsEl.querySelector('[data-ctrl="lRng"]');
  const rRng = controlsEl.querySelector('[data-ctrl="rRng"]');
  const lVal = controlsEl.querySelector('[data-ctrl="lVal"]');
  const rVal = controlsEl.querySelector('[data-ctrl="rVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { distortion, label } = evaluatePerspective();
    onLiveStateChange(
      `Visual Art Studio 6 (Two-Point Perspective City): Left VP Spread=${leftSpread.toFixed(1)}m, Right VP Spread=${rightSpread.toFixed(1)}m. Wide-Angle Distortion=${distortion}% (${label}).`
    );
  }

  function onLInput(e) {
    leftSpread = parseFloat(e.target.value);
    lVal.textContent = `${leftSpread.toFixed(1)} m`;
    SFX.tick();
    reportLiveState();
  }

  function onRInput(e) {
    rightSpread = parseFloat(e.target.value);
    rVal.textContent = `${rightSpread.toFixed(1)} m`;
    SFX.tick();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    leftSpread = 3.2;
    rightSpread = 3.5;
    lRng.value = '3.2';
    rRng.value = '3.5';
    lVal.textContent = '3.2 m';
    rVal.textContent = '3.5 m';
    reportLiveState();
  }

  lRng.addEventListener('input', onLInput);
  rRng.addEventListener('input', onRInput);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let curL = leftSpread;
  let curR = rightSpread;
  let lastDistStr = '';
  let lastLabelStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-7 * dt);
    curL += (leftSpread - curL) * smooth;
    curR += (rightSpread - curR) * smooth;

    leftVpBeacon.position.set(-curL, HORIZON_Y, VP_Z);
    rightVpBeacon.position.set(curR, HORIZON_Y, VP_Z);
    const pulse = 1 + Math.sin(elapsed * 4.2) * 0.1;
    leftVpBeacon.scale.setScalar(pulse);
    rightVpBeacon.scale.setScalar(pulse);

    // Subtle visual wedge pinch when VPs are too close
    const pinchRatio = Math.max(0, (7.5 - Math.min(curL, curR)) / 5.0);
    blockGroup.scale.set(1 - pinchRatio * 0.16, 1 + pinchRatio * 0.12, 1 + pinchRatio * 0.22);

    // Front vertical corner of the 45°-rotated building sits near (0, y, 1.2 + 1.84)
    const frontZ = 1.2 + 1.84 * blockGroup.scale.z;
    const topY = 3.6 * blockGroup.scale.y;
    const midY = 2.0 * blockGroup.scale.y;
    const botY = 0.06;

    const lAttr = leftRayGeo.attributes.position;
    lAttr.setXYZ(0, 0, topY, frontZ);
    lAttr.setXYZ(1, -curL, HORIZON_Y, VP_Z);
    lAttr.setXYZ(2, 0, midY, frontZ);
    lAttr.setXYZ(3, -curL, HORIZON_Y, VP_Z);
    lAttr.setXYZ(4, 0, botY, frontZ);
    lAttr.setXYZ(5, -curL, HORIZON_Y, VP_Z);
    lAttr.setXYZ(6, -1.8, topY * 0.58, -1.0);
    lAttr.setXYZ(7, -curL, HORIZON_Y, VP_Z);
    lAttr.needsUpdate = true;

    const rAttr = rightRayGeo.attributes.position;
    rAttr.setXYZ(0, 0, topY, frontZ);
    rAttr.setXYZ(1, curR, HORIZON_Y, VP_Z);
    rAttr.setXYZ(2, 0, midY, frontZ);
    rAttr.setXYZ(3, curR, HORIZON_Y, VP_Z);
    rAttr.setXYZ(4, 0, botY, frontZ);
    rAttr.setXYZ(5, curR, HORIZON_Y, VP_Z);
    rAttr.setXYZ(6, 1.8, topY * 0.62, -1.0);
    rAttr.setXYZ(7, curR, HORIZON_Y, VP_Z);
    rAttr.needsUpdate = true;

    const { distortion, label, goalMet } = evaluatePerspective();

    if (!missionDone && goalMet) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Urban Draftsman');
      }
      reportLiveState();
    }

    const distStr = `Distortion: ${distortion}%`;
    if (distStr !== lastDistStr) {
      lastDistStr = distStr;
      hudDist.textContent = distStr;
      hudDist.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono tabular-nums font-bold text-coralPop';
    }

    if (label !== lastLabelStr) {
      lastLabelStr = label;
      hudLabel.textContent = label;
      hudLabel.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar';
    }
  });

  function dispose() {
    lRng.removeEventListener('input', onLInput);
    rRng.removeEventListener('input', onRInput);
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
