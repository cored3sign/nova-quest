import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.5,
    theta: 0.08,
    phi: 1.24,
    target: new THREE.Vector3(0, 1.5, 0),
    minRadius: 7,
    maxRadius: 23
  });

  // --- Ames / Ponzo Chamber Group ---
  const chamberGroup = new THREE.Group();
  scene.add(chamberGroup);

  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.72,
    metalness: 0.15
  });
  const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.22, 6.8), floorMat);
  floorMesh.position.set(0, -0.11, 0);
  chamberGroup.add(floorMesh);

  // Back tilted wall (Ames illusion trapezoid feel)
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.65,
    metalness: 0.18,
    transparent: true,
    opacity: 0.72
  });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(9.6, 4.4, 0.18), wallMat);
  backWall.position.set(0, 2.2, -3.2);
  chamberGroup.add(backWall);

  // Side framing walls
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.4, 6.4), wallMat);
  leftWall.position.set(-4.7, 2.2, 0);
  chamberGroup.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.4, 6.4), wallMat);
  rightWall.position.set(4.7, 2.2, 0);
  chamberGroup.add(rightWall);

  // Converging Ponzo perspective rail lines on the floor & back wall
  const cueGroup = new THREE.Group();
  chamberGroup.add(cueGroup);

  const railMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    roughness: 0.3
  });
  const leftRail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 6.4), railMat);
  leftRail.position.set(-2.6, 0.06, 0);
  cueGroup.add(leftRail);

  const rightRail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 6.4), railMat);
  rightRail.position.set(2.6, 0.06, 0);
  cueGroup.add(rightRail);

  // Depth-cue cross-ties (like railroad sleepers)
  const tieMat = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0x6d28d9,
    emissiveIntensity: 0.3,
    roughness: 0.4
  });
  const ties = [];
  for (let i = 0; i < 6; i++) {
    const z = -2.4 + i * 0.95;
    const tie = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.06, 0.14), tieMat);
    tie.position.set(0, 0.04, z);
    cueGroup.add(tie);
    ties.push(tie);
  }

  // Checker depth-cue blocks on the back wall
  const wallCues = [];
  for (let i = 0; i < 6; i++) {
    const x = -3.5 + i * 1.4;
    const h = 0.65 + (i / 5) * 1.1;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.9, h, 0.08), tieMat);
    panel.position.set(x, 1.8, -3.02);
    cueGroup.add(panel);
    wallCues.push(panel);
  }

  // --- Two Identical Humanoid Figures (exact same 1.80m geometry!) ---
  function createFigure(bodyColor, emissiveColor) {
    const grp = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: bodyColor,
      emissive: emissiveColor,
      emissiveIntensity: 0.35,
      roughness: 0.32,
      metalness: 0.22
    });
    // Pedestal feet
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.14, 14), mat);
    base.position.y = 0.07;
    grp.add(base);
    // Torso
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 1.12, 14), mat);
    torso.position.y = 0.72;
    grp.add(torso);
    // Head (top reaches exactly y = 1.80)
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 12), mat);
    head.position.y = 1.54;
    grp.add(head);
    return grp;
  }

  const figLeft = createFigure(0x38bdf8, 0x0284c7);
  const figRight = createFigure(0xfbbf24, 0xb45309);
  scene.add(figLeft);
  scene.add(figRight);

  // --- True-Size Caliper Comparison Beams (Emerald laser bars at y = 0 and y = 1.80) ---
  const caliperGroup = new THREE.Group();
  scene.add(caliperGroup);

  const caliperMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.75,
    roughness: 0.2
  });
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.08, 0.08), caliperMat);
  topBar.position.set(0, 1.82, 0.2);
  caliperGroup.add(topBar);

  const bottomBar = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.08, 0.08), caliperMat);
  bottomBar.position.set(0, 0.04, 0.2);
  caliperGroup.add(bottomBar);

  const leftPost = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.8, 0.06), caliperMat);
  leftPost.position.set(-3.35, 0.92, 0.2);
  caliperGroup.add(leftPost);

  const rightPost = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.8, 0.06), caliperMat);
  rightPost.position.set(3.35, 0.92, 0.2);
  caliperGroup.add(rightPost);

  caliperGroup.visible = false;

  // --- Simulation State ---
  let perspectiveAngle = 80; // 0..100
  let depthCues = 85; // 0..100
  let revealTrueSize = false;
  let missionDone = false;

  function computeIllusion() {
    const cueFactor = (perspectiveAngle / 100) * 0.6 + (depthCues / 100) * 0.4;
    const apparentRatio = revealTrueSize ? 1.0 : 1.0 + cueFactor * 0.68;
    const illusionStrength = revealTrueSize ? 0 : Math.round(cueFactor * 100);
    return { cueFactor, apparentRatio, illusionStrength };
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="trueH" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">True Height: 1.80m = 1.80m</span>
    <span data-hud="apparent" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar">Perceived Ratio: 1.56x</span>
    <span data-hud="status" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-coralPop">Illusion Active</span>
  `;
  const hudTrueH = hudEl.querySelector('[data-hud="trueH"]');
  const hudApparent = hudEl.querySelector('[data-hud="apparent"]');
  const hudStatus = hudEl.querySelector('[data-hud="status"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="compass" class="w-3.5 h-3.5"></i>Perspective Angle
          </span>
          <span data-ctrl="angVal" class="font-mono tabular-nums font-bold text-skyPop">80%</span>
        </div>
        <input data-ctrl="angRng" type="range" min="0" max="100" step="5" value="80" aria-label="Perspective Angle" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-violetPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="layers" class="w-3.5 h-3.5"></i>Depth Cues
          </span>
          <span data-ctrl="cueVal" class="font-mono tabular-nums font-bold text-violetPop">85%</span>
        </div>
        <input data-ctrl="cueRng" type="range" min="0" max="100" step="5" value="85" aria-label="Depth Cues" />
      </div>
      <div class="flex flex-wrap items-center gap-2 pt-0.5">
        <button type="button" data-ctrl="revBtn" class="btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="eye" class="w-3.5 h-3.5"></i>
          <span data-ctrl="revLbl">Reveal True Size: OFF</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
        <span>Skewed room geometry tricks size constancy</span>
        <span class="inline-flex items-center gap-1 text-mintPop font-semibold">
          <i data-lucide="ruler" class="w-3 h-3"></i>Goal: Expose identical height
        </span>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const angRng = controlsEl.querySelector('[data-ctrl="angRng"]');
  const cueRng = controlsEl.querySelector('[data-ctrl="cueRng"]');
  const angVal = controlsEl.querySelector('[data-ctrl="angVal"]');
  const cueVal = controlsEl.querySelector('[data-ctrl="cueVal"]');
  const revBtn = controlsEl.querySelector('[data-ctrl="revBtn"]');
  const revLbl = controlsEl.querySelector('[data-ctrl="revLbl"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { apparentRatio, illusionStrength } = computeIllusion();
    onLiveStateChange(
      `Psychology Lab 1 (Optical Illusion): Perspective Angle=${perspectiveAngle}%, Depth Cues=${depthCues}%, Reveal True Size=${revealTrueSize ? 'ON' : 'OFF'}. Perceived Size Ratio=${apparentRatio.toFixed(2)}x, Illusion Strength=${illusionStrength}%. Both figures are truly 1.80m tall.`
    );
  }

  function updateRevealButton() {
    revLbl.textContent = revealTrueSize ? 'Reveal True Size: ON' : 'Reveal True Size: OFF';
    revBtn.className = revealTrueSize
      ? 'btn-game btn-mint flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5'
      : 'btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5';
  }

  function onAngInput(e) {
    perspectiveAngle = parseInt(e.target.value, 10);
    angVal.textContent = `${perspectiveAngle}%`;
    SFX.tick();
    reportLiveState();
  }

  function onCueInput(e) {
    depthCues = parseInt(e.target.value, 10);
    cueVal.textContent = `${depthCues}%`;
    SFX.tick();
    reportLiveState();
  }

  function onRevealToggle() {
    revealTrueSize = !revealTrueSize;
    SFX.tap();
    updateRevealButton();
    if (revealTrueSize && !missionDone) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Illusion Decoder');
      }
    }
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    perspectiveAngle = 80;
    depthCues = 85;
    revealTrueSize = false;
    angRng.value = '80';
    cueRng.value = '85';
    angVal.textContent = '80%';
    cueVal.textContent = '85%';
    updateRevealButton();
    reportLiveState();
  }

  angRng.addEventListener('input', onAngInput);
  cueRng.addEventListener('input', onCueInput);
  revBtn.addEventListener('click', onRevealToggle);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let lastAppStr = '';
  let lastStatStr = '';

  lab.startLoop((dt, elapsed) => {
    const { apparentRatio, illusionStrength } = computeIllusion();
    const smooth = 1 - Math.exp(-6 * dt);

    // Skew the Ames room according to perspectiveAngle (unless Reveal True Size flattens it)
    const activeSkew = revealTrueSize ? 0 : (perspectiveAngle / 100);
    const targetBackRotY = activeSkew * 0.36;
    backWall.rotation.y += (targetBackRotY - backWall.rotation.y) * smooth;
    backWall.position.z += ((-3.2 + activeSkew * 0.4) - backWall.position.z) * smooth;

    const targetLeftRotY = activeSkew * 0.24;
    const targetRightRotY = -activeSkew * 0.24;
    leftWall.rotation.y += (targetLeftRotY - leftWall.rotation.y) * smooth;
    rightWall.rotation.y += (targetRightRotY - rightWall.rotation.y) * smooth;

    // Converging Ponzo rails & depth cues
    const cueNorm = revealTrueSize ? 0.15 : depthCues / 100;
    cueGroup.visible = cueNorm > 0.04;
    leftRail.rotation.y += ((cueNorm * 0.34) - leftRail.rotation.y) * smooth;
    rightRail.rotation.y += ((-cueNorm * 0.34) - rightRail.rotation.y) * smooth;
    railMat.emissiveIntensity = 0.15 + cueNorm * 0.55;
    tieMat.emissiveIntensity = 0.08 + cueNorm * 0.42;

    for (let i = 0; i < ties.length; i++) {
      const targetScaleX = 1 - cueNorm * (1 - i / 5) * 0.52;
      ties[i].scale.x += (targetScaleX - ties[i].scale.x) * smooth;
    }
    for (let i = 0; i < wallCues.length; i++) {
      const targetS = 0.3 + cueNorm * 0.7;
      wallCues[i].scale.y += (targetS - wallCues[i].scale.y) * smooth;
    }

    // Position the two identical 1.80m figures:
    // Under illusion, left figure stands closer (z = +1.7) and right figure stands further back (z = -2.1),
    // making left appear much taller by perspective. When Reveal True Size is ON, both glide to z = +0.2 side-by-side!
    const targetLeftX = revealTrueSize ? -1.15 : -2.1;
    const targetLeftZ = revealTrueSize ? 0.2 : 1.75 * activeSkew;
    const targetRightX = revealTrueSize ? 1.15 : 2.1;
    const targetRightZ = revealTrueSize ? 0.2 : -2.15 * activeSkew;

    figLeft.position.x += (targetLeftX - figLeft.position.x) * smooth;
    figLeft.position.z += (targetLeftZ - figLeft.position.z) * smooth;
    figRight.position.x += (targetRightX - figRight.position.x) * smooth;
    figRight.position.z += (targetRightZ - figRight.position.z) * smooth;

    // Gentle idle breathing glow
    figLeft.rotation.y = Math.sin(elapsed * 1.1) * 0.12;
    figRight.rotation.y = -Math.sin(elapsed * 1.1) * 0.12;

    // Caliper laser bar visibility
    caliperGroup.visible = revealTrueSize;
    if (revealTrueSize) {
      caliperMat.emissiveIntensity = 0.65 + Math.sin(elapsed * 5) * 0.2;
    }

    // HUD updates
    const appStr = `Perceived Ratio: ${apparentRatio.toFixed(2)}x`;
    if (appStr !== lastAppStr) {
      lastAppStr = appStr;
      hudApparent.textContent = appStr;
      hudApparent.className =
        revealTrueSize || illusionStrength < 20
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono tabular-nums text-mintPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar';
    }

    const statStr = revealTrueSize
      ? 'True Size Exposed!'
      : illusionStrength > 50
        ? `Strong Illusion (${illusionStrength}%)`
        : `Mild Illusion (${illusionStrength}%)`;
    if (statStr !== lastStatStr) {
      lastStatStr = statStr;
      hudStatus.textContent = statStr;
      hudStatus.className = revealTrueSize
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : illusionStrength > 50
          ? 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono font-bold text-coralPop'
          : 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/50 text-xs font-mono font-bold text-goldStar';
      hudTrueH.className = revealTrueSize
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop';
    }
  });

  function dispose() {
    angRng.removeEventListener('input', onAngInput);
    cueRng.removeEventListener('input', onCueInput);
    revBtn.removeEventListener('click', onRevealToggle);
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
