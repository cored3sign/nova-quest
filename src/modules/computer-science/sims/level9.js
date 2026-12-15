import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.0,
    theta: 0.16,
    phi: 1.15,
    target: new THREE.Vector3(0, 1.5, 0),
    minRadius: 6.5,
    maxRadius: 21
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- 3-Layer Neural Network: 2 Input -> 3 Hidden -> 1 Output ---
  const inPos = [
    new THREE.Vector3(-3.0, 2.2, 0),
    new THREE.Vector3(-3.0, 0.8, 0)
  ];
  const hidPos = [
    new THREE.Vector3(0.0, 2.75, 0),
    new THREE.Vector3(0.0, 1.5, 0),
    new THREE.Vector3(0.0, 0.25, 0)
  ];
  const outPos = new THREE.Vector3(3.0, 1.5, 0);

  function makeNeuron(pos, radius, color) {
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive: 0x0f172a,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.35
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 16, 12), mat);
    mesh.position.copy(pos);
    scene.add(mesh);
    return { mesh, mat };
  }

  const inNodes = inPos.map((p) => makeNeuron(p, 0.38, 0x38bdf8));
  const hidNodes = hidPos.map((p) => makeNeuron(p, 0.38, 0xa78bfa));
  const outNode = makeNeuron(outPos, 0.52, 0xfbbf24);

  const outRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.74, 0.055, 8, 22),
    new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.5 })
  );
  outRing.position.copy(outPos);
  scene.add(outRing);

  const upVec = new THREE.Vector3(0, 1, 0);
  function makeSynapse(p1, p2) {
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    const mat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
      roughness: 0.35
    });
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, len, 8), mat);
    cyl.position.copy(p1).add(p2).multiplyScalar(0.5);
    cyl.quaternion.setFromUnitVectors(upVec, dir.clone().normalize());
    scene.add(cyl);
    return { mesh: cyl, mat };
  }

  const synInHid = [];
  for (let i = 0; i < 2; i++) {
    for (let h = 0; h < 3; h++) {
      synInHid.push({ i, h, syn: makeSynapse(inPos[i], hidPos[h]) });
    }
  }

  const synHidOut = [];
  for (let h = 0; h < 3; h++) {
    synHidOut.push({ h, syn: makeSynapse(hidPos[h], outPos) });
  }

  // --- Forward Pass State ---
  let x1 = 0.6;
  let x2 = 0.4;
  let w1 = -0.4;
  let w2 = 0.2;
  let w3 = -0.3;
  let missionDone = false;

  function sigmoid(v) {
    return 1 / (1 + Math.exp(-v));
  }

  function forwardPass() {
    const h0 = sigmoid(x1 * 1.4 + x2 * 0.5 - 0.4);
    const h1 = sigmoid(x1 * 0.6 + x2 * 1.3 - 0.4);
    const h2 = sigmoid(x1 * 1.0 + x2 * 1.0 - 0.5);
    const logit = h0 * w1 * 2.2 + h1 * w2 * 2.2 + h2 * w3 * 2.2 - 1.1;
    const conf = sigmoid(logit);
    return { h: [h0, h1, h2], conf };
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="conf" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Confidence: 20%</span>
    <span data-hud="cls" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-skyPop">Class: Uncertain</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-mintPop">Goal: ≥ 85%</span>
  `;
  const hudConf = hudEl.querySelector('[data-hud="conf"]');
  const hudCls = hudEl.querySelector('[data-hud="cls"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-1.5 text-xs">
      <div class="grid grid-cols-2 gap-2.5">
        <label class="space-y-0.5">
          <div class="flex justify-between font-mono text-slate-300"><span>Input x1</span><span data-val="x1" class="text-skyPop font-bold">0.6</span></div>
          <input data-ctrl="x1" type="range" min="0" max="1" step="0.1" value="0.6" class="w-full accent-skyPop" />
        </label>
        <label class="space-y-0.5">
          <div class="flex justify-between font-mono text-slate-300"><span>Input x2</span><span data-val="x2" class="text-skyPop font-bold">0.4</span></div>
          <input data-ctrl="x2" type="range" min="0" max="1" step="0.1" value="0.4" class="w-full accent-skyPop" />
        </label>
      </div>
      <div class="grid grid-cols-3 gap-2">
        <label class="space-y-0.5">
          <div class="flex justify-between font-mono text-slate-300"><span>w1</span><span data-val="w1" class="text-goldStar font-bold">-0.4</span></div>
          <input data-ctrl="w1" type="range" min="-1" max="1.5" step="0.1" value="-0.4" class="w-full accent-goldStar" />
        </label>
        <label class="space-y-0.5">
          <div class="flex justify-between font-mono text-slate-300"><span>w2</span><span data-val="w2" class="text-goldStar font-bold">0.2</span></div>
          <input data-ctrl="w2" type="range" min="-1" max="1.5" step="0.1" value="0.2" class="w-full accent-goldStar" />
        </label>
        <label class="space-y-0.5">
          <div class="flex justify-between font-mono text-slate-300"><span>w3</span><span data-val="w3" class="text-goldStar font-bold">-0.3</span></div>
          <input data-ctrl="w3" type="range" min="-1" max="1.5" step="0.1" value="-0.3" class="w-full accent-goldStar" />
        </label>
      </div>
      <div class="flex items-center justify-between gap-2 pt-0.5">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Tune inputs & hidden weights so Output confidence ≥ 85%</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1 px-2.5 rounded-lg text-[11px] font-display font-bold border border-white/10">Reset</button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const slX1 = controlsEl.querySelector('[data-ctrl="x1"]');
  const slX2 = controlsEl.querySelector('[data-ctrl="x2"]');
  const slW1 = controlsEl.querySelector('[data-ctrl="w1"]');
  const slW2 = controlsEl.querySelector('[data-ctrl="w2"]');
  const slW3 = controlsEl.querySelector('[data-ctrl="w3"]');
  const valX1 = controlsEl.querySelector('[data-val="x1"]');
  const valX2 = controlsEl.querySelector('[data-val="x2"]');
  const valW1 = controlsEl.querySelector('[data-val="w1"]');
  const valW2 = controlsEl.querySelector('[data-val="w2"]');
  const valW3 = controlsEl.querySelector('[data-val="w3"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { conf } = forwardPass();
    onLiveStateChange(
      `CS Level 9 (Neural Network): x1=${x1.toFixed(1)}, x2=${x2.toFixed(1)}, w=[${w1.toFixed(1)},${w2.toFixed(1)},${w3.toFixed(1)}], Confidence=${Math.round(conf * 100)}%.`
    );
  }

  function syncUI() {
    const { conf } = forwardPass();
    const pct = Math.round(conf * 100);
    valX1.textContent = x1.toFixed(1);
    valX2.textContent = x2.toFixed(1);
    valW1.textContent = w1.toFixed(1);
    valW2.textContent = w2.toFixed(1);
    valW3.textContent = w3.toFixed(1);

    hudConf.textContent = `Confidence: ${pct}%`;
    const solved = pct >= 85;
    hudCls.textContent = solved ? 'Class: TARGET ✓' : pct >= 55 ? 'Class: Likely' : 'Class: Uncertain';
    hudGoal.textContent = solved ? 'Classified ≥ 85%!' : 'Goal: ≥ 85%';
    hudConf.className = solved
      ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
      : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';

    if (solved) {
      hintEl.textContent = `Target pattern classified at ${pct}% confidence!`;
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Neural Engineer');
        }
      }
    } else {
      hintEl.textContent = `Output is ${pct}% — strengthen positive weights (w1–w3) & inputs to pass 85%!`;
    }
  }

  function onInput() {
    x1 = Number(slX1.value);
    x2 = Number(slX2.value);
    w1 = Number(slW1.value);
    w2 = Number(slW2.value);
    w3 = Number(slW3.value);
    syncUI();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    x1 = 0.6; x2 = 0.4; w1 = -0.4; w2 = 0.2; w3 = -0.3;
    slX1.value = '0.6'; slX2.value = '0.4';
    slW1.value = '-0.4'; slW2.value = '0.2'; slW3.value = '-0.3';
    syncUI();
    reportLiveState();
  }

  slX1.addEventListener('input', onInput);
  slX2.addEventListener('input', onInput);
  slW1.addEventListener('input', onInput);
  slW2.addEventListener('input', onInput);
  slW3.addEventListener('input', onInput);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  const colCyan = new THREE.Color(0x38bdf8);
  const colCoral = new THREE.Color(0xfb7185);
  const colMint = new THREE.Color(0x34d399);
  const colGold = new THREE.Color(0xfbbf24);

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-10 * dt);
    const { h, conf } = forwardPass();
    const weights = [w1, w2, w3];

    inNodes[0].mesh.scale.setScalar(0.85 + x1 * 0.35);
    inNodes[1].mesh.scale.setScalar(0.85 + x2 * 0.35);

    for (let i = 0; i < 3; i++) {
      hidNodes[i].mesh.scale.setScalar(0.8 + h[i] * 0.4);
      hidNodes[i].mat.emissiveIntensity = 0.2 + h[i] * 0.6;
    }

    for (let i = 0; i < synHidOut.length; i++) {
      const w = weights[i];
      const syn = synHidOut[i].syn;
      syn.mat.color.lerp(w >= 0 ? colCyan : colCoral, smooth);
      const thick = 0.55 + Math.abs(w) * 1.1;
      syn.mesh.scale.x += (thick - syn.mesh.scale.x) * smooth;
      syn.mesh.scale.z = syn.mesh.scale.x;
    }

    const solved = conf >= 0.85;
    outNode.mat.color.lerp(solved ? colMint : colGold, smooth);
    outNode.mesh.scale.setScalar(solved ? 1.12 + Math.sin(elapsed * 5) * 0.06 : 0.9 + conf * 0.2);
    outRing.rotation.y = elapsed * (solved ? 2.5 : 0.9);
    outRing.rotation.x = Math.sin(elapsed * 0.8) * 0.4;
  });

  function dispose() {
    slX1.removeEventListener('input', onInput);
    slX2.removeEventListener('input', onInput);
    slW1.removeEventListener('input', onInput);
    slW2.removeEventListener('input', onInput);
    slW3.removeEventListener('input', onInput);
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
