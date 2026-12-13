import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 11.2,
    theta: 0.0,
    phi: 1.52,
    target: new THREE.Vector3(0, 1.8, -2.5),
    minRadius: 6,
    maxRadius: 19
  });

  // --- 3D Architectural Gallery Corridor ---
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x252d3f, roughness: 0.72 });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.2, 16), floorMat);
  floor.position.set(0, -0.1, -2.5);
  scene.add(floor);

  const ceilingMat = new THREE.MeshStandardMaterial({ color: 0x1e2536, roughness: 0.8 });
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.2, 16), ceilingMat);
  ceiling.position.set(0, 4.1, -2.5);
  scene.add(ceiling);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.76 });
  const colMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.55 });
  const artMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xb45309,
    emissiveIntensity: 0.22,
    roughness: 0.45
  });

  // Repeating colonnade arches along Z
  for (let i = 0; i < 6; i++) {
    const z = 4.0 - i * 2.6;
    const leftCol = new THREE.Mesh(new THREE.BoxGeometry(0.42, 4.0, 0.42), colMat);
    leftCol.position.set(-3.3, 2.0, z);
    scene.add(leftCol);

    const rightCol = new THREE.Mesh(new THREE.BoxGeometry(0.42, 4.0, 0.42), colMat);
    rightCol.position.set(3.3, 2.0, z);
    scene.add(rightCol);

    const beam = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.24, 0.34), wallMat);
    beam.position.set(0, 3.88, z);
    scene.add(beam);

    if (i < 5) {
      const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.35, 1.2), artMat);
      frameL.position.set(-3.55, 2.0, z - 1.3);
      scene.add(frameL);

      const frameR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.35, 1.2), artMat);
      frameR.position.set(3.55, 2.0, z - 1.3);
      scene.add(frameR);
    }
  }

  // Far back portal wall
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(7.6, 4.2, 0.25), wallMat);
  backWall.position.set(0, 2.0, -10.5);
  scene.add(backWall);

  // --- Glowing Horizon Line & Movable Vanishing Point Beacon ---
  const horizonGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-4.2, 2.0, -10.2),
    new THREE.Vector3(4.2, 2.0, -10.2)
  ]);
  const horizonLine = new THREE.Line(
    horizonGeo,
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 })
  );
  scene.add(horizonLine);

  const vpBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 14, 12),
    new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
  );
  vpBeacon.position.set(-2.2, 3.4, -10.1);
  scene.add(vpBeacon);

  const vpRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.44, 0.045, 8, 24),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  vpRing.position.copy(vpBeacon.position);
  scene.add(vpRing);

  // 8 Glowing Orthogonal Perspective Guide Rails converging to the VP
  const railAnchors = [
    [-3.3, 0.05, 4.5],
    [3.3, 0.05, 4.5],
    [-3.3, 3.9, 4.5],
    [3.3, 3.9, 4.5],
    [-1.4, 0.05, 4.5],
    [1.4, 0.05, 4.5],
    [-3.3, 2.0, 4.5],
    [3.3, 2.0, 4.5]
  ];
  const railPositions = new Float32Array(railAnchors.length * 2 * 3);
  const railGeo = new THREE.BufferGeometry();
  railGeo.setAttribute('position', new THREE.BufferAttribute(railPositions, 3));
  const railLines = new THREE.LineSegments(
    railGeo,
    new THREE.LineBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.85 })
  );
  scene.add(railLines);

  // --- Simulation State ---
  let horizonOffset = 1.4; // -1.6 .. +1.6 around gallery eye-level (y = 2.0)
  let vpX = -2.2; // -3.0 .. +3.0
  let missionDone = false;

  function evaluateFraming() {
    const errY = Math.abs(horizonOffset);
    const errX = Math.abs(vpX);
    const symScore = Math.max(0, Math.round(100 - (errY * 32 + errX * 22)));
    const goalMet = errY <= 0.25 && errX <= 0.35;
    let status = 'Skewed Perspective';
    if (goalMet) {
      status = 'Symmetrical Eye-Level';
    } else if (errY > 0.25 && errX <= 0.35) {
      status = horizonOffset > 0 ? 'High Bird-Eye Horizon' : 'Low Worm-Eye Horizon';
    } else if (errX > 0.35 && errY <= 0.25) {
      status = 'Off-Center Vanishing Pt';
    }
    return { symScore, status, goalMet };
  }

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="sym" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Symmetry: 7%</span>
    <span data-hud="status" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">Skewed Perspective</span>
  `;
  const hudSym = hudEl.querySelector('[data-hud="sym"]');
  const hudStatus = hudEl.querySelector('[data-hud="status"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="ruler" class="w-3.5 h-3.5"></i>Horizon Line (Eye Level)
          </span>
          <span data-ctrl="horVal" class="font-mono tabular-nums font-bold text-skyPop">+1.4 m</span>
        </div>
        <input data-ctrl="horRng" type="range" min="-1.6" max="1.6" step="0.2" value="1.4" aria-label="Horizon Line" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="target" class="w-3.5 h-3.5"></i>Vanishing Point X
          </span>
          <span data-ctrl="vpVal" class="font-mono tabular-nums font-bold text-goldStar">-2.2 m</span>
        </div>
        <input data-ctrl="vpRng" type="range" min="-3.0" max="3.0" step="0.2" value="-2.2" aria-label="Vanishing Point X" />
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-slate-400">Goal: Center Horizon (≈0.0) &amp; VP (≈0.0) symmetrically</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const horRng = controlsEl.querySelector('[data-ctrl="horRng"]');
  const vpRng = controlsEl.querySelector('[data-ctrl="vpRng"]');
  const horVal = controlsEl.querySelector('[data-ctrl="horVal"]');
  const vpVal = controlsEl.querySelector('[data-ctrl="vpVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function fmtSigned(v) {
    return `${v > 0 ? '+' : ''}${v.toFixed(1)} m`;
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { symScore, status } = evaluateFraming();
    onLiveStateChange(
      `Visual Art Studio 5 (One-Point Perspective Corridor): Horizon Offset=${fmtSigned(horizonOffset)}, Vanishing Point X=${fmtSigned(vpX)}. Symmetry=${symScore}% (${status}).`
    );
  }

  function onHorInput(e) {
    horizonOffset = parseFloat(e.target.value);
    horVal.textContent = fmtSigned(horizonOffset);
    SFX.tick();
    reportLiveState();
  }

  function onVpInput(e) {
    vpX = parseFloat(e.target.value);
    vpVal.textContent = fmtSigned(vpX);
    SFX.tick();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    horizonOffset = 1.4;
    vpX = -2.2;
    horRng.value = '1.4';
    vpRng.value = '-2.2';
    horVal.textContent = '+1.4 m';
    vpVal.textContent = '-2.2 m';
    reportLiveState();
  }

  horRng.addEventListener('input', onHorInput);
  vpRng.addEventListener('input', onVpInput);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let curHor = horizonOffset;
  let curVpX = vpX;
  let lastSymStr = '';
  let lastStatStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-7 * dt);
    curHor += (horizonOffset - curHor) * smooth;
    curVpX += (vpX - curVpX) * smooth;

    const hy = 2.0 + curHor;
    vpBeacon.position.set(curVpX, hy, -10.1);
    vpRing.position.copy(vpBeacon.position);
    vpRing.scale.setScalar(1 + Math.sin(elapsed * 4) * 0.1);

    // Update horizon line Y
    const hAttr = horizonGeo.attributes.position;
    hAttr.setY(0, hy);
    hAttr.setY(1, hy);
    hAttr.needsUpdate = true;

    // Update 8 converging orthogonal guide rails
    const rAttr = railGeo.attributes.position;
    for (let i = 0; i < railAnchors.length; i++) {
      const a = railAnchors[i];
      rAttr.setXYZ(i * 2, a[0], a[1], a[2]);
      rAttr.setXYZ(i * 2 + 1, curVpX, hy, -10.1);
    }
    rAttr.needsUpdate = true;

    const { symScore, status, goalMet } = evaluateFraming();

    if (!missionDone && goalMet) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Linear Perspective Architect');
      }
      reportLiveState();
    }

    const symStr = `Symmetry: ${symScore}%`;
    if (symStr !== lastSymStr) {
      lastSymStr = symStr;
      hudSym.textContent = symStr;
      hudSym.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
    }

    if (status !== lastStatStr) {
      lastStatStr = status;
      hudStatus.textContent = status;
      hudStatus.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop';
    }
  });

  function dispose() {
    horRng.removeEventListener('input', onHorInput);
    vpRng.removeEventListener('input', onVpInput);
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
