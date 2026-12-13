import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 10.2,
    theta: 0.42,
    phi: 1.08,
    target: new THREE.Vector3(0, 0.5, 0),
    minRadius: 6,
    maxRadius: 18
  });

  // --- 3D Color Sphere / Wheel Sculpture ---
  const wheelGroup = new THREE.Group();
  wheelGroup.position.y = 0.6;
  scene.add(wheelGroup);

  // Subtle equator torus ring
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.45,
    metalness: 0.35
  });
  const eqRing = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.055, 10, 36), ringMat);
  eqRing.rotation.x = Math.PI / 2;
  wheelGroup.add(eqRing);

  // Vertical Value Axis (Black south pole to White north pole)
  const axisLineGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, -2.1, 0),
    new THREE.Vector3(0, 2.1, 0)
  ]);
  const axisLine = new THREE.Line(
    axisLineGeo,
    new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.55 })
  );
  wheelGroup.add(axisLine);

  const northPole = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xf8fafc })
  );
  northPole.position.y = 2.15;
  wheelGroup.add(northPole);

  const southPole = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0x0f172a })
  );
  southPole.position.y = -2.15;
  wheelGroup.add(southPole);

  // 12 Hue Orbs around the Color Wheel
  const hueOrbs = [];
  const hueMats = [];
  for (let i = 0; i < 12; i++) {
    const deg = i * 30;
    const rad = (deg * Math.PI) / 180;
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(deg / 360, 0.85, 0.55),
      emissive: new THREE.Color().setHSL(deg / 360, 0.85, 0.35),
      emissiveIntensity: 0.25,
      roughness: 0.28,
      metalness: 0.15
    });
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 12), mat);
    orb.position.set(Math.cos(rad) * 3.2, 0, Math.sin(rad) * 3.2);
    wheelGroup.add(orb);
    hueOrbs.push(orb);
    hueMats.push(mat);
  }

  // 3 Active Palette Preview Crystals in center + glowing selector beacons
  const swatchMats = [];
  const swatchMeshes = [];
  const beaconMeshes = [];
  for (let i = 0; i < 3; i++) {
    const sm = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.2
    });
    const prism = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.35 - i * 0.22, 0.68), sm);
    prism.position.set((i - 1) * 0.92, 0, 0);
    wheelGroup.add(prism);
    swatchMats.push(sm);
    swatchMeshes.push(prism);

    const beacon = new THREE.Mesh(
      new THREE.TorusGeometry(0.54, 0.06, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    beacon.rotation.x = Math.PI / 2;
    wheelGroup.add(beacon);
    beaconMeshes.push(beacon);
  }

  // Dynamic harmony chord polygon connecting active hues
  const chordPositions = new Float32Array(4 * 3);
  const chordGeo = new THREE.BufferGeometry();
  chordGeo.setAttribute('position', new THREE.BufferAttribute(chordPositions, 3));
  const chordLine = new THREE.Line(
    chordGeo,
    new THREE.LineBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.9 })
  );
  wheelGroup.add(chordLine);

  // --- Simulation State ---
  let hueAngle = 200; // 0..355
  let saturation = 30; // 15..100%
  let harmonyMode = 'analogous'; // 'complementary' | 'analogous' | 'triadic'
  let missionDone = false;

  function getHarmonyAngles() {
    if (harmonyMode === 'complementary') {
      return [hueAngle, (hueAngle + 180) % 360, (hueAngle + 180) % 360];
    }
    if (harmonyMode === 'triadic') {
      return [hueAngle, (hueAngle + 120) % 360, (hueAngle + 240) % 360];
    }
    return [hueAngle, (hueAngle + 30) % 360, (hueAngle + 330) % 360];
  }

  function evaluatePalette() {
    const modeOk = harmonyMode === 'complementary' || harmonyMode === 'triadic';
    const satOk = saturation >= 55 && saturation <= 85;
    let status = 'Muted Analogous';
    if (modeOk && satOk) {
      status = harmonyMode === 'complementary' ? 'Balanced Complementary' : 'Harmonious Triadic';
    } else if (!modeOk) {
      status = 'Analogous (Low Tension)';
    } else if (saturation < 55) {
      status = 'Too Desaturated';
    } else {
      status = 'Over-Saturated Neon';
    }
    return { modeOk, satOk, goalMet: modeOk && satOk, status };
  }

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="mode" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">Analogous · 200°</span>
    <span data-hud="status" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar">Analogous (Low Tension)</span>
  `;
  const hudMode = hudEl.querySelector('[data-hud="mode"]');
  const hudStatus = hudEl.querySelector('[data-hud="status"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="palette" class="w-3.5 h-3.5"></i>Primary Hue Angle
          </span>
          <span data-ctrl="hueVal" class="font-mono tabular-nums font-bold text-goldStar">200°</span>
        </div>
        <input data-ctrl="hueRng" type="range" min="0" max="355" step="5" value="200" aria-label="Hue Angle" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="droplets" class="w-3.5 h-3.5"></i>Chroma / Saturation
          </span>
          <span data-ctrl="satVal" class="font-mono tabular-nums font-bold text-skyPop">30%</span>
        </div>
        <input data-ctrl="satRng" type="range" min="15" max="100" step="5" value="30" aria-label="Saturation" />
      </div>
      <div class="grid grid-cols-3 gap-1.5 pt-0.5">
        <button type="button" data-mode="complementary" class="btn-game btn-slate py-1.5 px-2 rounded-xl text-[11px] font-display font-bold border border-white/10">Complementary</button>
        <button type="button" data-mode="analogous" class="btn-game btn-cyan py-1.5 px-2 rounded-xl text-[11px] font-display font-bold">Analogous</button>
        <button type="button" data-mode="triadic" class="btn-game btn-slate py-1.5 px-2 rounded-xl text-[11px] font-display font-bold border border-white/10">Triadic</button>
      </div>
      <div class="flex justify-between text-[11px] text-slate-400">
        <span>Goal: Complementary or Triadic · Sat 55%–85%</span>
        <button type="button" data-ctrl="rstBtn" class="text-skyPop font-semibold hover:underline">Reset</button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const hueRng = controlsEl.querySelector('[data-ctrl="hueRng"]');
  const satRng = controlsEl.querySelector('[data-ctrl="satRng"]');
  const hueVal = controlsEl.querySelector('[data-ctrl="hueVal"]');
  const satVal = controlsEl.querySelector('[data-ctrl="satVal"]');
  const modeBtns = controlsEl.querySelectorAll('[data-mode]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function syncModeButtons() {
    for (let i = 0; i < modeBtns.length; i++) {
      const btn = modeBtns[i];
      const active = btn.getAttribute('data-mode') === harmonyMode;
      btn.className = active
        ? 'btn-game btn-cyan py-1.5 px-2 rounded-xl text-[11px] font-display font-bold'
        : 'btn-game btn-slate py-1.5 px-2 rounded-xl text-[11px] font-display font-bold border border-white/10';
    }
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { status } = evaluatePalette();
    onLiveStateChange(
      `Visual Art Studio 3 (The 3D Color Sphere): Hue=${hueAngle}°, Saturation=${saturation}%, Harmony=${harmonyMode}. Palette Status=${status}.`
    );
  }

  function onHueInput(e) {
    hueAngle = parseInt(e.target.value, 10);
    hueVal.textContent = `${hueAngle}°`;
    SFX.tick();
    reportLiveState();
  }

  function onSatInput(e) {
    saturation = parseInt(e.target.value, 10);
    satVal.textContent = `${saturation}%`;
    SFX.tick();
    reportLiveState();
  }

  function onModeClick(e) {
    const m = e.currentTarget.getAttribute('data-mode');
    if (!m) return;
    harmonyMode = m;
    syncModeButtons();
    SFX.tap();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    hueAngle = 200;
    saturation = 30;
    harmonyMode = 'analogous';
    hueRng.value = '200';
    satRng.value = '30';
    hueVal.textContent = '200°';
    satVal.textContent = '30%';
    syncModeButtons();
    reportLiveState();
  }

  hueRng.addEventListener('input', onHueInput);
  satRng.addEventListener('input', onSatInput);
  for (let i = 0; i < modeBtns.length; i++) {
    modeBtns[i].addEventListener('click', onModeClick);
  }
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let lastModeStr = '';
  let lastStatStr = '';

  lab.startLoop((dt, elapsed) => {
    const satNorm = saturation / 100;
    const angles = getHarmonyAngles();

    // Update 12 wheel orbs saturation
    for (let i = 0; i < 12; i++) {
      const deg = i * 30;
      hueMats[i].color.setHSL(deg / 360, satNorm, 0.52);
      hueMats[i].emissive.setHSL(deg / 360, satNorm, 0.25);
      const bob = Math.sin(elapsed * 2 + i * 0.55) * 0.06;
      hueOrbs[i].position.y = bob;
    }

    // Update 3 palette swatch crystals & beacons on wheel
    const activeCount = harmonyMode === 'complementary' ? 2 : 3;
    const posAttr = chordGeo.attributes.position;
    for (let i = 0; i < 3; i++) {
      const ang = angles[i];
      const rad = (ang * Math.PI) / 180;
      const bx = Math.cos(rad) * 3.2;
      const bz = Math.sin(rad) * 3.2;

      swatchMats[i].color.setHSL(ang / 360, satNorm, 0.54);
      swatchMats[i].emissive.setHSL(ang / 360, satNorm, 0.3);
      swatchMeshes[i].rotation.y = elapsed * 0.55 + i * 0.4;
      swatchMeshes[i].visible = i < activeCount;

      beaconMeshes[i].visible = i < activeCount;
      beaconMeshes[i].position.set(bx, 0, bz);
      beaconMeshes[i].scale.setScalar(1 + Math.sin(elapsed * 4 + i) * 0.08);
    }

    // Center the 2-swatch complementary layout cleanly
    if (activeCount === 2) {
      swatchMeshes[0].position.x = -0.65;
      swatchMeshes[1].position.x = 0.65;
    } else {
      swatchMeshes[0].position.x = -0.95;
      swatchMeshes[1].position.x = 0;
      swatchMeshes[2].position.x = 0.95;
    }

    // Update chord lines connecting beacons
    const p0x = Math.cos((angles[0] * Math.PI) / 180) * 3.2;
    const p0z = Math.sin((angles[0] * Math.PI) / 180) * 3.2;
    const p1x = Math.cos((angles[1] * Math.PI) / 180) * 3.2;
    const p1z = Math.sin((angles[1] * Math.PI) / 180) * 3.2;
    const p2x = Math.cos((angles[2] * Math.PI) / 180) * 3.2;
    const p2z = Math.sin((angles[2] * Math.PI) / 180) * 3.2;

    if (activeCount === 2) {
      posAttr.setXYZ(0, p0x, 0, p0z);
      posAttr.setXYZ(1, p1x, 0, p1z);
      posAttr.setXYZ(2, p1x, 0, p1z);
      posAttr.setXYZ(3, p0x, 0, p0z);
    } else {
      posAttr.setXYZ(0, p0x, 0, p0z);
      posAttr.setXYZ(1, p1x, 0, p1z);
      posAttr.setXYZ(2, p2x, 0, p2z);
      posAttr.setXYZ(3, p0x, 0, p0z);
    }
    posAttr.needsUpdate = true;

    const { goalMet, status } = evaluatePalette();

    if (!missionDone && goalMet) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Chromatic Alchemist');
      }
      reportLiveState();
    }

    const modeTitle = harmonyMode.charAt(0).toUpperCase() + harmonyMode.slice(1);
    const modeStr = `${modeTitle} · ${hueAngle}°`;
    if (modeStr !== lastModeStr) {
      lastModeStr = modeStr;
      hudMode.textContent = modeStr;
    }

    if (status !== lastStatStr) {
      lastStatStr = status;
      hudStatus.textContent = status;
      hudStatus.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar';
    }
  });

  function dispose() {
    hueRng.removeEventListener('input', onHueInput);
    satRng.removeEventListener('input', onSatInput);
    for (let i = 0; i < modeBtns.length; i++) {
      modeBtns[i].removeEventListener('click', onModeClick);
    }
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
