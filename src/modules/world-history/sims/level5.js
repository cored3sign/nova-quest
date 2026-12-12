import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 16.5,
    theta: 0.24,
    phi: 1.18,
    target: new THREE.Vector3(0.3, 3.3, 0),
    minRadius: 8,
    maxRadius: 28
  });

  // --- Roman Travertine Stone Materials ---
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xd6c7b2,
    roughness: 0.65,
    metalness: 0.1
  });
  const stoneDarkMat = new THREE.MeshStandardMaterial({
    color: 0x9c8b75,
    roughness: 0.72,
    metalness: 0.12
  });
  const keystoneMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.32,
    roughness: 0.32,
    metalness: 0.3
  });

  const ARCH_CY = 2.65;
  const ARCH_R = 3.0;

  // --- Twin Massive Stone Piers & Plinth Bases ---
  for (let side = -1; side <= 1; side += 2) {
    const px = side * ARCH_R;
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.42, 1.9), stoneDarkMat);
    plinth.position.set(px, 0.21, 0);
    scene.add(plinth);

    const pier = new THREE.Mesh(new THREE.BoxGeometry(1.32, ARCH_CY, 1.48), stoneMat);
    pier.position.set(px, ARCH_CY * 0.5, 0);
    scene.add(pier);

    const impost = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.28, 1.68), stoneDarkMat);
    impost.position.set(px, ARCH_CY + 0.08, 0);
    scene.add(impost);
  }

  // --- Semicircular Arch Voussoir Wedge Blocks (Left & Right Pivoting Halves) ---
  const leftArchHalf = new THREE.Group();
  leftArchHalf.position.set(-ARCH_R, ARCH_CY, 0);
  scene.add(leftArchHalf);

  const rightArchHalf = new THREE.Group();
  rightArchHalf.position.set(ARCH_R, ARCH_CY, 0);
  scene.add(rightArchHalf);

  const voussoirGeo = new THREE.BoxGeometry(0.84, 0.92, 1.38);
  // 4 left voussoirs (angles 162°, 144°, 126°, 108°) & 4 right voussoirs (18°, 36°, 54°, 72°)
  const leftAngles = [162, 144, 126, 108];
  for (let i = 0; i < leftAngles.length; i++) {
    const rad = (leftAngles[i] * Math.PI) / 180;
    const vx = Math.cos(rad) * ARCH_R + ARCH_R; // relative to leftArchHalf pivot at x = -ARCH_R
    const vy = Math.sin(rad) * ARCH_R;
    const blk = new THREE.Mesh(voussoirGeo, i % 2 === 0 ? stoneMat : stoneDarkMat);
    blk.position.set(vx, vy, 0);
    blk.rotation.z = rad - Math.PI / 2;
    leftArchHalf.add(blk);
  }

  const rightAngles = [18, 36, 54, 72];
  for (let i = 0; i < rightAngles.length; i++) {
    const rad = (rightAngles[i] * Math.PI) / 180;
    const vx = Math.cos(rad) * ARCH_R - ARCH_R; // relative to rightArchHalf pivot at x = +ARCH_R
    const vy = Math.sin(rad) * ARCH_R;
    const blk = new THREE.Mesh(voussoirGeo, i % 2 === 0 ? stoneMat : stoneDarkMat);
    blk.position.set(vx, vy, 0);
    blk.rotation.z = rad - Math.PI / 2;
    rightArchHalf.add(blk);
  }

  // --- Prominent Glowing Central Keystone ---
  const keystoneGroup = new THREE.Group();
  keystoneGroup.position.set(0, ARCH_CY + ARCH_R + 0.85, 0);
  scene.add(keystoneGroup);

  const keystoneUpper = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.56, 1.54), keystoneMat);
  keystoneUpper.position.y = 0.25;
  keystoneGroup.add(keystoneUpper);

  const keystoneLower = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.52, 1.46), keystoneMat);
  keystoneLower.position.y = -0.24;
  keystoneGroup.add(keystoneLower);

  // --- Live 3D Compression / Stress ArrowHelper Vectors ---
  const archLeftArr = new THREE.ArrowHelper(
    new THREE.Vector3(0.7, -0.7, 0).normalize(),
    new THREE.Vector3(-1.45, 5.25, 0.92),
    1.7,
    0xfb7185,
    0.42,
    0.26
  );
  const archRightArr = new THREE.ArrowHelper(
    new THREE.Vector3(-0.7, -0.7, 0).normalize(),
    new THREE.Vector3(1.45, 5.25, 0.92),
    1.7,
    0xfb7185,
    0.42,
    0.26
  );
  const pierLeftArr = new THREE.ArrowHelper(
    new THREE.Vector3(0, -1, 0),
    new THREE.Vector3(-ARCH_R, 2.75, 0.92),
    1.9,
    0xfb7185,
    0.42,
    0.26
  );
  const pierRightArr = new THREE.ArrowHelper(
    new THREE.Vector3(0, -1, 0),
    new THREE.Vector3(ARCH_R, 2.75, 0.92),
    1.9,
    0xfb7185,
    0.42,
    0.26
  );
  scene.add(archLeftArr, archRightArr, pierLeftArr, pierRightArr);

  // --- Elevated Stone Aqueduct Channel (Specus) ---
  const CHANNEL_Y = 6.38;
  const CHANNEL_LEN = 10.6;
  const channelGroup = new THREE.Group();
  channelGroup.position.set(0, CHANNEL_Y, 0);
  scene.add(channelGroup);

  const troughFloor = new THREE.Mesh(new THREE.BoxGeometry(CHANNEL_LEN, 0.24, 1.32), stoneDarkMat);
  channelGroup.add(troughFloor);

  for (let side = -1; side <= 1; side += 2) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(CHANNEL_LEN, 0.56, 0.16), stoneMat);
    wall.position.set(0, 0.34, side * 0.58);
    channelGroup.add(wall);
  }

  // Left source sluice tower & bronze sliding gate
  const sourceTower = new THREE.Mesh(new THREE.BoxGeometry(1.1, 6.2, 1.48), stoneDarkMat);
  sourceTower.position.set(-5.3, 3.1, 0);
  scene.add(sourceTower);

  const gateDoor = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.72, 1.04),
    new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.7, roughness: 0.3 })
  );
  gateDoor.position.set(-4.72, 0.42, 0);
  channelGroup.add(gateDoor);

  // --- Right Roman City Receiving Basin ---
  const basinGroup = new THREE.Group();
  basinGroup.position.set(5.9, 0, 0);
  scene.add(basinGroup);

  const basinPedestal = new THREE.Mesh(new THREE.BoxGeometry(2.15, 4.75, 2.15), stoneDarkMat);
  basinPedestal.position.y = 2.38;
  basinGroup.add(basinPedestal);

  // Rim walls around top cistern basin
  const rimParts = [
    [0, 5.15, 0.96, 2.25, 0.85, 0.22],
    [0, 5.15, -0.96, 2.25, 0.85, 0.22],
    [0.98, 5.15, 0, 0.22, 0.85, 1.9],
    [-0.98, 5.05, 0, 0.22, 0.65, 1.9]
  ];
  for (let i = 0; i < rimParts.length; i++) {
    const rp = rimParts[i];
    const r = new THREE.Mesh(new THREE.BoxGeometry(rp[3], rp[4], rp[5]), stoneMat);
    r.position.set(rp[0], rp[1], rp[2]);
    basinGroup.add(r);
  }

  const basinWaterMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    transparent: true,
    opacity: 0.88,
    roughness: 0.15
  });
  const basinWater = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.72, 1.72), basinWaterMat);
  basinWater.position.y = 4.82;
  basinWater.scale.y = 0.08;
  basinGroup.add(basinWater);

  // --- Animated Shimmering Cyan Water Beads (18 droplets) ---
  const BEAD_COUNT = 18;
  const beadGeo = new THREE.SphereGeometry(0.18, 10, 8);
  const beadMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.65,
    roughness: 0.15
  });
  const waterBeads = [];
  for (let i = 0; i < BEAD_COUNT; i++) {
    const b = new THREE.Mesh(beadGeo, beadMat);
    b.visible = false;
    scene.add(b);
    waterBeads.push({ mesh: b, u: i / BEAD_COUNT, zOff: ((i % 3) - 1) * 0.18 });
  }

  // --- Simulation State ---
  let keystoneLocked = false;
  let slopeDeg = 1.2; // 0.1° .. 2.0° (sweet spot: 0.3° .. 0.7°)
  let gateOpen = false;
  let basinLevel = 0.08;
  let steadyTime = 0;
  let missionDone = false;

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="arch" class="px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono font-bold text-coralPop">Arch: Unlocked</span>
    <span data-hud="slope" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar">Slope: 1.2°</span>
    <span data-hud="flow" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">Gate Closed</span>
  `;
  const hudArch = hudEl.querySelector('[data-hud="arch"]');
  const hudSlope = hudEl.querySelector('[data-hud="slope"]');
  const hudFlow = hudEl.querySelector('[data-hud="flow"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-2">
        <button type="button" data-ctrl="keyBtn" class="btn-game btn-gold py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="unlock" class="w-3.5 h-3.5 shrink-0"></i>
          <span>Lock Keystone</span>
        </button>
        <button type="button" data-ctrl="gateBtn" class="btn-game btn-slate py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="waves" class="w-3.5 h-3.5 shrink-0"></i>
          <span>Open Water Gate</span>
        </button>
      </div>
      <div>
        <div class="flex flex-wrap justify-between gap-1 text-xs mb-1">
          <span class="text-slate-300 font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="wrench" class="w-3.5 h-3.5 text-skyPop"></i>Aqueduct Slope
          </span>
          <span data-ctrl="sVal" class="font-mono tabular-nums font-bold text-goldStar">1.2°</span>
        </div>
        <input data-ctrl="sRng" type="range" min="0.1" max="2.0" step="0.1" value="1.2" aria-label="Aqueduct Slope in Degrees" />
      </div>
      <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
        <span>Roman Grade: <strong class="font-mono text-mintPop">0.3°–0.7°</strong> avoids pooling &amp; overflow</span>
        <span class="text-goldStar font-semibold">Goal: Lock + Steady Flow</span>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const keyBtn = controlsEl.querySelector('[data-ctrl="keyBtn"]');
  const gateBtn = controlsEl.querySelector('[data-ctrl="gateBtn"]');
  const sRng = controlsEl.querySelector('[data-ctrl="sRng"]');
  const sVal = controlsEl.querySelector('[data-ctrl="sVal"]');

  function classifyFlow() {
    if (!gateOpen) return { kind: 'closed', label: 'Gate Closed', tone: 'neutral' };
    if (!keystoneLocked) return { kind: 'unstable', label: 'Arch Leaking — Lock Keystone!', tone: 'warn' };
    if (slopeDeg < 0.3) return { kind: 'stagnant', label: 'Stagnant Pooling (< 0.3°)', tone: 'warn' };
    if (slopeDeg > 0.7) return { kind: 'overflow', label: 'Overflow Surge (> 0.7°)', tone: 'warn' };
    return { kind: 'steady', label: 'STEADY FLOW · Basin Filling!', tone: 'success' };
  }

  function syncControlButtons() {
    keyBtn.className = keystoneLocked
      ? 'btn-game btn-mint py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5'
      : 'btn-game btn-gold py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5';
    keyBtn.innerHTML = `<i data-lucide="${keystoneLocked ? 'lock' : 'unlock'}" class="w-3.5 h-3.5 shrink-0"></i><span>${keystoneLocked ? 'Keystone Locked' : 'Lock Keystone'}</span>`;

    gateBtn.className = gateOpen
      ? 'btn-game btn-cyan py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5'
      : 'btn-game btn-slate py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10';
    gateBtn.innerHTML = `<i data-lucide="waves" class="w-3.5 h-3.5 shrink-0"></i><span>${gateOpen ? 'Water Gate: OPEN' : 'Open Water Gate'}</span>`;

    refreshIcons(controlsEl);
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const st = classifyFlow();
    onLiveStateChange(
      `World History Moon 5 (Roman Arch & Aqueduct Lab): Keystone=${keystoneLocked ? 'LOCKED' : 'UNLOCKED'}, Aqueduct Slope=${slopeDeg.toFixed(1)}° (ideal Roman grade: 0.3°–0.7°), Water Gate=${gateOpen ? 'OPEN' : 'CLOSED'}. Flow Status: ${st.label}.`
    );
  }

  function onKeyToggle() {
    keystoneLocked = !keystoneLocked;
    if (keystoneLocked) {
      SFX.impact();
    } else {
      SFX.tap();
      steadyTime = 0;
    }
    syncControlButtons();
    reportLiveState();
  }

  function onGateToggle() {
    gateOpen = !gateOpen;
    if (gateOpen) {
      const st = classifyFlow();
      if (st.kind === 'unstable' || st.kind === 'overflow') {
        SFX.impact();
      } else {
        SFX.launch();
      }
    } else {
      SFX.tap();
      steadyTime = 0;
    }
    syncControlButtons();
    reportLiveState();
  }

  function onSlopeInput(e) {
    slopeDeg = Math.round(parseFloat(e.target.value) * 10) / 10;
    sVal.textContent = `${slopeDeg.toFixed(1)}°`;
    sVal.className =
      slopeDeg >= 0.3 && slopeDeg <= 0.7
        ? 'font-mono tabular-nums font-bold text-mintPop'
        : 'font-mono tabular-nums font-bold text-goldStar';
    SFX.tick();
    reportLiveState();
  }

  keyBtn.addEventListener('click', onKeyToggle);
  gateBtn.addEventListener('click', onGateToggle);
  sRng.addEventListener('input', onSlopeInput);

  syncControlButtons();
  reportLiveState();

  // Scratch vectors & cached HUD strings
  const dirLeftLock = new THREE.Vector3(-0.74, -0.67, 0).normalize();
  const dirRightLock = new THREE.Vector3(0.74, -0.67, 0).normalize();
  const dirLeftWarn = new THREE.Vector3(0.65, -0.76, 0).normalize();
  const dirRightWarn = new THREE.Vector3(-0.65, -0.76, 0).normalize();
  const dirDown = new THREE.Vector3(0, -1, 0);

  let lastArchStr = '';
  let lastSlopeStr = '';
  let lastFlowStr = '';
  let lastFlowTone = '';
  let lastLockedVis = null;

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);
    const flow = classifyFlow();

    // 1. Keystone drop & arch sag/tremble physics
    const targetKeyY = keystoneLocked ? ARCH_CY + ARCH_R : ARCH_CY + ARCH_R + 0.92 + Math.sin(elapsed * 2.5) * 0.06;
    keystoneGroup.position.y += (targetKeyY - keystoneGroup.position.y) * smooth;
    keystoneMat.emissiveIntensity = keystoneLocked ? 0.45 : 0.25 + Math.sin(elapsed * 4) * 0.1;

    const tremble = !keystoneLocked ? Math.sin(elapsed * (gateOpen ? 22 : 6)) * (gateOpen ? 0.022 : 0.008) : 0;
    const targetSag = keystoneLocked ? 0 : 0.055;
    leftArchHalf.rotation.z += (-targetSag + tremble - leftArchHalf.rotation.z) * smooth;
    rightArchHalf.rotation.z += (targetSag - tremble - rightArchHalf.rotation.z) * smooth;

    // 2. Sync compression / stress ArrowHelpers only when lock state toggles
    if (lastLockedVis !== keystoneLocked) {
      lastLockedVis = keystoneLocked;
      if (keystoneLocked) {
        archLeftArr.setDirection(dirLeftLock);
        archRightArr.setDirection(dirRightLock);
        archLeftArr.setColor(0x34d399);
        archRightArr.setColor(0x34d399);
        pierLeftArr.setColor(0x38bdf8);
        pierRightArr.setColor(0x38bdf8);
        pierLeftArr.setDirection(dirDown);
        pierRightArr.setDirection(dirDown);
      } else {
        archLeftArr.setDirection(dirLeftWarn);
        archRightArr.setDirection(dirRightWarn);
        archLeftArr.setColor(0xfb7185);
        archRightArr.setColor(0xfb7185);
        pierLeftArr.setColor(0xfb7185);
        pierRightArr.setColor(0xfb7185);
      }
    }

    // 3. Aqueduct channel slope tilt (visually amplified x3.2 for crisp readability)
    const visualSlopeRad = -((slopeDeg * 3.2 * Math.PI) / 180);
    channelGroup.rotation.z += (visualSlopeRad - channelGroup.rotation.z) * smooth;

    // Sliding bronze sluice gate door
    const targetGateY = gateOpen ? 1.15 : 0.42;
    gateDoor.position.y += (targetGateY - gateDoor.position.y) * smooth;

    // 4. Shimmering water beads animation along the aqueduct
    const channelTilt = channelGroup.rotation.z;
    for (let i = 0; i < BEAD_COUNT; i++) {
      const wb = waterBeads[i];
      if (!gateOpen) {
        wb.mesh.visible = false;
        continue;
      }
      wb.mesh.visible = true;

      if (flow.kind === 'unstable') {
        wb.u = (wb.u + dt * 0.48) % 1;
        if (wb.u < 0.5) {
          const x = -4.6 + wb.u * 9.2;
          const y = CHANNEL_Y + 0.34 + x * Math.tan(channelTilt);
          wb.mesh.position.set(x, y, wb.zOff);
        } else {
          // Spills downward through the unstable crown gap!
          const fallT = (wb.u - 0.5) * 2;
          const x = (i % 2 === 0 ? -0.35 : 0.35) * fallT;
          const y = CHANNEL_Y + 0.25 - fallT * fallT * 5.6;
          wb.mesh.position.set(x, Math.max(0.2, y), wb.zOff * 1.4);
        }
      } else if (flow.kind === 'stagnant') {
        // Pools sluggishly near the left inlet
        wb.u = (wb.u + dt * 0.06) % 1;
        const x = -4.5 + wb.u * 3.8;
        const y = CHANNEL_Y + 0.32 + x * Math.tan(channelTilt) + Math.sin(elapsed * 2 + i) * 0.03;
        wb.mesh.position.set(x, y, wb.zOff * 1.5);
      } else if (flow.kind === 'overflow') {
        // Surges aggressively & splashes over the aqueduct stone walls
        wb.u = (wb.u + dt * 0.92) % 1;
        const x = -4.6 + wb.u * 9.8;
        const baseY = CHANNEL_Y + 0.36 + x * Math.tan(channelTilt);
        const spill = wb.u > 0.38 ? (wb.u - 0.38) * 1.6 : 0;
        const y = baseY + Math.sin(wb.u * 14 + i) * 0.24 - spill * spill * 3.6;
        const zSplash = wb.zOff + (i % 2 === 0 ? 1 : -1) * spill * 1.15;
        wb.mesh.position.set(x, Math.max(0.2, y), zSplash);
      } else {
        // Steady laminar Roman aqueduct flow straight into the city basin!
        wb.u = (wb.u + dt * 0.42) % 1;
        if (wb.u < 0.88) {
          const frac = wb.u / 0.88;
          const x = -4.6 + frac * 9.8;
          const y = CHANNEL_Y + 0.32 + x * Math.tan(channelTilt);
          wb.mesh.position.set(x, y, wb.zOff);
        } else {
          // Graceful waterfall arc into the Roman receiving basin
          const dropT = (wb.u - 0.88) / 0.12;
          const x = 5.2 + dropT * 0.7;
          const startY = CHANNEL_Y + 0.32 + 5.2 * Math.tan(channelTilt);
          const y = startY - dropT * dropT * 1.2;
          wb.mesh.position.set(x, Math.max(4.95, y), wb.zOff);
        }
      }
    }

    // 5. Receiving basin water level & Star 1 Mission trigger
    const targetBasin = flow.kind === 'steady' ? 1.0 : 0.12;
    basinLevel += (targetBasin - basinLevel) * (flow.kind === 'steady' ? dt * 0.95 : dt * 0.6);
    basinWater.scale.y = Math.max(0.08, basinLevel);
    basinWater.position.y = 4.78 + basinWater.scale.y * 0.36;

    if (flow.kind === 'steady') {
      steadyTime += dt;
      if (!missionDone && steadyTime >= 1.1) {
        missionDone = true;
        SFX.correct();
        basinWaterMat.emissive.setHex(0x10b981);
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Roman Master Engineer');
        }
        reportLiveState();
      }
    } else {
      steadyTime = 0;
    }

    // Cached HUD pill updates
    const archStr = keystoneLocked ? 'Arch: Locked' : 'Arch: Unlocked';
    if (archStr !== lastArchStr) {
      lastArchStr = archStr;
      hudArch.textContent = archStr;
      hudArch.className = keystoneLocked
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono font-bold text-coralPop';
    }

    const slopeStr = `Slope: ${slopeDeg.toFixed(1)}°`;
    if (slopeStr !== lastSlopeStr) {
      lastSlopeStr = slopeStr;
      hudSlope.textContent = slopeStr;
      hudSlope.className =
        slopeDeg >= 0.3 && slopeDeg <= 0.7
          ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-mintPop/40 text-xs font-mono tabular-nums font-bold text-mintPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar';
    }

    const flowLabel = missionDone && flow.kind === 'steady' ? 'STEADY FLOW · Basin Filled!' : flow.label;
    if (flowLabel !== lastFlowStr || flow.tone !== lastFlowTone) {
      lastFlowStr = flowLabel;
      lastFlowTone = flow.tone;
      hudFlow.textContent = flowLabel;
      hudFlow.className =
        flow.tone === 'success'
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
          : flow.tone === 'warn'
            ? 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono font-bold text-coralPop'
            : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';
    }
  });

  function dispose() {
    keyBtn.removeEventListener('click', onKeyToggle);
    gateBtn.removeEventListener('click', onGateToggle);
    sRng.removeEventListener('input', onSlopeInput);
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
