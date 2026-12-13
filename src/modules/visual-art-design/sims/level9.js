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
    theta: 0.14,
    phi: 1.32,
    target: new THREE.Vector3(0, 1.65, 0),
    minRadius: 6.5,
    maxRadius: 19
  });

  // --- Sculptural Cutout Stage & Negative Space Backdrop ---
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(10.8, 0.28, 6.4),
    new THREE.MeshStandardMaterial({ color: 0x1b2234, roughness: 0.85 })
  );
  floor.position.set(0, -0.14, 0);
  scene.add(floor);

  const backdropMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.92
  });
  const backdrop = new THREE.Mesh(new THREE.BoxGeometry(10.8, 5.4, 0.22), backdropMat);
  backdrop.position.set(0, 2.6, -2.8);
  scene.add(backdrop);

  // --- Iconic Hero Silhouette (Golden Portal Arch + Floating Sphere) ---
  const heroGroup = new THREE.Group();
  heroGroup.position.set(0, 0, 0);
  scene.add(heroGroup);

  const heroMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xd97706,
    emissiveIntensity: 0.34,
    roughness: 0.28,
    metalness: 0.18
  });

  const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.65, 0.45), heroMat);
  leftPillar.position.set(-1.05, 1.325, 0);
  heroGroup.add(leftPillar);

  const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.65, 0.45), heroMat);
  rightPillar.position.set(1.05, 1.325, 0);
  heroGroup.add(rightPillar);

  const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.42, 0.45), heroMat);
  lintel.position.set(0, 2.86, 0);
  heroGroup.add(lintel);

  const innerOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 16, 12),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.4,
      roughness: 0.22
    })
  );
  innerOrb.position.set(0, 1.45, 0);
  heroGroup.add(innerOrb);

  // --- 14 Clutter Shards / Distractor Blocks crowding the Hero ---
  const clutterSpecs = [
    [-1.7, 0.6, 0.7], [1.75, 0.75, 0.65], [-2.1, 2.1, 0.4], [2.15, 2.25, 0.35],
    [-0.5, 0.5, 1.15], [0.65, 0.55, 1.1], [-1.45, 3.25, 0.25], [1.5, 3.3, 0.2],
    [-2.85, 1.2, -0.5], [2.9, 1.35, -0.45], [-0.85, 2.3, -1.1], [0.95, 2.4, -1.05],
    [-2.4, 3.05, -0.8], [2.5, 2.95, -0.85]
  ];
  const clutterMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.65,
    metalness: 0.15
  });
  const clutterMeshes = [];
  for (let i = 0; i < clutterSpecs.length; i++) {
    const sp = clutterSpecs[i];
    const sz = 0.55 + (i % 3) * 0.18;
    const m = new THREE.Mesh(new THREE.BoxGeometry(sz, sz * 1.15, sz), clutterMat);
    m.position.set(sp[0], sp[1], sp[2]);
    m.rotation.set(i * 0.3, i * 0.5, i * 0.2);
    scene.add(m);
    clutterMeshes.push({ mesh: m, base: sp });
  }

  // --- Simulation State ---
  let clutter = 85; // 0..100%
  let breathingRoom = 20; // 0..100%
  let missionDone = false;

  function evaluateClarity() {
    const clarity = Math.max(0, Math.min(100, Math.round((100 - clutter) * 0.62 + breathingRoom * 0.38)));
    const goalMet = clarity >= 85;
    let label = 'Visual Noise Overload';
    if (goalMet) {
      label = 'Iconic Figure-Ground';
    } else if (clarity >= 65) {
      label = 'Emerging Silhouette';
    } else if (clarity >= 40) {
      label = 'Crowded Frame';
    }
    return { clarity, label, goalMet };
  }

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="clarity" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-coralPop">Clarity: 17%</span>
    <span data-hud="label" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar">Visual Noise Overload</span>
  `;
  const hudClarity = hudEl.querySelector('[data-hud="clarity"]');
  const hudLabel = hudEl.querySelector('[data-hud="label"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-coralPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="box" class="w-3.5 h-3.5"></i>Visual Clutter
          </span>
          <span data-ctrl="clutVal" class="font-mono tabular-nums font-bold text-coralPop">85%</span>
        </div>
        <input data-ctrl="clutRng" type="range" min="0" max="100" step="5" value="85" aria-label="Visual Clutter" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>Negative Space Breathing Room
          </span>
          <span data-ctrl="roomVal" class="font-mono tabular-nums font-bold text-skyPop">20%</span>
        </div>
        <input data-ctrl="roomRng" type="range" min="0" max="100" step="5" value="20" aria-label="Negative Space Breathing Room" />
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-slate-400">Goal: Clear clutter &amp; open margin to ≥ 85% Clarity</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const clutRng = controlsEl.querySelector('[data-ctrl="clutRng"]');
  const roomRng = controlsEl.querySelector('[data-ctrl="roomRng"]');
  const clutVal = controlsEl.querySelector('[data-ctrl="clutVal"]');
  const roomVal = controlsEl.querySelector('[data-ctrl="roomVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { clarity, label } = evaluateClarity();
    onLiveStateChange(
      `Visual Art Studio 9 (Negative Space & Figure-Ground): Visual Clutter=${clutter}%, Negative Space Margin=${breathingRoom}%. Figure-Ground Clarity=${clarity}% (${label}).`
    );
  }

  function onClutInput(e) {
    clutter = parseInt(e.target.value, 10);
    clutVal.textContent = `${clutter}%`;
    SFX.tick();
    reportLiveState();
  }

  function onRoomInput(e) {
    breathingRoom = parseInt(e.target.value, 10);
    roomVal.textContent = `${breathingRoom}%`;
    SFX.tick();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    clutter = 85;
    breathingRoom = 20;
    clutRng.value = '85';
    roomRng.value = '20';
    clutVal.textContent = '85%';
    roomVal.textContent = '20%';
    reportLiveState();
  }

  clutRng.addEventListener('input', onClutInput);
  roomRng.addEventListener('input', onRoomInput);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let curClut = clutter / 100;
  let curRoom = breathingRoom / 100;
  let lastClarityStr = '';
  let lastLabelStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-6.5 * dt);
    curClut += (clutter / 100 - curClut) * smooth;
    curRoom += (breathingRoom / 100 - curRoom) * smooth;

    // Gentle levitation of focal orb
    innerOrb.position.y = 1.45 + Math.sin(elapsed * 2.2) * 0.1;

    // Breathing room pushes backdrop & scales hero margin cleanly
    backdrop.position.z = -1.6 - curRoom * 1.9;
    const marginSpread = 1 + curRoom * 1.35;

    for (let i = 0; i < clutterMeshes.length; i++) {
      const item = clutterMeshes[i];
      const threshold = i / clutterMeshes.length;
      const activeScale = Math.max(0.01, Math.min(1, (curClut - threshold * 0.85) * 3.5));
      item.mesh.visible = activeScale > 0.04;
      item.mesh.scale.setScalar(activeScale);
      item.mesh.position.set(
        item.base[0] * marginSpread,
        item.base[1] + Math.sin(elapsed * 1.6 + i) * 0.08 * curClut,
        item.base[2]
      );
      item.mesh.rotation.y += dt * 0.45 * (i % 2 === 0 ? 1 : -1);
    }

    const { clarity, label, goalMet } = evaluateClarity();

    if (!missionDone && goalMet) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Minimalist Curator');
      }
      reportLiveState();
    }

    const clarityStr = `Clarity: ${clarity}%`;
    if (clarityStr !== lastClarityStr) {
      lastClarityStr = clarityStr;
      hudClarity.textContent = clarityStr;
      hudClarity.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
        : clarity >= 60
          ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar'
          : 'px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono tabular-nums font-bold text-coralPop';
    }

    if (label !== lastLabelStr) {
      lastLabelStr = label;
      hudLabel.textContent = label;
      hudLabel.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop';
    }
  });

  function dispose() {
    clutRng.removeEventListener('input', onClutInput);
    roomRng.removeEventListener('input', onRoomInput);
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
