import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 11.4,
    theta: 0.14,
    phi: 1.32,
    target: new THREE.Vector3(0, 1.5, 0),
    minRadius: 6.5,
    maxRadius: 20
  });

  // --- Layered Silhouette Stage ---
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x2a3142,
    roughness: 0.82
  });
  const stageFloor = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.35, 7.6), floorMat);
  stageFloor.position.set(0, -0.175, 0);
  scene.add(stageFloor);

  // Background cyclorama wall + layered silhouette hills
  const bgWallMat = new THREE.MeshStandardMaterial({
    color: 0x6b7280,
    emissive: 0x111827,
    emissiveIntensity: 0.12,
    roughness: 0.85
  });
  const bgWall = new THREE.Mesh(new THREE.BoxGeometry(10.6, 5.6, 0.3), bgWallMat);
  bgWall.position.set(0, 2.7, -3.4);
  scene.add(bgWall);

  const midLayerMat = new THREE.MeshStandardMaterial({
    color: 0x525b6e,
    roughness: 0.78
  });
  const leftArch = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.6, 0.45), midLayerMat);
  leftArch.position.set(-3.4, 1.8, -1.9);
  scene.add(leftArch);

  const rightArch = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.3, 0.45), midLayerMat);
  rightArch.position.set(3.4, 1.65, -1.9);
  scene.add(rightArch);

  // Foreground framing wings
  const fgMat = new THREE.MeshStandardMaterial({
    color: 0x1e2433,
    roughness: 0.85
  });
  const fgLeft = new THREE.Mesh(new THREE.BoxGeometry(1.1, 4.4, 0.5), fgMat);
  fgLeft.position.set(-4.7, 2.2, 1.6);
  scene.add(fgLeft);

  const fgRight = new THREE.Mesh(new THREE.BoxGeometry(1.1, 4.4, 0.5), fgMat);
  fgRight.position.set(4.7, 2.2, 1.6);
  scene.add(fgRight);

  // --- Midground Hero Sculpture (Focal Subject) ---
  const heroGroup = new THREE.Group();
  heroGroup.position.set(0, 0, 0.35);
  scene.add(heroGroup);

  const heroMat = new THREE.MeshStandardMaterial({
    color: 0x808898,
    emissive: 0x1e293b,
    emissiveIntensity: 0.12,
    roughness: 0.42,
    metalness: 0.16
  });

  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 0.45, 16), heroMat);
  plinth.position.y = 0.225;
  heroGroup.add(plinth);

  const torso = new THREE.Mesh(new THREE.ConeGeometry(0.82, 2.15, 6), heroMat);
  torso.position.y = 1.5;
  heroGroup.add(torso);

  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.54, 16, 12), heroMat);
  crown.position.y = 2.65;
  heroGroup.add(crown);

  const haloMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.35,
    roughness: 0.3
  });
  const halo = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.07, 10, 28), haloMat);
  halo.position.y = 2.15;
  heroGroup.add(halo);

  // --- Simulation State ---
  let heroValue = 50; // 5..95%
  let bgValue = 45; // 5..95%
  let squintMode = false;
  let missionDone = false;

  const tmpCol = new THREE.Color();

  function evaluateContrast() {
    const contrast = Math.abs(heroValue - bgValue);
    let readability = 'Muddy / Lost';
    if (contrast >= 55) {
      readability = heroValue > bgValue ? 'Crisp Light-on-Dark' : 'Bold Dark-on-Light';
    } else if (contrast >= 35) {
      readability = 'Moderate Separation';
    } else if (contrast >= 18) {
      readability = 'Soft / Low Contrast';
    }
    return { contrast, readability, goalMet: contrast >= 55 };
  }

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="contrast" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Contrast: 5%</span>
    <span data-hud="read" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-coralPop">Muddy / Lost</span>
  `;
  const hudContrast = hudEl.querySelector('[data-hud="contrast"]');
  const hudRead = hudEl.querySelector('[data-hud="read"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>Hero Value
          </span>
          <span data-ctrl="heroVal" class="font-mono tabular-nums font-bold text-goldStar">50%</span>
        </div>
        <input data-ctrl="heroRng" type="range" min="5" max="95" step="5" value="50" aria-label="Hero Value" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="layers" class="w-3.5 h-3.5"></i>Background Value
          </span>
          <span data-ctrl="bgVal" class="font-mono tabular-nums font-bold text-skyPop">45%</span>
        </div>
        <input data-ctrl="bgRng" type="range" min="5" max="95" step="5" value="45" aria-label="Background Value" />
      </div>
      <div class="flex flex-wrap items-center gap-2 pt-0.5">
        <button type="button" data-ctrl="squintBtn" class="btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="eye" class="w-3.5 h-3.5"></i>
          <span data-ctrl="squintLbl">Squint / Grayscale: OFF</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div class="flex justify-between text-[11px] text-slate-400">
        <span>Separate hero &amp; backdrop values</span>
        <span class="text-mintPop font-semibold">Goal: ≥ 55% Focal Contrast</span>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const heroRng = controlsEl.querySelector('[data-ctrl="heroRng"]');
  const bgRng = controlsEl.querySelector('[data-ctrl="bgRng"]');
  const heroVal = controlsEl.querySelector('[data-ctrl="heroVal"]');
  const bgVal = controlsEl.querySelector('[data-ctrl="bgVal"]');
  const squintBtn = controlsEl.querySelector('[data-ctrl="squintBtn"]');
  const squintLbl = controlsEl.querySelector('[data-ctrl="squintLbl"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { contrast, readability } = evaluateContrast();
    onLiveStateChange(
      `Visual Art Studio 2 (Value Contrast & Focal Point): Hero Value=${heroValue}%, Background Value=${bgValue}%, Squint Grayscale=${squintMode ? 'ON' : 'OFF'}. Focal Contrast=${contrast}% (${readability}).`
    );
  }

  function onHeroInput(e) {
    heroValue = parseInt(e.target.value, 10);
    heroVal.textContent = `${heroValue}%`;
    SFX.tick();
    reportLiveState();
  }

  function onBgInput(e) {
    bgValue = parseInt(e.target.value, 10);
    bgVal.textContent = `${bgValue}%`;
    SFX.tick();
    reportLiveState();
  }

  function onSquintToggle() {
    squintMode = !squintMode;
    SFX.tap();
    squintLbl.textContent = squintMode ? 'Squint / Grayscale: ON' : 'Squint / Grayscale: OFF';
    squintBtn.className = squintMode
      ? 'btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5'
      : 'btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10';
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    heroValue = 50;
    bgValue = 45;
    squintMode = false;
    heroRng.value = '50';
    bgRng.value = '45';
    heroVal.textContent = '50%';
    bgVal.textContent = '45%';
    squintLbl.textContent = 'Squint / Grayscale: OFF';
    squintBtn.className =
      'btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10';
    reportLiveState();
  }

  heroRng.addEventListener('input', onHeroInput);
  bgRng.addEventListener('input', onBgInput);
  squintBtn.addEventListener('click', onSquintToggle);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let curHero = heroValue / 100;
  let curBg = bgValue / 100;
  let lastContrastStr = '';
  let lastReadStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-7 * dt);
    curHero += (heroValue / 100 - curHero) * smooth;
    curBg += (bgValue / 100 - curBg) * smooth;

    halo.rotation.y = elapsed * 0.7;
    halo.rotation.x = Math.sin(elapsed * 0.9) * 0.25;

    // Apply value (luminance) with warm/cool tint when Squint mode is OFF, pure grayscale when ON
    if (squintMode) {
      tmpCol.setRGB(curHero, curHero, curHero);
      heroMat.color.copy(tmpCol);
      heroMat.emissive.setRGB(curHero * 0.28, curHero * 0.28, curHero * 0.28);

      const hLum = Math.max(0.1, Math.min(0.95, curHero * 0.95));
      haloMat.color.setRGB(hLum, hLum, hLum);
      haloMat.emissive.setRGB(hLum * 0.2, hLum * 0.2, hLum * 0.2);

      bgWallMat.color.setRGB(curBg, curBg, curBg);
      bgWallMat.emissive.setRGB(curBg * 0.22, curBg * 0.22, curBg * 0.22);

      const midV = curBg * 0.82;
      midLayerMat.color.setRGB(midV, midV, midV);
    } else {
      heroMat.color.setHSL(0.11, 0.36, Math.max(0.06, Math.min(0.94, curHero)));
      heroMat.emissive.setHSL(0.11, 0.3, curHero * 0.25);

      haloMat.color.setHSL(0.1, 0.9, Math.max(0.18, Math.min(0.88, curHero * 0.9 + 0.08)));
      haloMat.emissive.setHSL(0.09, 0.85, curHero * 0.28);

      bgWallMat.color.setHSL(0.61, 0.32, Math.max(0.06, Math.min(0.94, curBg)));
      bgWallMat.emissive.setHSL(0.61, 0.28, curBg * 0.22);

      midLayerMat.color.setHSL(0.63, 0.26, Math.max(0.05, Math.min(0.86, curBg * 0.8)));
    }

    const { contrast, readability, goalMet } = evaluateContrast();

    if (!missionDone && goalMet) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Value Strategist');
      }
      reportLiveState();
    }

    const contrastStr = `Contrast: ${contrast}%`;
    if (contrastStr !== lastContrastStr) {
      lastContrastStr = contrastStr;
      hudContrast.textContent = contrastStr;
      hudContrast.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
    }

    if (readability !== lastReadStr) {
      lastReadStr = readability;
      hudRead.textContent = readability;
      hudRead.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
        : contrast >= 35
          ? 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/50 text-xs font-mono font-bold text-goldStar'
          : 'px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono font-bold text-coralPop';
    }
  });

  function dispose() {
    heroRng.removeEventListener('input', onHeroInput);
    bgRng.removeEventListener('input', onBgInput);
    squintBtn.removeEventListener('click', onSquintToggle);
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
