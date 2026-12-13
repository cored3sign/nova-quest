import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.8,
    theta: 0.24,
    phi: 1.2,
    target: new THREE.Vector3(0.5, 0.8, 0),
    minRadius: 7,
    maxRadius: 24
  });

  // 3D Coordinate Grid (x in [-4..5], y in [-3..5])
  const gridPts = [];
  for (let x = -4; x <= 5; x++) {
    gridPts.push(x, -3, -0.08, x, 5, -0.08);
  }
  for (let y = -3; y <= 5; y++) {
    gridPts.push(-4, y, -0.08, 5, y, -0.08);
  }
  const gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPts, 3));
  scene.add(
    new THREE.LineSegments(
      gridGeo,
      new THREE.LineBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.65 })
    )
  );

  // Axes
  const xAxis = new THREE.Mesh(
    new THREE.BoxGeometry(9.4, 0.07, 0.07),
    new THREE.MeshStandardMaterial({ color: 0x64748b, emissive: 0x334155, emissiveIntensity: 0.35 })
  );
  xAxis.position.set(0.5, 0, -0.02);
  scene.add(xAxis);

  const yAxis = new THREE.Mesh(
    new THREE.BoxGeometry(0.07, 8.4, 0.07),
    new THREE.MeshStandardMaterial({ color: 0x64748b, emissive: 0x334155, emissiveIntensity: 0.35 })
  );
  yAxis.position.set(0, 1, -0.02);
  scene.add(yAxis);

  // --- Target Hologram: g(x) = 1.5 * |x - 2| - 1 ---
  const TARGET_A = 1.5;
  const TARGET_H = 2.0;
  const TARGET_K = -1.0;

  const SAMPLE_N = 37;
  const holoArr = new Float32Array(SAMPLE_N * 3);
  for (let i = 0; i < SAMPLE_N; i++) {
    const mx = -3.5 + (i / (SAMPLE_N - 1)) * 8.5;
    const my = Math.max(-3, Math.min(5, TARGET_A * Math.abs(mx - TARGET_H) + TARGET_K));
    holoArr[i * 3] = mx;
    holoArr[i * 3 + 1] = my;
    holoArr[i * 3 + 2] = -0.02;
  }
  const holoGeo = new THREE.BufferGeometry();
  holoGeo.setAttribute('position', new THREE.BufferAttribute(holoArr, 3));
  const holoLine = new THREE.Line(
    holoGeo,
    new THREE.LineBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.85 })
  );
  scene.add(holoLine);

  // Target Hologram Vertex Halo at (2, -1)
  const holoVertexRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.38, 0.045, 8, 20),
    new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.85 })
  );
  holoVertexRing.position.set(TARGET_H, TARGET_K, 0.02);
  scene.add(holoVertexRing);

  // --- Live Morphing 3D Curve: g(x) = a * |x - h| + k ---
  const liveArr = new Float32Array(SAMPLE_N * 3);
  const liveGeo = new THREE.BufferGeometry();
  liveGeo.setAttribute('position', new THREE.BufferAttribute(liveArr, 3));
  const liveLineMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
  const liveLine = new THREE.Line(liveGeo, liveLineMat);
  scene.add(liveLine);

  const nodeMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.55,
    roughness: 0.25
  });
  const liveNodes = [];
  const NODE_COUNT = 13;
  for (let i = 0; i < NODE_COUNT; i++) {
    const nd = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), nodeMat);
    scene.add(nd);
    liveNodes.push(nd);
  }

  const liveVertexPrism = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24, 0),
    new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x059669,
      emissiveIntensity: 0.65,
      roughness: 0.2
    })
  );
  scene.add(liveVertexPrism);

  // --- State ---
  let paramA = 1.0;
  let paramH = 0.0;
  let paramK = 1.0;
  let missionDone = false;

  function evalLive(x) {
    return paramA * Math.abs(x - paramH) + paramK;
  }

  function formatEq() {
    const aStr = paramA.toFixed(1).replace(/\.0$/, '');
    const hAbs = Math.abs(paramH).toFixed(1).replace(/\.0$/, '');
    const hPart = paramH === 0 ? '|x|' : paramH > 0 ? `|x − ${hAbs}|` : `|x + ${hAbs}|`;
    const kAbs = Math.abs(paramK).toFixed(1).replace(/\.0$/, '');
    const kPart = paramK === 0 ? '' : paramK > 0 ? ` + ${kAbs}` : ` − ${kAbs}`;
    return `g(x) = ${aStr}${hPart}${kPart}`;
  }

  function computeMatchPct() {
    const err = Math.abs(paramA - TARGET_A) * 0.45 + Math.abs(paramH - TARGET_H) * 0.25 + Math.abs(paramK - TARGET_K) * 0.25;
    return Math.max(0, Math.min(100, Math.round((1 - err / 2.2) * 100)));
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="eq" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">g(x) = 1|x| + 1</span>
    <span data-hud="match" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Match: 45%</span>
  `;
  const hudEq = hudEl.querySelector('[data-hud="eq"]');
  const hudMatch = hudEl.querySelector('[data-hud="match"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2">
      <div>
        <div class="flex justify-between text-xs mb-0.5">
          <span class="text-skyPop font-semibold">Vertical Stretch / Flip (a)</span>
          <span data-ctrl="aVal" class="font-mono tabular-nums font-bold text-skyPop">1.0</span>
        </div>
        <input data-ctrl="aRng" type="range" min="-2" max="2" step="0.5" value="1" aria-label="Stretch a" />
      </div>
      <div class="grid grid-cols-2 gap-2.5">
        <div>
          <div class="flex justify-between text-xs mb-0.5">
            <span class="text-goldStar font-semibold">Horizontal Shift (h)</span>
            <span data-ctrl="hVal" class="font-mono tabular-nums font-bold text-goldStar">0.0</span>
          </div>
          <input data-ctrl="hRng" type="range" min="-3" max="3" step="0.5" value="0" aria-label="Horizontal Shift h" />
        </div>
        <div>
          <div class="flex justify-between text-xs mb-0.5">
            <span class="text-mintPop font-semibold">Vertical Shift (k)</span>
            <span data-ctrl="kVal" class="font-mono tabular-nums font-bold text-mintPop">1.0</span>
          </div>
          <input data-ctrl="kRng" type="range" min="-3" max="3" step="0.5" value="1" aria-label="Vertical Shift k" />
        </div>
      </div>
      <div class="flex items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-slate-400">Align your blue curve onto the golden target hologram</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const aRng = controlsEl.querySelector('[data-ctrl="aRng"]');
  const hRng = controlsEl.querySelector('[data-ctrl="hRng"]');
  const kRng = controlsEl.querySelector('[data-ctrl="kRng"]');
  const aVal = controlsEl.querySelector('[data-ctrl="aVal"]');
  const hVal = controlsEl.querySelector('[data-ctrl="hVal"]');
  const kVal = controlsEl.querySelector('[data-ctrl="kVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Algebra Level 10 (Function Transformations Studio): ${formatEq()}, a=${paramA.toFixed(1)}, h=${paramH.toFixed(1)}, k=${paramK.toFixed(1)}, Hologram Match=${computeMatchPct()}%.`
    );
  }

  function onA(e) { paramA = parseFloat(e.target.value); aVal.textContent = paramA.toFixed(1); SFX.tick(); reportLiveState(); }
  function onH(e) { paramH = parseFloat(e.target.value); hVal.textContent = paramH.toFixed(1); SFX.tick(); reportLiveState(); }
  function onK(e) { paramK = parseFloat(e.target.value); kVal.textContent = paramK.toFixed(1); SFX.tick(); reportLiveState(); }

  function onReset() {
    SFX.tap();
    paramA = 1.0; paramH = 0.0; paramK = 1.0;
    aRng.value = '1'; hRng.value = '0'; kRng.value = '1';
    aVal.textContent = '1.0'; hVal.textContent = '0.0'; kVal.textContent = '1.0';
    reportLiveState();
  }

  aRng.addEventListener('input', onA);
  hRng.addEventListener('input', onH);
  kRng.addEventListener('input', onK);
  rstBtn.addEventListener('click', onReset);
  reportLiveState();

  const colCyan = new THREE.Color(0x38bdf8);
  const colMint = new THREE.Color(0x34d399);

  let lastEqStr = '';
  let lastMatchStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);

    const posAttr = liveGeo.attributes.position;
    for (let i = 0; i < SAMPLE_N; i++) {
      const mx = -3.5 + (i / (SAMPLE_N - 1)) * 8.5;
      const my = Math.max(-3, Math.min(5, evalLive(mx)));
      posAttr.setXYZ(i, mx, my, 0.06);
    }
    posAttr.needsUpdate = true;

    for (let i = 0; i < NODE_COUNT; i++) {
      const mx = -2.5 + (i / (NODE_COUNT - 1)) * 7.0;
      const my = Math.max(-3, Math.min(5, evalLive(mx)));
      liveNodes[i].position.set(mx, my, 0.06);
    }

    liveVertexPrism.position.set(paramH, paramK, 0.14);
    liveVertexPrism.rotation.y = elapsed * 1.6;
    holoVertexRing.rotation.z = -elapsed * 1.2;

    const solved =
      Math.abs(paramA - TARGET_A) < 0.05 &&
      Math.abs(paramH - TARGET_H) < 0.05 &&
      Math.abs(paramK - TARGET_K) < 0.05;

    nodeMat.color.lerp(solved ? colMint : colCyan, smooth);
    liveLineMat.color.lerp(solved ? colMint : colCyan, smooth);

    if (!missionDone && solved) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Transformation Virtuoso');
      }
      reportLiveState();
    }

    const eqStr = formatEq();
    if (eqStr !== lastEqStr) { lastEqStr = eqStr; hudEq.textContent = eqStr; }

    const pct = solved ? 100 : computeMatchPct();
    const mStr = solved ? 'Hologram Locked: 100%' : `Match: ${pct}%`;
    if (mStr !== lastMatchStr) {
      lastMatchStr = mStr;
      hudMatch.textContent = mStr;
      hudMatch.className = solved
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
    }
  });

  function dispose() {
    aRng.removeEventListener('input', onA);
    hRng.removeEventListener('input', onH);
    kRng.removeEventListener('input', onK);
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
