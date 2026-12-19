import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

// Level 7: States of Matter & Kinetic Energy — 24-Molecule Thermal Chamber
export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 10.4,
    theta: 0.42,
    phi: 1.08,
    target: new THREE.Vector3(0, 1.55, 0),
    minRadius: 5.8,
    maxRadius: 19
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // Translucent Containment Box
  const chamberGeo = new THREE.BoxGeometry(4.2, 3.2, 3.2);
  const chamberBox = new THREE.Mesh(
    chamberGeo,
    new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.1,
      roughness: 0.15,
      metalness: 0.3
    })
  );
  chamberBox.position.set(0, 1.75, 0);
  scene.add(chamberBox);

  const wireEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(chamberGeo),
    new THREE.LineBasicMaterial({ color: 0x38bdf8 })
  );
  wireEdges.position.copy(chamberBox.position);
  scene.add(wireEdges);

  // Base Heater Plate
  const heaterMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    emissive: 0x0f172a,
    emissiveIntensity: 0.5,
    roughness: 0.38,
    metalness: 0.65
  });
  const heater = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.2, 3.4), heaterMat);
  heater.position.set(0, 0.1, 0);
  scene.add(heater);

  // 24 Glowing Molecules (4x2x3 lattice for Solid state)
  const molMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.55,
    roughness: 0.22,
    metalness: 0.35
  });
  const molGeo = new THREE.SphereGeometry(0.2, 12, 10);

  const particles = [];
  let idx = 0;
  for (let ix = 0; ix < 4; ix++) {
    for (let iy = 0; iy < 2; iy++) {
      for (let iz = 0; iz < 3; iz++) {
        const home = new THREE.Vector3(
          -1.2 + ix * 0.8,
          0.55 + iy * 0.72,
          -0.8 + iz * 0.8
        );
        const m = new THREE.Mesh(molGeo, molMat);
        m.position.copy(home);
        scene.add(m);
        particles.push({
          mesh: m,
          home,
          vel: new THREE.Vector3(
            Math.cos(idx * 1.7) * 1.8,
            Math.sin(idx * 2.3) * 1.6,
            Math.cos(idx * 2.9) * 1.7
          ),
          phase: idx * 0.85
        });
        idx++;
      }
    }
  }

  let temp = 150; // Kelvin (50..600)
  let seenSolid = true;
  let seenLiquid = false;
  let seenGas = false;
  let missionDone = false;

  const colCold = new THREE.Color(0x38bdf8);
  const colMid = new THREE.Color(0x34d399);
  const colHot = new THREE.Color(0xf97316);
  const colHeatOff = new THREE.Color(0x0f172a);
  const colHeatOn = new THREE.Color(0xea580c);
  const targetMolCol = new THREE.Color();

  function getPhase() {
    if (temp < 260) return 'Solid';
    if (temp < 410) return 'Liquid';
    return 'Gas';
  }

  // HUD
  hudEl.innerHTML = `
    <span data-hud="temp" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">150 K</span>
    <span data-hud="phase" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-200">Solid</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar">Phases: 1/3</span>
  `;
  const hudTemp = hudEl.querySelector('[data-hud="temp"]');
  const hudPhase = hudEl.querySelector('[data-hud="phase"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // Controls
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="flex items-center gap-3">
        <span class="text-xs font-bold text-slate-300 shrink-0">Temp (K)</span>
        <input data-ctrl="slider" type="range" min="50" max="600" step="10" value="150" class="flex-1 accent-amber-400" />
        <span data-ctrl="val" class="w-10 text-right font-mono text-xs font-bold text-amber-300">150K</span>
      </div>
      <div class="grid grid-cols-3 gap-2 text-[11px] font-mono text-center">
        <div data-pill="solid" class="py-1 rounded-lg bg-mintPop/20 border border-mintPop/60 text-mintPop font-bold">Solid</div>
        <div data-pill="liquid" class="py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400">Liquid</div>
        <div data-pill="gas" class="py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400">Gas</div>
      </div>
      <div class="flex items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Raise temperature to observe Solid → Liquid → Gas particle energy.</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const slider = controlsEl.querySelector('[data-ctrl="slider"]');
  const valEl = controlsEl.querySelector('[data-ctrl="val"]');
  const pillSolid = controlsEl.querySelector('[data-pill="solid"]');
  const pillLiquid = controlsEl.querySelector('[data-pill="liquid"]');
  const pillGas = controlsEl.querySelector('[data-pill="gas"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Chemistry Level 7 (States of Matter): temperature=${temp}K, phase=${getPhase()}.`
    );
  }

  function updateUI() {
    const p = getPhase();
    slider.value = String(temp);
    valEl.textContent = `${temp}K`;
    hudTemp.textContent = `${temp} K`;
    hudPhase.textContent = p;

    if (p === 'Solid') seenSolid = true;
    if (p === 'Liquid') seenLiquid = true;
    if (p === 'Gas') seenGas = true;

    const count = (seenSolid ? 1 : 0) + (seenLiquid ? 1 : 0) + (seenGas ? 1 : 0);
    pillSolid.className = seenSolid
      ? 'py-1 rounded-lg bg-mintPop/20 border border-mintPop/60 text-mintPop font-bold'
      : 'py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400';
    pillLiquid.className = seenLiquid
      ? 'py-1 rounded-lg bg-mintPop/20 border border-mintPop/60 text-mintPop font-bold'
      : 'py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400';
    pillGas.className = seenGas
      ? 'py-1 rounded-lg bg-mintPop/20 border border-mintPop/60 text-mintPop font-bold'
      : 'py-1 rounded-lg bg-night/70 border border-white/10 text-slate-400';

    if (count === 3) {
      hudGoal.textContent = 'All 3 Phases!';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = 'Higher temperature = higher average kinetic energy & faster collisions!';
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Phase Pilot');
        }
      }
    } else {
      hudGoal.textContent = `Phases: ${count}/3`;
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar';
      hintEl.textContent = p === 'Solid'
        ? 'Solid: molecules vibrate in place inside a rigid lattice.'
        : p === 'Liquid'
          ? 'Liquid: molecules slide past each other near the chamber floor.'
          : 'Gas: molecules zip fast and fill the entire container!';
    }
    reportLiveState();
  }

  function onSlider() {
    temp = Number(slider.value);
    updateUI();
  }
  function onReset() {
    SFX.tap();
    temp = 150;
    seenSolid = true;
    seenLiquid = false;
    seenGas = false;
    for (let i = 0; i < particles.length; i++) {
      particles[i].mesh.position.copy(particles[i].home);
    }
    updateUI();
  }

  slider.addEventListener('input', onSlider);
  rstBtn.addEventListener('click', onReset);

  updateUI();

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-6 * dt);
    const p = getPhase();
    const normT = (temp - 50) / 550;

    if (normT < 0.5) targetMolCol.copy(colCold).lerp(colMid, normT * 2);
    else targetMolCol.copy(colMid).lerp(colHot, (normT - 0.5) * 2);

    molMat.color.lerp(targetMolCol, smooth);
    molMat.emissive.lerp(targetMolCol, smooth);
    heaterMat.emissive.lerp(colHeatOn.clone().lerp(colHeatOff, 1 - normT), smooth);

    const speedFactor = 0.4 + normT * 2.4;
    for (let i = 0; i < particles.length; i++) {
      const pt = particles[i];
      const pos = pt.mesh.position;

      if (p === 'Solid') {
        const amp = 0.04 + normT * 0.14;
        const tx = pt.home.x + Math.sin(elapsed * 10 + pt.phase) * amp;
        const ty = pt.home.y + Math.cos(elapsed * 11 + pt.phase) * amp;
        const tz = pt.home.z + Math.sin(elapsed * 9 + pt.phase * 1.3) * amp;
        pos.x += (tx - pos.x) * smooth;
        pos.y += (ty - pos.y) * smooth;
        pos.z += (tz - pos.z) * smooth;
      } else if (p === 'Liquid') {
        pos.x += pt.vel.x * dt * speedFactor * 0.65;
        pos.y += pt.vel.y * dt * speedFactor * 0.45;
        pos.z += pt.vel.z * dt * speedFactor * 0.65;
        if (pos.x < -1.85 || pos.x > 1.85) { pt.vel.x *= -1; pos.x = THREE.MathUtils.clamp(pos.x, -1.85, 1.85); }
        if (pos.z < -1.35 || pos.z > 1.35) { pt.vel.z *= -1; pos.z = THREE.MathUtils.clamp(pos.z, -1.35, 1.35); }
        if (pos.y < 0.42 || pos.y > 1.65) { pt.vel.y *= -1; pos.y = THREE.MathUtils.clamp(pos.y, 0.42, 1.65); }
      } else {
        pos.x += pt.vel.x * dt * speedFactor;
        pos.y += pt.vel.y * dt * speedFactor;
        pos.z += pt.vel.z * dt * speedFactor;
        if (pos.x < -1.85 || pos.x > 1.85) { pt.vel.x *= -1; pos.x = THREE.MathUtils.clamp(pos.x, -1.85, 1.85); }
        if (pos.z < -1.35 || pos.z > 1.35) { pt.vel.z *= -1; pos.z = THREE.MathUtils.clamp(pos.z, -1.35, 1.35); }
        if (pos.y < 0.42 || pos.y > 3.12) { pt.vel.y *= -1; pos.y = THREE.MathUtils.clamp(pos.y, 0.42, 3.12); }
      }
    }
  });

  function dispose() {
    slider.removeEventListener('input', onSlider);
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
