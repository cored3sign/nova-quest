import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.6,
    theta: 0.35,
    phi: 1.02,
    target: new THREE.Vector3(0, 0.8, 0),
    minRadius: 7,
    maxRadius: 23
  });

  // --- Circular Attention Stage ---
  const arenaDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(5.2, 5.4, 0.22, 28),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8, metalness: 0.2 })
  );
  arenaDisc.position.y = -0.11;
  scene.add(arenaDisc);

  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(5.2, 0.08, 10, 40),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.3
    })
  );
  outerRing.rotation.x = Math.PI / 2;
  outerRing.position.y = 0.05;
  scene.add(outerRing);

  // --- Overhead Spotlight Emitter & Translucent Focus Cone ---
  const emitter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.58, 0.45, 16),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.4
    })
  );
  emitter.position.set(0, 5.2, 0);
  scene.add(emitter);

  const beamMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.32,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    roughness: 0.2
  });
  const beamCone = new THREE.Mesh(new THREE.ConeGeometry(2.4, 5.1, 20, 1, true), beamMat);
  beamCone.position.set(0, 2.55, 0);
  scene.add(beamCone);

  const spotRingMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.65,
    roughness: 0.2
  });
  const spotRing = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.06, 10, 36), spotRingMat);
  spotRing.rotation.x = Math.PI / 2;
  spotRing.position.y = 0.08;
  scene.add(spotRing);

  // --- Orbiting Distractors (18 nodes) ---
  const DISTRACTOR_COUNT = 18;
  const distractors = [];
  const dGeoSphere = new THREE.SphereGeometry(0.28, 12, 10);
  const dGeoBox = new THREE.BoxGeometry(0.42, 0.42, 0.42);
  const dMatBlue = new THREE.MeshStandardMaterial({
    color: 0x6366f1,
    emissive: 0x3730a3,
    emissiveIntensity: 0.3,
    roughness: 0.4
  });
  const dMatViolet = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    emissive: 0x6b21a8,
    emissiveIntensity: 0.3,
    roughness: 0.4
  });

  for (let i = 0; i < DISTRACTOR_COUNT; i++) {
    const mesh = new THREE.Mesh(
      i % 2 === 0 ? dGeoSphere : dGeoBox,
      i % 2 === 0 ? dMatBlue : dMatViolet
    );
    const orbitR = 1.15 + (i % 5) * 0.78;
    const speed = (i % 2 === 0 ? 1 : -1) * (0.55 + (i % 4) * 0.24);
    const phase = (i / DISTRACTOR_COUNT) * Math.PI * 2;
    const baseY = 0.55 + (i % 3) * 0.45;
    scene.add(mesh);
    distractors.push({ mesh, orbitR, speed, phase, baseY });
  }

  // --- Hidden Salient Anomaly (Golden-Coral Octahedron + Lock Ring) ---
  const anomalyGroup = new THREE.Group();
  scene.add(anomalyGroup);

  const anomalyMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.08,
    roughness: 0.25,
    metalness: 0.35
  });
  const anomalyMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.44, 0), anomalyMat);
  anomalyGroup.add(anomalyMesh);

  const lockRingMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.0
  });
  const lockRing = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.06, 10, 28), lockRingMat);
  lockRing.rotation.x = Math.PI / 2;
  anomalyGroup.add(lockRing);

  // --- Simulation State ---
  let beamWidth = 85; // 15..100 (optimal 35..60)
  let distractorLoad = 85; // 10..100 (optimal <= 45)
  let anomalySpotted = false;
  let missionDone = false;

  const colDim = new THREE.Color(0x475569);
  const colAnomaly = new THREE.Color(0xfbbf24);
  const colLocked = new THREE.Color(0x34d399);

  function evaluateAttention() {
    // Beam width sweet spot: centered at 48 (too narrow misses anomaly; too wide dilutes spotlight)
    const beamDist = Math.abs(beamWidth - 48);
    const beamScore = Math.max(0, 1 - beamDist / 42);
    const loadPenalty = distractorLoad / 100;
    const visibility = Math.round(
      Math.max(5, Math.min(100, (beamScore * 0.65 + (1 - loadPenalty) * 0.55) * 100 - 12))
    );
    const canSpot = visibility >= 72;
    return { visibility, canSpot };
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="vis" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-coralPop">Signal Clarity: 18%</span>
    <span data-hud="load" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar">Distractors: 15</span>
    <span data-hud="state" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">Anomaly Hidden</span>
  `;
  const hudVis = hudEl.querySelector('[data-hud="vis"]');
  const hudLoad = hudEl.querySelector('[data-hud="load"]');
  const hudState = hudEl.querySelector('[data-hud="state"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="focus" class="w-3.5 h-3.5"></i>Focus Beam Width
          </span>
          <span data-ctrl="beamVal" class="font-mono tabular-nums font-bold text-skyPop">85%</span>
        </div>
        <input data-ctrl="beamRng" type="range" min="15" max="100" step="5" value="85" aria-label="Focus Beam Width" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-coralPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>Distractor Load
          </span>
          <span data-ctrl="distVal" class="font-mono tabular-nums font-bold text-coralPop">85%</span>
        </div>
        <input data-ctrl="distRng" type="range" min="10" max="100" step="5" value="85" aria-label="Distractor Load" />
      </div>
      <div class="flex flex-wrap items-center gap-2 pt-0.5">
        <button type="button" data-ctrl="spotBtn" class="btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="crosshair" class="w-3.5 h-3.5"></i>
          <span data-ctrl="spotLbl">Spot Anomaly (Tune First)</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
        <span>Inattentional blindness hides salient signals</span>
        <span class="inline-flex items-center gap-1 text-mintPop font-semibold">
          <i data-lucide="target" class="w-3 h-3"></i>Goal: Tune focus &amp; spot anomaly
        </span>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const beamRng = controlsEl.querySelector('[data-ctrl="beamRng"]');
  const distRng = controlsEl.querySelector('[data-ctrl="distRng"]');
  const beamVal = controlsEl.querySelector('[data-ctrl="beamVal"]');
  const distVal = controlsEl.querySelector('[data-ctrl="distVal"]');
  const spotBtn = controlsEl.querySelector('[data-ctrl="spotBtn"]');
  const spotLbl = controlsEl.querySelector('[data-ctrl="spotLbl"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function syncSpotButton() {
    const { canSpot } = evaluateAttention();
    if (anomalySpotted) {
      spotLbl.textContent = 'Anomaly Spotted!';
      spotBtn.className =
        'btn-game btn-mint flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5';
    } else if (canSpot) {
      spotLbl.textContent = 'Spot Anomaly Now!';
      spotBtn.className =
        'btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5';
    } else {
      spotLbl.textContent = 'Spot Anomaly (Need ≥72% Clarity)';
      spotBtn.className =
        'btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10';
    }
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { visibility, canSpot } = evaluateAttention();
    onLiveStateChange(
      `Psychology Lab 2 (Spotlight of Attention): Focus Beam Width=${beamWidth}%, Distractor Load=${distractorLoad}%, Signal Clarity=${visibility}%, Anomaly Ready=${canSpot ? 'YES' : 'NO'}, Spotted=${anomalySpotted ? 'YES' : 'NO'}.`
    );
  }

  function onBeamInput(e) {
    beamWidth = parseInt(e.target.value, 10);
    beamVal.textContent = `${beamWidth}%`;
    SFX.tick();
    syncSpotButton();
    reportLiveState();
  }

  function onDistInput(e) {
    distractorLoad = parseInt(e.target.value, 10);
    distVal.textContent = `${distractorLoad}%`;
    SFX.tick();
    syncSpotButton();
    reportLiveState();
  }

  function onSpotClick() {
    const { canSpot } = evaluateAttention();
    if (!canSpot && !anomalySpotted) {
      SFX.locked();
      return;
    }
    anomalySpotted = true;
    syncSpotButton();
    if (!missionDone) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Attention Master');
      }
    } else {
      SFX.tap();
    }
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    beamWidth = 85;
    distractorLoad = 85;
    anomalySpotted = false;
    beamRng.value = '85';
    distRng.value = '85';
    beamVal.textContent = '85%';
    distVal.textContent = '85%';
    syncSpotButton();
    reportLiveState();
  }

  beamRng.addEventListener('input', onBeamInput);
  distRng.addEventListener('input', onDistInput);
  spotBtn.addEventListener('click', onSpotClick);
  rstBtn.addEventListener('click', onReset);

  syncSpotButton();
  reportLiveState();

  let lastVisStr = '';
  let lastLoadStr = '';
  let lastStateStr = '';

  lab.startLoop((dt, elapsed) => {
    const { visibility, canSpot } = evaluateAttention();
    const smooth = 1 - Math.exp(-6 * dt);

    // Spotlight cone & floor ring scale with beamWidth
    const coneScale = 0.35 + (beamWidth / 100) * 1.45;
    beamCone.scale.x += (coneScale - beamCone.scale.x) * smooth;
    beamCone.scale.z += (coneScale - beamCone.scale.z) * smooth;
    spotRing.scale.x += (coneScale - spotRing.scale.x) * smooth;
    spotRing.scale.y += (coneScale - spotRing.scale.y) * smooth;

    const beamOpacity = 0.12 + (1 - beamWidth / 120) * 0.25;
    beamMat.opacity += (beamOpacity - beamMat.opacity) * smooth;

    // Active distractors based on distractorLoad
    const activeDistractors = Math.max(2, Math.round((distractorLoad / 100) * DISTRACTOR_COUNT));
    const speedBoost = 0.5 + (distractorLoad / 100) * 1.1;
    for (let i = 0; i < DISTRACTOR_COUNT; i++) {
      const d = distractors[i];
      d.mesh.visible = i < activeDistractors;
      if (d.mesh.visible) {
        const ang = d.phase + elapsed * d.speed * speedBoost;
        d.mesh.position.set(
          Math.cos(ang) * d.orbitR,
          d.baseY + Math.sin(elapsed * 2.2 + i) * 0.22,
          Math.sin(ang) * d.orbitR
        );
        d.mesh.rotation.y += dt * 1.4;
      }
    }

    // Hidden salient anomaly orbits at radius ~1.85 inside the sweet-spot beam
    const anomAng = elapsed * 0.65;
    anomalyGroup.position.set(
      Math.cos(anomAng) * 1.85,
      1.15 + Math.sin(elapsed * 2.5) * 0.24,
      Math.sin(anomAng) * 1.85
    );
    anomalyMesh.rotation.y = elapsed * 1.8;
    anomalyMesh.rotation.x = elapsed * 0.9;

    const visNorm = visibility / 100;
    const targetCol = anomalySpotted ? colLocked : canSpot ? colAnomaly : colDim;
    anomalyMat.color.lerp(targetCol, smooth);
    const targetEmI = anomalySpotted ? 0.95 : canSpot ? 0.72 + Math.sin(elapsed * 6) * 0.18 : 0.06 + visNorm * 0.25;
    anomalyMat.emissiveIntensity += (targetEmI - anomalyMat.emissiveIntensity) * smooth;

    const targetScale = anomalySpotted ? 1.28 : canSpot ? 1.12 : 0.75 + visNorm * 0.3;
    anomalyMesh.scale.setScalar(anomalyMesh.scale.x + (targetScale - anomalyMesh.scale.x) * smooth);

    const targetRingOp = anomalySpotted ? 0.95 : canSpot ? 0.55 : 0.0;
    lockRingMat.opacity += (targetRingOp - lockRingMat.opacity) * smooth;
    lockRing.rotation.z = elapsed * 2.2;

    // HUD updates
    const visStr = `Signal Clarity: ${visibility}%`;
    if (visStr !== lastVisStr) {
      lastVisStr = visStr;
      hudVis.textContent = visStr;
      hudVis.className = canSpot
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono tabular-nums font-bold text-mintPop'
        : visibility >= 45
          ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-coralPop';
    }

    const loadStr = `Distractors: ${activeDistractors}`;
    if (loadStr !== lastLoadStr) {
      lastLoadStr = loadStr;
      hudLoad.textContent = loadStr;
    }

    const stStr = anomalySpotted
      ? 'Anomaly Locked!'
      : canSpot
        ? 'Anomaly Visible!'
        : 'Anomaly Hidden';
    if (stStr !== lastStateStr) {
      lastStateStr = stStr;
      hudState.textContent = stStr;
      hudState.className = anomalySpotted
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : canSpot
          ? 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/50 text-xs font-mono font-bold text-goldStar'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';
    }
  });

  function dispose() {
    beamRng.removeEventListener('input', onBeamInput);
    distRng.removeEventListener('input', onDistInput);
    spotBtn.removeEventListener('click', onSpotClick);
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
