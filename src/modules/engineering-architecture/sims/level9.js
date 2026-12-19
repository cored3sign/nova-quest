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
    theta: 0.36,
    phi: 1.1,
    target: new THREE.Vector3(0, 2.7, 0),
    minRadius: 7.5,
    maxRadius: 24
  });

  const floorGrid = new THREE.GridHelper(14, 14, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- Materials ---
  const tableMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65, metalness: 0.4 });
  const hazardMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.45, metalness: 0.25 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.72 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.22,
    roughness: 0.14,
    metalness: 0.55,
    transparent: true,
    opacity: 0.45
  });
  const damperMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.65,
    roughness: 0.22,
    metalness: 0.7
  });

  // --- Seismic Shake Table ---
  const shakeTable = new THREE.Group();
  scene.add(shakeTable);

  const tablePlate = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.38, 4.4), tableMat);
  tablePlate.position.y = 0.22;
  shakeTable.add(tablePlate);

  const stripeF = new THREE.Mesh(new THREE.BoxGeometry(4.44, 0.12, 0.1), hazardMat);
  stripeF.position.set(0, 0.22, 2.2);
  shakeTable.add(stripeF);

  // --- Glass Skyscraper on Shake Table ---
  const towerPivot = new THREE.Group();
  towerPivot.position.set(0, 0.42, 0);
  shakeTable.add(towerPivot);

  const podium = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.6, 2.8), tableMat);
  podium.position.y = 0.3;
  towerPivot.add(podium);

  // 6 Stacked Floor Plates + Translucent Glass Core
  for (let i = 0; i < 6; i++) {
    const fy = 0.85 + i * 0.68;
    const plate = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.1, 2.1), steelMat);
    plate.position.y = fy;
    towerPivot.add(plate);

    const floorGlass = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.58, 1.9), glassMat);
    floorGlass.position.y = fy + 0.34;
    towerPivot.add(floorGlass);
  }

  // Glazed Crown housing the Tuned Mass Damper
  const crownTop = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 2.2), steelMat);
  crownTop.position.y = 5.2;
  towerPivot.add(crownTop);

  // --- Tuned Mass Damper Pendulum inside Crown ---
  const damperPivot = new THREE.Group();
  damperPivot.position.set(0, 5.15, 0);
  towerPivot.add(damperPivot);

  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.95, 8), steelMat);
  cable.position.y = -0.48;
  damperPivot.add(cable);

  const damperSphere = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 12), damperMat);
  damperSphere.position.y = -0.96;
  damperPivot.add(damperSphere);

  // --- State ---
  let damperTuning = 25; // 0..100 (optimal 65..85)
  let quakeActive = false;
  let quakeTimer = 0;
  let peakSwayDeg = 0;
  let missionDone = false;

  const colMint = new THREE.Color(0x34d399);
  const colMintEm = new THREE.Color(0x059669);
  const colGold = new THREE.Color(0xfbbf24);
  const colGoldEm = new THREE.Color(0xd97706);
  const colRed = new THREE.Color(0xf87171);
  const colRedEm = new THREE.Color(0xb91c1c);

  function isTuned() {
    return damperTuning >= 62 && damperTuning <= 88;
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="sway" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">Sway: 0.0°</span>
    <span data-hud="tmd" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-goldStar">TMD: Detuned</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-slate-300">Goal: &lt; 3.5°</span>
  `;
  const hudSway = hudEl.querySelector('[data-hud="sway"]');
  const hudTmd = hudEl.querySelector('[data-hud="tmd"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-3 items-center">
        <label class="block space-y-1">
          <div class="flex justify-between text-[11px] font-mono">
            <span class="text-slate-300">Damper Tuning</span>
            <span data-ctrl="tmdVal" class="text-goldStar font-bold">25%</span>
          </div>
          <input data-ctrl="tmdSlider" type="range" min="0" max="100" step="5" value="25" class="w-full accent-goldStar" />
        </label>
        <button type="button" data-ctrl="quakeBtn" class="btn-game btn-cyan py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-skyPop/60">
          <i data-lucide="activity" class="w-3.5 h-3.5"></i>
          <span>Trigger Quake Test</span>
        </button>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Tune the crown mass damper near ~75% to counter earthquake sway.</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const tmdSlider = controlsEl.querySelector('[data-ctrl="tmdSlider"]');
  const tmdVal = controlsEl.querySelector('[data-ctrl="tmdVal"]');
  const quakeBtn = controlsEl.querySelector('[data-ctrl="quakeBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Engineering Level 9 (Seismic Towers): DamperTuning=${damperTuning}%, Tuned=${isTuned() ? 'YES' : 'NO'}, PeakSway=${peakSwayDeg.toFixed(1)}deg.`
    );
  }

  function syncUI() {
    tmdVal.textContent = `${damperTuning}%`;
    const scale = 0.72 + (damperTuning / 100) * 0.65;
    damperSphere.scale.setScalar(scale);

    const tuned = isTuned();
    hudTmd.textContent = tuned ? 'TMD: TUNED' : 'TMD: Detuned';
    hudTmd.className = tuned
      ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
      : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-goldStar';
  }

  function onInput() {
    damperTuning = Number(tmdSlider.value);
    SFX.tap();
    syncUI();
    reportLiveState();
  }
  function onQuake() {
    SFX.tap();
    quakeActive = true;
    quakeTimer = 4.2;
    peakSwayDeg = 0;
    hintEl.textContent = isTuned()
      ? 'Counter-phase damper absorbing seismic energy!'
      : 'Tower whipping! Stop and tune the crown mass damper near 75%.';
    reportLiveState();
  }
  function onReset() {
    SFX.tap();
    damperTuning = 25;
    tmdSlider.value = '25';
    quakeActive = false;
    quakeTimer = 0;
    peakSwayDeg = 0;
    hudGoal.textContent = 'Goal: < 3.5°';
    hudGoal.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-slate-300';
    hintEl.textContent = 'Tune the crown mass damper near ~75% to counter earthquake sway.';
    syncUI();
    reportLiveState();
  }

  tmdSlider.addEventListener('input', onInput);
  quakeBtn.addEventListener('click', onQuake);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  let lastSwayStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);
    const tuned = isTuned();

    let tableX = 0;
    let towerAngle = 0;
    let damperAngle = 0;

    if (quakeActive) {
      quakeTimer -= dt;
      const env = Math.min(1, quakeTimer * 0.8);
      tableX = Math.sin(elapsed * 11.5) * 0.42 * env;

      const detuneFactor = Math.min(1, Math.abs(damperTuning - 75) / 55);
      const swayAmp = tuned ? 0.042 : (0.095 + detuneFactor * 0.085);
      towerAngle = Math.sin(elapsed * 6.2 - 0.6) * swayAmp * env;
      // TMD swings out of phase to cancel tower sway
      damperAngle = tuned
        ? -Math.sin(elapsed * 6.2 - 0.6) * 0.48 * env
        : Math.sin(elapsed * 4.5) * 0.14 * env;

      const deg = Math.abs((towerAngle * 180) / Math.PI);
      if (deg > peakSwayDeg) peakSwayDeg = deg;

      if (quakeTimer <= 0) {
        quakeActive = false;
        if (tuned && peakSwayDeg < 3.5) {
          hudGoal.textContent = 'SEISMIC PASS!';
          hudGoal.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
          hintEl.textContent = `Peak sway held to ${peakSwayDeg.toFixed(1)}°! Tower survived safely.`;
          if (!missionDone) {
            missionDone = true;
            SFX.correct();
            if (typeof onMissionComplete === 'function') {
              onMissionComplete('Seismic Engineer');
            }
          }
        } else {
          hudGoal.textContent = 'HIGH SWAY! Retune';
          hudGoal.className = 'px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/50 text-xs font-mono font-bold text-rose-300';
          hintEl.textContent = `Peak sway hit ${peakSwayDeg.toFixed(1)}° — tune Damper near 75% and retest.`;
          SFX.wrong();
        }
        reportLiveState();
      }
    }

    shakeTable.position.x += (tableX - shakeTable.position.x) * smooth;
    towerPivot.rotation.z += (towerAngle - towerPivot.rotation.z) * smooth;
    damperPivot.rotation.z += (damperAngle - damperPivot.rotation.z) * smooth;

    const curDeg = Math.abs((towerPivot.rotation.z * 180) / Math.PI);
    damperMat.color.lerp(tuned ? colMint : quakeActive ? colRed : colGold, smooth);
    damperMat.emissive.lerp(tuned ? colMintEm : quakeActive ? colRedEm : colGoldEm, smooth);

    const swayStr = curDeg.toFixed(1);
    if (swayStr !== lastSwayStr) {
      lastSwayStr = swayStr;
      hudSway.textContent = `Sway: ${swayStr}°`;
    }
  });

  function dispose() {
    tmdSlider.removeEventListener('input', onInput);
    quakeBtn.removeEventListener('click', onQuake);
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
