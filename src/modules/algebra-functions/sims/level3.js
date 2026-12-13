import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.8,
    theta: 0.22,
    phi: 1.2,
    target: new THREE.Vector3(0, 0.5, 0),
    minRadius: 7,
    maxRadius: 24
  });

  function toWX(mx) {
    return mx - 2;
  }
  function toWY(my) {
    return my - 2.5;
  }

  // --- 3D Coordinate Grid (x: -2..6, y: -1..7) ---
  const gridPts = [];
  for (let x = -2; x <= 6; x++) {
    gridPts.push(toWX(x), toWY(-1), -0.08, toWX(x), toWY(7), -0.08);
  }
  for (let y = -1; y <= 7; y++) {
    gridPts.push(toWX(-2), toWY(y), -0.08, toWX(6), toWY(y), -0.08);
  }
  const gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPts, 3));
  scene.add(
    new THREE.LineSegments(
      gridGeo,
      new THREE.LineBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.65 })
    )
  );

  // Axes
  const xAxis = new THREE.Mesh(
    new THREE.BoxGeometry(8.4, 0.07, 0.07),
    new THREE.MeshStandardMaterial({ color: 0x64748b, emissive: 0x334155, emissiveIntensity: 0.4 })
  );
  xAxis.position.set(toWX(2), toWY(0), -0.03);
  scene.add(xAxis);

  const yAxis = new THREE.Mesh(
    new THREE.BoxGeometry(0.07, 8.4, 0.07),
    new THREE.MeshStandardMaterial({ color: 0x64748b, emissive: 0x334155, emissiveIntensity: 0.4 })
  );
  yAxis.position.set(toWX(0), toWY(3), -0.03);
  scene.add(yAxis);

  // --- Rendezvous Target Beacon at (2, 3) ---
  const targetGroup = new THREE.Group();
  targetGroup.position.set(toWX(2), toWY(3), 0.05);
  scene.add(targetGroup);

  const targetMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.6,
    roughness: 0.25
  });
  const targetCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), targetMat);
  targetGroup.add(targetCore);

  const targetRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.48, 0.045, 8, 22),
    new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.85 })
  );
  targetGroup.add(targetRing);

  // --- Dual Laser Beams (Line A: Cyan, Line B: Coral) ---
  const beamAMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.65,
    roughness: 0.2
  });
  const beamA = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 10), beamAMat);
  scene.add(beamA);

  const beamBMat = new THREE.MeshStandardMaterial({
    color: 0xfb7185,
    emissive: 0xe11d48,
    emissiveIntensity: 0.65,
    roughness: 0.2
  });
  const beamB = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 10), beamBMat);
  scene.add(beamB);

  // Live Intersection Orb
  const interMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.75,
    roughness: 0.2
  });
  const interOrb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), interMat);
  scene.add(interOrb);

  // --- State ---
  let m1 = 1.0;
  let b1 = 0.0;
  let m2 = -1.0;
  let b2 = 4.0;
  let missionDone = false;

  function computeIntersection() {
    if (Math.abs(m1 - m2) < 0.001) return null;
    const ix = (b2 - b1) / (m1 - m2);
    const iy = m1 * ix + b1;
    return { x: ix, y: iy };
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="inter" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-mintPop">Cross: (2.0, 2.0)</span>
    <span data-hud="eqA" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-skyPop">A: y = 1x + 0</span>
    <span data-hud="eqB" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-coralPop">B: y = -1x + 4</span>
  `;
  const hudInter = hudEl.querySelector('[data-hud="inter"]');
  const hudEqA = hudEl.querySelector('[data-hud="eqA"]');
  const hudEqB = hudEl.querySelector('[data-hud="eqB"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2">
      <div class="grid grid-cols-2 gap-2.5">
        <div>
          <div class="flex justify-between text-[11px] mb-0.5">
            <span class="text-skyPop font-semibold">Line A Slope (m₁)</span>
            <span data-ctrl="m1Val" class="font-mono tabular-nums font-bold text-skyPop">1.0</span>
          </div>
          <input data-ctrl="m1Rng" type="range" min="-2" max="2.5" step="0.5" value="1" aria-label="Line A Slope" />
        </div>
        <div>
          <div class="flex justify-between text-[11px] mb-0.5">
            <span class="text-skyPop font-semibold">Line A Intercept (b₁)</span>
            <span data-ctrl="b1Val" class="font-mono tabular-nums font-bold text-skyPop">0.0</span>
          </div>
          <input data-ctrl="b1Rng" type="range" min="-2" max="6" step="0.5" value="0" aria-label="Line A Intercept" />
        </div>
      </div>
      <div class="grid grid-cols-2 gap-2.5">
        <div>
          <div class="flex justify-between text-[11px] mb-0.5">
            <span class="text-coralPop font-semibold">Line B Slope (m₂)</span>
            <span data-ctrl="m2Val" class="font-mono tabular-nums font-bold text-coralPop">-1.0</span>
          </div>
          <input data-ctrl="m2Rng" type="range" min="-2.5" max="2" step="0.5" value="-1" aria-label="Line B Slope" />
        </div>
        <div>
          <div class="flex justify-between text-[11px] mb-0.5">
            <span class="text-coralPop font-semibold">Line B Intercept (b₂)</span>
            <span data-ctrl="b2Val" class="font-mono tabular-nums font-bold text-coralPop">4.0</span>
          </div>
          <input data-ctrl="b2Rng" type="range" min="0" max="8" step="0.5" value="4" aria-label="Line B Intercept" />
        </div>
      </div>
      <div class="flex items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-slate-400">Goal: Intersect both lasers at <strong class="text-goldStar">(2, 3)</strong></span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const m1Rng = controlsEl.querySelector('[data-ctrl="m1Rng"]');
  const b1Rng = controlsEl.querySelector('[data-ctrl="b1Rng"]');
  const m2Rng = controlsEl.querySelector('[data-ctrl="m2Rng"]');
  const b2Rng = controlsEl.querySelector('[data-ctrl="b2Rng"]');
  const m1Val = controlsEl.querySelector('[data-ctrl="m1Val"]');
  const b1Val = controlsEl.querySelector('[data-ctrl="b1Val"]');
  const m2Val = controlsEl.querySelector('[data-ctrl="m2Val"]');
  const b2Val = controlsEl.querySelector('[data-ctrl="b2Val"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function fmtLine(label, m, b) {
    const ms = m.toFixed(1).replace(/\.0$/, '');
    const bs = Math.abs(b).toFixed(1).replace(/\.0$/, '');
    const sign = b >= 0 ? '+' : '−';
    return `${label}: y = ${ms}x ${sign} ${bs}`;
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const pt = computeIntersection();
    const interTxt = pt ? `(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})` : 'Parallel (No Solution)';
    onLiveStateChange(
      `Algebra Level 3 (Systems of Equations): ${fmtLine('A', m1, b1)}, ${fmtLine('B', m2, b2)}, Intersection=${interTxt}, Target=(2, 3).`
    );
  }

  function onM1(e) { m1 = parseFloat(e.target.value); m1Val.textContent = m1.toFixed(1); SFX.tick(); reportLiveState(); }
  function onB1(e) { b1 = parseFloat(e.target.value); b1Val.textContent = b1.toFixed(1); SFX.tick(); reportLiveState(); }
  function onM2(e) { m2 = parseFloat(e.target.value); m2Val.textContent = m2.toFixed(1); SFX.tick(); reportLiveState(); }
  function onB2(e) { b2 = parseFloat(e.target.value); b2Val.textContent = b2.toFixed(1); SFX.tick(); reportLiveState(); }

  function onReset() {
    SFX.tap();
    m1 = 1.0; b1 = 0.0; m2 = -1.0; b2 = 4.0;
    m1Rng.value = '1'; b1Rng.value = '0'; m2Rng.value = '-1'; b2Rng.value = '4';
    m1Val.textContent = '1.0'; b1Val.textContent = '0.0'; m2Val.textContent = '-1.0'; b2Val.textContent = '4.0';
    reportLiveState();
  }

  m1Rng.addEventListener('input', onM1);
  b1Rng.addEventListener('input', onB1);
  m2Rng.addEventListener('input', onM2);
  b2Rng.addEventListener('input', onB2);
  rstBtn.addEventListener('click', onReset);
  reportLiveState();

  const pA = new THREE.Vector3();
  const pB = new THREE.Vector3();
  const dirV = new THREE.Vector3();
  const upV = new THREE.Vector3(0, 1, 0);
  const colGold = new THREE.Color(0xfbbf24);
  const colMint = new THREE.Color(0x34d399);

  function positionBeam(mesh, m, b, zOff) {
    const x1 = -2;
    const x2 = 6;
    pA.set(toWX(x1), toWY(m * x1 + b), zOff);
    pB.set(toWX(x2), toWY(m * x2 + b), zOff);
    dirV.subVectors(pB, pA);
    const len = dirV.length();
    mesh.position.copy(pA).addScaledVector(dirV, 0.5);
    mesh.scale.set(1, len, 1);
    mesh.quaternion.setFromUnitVectors(upV, dirV.clone().normalize());
  }

  let lastInterStr = '';
  let lastAStr = '';
  let lastBStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);
    positionBeam(beamA, m1, b1, 0.02);
    positionBeam(beamB, m2, b2, 0.08);

    const pt = computeIntersection();
    const locked = !!(pt && Math.abs(pt.x - 2) < 0.05 && Math.abs(pt.y - 3) < 0.05);

    if (pt && pt.x >= -3 && pt.x <= 7 && pt.y >= -2 && pt.y <= 8) {
      interOrb.visible = true;
      interOrb.position.set(toWX(pt.x), toWY(pt.y), 0.14);
      interOrb.scale.setScalar(locked ? 1.35 + Math.sin(elapsed * 6) * 0.12 : 0.95);
    } else {
      interOrb.visible = false;
    }

    targetCore.rotation.y = elapsed * (locked ? 2.8 : 1.1);
    targetRing.rotation.z = -elapsed * (locked ? 2.4 : 0.8);
    targetMat.color.lerp(locked ? colMint : colGold, smooth);

    if (!missionDone && locked) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Systems Strategist');
      }
      reportLiveState();
    }

    const iStr = pt ? `Cross: (${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})` : 'Parallel: None';
    if (iStr !== lastInterStr) {
      lastInterStr = iStr;
      hudInter.textContent = iStr;
      hudInter.className = locked
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
        : pt
          ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar'
          : 'px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono font-bold text-coralPop';
    }

    const aStr = fmtLine('A', m1, b1);
    if (aStr !== lastAStr) { lastAStr = aStr; hudEqA.textContent = aStr; }
    const bStr = fmtLine('B', m2, b2);
    if (bStr !== lastBStr) { lastBStr = bStr; hudEqB.textContent = bStr; }
  });

  function dispose() {
    m1Rng.removeEventListener('input', onM1);
    b1Rng.removeEventListener('input', onB1);
    m2Rng.removeEventListener('input', onM2);
    b2Rng.removeEventListener('input', onB2);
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
