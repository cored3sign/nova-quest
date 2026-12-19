import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

// Level 6: Acids, Bases & The pH Scale — Glowing Glass Titration Beaker
export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 9.8,
    theta: 0.3,
    phi: 1.08,
    target: new THREE.Vector3(0, 1.55, 0),
    minRadius: 5.5,
    maxRadius: 18
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x34d399, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // Hotplate/Magnetic Stirrer Base
  const basePlate = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.32, 3.8),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.6 })
  );
  basePlate.position.y = 0.16;
  scene.add(basePlate);

  // Glass Beaker Outer Shell
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    roughness: 0.1,
    metalness: 0.15,
    transparent: true,
    opacity: 0.24,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const beaker = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.42, 3.0, 28, 1, true), glassMat);
  beaker.position.y = 1.82;
  scene.add(beaker);

  const beakerRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.06, 10, 32),
    new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.15, metalness: 0.35 })
  );
  beakerRim.rotation.x = Math.PI * 0.5;
  beakerRim.position.y = 3.32;
  scene.add(beakerRim);

  // Liquid Column
  const liquidMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0x9f1239,
    emissiveIntensity: 0.45,
    roughness: 0.18,
    metalness: 0.1,
    transparent: true,
    opacity: 0.85
  });
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.32, 1.9, 24), liquidMat);
  liquid.position.y = 1.28;
  scene.add(liquid);

  // Pipette / Burette Tip Above Beaker
  const pipette = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.05, 1.0, 12),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.65 })
  );
  pipette.position.set(0, 4.05, 0);
  scene.add(pipette);

  // Falling Droplet
  const dropMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.7,
    roughness: 0.15
  });
  const droplet = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), dropMat);
  droplet.position.set(0, 3.4, 0);
  droplet.visible = false;
  scene.add(droplet);

  // Floating bubbles inside liquid
  const bubbleMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xe0f2fe,
    emissiveIntensity: 0.5,
    transparent: true,
    opacity: 0.65
  });
  const bubbles = [];
  for (let i = 0; i < 12; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.06 + (i % 3) * 0.025, 8, 8), bubbleMat);
    const a = (i / 12) * Math.PI * 2;
    const r = 0.35 + (i % 4) * 0.22;
    b.position.set(Math.cos(a) * r, 0.5 + (i / 12) * 1.6, Math.sin(a) * r);
    scene.add(b);
    bubbles.push({ mesh: b, speed: 0.5 + (i % 5) * 0.18, r, a });
  }

  let ph = 2.4;
  let dropAnim = 0;
  let missionDone = false;

  const colAcid = new THREE.Color(0xf43f5e);
  const colNeutral = new THREE.Color(0x10b981);
  const colBase = new THREE.Color(0x8b5cf6);
  const tempColor = new THREE.Color();

  function getPhColor(val, out) {
    if (val <= 7) {
      out.copy(colAcid).lerp(colNeutral, Math.max(0, Math.min(1, val / 7)));
    } else {
      out.copy(colNeutral).lerp(colBase, Math.max(0, Math.min(1, (val - 7) / 7)));
    }
    return out;
  }

  function getPhLabel() {
    if (ph < 6.8) return 'Acidic';
    if (ph <= 7.2) return 'Neutral!';
    return 'Basic';
  }

  function isNeutral() {
    return ph >= 6.8 && ph <= 7.2;
  }

  // HUD
  hudEl.innerHTML = `
    <span data-hud="ph" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-rose-400">pH 2.4</span>
    <span data-hud="type" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-200">Acidic</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar">Target: pH 6.8–7.2</span>
  `;
  const hudPh = hudEl.querySelector('[data-hud="ph"]');
  const hudType = hudEl.querySelector('[data-hud="type"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // Controls
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-2">
        <button type="button" data-ctrl="addAcid" class="btn-game btn-slate py-2 px-3 rounded-xl text-xs font-display font-bold border border-rose-500/40 text-rose-300">+ Acid Drop (H⁺)</button>
        <button type="button" data-ctrl="addBase" class="btn-game btn-cyan py-2 px-3 rounded-xl text-xs font-display font-bold border border-violet-400/50">+ Base Drop (OH⁻)</button>
      </div>
      <div class="flex items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Add OH⁻ drops to raise pH from acid to emerald neutral (6.8–7.2).</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const btnAcid = controlsEl.querySelector('[data-ctrl="addAcid"]');
  const btnBase = controlsEl.querySelector('[data-ctrl="addBase"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Chemistry Level 6 (Acids & Bases): pH=${ph.toFixed(1)}, classification=${getPhLabel()}.`
    );
  }

  function updateUI() {
    const neu = isNeutral();
    hudPh.textContent = `pH ${ph.toFixed(1)}`;
    hudType.textContent = getPhLabel();

    if (ph < 6.8) {
      hudPh.className = 'px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/60 text-xs font-mono tabular-nums font-bold text-rose-300';
      hintEl.textContent = `Solution is acidic (excess H⁺). Add OH⁻ drops to neutralize.`;
    } else if (neu) {
      hudPh.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop';
      hudGoal.textContent = 'Neutralized!';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = 'H⁺ + OH⁻ → H₂O! Solution reached crisp emerald neutral pH.';
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('pH Master');
        }
      }
    } else {
      hudPh.className = 'px-2.5 py-1 rounded-lg bg-violet-500/20 border border-violet-400/60 text-xs font-mono tabular-nums font-bold text-violet-300';
      hintEl.textContent = `Overshot into basic (excess OH⁻). Add H⁺ drops to return to 7.0.`;
    }
    reportLiveState();
  }

  function triggerDrop(isAcid) {
    SFX.tap();
    dropAnim = 1.0;
    dropMat.color.setHex(isAcid ? 0xf43f5e : 0xa78bfa);
    dropMat.emissive.setHex(isAcid ? 0x9f1239 : 0x6d28d9);
    ph = Math.max(1.0, Math.min(13.5, ph + (isAcid ? -0.9 : 0.9)));
    updateUI();
  }

  function onAcid() { triggerDrop(true); }
  function onBase() { triggerDrop(false); }
  function onReset() {
    SFX.tap();
    ph = 2.4;
    hudGoal.textContent = 'Target: pH 6.8–7.2';
    hudGoal.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar';
    updateUI();
  }

  btnAcid.addEventListener('click', onAcid);
  btnBase.addEventListener('click', onBase);
  rstBtn.addEventListener('click', onReset);

  updateUI();

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-5 * dt);
    getPhColor(ph, tempColor);
    liquidMat.color.lerp(tempColor, smooth);
    liquidMat.emissive.lerp(tempColor, smooth);
    liquidMat.emissiveIntensity = 0.35 + (isNeutral() ? 0.25 : 0.1);

    if (dropAnim > 0) {
      dropAnim = Math.max(0, dropAnim - dt * 3.2);
      droplet.visible = true;
      droplet.position.y = 2.2 + dropAnim * 1.25;
    } else {
      droplet.visible = false;
    }

    for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i];
      b.mesh.position.y += b.speed * dt;
      if (b.mesh.position.y > 2.15) b.mesh.position.y = 0.45;
      const sway = elapsed * 0.8 + i;
      b.mesh.position.x = Math.cos(b.a + sway * 0.2) * b.r;
      b.mesh.position.z = Math.sin(b.a + sway * 0.2) * b.r;
    }
  });

  function dispose() {
    btnAcid.removeEventListener('click', onAcid);
    btnBase.removeEventListener('click', onBase);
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
