import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../renderer3d.js';
import { SFX } from '../sfx.js';
import { refreshIcons } from '../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.0,
    theta: 0.36,
    phi: 1.15,
    target: new THREE.Vector3(0, 2.0, 0),
    minRadius: 6,
    maxRadius: 24
  });

  // Physical constants (25° low-friction glass ramp)
  const DEG = 25;
  const RAD = (DEG * Math.PI) / 180;
  const MASS = 5.0; // kg
  const G = 9.8; // m/s^2
  const MU = 0.05; // glass-on-steel low friction
  const FG = MASS * G; // 49.0 N
  const FN = FG * Math.cos(RAD); // 44.41 N
  const FG_PAR = FG * Math.sin(RAD); // 20.71 N
  const MAX_FRIC = MU * FN; // 2.22 N

  const RAMP_CENTER_Y = 2.25;

  // --- Grounded Architectural Support Pillars beneath the Ramp ---
  const strutMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.65,
    roughness: 0.35
  });
  const strutSpecs = [
    { x: 3.7, h: RAMP_CENTER_Y + 3.7 * Math.tan(RAD) - 0.18 },
    { x: 0.3, h: RAMP_CENTER_Y + 0.3 * Math.tan(RAD) - 0.18 },
    { x: -3.2, h: Math.max(0.35, RAMP_CENTER_Y - 3.2 * Math.tan(RAD) - 0.18) }
  ];
  for (let i = 0; i < strutSpecs.length; i++) {
    const sp = strutSpecs[i];
    for (let zSide = -1; zSide <= 1; zSide += 2) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.24, sp.h, 0.24), strutMat);
      col.position.set(sp.x, sp.h * 0.5, zSide * 1.25);
      scene.add(col);
    }
  }

  // --- Inclined 25° Translucent Glass Ramp Group ---
  const rampGroup = new THREE.Group();
  rampGroup.position.set(0, RAMP_CENTER_Y, 0);
  rampGroup.rotation.z = RAD;
  scene.add(rampGroup);

  const glassDeck = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 0.26, 3.0),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0369a1,
      emissiveIntensity: 0.18,
      transparent: true,
      opacity: 0.34,
      roughness: 0.15,
      metalness: 0.2
    })
  );
  rampGroup.add(glassDeck);

  const edgeMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.32,
    roughness: 0.25,
    metalness: 0.5
  });
  for (let side = -1; side <= 1; side += 2) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.32, 0.1), edgeMat);
    rail.position.set(0, 0.02, side * 1.52);
    rampGroup.add(rail);
  }

  // End-stop bumpers on the ramp
  const stopMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    metalness: 0.5,
    roughness: 0.4
  });
  for (let end = -1; end <= 1; end += 2) {
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.52, 2.95), stopMat);
    bumper.position.set(end * 4.68, 0.34, 0);
    rampGroup.add(bumper);
  }

  // --- 5 kg Brushed-Steel Test Block ---
  const blockGroup = new THREE.Group();
  blockGroup.position.set(0, 0.78, 0);
  rampGroup.add(blockGroup);

  const blockMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.65,
    roughness: 0.24
  });
  const blockMesh = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.3, 1.3), blockMat);
  blockGroup.add(blockMesh);

  // Subtle glowing status cap on top of block (turns emerald during equilibrium)
  const capMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const statusCap = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.1, 1.34), capMat);
  statusCap.position.y = 0.62;
  blockGroup.add(statusCap);

  // --- 4 Crisp Glowing 3D Force Vectors ---
  // 1. Gravity straight down (world space, coral)
  const gArr = new THREE.ArrowHelper(
    new THREE.Vector3(0, -1, 0),
    new THREE.Vector3(0, 2.9, 0),
    FG * 0.05,
    0xfb7185,
    0.44,
    0.26
  );
  scene.add(gArr);

  // 2. Normal perpendicular to ramp (ramp local space, mint)
  const nArr = new THREE.ArrowHelper(
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(0, 0.78, 0),
    FN * 0.05,
    0x34d399,
    0.44,
    0.26
  );
  rampGroup.add(nArr);

  // 3. Applied Push up the ramp (ramp local space, gold)
  const pArr = new THREE.ArrowHelper(
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(0, 0.94, 0),
    1.0,
    0xfbbf24,
    0.42,
    0.26
  );
  pArr.visible = false;
  rampGroup.add(pArr);

  // 4. Friction opposing tendency/motion along glass contact (ramp local space, violet)
  const fArr = new THREE.ArrowHelper(
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(0, 0.22, 0.78),
    0.85,
    0xa78bfa,
    0.34,
    0.22
  );
  rampGroup.add(fArr);

  // Simulation state
  let push = 0;
  let pos = 0;
  let vel = 0;
  let steadyTime = 0;
  let missionDone = false;

  // Build static HUD pills
  hudEl.innerHTML = `
    <span data-hud="fgpar" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-coralPop">F_g∥: ${FG_PAR.toFixed(1)} N</span>
    <span data-hud="push" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar">F_push: 0 N</span>
    <span data-hud="fn" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-mintPop">F_N: ${FN.toFixed(1)} N</span>
    <span data-hud="fnet" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">F_net: -18.5 N</span>
  `;
  const hudPush = hudEl.querySelector('[data-hud="push"]');
  const hudFNet = hudEl.querySelector('[data-hud="fnet"]');

  // Build controls deck
  controlsEl.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
      <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-coralPop"></span>Gravity</span>
      <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-mintPop"></span>Normal</span>
      <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-goldStar"></span>Push</span>
      <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-violetPop"></span>Friction</span>
    </div>
    <div>
      <div class="flex justify-between text-xs mb-1">
        <span class="text-goldStar font-semibold">Applied Push Up Ramp</span>
        <span data-ctrl="pVal" class="font-mono tabular-nums font-bold text-goldStar">0 N</span>
      </div>
      <input data-ctrl="pRng" type="range" min="0" max="45" step="1" value="0" aria-label="Applied Push Up Ramp" />
    </div>
    <div class="flex items-center justify-between gap-2 text-[11px] text-slate-400">
      <span>25° Glass Ramp · <strong class="font-mono text-slate-200">m = 5 kg</strong> · μ = 0.05</span>
      <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 px-3 py-1.5 rounded-lg text-xs font-display font-bold text-skyPop inline-flex items-center gap-1 border border-white/10">
        <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
        <span>Reset Block</span>
      </button>
    </div>
  `;
  refreshIcons(controlsEl);

  const pRng = controlsEl.querySelector('[data-ctrl="pRng"]');
  const pVal = controlsEl.querySelector('[data-ctrl="pVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function computeRampForces() {
    const fDrive = push - FG_PAR;
    let fFric = 0;
    let fNet = 0;
    let staticLocked = false;

    if (Math.abs(vel) < 0.05 && Math.abs(fDrive) <= MAX_FRIC) {
      fFric = -fDrive;
      fNet = 0;
      staticLocked = true;
    } else {
      const motionSign = Math.abs(vel) >= 0.05 ? Math.sign(vel) : Math.sign(fDrive);
      fFric = -motionSign * MAX_FRIC;
      fNet = fDrive + fFric;
    }
    return { fDrive, fFric, fNet, staticLocked };
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { fNet, staticLocked } = computeRampForces();
    onLiveStateChange(
      `Level 4 Newton's Glass Ramp (25°, m=5 kg, μ=0.05): F_g∥=${FG_PAR.toFixed(1)} N down ramp, F_normal=${FN.toFixed(1)} N, Applied Push=${push} N up ramp, F_net=${fNet >= 0 ? '+' : ''}${fNet.toFixed(1)} N. ${staticLocked && push >= 15 ? 'Block is in equilibrium!' : 'Block is unbalanced.'}`
    );
  }

  function onPushInput(e) {
    push = parseInt(e.target.value, 10);
    pVal.textContent = `${push} N`;
    hudPush.textContent = `F_push: ${push} N`;
    SFX.tick();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    pos = 0;
    vel = 0;
    steadyTime = 0;
    blockGroup.position.x = 0;
    reportLiveState();
  }

  pRng.addEventListener('input', onPushInput);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  const worldPos = new THREE.Vector3();
  const tmpDir = new THREE.Vector3();
  let lastFNetStr = '';
  let lastEqState = false;

  lab.startLoop((dt) => {
    const { fDrive, fFric, fNet, staticLocked } = computeRampForces();

    if (staticLocked) {
      vel = 0;
    } else {
      const prevVel = vel;
      vel += (fNet / MASS) * dt;
      // Arrest cleanly if friction brings block across zero inside static lock band
      if (Math.abs(fDrive) <= MAX_FRIC && prevVel !== 0 && Math.sign(vel) !== Math.sign(prevVel)) {
        vel = 0;
      }
    }

    vel = Math.max(-12, Math.min(12, vel));
    pos += vel * dt;
    if (pos <= -3.75) {
      pos = -3.75;
      if (vel < -0.8) SFX.impact();
      vel = 0;
    } else if (pos >= 3.75) {
      pos = 3.75;
      if (vel > 0.8) SFX.impact();
      vel = 0;
    }

    blockGroup.position.x = pos;

    // Sync Normal arrow
    nArr.position.set(pos, 0.78, 0);

    // Sync Applied Push arrow
    pArr.position.set(pos, 0.94, 0);
    pArr.visible = push > 0;
    if (push > 0) {
      pArr.setLength(Math.max(0.45, push * 0.06), 0.4, 0.24);
    }

    // Sync Friction arrow
    if (Math.abs(fFric) > 0.08) {
      fArr.visible = true;
      fArr.position.set(pos, 0.24, 0.78);
      tmpDir.set(Math.sign(fFric), 0, 0);
      fArr.setDirection(tmpDir);
      fArr.setLength(Math.max(0.58, Math.abs(fFric) * 0.34), 0.32, 0.2);
    } else {
      fArr.visible = false;
    }

    // Sync Gravity arrow in world space straight down from block center
    blockGroup.getWorldPosition(worldPos);
    gArr.position.copy(worldPos);

    // Equilibrium detection: true static equilibrium (never bumper-pinned false equilibrium)
    const atBumper = pos <= -3.749 || pos >= 3.749;
    const inEquilibrium =
      staticLocked &&
      Math.abs(fNet) < 2 &&
      push >= 15 &&
      Math.abs(vel) < 0.12 &&
      !(atBumper && Math.abs(fNet) > 0.05);
    if (inEquilibrium) {
      steadyTime += dt;
      capMat.color.setHex(0x34d399);
      if (!missionDone && steadyTime >= 0.4) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Equilibrium Balanced');
        }
        reportLiveState();
      }
    } else {
      steadyTime = 0;
      capMat.color.setHex(fNet > 0 ? 0xfbbf24 : 0x38bdf8);
    }

    // Update F_net HUD cleanly
    const displayFNet = Math.abs(fNet) < 0.05 ? 0 : fNet;
    const fNetStr = inEquilibrium
      ? `F_net: ${displayFNet.toFixed(1)} N · Balanced!`
      : `F_net: ${displayFNet > 0 ? '+' : ''}${displayFNet.toFixed(1)} N`;
    if (fNetStr !== lastFNetStr || inEquilibrium !== lastEqState) {
      lastFNetStr = fNetStr;
      lastEqState = inEquilibrium;
      hudFNet.textContent = fNetStr;
      hudFNet.className = inEquilibrium
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
    }
  });

  function dispose() {
    pRng.removeEventListener('input', onPushInput);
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
