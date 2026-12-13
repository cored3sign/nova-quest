import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { fov: 46 });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 9.8,
    theta: 0.18,
    phi: 1.38,
    target: new THREE.Vector3(0, 1.5, 0),
    minRadius: 5.5,
    maxRadius: 17
  });

  // --- Gimbal Pedestal ---
  const basePlate = new THREE.Mesh(
    new THREE.CylinderGeometry(2.0, 2.25, 0.25, 20),
    new THREE.MeshStandardMaterial({ color: 0x263147, roughness: 0.75 })
  );
  basePlate.position.y = 0.125;
  scene.add(basePlate);

  // Reference scale ring around pivot
  const pivotRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.75, 0.04, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5 })
  );
  pivotRing.position.y = 1.5;
  scene.add(pivotRing);

  // --- Tilting Architectural Column (Banded so foreshortening compression pops!) ---
  const columnPivot = new THREE.Group();
  columnPivot.position.set(0, 1.5, 0);
  scene.add(columnPivot);

  const shaftMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.45,
    metalness: 0.12
  });
  const bandMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    roughness: 0.32
  });
  const capMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xb45309,
    emissiveIntensity: 0.28,
    roughness: 0.3,
    metalness: 0.25
  });

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 4.4, 16), shaftMat);
  columnPivot.add(shaft);

  // 5 equally spaced measurement rings along the column shaft
  for (let i = -2; i <= 2; i++) {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.14, 16), bandMat);
    ring.position.y = i * 0.9;
    columnPivot.add(ring);
  }

  // Golden capital (top end that tilts toward the camera!)
  const capital = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.32, 1.22), capMat);
  capital.position.y = 2.34;
  columnPivot.add(capital);

  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), capMat);
  finial.position.y = 2.74;
  columnPivot.add(finial);

  // Darker plinth at the bottom end
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(1.28, 0.36, 1.28),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.65 })
  );
  plinth.position.y = -2.36;
  columnPivot.add(plinth);

  // --- Simulation State ---
  let tiltDeg = 10; // 0..80° toward camera
  let fovDeg = 46; // 22..88°
  let sawWide = false;
  let sawTele = false;
  let sawForeshorten = false;
  let missionDone = false;

  function fovToFocalMm(fov) {
    // Approximate 35mm-equivalent focal length from vertical FOV
    const rad = (fov * Math.PI) / 180;
    return Math.round(12 / Math.tan(rad / 2));
  }

  function evaluateLens() {
    const compressionPct = Math.round((1 - Math.cos((tiltDeg * Math.PI) / 180)) * 100);
    const focalMm = fovToFocalMm(fovDeg);
    const lensType = fovDeg >= 68 ? 'Wide-Angle' : fovDeg <= 32 ? 'Telephoto' : 'Standard';
    if (tiltDeg >= 50) sawForeshorten = true;
    if (fovDeg >= 68) sawWide = true;
    if (fovDeg <= 32) sawTele = true;
    const goalMet = sawForeshorten && sawWide && sawTele;
    return { compressionPct, focalMm, lensType, goalMet };
  }

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="comp" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Foreshorten: 2%</span>
    <span data-hud="lens" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">28mm · Standard</span>
    <span data-hud="checks" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-[11px] font-mono text-slate-300">Tilt · Wide · Tele</span>
  `;
  const hudComp = hudEl.querySelector('[data-hud="comp"]');
  const hudLens = hudEl.querySelector('[data-hud="lens"]');
  const hudChecks = hudEl.querySelector('[data-hud="checks"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="compass" class="w-3.5 h-3.5"></i>Tilt Toward Camera
          </span>
          <span data-ctrl="tiltVal" class="font-mono tabular-nums font-bold text-goldStar">10°</span>
        </div>
        <input data-ctrl="tiltRng" type="range" min="0" max="80" step="5" value="10" aria-label="Tilt Toward Camera" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="telescope" class="w-3.5 h-3.5"></i>Camera Lens (FOV)
          </span>
          <span data-ctrl="fovVal" class="font-mono tabular-nums font-bold text-skyPop">46° (28mm)</span>
        </div>
        <input data-ctrl="fovRng" type="range" min="22" max="88" step="2" value="46" aria-label="Camera Lens FOV" />
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-slate-400">Goal: Tilt ≥ 50° &amp; compare Wide (≥68°) vs Tele (≤32°)</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const tiltRng = controlsEl.querySelector('[data-ctrl="tiltRng"]');
  const fovRng = controlsEl.querySelector('[data-ctrl="fovRng"]');
  const tiltVal = controlsEl.querySelector('[data-ctrl="tiltVal"]');
  const fovVal = controlsEl.querySelector('[data-ctrl="fovVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { compressionPct, focalMm, lensType } = evaluateLens();
    onLiveStateChange(
      `Visual Art Studio 7 (Foreshortening & Camera Lens): Tilt=${tiltDeg}°, Camera FOV=${fovDeg}° (${focalMm}mm ${lensType}). Foreshortening Compression=${compressionPct}%.`
    );
  }

  function onTiltInput(e) {
    tiltDeg = parseInt(e.target.value, 10);
    tiltVal.textContent = `${tiltDeg}°`;
    SFX.tick();
    reportLiveState();
  }

  function onFovInput(e) {
    fovDeg = parseInt(e.target.value, 10);
    fovVal.textContent = `${fovDeg}° (${fovToFocalMm(fovDeg)}mm)`;
    SFX.tick();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    tiltDeg = 10;
    fovDeg = 46;
    tiltRng.value = '10';
    fovRng.value = '46';
    tiltVal.textContent = '10°';
    fovVal.textContent = '46° (28mm)';
    reportLiveState();
  }

  tiltRng.addEventListener('input', onTiltInput);
  fovRng.addEventListener('input', onFovInput);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let curTilt = tiltDeg;
  let curFov = fovDeg;
  let lastCompStr = '';
  let lastLensStr = '';
  let lastCheckStr = '';

  lab.startLoop((dt) => {
    const smooth = 1 - Math.exp(-7 * dt);
    curTilt += (tiltDeg - curTilt) * smooth;
    curFov += (fovDeg - curFov) * smooth;

    columnPivot.rotation.x = (curTilt * Math.PI) / 180;

    if (Math.abs(camera.fov - curFov) > 0.05) {
      camera.fov = curFov;
      camera.updateProjectionMatrix();
    }

    const { compressionPct, focalMm, lensType, goalMet } = evaluateLens();

    if (!missionDone && goalMet) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Lens & Form Virtuoso');
      }
      reportLiveState();
    }

    const compStr = `Foreshorten: ${compressionPct}%`;
    if (compStr !== lastCompStr) {
      lastCompStr = compStr;
      hudComp.textContent = compStr;
    }

    const lensStr = `${focalMm}mm · ${lensType}`;
    if (lensStr !== lastLensStr) {
      lastLensStr = lensStr;
      hudLens.textContent = lensStr;
    }

    const checkStr = `${sawForeshorten ? '✓' : '○'} Tilt · ${sawWide ? '✓' : '○'} Wide · ${sawTele ? '✓' : '○'} Tele`;
    if (checkStr !== lastCheckStr) {
      lastCheckStr = checkStr;
      hudChecks.textContent = checkStr;
      hudChecks.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-[11px] font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-[11px] font-mono text-slate-300';
    }
  });

  function dispose() {
    tiltRng.removeEventListener('input', onTiltInput);
    fovRng.removeEventListener('input', onFovInput);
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
