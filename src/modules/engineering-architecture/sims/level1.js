import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.8,
    theta: 0.34,
    phi: 1.12,
    target: new THREE.Vector3(0, 0.9, 0),
    minRadius: 7.5,
    maxRadius: 24
  });

  // --- Shared Architectural Materials ---
  const concreteMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.85,
    metalness: 0.1
  });
  const cliffMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.92,
    metalness: 0.05
  });
  const deckMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.65,
    metalness: 0.25
  });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    emissive: 0x0369a1,
    emissiveIntensity: 0.28,
    roughness: 0.22,
    metalness: 0.4,
    transparent: true,
    opacity: 0.82
  });
  const timberMat = new THREE.MeshStandardMaterial({
    color: 0xb45309,
    roughness: 0.72,
    metalness: 0.05
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.35,
    metalness: 0.7
  });

  // --- Floor & Canyon Environment ---
  const floorGrid = new THREE.GridHelper(16, 16, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -2.2;
  scene.add(floorGrid);

  const water = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.25, 6.2), waterMat);
  water.position.set(0, -1.95, 0);
  scene.add(water);

  // Left & Right Canyon Cliffs
  const leftCliff = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.0, 5.8), cliffMat);
  leftCliff.position.set(-5.3, -0.7, 0);
  scene.add(leftCliff);

  const rightCliff = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.0, 5.8), cliffMat);
  rightCliff.position.set(5.3, -0.7, 0);
  scene.add(rightCliff);

  // Concrete Abutments
  const leftAbutment = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 3.2), concreteMat);
  leftAbutment.position.set(-3.75, 0.9, 0);
  scene.add(leftAbutment);

  const rightAbutment = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 3.2), concreteMat);
  rightAbutment.position.set(3.75, 0.9, 0);
  scene.add(rightAbutment);

  // Approach Roads
  const leftRoad = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.18, 2.2), deckMat);
  leftRoad.position.set(-5.65, 0.89, 0);
  scene.add(leftRoad);

  const rightRoad = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.18, 2.2), deckMat);
  rightRoad.position.set(5.65, 0.89, 0);
  scene.add(rightRoad);

  // --- Truss Bridge Assembly (4 Bays across 7.2 units) ---
  const span = 7.2;
  const bays = 4;
  const bayW = span / bays;
  const halfSpan = span * 0.5;
  const trussH = 1.65;
  const halfZ = 1.05;

  const bridgeGroup = new THREE.Group();
  bridgeGroup.position.set(0, 0.9, 0);
  scene.add(bridgeGroup);

  // Roadway deck planks (segmented so sag is visually legible)
  const deckSegs = [];
  for (let i = 0; i < bays; i++) {
    const seg = new THREE.Mesh(new THREE.BoxGeometry(bayW - 0.04, 0.16, 2.0), deckMat);
    const x = -halfSpan + (i + 0.5) * bayW;
    seg.position.set(x, 0, 0);
    bridgeGroup.add(seg);
    deckSegs.push(seg);

    const railTrim = new THREE.Mesh(new THREE.BoxGeometry(bayW - 0.06, 0.08, 0.1), timberMat);
    railTrim.position.set(x, 0.11, halfZ - 0.12);
    bridgeGroup.add(railTrim);

    const railTrimB = new THREE.Mesh(new THREE.BoxGeometry(bayW - 0.06, 0.08, 0.1), timberMat);
    railTrimB.position.set(x, 0.11, -halfZ + 0.12);
    bridgeGroup.add(railTrimB);
  }

  // Stress-colored materials
  const chordMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    emissive: 0x0f172a,
    emissiveIntensity: 0.3,
    roughness: 0.35,
    metalness: 0.65
  });
  const postMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    emissive: 0x0f172a,
    emissiveIntensity: 0.3,
    roughness: 0.35,
    metalness: 0.65
  });
  const diagMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    roughness: 0.3,
    metalness: 0.55
  });

  function makeStrut(p1, p2, radius, mat) {
    const diff = new THREE.Vector3().subVectors(p2, p1);
    const len = diff.length();
    const geom = new THREE.CylinderGeometry(radius, radius, len, 8);
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), diff.normalize());
    return mesh;
  }

  const sides = [-halfZ, halfZ];
  const diagMeshes = [];
  const topChords = [];
  const nodeSpheres = [];

  for (let s = 0; s < sides.length; s++) {
    const z = sides[s];

    // Nodes & Vertical Posts
    for (let i = 0; i <= bays; i++) {
      const x = -halfSpan + i * bayW;
      const post = makeStrut(
        new THREE.Vector3(x, 0, z),
        new THREE.Vector3(x, trussH, z),
        0.075,
        postMat
      );
      bridgeGroup.add(post);

      const botNode = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), steelMat);
      botNode.position.set(x, 0, z);
      bridgeGroup.add(botNode);

      const topNode = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), steelMat);
      topNode.position.set(x, trussH, z);
      bridgeGroup.add(topNode);
      nodeSpheres.push({ botNode, topNode, x });
    }

    // Bottom & Top Chords + Diagonal Triangle Bracing
    for (let i = 0; i < bays; i++) {
      const x0 = -halfSpan + i * bayW;
      const x1 = x0 + bayW;

      const botChord = makeStrut(
        new THREE.Vector3(x0, 0.05, z),
        new THREE.Vector3(x1, 0.05, z),
        0.08,
        chordMat
      );
      bridgeGroup.add(botChord);

      const topChord = makeStrut(
        new THREE.Vector3(x0, trussH, z),
        new THREE.Vector3(x1, trussH, z),
        0.085,
        chordMat
      );
      bridgeGroup.add(topChord);
      topChords.push(topChord);

      // Pratt-style opposing diagonals forming strong triangles
      const dStart = i < bays / 2 ? new THREE.Vector3(x0, 0, z) : new THREE.Vector3(x0, trussH, z);
      const dEnd = i < bays / 2 ? new THREE.Vector3(x1, trussH, z) : new THREE.Vector3(x1, 0, z);
      const diag = makeStrut(dStart, dEnd, 0.068, diagMat);
      diag.visible = false;
      bridgeGroup.add(diag);
      diagMeshes.push(diag);
    }
  }

  // Overhead Cross Ties
  for (let i = 0; i <= bays; i++) {
    const x = -halfSpan + i * bayW;
    const tie = makeStrut(
      new THREE.Vector3(x, trussH, -halfZ),
      new THREE.Vector3(x, trussH, halfZ),
      0.06,
      steelMat
    );
    bridgeGroup.add(tie);
  }

  // --- Test Load Truck ---
  const truck = new THREE.Group();
  const truckBodyMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.38,
    metalness: 0.35
  });
  const truckCabMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.3,
    metalness: 0.45
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    roughness: 0.15,
    metalness: 0.6,
    transparent: true,
    opacity: 0.85
  });
  const wheelMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.85,
    metalness: 0.15
  });

  const cargo = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.72, 0.92), truckBodyMat);
  cargo.position.set(-0.28, 0.62, 0);
  truck.add(cargo);

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.2, 0.86), concreteMat);
  chassis.position.set(0, 0.26, 0);
  truck.add(chassis);

  const cab = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.56, 0.82), truckCabMat);
  cab.position.set(0.58, 0.54, 0);
  truck.add(cab);

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.72), glassMat);
  windshield.position.set(0.84, 0.62, 0);
  truck.add(windshield);

  const headLightMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xfacc15,
    emissiveIntensity: 0.9
  });
  const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.16), headLightMat);
  hlL.position.set(0.92, 0.38, 0.28);
  truck.add(hlL);
  const hlR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.16), headLightMat);
  hlR.position.set(0.92, 0.38, -0.28);
  truck.add(hlR);

  const wheels = [];
  const wheelCoords = [
    [-0.58, 0.2, 0.46],
    [-0.58, 0.2, -0.46],
    [0.58, 0.2, 0.46],
    [0.58, 0.2, -0.46]
  ];
  for (let i = 0; i < wheelCoords.length; i++) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.14, 12), wheelMat);
    w.rotation.x = Math.PI * 0.5;
    w.position.set(wheelCoords[i][0], wheelCoords[i][1], wheelCoords[i][2]);
    truck.add(w);
    wheels.push(w);
  }

  truck.position.set(-5.2, 0.98, 0);
  scene.add(truck);

  // --- State ---
  let hasDiagonals = false;
  let testing = false;
  let truckX = -5.2;
  let currentSag = 0;
  let peakStress = 0;
  let statusMsg = 'Ready';
  let missionDone = false;

  const colSafe = new THREE.Color(0x34d399);
  const colSafeEm = new THREE.Color(0x059669);
  const colNeutral = new THREE.Color(0x94a3b8);
  const colNeutralEm = new THREE.Color(0x0f172a);
  const colWarn = new THREE.Color(0xfbbf24);
  const colWarnEm = new THREE.Color(0xb45309);
  const colDanger = new THREE.Color(0xf87171);
  const colDangerEm = new THREE.Color(0xb91c1c);
  const colDiag = new THREE.Color(0x38bdf8);
  const colDiagEm = new THREE.Color(0x0284c7);

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="bracing" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">Bracing: SQUARE (Weak)</span>
    <span data-hud="stress" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">Stress: 0%</span>
    <span data-hud="status" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-goldStar">Run Test Truck</span>
  `;
  const hudBracing = hudEl.querySelector('[data-hud="bracing"]');
  const hudStress = hudEl.querySelector('[data-hud="stress"]');
  const hudStatus = hudEl.querySelector('[data-hud="status"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-2">
        <button type="button" data-ctrl="braceBtn" class="btn-game btn-slate py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="triangle" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Add Triangle Bracing</span>
        </button>
        <button type="button" data-ctrl="runBtn" class="btn-game btn-cyan py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-skyPop/60">
          <i data-lucide="play" class="w-3.5 h-3.5"></i>
          <span>Run Test Truck</span>
        </button>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Triangles distribute tension &amp; compression without bending.</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const braceBtn = controlsEl.querySelector('[data-ctrl="braceBtn"]');
  const runBtn = controlsEl.querySelector('[data-ctrl="runBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Engineering Level 1 (Trusses): DiagonalBracing=${hasDiagonals ? 'ON' : 'OFF'}, Stress=${Math.round(peakStress)}%, Status=${statusMsg}.`
    );
  }

  function syncUI() {
    for (let i = 0; i < diagMeshes.length; i++) {
      diagMeshes[i].visible = hasDiagonals;
    }
    if (hasDiagonals) {
      braceBtn.className = 'btn-game btn-mint py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-mintPop/60';
      braceBtn.querySelector('span').textContent = 'Bracing: Triangles ON';
      hudBracing.textContent = 'Bracing: TRIANGLE (Rigid)';
      hudBracing.className = 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop';
    } else {
      braceBtn.className = 'btn-game btn-slate py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10';
      braceBtn.querySelector('span').textContent = 'Add Triangle Bracing';
      hudBracing.textContent = 'Bracing: SQUARE (Weak)';
      hudBracing.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';
    }
  }

  function onToggleBrace() {
    hasDiagonals = !hasDiagonals;
    SFX.tap();
    syncUI();
    reportLiveState();
  }

  function onRunTruck() {
    SFX.tap();
    testing = true;
    truckX = -5.2;
    peakStress = 0;
    statusMsg = 'Testing...';
    hudStatus.textContent = 'Testing load...';
    hintEl.textContent = hasDiagonals
      ? 'Triangle struts channeling compression & tension cleanly!'
      : 'Watch the square frame bend under the truck load!';
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    hasDiagonals = false;
    testing = false;
    truckX = -5.2;
    currentSag = 0;
    peakStress = 0;
    statusMsg = 'Ready';
    hudStatus.textContent = 'Run Test Truck';
    hintEl.textContent = 'Triangles distribute tension & compression without bending.';
    syncUI();
    reportLiveState();
  }

  braceBtn.addEventListener('click', onToggleBrace);
  runBtn.addEventListener('click', onRunTruck);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  let lastStressShown = -1;

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-9 * dt);

    // Subtle river shimmer
    water.position.y = -1.95 + Math.sin(elapsed * 2.0) * 0.04;

    if (testing) {
      truckX += dt * 2.25;
      for (let i = 0; i < wheels.length; i++) {
        wheels[i].rotation.y -= dt * 7.5;
      }
      if (truckX >= 5.2) {
        truckX = 5.2;
        testing = false;
        if (hasDiagonals) {
          statusMsg = 'PASS - Bridge Held!';
          hudStatus.textContent = 'PASS: Safe Crossing!';
          hudStatus.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
          hintEl.textContent = 'Truss bridge held the full truck load safely!';
          if (!missionDone) {
            missionDone = true;
            SFX.correct();
            if (typeof onMissionComplete === 'function') {
              onMissionComplete('Bridge Builder');
            }
          }
        } else {
          statusMsg = 'FAIL - Excessive Sag';
          hudStatus.textContent = 'OVERLOAD! Add Triangles';
          hudStatus.className = 'px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/50 text-xs font-mono font-bold text-rose-300';
          hintEl.textContent = 'Unbraced squares sheared! Add Diagonal Triangle Bracing and retest.';
          SFX.wrong();
        }
        reportLiveState();
      }
    }

    // Load factor when truck is over the span
    let loadFactor = 0;
    if (Math.abs(truckX) < halfSpan) {
      loadFactor = Math.cos((truckX / halfSpan) * (Math.PI * 0.5));
      if (loadFactor < 0) loadFactor = 0;
    }

    const targetSag = hasDiagonals ? loadFactor * 0.08 : loadFactor * 0.92;
    currentSag += (targetSag - currentSag) * smooth;

    const stressPct = hasDiagonals
      ? Math.min(48, Math.round(loadFactor * 44))
      : Math.min(100, Math.round(loadFactor * 112));
    if (stressPct > peakStress && testing) peakStress = stressPct;

    // Deform deck segments and nodes smoothly to show sag/rigidity
    for (let i = 0; i < deckSegs.length; i++) {
      const seg = deckSegs[i];
      const u = (seg.position.x / halfSpan);
      const shape = Math.max(0, 1 - u * u);
      seg.position.y = -currentSag * shape;
    }
    bridgeGroup.position.y = 0.9 - currentSag * 0.12;
    const truckShape = Math.max(0, 1 - (truckX / halfSpan) * (truckX / halfSpan));
    truck.position.set(truckX, 0.98 - currentSag * truckShape, 0);
    truck.rotation.z = Math.abs(truckX) < halfSpan ? -currentSag * 0.18 * (truckX / halfSpan) : 0;

    // Stress colors
    if (hasDiagonals && loadFactor > 0.05) {
      chordMat.color.lerp(colSafe, smooth);
      chordMat.emissive.lerp(colSafeEm, smooth);
      postMat.color.lerp(colSafe, smooth);
      postMat.emissive.lerp(colSafeEm, smooth);
      diagMat.color.lerp(colSafe, smooth);
      diagMat.emissive.lerp(colSafeEm, smooth);
    } else if (!hasDiagonals && stressPct > 65) {
      chordMat.color.lerp(colDanger, smooth);
      chordMat.emissive.lerp(colDangerEm, smooth);
      postMat.color.lerp(colDanger, smooth);
      postMat.emissive.lerp(colDangerEm, smooth);
    } else if (!hasDiagonals && stressPct > 25) {
      chordMat.color.lerp(colWarn, smooth);
      chordMat.emissive.lerp(colWarnEm, smooth);
      postMat.color.lerp(colWarn, smooth);
      postMat.emissive.lerp(colWarnEm, smooth);
    } else {
      chordMat.color.lerp(colNeutral, smooth);
      chordMat.emissive.lerp(colNeutralEm, smooth);
      postMat.color.lerp(colNeutral, smooth);
      postMat.emissive.lerp(colNeutralEm, smooth);
      diagMat.color.lerp(colDiag, smooth);
      diagMat.emissive.lerp(colDiagEm, smooth);
    }

    if (stressPct !== lastStressShown) {
      lastStressShown = stressPct;
      hudStress.textContent = `Stress: ${stressPct}%`;
      hudStress.className = stressPct > 70
        ? 'px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/50 text-xs font-mono tabular-nums font-bold text-rose-300'
        : stressPct > 45
          ? 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/50 text-xs font-mono tabular-nums font-bold text-goldStar'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop';
    }
  });

  function dispose() {
    braceBtn.removeEventListener('click', onToggleBrace);
    runBtn.removeEventListener('click', onRunTruck);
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
