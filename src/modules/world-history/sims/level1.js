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
    theta: 0.52,
    phi: 1.06,
    target: new THREE.Vector3(0, 0.9, 0),
    minRadius: 7,
    maxRadius: 24
  });

  // --- River Valley Alluvial Terrain ---
  const terrainBase = new THREE.Mesh(
    new THREE.BoxGeometry(12.6, 0.28, 8.6),
    new THREE.MeshStandardMaterial({ color: 0x3b2f24, roughness: 0.85, metalness: 0.08 })
  );
  terrainBase.position.set(0, -0.14, 0);
  scene.add(terrainBase);

  // Subtle sandy riverbank strips
  const bankMat = new THREE.MeshStandardMaterial({ color: 0x5c4632, roughness: 0.8 });
  const leftBank = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.12, 2.8), bankMat);
  leftBank.position.set(0, 0.04, -2.55);
  scene.add(leftBank);

  const rightBank = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.12, 2.8), bankMat);
  rightBank.position.set(0, 0.04, 2.55);
  scene.add(rightBank);

  // --- Meandering 3D Turquoise River Channel ---
  const riverGroup = new THREE.Group();
  scene.add(riverGroup);

  const riverMat = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    emissive: 0x0369a1,
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: 0.86,
    roughness: 0.18,
    metalness: 0.25
  });

  const riverSegSpecs = [
    { x: -4.8, z: -0.7, len: 3.1, rot: 0.28 },
    { x: -2.3, z: -0.05, len: 3.0, rot: -0.22 },
    { x: 0.1, z: 0.35, len: 3.0, rot: 0.16 },
    { x: 2.5, z: -0.05, len: 3.0, rot: -0.24 },
    { x: 4.9, z: 0.55, len: 3.0, rot: 0.22 }
  ];
  const riverSegs = [];
  for (let i = 0; i < riverSegSpecs.length; i++) {
    const sp = riverSegSpecs[i];
    const seg = new THREE.Mesh(new THREE.BoxGeometry(sp.len, 0.18, 1.55), riverMat);
    seg.position.set(sp.x, 0.06, sp.z);
    seg.rotation.y = sp.rot;
    riverGroup.add(seg);
    riverSegs.push(seg);
  }

  // Animated downstream current particles
  const FLOW_COUNT = 26;
  const flowPos = new Float32Array(FLOW_COUNT * 3);
  const flowU = new Float32Array(FLOW_COUNT);
  for (let i = 0; i < FLOW_COUNT; i++) {
    flowU[i] = i / FLOW_COUNT;
    const x = -5.8 + flowU[i] * 11.6;
    const z = Math.sin(flowU[i] * Math.PI * 2.4) * 0.45;
    flowPos[i * 3] = x;
    flowPos[i * 3 + 1] = 0.22;
    flowPos[i * 3 + 2] = z;
  }
  const flowGeo = new THREE.BufferGeometry();
  flowGeo.setAttribute('position', new THREE.BufferAttribute(flowPos, 3));
  const flowPts = new THREE.Points(
    flowGeo,
    new THREE.PointsMaterial({ color: 0xbae6fd, size: 0.18, transparent: true, opacity: 0.85 })
  );
  scene.add(flowPts);

  // --- Irrigation Canals (6 branching blue bars) ---
  const canalSpecs = [
    { x: -3.6, z: -1.85, len: 2.2 },
    { x: -0.6, z: -1.9, len: 2.3 },
    { x: 2.6, z: -1.85, len: 2.2 },
    { x: -3.4, z: 1.95, len: 2.2 },
    { x: 0.2, z: 2.0, len: 2.3 },
    { x: 3.2, z: 1.95, len: 2.1 }
  ];
  const canalMeshes = [];
  const canalMats = [];
  for (let i = 0; i < canalSpecs.length; i++) {
    const sp = canalSpecs[i];
    const mat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      emissive: 0x0284c7,
      emissiveIntensity: 0,
      roughness: 0.35
    });
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, sp.len), mat);
    m.position.set(sp.x, 0.12, sp.z);
    scene.add(m);
    canalMeshes.push(m);
    canalMats.push(mat);
  }

  // --- Protective Mudbrick Levee Dikes along Banks ---
  const dikeMat = new THREE.MeshStandardMaterial({
    color: 0xa16207,
    roughness: 0.72,
    metalness: 0.12
  });
  const dikes = [];
  const dikePositions = [
    [-2.5, -1.05],
    [2.5, -1.05],
    [-2.5, 1.1],
    [2.5, 1.1]
  ];
  for (let i = 0; i < dikePositions.length; i++) {
    const d = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.36, 0.22), dikeMat);
    d.position.set(dikePositions[i][0], 0.14, dikePositions[i][1]);
    scene.add(d);
    dikes.push(d);
  }

  // --- Terraced Emerald Crop Fields (6 plots) ---
  const fieldMat = new THREE.MeshStandardMaterial({
    color: 0x927248,
    emissive: 0x064e3b,
    emissiveIntensity: 0.05,
    roughness: 0.78
  });
  const cropPlotPositions = [
    [-4.8, -2.65],
    [-2.1, -2.7],
    [4.4, -2.65],
    [-4.6, 2.7],
    [-1.6, 2.75],
    [1.7, 2.7]
  ];
  const cropPlots = [];
  for (let i = 0; i < cropPlotPositions.length; i++) {
    const plot = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.22, 1.7), fieldMat);
    plot.position.set(cropPlotPositions[i][0], 0.16, cropPlotPositions[i][1]);
    scene.add(plot);
    cropPlots.push(plot);
  }

  // --- Golden Granary Silos (3 domed silos near the city) ---
  const granaryGroup = new THREE.Group();
  granaryGroup.position.set(3.85, 0.1, 2.45);
  scene.add(granaryGroup);

  const siloMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xb45309,
    emissiveIntensity: 0.18,
    roughness: 0.38,
    metalness: 0.25
  });
  const silos = [];
  const siloOffsets = [
    [-0.75, 0],
    [0.05, -0.35],
    [0.75, 0.2]
  ];
  for (let i = 0; i < siloOffsets.length; i++) {
    const sGrp = new THREE.Group();
    sGrp.position.set(siloOffsets[i][0], 0, siloOffsets[i][1]);
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.85, 12), siloMat);
    cyl.position.y = 0.42;
    sGrp.add(cyl);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 8), siloMat);
    dome.position.y = 0.85;
    sGrp.add(dome);
    granaryGroup.add(sGrp);
    silos.push(sGrp);
  }

  // --- Growing Stepped Mesopotamian Ziggurat + Walled City ---
  const cityGroup = new THREE.Group();
  cityGroup.position.set(1.15, 0.1, -2.6);
  scene.add(cityGroup);

  const brickMat = new THREE.MeshStandardMaterial({
    color: 0xd6b17e,
    roughness: 0.62,
    metalness: 0.12
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    roughness: 0.3,
    metalness: 0.35
  });
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0xb0895a,
    roughness: 0.72
  });

  // 4 stepped Ziggurat tiers + summit shrine
  const zigTiers = [];
  const tierSpecs = [
    { w: 2.35, h: 0.48, d: 2.15, y: 0.24 },
    { w: 1.72, h: 0.46, d: 1.56, y: 0.71 },
    { w: 1.15, h: 0.44, d: 1.04, y: 1.16 },
    { w: 0.64, h: 0.46, d: 0.58, y: 1.61 }
  ];
  for (let i = 0; i < tierSpecs.length; i++) {
    const ts = tierSpecs[i];
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(ts.w, ts.h, ts.d),
      i === 3 ? trimMat : brickMat
    );
    m.position.y = ts.y;
    cityGroup.add(m);
    zigTiers.push(m);
  }

  const summitBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
  );
  summitBeacon.position.y = 2.08;
  cityGroup.add(summitBeacon);

  // City walls & 4 corner watchtowers
  const wallGroup = new THREE.Group();
  cityGroup.add(wallGroup);
  const wallParts = [
    [0, 0.24, 1.38, 3.0, 0.48, 0.14],
    [0, 0.24, -1.38, 3.0, 0.48, 0.14],
    [-1.48, 0.24, 0, 0.14, 0.48, 2.86],
    [1.48, 0.24, 0, 0.14, 0.48, 2.86]
  ];
  for (let i = 0; i < wallParts.length; i++) {
    const wp = wallParts[i];
    const w = new THREE.Mesh(new THREE.BoxGeometry(wp[3], wp[4], wp[5]), wallMat);
    w.position.set(wp[0], wp[1], wp[2]);
    wallGroup.add(w);
  }
  const towerGeo = new THREE.BoxGeometry(0.32, 0.74, 0.32);
  const corners = [
    [-1.48, -1.38],
    [1.48, -1.38],
    [-1.48, 1.38],
    [1.48, 1.38]
  ];
  for (let i = 0; i < corners.length; i++) {
    const tw = new THREE.Mesh(towerGeo, brickMat);
    tw.position.set(corners[i][0], 0.37, corners[i][1]);
    wallGroup.add(tw);
  }

  // Surrounding mudbrick homes
  const housesGroup = new THREE.Group();
  cityGroup.add(housesGroup);
  const houseCoords = [
    [-2.05, 0.55],
    [-1.95, -0.45],
    [2.05, 0.5],
    [2.1, -0.55],
    [-0.55, 1.8],
    [0.65, 1.78]
  ];
  for (let i = 0; i < houseCoords.length; i++) {
    const h = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 0.42), brickMat);
    h.position.set(houseCoords[i][0], 0.17, houseCoords[i][1]);
    housesGroup.add(h);
  }

  // --- Simulation State ---
  let irrigation = 20; // 0..100
  let storage = 20; // 0..100
  let floodSeason = false;
  let displayPop = 900;
  let missionDone = false;

  const colDry = new THREE.Color(0x9a7b4f);
  const colLush = new THREE.Color(0x10b981);
  const colFloodField = new THREE.Color(0x0f766e);
  const colCanalDry = new THREE.Color(0x334155);
  const colCanalWet = new THREE.Color(0x38bdf8);
  const colCanalOverflow = new THREE.Color(0xfb7185);
  const colRiverSafe = new THREE.Color(0x0ea5e9);
  const colRiverFlood = new THREE.Color(0x38bdf8);
  const workColor = new THREE.Color();

  function evaluateValley() {
    let risk = 'Safe';
    if (irrigation > 85 && storage < 80) {
      risk = 'Flooding';
    } else if (floodSeason && (irrigation > 80 || storage < 60)) {
      risk = 'Flooding';
    } else if (irrigation > 80) {
      risk = 'Caution';
    } else if (irrigation < 30) {
      risk = 'Drought';
    }

    let irrFactor;
    if (irrigation < 30) {
      irrFactor = 0.12 + (irrigation / 30) * 0.2;
    } else if (irrigation < 50) {
      irrFactor = 0.32 + ((irrigation - 30) / 20) * 0.56;
    } else if (irrigation <= 80) {
      irrFactor = 0.9 + Math.sin(((irrigation - 50) / 30) * Math.PI) * 0.1;
    } else {
      irrFactor = Math.max(0.24, 0.85 - ((irrigation - 80) / 20) * 0.6);
    }

    const storFactor = 0.15 + (storage / 100) * 0.85;
    const riskMult = risk === 'Flooding' ? 0.32 : risk === 'Caution' ? 0.78 : 1.0;

    const targetPop = Math.round((300 + 8100 * irrFactor * storFactor) * riskMult);
    const surplusPct = Math.round((irrFactor * storFactor * riskMult * 135) - 28);
    return { risk, targetPop, surplusPct, irrFactor, storFactor };
  }

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="pop" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Pop: 900</span>
    <span data-hud="surplus" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-mintPop">Surplus: -15%</span>
    <span data-hud="risk" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar">Flood Risk: Drought</span>
  `;
  const hudPop = hudEl.querySelector('[data-hud="pop"]');
  const hudSurplus = hudEl.querySelector('[data-hud="surplus"]');
  const hudRisk = hudEl.querySelector('[data-hud="risk"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="waves" class="w-3.5 h-3.5"></i>Irrigation Canals
          </span>
          <span data-ctrl="irrVal" class="font-mono tabular-nums font-bold text-skyPop">20%</span>
        </div>
        <input data-ctrl="irrRng" type="range" min="0" max="100" step="10" value="20" aria-label="Irrigation Canals" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="castle" class="w-3.5 h-3.5"></i>Grain Storage &amp; Dikes
          </span>
          <span data-ctrl="storVal" class="font-mono tabular-nums font-bold text-goldStar">20%</span>
        </div>
        <input data-ctrl="storRng" type="range" min="0" max="100" step="10" value="20" aria-label="Grain Storage" />
      </div>
      <div class="flex flex-wrap items-center gap-2 pt-0.5">
        <button type="button" data-ctrl="floodBtn" class="btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="shield-alert" class="w-3.5 h-3.5"></i>
          <span data-ctrl="floodLbl">Flood Season: OFF</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
        <span>Balanced canals + granaries feed urban life</span>
        <span class="inline-flex items-center gap-1 text-mintPop font-semibold">
          <i data-lucide="leaf" class="w-3 h-3"></i>Goal: ≥ 5,000 Pop · Safe
        </span>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const irrRng = controlsEl.querySelector('[data-ctrl="irrRng"]');
  const storRng = controlsEl.querySelector('[data-ctrl="storRng"]');
  const irrVal = controlsEl.querySelector('[data-ctrl="irrVal"]');
  const storVal = controlsEl.querySelector('[data-ctrl="storVal"]');
  const floodBtn = controlsEl.querySelector('[data-ctrl="floodBtn"]');
  const floodLbl = controlsEl.querySelector('[data-ctrl="floodLbl"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { risk, targetPop, surplusPct } = evaluateValley();
    onLiveStateChange(
      `World History Moon 1 (Rivers & First Cities): Irrigation Canals=${irrigation}%, Grain Storage=${storage}%, Flood Season=${floodSeason ? 'ON' : 'OFF'}. Population≈${targetPop.toLocaleString()}, Food Surplus=${surplusPct >= 0 ? '+' : ''}${surplusPct}%, Flood Risk=${risk}.`
    );
  }

  function onIrrInput(e) {
    irrigation = parseInt(e.target.value, 10);
    irrVal.textContent = `${irrigation}%`;
    SFX.tick();
    reportLiveState();
  }

  function onStorInput(e) {
    storage = parseInt(e.target.value, 10);
    storVal.textContent = `${storage}%`;
    SFX.tick();
    reportLiveState();
  }

  function onFloodToggle() {
    floodSeason = !floodSeason;
    SFX.tap();
    floodLbl.textContent = floodSeason ? 'Flood Season: ACTIVE' : 'Flood Season: OFF';
    floodBtn.className = floodSeason
      ? 'btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5'
      : 'btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10';
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    irrigation = 20;
    storage = 20;
    floodSeason = false;
    irrRng.value = '20';
    storRng.value = '20';
    irrVal.textContent = '20%';
    storVal.textContent = '20%';
    floodLbl.textContent = 'Flood Season: OFF';
    floodBtn.className =
      'btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10';
    reportLiveState();
  }

  irrRng.addEventListener('input', onIrrInput);
  storRng.addEventListener('input', onStorInput);
  floodBtn.addEventListener('click', onFloodToggle);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  // Cached HUD strings for zero idle DOM writes
  let lastPopStr = '';
  let lastSurplusStr = '';
  let lastRiskStr = '';

  lab.startLoop((dt, elapsed) => {
    const { risk, targetPop, surplusPct } = evaluateValley();
    const smooth = 1 - Math.exp(-5.5 * dt);

    displayPop += (targetPop - displayPop) * smooth;
    const shownPop = Math.round(displayPop / 25) * 25;

    // 1. River swell & flow speed
    const isFlooding = risk === 'Flooding';
    const targetRiverY = isFlooding ? 0.24 + Math.sin(elapsed * 5) * 0.04 : floodSeason ? 0.13 : 0.06;
    const targetRiverW = isFlooding ? 1.52 : floodSeason ? 1.18 : 1.0;
    for (let i = 0; i < riverSegs.length; i++) {
      const seg = riverSegs[i];
      seg.position.y += (targetRiverY - seg.position.y) * smooth;
      seg.scale.z += (targetRiverW - seg.scale.z) * smooth;
    }
    riverMat.color.lerp(isFlooding ? colRiverFlood : colRiverSafe, smooth);
    riverMat.emissiveIntensity = isFlooding ? 0.58 + Math.sin(elapsed * 6) * 0.14 : 0.32;

    // Flow particles downstream
    const flowSpeed = isFlooding ? 0.26 : 0.09 + (irrigation / 100) * 0.08;
    const posAttr = flowGeo.attributes.position;
    for (let i = 0; i < FLOW_COUNT; i++) {
      flowU[i] = (flowU[i] + flowSpeed * dt) % 1;
      const fx = -5.8 + flowU[i] * 11.6;
      const fz = Math.sin(flowU[i] * Math.PI * 2.4) * 0.48 + ((i % 3) - 1) * 0.26;
      posAttr.setXYZ(i, fx, targetRiverY + 0.12, fz);
    }
    posAttr.needsUpdate = true;

    // 2. Irrigation canals light up sequentially by irrigation %
    const activeCanals = Math.round((irrigation / 100) * canalMeshes.length);
    for (let i = 0; i < canalMeshes.length; i++) {
      const lit = i < activeCanals;
      const mat = canalMats[i];
      const desiredCol = !lit ? colCanalDry : isFlooding ? colCanalOverflow : colCanalWet;
      mat.color.lerp(desiredCol, smooth);
      mat.emissiveIntensity += ((lit ? (isFlooding ? 0.55 : 0.45) : 0) - mat.emissiveIntensity) * smooth;
    }

    // 3. Protective dikes & granaries scale with Grain Storage
    const dikeScaleY = 0.25 + (storage / 100) * 1.15;
    for (let i = 0; i < dikes.length; i++) {
      dikes[i].scale.y += (dikeScaleY - dikes[i].scale.y) * smooth;
      dikes[i].position.y = 0.08 + dikes[i].scale.y * 0.16;
    }
    const siloScale = 0.35 + (storage / 100) * 0.95;
    for (let i = 0; i < silos.length; i++) {
      const s = silos[i];
      const targetS = i === 0 ? siloScale : i === 1 ? Math.max(0.25, siloScale - 0.1) : Math.max(0.2, siloScale - 0.18);
      s.scale.y += (targetS - s.scale.y) * smooth;
    }

    // 4. Crop fields color & height
    if (isFlooding) {
      workColor.copy(colFloodField);
    } else {
      const lushT = Math.max(0, Math.min(1, (irrigation - 15) / 55));
      workColor.copy(colDry).lerp(colLush, lushT);
    }
    fieldMat.color.lerp(workColor, smooth);
    const cropH = isFlooding ? 0.55 : 0.45 + Math.max(0, Math.min(1, (surplusPct + 25) / 100)) * 1.15;
    for (let i = 0; i < cropPlots.length; i++) {
      cropPlots[i].scale.y += (cropH - cropPlots[i].scale.y) * smooth;
    }

    // 5. Ziggurat tiers, city walls & houses grow dynamically with population
    const popNorm = Math.max(0.05, Math.min(1, (displayPop - 500) / 5500));
    for (let i = 0; i < zigTiers.length; i++) {
      const threshold = i * 0.22;
      const tierScale = Math.max(0.01, Math.min(1, (popNorm - threshold) / 0.28));
      const m = zigTiers[i];
      m.visible = tierScale > 0.03;
      m.scale.set(
        m.scale.x + (tierScale - m.scale.x) * smooth,
        m.scale.y + (tierScale - m.scale.y) * smooth,
        m.scale.z + (tierScale - m.scale.z) * smooth
      );
    }
    const wallScale = Math.max(0.01, Math.min(1, (popNorm - 0.32) / 0.38));
    wallGroup.visible = wallScale > 0.04;
    wallGroup.scale.y += (wallScale - wallGroup.scale.y) * smooth;

    const houseScale = Math.max(0.01, Math.min(1, (popNorm - 0.12) / 0.45));
    housesGroup.visible = houseScale > 0.04;
    housesGroup.scale.setScalar(housesGroup.scale.x + (houseScale - housesGroup.scale.x) * smooth);

    summitBeacon.visible = popNorm > 0.72;
    if (summitBeacon.visible) {
      summitBeacon.scale.setScalar(1 + Math.sin(elapsed * 4.5) * 0.14);
    }

    // Star 1 Mission: Grow settlement to >= 5,000 citizens with Flood Risk: Safe!
    if (!missionDone && displayPop >= 5000 && risk === 'Safe') {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('River Valley Architect');
      }
      reportLiveState();
    }

    // Cached HUD updates
    const popStr = `Pop: ${shownPop.toLocaleString()}`;
    if (popStr !== lastPopStr) {
      lastPopStr = popStr;
      hudPop.textContent = popStr;
      hudPop.className =
        shownPop >= 5000 && risk === 'Safe'
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
    }

    const surStr = `Surplus: ${surplusPct >= 0 ? '+' : ''}${surplusPct}%`;
    if (surStr !== lastSurplusStr) {
      lastSurplusStr = surStr;
      hudSurplus.textContent = surStr;
      hudSurplus.className =
        surplusPct >= 40
          ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-mintPop'
          : surplusPct >= 0
            ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar'
            : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-coralPop';
    }

    const riskStr = `Flood Risk: ${risk}`;
    if (riskStr !== lastRiskStr) {
      lastRiskStr = riskStr;
      hudRisk.textContent = riskStr;
      hudRisk.className =
        risk === 'Safe'
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
          : risk === 'Flooding'
            ? 'px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono font-bold text-coralPop'
            : 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/50 text-xs font-mono font-bold text-goldStar';
    }
  });

  function dispose() {
    irrRng.removeEventListener('input', onIrrInput);
    storRng.removeEventListener('input', onStorInput);
    floodBtn.removeEventListener('click', onFloodToggle);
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
