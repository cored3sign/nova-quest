import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.2,
    theta: 0.28,
    phi: 1.18,
    target: new THREE.Vector3(0, 1.35, 0),
    minRadius: 6.5,
    maxRadius: 22
  });

  // --- Lab Pedestal & Grid ---
  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.55,
    metalness: 0.35
  });
  const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.0, 0.32, 20), baseMat);
  basePlate.position.y = 0.16;
  scene.add(basePlate);

  // Central Fulcrum Pillar
  const pillarMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.4,
    metalness: 0.45
  });
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.38, 2.35, 16), pillarMat);
  pillar.position.y = 1.45;
  scene.add(pillar);

  const pivotMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xb45309,
    emissiveIntensity: 0.35,
    roughness: 0.25,
    metalness: 0.6
  });
  const pivotHub = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 10), pivotMat);
  pivotHub.position.y = 2.65;
  scene.add(pivotHub);

  // --- Pivoting Balance Beam Assembly ---
  const beamGroup = new THREE.Group();
  beamGroup.position.set(0, 2.65, 0);
  scene.add(beamGroup);

  const beamMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.12,
    roughness: 0.3,
    metalness: 0.55
  });
  const beamBar = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.18, 0.26), beamMat);
  beamGroup.add(beamBar);

  // Center pointer needle
  const needle = new THREE.Mesh(
    new THREE.ConeGeometry(0.12, 0.55, 8),
    new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x059669,
      emissiveIntensity: 0.4,
      roughness: 0.3
    })
  );
  needle.position.set(0, 0.36, 0);
  beamGroup.add(needle);

  // Hanging Pans (kept upright by counter-rotating with beamGroup.rotation.z)
  const panMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    emissive: 0x1e3a8a,
    emissiveIntensity: 0.18,
    roughness: 0.4,
    metalness: 0.4
  });
  const rodMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.35,
    metalness: 0.5
  });

  function createPanRig(xPos) {
    const rig = new THREE.Group();
    rig.position.set(xPos, 0, 0);
    beamGroup.add(rig);

    const rodL = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.35, 8), rodMat);
    rodL.position.set(-0.75, -0.68, 0);
    rodL.rotation.z = -0.18;
    rig.add(rodL);

    const rodR = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.35, 8), rodMat);
    rodR.position.set(0.75, -0.68, 0);
    rodR.rotation.z = 0.18;
    rig.add(rodR);

    const panDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.18, 0.14, 18), panMat);
    panDisc.position.set(0, -1.36, 0);
    rig.add(panDisc);

    const itemsGroup = new THREE.Group();
    itemsGroup.position.set(0, -1.29, 0);
    rig.add(itemsGroup);

    return { rig, itemsGroup };
  }

  const leftPan = createPanRig(-3.05);
  const rightPan = createPanRig(3.05);

  // --- Weight Meshes ---
  // Glowing Cyan "x" Cubes (up to 2 on left pan)
  const xMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.35
  });
  const xCubes = [];
  for (let i = 0; i < 2; i++) {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.62), xMat);
    cube.position.set(-0.48 + i * 0.78, 0.31, -0.22);
    leftPan.itemsGroup.add(cube);
    xCubes.push(cube);
  }

  // Golden Unit Blocks on Left Pan (up to 3)
  const unitMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xb45309,
    emissiveIntensity: 0.32,
    roughness: 0.3,
    metalness: 0.45
  });
  const leftUnits = [];
  for (let i = 0; i < 3; i++) {
    const u = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), unitMat);
    u.position.set(-0.42 + i * 0.42, 0.16, 0.48);
    leftPan.itemsGroup.add(u);
    leftUnits.push(u);
  }

  // Golden Unit Blocks on Right Pan (up to 11, arranged in tidy 3D pyramid/grid)
  const rightUnits = [];
  for (let i = 0; i < 11; i++) {
    const u = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), unitMat);
    const layer = Math.floor(i / 6);
    const idxInLayer = i % 6;
    const col = idxInLayer % 3;
    const row = Math.floor(idxInLayer / 3);
    const xOff = (col - 1) * 0.42;
    const zOff = (row - 0.5) * 0.42;
    u.position.set(xOff, 0.16 + layer * 0.34, zOff);
    rightPan.itemsGroup.add(u);
    rightUnits.push(u);
  }

  // --- Simulation State: 2x + 3 = 11 (true value x = 4) ---
  const TRUE_X = 4;
  let coeffL = 2; // 2 or 1
  let constL = 3; // 3 or 0
  let constR = 11; // 11, 8, or 4
  let statusMsg = 'Balanced: 2x + 3 = 11';
  let beamAngle = 0;
  let beamVel = 0;
  let testTiltTimer = 0;
  let missionDone = false;

  function formatEquation() {
    const xPart = coeffL === 1 ? 'x' : `${coeffL}x`;
    const leftPart = constL > 0 ? `${xPart} + ${constL}` : xPart;
    return `${leftPart} = ${constR}`;
  }

  function isBalanced() {
    return coeffL * TRUE_X + constL === constR;
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="eq" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">2x + 3 = 11</span>
    <span data-hud="state" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-mintPop">Balanced</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-goldStar">Isolate x</span>
  `;
  const hudEq = hudEl.querySelector('[data-hud="eq"]');
  const hudState = hudEl.querySelector('[data-hud="state"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-2">
        <button type="button" data-ctrl="subBtn" class="btn-game btn-cyan py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="minus-circle" class="w-3.5 h-3.5"></i>
          <span>−3 Both Sides</span>
        </button>
        <button type="button" data-ctrl="divBtn" class="btn-game btn-gold py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="divide-circle" class="w-3.5 h-3.5"></i>
          <span>÷2 Both Sides</span>
        </button>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" data-ctrl="tiltBtn" class="btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="scale" class="w-3.5 h-3.5 text-coralPop"></i>
          <span>Test −3 Left Only</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
        <span data-ctrl="hint">Keep both pans equal while isolating x</span>
        <span class="inline-flex items-center gap-1 text-mintPop font-semibold">
          <i data-lucide="sparkles" class="w-3 h-3"></i>Goal: x = 4
        </span>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const subBtn = controlsEl.querySelector('[data-ctrl="subBtn"]');
  const divBtn = controlsEl.querySelector('[data-ctrl="divBtn"]');
  const tiltBtn = controlsEl.querySelector('[data-ctrl="tiltBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Algebra Level 1 (Variables & Balance Scale): Equation=${formatEquation()}, Balanced=${isBalanced() ? 'YES' : 'NO'}, Status="${statusMsg}".`
    );
  }

  function updateButtons() {
    subBtn.disabled = constL === 0;
    subBtn.style.opacity = constL === 0 ? '0.45' : '1';
    divBtn.disabled = coeffL === 1;
    divBtn.style.opacity = coeffL === 1 ? '0.45' : '1';
    tiltBtn.disabled = constL === 0;
    tiltBtn.style.opacity = constL === 0 ? '0.45' : '1';
  }

  function onSubBoth() {
    if (constL === 0) return;
    constL = 0;
    constR = 8;
    testTiltTimer = 0;
    statusMsg = 'Subtracted 3 from both sides → 2x = 8';
    hintEl.textContent = statusMsg;
    SFX.tap();
    updateButtons();
    reportLiveState();
  }

  function onDivBoth() {
    if (coeffL === 1) return;
    if (constL > 0) {
      SFX.locked();
      beamVel = 0.7;
      statusMsg = 'Subtract the 3 unit blocks first so 2x is alone!';
      hintEl.textContent = statusMsg;
      reportLiveState();
      return;
    }
    coeffL = 1;
    constR = 4;
    testTiltTimer = 0;
    statusMsg = 'Divided both sides by 2 → x = 4!';
    hintEl.textContent = statusMsg;
    SFX.tap();
    updateButtons();
    if (!missionDone) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Balance Master');
      }
    }
    reportLiveState();
  }

  function onTestTilt() {
    if (constL === 0) return;
    SFX.locked();
    testTiltTimer = 2.0;
    statusMsg = 'Unbalanced! Removing 3 from left only breaks equality.';
    hintEl.textContent = statusMsg;
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    coeffL = 2;
    constL = 3;
    constR = 11;
    testTiltTimer = 0;
    beamVel = 0;
    statusMsg = 'Balanced: 2x + 3 = 11';
    hintEl.textContent = 'Keep both pans equal while isolating x';
    updateButtons();
    reportLiveState();
  }

  subBtn.addEventListener('click', onSubBoth);
  divBtn.addEventListener('click', onDivBoth);
  tiltBtn.addEventListener('click', onTestTilt);
  rstBtn.addEventListener('click', onReset);

  updateButtons();
  reportLiveState();

  let lastEqStr = '';
  let lastStateStr = '';
  let lastGoalStr = '';
  const colGold = new THREE.Color(0xfbbf24);
  const colMint = new THREE.Color(0x34d399);
  const colCoral = new THREE.Color(0xfb7185);

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);

    if (testTiltTimer > 0) {
      testTiltTimer = Math.max(0, testTiltTimer - dt);
    }

    const leftEffective = coeffL * TRUE_X + (testTiltTimer > 0 ? 0 : constL);
    const rightEffective = constR;
    const targetAngle = Math.max(-0.34, Math.min(0.34, (leftEffective - rightEffective) * 0.085));

    // Spring-damper physics for realistic scale feel
    const force = (targetAngle - beamAngle) * 32 - beamVel * 6.5;
    beamVel += force * dt;
    beamAngle += beamVel * dt;

    beamGroup.rotation.z = beamAngle;
    leftPan.rig.rotation.z = -beamAngle;
    rightPan.rig.rotation.z = -beamAngle;

    // Animate x-cubes visibility & scale
    for (let i = 0; i < xCubes.length; i++) {
      const active = i < coeffL;
      const targetS = active ? 1 : 0.01;
      const c = xCubes[i];
      c.scale.setScalar(c.scale.x + (targetS - c.scale.x) * smooth);
      c.visible = c.scale.x > 0.04;
      if (active && coeffL === 1) {
        c.position.x += (0 - c.position.x) * smooth;
        c.position.z += (0 - c.position.z) * smooth;
        c.rotation.y = elapsed * 0.8;
      } else {
        const homeX = -0.48 + i * 0.78;
        c.position.x += (homeX - c.position.x) * smooth;
        c.position.z += (-0.22 - c.position.z) * smooth;
        c.rotation.y += (0 - c.rotation.y) * smooth;
      }
    }

    // Left units
    const shownLeftUnits = testTiltTimer > 0 ? 0 : constL;
    for (let i = 0; i < leftUnits.length; i++) {
      const active = i < shownLeftUnits;
      const targetS = active ? 1 : 0.01;
      const u = leftUnits[i];
      u.scale.setScalar(u.scale.x + (targetS - u.scale.x) * smooth);
      u.visible = u.scale.x > 0.04;
    }

    // Right units
    for (let i = 0; i < rightUnits.length; i++) {
      const active = i < constR;
      const targetS = active ? 1 : 0.01;
      const u = rightUnits[i];
      u.scale.setScalar(u.scale.x + (targetS - u.scale.x) * smooth);
      u.visible = u.scale.x > 0.04;
    }

    // Pivot & needle glow feedback
    const solved = coeffL === 1 && constL === 0 && constR === 4;
    const tilted = testTiltTimer > 0;
    pivotMat.color.lerp(tilted ? colCoral : solved ? colMint : colGold, smooth);
    pivotHub.scale.setScalar(solved ? 1.08 + Math.sin(elapsed * 4.5) * 0.07 : 1);

    // Cached HUD updates
    const eqStr = formatEquation();
    if (eqStr !== lastEqStr) {
      lastEqStr = eqStr;
      hudEq.textContent = eqStr;
    }

    const stStr = tilted ? 'Unbalanced!' : solved ? 'Solved: x = 4' : 'Balanced';
    if (stStr !== lastStateStr) {
      lastStateStr = stStr;
      hudState.textContent = stStr;
      hudState.className = tilted
        ? 'px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono font-bold text-coralPop'
        : solved
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-mintPop';
    }

    const gStr = solved ? 'x = 4 Isolated' : constL > 0 ? 'Step 1: −3' : 'Step 2: ÷2';
    if (gStr !== lastGoalStr) {
      lastGoalStr = gStr;
      hudGoal.textContent = gStr;
    }
  });

  function dispose() {
    subBtn.removeEventListener('click', onSubBoth);
    divBtn.removeEventListener('click', onDivBoth);
    tiltBtn.removeEventListener('click', onTestTilt);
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
