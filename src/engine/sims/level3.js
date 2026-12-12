import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../renderer3d.js';
import { SFX } from '../sfx.js';
import { refreshIcons } from '../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { gridSize: 24, gridDivisions: 24 });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 21,
    theta: 0.22,
    phi: 1.24,
    target: new THREE.Vector3(0.2, 2.8, 0),
    minRadius: 9,
    maxRadius: 36
  });

  // Exact 1:1 metric geometry constants (1 unit = 1 meter, g = 9.8 m/s^2)
  const g = 9.8;
  const LAUNCH_X = -7.5;
  const LAUNCH_Y = 0.36;
  const TARGET_X = 7.5;
  const TARGET_DIST = TARGET_X - LAUNCH_X; // 15.0 m exact
  const TARGET_RADIUS = 1.35;

  // --- Distance Scale Track on Ground ---
  const laneLinePts = [
    new THREE.Vector3(LAUNCH_X, 0.02, 0),
    new THREE.Vector3(LAUNCH_X + 20, 0.02, 0)
  ];
  for (let d = 0; d <= 20; d += 5) {
    const xPos = LAUNCH_X + d;
    const halfW = d === 15 ? 1.5 : 0.7;
    laneLinePts.push(new THREE.Vector3(xPos, 0.02, -halfW), new THREE.Vector3(xPos, 0.02, halfW));
  }
  const laneTicks = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(laneLinePts),
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.38 })
  );
  scene.add(laneTicks);

  // --- 3D Cannon Pedestal & Pivoting Barrel ---
  const padBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 1.15, 0.22, 14),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.35 })
  );
  padBase.position.set(LAUNCH_X, 0.11, 0);
  scene.add(padBase);

  const cheekMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    metalness: 0.6,
    roughness: 0.3
  });
  for (let side = -1; side <= 1; side += 2) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.56, 0.14), cheekMat);
    cheek.position.set(LAUNCH_X, 0.38, side * 0.42);
    scene.add(cheek);
  }

  const cannonPivot = new THREE.Group();
  cannonPivot.position.set(LAUNCH_X, LAUNCH_Y, 0);
  scene.add(cannonPivot);

  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.36, 2.05, 14),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.65,
      roughness: 0.24
    })
  );
  barrel.rotation.z = -Math.PI / 2;
  barrel.position.x = 0.72;
  cannonPivot.add(barrel);

  const muzzleRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.27, 0.05, 8, 22),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
  );
  muzzleRing.rotation.y = Math.PI / 2;
  muzzleRing.position.x = 1.74;
  cannonPivot.add(muzzleRing);

  const breech = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.25 })
  );
  breech.position.x = -0.25;
  cannonPivot.add(breech);

  // --- Projectile Sphere ---
  const ballMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.7,
    roughness: 0.18,
    metalness: 0.2
  });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 16), ballMat);
  ball.position.set(LAUNCH_X, LAUNCH_Y, 0);
  scene.add(ball);

  // --- Glowing Target Ring at 15.0 m ---
  const targetGroup = new THREE.Group();
  targetGroup.position.set(TARGET_X, 0.09, 0);
  scene.add(targetGroup);

  const targetOuterMat = new THREE.MeshBasicMaterial({ color: 0xfb7185 });
  const targetOuter = new THREE.Mesh(
    new THREE.TorusGeometry(TARGET_RADIUS, 0.13, 10, 36),
    targetOuterMat
  );
  targetOuter.rotation.x = Math.PI / 2;
  targetGroup.add(targetOuter);

  const targetInnerMat = new THREE.MeshBasicMaterial({
    color: 0xfda4af,
    transparent: true,
    opacity: 0.85
  });
  const targetInner = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.07, 8, 24), targetInnerMat);
  targetInner.rotation.x = Math.PI / 2;
  targetGroup.add(targetInner);

  const targetDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0xfb7185 })
  );
  targetDot.position.y = 0.06;
  targetGroup.add(targetDot);

  // --- Toggleable Dotted Predictive Arc Preview ---
  const PREVIEW_COUNT = 28;
  const previewPos = new Float32Array(PREVIEW_COUNT * 3);
  const previewGeo = new THREE.BufferGeometry();
  previewGeo.setAttribute('position', new THREE.BufferAttribute(previewPos, 3));
  const previewMat = new THREE.PointsMaterial({
    color: 0x38bdf8,
    size: 0.24,
    transparent: true,
    opacity: 0.72
  });
  const previewArc = new THREE.Points(previewGeo, previewMat);
  scene.add(previewArc);

  // --- Glowing Apex Marker (Vy = 0!) ---
  const apexGroup = new THREE.Group();
  const apexCoreMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.85
  });
  const apexDiamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), apexCoreMat);
  apexGroup.add(apexDiamond);
  const apexRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.52, 0.045, 8, 24),
    new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.65 })
  );
  apexRing.rotation.x = Math.PI / 2;
  apexGroup.add(apexRing);
  scene.add(apexGroup);

  // --- Live Flight Trail Line ---
  const MAX_TRAIL_PTS = 120;
  const trailPositions = new Float32Array(MAX_TRAIL_PTS * 3);
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
  trailGeo.setDrawRange(0, 0);
  const trailLine = new THREE.Line(
    trailGeo,
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.95 })
  );
  scene.add(trailLine);

  // Simulation state
  let ang = 45;
  let spd = 14.0;
  let showPreview = true;
  let flying = false;
  let tFlight = 0;
  let vx = 0;
  let vy0 = 0;
  let tTotal = 0;
  let tApex = 0;
  let apexReached = false;
  let trailCount = 0;
  let missionDone = false;
  let lastLandSummary = '';

  function getPredictedMetrics() {
    const rad = (ang * Math.PI) / 180;
    const pVx = spd * Math.cos(rad);
    const pVy0 = spd * Math.sin(rad);
    const pT = (2 * pVy0) / g;
    const pRange = pVx * pT; // = spd^2 * sin(2*ang) / g exact
    const pApexT = pVy0 / g;
    const pApexY = LAUNCH_Y + (pVy0 * pVy0) / (2 * g);
    const pApexX = LAUNCH_X + pVx * pApexT;
    return { pVx, pVy0, pT, pRange, pApexT, pApexX, pApexY };
  }

  function updatePreviewGeometry() {
    const { pVx, pVy0, pT, pApexX, pApexY } = getPredictedMetrics();
    const attr = previewGeo.attributes.position;
    for (let i = 0; i < PREVIEW_COUNT; i++) {
      const frac = (i + 1) / PREVIEW_COUNT;
      const ti = frac * pT;
      const px = LAUNCH_X + pVx * ti;
      const py = LAUNCH_Y + Math.max(0, pVy0 * ti - 0.5 * g * ti * ti);
      attr.setXYZ(i, px, py, 0);
    }
    attr.needsUpdate = true;
    previewArc.visible = showPreview;

    if (!flying) {
      apexGroup.position.set(pApexX, pApexY, 0);
      apexGroup.visible = showPreview;
      apexCoreMat.opacity = 0.45;
      apexGroup.scale.setScalar(0.85);
    }
  }

  // Build static HUD pills
  hudEl.innerHTML = `
    <span data-hud="status" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-coralPop">Target: 15.0 m</span>
    <span data-hud="vx" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-skyPop">Vx: 9.9 m/s</span>
    <span data-hud="vy" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar">Vy: 9.9 m/s</span>
    <span data-hud="rng" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-slate-200">Range: 20.0 m</span>
  `;
  const hudStatus = hudEl.querySelector('[data-hud="status"]');
  const hudVx = hudEl.querySelector('[data-hud="vx"]');
  const hudVy = hudEl.querySelector('[data-hud="vy"]');
  const hudRng = hudEl.querySelector('[data-hud="rng"]');

  // Build controls deck
  controlsEl.innerHTML = `
    <div class="grid grid-cols-2 gap-3">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-slate-300 font-semibold">Launch Angle</span>
          <span data-ctrl="aVal" class="font-mono tabular-nums font-bold text-skyPop">45°</span>
        </div>
        <input data-ctrl="aRng" type="range" min="15" max="75" step="1" value="45" aria-label="Launch Angle" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-slate-300 font-semibold">Launch Speed</span>
          <span data-ctrl="sVal" class="font-mono tabular-nums font-bold text-goldStar">14.0 m/s</span>
        </div>
        <input data-ctrl="sRng" type="range" min="8" max="18" step="0.5" value="14" aria-label="Launch Speed" />
      </div>
    </div>
    <div class="flex items-center gap-2">
      <button type="button" data-ctrl="fireBtn" class="btn-game btn-cyan flex-1 py-2.5 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-1.5">
        <i data-lucide="rocket" class="w-4 h-4"></i>
        <span>FIRE CANNON</span>
      </button>
      <button type="button" data-ctrl="arcBtn" class="btn-game btn-slate py-2.5 px-3.5 rounded-xl font-display font-bold text-xs inline-flex items-center justify-center gap-1.5 border border-skyPop/40 text-skyPop">
        <i data-lucide="eye" class="w-3.5 h-3.5"></i>
        <span data-ctrl="arcLbl">Arc</span>
      </button>
    </div>
  `;
  refreshIcons(controlsEl);

  const aRng = controlsEl.querySelector('[data-ctrl="aRng"]');
  const sRng = controlsEl.querySelector('[data-ctrl="sRng"]');
  const aVal = controlsEl.querySelector('[data-ctrl="aVal"]');
  const sVal = controlsEl.querySelector('[data-ctrl="sVal"]');
  const fireBtn = controlsEl.querySelector('[data-ctrl="fireBtn"]');
  const arcBtn = controlsEl.querySelector('[data-ctrl="arcBtn"]');

  let lastVxStr = '';
  let lastVyStr = '';
  let lastRngStr = '';

  function setHudReadouts(vxVal, vyVal, rngVal, isApexNow) {
    const vxStr = `Vx: ${vxVal.toFixed(1)} m/s`;
    if (vxStr !== lastVxStr) {
      lastVxStr = vxStr;
      hudVx.textContent = vxStr;
    }
    const vyStr = isApexNow ? 'Vy: 0.0 (Apex!)' : `Vy: ${vyVal.toFixed(1)} m/s`;
    if (vyStr !== lastVyStr) {
      lastVyStr = vyStr;
      hudVy.textContent = vyStr;
      hudVy.className = isApexNow
        ? 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/50 text-xs font-mono tabular-nums font-bold text-goldStar'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar';
    }
    const rngStr = `Range: ${rngVal.toFixed(1)} m`;
    if (rngStr !== lastRngStr) {
      lastRngStr = rngStr;
      hudRng.textContent = rngStr;
    }
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { pVx, pVy0, pRange } = getPredictedMetrics();
    onLiveStateChange(
      `Level 3 Projectile Launchpad: Target is ${TARGET_DIST.toFixed(1)} m away. Angle=${ang}°, Speed=${spd.toFixed(1)} m/s (Vx=${pVx.toFixed(1)} m/s, Vy0=${pVy0.toFixed(1)} m/s, predicted Range=${pRange.toFixed(1)} m). Preview=${showPreview ? 'ON' : 'OFF'}.${lastLandSummary ? ' ' + lastLandSummary : ''}`
    );
  }

  function syncAim() {
    cannonPivot.rotation.z = (ang * Math.PI) / 180;
    aVal.textContent = `${ang}°`;
    sVal.textContent = `${spd.toFixed(1)} m/s`;
    updatePreviewGeometry();
    if (!flying) {
      const { pVx, pVy0, pRange } = getPredictedMetrics();
      setHudReadouts(pVx, pVy0, pRange, false);
    }
    reportLiveState();
  }

  function onAngleInput(e) {
    ang = parseInt(e.target.value, 10);
    SFX.tick();
    syncAim();
  }

  function onSpeedInput(e) {
    spd = parseFloat(e.target.value);
    SFX.tick();
    syncAim();
  }

  function onArcToggle() {
    showPreview = !showPreview;
    SFX.tap();
    arcBtn.className = showPreview
      ? 'btn-game btn-slate py-2.5 px-3.5 rounded-xl font-display font-bold text-xs inline-flex items-center justify-center gap-1.5 border border-skyPop/40 text-skyPop'
      : 'btn-game btn-slate py-2.5 px-3.5 rounded-xl font-display font-bold text-xs inline-flex items-center justify-center gap-1.5 border border-white/10 text-slate-400';
    arcBtn.innerHTML = `<i data-lucide="${showPreview ? 'eye' : 'eye-off'}" class="w-3.5 h-3.5"></i><span>Arc</span>`;
    refreshIcons(arcBtn);
    updatePreviewGeometry();
    reportLiveState();
  }

  function onFire() {
    SFX.launch();
    const { pVx, pVy0, pT, pApexT, pApexX, pApexY } = getPredictedMetrics();
    vx = pVx;
    vy0 = pVy0;
    tTotal = pT;
    tApex = pApexT;
    tFlight = 0;
    apexReached = false;
    flying = true;
    trailCount = 0;

    ball.position.set(LAUNCH_X, LAUNCH_Y, 0);
    trailPositions[0] = LAUNCH_X;
    trailPositions[1] = LAUNCH_Y;
    trailPositions[2] = 0;
    trailCount = 1;
    trailGeo.setDrawRange(0, 1);
    trailGeo.attributes.position.needsUpdate = true;

    apexGroup.position.set(pApexX, pApexY, 0);
    apexGroup.visible = false;

    hudStatus.textContent = 'In Flight...';
    hudStatus.className =
      'px-2.5 py-1 rounded-lg bg-skyPop/20 border border-skyPop/40 text-xs font-mono tabular-nums font-bold text-skyPop';
    reportLiveState();
  }

  aRng.addEventListener('input', onAngleInput);
  sRng.addEventListener('input', onSpeedInput);
  arcBtn.addEventListener('click', onArcToggle);
  fireBtn.addEventListener('click', onFire);

  syncAim();

  lab.startLoop((dt, elapsed) => {
    // Gentle rotation on the apex marker & pulse on target
    apexDiamond.rotation.y += 1.6 * dt;
    apexRing.rotation.z -= 1.2 * dt;
    if (missionDone) {
      const pulse = 1 + Math.sin(elapsed * 5.5) * 0.07;
      targetGroup.scale.setScalar(pulse);
    }

    if (!flying) return;

    // Real-time 1x physical flight speed (exact t in seconds)
    tFlight += dt;

    if (tFlight >= tTotal) {
      flying = false;
      tFlight = tTotal;
      const landDist = vx * tTotal;
      const landX = LAUNCH_X + landDist;
      ball.position.set(landX, LAUNCH_Y, 0);

      if (trailCount < MAX_TRAIL_PTS) {
        const idx3 = trailCount * 3;
        trailPositions[idx3] = landX;
        trailPositions[idx3 + 1] = LAUNCH_Y;
        trailPositions[idx3 + 2] = 0;
        trailCount++;
        trailGeo.setDrawRange(0, trailCount);
        trailGeo.attributes.position.needsUpdate = true;
      }

      setHudReadouts(vx, -vy0, landDist, false);
      const diff = landX - TARGET_X;

      if (Math.abs(diff) <= TARGET_RADIUS) {
        targetOuterMat.color.setHex(0x34d399);
        targetInnerMat.color.setHex(0x6ee7b7);
        targetDot.material.color.setHex(0x34d399);
        hudStatus.textContent = `BULLSEYE! (${landDist.toFixed(1)} m)`;
        hudStatus.className =
          'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop';
        lastLandSummary = `Last shot landed at ${landDist.toFixed(1)} m — BULLSEYE inside the 15.0 m target ring!`;
        SFX.correct();
        if (!missionDone) {
          missionDone = true;
          if (typeof onMissionComplete === 'function') {
            onMissionComplete('Parabolic Bullseye');
          }
        }
      } else {
        SFX.impact();
        const absDiff = Math.abs(diff).toFixed(1);
        const hint = diff < 0 ? `Short by ${absDiff} m` : `Overshot by ${absDiff} m`;
        hudStatus.textContent = `${hint} (${landDist.toFixed(1)} m)`;
        hudStatus.className =
          'px-2.5 py-1 rounded-lg bg-night/90 border border-goldStar/40 text-xs font-mono tabular-nums font-bold text-goldStar';
        lastLandSummary = `Last shot landed at ${landDist.toFixed(1)} m (${hint} of the 15.0 m target).`;
      }
      reportLiveState();
      return;
    }

    const curDist = vx * tFlight;
    const curX = LAUNCH_X + curDist;
    const curY = LAUNCH_Y + Math.max(0, vy0 * tFlight - 0.5 * g * tFlight * tFlight);
    const curVy = vy0 - g * tFlight;
    ball.position.set(curX, curY, 0);

    // Pop in bright glowing Apex Marker once projectile passes Vy = 0
    if (!apexReached && tFlight >= tApex) {
      apexReached = true;
      apexGroup.visible = true;
      apexCoreMat.opacity = 1;
      apexGroup.scale.setScalar(1.2);
      SFX.tick();
    }

    // Record flight trail point cleanly
    if (trailCount < MAX_TRAIL_PTS) {
      const prevIdx = (trailCount - 1) * 3;
      const dx = curX - trailPositions[prevIdx];
      const dy = curY - trailPositions[prevIdx + 1];
      if (dx * dx + dy * dy > 0.08) {
        const idx3 = trailCount * 3;
        trailPositions[idx3] = curX;
        trailPositions[idx3 + 1] = curY;
        trailPositions[idx3 + 2] = 0;
        trailCount++;
        trailGeo.setDrawRange(0, trailCount);
        trailGeo.attributes.position.needsUpdate = true;
      }
    }

    const nearApex = Math.abs(curVy) < 1.1;
    setHudReadouts(vx, curVy, curDist, nearApex);
  });

  function dispose() {
    aRng.removeEventListener('input', onAngleInput);
    sRng.removeEventListener('input', onSpeedInput);
    arcBtn.removeEventListener('click', onArcToggle);
    fireBtn.removeEventListener('click', onFire);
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
