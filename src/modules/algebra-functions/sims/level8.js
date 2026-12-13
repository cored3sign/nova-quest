import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 14.5,
    theta: 0.48,
    phi: 1.12,
    target: new THREE.Vector3(0, 1.8, 0),
    minRadius: 8,
    maxRadius: 25
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // 7 Time Columns: t = 0..6
  const MAX_T = 6;
  const H_SCALE = 0.14; // maps value ~35 to height ~4.9

  function colX(t) { return (t - 3) * 1.45; }

  const linBars = [];
  const expBars = [];
  const linMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xb45309,
    emissiveIntensity: 0.25,
    roughness: 0.4
  });
  const expMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    roughness: 0.25
  });

  for (let t = 0; t <= MAX_T; t++) {
    const lb = new THREE.Mesh(new THREE.BoxGeometry(0.44, 1, 0.44), linMat);
    lb.position.set(colX(t), 0.5, -0.42);
    scene.add(lb);
    linBars.push(lb);

    const eb = new THREE.Mesh(new THREE.BoxGeometry(0.44, 1, 0.44), expMat);
    eb.position.set(colX(t), 0.5, 0.42);
    scene.add(eb);
    expBars.push(eb);
  }

  // Smooth Connecting Curves over the tops of bars
  const linLineArr = new Float32Array((MAX_T + 1) * 3);
  const linGeo = new THREE.BufferGeometry();
  linGeo.setAttribute('position', new THREE.BufferAttribute(linLineArr, 3));
  scene.add(new THREE.Line(linGeo, new THREE.LineBasicMaterial({ color: 0xfde68a })));

  const expLineArr = new Float32Array((MAX_T + 1) * 3);
  const expGeo = new THREE.BufferGeometry();
  expGeo.setAttribute('position', new THREE.BufferAttribute(expLineArr, 3));
  const expLineMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
  scene.add(new THREE.Line(expGeo, expLineMat));

  // Active Time Step Highlight Ring
  const stepRingMat = new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.85 });
  const stepRing = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.05, 8, 22), stepRingMat);
  stepRing.rotation.x = Math.PI / 2;
  stepRing.position.set(colX(1), 0.05, 0);
  scene.add(stepRing);

  // --- State ---
  // Linear Ramp: L(t) = 2t + 6
  // Exponential Tower: E(t) = b^t
  let baseB = 1.25;
  let stepT = 1;
  let missionDone = false;

  function evalLin(t) { return 2 * t + 6; }
  function evalExp(t) { return Math.pow(baseB, t); }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="exp" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">Exp: 1.3</span>
    <span data-hud="lin" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Lin: 8.0</span>
    <span data-hud="lead" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">Linear Leads</span>
  `;
  const hudExp = hudEl.querySelector('[data-hud="exp"]');
  const hudLin = hudEl.querySelector('[data-hud="lin"]');
  const hudLead = hudEl.querySelector('[data-hud="lead"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="rocket" class="w-3.5 h-3.5"></i>Growth Base (b in y = bᵗ)
          </span>
          <span data-ctrl="bVal" class="font-mono tabular-nums font-bold text-skyPop">1.25×</span>
        </div>
        <input data-ctrl="bRng" type="range" min="1.0" max="2.5" step="0.25" value="1.25" aria-label="Growth Base b" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-mintPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="clock" class="w-3.5 h-3.5"></i>Time Step (t)
          </span>
          <span data-ctrl="tVal" class="font-mono tabular-nums font-bold text-mintPop">t = 1</span>
        </div>
        <input data-ctrl="tRng" type="range" min="0" max="6" step="1" value="1" aria-label="Time Step t" />
      </div>
      <div class="flex items-center gap-2">
        <button type="button" data-ctrl="stepBtn" class="btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="fast-forward" class="w-3.5 h-3.5"></i>
          <span>Step Time +1</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div class="text-[11px] text-slate-400">
        Goal: Tune base <strong class="text-skyPop">b</strong> &amp; step <strong class="text-mintPop">t</strong> until Exponential (bᵗ) overtakes Linear (2t + 6)
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const bRng = controlsEl.querySelector('[data-ctrl="bRng"]');
  const tRng = controlsEl.querySelector('[data-ctrl="tRng"]');
  const bVal = controlsEl.querySelector('[data-ctrl="bVal"]');
  const tVal = controlsEl.querySelector('[data-ctrl="tVal"]');
  const stepBtn = controlsEl.querySelector('[data-ctrl="stepBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const eV = evalExp(stepT);
    const lV = evalLin(stepT);
    onLiveStateChange(
      `Algebra Level 8 (Exponential Super-Growth): Base b=${baseB.toFixed(2)}, Time t=${stepT}, Exponential=${eV.toFixed(1)}, Linear=${lV.toFixed(1)}, Overtaken=${eV > lV ? 'YES' : 'NO'}.`
    );
  }

  function onB(e) {
    baseB = parseFloat(e.target.value);
    bVal.textContent = `${baseB.toFixed(2)}×`;
    SFX.tick();
    reportLiveState();
  }

  function onT(e) {
    stepT = parseInt(e.target.value, 10);
    tVal.textContent = `t = ${stepT}`;
    SFX.tick();
    reportLiveState();
  }

  function onStepFwd() {
    stepT = stepT < MAX_T ? stepT + 1 : 0;
    tRng.value = String(stepT);
    tVal.textContent = `t = ${stepT}`;
    SFX.tap();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    baseB = 1.25;
    stepT = 1;
    bRng.value = '1.25';
    tRng.value = '1';
    bVal.textContent = '1.25×';
    tVal.textContent = 't = 1';
    reportLiveState();
  }

  bRng.addEventListener('input', onB);
  tRng.addEventListener('input', onT);
  stepBtn.addEventListener('click', onStepFwd);
  rstBtn.addEventListener('click', onReset);
  reportLiveState();

  const colCyan = new THREE.Color(0x38bdf8);
  const colMint = new THREE.Color(0x34d399);
  const colGold = new THREE.Color(0xfbbf24);

  let lastExpStr = '';
  let lastLinStr = '';
  let lastLeadStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);

    const linPos = linGeo.attributes.position;
    const expPos = expGeo.attributes.position;

    for (let t = 0; t <= MAX_T; t++) {
      const active = t <= stepT;
      const lv = evalLin(t);
      const ev = evalExp(t);
      const lh = active ? Math.min(5.6, Math.max(0.12, lv * H_SCALE)) : 0.04;
      const eh = active ? Math.min(5.8, Math.max(0.12, ev * H_SCALE)) : 0.04;

      const lb = linBars[t];
      lb.scale.y += (lh - lb.scale.y) * smooth;
      lb.position.y = lb.scale.y * 0.5;
      lb.visible = active || lb.scale.y > 0.06;

      const eb = expBars[t];
      eb.scale.y += (eh - eb.scale.y) * smooth;
      eb.position.y = eb.scale.y * 0.5;
      eb.visible = active || eb.scale.y > 0.06;

      linPos.setXYZ(t, colX(t), Math.min(5.6, lv * H_SCALE) + 0.05, -0.42);
      expPos.setXYZ(t, colX(t), Math.min(5.8, ev * H_SCALE) + 0.05, 0.42);
    }
    linPos.needsUpdate = true;
    expPos.needsUpdate = true;
    linGeo.setDrawRange(0, stepT + 1);
    expGeo.setDrawRange(0, stepT + 1);

    stepRing.position.x += (colX(stepT) - stepRing.position.x) * smooth;
    stepRing.scale.setScalar(1 + Math.sin(elapsed * 4.5) * 0.06);

    const curE = evalExp(stepT);
    const curL = evalLin(stepT);
    const overtaken = curE > curL;

    expMat.color.lerp(overtaken ? colMint : colCyan, smooth);
    expLineMat.color.lerp(overtaken ? colMint : colCyan, smooth);
    stepRingMat.color.lerp(overtaken ? colMint : colGold, smooth);

    if (!missionDone && overtaken) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Exponential Pioneer');
      }
      reportLiveState();
    }

    const eStr = `Exp: ${curE.toFixed(1)}`;
    if (eStr !== lastExpStr) { lastExpStr = eStr; hudExp.textContent = eStr; }

    const lStr = `Lin: ${curL.toFixed(1)}`;
    if (lStr !== lastLinStr) { lastLinStr = lStr; hudLin.textContent = lStr; }

    const ldStr = overtaken ? 'Exp Overtakes!' : 'Linear Leads';
    if (ldStr !== lastLeadStr) {
      lastLeadStr = ldStr;
      hudLead.textContent = ldStr;
      hudLead.className = overtaken
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';
    }
  });

  function dispose() {
    bRng.removeEventListener('input', onB);
    tRng.removeEventListener('input', onT);
    stepBtn.removeEventListener('click', onStepFwd);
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
