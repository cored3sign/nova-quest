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
    theta: 0.2,
    phi: 0.96,
    target: new THREE.Vector3(0, 0.7, 0),
    minRadius: 7,
    maxRadius: 23
  });

  // --- Orbital Flywheel Ring (Cue -> Routine -> Reward) ---
  const R = 3.4;
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    roughness: 0.3
  });
  const flywheel = new THREE.Mesh(new THREE.TorusGeometry(R, 0.12, 12, 48), ringMat);
  flywheel.rotation.x = Math.PI / 2;
  flywheel.position.y = 0.8;
  scene.add(flywheel);

  // Inner subtle core
  const coreDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.1, 1.25, 0.25, 20),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7, metalness: 0.25 })
  );
  coreDisc.position.y = 0.125;
  scene.add(coreDisc);

  // 3 Habit Stations at 120 deg intervals: Cue (top), Routine (right-back), Reward (left-back)
  const stationAngles = [Math.PI / 2, -Math.PI / 6, (7 * Math.PI) / 6];
  const cueMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.45,
    roughness: 0.28
  });
  const routineMat = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.45,
    roughness: 0.28
  });
  const rewardMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.45,
    roughness: 0.28
  });

  const stationMats = [cueMat, routineMat, rewardMat];
  const stationNodes = [];
  for (let i = 0; i < 3; i++) {
    const a = stationAngles[i];
    const node = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 14), stationMats[i]);
    node.position.set(Math.cos(a) * R, 0.8, -Math.sin(a) * R);
    scene.add(node);
    stationNodes.push(node);
  }

  // Friction Resistance Blocks sitting along the Routine arc (shrink & disappear as friction drops)
  const frictionBlocks = [];
  const fricMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xe11d48,
    emissiveIntensity: 0.5,
    roughness: 0.35
  });
  for (let i = 0; i < 5; i++) {
    const a = -0.75 + i * 0.28;
    const blk = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.58, 0.42), fricMat);
    blk.position.set(Math.cos(a) * R, 0.85, -Math.sin(a) * R);
    blk.rotation.y = a;
    scene.add(blk);
    frictionBlocks.push(blk);
  }

  // Orbiting Habit Momentum Orb
  const orbMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.75
  });
  const habitOrb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), orbMat);
  scene.add(habitOrb);

  // --- Simulation State ---
  let cueClarity = 45; // 10..100
  let friction = 80; // 0..100 (lower is better!)
  let reward = 45; // 10..100
  let orbAngle = Math.PI / 2;
  let missionDone = false;

  const colStalled = new THREE.Color(0xf43f5e);
  const colForming = new THREE.Color(0xfbbf24);
  const colLocked = new THREE.Color(0x34d399);

  function evaluateHabit() {
    const drive = (cueClarity * 0.45 + reward * 0.55) / 100;
    const drag = friction / 100;
    const momentum = Math.round(Math.max(0, Math.min(100, (drive * 1.15 - drag * 0.72) * 115)));
    const isSelfSustaining = momentum >= 82 && friction <= 25;
    const stateLabel = isSelfSustaining ? 'Automatic Orbit!' : momentum >= 48 ? 'Fragile Habit' : 'Stalled';
    return { momentum, isSelfSustaining, stateLabel };
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="mom" class="px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono tabular-nums font-bold text-coralPop">Loop Momentum: 0%</span>
    <span data-hud="fric" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-coralPop">Friction: 80%</span>
    <span data-hud="st" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">Stalled</span>
  `;
  const hudMom = hudEl.querySelector('[data-hud="mom"]');
  const hudFric = hudEl.querySelector('[data-hud="fric"]');
  const hudSt = hudEl.querySelector('[data-hud="st"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2">
      <div>
        <div class="flex justify-between text-xs mb-0.5">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="bell" class="w-3.5 h-3.5"></i>Cue Clarity
          </span>
          <span data-ctrl="cueVal" class="font-mono tabular-nums font-bold text-skyPop">45%</span>
        </div>
        <input data-ctrl="cueRng" type="range" min="10" max="100" step="5" value="45" aria-label="Cue Clarity" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-0.5">
          <span class="text-coralPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="shield-alert" class="w-3.5 h-3.5"></i>Routine Friction
          </span>
          <span data-ctrl="fricVal" class="font-mono tabular-nums font-bold text-coralPop">80%</span>
        </div>
        <input data-ctrl="fricRng" type="range" min="0" max="100" step="5" value="80" aria-label="Routine Friction" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-0.5">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="award" class="w-3.5 h-3.5"></i>Immediate Reward
          </span>
          <span data-ctrl="rewVal" class="font-mono tabular-nums font-bold text-goldStar">45%</span>
        </div>
        <input data-ctrl="rewRng" type="range" min="10" max="100" step="5" value="45" aria-label="Immediate Reward" />
      </div>
      <div class="flex items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-mintPop font-semibold">Goal: Friction ≤25% &amp; lock habit orbit</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>Reset
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const cueRng = controlsEl.querySelector('[data-ctrl="cueRng"]');
  const fricRng = controlsEl.querySelector('[data-ctrl="fricRng"]');
  const rewRng = controlsEl.querySelector('[data-ctrl="rewRng"]');
  const cueVal = controlsEl.querySelector('[data-ctrl="cueVal"]');
  const fricVal = controlsEl.querySelector('[data-ctrl="fricVal"]');
  const rewVal = controlsEl.querySelector('[data-ctrl="rewVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { momentum, stateLabel } = evaluateHabit();
    onLiveStateChange(
      `Psychology Lab 7 (Habit Loop): Cue Clarity=${cueClarity}%, Routine Friction=${friction}%, Immediate Reward=${reward}%. Loop Momentum=${momentum}% (${stateLabel}).`
    );
  }

  function checkMission() {
    const { isSelfSustaining } = evaluateHabit();
    if (isSelfSustaining && !missionDone) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Habit Engineer');
      }
    }
    reportLiveState();
  }

  function onCueInput(e) {
    cueClarity = parseInt(e.target.value, 10);
    cueVal.textContent = `${cueClarity}%`;
    SFX.tick();
    checkMission();
  }

  function onFricInput(e) {
    friction = parseInt(e.target.value, 10);
    fricVal.textContent = `${friction}%`;
    SFX.tick();
    checkMission();
  }

  function onRewInput(e) {
    reward = parseInt(e.target.value, 10);
    rewVal.textContent = `${reward}%`;
    SFX.tick();
    checkMission();
  }

  function onReset() {
    SFX.tap();
    cueClarity = 45;
    friction = 80;
    reward = 45;
    cueRng.value = '45';
    fricRng.value = '80';
    rewRng.value = '45';
    cueVal.textContent = '45%';
    fricVal.textContent = '80%';
    rewVal.textContent = '45%';
    reportLiveState();
  }

  cueRng.addEventListener('input', onCueInput);
  fricRng.addEventListener('input', onFricInput);
  rewRng.addEventListener('input', onRewInput);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let lastMomStr = '';
  let lastFrStr = '';
  let lastStStr = '';

  lab.startLoop((dt, elapsed) => {
    const { momentum, isSelfSustaining, stateLabel } = evaluateHabit();
    const smooth = 1 - Math.exp(-6 * dt);

    // Station nodes scale with their parameter values
    const sCue = 0.72 + (cueClarity / 100) * 0.55;
    const sRout = 0.72 + ((100 - friction) / 100) * 0.55;
    const sRew = 0.72 + (reward / 100) * 0.55;
    stationNodes[0].scale.setScalar(stationNodes[0].scale.x + (sCue - stationNodes[0].scale.x) * smooth);
    stationNodes[1].scale.setScalar(stationNodes[1].scale.x + (sRout - stationNodes[1].scale.x) * smooth);
    stationNodes[2].scale.setScalar(stationNodes[2].scale.x + (sRew - stationNodes[2].scale.x) * smooth);

    // Friction blocks shrink & vanish as friction drops
    const activeBlocks = Math.round((friction / 100) * frictionBlocks.length);
    for (let i = 0; i < frictionBlocks.length; i++) {
      const blk = frictionBlocks[i];
      const show = i < activeBlocks;
      const targetS = show ? 0.5 + (friction / 100) * 0.65 : 0.01;
      blk.visible = blk.scale.y > 0.04 || show;
      blk.scale.setScalar(blk.scale.x + (targetS - blk.scale.x) * smooth);
    }

    // Orbit speed reflects momentum
    const angSpeed = isSelfSustaining ? 2.4 : 0.2 + (momentum / 100) * 1.9;
    orbAngle -= angSpeed * dt;
    habitOrb.position.set(
      Math.cos(orbAngle) * R,
      0.85 + Math.sin(elapsed * 4) * 0.08,
      -Math.sin(orbAngle) * R
    );

    const targetCol = isSelfSustaining ? colLocked : momentum >= 48 ? colForming : colStalled;
    ringMat.color.lerp(targetCol, smooth);
    ringMat.emissive.lerp(targetCol, smooth);
    ringMat.emissiveIntensity = isSelfSustaining ? 0.68 + Math.sin(elapsed * 5) * 0.14 : 0.28;
    orbMat.color.lerp(targetCol, smooth);
    orbMat.emissive.lerp(targetCol, smooth);

    // HUD updates
    const mStr = `Loop Momentum: ${momentum}%`;
    if (mStr !== lastMomStr) {
      lastMomStr = mStr;
      hudMom.textContent = mStr;
      hudMom.className = isSelfSustaining
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
        : momentum >= 48
          ? 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/50 text-xs font-mono tabular-nums font-bold text-goldStar'
          : 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono tabular-nums font-bold text-coralPop';
    }

    const fStr = `Friction: ${friction}%`;
    if (fStr !== lastFrStr) {
      lastFrStr = fStr;
      hudFric.textContent = fStr;
      hudFric.className =
        friction <= 25
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono tabular-nums text-mintPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-coralPop';
    }

    if (stateLabel !== lastStStr) {
      lastStStr = stateLabel;
      hudSt.textContent = stateLabel;
      hudSt.className = isSelfSustaining
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';
    }
  });

  function dispose() {
    cueRng.removeEventListener('input', onCueInput);
    fricRng.removeEventListener('input', onFricInput);
    rewRng.removeEventListener('input', onRewInput);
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
