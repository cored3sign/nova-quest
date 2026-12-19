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
    theta: 0.42,
    phi: 1.05,
    target: new THREE.Vector3(0, 0.9, 0),
    minRadius: 7.5,
    maxRadius: 24
  });

  const floorGrid = new THREE.GridHelper(16, 16, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- Materials ---
  const grassMat = new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.88, metalness: 0.05 });
  const timberMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.7, metalness: 0.06 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.35 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.72 });
  const windowMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.85,
    roughness: 0.2
  });
  const solarMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    emissive: 0x0369a1,
    emissiveIntensity: 0.35,
    roughness: 0.18,
    metalness: 0.75
  });
  const batteryGlowMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.65,
    roughness: 0.22
  });

  // Ground Island Plinth
  const island = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.34, 6.8), grassMat);
  island.position.set(0, 0.17, 0);
  scene.add(island);

  // --- Eco-Town Houses ---
  const houseCoords = [
    [-2.8, 1.4],
    [-1.4, 1.8],
    [-2.7, -0.5]
  ];
  for (let i = 0; i < houseCoords.length; i++) {
    const hx = houseCoords[i][0];
    const hz = houseCoords[i][1];
    const h = new THREE.Group();
    h.position.set(hx, 0.34, hz);
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.82, 0.95), timberMat);
    body.position.y = 0.41;
    h.add(body);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.84, 0.56, 4), roofMat);
    roof.rotation.y = Math.PI * 0.25;
    roof.position.y = 1.08;
    h.add(roof);
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.08), windowMat);
    win.position.set(0, 0.42, 0.47);
    h.add(win);
    scene.add(h);
  }

  // --- Central Battery Core ---
  const battBase = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 0.3, 18), roofMat);
  battBase.position.set(0.2, 0.48, -0.2);
  scene.add(battBase);

  const battShell = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 1.9, 18), new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.15,
    metalness: 0.25,
    transparent: true,
    opacity: 0.28
  }));
  battShell.position.set(0.2, 1.56, -0.2);
  scene.add(battShell);

  const battCore = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.65, 16), batteryGlowMat);
  battCore.position.set(0.2, 1.44, -0.2);
  scene.add(battCore);

  // --- Tilting Solar Panel Array ---
  const solarPivots = [];
  const solarCoords = [
    [2.3, 1.2],
    [3.5, 1.2],
    [2.3, -0.4],
    [3.5, -0.4]
  ];
  for (let i = 0; i < solarCoords.length; i++) {
    const sx = solarCoords[i][0];
    const sz = solarCoords[i][1];
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.72, 8), steelMat);
    post.position.set(sx, 0.7, sz);
    scene.add(post);

    const pivot = new THREE.Group();
    pivot.position.set(sx, 1.06, sz);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.07, 1.15), solarMat);
    pivot.add(panel);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.05, 1.22), steelMat);
    frame.position.y = -0.02;
    pivot.add(frame);
    scene.add(pivot);
    solarPivots.push(pivot);
  }

  // --- Spinning Wind Turbine ---
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 3.0, 12), steelMat);
  tower.position.set(-1.5, 1.84, -2.0);
  scene.add(tower);

  const rotorGroup = new THREE.Group();
  rotorGroup.position.set(-1.5, 3.34, -1.82);
  scene.add(rotorGroup);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), steelMat);
  rotorGroup.add(nose);
  for (let i = 0; i < 3; i++) {
    const bladePivot = new THREE.Group();
    bladePivot.rotation.z = (i * Math.PI * 2) / 3;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.15, 0.04), new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.3
    }));
    blade.position.y = 0.62;
    bladePivot.add(blade);
    rotorGroup.add(bladePivot);
  }

  // --- Orbiting Sun Orb ---
  const sunMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xfbbf24,
    emissiveIntensity: 0.95
  });
  const sunOrb = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 12), sunMat);
  sunOrb.position.set(0, 4.5, -2.5);
  scene.add(sunOrb);

  // --- State ---
  let tiltDeg = 10; // 0..60
  let batteryKwh = 35; // 20..120
  let missionDone = false;

  const colMint = new THREE.Color(0x34d399);
  const colMintEm = new THREE.Color(0x059669);
  const colAmber = new THREE.Color(0xfbbf24);
  const colAmberEm = new THREE.Color(0xb45309);
  const colRed = new THREE.Color(0xf87171);
  const colRedEm = new THREE.Color(0xb91c1c);
  const colSun = new THREE.Color(0xfef08a);
  const colMoon = new THREE.Color(0x94a3b8);

  function computeUptimePct() {
    // Optimal tilt around 30-35 degrees
    const tiltEff = Math.max(0.45, 1 - Math.abs(tiltDeg - 32) / 55);
    const solarHarvest = tiltEff * 100;
    // Need both strong solar harvest AND enough battery storage for nighttime
    const storageScore = Math.min(1.0, batteryKwh / 80);
    const pct = Math.min(100, Math.round(58 + solarHarvest * 0.22 + storageScore * 20));
    return pct;
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="power" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">24h Power: 80%</span>
    <span data-hud="clock" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-skyPop">12:00 Day</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-slate-300">Goal: ≥ 95%</span>
  `;
  const hudPower = hudEl.querySelector('[data-hud="power"]');
  const hudClock = hudEl.querySelector('[data-hud="clock"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-3">
        <label class="block space-y-1">
          <div class="flex justify-between text-[11px] font-mono">
            <span class="text-slate-300">Solar Tilt</span>
            <span data-ctrl="tiltVal" class="text-skyPop font-bold">10°</span>
          </div>
          <input data-ctrl="tiltSlider" type="range" min="0" max="60" step="5" value="10" class="w-full accent-skyPop" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-[11px] font-mono">
            <span class="text-slate-300">Battery Storage</span>
            <span data-ctrl="batVal" class="text-mintPop font-bold">35 kWh</span>
          </div>
          <input data-ctrl="batSlider" type="range" min="20" max="120" step="5" value="35" class="w-full accent-mintPop" />
        </label>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Aim solar panels near ~32° &amp; expand battery storage to reach ≥95%.</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const tiltSlider = controlsEl.querySelector('[data-ctrl="tiltSlider"]');
  const batSlider = controlsEl.querySelector('[data-ctrl="batSlider"]');
  const tiltVal = controlsEl.querySelector('[data-ctrl="tiltVal"]');
  const batVal = controlsEl.querySelector('[data-ctrl="batVal"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Engineering Level 5 (Solar Microgrid): Tilt=${tiltDeg}deg, Battery=${batteryKwh}kWh, Uptime=${computeUptimePct()}%.`
    );
  }

  function syncUI() {
    tiltVal.textContent = `${tiltDeg}°`;
    batVal.textContent = `${batteryKwh} kWh`;
    const pct = computeUptimePct();
    hudPower.textContent = `24h Power: ${pct}%`;

    if (pct >= 95) {
      hudPower.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop';
      hudGoal.textContent = 'GRID RESILIENT!';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = `Eco-town runs at ${pct}% power through both day and night!`;
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Grid Architect');
        }
      }
    } else {
      hudPower.className = pct >= 85
        ? 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/50 text-xs font-mono tabular-nums font-bold text-goldStar'
        : 'px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/50 text-xs font-mono tabular-nums font-bold text-rose-300';
      hudGoal.textContent = 'Goal: ≥ 95%';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-slate-300';
      hintEl.textContent = batteryKwh < 75
        ? 'Nighttime shortfall! Increase battery storage to store daytime solar.'
        : 'Adjust solar tilt closer to 30°–35° for maximum daily harvest.';
    }
  }

  function onInput() {
    tiltDeg = Number(tiltSlider.value);
    batteryKwh = Number(batSlider.value);
    SFX.tap();
    syncUI();
    reportLiveState();
  }
  function onReset() {
    SFX.tap();
    tiltDeg = 10;
    batteryKwh = 35;
    tiltSlider.value = '10';
    batSlider.value = '35';
    syncUI();
    reportLiveState();
  }

  tiltSlider.addEventListener('input', onInput);
  batSlider.addEventListener('input', onInput);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  let lastHour = -1;

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);
    const pct = computeUptimePct();

    // Wind turbine spins smoothly
    rotorGroup.rotation.z -= dt * 2.4;

    // Tilt solar panels
    const targetRad = (tiltDeg * Math.PI) / 180;
    for (let i = 0; i < solarPivots.length; i++) {
      solarPivots[i].rotation.x += (targetRad - solarPivots[i].rotation.x) * smooth;
    }

    // Day/night sun orbit (12s full 24h cycle)
    const phase = (elapsed * 0.52) % (Math.PI * 2);
    const isDay = Math.sin(phase) > 0;
    sunOrb.position.set(Math.cos(phase) * 5.8, Math.max(0.8, Math.sin(phase) * 4.8 + 0.8), -2.2);
    sunMat.color.lerp(isDay ? colSun : colMoon, smooth);
    sunMat.emissiveIntensity = isDay ? 0.95 : 0.2;

    // Windows glow brighter at night
    windowMat.emissiveIntensity = isDay ? 0.25 : (pct >= 80 ? 0.95 : 0.4);

    // Battery core height responds to storage & charge cycle
    const chargeBase = Math.min(1, batteryKwh / 100);
    const cycleMod = isDay ? 1.0 : (0.65 + 0.3 * chargeBase);
    const fill = Math.max(0.18, Math.min(1.0, chargeBase * cycleMod));
    battCore.scale.y += (fill - battCore.scale.y) * smooth;
    battCore.position.y = 0.62 + battCore.scale.y * 0.825;

    batteryGlowMat.color.lerp(pct >= 95 ? colMint : pct >= 82 ? colAmber : colRed, smooth);
    batteryGlowMat.emissive.lerp(pct >= 95 ? colMintEm : pct >= 82 ? colAmberEm : colRedEm, smooth);

    const hour = Math.floor(((phase / (Math.PI * 2)) * 24 + 6) % 24);
    if (hour !== lastHour) {
      lastHour = hour;
      const hh = hour < 10 ? `0${hour}` : `${hour}`;
      hudClock.textContent = `${hh}:00 ${isDay ? 'Day' : 'Night'}`;
    }
  });

  function dispose() {
    tiltSlider.removeEventListener('input', onInput);
    batSlider.removeEventListener('input', onInput);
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
