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
    theta: 0.25,
    phi: 1.24,
    target: new THREE.Vector3(0.4, 0.8, 0),
    minRadius: 7,
    maxRadius: 24
  });

  // Coordinate mapping: math (x, y) -> 3D (x - 2, y - 1, 0) so x in [-2..6], y in [-2..6] sits centered
  function toWorldX(mx) {
    return mx - 2;
  }
  function toWorldY(my) {
    return my - 1;
  }

  // --- 3D Glowing Coordinate Grid (vertical XY plane) ---
  const gridGroup = new THREE.Group();
  scene.add(gridGroup);

  const gridLinePts = [];
  for (let i = -2; i <= 6; i++) {
    gridLinePts.push(toWorldX(i), toWorldY(-2), -0.05, toWorldX(i), toWorldY(6), -0.05);
    gridLinePts.push(toWorldX(-2), toWorldY(i), -0.05, toWorldX(6), toWorldY(i), -0.05);
  }
  const gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridLinePts, 3));
  const gridLines = new THREE.LineSegments(
    gridGeo,
    new THREE.LineBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.65 })
  );
  gridGroup.add(gridLines);

  // X and Y axes
  const xAxisMesh = new THREE.Mesh(
    new THREE.BoxGeometry(8.4, 0.08, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.4 })
  );
  xAxisMesh.position.set(toWorldX(2), toWorldY(0), 0);
  scene.add(xAxisMesh);

  const yAxisMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 8.4, 0.08),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xb45309, emissiveIntensity: 0.4 })
  );
  yAxisMesh.position.set(toWorldX(0), toWorldY(2), 0);
  scene.add(yAxisMesh);

  // --- Target Beacons at (0, 1) and (4, 3) ---
  function createBeacon(mx, my) {
    const grp = new THREE.Group();
    grp.position.set(toWorldX(mx), toWorldY(my), 0);
    scene.add(grp);

    const mat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 0.55,
      roughness: 0.25
    });
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), mat);
    grp.add(orb);

    const ringMat = new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.75 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 8, 20), ringMat);
    grp.add(ring);

    // Support tower post behind beacon
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.09, 0.9, 8),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.4, roughness: 0.5 })
    );
    post.rotation.x = Math.PI / 2;
    post.position.z = -0.48;
    grp.add(post);

    return { grp, mat, ring, ringMat, mx, my };
  }

  const beacon1 = createBeacon(0, 1);
  const beacon2 = createBeacon(4, 3);

  // --- Ski-Lift Line Cable (Cylinder scaled & rotated between endpoints) ---
  const cableMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.55,
    roughness: 0.2
  });
  const cableMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1, 10), cableMat);
  scene.add(cableMesh);

  // Rise & Run Helper Bars (from x=0 to x=4)
  const runGeo = new THREE.BufferGeometry();
  runGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0], 3));
  const runLine = new THREE.Line(
    runGeo,
    new THREE.LineBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.85 })
  );
  scene.add(runLine);

  const riseGeo = new THREE.BufferGeometry();
  riseGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 1, 0], 3));
  const riseLine = new THREE.Line(
    riseGeo,
    new THREE.LineBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.85 })
  );
  scene.add(riseLine);

  // --- Animated Ski-Lift Gondola ---
  const gondola = new THREE.Group();
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.34, 0.36),
    new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.3,
      roughness: 0.3
    })
  );
  cabin.position.y = -0.28;
  gondola.add(cabin);
  const hanger = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 0.22, 6),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8 })
  );
  hanger.position.y = -0.1;
  gondola.add(hanger);
  scene.add(gondola);

  // --- State ---
  let slopeM = -0.5;
  let interceptB = -1.0;
  let missionDone = false;

  function evalY(x) {
    return slopeM * x + interceptB;
  }

  function formatEq() {
    const mStr = slopeM.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
    const bAbs = Math.abs(interceptB).toFixed(1).replace(/\.0$/, '');
    const bPart = interceptB === 0 ? '' : interceptB > 0 ? ` + ${bAbs}` : ` − ${bAbs}`;
    return `y = ${mStr}x${bPart}`;
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="eq" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">y = -0.5x − 1</span>
    <span data-hud="beacons" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Beacons: 0/2</span>
    <span data-hud="ratio" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-mintPop">Rise/Run: -2/4</span>
  `;
  const hudEq = hudEl.querySelector('[data-hud="eq"]');
  const hudBeacons = hudEl.querySelector('[data-hud="beacons"]');
  const hudRatio = hudEl.querySelector('[data-hud="ratio"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="trending-up" class="w-3.5 h-3.5"></i>Slope (m = Rise / Run)
          </span>
          <span data-ctrl="mVal" class="font-mono tabular-nums font-bold text-skyPop">-0.50</span>
        </div>
        <input data-ctrl="mRng" type="range" min="-2" max="2" step="0.25" value="-0.5" aria-label="Slope m" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="move-vertical" class="w-3.5 h-3.5"></i>Y-Intercept (b)
          </span>
          <span data-ctrl="bVal" class="font-mono tabular-nums font-bold text-goldStar">-1.0</span>
        </div>
        <input data-ctrl="bRng" type="range" min="-2" max="4" step="0.5" value="-1" aria-label="Y-Intercept b" />
      </div>
      <div class="flex items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-slate-400">Target beacons: <strong class="text-goldStar">(0, 1)</strong> &amp; <strong class="text-goldStar">(4, 3)</strong></span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const mRng = controlsEl.querySelector('[data-ctrl="mRng"]');
  const bRng = controlsEl.querySelector('[data-ctrl="bRng"]');
  const mVal = controlsEl.querySelector('[data-ctrl="mVal"]');
  const bVal = controlsEl.querySelector('[data-ctrl="bVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const hit1 = Math.abs(evalY(0) - 1) < 0.05;
    const hit2 = Math.abs(evalY(4) - 3) < 0.05;
    onLiveStateChange(
      `Algebra Level 2 (Rate of Change & Slope): ${formatEq()}, m=${slopeM.toFixed(2)}, b=${interceptB.toFixed(1)}, Beacons Hit=${(hit1 ? 1 : 0) + (hit2 ? 1 : 0)}/2.`
    );
  }

  function onMInput(e) {
    slopeM = parseFloat(e.target.value);
    mVal.textContent = slopeM.toFixed(2);
    SFX.tick();
    reportLiveState();
  }

  function onBInput(e) {
    interceptB = parseFloat(e.target.value);
    bVal.textContent = interceptB.toFixed(1);
    SFX.tick();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    slopeM = -0.5;
    interceptB = -1.0;
    mRng.value = '-0.5';
    bRng.value = '-1';
    mVal.textContent = '-0.50';
    bVal.textContent = '-1.0';
    reportLiveState();
  }

  mRng.addEventListener('input', onMInput);
  bRng.addEventListener('input', onBInput);
  rstBtn.addEventListener('click', onReset);
  reportLiveState();

  const colGold = new THREE.Color(0xfbbf24);
  const colMint = new THREE.Color(0x34d399);
  const colCyan = new THREE.Color(0x38bdf8);
  const pA = new THREE.Vector3();
  const pB = new THREE.Vector3();
  const dirVec = new THREE.Vector3();
  const upVec = new THREE.Vector3(0, 1, 0);

  let lastEqStr = '';
  let lastBeaconStr = '';
  let lastRatioStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-9 * dt);

    // Position ski-lift cable from x = -2 to x = 6 (clamped visually to y in [-3, 7])
    const x1 = -2;
    const y1 = Math.max(-2.6, Math.min(6.6, evalY(x1)));
    const x2 = 6;
    const y2 = Math.max(-2.6, Math.min(6.6, evalY(x2)));

    // Use exact slope direction from x=0 to x=4 for exact alignment
    const sx1 = -1.5;
    const sy1 = evalY(sx1);
    const sx2 = 5.5;
    const sy2 = evalY(sx2);
    pA.set(toWorldX(sx1), toWorldY(sy1), 0.04);
    pB.set(toWorldX(sx2), toWorldY(sy2), 0.04);
    dirVec.subVectors(pB, pA);
    const len = dirVec.length();
    cableMesh.position.copy(pA).addScaledVector(dirVec, 0.5);
    cableMesh.scale.set(1, len, 1);
    cableMesh.quaternion.setFromUnitVectors(upVec, dirVec.clone().normalize());

    // Update Rise/Run triangle between x=0 and x=4
    const yAt0 = evalY(0);
    const yAt4 = evalY(4);
    const runPos = runGeo.attributes.position;
    runPos.setXYZ(0, toWorldX(0), toWorldY(yAt0), 0.08);
    runPos.setXYZ(1, toWorldX(4), toWorldY(yAt0), 0.08);
    runPos.needsUpdate = true;

    const risePos = riseGeo.attributes.position;
    risePos.setXYZ(0, toWorldX(4), toWorldY(yAt0), 0.08);
    risePos.setXYZ(1, toWorldX(4), toWorldY(yAt4), 0.08);
    risePos.needsUpdate = true;

    // Gondola glides back and forth along x in [0, 4]
    const t = 0.5 - 0.5 * Math.cos(elapsed * 1.15);
    const gx = t * 4;
    const gy = evalY(gx);
    gondola.position.set(toWorldX(gx), toWorldY(gy), 0.14);

    // Check beacon alignment
    const hit1 = Math.abs(evalY(0) - 1) < 0.05;
    const hit2 = Math.abs(evalY(4) - 3) < 0.05;
    const hits = (hit1 ? 1 : 0) + (hit2 ? 1 : 0);

    beacon1.mat.color.lerp(hit1 ? colMint : colGold, smooth);
    beacon1.ring.rotation.z = elapsed * (hit1 ? 2.5 : 0.9);
    beacon1.grp.scale.setScalar(hit1 ? 1.15 + Math.sin(elapsed * 5) * 0.08 : 1);

    beacon2.mat.color.lerp(hit2 ? colMint : colGold, smooth);
    beacon2.ring.rotation.z = -elapsed * (hit2 ? 2.5 : 0.9);
    beacon2.grp.scale.setScalar(hit2 ? 1.15 + Math.sin(elapsed * 5) * 0.08 : 1);

    cableMat.color.lerp(hits === 2 ? colMint : colCyan, smooth);

    if (!missionDone && hit1 && hit2) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Slope Navigator');
      }
      reportLiveState();
    }

    const eqStr = formatEq();
    if (eqStr !== lastEqStr) {
      lastEqStr = eqStr;
      hudEq.textContent = eqStr;
    }

    const bStr = `Beacons: ${hits}/2`;
    if (bStr !== lastBeaconStr) {
      lastBeaconStr = bStr;
      hudBeacons.textContent = bStr;
      hudBeacons.className =
        hits === 2
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
    }

    const rise4 = (slopeM * 4).toFixed(1).replace(/\.0$/, '');
    const rStr = `Rise/Run: ${rise4}/4`;
    if (rStr !== lastRatioStr) {
      lastRatioStr = rStr;
      hudRatio.textContent = rStr;
    }
  });

  function dispose() {
    mRng.removeEventListener('input', onMInput);
    bRng.removeEventListener('input', onBInput);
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
