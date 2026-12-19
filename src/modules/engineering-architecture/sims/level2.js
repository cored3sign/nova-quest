import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.4,
    theta: 0.42,
    phi: 1.08,
    target: new THREE.Vector3(0.4, 1.2, 0),
    minRadius: 7.5,
    maxRadius: 23
  });

  const floorGrid = new THREE.GridHelper(16, 16, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -2.0;
  scene.add(floorGrid);

  // --- Materials ---
  const cliffMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9, metalness: 0.08 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.72, metalness: 0.15 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.32, metalness: 0.75 });
  const timberMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.6, metalness: 0.05 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.2,
    roughness: 0.12,
    metalness: 0.5,
    transparent: true,
    opacity: 0.45
  });

  // --- Cliff & Anchor Pier ---
  const cliffBase = new THREE.Mesh(new THREE.BoxGeometry(6.8, 3.8, 5.2), cliffMat);
  cliffBase.position.set(-3.4, -0.1, 0);
  scene.add(cliffBase);

  const cliffCap = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.36, 5.4), concreteMat);
  cliffCap.position.set(-3.4, 1.98, 0);
  scene.add(cliffCap);

  // Fulcrum Pivot Ring (glowing stress indicator at cliff edge x=0)
  const stressMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.55,
    roughness: 0.28,
    metalness: 0.4
  });
  const fulcrumBlock = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 2.8, 12), concreteMat);
  fulcrumBlock.rotation.x = Math.PI * 0.5;
  fulcrumBlock.position.set(-0.2, 2.02, 0);
  scene.add(fulcrumBlock);

  const stressRing = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.08, 10, 22), stressMat);
  stressRing.position.set(-0.2, 2.02, 1.48);
  scene.add(stressRing);
  const stressRingBack = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.08, 10, 22), stressMat);
  stressRingBack.position.set(-0.2, 2.02, -1.48);
  scene.add(stressRingBack);

  // --- Cantilever Pivot Group ---
  const beamPivot = new THREE.Group();
  beamPivot.position.set(-0.2, 2.26, 0);
  scene.add(beamPivot);

  // Anchor Back-Span (left side, fixed length 4.4)
  const backBeam = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.34, 2.4), steelMat);
  backBeam.position.set(-2.2, 0.08, 0);
  beamPivot.add(backBeam);

  // Movable Counterweight Stack on Back-Span
  const cwGroup = new THREE.Group();
  cwGroup.position.set(-3.4, 0.25, 0);
  beamPivot.add(cwGroup);

  const cwBlocks = [];
  const cwMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.55 });
  const cwCapMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.4 });
  for (let i = 0; i < 6; i++) {
    const blk = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.28, 1.85), i === 0 ? cwCapMat : cwMat);
    blk.position.y = 0.14 + i * 0.3;
    cwGroup.add(blk);
    cwBlocks.push(blk);
  }

  // Extending Sky-Deck Overhang (scaled dynamically by overhang slider)
  const skyDeckGroup = new THREE.Group();
  beamPivot.add(skyDeckGroup);

  const deckSteel = new THREE.Mesh(new THREE.BoxGeometry(1, 0.3, 2.4), steelMat);
  deckSteel.position.set(0.5, 0.08, 0);
  skyDeckGroup.add(deckSteel);

  const deckTimber = new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, 2.24), timberMat);
  deckTimber.position.set(0.5, 0.27, 0);
  skyDeckGroup.add(deckTimber);

  const glassWallF = new THREE.Mesh(new THREE.BoxGeometry(1, 0.65, 0.06), glassMat);
  glassWallF.position.set(0.5, 0.62, 1.1);
  skyDeckGroup.add(glassWallF);

  const glassWallB = new THREE.Mesh(new THREE.BoxGeometry(1, 0.65, 0.06), glassMat);
  glassWallB.position.set(0.5, 0.62, -1.1);
  skyDeckGroup.add(glassWallB);

  const tipRail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.65, 2.26), glassMat);
  tipRail.position.set(5.0, 0.62, 0);
  beamPivot.add(tipRail);

  const tipBeam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 2.36), stressMat);
  tipBeam.position.set(5.0, 0.96, 0);
  beamPivot.add(tipBeam);

  // Subtle decorative architectural arch rib underneath the cliff anchor
  const archSupport = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.12, 8, 18, Math.PI * 0.5), steelMat);
  archSupport.position.set(-1.6, 0.85, 0);
  scene.add(archSupport);

  // --- State & Physics ---
  let overhang = 5.0; // 2.0 to 7.0 m (mapped 1:1 to 3D units * 0.85)
  let counterweight = 45; // 10 to 120 tons
  let missionDone = false;

  const colMint = new THREE.Color(0x34d399);
  const colMintEm = new THREE.Color(0x059669);
  const colAmber = new THREE.Color(0xfbbf24);
  const colAmberEm = new THREE.Color(0xb45309);
  const colRed = new THREE.Color(0xf87171);
  const colRedEm = new THREE.Color(0xb91c1c);

  function computeMetrics() {
    // Load moment scales quadratically with cantilever length (w*L^2 / 2)
    const loadTorque = Math.round(overhang * overhang * 12); // kN·m
    const anchorTorque = Math.round(counterweight * 8.2); // kN·m
    const ratio = anchorTorque / Math.max(1, loadTorque);
    const inGreenBand = ratio >= 1.2 && ratio <= 2.4 && overhang >= 4.5;
    return { loadTorque, anchorTorque, ratio, inGreenBand };
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="torque" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">SF: 1.00×</span>
    <span data-hud="span" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-slate-300">Overhang: 5.0m</span>
    <span data-hud="band" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-goldStar">Target: SF 1.2–2.4×</span>
  `;
  const hudTorque = hudEl.querySelector('[data-hud="torque"]');
  const hudSpan = hudEl.querySelector('[data-hud="span"]');
  const hudBand = hudEl.querySelector('[data-hud="band"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-3">
        <label class="block space-y-1">
          <div class="flex justify-between text-[11px] font-mono">
            <span class="text-slate-300">Counterweight</span>
            <span data-ctrl="cwVal" class="text-skyPop font-bold">45 t</span>
          </div>
          <input data-ctrl="cwSlider" type="range" min="15" max="120" step="5" value="45" class="w-full accent-skyPop" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-[11px] font-mono">
            <span class="text-slate-300">Deck Overhang</span>
            <span data-ctrl="ohVal" class="text-goldStar font-bold">5.0 m</span>
          </div>
          <input data-ctrl="ohSlider" type="range" min="2.5" max="7.0" step="0.5" value="5.0" class="w-full accent-goldStar" />
        </label>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Extend overhang ≥4.5m and balance safety factor in green band.</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const cwSlider = controlsEl.querySelector('[data-ctrl="cwSlider"]');
  const ohSlider = controlsEl.querySelector('[data-ctrl="ohSlider"]');
  const cwVal = controlsEl.querySelector('[data-ctrl="cwVal"]');
  const ohVal = controlsEl.querySelector('[data-ctrl="ohVal"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const m = computeMetrics();
    onLiveStateChange(
      `Engineering Level 2 (Cantilevers): Overhang=${overhang.toFixed(1)}m, Counterweight=${counterweight}t, SafetyFactor=${m.ratio.toFixed(2)}x, Balanced=${m.inGreenBand ? 'YES' : 'NO'}.`
    );
  }

  function syncUI() {
    cwVal.textContent = `${counterweight} t`;
    ohVal.textContent = `${overhang.toFixed(1)} m`;
    const m = computeMetrics();
    const visibleBlocks = Math.max(1, Math.min(6, Math.round((counterweight / 120) * 6)));
    for (let i = 0; i < cwBlocks.length; i++) {
      cwBlocks[i].visible = i < visibleBlocks;
    }

    hudSpan.textContent = `Overhang: ${overhang.toFixed(1)}m`;
    hudTorque.textContent = `SF: ${m.ratio.toFixed(2)}×`;

    if (m.inGreenBand) {
      hudTorque.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop';
      hudBand.textContent = 'GREEN BAND: Balanced!';
      hudBand.className = 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = `Bending torque balanced at ${m.ratio.toFixed(2)}× safety factor!`;
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Structural Visionary');
        }
      }
    } else if (m.ratio < 1.0) {
      hudTorque.className = 'px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/50 text-xs font-mono tabular-nums font-bold text-rose-300';
      hudBand.textContent = 'TIPPING! Add Counterweight';
      hudBand.className = 'px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/50 text-xs font-mono font-bold text-rose-300';
      hintEl.textContent = 'Overhang torque exceeds anchor! Increase counterweight or shorten span.';
    } else {
      hudTorque.className = 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/50 text-xs font-mono tabular-nums font-bold text-goldStar';
      hudBand.textContent = overhang < 4.5 ? 'Extend Deck ≥ 4.5m' : 'Target: SF 1.2–2.4×';
      hudBand.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-goldStar';
      hintEl.textContent = overhang < 4.5
        ? 'Great anchor! Extend deck overhang to at least 4.5m for a true sky-deck.'
        : m.ratio > 2.4
          ? 'Over-anchored — trim counterweight slightly into the 1.2–2.4× band.'
          : 'Almost balanced — nudge counterweight up a bit!';
    }
  }

  function onCwInput() {
    counterweight = Number(cwSlider.value);
    SFX.tap();
    syncUI();
    reportLiveState();
  }
  function onOhInput() {
    overhang = Number(ohSlider.value);
    SFX.tap();
    syncUI();
    reportLiveState();
  }
  function onReset() {
    SFX.tap();
    counterweight = 45;
    overhang = 5.0;
    cwSlider.value = '45';
    ohSlider.value = '5.0';
    syncUI();
    reportLiveState();
  }

  cwSlider.addEventListener('input', onCwInput);
  ohSlider.addEventListener('input', onOhInput);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);
    const m = computeMetrics();

    // Scale deck smoothly to overhang length
    const visualLen = overhang * 0.92;
    skyDeckGroup.scale.x += (visualLen - skyDeckGroup.scale.x) * smooth;
    tipRail.position.x = skyDeckGroup.scale.x;
    tipBeam.position.x = skyDeckGroup.scale.x;

    // Tilt beam based on torque imbalance
    let targetTilt = 0;
    if (m.ratio < 1.0) {
      targetTilt = -Math.min(0.28, (1.0 - m.ratio) * 0.45);
    } else if (m.ratio > 2.4) {
      targetTilt = Math.min(0.08, (m.ratio - 2.4) * 0.03);
    } else {
      targetTilt = Math.sin(elapsed * 1.6) * 0.006;
    }
    beamPivot.rotation.z += (targetTilt - beamPivot.rotation.z) * smooth;

    const targetCol = m.inGreenBand ? colMint : m.ratio < 1.0 ? colRed : colAmber;
    const targetEm = m.inGreenBand ? colMintEm : m.ratio < 1.0 ? colRedEm : colAmberEm;
    stressMat.color.lerp(targetCol, smooth);
    stressMat.emissive.lerp(targetEm, smooth);
  });

  function dispose() {
    cwSlider.removeEventListener('input', onCwInput);
    ohSlider.removeEventListener('input', onOhInput);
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
