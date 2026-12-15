import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.2,
    theta: 0.22,
    phi: 1.15,
    target: new THREE.Vector3(0, 1.6, 0),
    minRadius: 6.5,
    maxRadius: 22
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  const stage = new THREE.Mesh(
    new THREE.BoxGeometry(8.4, 0.26, 2.6),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 })
  );
  stage.position.y = 0.13;
  scene.add(stage);

  // --- 8 Glowing Sorting Bars ---
  const INITIAL_ARR = [7, 2, 8, 4, 1, 6, 3, 5];
  const barMeshes = [];
  const barMats = [];

  for (let i = 0; i < 8; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.28,
      metalness: 0.35
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.0, 0.68), mat);
    mesh.position.set(-3.15 + i * 0.9, 0.76, 0);
    scene.add(mesh);
    barMeshes.push(mesh);
    barMats.push(mat);
  }

  // Precompute step traces for Bubble Sort O(n^2) vs Fast Quick/Merge Sort O(n log n)
  function buildBubbleTrace(input) {
    const a = input.slice();
    const trace = [];
    for (let i = 0; i < a.length; i++) {
      for (let j = 0; j < a.length - 1 - i; j++) {
        const swapped = a[j] > a[j + 1];
        if (swapped) {
          const tmp = a[j];
          a[j] = a[j + 1];
          a[j + 1] = tmp;
        }
        trace.push({ arr: a.slice(), hiA: j, hiB: j + 1, swapped });
      }
    }
    return trace;
  }

  function buildFastTrace(input) {
    const a = input.slice();
    const trace = [];
    function quick(lo, hi) {
      if (lo >= hi) return;
      const pivot = a[hi];
      let i = lo;
      for (let j = lo; j < hi; j++) {
        const swapped = a[j] < pivot;
        if (swapped) {
          const tmp = a[i];
          a[i] = a[j];
          a[j] = tmp;
          i++;
        }
        trace.push({ arr: a.slice(), hiA: j, hiB: hi, swapped });
      }
      const tmp = a[i];
      a[i] = a[hi];
      a[hi] = tmp;
      trace.push({ arr: a.slice(), hiA: i, hiB: hi, swapped: true });
      quick(lo, i - 1);
      quick(i + 1, hi);
    }
    quick(0, a.length - 1);
    return trace;
  }

  const bubbleTrace = buildBubbleTrace(INITIAL_ARR);
  const fastTrace = buildFastTrace(INITIAL_ARR);

  // --- State ---
  let mode = 'bubble'; // 'bubble' | 'fast'
  let currentArr = INITIAL_ARR.slice();
  let stepIdx = 0;
  let hiA = -1;
  let hiB = -1;
  let autoRun = false;
  let autoTimer = 0;
  let bubbleStepsDone = 0;
  let fastStepsDone = 0;
  let missionDone = false;

  function activeTrace() {
    return mode === 'bubble' ? bubbleTrace : fastTrace;
  }

  function isSorted() {
    return stepIdx >= activeTrace().length;
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="algo" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-coralPop">Bubble Sort O(n²)</span>
    <span data-hud="steps" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar">Steps: 0/${bubbleTrace.length}</span>
    <span data-hud="cmp" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-mintPop">Compare Both</span>
  `;
  const hudAlgo = hudEl.querySelector('[data-hud="algo"]');
  const hudSteps = hudEl.querySelector('[data-hud="steps"]');
  const hudCmp = hudEl.querySelector('[data-hud="cmp"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-2">
        <button type="button" data-algo="bubble" class="btn-game btn-gold py-1.5 px-2 rounded-xl text-xs font-display font-bold">Bubble O(n²)</button>
        <button type="button" data-algo="fast" class="btn-game btn-slate py-1.5 px-2 rounded-xl text-xs font-display font-bold border border-white/10">Fast O(n log n)</button>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" data-ctrl="runBtn" class="btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="play" class="w-3.5 h-3.5"></i>
          <span data-ctrl="runLabel">Auto Sort</span>
        </button>
        <button type="button" data-ctrl="stepBtn" class="btn-game btn-slate py-2 px-3 rounded-xl text-xs font-display font-bold border border-white/10">Step</button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-2.5 rounded-xl text-xs font-display font-bold border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
        </button>
      </div>
      <div class="text-[11px] text-slate-400" data-ctrl="hint">Sort with Bubble O(n²) and Fast O(n log n) to compare step counts!</div>
    </div>
  `;
  refreshIcons(controlsEl);

  const bubbleBtn = controlsEl.querySelector('[data-algo="bubble"]');
  const fastBtn = controlsEl.querySelector('[data-algo="fast"]');
  const runBtn = controlsEl.querySelector('[data-ctrl="runBtn"]');
  const runLabel = controlsEl.querySelector('[data-ctrl="runLabel"]');
  const stepBtn = controlsEl.querySelector('[data-ctrl="stepBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `CS Level 4 (Sorting Showdown): Algo=${mode === 'bubble' ? 'Bubble O(n^2)' : 'Fast O(n log n)'}, Step=${stepIdx}/${activeTrace().length}, Sorted=${isSorted() ? 'YES' : 'NO'}, BubbleMax=${bubbleStepsDone}, FastMax=${fastStepsDone}.`
    );
  }

  function syncUI() {
    const tr = activeTrace();
    hudAlgo.textContent = mode === 'bubble' ? 'Bubble Sort O(n²)' : 'Fast Sort O(n log n)';
    hudAlgo.className = mode === 'bubble'
      ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-coralPop'
      : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop';
    hudSteps.textContent = `Steps: ${stepIdx}/${tr.length}`;
    bubbleBtn.className = mode === 'bubble'
      ? 'btn-game btn-gold py-1.5 px-2 rounded-xl text-xs font-display font-bold'
      : 'btn-game btn-slate py-1.5 px-2 rounded-xl text-xs font-display font-bold border border-white/10';
    fastBtn.className = mode === 'fast'
      ? 'btn-game btn-cyan py-1.5 px-2 rounded-xl text-xs font-display font-bold'
      : 'btn-game btn-slate py-1.5 px-2 rounded-xl text-xs font-display font-bold border border-white/10';
    runLabel.textContent = autoRun ? 'Pause' : isSorted() ? 'Sorted!' : 'Auto Sort';
    if (missionDone) {
      hudCmp.textContent = `Fast ${fastTrace.length} vs Bubble ${bubbleTrace.length}`;
      hudCmp.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
    }
  }

  function advanceStep() {
    const tr = activeTrace();
    if (stepIdx >= tr.length) {
      autoRun = false;
      syncUI();
      return;
    }
    const frame = tr[stepIdx];
    currentArr = frame.arr.slice();
    hiA = frame.hiA;
    hiB = frame.hiB;
    stepIdx += 1;
    if (mode === 'bubble') bubbleStepsDone = Math.max(bubbleStepsDone, stepIdx);
    else fastStepsDone = Math.max(fastStepsDone, stepIdx);

    if (stepIdx >= tr.length) {
      autoRun = false;
      hiA = -1;
      hiB = -1;
      if (mode === 'bubble') {
        hintEl.textContent = `Bubble Sort took ${bubbleTrace.length} steps! Now switch to Fast O(n log n) & sort.`;
      } else {
        hintEl.textContent = `Fast Sort finished in only ${fastTrace.length} steps (vs ${bubbleTrace.length} for Bubble)!`;
      }
      if ((fastStepsDone >= fastTrace.length && bubbleStepsDone > 0) || (bubbleStepsDone >= bubbleTrace.length && fastStepsDone >= fastTrace.length)) {
        if (!missionDone) {
          missionDone = true;
          SFX.correct();
          if (typeof onMissionComplete === 'function') {
            onMissionComplete('Algorithm Ace');
          }
        }
      } else if (mode === 'fast' && bubbleStepsDone === 0) {
        hintEl.textContent = `Fast Sort finished in ${fastTrace.length} steps! Try Bubble O(n²) to see how slow it is.`;
      }
      reportLiveState();
    }
    syncUI();
  }

  function selectMode(nextMode) {
    if (mode === nextMode) return;
    mode = nextMode;
    autoRun = false;
    stepIdx = 0;
    hiA = -1;
    hiB = -1;
    currentArr = INITIAL_ARR.slice();
    SFX.tap();
    hintEl.textContent = mode === 'fast'
      ? 'Fast O(n log n) partitions the array — press Auto Sort to watch it fly!'
      : 'Bubble Sort O(n²) compares neighbors one by one — press Auto Sort or Step!';
    syncUI();
    reportLiveState();
  }

  const onBubble = () => selectMode('bubble');
  const onFast = () => selectMode('fast');
  const onToggleRun = () => {
    if (isSorted()) {
      stepIdx = 0;
      currentArr = INITIAL_ARR.slice();
    }
    autoRun = !autoRun;
    autoTimer = 0;
    SFX.tap();
    syncUI();
  };
  const onStepClick = () => {
    autoRun = false;
    SFX.tap();
    advanceStep();
  };
  const onReset = () => {
    SFX.tap();
    autoRun = false;
    stepIdx = 0;
    hiA = -1;
    hiB = -1;
    currentArr = INITIAL_ARR.slice();
    syncUI();
    reportLiveState();
  };

  bubbleBtn.addEventListener('click', onBubble);
  fastBtn.addEventListener('click', onFast);
  runBtn.addEventListener('click', onToggleRun);
  stepBtn.addEventListener('click', onStepClick);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  const colCyan = new THREE.Color(0x38bdf8);
  const colGold = new THREE.Color(0xfbbf24);
  const colCoral = new THREE.Color(0xfb7185);
  const colMint = new THREE.Color(0x34d399);

  lab.startLoop((dt) => {
    const smooth = 1 - Math.exp(-12 * dt);

    if (autoRun) {
      autoTimer += dt;
      const interval = mode === 'fast' ? 0.14 : 0.12;
      if (autoTimer >= interval) {
        autoTimer = 0;
        advanceStep();
      }
    }

    const done = isSorted();
    for (let i = 0; i < 8; i++) {
      const targetH = currentArr[i] * 0.44;
      const m = barMeshes[i];
      m.scale.y += (targetH - m.scale.y) * smooth;
      m.position.y = 0.26 + m.scale.y * 0.5;

      const targetCol = done
        ? colMint
        : i === hiA
          ? colGold
          : i === hiB
            ? colCoral
            : colCyan;
      barMats[i].color.lerp(targetCol, smooth);
    }
  });

  function dispose() {
    bubbleBtn.removeEventListener('click', onBubble);
    fastBtn.removeEventListener('click', onFast);
    runBtn.removeEventListener('click', onToggleRun);
    stepBtn.removeEventListener('click', onStepClick);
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
