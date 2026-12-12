import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

const INIT_PRESSURE = 40;
const INIT_RAIL = 2;
const SMOKE_COUNT = 10;

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.6,
    theta: 0.34,
    phi: 1.08,
    target: new THREE.Vector3(0.2, 1.35, 0),
    minRadius: 7.5,
    maxRadius: 21.0,
    minPhi: 0.35,
    maxPhi: 1.46
  });

  // --- Foundry Baseplate & Rail Track ---
  const foundryBase = new THREE.Mesh(
    new THREE.BoxGeometry(11.4, 0.26, 6.2),
    new THREE.MeshStandardMaterial({ color: 0x141B33, roughness: 0.65, metalness: 0.3 })
  );
  foundryBase.position.y = 0.13;
  scene.add(foundryBase);

  // Miniature Railroad Line along front edge (z = +2.35)
  const trackMat = new THREE.MeshStandardMaterial({ color: 0x64748B, metalness: 0.6, roughness: 0.4 });
  const trackRailGeo = new THREE.BoxGeometry(10.6, 0.06, 0.08);
  const trackRail1 = new THREE.Mesh(trackRailGeo, trackMat);
  trackRail1.position.set(0, 0.29, 2.15);
  const trackRail2 = new THREE.Mesh(trackRailGeo, trackMat);
  trackRail2.position.set(0, 0.29, 2.55);
  scene.add(trackRail1, trackRail2);

  // Animated Miniature Steam Locomotive on the front rail line
  const locoGroup = new THREE.Group();
  const locoBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.42, 0.46),
    new THREE.MeshStandardMaterial({ color: 0x1E2949, emissive: 0x38BDF8, emissiveIntensity: 0.2, metalness: 0.5, roughness: 0.35 })
  );
  locoBody.position.y = 0.52;
  const locoCab = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.58, 0.48),
    new THREE.MeshStandardMaterial({ color: 0xD97706, emissive: 0xB45309, emissiveIntensity: 0.25, roughness: 0.4 })
  );
  locoCab.position.set(-0.34, 0.62, 0);
  const locoStack = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.1, 0.32, 8),
    new THREE.MeshStandardMaterial({ color: 0x0F172A, roughness: 0.5 })
  );
  locoStack.position.set(0.32, 0.86, 0);
  locoGroup.add(locoBody, locoCab, locoStack);
  locoGroup.position.set(-3.5, 0, 2.35);
  scene.add(locoGroup);

  // --- Coal Boiler Furnace & Smokestack (Left) ---
  const boilerGroup = new THREE.Group();
  boilerGroup.position.set(-3.2, 0.26, 0);
  scene.add(boilerGroup);

  const furnaceMat = new THREE.MeshStandardMaterial({
    color: 0xF59E0B,
    emissive: 0xF59E0B,
    emissiveIntensity: 0.45,
    roughness: 0.3
  });
  const firebox = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.85, 1.45), furnaceMat);
  firebox.position.y = 0.45;
  const boilerTank = new THREE.Mesh(
    new THREE.CylinderGeometry(0.84, 0.88, 1.7, 16),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.6 })
  );
  boilerTank.position.y = 1.62;
  const boilerDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.76, 14, 10),
    new THREE.MeshStandardMaterial({ color: 0xD97706, roughness: 0.32, metalness: 0.65 })
  );
  boilerDome.position.y = 2.45;
  const chimney = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.36, 3.35, 10),
    new THREE.MeshStandardMaterial({ color: 0x7C2D12, roughness: 0.72 })
  );
  chimney.position.set(-0.82, 1.95, -0.78);
  boilerGroup.add(firebox, boilerTank, boilerDome, chimney);

  // Overpressure warning halo around boiler
  const warnMat = new THREE.MeshBasicMaterial({ color: 0xFB7185, transparent: true, opacity: 0 });
  const warnRing = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.06, 10, 28), warnMat);
  warnRing.rotation.x = Math.PI * 0.5;
  warnRing.position.y = 1.65;
  warnRing.visible = false;
  boilerGroup.add(warnRing);

  // Steam Pipe connecting Boiler to Piston Cylinder
  const pipeGeo = new THREE.CylinderGeometry(0.11, 0.11, 2.0, 8);
  pipeGeo.rotateZ(Math.PI * 0.5);
  const steamPipe = new THREE.Mesh(
    pipeGeo,
    new THREE.MeshStandardMaterial({ color: 0xD97706, roughness: 0.35, metalness: 0.6 })
  );
  steamPipe.position.set(-2.15, 1.85, 0);
  scene.add(steamPipe);

  // --- Reciprocating Brass Steam Piston & Overhead Walking Beam ---
  const pistonCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.46, 1.48, 14),
    new THREE.MeshStandardMaterial({ color: 0xD97706, emissive: 0x92400E, emissiveIntensity: 0.2, roughness: 0.3, metalness: 0.65 })
  );
  pistonCyl.position.set(-1.15, 1.0, 0);
  scene.add(pistonCyl);

  const pistonRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 1.5, 10),
    new THREE.MeshStandardMaterial({ color: 0xCBD5E1, roughness: 0.25, metalness: 0.75 })
  );
  pistonRod.position.set(-1.15, 2.0, 0);
  scene.add(pistonRod);

  // A-frame support column for James Watt walking beam
  const beamPillar = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 2.9, 0.44),
    new THREE.MeshStandardMaterial({ color: 0x1E2949, roughness: 0.5, metalness: 0.45 })
  );
  beamPillar.position.set(-0.08, 1.71, 0);
  scene.add(beamPillar);

  const walkingBeam = new THREE.Mesh(
    new THREE.BoxGeometry(2.65, 0.18, 0.26),
    new THREE.MeshStandardMaterial({ color: 0xFBBF24, emissive: 0xB45309, emissiveIntensity: 0.22, roughness: 0.3, metalness: 0.6 })
  );
  walkingBeam.position.set(-0.08, 3.18, 0);
  scene.add(walkingBeam);

  // --- Spinning Spoked Flywheel & Coupled Textile Gear ---
  const flywheelGroup = new THREE.Group();
  flywheelGroup.position.set(1.15, 1.62, 0);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x64748B, roughness: 0.35, metalness: 0.7 });
  const brassGearMat = new THREE.MeshStandardMaterial({ color: 0xF59E0B, emissive: 0xB45309, emissiveIntensity: 0.22, roughness: 0.3, metalness: 0.65 });
  flywheelGroup.add(new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.12, 10, 32), wheelMat));
  const hubGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.3, 12);
  hubGeo.rotateX(Math.PI * 0.5);
  flywheelGroup.add(new THREE.Mesh(hubGeo, brassGearMat));
  const spokeGeo = new THREE.BoxGeometry(2.2, 0.085, 0.085);
  for (let i = 0; i < 3; i++) {
    const sp = new THREE.Mesh(spokeGeo, brassGearMat);
    sp.rotation.z = (i * Math.PI) / 3;
    flywheelGroup.add(sp);
  }
  scene.add(flywheelGroup);

  // Secondary Textile Loom Gear + Drive Shaft
  const loomGearGroup = new THREE.Group();
  loomGearGroup.position.set(2.85, 1.12, 0);
  loomGearGroup.add(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.075, 8, 22), brassGearMat));
  const smSpokeGeo = new THREE.BoxGeometry(1.04, 0.065, 0.065);
  const smSp1 = new THREE.Mesh(smSpokeGeo, wheelMat);
  const smSp2 = new THREE.Mesh(smSpokeGeo, wheelMat);
  smSp2.rotation.z = Math.PI * 0.5;
  loomGearGroup.add(smSp1, smSp2);
  scene.add(loomGearGroup);

  const driveShaftGeo = new THREE.CylinderGeometry(0.06, 0.06, 2.2, 8);
  driveShaftGeo.rotateZ(Math.PI * 0.5);
  const driveShaft = new THREE.Mesh(driveShaftGeo, wheelMat);
  driveShaft.position.set(3.9, 1.12, 0);
  scene.add(driveShaft);

  // --- Growing Miniature Brick Factory Buildings (Scale with Urbanization %) ---
  const brickMat = new THREE.MeshStandardMaterial({ color: 0x9A3412, roughness: 0.72 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 });
  const winMat = new THREE.MeshStandardMaterial({ color: 0xFDE047, emissive: 0xF59E0B, emissiveIntensity: 0.7 });
  const citySpecs = [
    { x: 0.6, z: -2.0, w: 1.3, h: 1.5, d: 1.1 },
    { x: 2.2, z: -2.05, w: 1.1, h: 1.9, d: 1.0 },
    { x: 3.65, z: -1.85, w: 1.35, h: 1.65, d: 1.2 },
    { x: 4.55, z: -0.35, w: 1.05, h: 1.35, d: 1.2 },
    { x: -1.1, z: -2.1, w: 1.15, h: 1.3, d: 1.0 }
  ];
  const cityBuildings = [];
  citySpecs.forEach((b) => {
    const g = new THREE.Group();
    g.position.set(b.x, 0.26, b.z);
    const body = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), brickMat);
    body.position.y = b.h * 0.5;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.08, 0.12, b.d + 0.08), roofMat);
    roof.position.y = b.h + 0.06;
    const win = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.72, 0.14, b.d + 0.04), winMat);
    win.position.y = b.h * 0.62;
    g.add(body, roof, win);
    scene.add(g);
    cityBuildings.push(g);
  });

  // --- Rising Stylized Smoke / CO2 Spheres ---
  const smokeGeo = new THREE.SphereGeometry(0.24, 10, 8);
  const smokeBalls = [];
  for (let i = 0; i < SMOKE_COUNT; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: 0x94A3B8,
      emissive: 0x475569,
      emissiveIntensity: 0.15,
      transparent: true,
      opacity: 0.55,
      roughness: 0.9
    });
    const m = new THREE.Mesh(smokeGeo, mat);
    scene.add(m);
    smokeBalls.push({ mesh: m, mat, phase: i / SMOKE_COUNT });
  }

  // --- Simulation State ---
  let pressure = INIT_PRESSURE;
  let railSpeed = INIT_RAIL;
  let crankAngle = 0;
  let locoPos = -3.8;
  let locoDir = 1;
  let clock = 0;
  let missionDone = false;
  let disposed = false;

  const colAmber = new THREE.Color(0xF59E0B);
  const colCoral = new THREE.Color(0xFB7185);
  const colDanger = new THREE.Color(0xEF4444);

  function computeMetrics() {
    const output = Math.round(pressure * (0.28 + railSpeed * 0.22));
    const urbanization = Math.min(92, Math.round(14 + output * 0.48 + railSpeed * 4.5));
    const co2 = Math.round(pressure * 0.65 + railSpeed * 7);
    const overpressure = pressure > 100;
    const caution = pressure > 95 && pressure <= 100;
    const safeGreen = pressure <= 95;
    return { output, urbanization, co2, overpressure, caution, safeGreen };
  }

  // --- HUD Telemetry ---
  hudEl.innerHTML = `
    <span data-hud="out" class="px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/35 text-xs font-mono tabular-nums font-bold text-skyPop">Output: 29</span>
    <span data-hud="urb" class="px-2.5 py-1 rounded-lg bg-night/85 border border-goldStar/35 text-xs font-mono tabular-nums font-bold text-goldStar">Urban: 37%</span>
    <span data-hud="co2" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/15 text-xs font-mono tabular-nums font-bold text-slate-300">CO₂: 40</span>
    <span data-hud="safe" class="px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/55 text-xs font-mono font-bold text-mintPop">Boiler Safe</span>
  `;
  const hudOut = hudEl.querySelector('[data-hud="out"]');
  const hudUrb = hudEl.querySelector('[data-hud="urb"]');
  const hudCo2 = hudEl.querySelector('[data-hud="co2"]');
  const hudSafe = hudEl.querySelector('[data-hud="safe"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex flex-wrap items-center justify-between gap-1 text-xs mb-1">
          <span class="text-goldStar font-semibold flex items-center gap-1.5">
            <i data-lucide="flame" class="w-3.5 h-3.5"></i>
            <span>Boiler Pressure</span>
          </span>
          <span data-ctrl="pVal" class="font-mono tabular-nums font-bold text-white">${INIT_PRESSURE} PSI</span>
        </div>
        <input data-ctrl="pRange" type="range" min="10" max="120" step="5" value="${INIT_PRESSURE}" aria-label="Boiler Pressure" />
        <div class="flex flex-wrap justify-between gap-1 text-[10px] font-mono tabular-nums text-slate-400 mt-0.5">
          <span>10 PSI</span>
          <span class="text-mintPop">Safe &le; 95 PSI</span>
          <span class="text-coralPop">&gt;100 Overpressure</span>
        </div>
      </div>

      <div>
        <div class="flex flex-wrap items-center justify-between gap-1 text-xs mb-1">
          <span class="text-skyPop font-semibold flex items-center gap-1.5">
            <i data-lucide="factory" class="w-3.5 h-3.5"></i>
            <span>Railroad Network Speed</span>
          </span>
          <span data-ctrl="rVal" class="font-mono tabular-nums font-bold text-skyPop">${INIT_RAIL}×</span>
        </div>
        <input data-ctrl="rRange" type="range" min="1" max="5" step="1" value="${INIT_RAIL}" aria-label="Railroad Network Speed" />
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <div class="px-2.5 py-1.5 rounded-xl bg-night/60 border border-white/10 text-[10px] font-mono tabular-nums text-slate-300">
          Goal: <strong class="text-mintPop">Output &ge; 80</strong> &amp; <strong class="text-goldStar">Urban &ge; 50%</strong> (&le;95 PSI)
        </div>
        <button type="button" data-ctrl="reset" class="btn-game btn-slate px-3 py-2 rounded-xl font-display font-bold text-xs flex items-center gap-1.5 shrink-0">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const pRange = controlsEl.querySelector('[data-ctrl="pRange"]');
  const pValEl = controlsEl.querySelector('[data-ctrl="pVal"]');
  const rRange = controlsEl.querySelector('[data-ctrl="rRange"]');
  const rValEl = controlsEl.querySelector('[data-ctrl="rVal"]');
  const resetBtn = controlsEl.querySelector('[data-ctrl="reset"]');

  let lastOutT = ''; let lastOutC = '';
  let lastUrbT = ''; let lastUrbC = '';
  let lastCo2T = '';
  let lastSafeT = ''; let lastSafeC = '';

  function emitLiveState() {
    if (disposed || !onLiveStateChange) return;
    const { output, urbanization, co2, overpressure, safeGreen } = computeMetrics();
    const safety = overpressure ? 'OVERPRESSURE WARNING' : safeGreen ? 'Safe Green' : 'Caution';
    onLiveStateChange(
      `Steam Engine & Factory Mill: pressure=${pressure} PSI, railSpeed=${railSpeed}x, output=${output} units, urbanization=${urbanization}%, CO2=${co2}, safety=${safety}.`
    );
  }

  function syncIndustrialState() {
    const { output, urbanization, co2, overpressure, caution, safeGreen } = computeMetrics();
    pValEl.textContent = `${pressure} PSI`;
    rValEl.textContent = `${railSpeed}×`;

    // Furnace color shifts amber -> coral -> danger red with pressure
    const pNorm = (pressure - 10) / 110;
    if (overpressure) {
      furnaceMat.color.copy(colDanger);
      furnaceMat.emissive.copy(colDanger);
      furnaceMat.emissiveIntensity = 1.05;
    } else {
      furnaceMat.color.copy(colAmber).lerp(colCoral, pNorm);
      furnaceMat.emissive.copy(colAmber).lerp(colCoral, pNorm);
      furnaceMat.emissiveIntensity = 0.25 + pNorm * 0.72;
    }

    // Scale miniature factory & urban buildings with Urbanization %
    const cityScale = 0.45 + (urbanization / 100) * 1.05;
    for (let i = 0; i < cityBuildings.length; i++) {
      const targetY = cityScale * (0.85 + (i % 3) * 0.14);
      cityBuildings[i].scale.set(1, targetY, 1);
    }

    // Cached HUD updates
    if (hudOut) {
      const nextT = `Output: ${output}`;
      const nextC = output >= 80
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/55 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/35 text-xs font-mono tabular-nums font-bold text-skyPop';
      if (nextT !== lastOutT) { hudOut.textContent = nextT; lastOutT = nextT; }
      if (nextC !== lastOutC) { hudOut.className = nextC; lastOutC = nextC; }
    }
    if (hudUrb) {
      const nextT = `Urban: ${urbanization}%`;
      const nextC = urbanization >= 50
        ? 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/55 text-xs font-mono tabular-nums font-bold text-goldStar'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-goldStar/30 text-xs font-mono tabular-nums font-bold text-goldStar';
      if (nextT !== lastUrbT) { hudUrb.textContent = nextT; lastUrbT = nextT; }
      if (nextC !== lastUrbC) { hudUrb.className = nextC; lastUrbC = nextC; }
    }
    if (hudCo2) {
      const co2Lvl = co2 > 75 ? 'High' : co2 > 45 ? 'Med' : 'Low';
      const nextT = `CO₂: ${co2Lvl} (${co2})`;
      if (nextT !== lastCo2T) { hudCo2.textContent = nextT; lastCo2T = nextT; }
    }
    if (hudSafe) {
      let sT = 'Boiler Safe';
      let sC = 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/55 text-xs font-mono font-bold text-mintPop';
      if (overpressure) {
        sT = 'Overpressure >100 PSI!';
        sC = 'px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/65 text-xs font-mono font-bold text-coralPop';
      } else if (caution) {
        sT = 'Caution (96–100 PSI)';
        sC = 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/55 text-xs font-mono font-bold text-goldStar';
      }
      if (sT !== lastSafeT) { hudSafe.textContent = sT; lastSafeT = sT; }
      if (sC !== lastSafeC) { hudSafe.className = sC; lastSafeC = sC; }
    }

    // Star 1 Mission: Output >= 80 AND Urbanization >= 50% AND Boiler Safety Green (<= 95 PSI)
    if (!missionDone && output >= 80 && urbanization >= 50 && safeGreen) {
      missionDone = true;
      SFX.correct();
      if (onMissionComplete) onMissionComplete('Industrial Powerhouse Tuned!');
    }
  }

  pRange.oninput = (ev) => {
    const prevOver = pressure > 100;
    pressure = parseInt(ev.target.value, 10);
    if (pressure > 100 && !prevOver) {
      SFX.locked();
    } else {
      SFX.tick();
    }
    syncIndustrialState();
    emitLiveState();
  };

  rRange.oninput = (ev) => {
    railSpeed = parseInt(ev.target.value, 10);
    SFX.tick();
    syncIndustrialState();
    emitLiveState();
  };

  resetBtn.onclick = () => {
    SFX.tap();
    pressure = INIT_PRESSURE;
    railSpeed = INIT_RAIL;
    pRange.value = String(INIT_PRESSURE);
    rRange.value = String(INIT_RAIL);
    syncIndustrialState();
    emitLiveState();
  };

  syncIndustrialState();
  emitLiveState();

  lab.startLoop((dt) => {
    if (disposed) return;
    clock += dt;

    const { overpressure, co2 } = computeMetrics();
    const spinSpeed = 1.2 + (pressure / 120) * 5.2;
    crankAngle += dt * spinSpeed;

    // Reciprocating piston, walking beam, flywheel & coupled textile gear
    const stroke = Math.sin(crankAngle);
    pistonRod.position.y = 2.05 + stroke * 0.42;
    walkingBeam.rotation.z = -stroke * 0.24;
    flywheelGroup.rotation.z -= dt * spinSpeed;
    loomGearGroup.rotation.z += dt * spinSpeed * 2.0;

    // Railroad locomotive shuttle speed scales with Rail Network Speed
    locoPos += locoDir * dt * (1.2 + railSpeed * 1.15);
    if (locoPos > 4.4) { locoPos = 4.4; locoDir = -1; }
    if (locoPos < -4.4) { locoPos = -4.4; locoDir = 1; }
    locoGroup.position.x = locoPos;
    locoGroup.rotation.y = locoDir > 0 ? 0 : Math.PI;

    // Rising smoke / CO2 spheres from smokestack
    const smokeRate = 0.28 + (pressure / 120) * 0.62;
    const smokeScaleBase = 0.55 + Math.min(1.0, co2 / 110) * 0.9;
    for (let i = 0; i < SMOKE_COUNT; i++) {
      const sb = smokeBalls[i];
      sb.phase = (sb.phase + dt * smokeRate) % 1;
      const t = sb.phase;
      sb.mesh.position.set(
        -4.02 + Math.sin(clock * 1.5 + i) * 0.18 + t * 0.95,
        3.85 + t * 2.6,
        -0.78 + Math.cos(clock * 1.2 + i) * 0.14
      );
      const sc = smokeScaleBase * (0.45 + t * 1.2);
      sb.mesh.scale.set(sc, sc, sc);
      sb.mat.opacity = (1 - t) * (0.38 + Math.min(0.45, co2 / 180));
    }

    // Overpressure warning pulse + boiler tremor
    if (overpressure) {
      warnRing.visible = true;
      const p = 0.95 + 0.18 * Math.sin(clock * 10);
      warnRing.scale.set(p, p, p);
      warnMat.opacity = 0.55 + 0.35 * Math.sin(clock * 10);
      boilerGroup.position.x = -3.2 + Math.sin(clock * 44) * 0.035;
    } else {
      warnRing.visible = false;
      boilerGroup.position.x = -3.2;
    }
  });

  return {
    get isFallback() {
      return lab.isFallback;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      if (pRange) pRange.oninput = null;
      if (rRange) rRange.oninput = null;
      if (resetBtn) resetBtn.onclick = null;
      if (orbit && typeof orbit.dispose === 'function') orbit.dispose();
      lab.dispose();
    },
    resetCamera() {
      if (orbit && typeof orbit.reset === 'function') orbit.reset();
    }
  };
}
