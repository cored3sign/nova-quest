import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.5,
    theta: 0.16,
    phi: 1.34,
    target: new THREE.Vector3(0, 1.55, -1.2),
    minRadius: 7.5,
    maxRadius: 23
  });

  // --- Valley Floor Base ---
  const baseFloor = new THREE.Mesh(
    new THREE.BoxGeometry(14.8, 0.3, 13.6),
    new THREE.MeshStandardMaterial({ color: 0x1e2536, roughness: 0.9 })
  );
  baseFloor.position.set(0, -0.15, -1.2);
  scene.add(baseFloor);

  // --- Distant Sky Backdrop & Sun Disc ---
  const skyMat = new THREE.MeshBasicMaterial({ color: 0x3b4d6b });
  const skyBackdrop = new THREE.Mesh(new THREE.BoxGeometry(15.2, 6.8, 0.2), skyMat);
  skyBackdrop.position.set(0, 3.2, -8.1);
  scene.add(skyBackdrop);

  const sunDisc = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 14, 12),
    new THREE.MeshBasicMaterial({ color: 0xfef3c7 })
  );
  sunDisc.position.set(2.4, 4.5, -7.5);
  scene.add(sunDisc);

  // --- 5 Receding Mountain Ridges (Foreground -> Far Horizon) ---
  const ridgeConfigs = [
    {
      z: 3.6,
      peaks: [
        [-4.4, 1.25, 1.8],
        [-1.9, 0.95, 1.5],
        [2.2, 1.15, 1.7],
        [4.5, 1.35, 1.9]
      ]
    },
    {
      z: 1.2,
      peaks: [
        [-4.8, 1.85, 2.1],
        [-1.2, 1.55, 2.0],
        [1.7, 1.75, 2.1],
        [4.6, 1.65, 2.0]
      ]
    },
    {
      z: -1.3,
      peaks: [
        [-4.2, 2.45, 2.4],
        [-0.3, 2.2, 2.3],
        [2.9, 2.55, 2.5]
      ]
    },
    {
      z: -3.9,
      peaks: [
        [-5.1, 3.1, 2.8],
        [-1.4, 3.35, 3.0],
        [2.1, 2.95, 2.8],
        [5.0, 3.2, 2.9]
      ]
    },
    {
      z: -6.4,
      peaks: [
        [-3.6, 4.15, 3.4],
        [0.4, 4.45, 3.6],
        [4.1, 3.85, 3.3]
      ]
    }
  ];

  const ridgeMats = [];
  const hazeVeils = [];
  const hazeMats = [];

  for (let r = 0; r < ridgeConfigs.length; r++) {
    const cfg = ridgeConfigs[r];
    const mat = new THREE.MeshStandardMaterial({
      color: 0x3f2e22,
      emissive: 0x0f172a,
      emissiveIntensity: 0.08,
      roughness: 0.85
    });
    ridgeMats.push(mat);

    const group = new THREE.Group();
    group.position.set(0, 0, cfg.z);
    scene.add(group);

    for (let p = 0; p < cfg.peaks.length; p++) {
      const [px, ph, pr] = cfg.peaks[p];
      const cone = new THREE.Mesh(new THREE.ConeGeometry(pr, ph * 1.45, 4), mat);
      cone.position.set(px, ph * 0.72, 0);
      cone.rotation.y = Math.PI * 0.25 + (p % 2) * 0.2;
      group.add(cone);
    }

    // Translucent atmospheric haze curtain between ridges
    if (r > 0) {
      const hm = new THREE.MeshBasicMaterial({
        color: 0x93c5fd,
        transparent: true,
        opacity: 0.04,
        side: THREE.DoubleSide
      });
      const veil = new THREE.Mesh(new THREE.PlaneGeometry(14.4, 5.2), hm);
      veil.position.set(0, 2.5, cfg.z + 1.15);
      scene.add(veil);
      hazeVeils.push(veil);
      hazeMats.push(hm);
    }
  }

  // --- Simulation State ---
  let haze = 10; // 0..100%
  let coolShift = 10; // 0..100%
  let missionDone = false;

  const warmDark = new THREE.Color(0x3a2618);
  const warmHaze = new THREE.Color(0xc4b5a0);
  const coolSky = new THREE.Color(0x93c5fd);
  const targetSkyCol = new THREE.Color();
  const ridgeCol = new THREE.Color();

  function evaluateVista() {
    const hazeOk = haze >= 55 && haze <= 90;
    const coolOk = coolShift >= 55;
    const hazeScore =
      hazeOk ? 100 : haze < 55 ? Math.round((haze / 55) * 100) : Math.max(40, Math.round(100 - (haze - 90) * 5));
    const coolScore = coolOk ? 100 : Math.round((coolShift / 55) * 100);
    const depthScore = Math.round(hazeScore * 0.55 + coolScore * 0.45);

    let label = 'Flat Cutout Ridges';
    if (hazeOk && coolOk) {
      label = 'Deep Aerial Illusion';
    } else if (haze > 90) {
      label = 'Whiteout Fog';
    } else if (haze >= 55 && !coolOk) {
      label = 'Needs Cool Sky Shift';
    } else if (coolOk && haze < 55) {
      label = 'Needs Atmospheric Haze';
    }
    return { depthScore, label, goalMet: hazeOk && coolOk };
  }

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="depth" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Depth Illusion: 18%</span>
    <span data-hud="label" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">Flat Cutout Ridges</span>
  `;
  const hudDepth = hudEl.querySelector('[data-hud="depth"]');
  const hudLabel = hudEl.querySelector('[data-hud="label"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="wind" class="w-3.5 h-3.5"></i>Atmospheric Haze
          </span>
          <span data-ctrl="hazeVal" class="font-mono tabular-nums font-bold text-skyPop">10%</span>
        </div>
        <input data-ctrl="hazeRng" type="range" min="0" max="100" step="5" value="10" aria-label="Atmospheric Haze" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="mountain" class="w-3.5 h-3.5"></i>Cool Sky Shift
          </span>
          <span data-ctrl="coolVal" class="font-mono tabular-nums font-bold text-goldStar">10%</span>
        </div>
        <input data-ctrl="coolRng" type="range" min="0" max="100" step="5" value="10" aria-label="Cool Sky Shift" />
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-slate-400">Goal: Haze 55%–90% + Cool Shift ≥ 55%</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const hazeRng = controlsEl.querySelector('[data-ctrl="hazeRng"]');
  const coolRng = controlsEl.querySelector('[data-ctrl="coolRng"]');
  const hazeVal = controlsEl.querySelector('[data-ctrl="hazeVal"]');
  const coolVal = controlsEl.querySelector('[data-ctrl="coolVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { depthScore, label } = evaluateVista();
    onLiveStateChange(
      `Visual Art Studio 4 (Atmospheric Perspective): Atmospheric Haze=${haze}%, Cool Sky Shift=${coolShift}%. Depth Illusion=${depthScore}% (${label}).`
    );
  }

  function onHazeInput(e) {
    haze = parseInt(e.target.value, 10);
    hazeVal.textContent = `${haze}%`;
    SFX.tick();
    reportLiveState();
  }

  function onCoolInput(e) {
    coolShift = parseInt(e.target.value, 10);
    coolVal.textContent = `${coolShift}%`;
    SFX.tick();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    haze = 10;
    coolShift = 10;
    hazeRng.value = '10';
    coolRng.value = '10';
    hazeVal.textContent = '10%';
    coolVal.textContent = '10%';
    reportLiveState();
  }

  hazeRng.addEventListener('input', onHazeInput);
  coolRng.addEventListener('input', onCoolInput);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let curHaze = haze / 100;
  let curCool = coolShift / 100;
  let lastDepthStr = '';
  let lastLabelStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-6.5 * dt);
    curHaze += (haze / 100 - curHaze) * smooth;
    curCool += (coolShift / 100 - curCool) * smooth;

    targetSkyCol.copy(warmHaze).lerp(coolSky, curCool);
    skyMat.color.copy(warmDark).lerp(targetSkyCol, 0.35 + curHaze * 0.6);

    for (let r = 0; r < ridgeMats.length; r++) {
      const distT = r / (ridgeMats.length - 1); // 0 = foreground, 1 = far mountain
      const mix = Math.min(0.92, distT * (0.12 + curHaze * 0.85));
      ridgeCol.copy(warmDark).lerp(targetSkyCol, mix);
      ridgeMats[r].color.copy(ridgeCol);
      ridgeMats[r].emissive.copy(targetSkyCol);
      ridgeMats[r].emissiveIntensity = distT * curHaze * 0.34;
    }

    for (let i = 0; i < hazeMats.length; i++) {
      hazeMats[i].color.copy(targetSkyCol);
      hazeMats[i].opacity = curHaze * (0.04 + i * 0.032);
      hazeVeils[i].position.x = Math.sin(elapsed * 0.35 + i) * 0.25;
    }

    const { depthScore, label, goalMet } = evaluateVista();

    if (!missionDone && goalMet) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Aerial Depth Painter');
      }
      reportLiveState();
    }

    const depthStr = `Depth Illusion: ${depthScore}%`;
    if (depthStr !== lastDepthStr) {
      lastDepthStr = depthStr;
      hudDepth.textContent = depthStr;
      hudDepth.className = goalMet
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
    hazeRng.removeEventListener('input', onHazeInput);
    coolRng.removeEventListener('input', onCoolInput);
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
