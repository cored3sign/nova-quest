import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.0,
    theta: 0.45,
    phi: 1.05,
    target: new THREE.Vector3(0, 0.9, 0),
    minRadius: 6.5,
    maxRadius: 21
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // Loss surface function L(x, z) = 0.24 * (x^2 + z^2)
  function lossAt(x, z) {
    return 0.24 * (x * x + z * z);
  }

  function gradAt(x, z) {
    return { gx: 0.48 * x, gz: 0.48 * z };
  }

  // --- Lightweight 3D Loss Valley Surface (Ring Contours + Radial Ribs) ---
  const valleyGroup = new THREE.Group();
  scene.add(valleyGroup);

  const ringRadii = [0.65, 1.4, 2.2, 3.0, 3.7];
  for (let i = 0; i < ringRadii.length; i++) {
    const r = ringRadii[i];
    const y = lossAt(r, 0) + 0.12;
    const isMin = i === 0;
    const ringMat = new THREE.MeshStandardMaterial({
      color: isMin ? 0x34d399 : 0x38bdf8,
      emissive: isMin ? 0x059669 : 0x0c4a6e,
      emissiveIntensity: isMin ? 0.65 : 0.28,
      roughness: 0.35
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, isMin ? 0.07 : 0.045, 8, 28), ringMat);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.y = y;
    valleyGroup.add(ring);
  }

  // Radial contour ribs for clear 3D bowl depth
  const ribLineMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 });
  for (let a = 0; a < 8; a++) {
    const ang = (a / 8) * Math.PI * 2;
    const pts = [];
    for (let s = 0; s <= 12; s++) {
      const r = (s / 12) * 3.7;
      const x = Math.cos(ang) * r;
      const z = Math.sin(ang) * r;
      pts.push(new THREE.Vector3(x, lossAt(x, z) + 0.12, z));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    valleyGroup.add(new THREE.Line(geo, ribLineMat));
  }

  // Emerald Target Beacon at (0, 0)
  const minBeacon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.26, 0.35, 14),
    new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.7 })
  );
  minBeacon.position.set(0, 0.2, 0);
  scene.add(minBeacon);

  // Optimizer Sphere
  const ballMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xb45309,
    emissiveIntensity: 0.55,
    roughness: 0.22,
    metalness: 0.35
  });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), ballMat);
  scene.add(ball);

  // Trail markers (up to 10 recent positions)
  const trailMeshes = [];
  const trailMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.5 });
  for (let i = 0; i < 10; i++) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), trailMat);
    dot.visible = false;
    scene.add(dot);
    trailMeshes.push(dot);
  }

  // --- Gradient Descent State ---
  let posX = 2.8;
  let posZ = 1.9;
  let visX = posX;
  let visZ = posZ;
  let lr = 0.65;
  let steps = 0;
  let overshot = false;
  let missionDone = false;
  const trail = [];

  function currentLoss() {
    return lossAt(posX, posZ);
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="loss" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Loss: 2.75</span>
    <span data-hud="lr" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-skyPop">LR: 0.65</span>
    <span data-hud="state" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-mintPop">Goal: Loss &lt; 0.08</span>
  `;
  const hudLoss = hudEl.querySelector('[data-hud="loss"]');
  const hudLr = hudEl.querySelector('[data-hud="lr"]');
  const hudState = hudEl.querySelector('[data-hud="state"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2">
      <label class="block space-y-1 text-xs">
        <div class="flex justify-between font-mono text-slate-300">
          <span>Learning Rate (α)</span>
          <span data-val="lr" class="text-skyPop font-bold">0.65</span>
        </div>
        <input data-ctrl="slLr" type="range" min="0.10" max="4.50" step="0.05" value="0.65" class="w-full accent-skyPop" />
      </label>
      <div class="flex items-center gap-2">
        <button type="button" data-ctrl="stepBtn" class="btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="trending-down" class="w-3.5 h-3.5"></i>
          <span>Train Step</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div class="text-[11px] text-slate-400" data-ctrl="hint">Tune Learning Rate (try 1.0–2.0) and tap Train Step to descend smoothly!</div>
    </div>
  `;
  refreshIcons(controlsEl);

  const slLr = controlsEl.querySelector('[data-ctrl="slLr"]');
  const valLr = controlsEl.querySelector('[data-val="lr"]');
  const stepBtn = controlsEl.querySelector('[data-ctrl="stepBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `CS Level 8 (Gradient Descent): LR=${lr.toFixed(2)}, Loss=${currentLoss().toFixed(3)}, Steps=${steps}, Overshot=${overshot ? 'YES' : 'NO'}.`
    );
  }

  function syncUI() {
    const loss = currentLoss();
    valLr.textContent = lr.toFixed(2);
    hudLoss.textContent = `Loss: ${loss.toFixed(2)}`;
    hudLr.textContent = `LR: ${lr.toFixed(2)}`;
    const converged = loss < 0.08;
    hudState.textContent = overshot ? 'Overshooting!' : converged ? 'Minimum Reached!' : 'Goal: Loss < 0.08';
    hudState.className = overshot
      ? 'px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono font-bold text-coralPop'
      : converged
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-mintPop';
  }

  function onLrChange() {
    lr = Number(slLr.value);
    overshot = false;
    syncUI();
    reportLiveState();
  }

  function onTrainStep() {
    trail.push({ x: posX, z: posZ });
    if (trail.length > 10) trail.shift();

    const prevLoss = currentLoss();
    const { gx, gz } = gradAt(posX, posZ);
    const nextX = Math.max(-3.6, Math.min(3.6, posX - lr * gx));
    const nextZ = Math.max(-3.6, Math.min(3.6, posZ - lr * gz));
    posX = nextX;
    posZ = nextZ;
    steps += 1;

    const newLoss = currentLoss();
    if (newLoss >= prevLoss && prevLoss > 0.08) {
      overshot = true;
      SFX.locked();
      hintEl.textContent = 'Overshot the valley! Lower the Learning Rate (try ~1.2–1.8) for smooth descent.';
    } else if (newLoss < 0.08) {
      overshot = false;
      hintEl.textContent = `Converged to minimum loss (${newLoss.toFixed(3)}) in ${steps} steps!`;
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Gradient Pilot');
        }
      } else {
        SFX.tap();
      }
    } else {
      overshot = false;
      SFX.tap();
      hintEl.textContent = `Step ${steps}: Loss dropped ${prevLoss.toFixed(2)} → ${newLoss.toFixed(2)}. Keep stepping!`;
    }

    syncUI();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    posX = 2.8;
    posZ = 1.9;
    visX = posX;
    visZ = posZ;
    steps = 0;
    overshot = false;
    trail.length = 0;
    hintEl.textContent = 'Tune Learning Rate (try 1.0–2.0) and tap Train Step to descend smoothly!';
    syncUI();
    reportLiveState();
  }

  slLr.addEventListener('input', onLrChange);
  stepBtn.addEventListener('click', onTrainStep);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  const colGold = new THREE.Color(0xfbbf24);
  const colMint = new THREE.Color(0x34d399);
  const colCoral = new THREE.Color(0xfb7185);

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-10 * dt);
    visX += (posX - visX) * smooth;
    visZ += (posZ - visZ) * smooth;

    const y = lossAt(visX, visZ) + 0.44;
    ball.position.set(visX, y, visZ);

    const converged = currentLoss() < 0.08;
    ballMat.color.lerp(overshot ? colCoral : converged ? colMint : colGold, smooth);
    ball.scale.setScalar(converged ? 1.08 + Math.sin(elapsed * 5) * 0.07 : 1.0);

    for (let i = 0; i < trailMeshes.length; i++) {
      const m = trailMeshes[i];
      if (i < trail.length) {
        const pt = trail[i];
        m.visible = true;
        m.position.set(pt.x, lossAt(pt.x, pt.z) + 0.22, pt.z);
      } else {
        m.visible = false;
      }
    }
  });

  function dispose() {
    slLr.removeEventListener('input', onLrChange);
    stepBtn.removeEventListener('click', onTrainStep);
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
