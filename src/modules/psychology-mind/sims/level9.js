import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.6,
    theta: 0.22,
    phi: 1.12,
    target: new THREE.Vector3(0, 1.3, 0),
    minRadius: 7,
    maxRadius: 23
  });

  // --- Neuron Soma (Cell Body) on the Left ---
  const somaMat = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0x6d28d9,
    emissiveIntensity: 0.45,
    roughness: 0.28,
    metalness: 0.22
  });
  const soma = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 14), somaMat);
  soma.position.set(-4.1, 1.3, 0);
  scene.add(soma);

  // Dendrite branches radiating from soma
  const dendriteSpecs = [
    [-4.9, 2.1, 0.5, 0.6, 0.4],
    [-5.0, 0.7, -0.5, -0.5, -0.3],
    [-4.7, 1.9, -0.7, 0.4, -0.6],
    [-4.8, 0.8, 0.7, -0.4, 0.5]
  ];
  for (let i = 0; i < dendriteSpecs.length; i++) {
    const ds = dendriteSpecs[i];
    const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 1.35, 8), somaMat);
    branch.position.set(ds[0], ds[1], ds[2]);
    branch.rotation.z = ds[3];
    branch.rotation.x = ds[4];
    scene.add(branch);
  }

  // --- Central Axon Core ---
  const axonMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    roughness: 0.3
  });
  const axon = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 7.6, 12), axonMat);
  axon.rotation.z = Math.PI / 2;
  axon.position.set(0.1, 1.3, 0);
  scene.add(axon);

  // --- 6 Segmented Myelin Sheath Rings along the Axon ---
  const MYELIN_COUNT = 6;
  const myelinMeshes = [];
  const myelinMats = [];
  for (let i = 0; i < MYELIN_COUNT; i++) {
    const mMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 0.25,
      roughness: 0.28,
      metalness: 0.25
    });
    const sheath = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.82, 14), mMat);
    sheath.rotation.z = Math.PI / 2;
    sheath.position.set(-2.55 + i * 1.08, 1.3, 0);
    scene.add(sheath);
    myelinMeshes.push(sheath);
    myelinMats.push(mMat);
  }

  // --- Synapse Terminal Bulb on the Right ---
  const termMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.4,
    roughness: 0.28
  });
  const terminal = new THREE.Mesh(new THREE.SphereGeometry(0.68, 14, 12), termMat);
  terminal.position.set(4.1, 1.3, 0);
  scene.add(terminal);

  // Action Potential Signal Pulses (3 glowing orbs zipping along the axon)
  const pulses = [];
  const pulseMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
  for (let i = 0; i < 3; i++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), pulseMat);
    scene.add(p);
    pulses.push({ mesh: p, u: i / 3 });
  }

  // --- Simulation State ---
  let reps = 2; // 0..20 deliberate practice reps
  let stretch = 35; // 10..100 challenge stretch (optimal productive struggle: 60..85%)
  let missionDone = false;

  const colThin = new THREE.Color(0x64748b);
  const colGold = new THREE.Color(0xfbbf24);
  const colSuper = new THREE.Color(0x34d399);

  function evaluatePlasticity() {
    // Stretch multiplier: too easy (<45%) gives slow growth; productive struggle (60..85%) gives max myelination; burnout (>92%) drops efficiency
    let stretchEff;
    if (stretch < 50) {
      stretchEff = 0.28 + (stretch / 50) * 0.32;
    } else if (stretch <= 85) {
      stretchEff = 0.65 + ((stretch - 50) / 35) * 0.35;
    } else {
      stretchEff = Math.max(0.45, 1.0 - ((stretch - 85) / 15) * 0.5);
    }

    const repFactor = reps / 20;
    const myelinLevel = Math.min(1, repFactor * stretchEff * 1.12);
    const signalSpeed = Math.round(24 + myelinLevel * 74); // 24% -> 98%
    const zoneLabel =
      stretch < 50 ? 'Comfort Zone (Slow)' : stretch <= 85 ? 'Growth Stretch!' : 'Overload Zone';
    return { myelinLevel, signalSpeed, zoneLabel };
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="spd" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Signal Speed: 28%</span>
    <span data-hud="mye" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-skyPop">Myelin: 6%</span>
    <span data-hud="zn" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">Comfort Zone (Slow)</span>
  `;
  const hudSpd = hudEl.querySelector('[data-hud="spd"]');
  const hudMye = hudEl.querySelector('[data-hud="mye"]');
  const hudZn = hudEl.querySelector('[data-hud="zn"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="repeat" class="w-3.5 h-3.5"></i>Deliberate Practice Reps
          </span>
          <span data-ctrl="repVal" class="font-mono tabular-nums font-bold text-skyPop">2 reps</span>
        </div>
        <input data-ctrl="repRng" type="range" min="0" max="20" step="1" value="2" aria-label="Deliberate Practice Reps" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="trending-up" class="w-3.5 h-3.5"></i>Challenge Stretch
          </span>
          <span data-ctrl="strVal" class="font-mono tabular-nums font-bold text-goldStar">35%</span>
        </div>
        <input data-ctrl="strRng" type="range" min="10" max="100" step="5" value="35" aria-label="Challenge Stretch" />
      </div>
      <div class="flex items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-mintPop font-semibold">Goal: Thicken myelin to ≥90% Signal Speed</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>Reset
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const repRng = controlsEl.querySelector('[data-ctrl="repRng"]');
  const strRng = controlsEl.querySelector('[data-ctrl="strRng"]');
  const repVal = controlsEl.querySelector('[data-ctrl="repVal"]');
  const strVal = controlsEl.querySelector('[data-ctrl="strVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { myelinLevel, signalSpeed, zoneLabel } = evaluatePlasticity();
    onLiveStateChange(
      `Psychology Lab 9 (Growth Mindset & Neuroplasticity): Practice Reps=${reps}/20, Challenge Stretch=${stretch}% (${zoneLabel}), Myelin Thickness=${Math.round(myelinLevel * 100)}%, Signal Speed=${signalSpeed}% (Target >= 90%).`
    );
  }

  function checkMission() {
    const { signalSpeed } = evaluatePlasticity();
    if (signalSpeed >= 90 && !missionDone) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Neuroplasticity Builder');
      }
    }
    reportLiveState();
  }

  function onRepInput(e) {
    reps = parseInt(e.target.value, 10);
    repVal.textContent = `${reps} reps`;
    SFX.tick();
    checkMission();
  }

  function onStrInput(e) {
    stretch = parseInt(e.target.value, 10);
    strVal.textContent = `${stretch}%`;
    SFX.tick();
    checkMission();
  }

  function onReset() {
    SFX.tap();
    reps = 2;
    stretch = 35;
    repRng.value = '2';
    strRng.value = '35';
    repVal.textContent = '2 reps';
    strVal.textContent = '35%';
    reportLiveState();
  }

  repRng.addEventListener('input', onRepInput);
  strRng.addEventListener('input', onStrInput);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let lastSpdStr = '';
  let lastMyeStr = '';
  let lastZnStr = '';

  lab.startLoop((dt, elapsed) => {
    const { myelinLevel, signalSpeed, zoneLabel } = evaluatePlasticity();
    const smooth = 1 - Math.exp(-6 * dt);

    // Myelin sheath thickness & luminescence scale with myelinLevel
    const targetRadScale = 0.52 + myelinLevel * 1.38;
    const targetCol = signalSpeed >= 90 ? colSuper : myelinLevel > 0.35 ? colGold : colThin;
    for (let i = 0; i < MYELIN_COUNT; i++) {
      const m = myelinMeshes[i];
      m.scale.x += (targetRadScale - m.scale.x) * smooth;
      m.scale.z += (targetRadScale - m.scale.z) * smooth;
      myelinMats[i].color.lerp(targetCol, smooth);
      myelinMats[i].emissive.lerp(targetCol, smooth);
      myelinMats[i].emissiveIntensity = 0.15 + myelinLevel * 0.65;
    }

    // Action-potential pulses zip along the axon faster with thicker myelin
    const pulseRate = 0.22 + (signalSpeed / 100) * 1.45;
    for (let i = 0; i < pulses.length; i++) {
      const p = pulses[i];
      p.u = (p.u + pulseRate * dt) % 1;
      const px = -3.4 + p.u * 7.2;
      p.mesh.position.set(px, 1.3 + Math.sin(p.u * Math.PI * 6) * 0.08, 0);
      p.mesh.scale.setScalar(0.75 + myelinLevel * 0.55);
    }

    soma.scale.setScalar(1 + Math.sin(elapsed * 3.5) * 0.04);
    terminal.scale.setScalar(1 + Math.sin(elapsed * 4.5 + 1) * 0.06);

    // HUD updates
    const spdStr = `Signal Speed: ${signalSpeed}%`;
    if (spdStr !== lastSpdStr) {
      lastSpdStr = spdStr;
      hudSpd.textContent = spdStr;
      hudSpd.className =
        signalSpeed >= 90
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
    }

    const myeStr = `Myelin: ${Math.round(myelinLevel * 100)}%`;
    if (myeStr !== lastMyeStr) {
      lastMyeStr = myeStr;
      hudMye.textContent = myeStr;
    }

    if (zoneLabel !== lastZnStr) {
      lastZnStr = zoneLabel;
      hudZn.textContent = zoneLabel;
      hudZn.className =
        zoneLabel === 'Growth Stretch!'
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
          : zoneLabel === 'Overload Zone'
            ? 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono font-bold text-coralPop'
            : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';
    }
  });

  function dispose() {
    repRng.removeEventListener('input', onRepInput);
    strRng.removeEventListener('input', onStrInput);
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
