import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.6,
    theta: 0.48,
    phi: 1.14,
    target: new THREE.Vector3(0, 1.55, 0),
    minRadius: 7.5,
    maxRadius: 22
  });

  // --- Architectural Pavilion Stepped Plinth & Reflecting Pool ---
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.68,
    metalness: 0.08
  });
  const warmAccentMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.58,
    metalness: 0.1
  });

  const lowerStep = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.24, 7.6), stoneMat);
  lowerStep.position.set(0, -0.12, 0);
  scene.add(lowerStep);

  const upperDeck = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.24, 6.6), stoneMat);
  upperDeck.position.set(0, 0.12, 0);
  scene.add(upperDeck);

  // Reflecting pool inside pavilion
  const poolMat = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    emissive: 0x0369a1,
    emissiveIntensity: 0.32,
    transparent: true,
    opacity: 0.85,
    roughness: 0.18,
    metalness: 0.3
  });
  const pool = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.08, 2.2), poolMat);
  pool.position.set(0, 0.26, 0);
  scene.add(pool);

  // Cantilevered Roof Frame with Central Skylight Oculus
  const roofY = 3.55;
  const roofFront = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.28, 1.8), warmAccentMat);
  roofFront.position.set(0, roofY, 2.3);
  scene.add(roofFront);

  const roofBack = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.28, 1.8), warmAccentMat);
  roofBack.position.set(0, roofY, -2.3);
  scene.add(roofBack);

  const roofLeft = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.28, 2.8), warmAccentMat);
  roofLeft.position.set(-3.6, roofY, 0);
  scene.add(roofLeft);

  const roofRight = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.28, 2.8), warmAccentMat);
  roofRight.position.set(3.6, roofY, 0);
  scene.add(roofRight);

  // Skylight frame trim
  const oculusTrim = new THREE.Mesh(
    new THREE.BoxGeometry(4.65, 0.14, 2.85),
    new THREE.MeshBasicMaterial({ color: 0xfef08a, wireframe: true })
  );
  oculusTrim.position.set(0, roofY + 0.18, 0);
  scene.add(oculusTrim);

  // --- Pool of 8 Colonnade Column Pairs (dynamically spaced by Column Rhythm) ---
  const MAX_PAIRS = 8;
  const leftCols = [];
  const rightCols = [];
  const colGeo = new THREE.CylinderGeometry(0.18, 0.21, 3.2, 12);
  for (let i = 0; i < MAX_PAIRS; i++) {
    const lc = new THREE.Mesh(colGeo, stoneMat);
    lc.position.set(0, 1.82, -2.65);
    scene.add(lc);
    leftCols.push(lc);

    const rc = new THREE.Mesh(colGeo, stoneMat);
    rc.position.set(0, 1.82, 2.65);
    scene.add(rc);
    rightCols.push(rc);
  }

  // --- Volumetric Skylight Sunbeam Shaft & Moving Sunlit Floor Patch ---
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide
  });
  const sunbeam = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.6, 1.9), beamMat);
  sunbeam.position.set(0, 1.9, 0);
  scene.add(sunbeam);

  const sunPatchMat = new THREE.MeshBasicMaterial({
    color: 0xfef9c3,
    transparent: true,
    opacity: 0.65
  });
  const sunPatch = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.04, 1.95), sunPatchMat);
  sunPatch.position.set(0, 0.31, 0);
  scene.add(sunPatch);

  // --- Simulation State ---
  let colPairs = 2; // 2..8 pairs (Golden rhythm: 4..6)
  let sunAngle = 20; // 15..85° (Ideal skylight raking sunbeam: 45..70°)
  let warmth = 15; // 0..100% (Ideal warm travertine/timber: 55..85%)
  let missionDone = false;

  const coldStone = new THREE.Color(0x64748b);
  const warmTravertine = new THREE.Color(0xd6b88d);
  const coldRoof = new THREE.Color(0x475569);
  const warmTimber = new THREE.Color(0xb47b48);
  const coolBeam = new THREE.Color(0xe0f2fe);
  const warmBeam = new THREE.Color(0xfde68a);

  function evaluatePavilion() {
    const rhythmOk = colPairs >= 4 && colPairs <= 6;
    const sunOk = sunAngle >= 45 && sunAngle <= 70;
    const warmOk = warmth >= 55 && warmth <= 85;

    const rhythmScore = rhythmOk ? 100 : Math.max(30, 100 - Math.min(Math.abs(colPairs - 4), Math.abs(colPairs - 6)) * 28);
    const sunScore = sunOk ? 100 : Math.max(25, Math.round(100 - Math.min(Math.abs(sunAngle - 45), Math.abs(sunAngle - 70)) * 2.2));
    const warmScore = warmOk ? 100 : Math.max(25, Math.round(100 - Math.min(Math.abs(warmth - 55), Math.abs(warmth - 85)) * 1.9));

    const harmony = Math.round(rhythmScore * 0.35 + sunScore * 0.35 + warmScore * 0.3);
    const goalMet = harmony >= 88 && rhythmOk && sunOk && warmOk;

    let label = 'Sterile & Unbalanced';
    if (goalMet) {
      label = 'Architectural Sanctuary';
    } else if (!rhythmOk) {
      label = colPairs < 4 ? 'Sparse Colonnade' : 'Crowded Colonnade';
    } else if (!sunOk) {
      label = sunAngle < 45 ? 'Shallow Glare Angle' : 'Harsh Overhead Noon';
    } else if (!warmOk) {
      label = warmth < 55 ? 'Cold Concrete Palette' : 'Over-Saturated Amber';
    } else {
      label = 'Approaching Harmony';
    }

    return { harmony, label, goalMet };
  }

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="harm" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Harmony: 39%</span>
    <span data-hud="label" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">Sparse Colonnade</span>
  `;
  const hudHarm = hudEl.querySelector('[data-hud="harm"]');
  const hudLabel = hudEl.querySelector('[data-hud="label"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2">
      <div>
        <div class="flex justify-between text-xs mb-0.5">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="landmark" class="w-3.5 h-3.5"></i>Column Rhythm (Pairs)
          </span>
          <span data-ctrl="colVal" class="font-mono tabular-nums font-bold text-skyPop">2 pairs</span>
        </div>
        <input data-ctrl="colRng" type="range" min="2" max="8" step="1" value="2" aria-label="Column Rhythm" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-0.5">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="sun" class="w-3.5 h-3.5"></i>Skylight Sunbeam Angle
          </span>
          <span data-ctrl="sunVal" class="font-mono tabular-nums font-bold text-goldStar">20°</span>
        </div>
        <input data-ctrl="sunRng" type="range" min="15" max="85" step="5" value="20" aria-label="Skylight Sunbeam Angle" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-0.5">
          <span class="text-coralPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="palette" class="w-3.5 h-3.5"></i>Material Warmth
          </span>
          <span data-ctrl="warmVal" class="font-mono tabular-nums font-bold text-coralPop">15%</span>
        </div>
        <input data-ctrl="warmRng" type="range" min="0" max="100" step="5" value="15" aria-label="Material Warmth" />
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-slate-400">Goal: 4–6 pairs · 45°–70° sun · 55%–85% warmth</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3 h-3 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const colRng = controlsEl.querySelector('[data-ctrl="colRng"]');
  const sunRng = controlsEl.querySelector('[data-ctrl="sunRng"]');
  const warmRng = controlsEl.querySelector('[data-ctrl="warmRng"]');
  const colVal = controlsEl.querySelector('[data-ctrl="colVal"]');
  const sunVal = controlsEl.querySelector('[data-ctrl="sunVal"]');
  const warmVal = controlsEl.querySelector('[data-ctrl="warmVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { harmony, label } = evaluatePavilion();
    onLiveStateChange(
      `Visual Art Studio 10 (Architectural Spatial Harmony): Column Rhythm=${colPairs} pairs, Skylight Angle=${sunAngle}°, Material Warmth=${warmth}%. Spatial Harmony=${harmony}% (${label}).`
    );
  }

  function onColInput(e) {
    colPairs = parseInt(e.target.value, 10);
    colVal.textContent = `${colPairs} pairs`;
    SFX.tick();
    reportLiveState();
  }

  function onSunInput(e) {
    sunAngle = parseInt(e.target.value, 10);
    sunVal.textContent = `${sunAngle}°`;
    SFX.tick();
    reportLiveState();
  }

  function onWarmInput(e) {
    warmth = parseInt(e.target.value, 10);
    warmVal.textContent = `${warmth}%`;
    SFX.tick();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    colPairs = 2;
    sunAngle = 20;
    warmth = 15;
    colRng.value = '2';
    sunRng.value = '20';
    warmRng.value = '15';
    colVal.textContent = '2 pairs';
    sunVal.textContent = '20°';
    warmVal.textContent = '15%';
    reportLiveState();
  }

  colRng.addEventListener('input', onColInput);
  sunRng.addEventListener('input', onSunInput);
  warmRng.addEventListener('input', onWarmInput);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let curSun = sunAngle;
  let curWarm = warmth / 100;
  let lastHarmStr = '';
  let lastLabelStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-6.5 * dt);
    curSun += (sunAngle - curSun) * smooth;
    curWarm += (warmth / 100 - curWarm) * smooth;

    // Position active colonnade pairs evenly across pavilion length (-4.1 .. +4.1)
    for (let i = 0; i < MAX_PAIRS; i++) {
      const visible = i < colPairs;
      leftCols[i].visible = visible;
      rightCols[i].visible = visible;
      if (visible) {
        const t = colPairs === 1 ? 0.5 : i / (colPairs - 1);
        const x = -4.1 + t * 8.2;
        leftCols[i].position.x += (x - leftCols[i].position.x) * smooth;
        rightCols[i].position.x += (x - rightCols[i].position.x) * smooth;
      }
    }

    // Material warmth lerp (cold concrete -> warm travertine & cedar timber)
    stoneMat.color.copy(coldStone).lerp(warmTravertine, curWarm);
    warmAccentMat.color.copy(coldRoof).lerp(warmTimber, curWarm);
    beamMat.color.copy(coolBeam).lerp(warmBeam, 0.25 + curWarm * 0.75);
    sunPatchMat.color.copy(coolBeam).lerp(warmBeam, 0.3 + curWarm * 0.7);

    // Angle skylight sunbeam & slide sunlit floor patch across reflecting pool
    const tiltRad = ((90 - curSun) * Math.PI) / 180;
    const shiftX = Math.tan(Math.min(1.12, tiltRad)) * 1.45;
    sunbeam.rotation.z = -tiltRad * 0.52;
    sunbeam.position.set(shiftX * 0.5, 1.9, 0);
    beamMat.opacity = 0.16 + Math.sin(elapsed * 2.1) * 0.03 + curWarm * 0.08;

    sunPatch.position.set(Math.max(-3.1, Math.min(3.1, shiftX)), 0.31, 0);

    const { harmony, label, goalMet } = evaluatePavilion();

    if (!missionDone && goalMet) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Master Spatial Architect');
      }
      reportLiveState();
    }

    const harmStr = `Harmony: ${harmony}%`;
    if (harmStr !== lastHarmStr) {
      lastHarmStr = harmStr;
      hudHarm.textContent = harmStr;
      hudHarm.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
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
    colRng.removeEventListener('input', onColInput);
    sunRng.removeEventListener('input', onSunInput);
    warmRng.removeEventListener('input', onWarmInput);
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
