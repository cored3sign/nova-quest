import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { withLights: false, grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 10.6,
    theta: 0.25,
    phi: 1.24,
    target: new THREE.Vector3(0, 1.35, 0),
    minRadius: 6,
    maxRadius: 19
  });

  // --- Studio Lighting (Dynamic Key + Bounce Fill + Low Ambient) ---
  const ambientLight = new THREE.AmbientLight(0xcbd5e1, 0.14);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xfff4d6, 1.85);
  keyLight.position.set(0, 4.5, 6.5);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x7dd3fc, 0.05);
  fillLight.position.set(-6, 1.5, 3);
  scene.add(fillLight);

  // --- Chiaroscuro Studio Stage & Backdrop ---
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x262c3a,
    roughness: 0.78,
    metalness: 0.12
  });
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.45, 5.2), plinthMat);
  plinth.position.set(0, -0.225, 0);
  scene.add(plinth);

  const backdropMat = new THREE.MeshStandardMaterial({
    color: 0x161b28,
    roughness: 0.9,
    metalness: 0.05
  });
  const backdrop = new THREE.Mesh(new THREE.BoxGeometry(9.4, 4.8, 0.22), backdropMat);
  backdrop.position.set(0, 2.2, -2.6);
  scene.add(backdrop);

  // Subtle floor framing trim
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.25,
    roughness: 0.4
  });
  const frontTrim = new THREE.Mesh(new THREE.BoxGeometry(8.84, 0.06, 0.08), trimMat);
  frontTrim.position.set(0, 0.01, 2.58);
  scene.add(frontTrim);

  // --- Three Classic Plaster Forms (Cylinder, Sphere, Cube) ---
  const plasterSphereMat = new THREE.MeshStandardMaterial({
    color: 0xe8e2d5,
    emissive: 0x1e293b,
    emissiveIntensity: 0.05,
    roughness: 0.52,
    metalness: 0.04
  });
  const plasterCylMat = new THREE.MeshStandardMaterial({
    color: 0xdfd8c8,
    emissive: 0x1e293b,
    emissiveIntensity: 0.05,
    roughness: 0.56,
    metalness: 0.04
  });
  const plasterCubeMat = new THREE.MeshStandardMaterial({
    color: 0xd9d1c0,
    emissive: 0x1e293b,
    emissiveIntensity: 0.05,
    roughness: 0.62,
    metalness: 0.04
  });

  const heroSphere = new THREE.Mesh(new THREE.SphereGeometry(1.05, 22, 16), plasterSphereMat);
  heroSphere.position.set(0, 1.05, 0.25);
  scene.add(heroSphere);

  // Visual highlight & reflected-light rim markers so form modeling reads in Canvas2D too
  const highlightCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xfffbeb, transparent: true, opacity: 0.85 })
  );
  scene.add(highlightCap);

  const bounceRim = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.12 })
  );
  scene.add(bounceRim);

  const heroCylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 2.3, 18), plasterCylMat);
  heroCylinder.position.set(-2.45, 1.15, -0.35);
  scene.add(heroCylinder);

  const heroCube = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.42, 1.42), plasterCubeMat);
  heroCube.position.set(2.45, 0.71, -0.15);
  heroCube.rotation.y = 0.42;
  scene.add(heroCube);

  // --- Cast Shadow Discs on Plinth (Shift dynamically opposite key light) ---
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x050811,
    transparent: true,
    opacity: 0.65
  });
  const sphereShadow = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.02, 0.03, 18), shadowMat);
  sphereShadow.position.set(0, 0.02, 0.25);
  scene.add(sphereShadow);

  const cylShadow = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.03, 16), shadowMat);
  cylShadow.position.set(-2.45, 0.02, -0.35);
  scene.add(cylShadow);

  const cubeShadow = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.03, 1.45), shadowMat);
  cubeShadow.position.set(2.45, 0.02, -0.15);
  cubeShadow.rotation.y = 0.42;
  scene.add(cubeShadow);

  // --- Movable Key Lamp Rig + Light Beam ---
  const lampGroup = new THREE.Group();
  scene.add(lampGroup);

  const lampBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  lampGroup.add(lampBulb);

  const lampHood = new THREE.Mesh(
    new THREE.ConeGeometry(0.42, 0.52, 12),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.4 })
  );
  lampHood.position.set(0, 0.28, 0);
  lampGroup.add(lampHood);

  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a,
    transparent: true,
    opacity: 0.11,
    side: THREE.DoubleSide
  });
  const lightBeam = new THREE.Mesh(new THREE.ConeGeometry(1.65, 5.2, 14, 1, true), beamMat);
  scene.add(lightBeam);

  // Bounce reflector card on opposite side
  const bounceCardMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.1,
    roughness: 0.35
  });
  const bounceCard = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.85, 2.2), bounceCardMat);
  bounceCard.position.set(-4.35, 1.25, 0.2);
  scene.add(bounceCard);

  // --- Simulation State ---
  let keyAngle = 10; // degrees from front: 0 = flat frontal, 60..115 = raking side light
  let fillBounce = 5; // 0..100%: 20..45% = subtle bounce fill
  let missionDone = false;

  const targetOrigin = new THREE.Vector3(0, 1.05, 0.25);
  const lampPos = new THREE.Vector3();
  const dirToOrigin = new THREE.Vector3();
  const upVec = new THREE.Vector3(0, 1, 0);

  function evaluateStudio() {
    const rakingScore =
      keyAngle >= 55 && keyAngle <= 115
        ? 100
        : Math.max(0, Math.round(100 - Math.min(Math.abs(keyAngle - 55), Math.abs(keyAngle - 115)) * 2.1));
    const fillScore =
      fillBounce >= 20 && fillBounce <= 45
        ? 100
        : Math.max(0, Math.round(100 - Math.min(Math.abs(fillBounce - 20), Math.abs(fillBounce - 45)) * 2.6));
    const modeling = Math.round(rakingScore * 0.6 + fillScore * 0.4);

    let quality = 'Flat Frontal';
    if (keyAngle >= 55 && keyAngle <= 115 && fillBounce >= 20 && fillBounce <= 45) {
      quality = '5-Part Chiaroscuro';
    } else if (keyAngle < 35) {
      quality = 'Flat Front Light';
    } else if (keyAngle > 125) {
      quality = 'Backlit Silhouette';
    } else if (fillBounce < 20) {
      quality = 'Crushed Core Shadow';
    } else if (fillBounce > 45) {
      quality = 'Over-Filled / Washed';
    } else {
      quality = 'Emerging Form';
    }

    const goalMet = keyAngle >= 55 && keyAngle <= 115 && fillBounce >= 20 && fillBounce <= 45;
    return { modeling, quality, goalMet };
  }

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="model" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Modeling: 24%</span>
    <span data-hud="quality" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">Flat Front Light</span>
  `;
  const hudModel = hudEl.querySelector('[data-hud="model"]');
  const hudQuality = hudEl.querySelector('[data-hud="quality"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="sun" class="w-3.5 h-3.5"></i>Key Light Angle
          </span>
          <span data-ctrl="angVal" class="font-mono tabular-nums font-bold text-goldStar">10°</span>
        </div>
        <input data-ctrl="angRng" type="range" min="0" max="150" step="5" value="10" aria-label="Key Light Angle" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="lightbulb" class="w-3.5 h-3.5"></i>Fill Bounce Light
          </span>
          <span data-ctrl="fillVal" class="font-mono tabular-nums font-bold text-skyPop">5%</span>
        </div>
        <input data-ctrl="fillRng" type="range" min="0" max="100" step="5" value="5" aria-label="Fill Bounce Light" />
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-slate-400">Goal: Raking side key (55°–115°) + subtle bounce (20%–45%)</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const angRng = controlsEl.querySelector('[data-ctrl="angRng"]');
  const fillRng = controlsEl.querySelector('[data-ctrl="fillRng"]');
  const angVal = controlsEl.querySelector('[data-ctrl="angVal"]');
  const fillVal = controlsEl.querySelector('[data-ctrl="fillVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { modeling, quality } = evaluateStudio();
    onLiveStateChange(
      `Visual Art Studio 1 (Light, Shadow & 3D Form): Key Light Angle=${keyAngle}°, Fill Bounce Light=${fillBounce}%. Form Modeling=${modeling}% (${quality}).`
    );
  }

  function onAngInput(e) {
    keyAngle = parseInt(e.target.value, 10);
    angVal.textContent = `${keyAngle}°`;
    SFX.tick();
    reportLiveState();
  }

  function onFillInput(e) {
    fillBounce = parseInt(e.target.value, 10);
    fillVal.textContent = `${fillBounce}%`;
    SFX.tick();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    keyAngle = 10;
    fillBounce = 5;
    angRng.value = '10';
    fillRng.value = '5';
    angVal.textContent = '10°';
    fillVal.textContent = '5%';
    reportLiveState();
  }

  angRng.addEventListener('input', onAngInput);
  fillRng.addEventListener('input', onFillInput);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let smoothAngle = keyAngle;
  let smoothFill = fillBounce;
  let lastModelStr = '';
  let lastQualStr = '';

  lab.startLoop((dt) => {
    const smooth = 1 - Math.exp(-7 * dt);
    smoothAngle += (keyAngle - smoothAngle) * smooth;
    smoothFill += (fillBounce - smoothFill) * smooth;

    const rad = (smoothAngle * Math.PI) / 180;
    const orbitR = 5.8;
    const lx = Math.sin(rad) * orbitR;
    const lz = Math.cos(rad) * orbitR;
    const ly = 3.6 - Math.sin(rad) * 0.7;

    lampPos.set(lx, ly, lz);
    keyLight.position.copy(lampPos);
    lampGroup.position.copy(lampPos);
    lampGroup.lookAt(targetOrigin);

    // Orient translucent beam from lamp toward center sculpture
    dirToOrigin.subVectors(targetOrigin, lampPos).normalize();
    lightBeam.position.copy(lampPos).addScaledVector(dirToOrigin, 2.5);
    lightBeam.quaternion.setFromUnitVectors(upVec, dirToOrigin.clone().negate());

    // Position opposite bounce reflector & fill light
    fillLight.position.set(-lx * 0.85, 1.5, -lz * 0.35 + 1.5);
    fillLight.intensity = 0.04 + (smoothFill / 100) * 1.15;
    ambientLight.intensity = 0.12 + (smoothFill / 100) * 0.34;
    bounceCard.position.set(lx >= 0 ? -4.35 : 4.35, 1.25, 0.2);
    bounceCardMat.emissiveIntensity = 0.06 + (smoothFill / 100) * 0.65;

    // Position highlight & bounce rim indicators on central sphere (helps Canvas2D readability)
    const keyDir = lampPos.clone().sub(targetOrigin).normalize();
    highlightCap.position.copy(targetOrigin).addScaledVector(keyDir, 0.92);
    bounceRim.position.copy(targetOrigin).addScaledVector(keyDir, -0.82);
    bounceRim.material.opacity = Math.min(0.75, 0.05 + (smoothFill / 100) * 0.6);

    // Shift cast shadows opposite the key light
    const shX = -keyDir.x * 1.15;
    const shZ = -keyDir.z * 1.15;
    const stretch = 1 + Math.abs(Math.sin(rad)) * 0.45;
    shadowMat.opacity = Math.max(0.18, 0.72 - (smoothFill / 100) * 0.48);

    sphereShadow.position.set(shX, 0.02, 0.25 + shZ);
    sphereShadow.scale.set(stretch, 1, 1);
    cylShadow.position.set(-2.45 + shX * 1.1, 0.02, -0.35 + shZ * 1.1);
    cylShadow.scale.set(stretch, 1, 1);
    cubeShadow.position.set(2.45 + shX * 0.95, 0.02, -0.15 + shZ * 0.95);

    const { modeling, quality, goalMet } = evaluateStudio();

    if (!missionDone && goalMet) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Chiaroscuro Master');
      }
      reportLiveState();
    }

    const modelStr = `Modeling: ${modeling}%`;
    if (modelStr !== lastModelStr) {
      lastModelStr = modelStr;
      hudModel.textContent = modelStr;
      hudModel.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
    }

    if (quality !== lastQualStr) {
      lastQualStr = quality;
      hudQuality.textContent = quality;
      hudQuality.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop';
    }
  });

  function dispose() {
    angRng.removeEventListener('input', onAngInput);
    fillRng.removeEventListener('input', onFillInput);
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
