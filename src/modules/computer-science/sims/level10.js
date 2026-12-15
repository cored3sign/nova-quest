import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.4,
    theta: 0.18,
    phi: 1.08,
    target: new THREE.Vector3(0, 1.35, 0),
    minRadius: 6.5,
    maxRadius: 21
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- 3D Token Constellation: "The" "rocket" "flew" "past" "the" "red" -> [NEXT] ---
  const TOKENS = [
    { word: 'The', key: false },
    { word: 'rocket', key: true },
    { word: 'flew', key: true },
    { word: 'past', key: false },
    { word: 'the', key: false },
    { word: 'red', key: true }
  ];

  const tokenMeshes = [];
  const tokenMats = [];
  const tokenPositions = [];

  for (let i = 0; i < TOKENS.length; i++) {
    const angle = -1.15 + (i / (TOKENS.length - 1)) * 2.3;
    const x = Math.sin(angle) * 3.5;
    const z = -Math.cos(angle) * 2.2 + 0.5;
    const y = 1.2 + (TOKENS[i].key ? 0.45 : 0.0);
    const pos = new THREE.Vector3(x, y, z);
    tokenPositions.push(pos);

    const mat = new THREE.MeshStandardMaterial({
      color: TOKENS[i].key ? 0x38bdf8 : 0x475569,
      emissive: 0x0f172a,
      emissiveIntensity: 0.4,
      roughness: 0.28,
      metalness: 0.4
    });
    const orb = new THREE.Mesh(new THREE.SphereGeometry(TOKENS[i].key ? 0.36 : 0.28, 14, 10), mat);
    orb.position.copy(pos);
    scene.add(orb);
    tokenMeshes.push(orb);
    tokenMats.push(mat);
  }

  // Prediction Slot Orb in foreground
  const predPos = new THREE.Vector3(0, 1.5, 2.35);
  const predMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xb45309,
    emissiveIntensity: 0.55,
    roughness: 0.2,
    metalness: 0.35
  });
  const predOrb = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), predMat);
  predOrb.position.copy(predPos);
  scene.add(predOrb);

  const predRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.74, 0.055, 8, 22),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.55 })
  );
  predRing.position.copy(predPos);
  scene.add(predRing);

  // Self-Attention Beams from each token to the Prediction Orb
  const upVec = new THREE.Vector3(0, 1, 0);
  const beamViews = [];
  for (let i = 0; i < TOKENS.length; i++) {
    const p1 = tokenPositions[i];
    const dir = new THREE.Vector3().subVectors(predPos, p1);
    const len = dir.length();
    const mat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.7
    });
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, len, 8), mat);
    cyl.position.copy(p1).add(predPos).multiplyScalar(0.5);
    cyl.quaternion.setFromUnitVectors(upVec, dir.clone().normalize());
    scene.add(cyl);
    beamViews.push({ mesh: cyl, mat, isKey: TOKENS[i].key });
  }

  // --- LLM Decoding State ---
  let focus = 30; // 0..100
  let temp = 1.3; // 0.1..1.8
  let generatedWord = '___';
  let hallucinated = false;
  let missionDone = false;

  function computePrediction() {
    // High focus spotlights "rocket" + "flew" + "red" -> boosts "planet"
    // High temperature flattens distribution -> risks hallucinating "banana"
    const focusNorm = focus / 100;
    const basePlanet = 0.25 + focusNorm * 0.7;
    const sharpness = Math.max(0.25, 1.35 - temp * 0.65);
    const probPlanet = Math.max(0.12, Math.min(0.96, basePlanet * sharpness));
    const isWild = temp > 1.05 || focus < 55;
    const topWord = isWild
      ? (temp > 1.25 ? 'banana' : 'apple')
      : 'planet';
    return {
      topWord,
      probPct: Math.round(probPlanet * 100),
      clean: focus >= 70 && temp >= 0.1 && temp <= 0.75
    };
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="prompt" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">"The rocket flew past the red ___"</span>
    <span data-hud="prob" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar">P(planet): 24%</span>
    <span data-hud="out" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-mintPop">Next: ___</span>
  `;
  const hudPrompt = hudEl.querySelector('[data-hud="prompt"]');
  const hudProb = hudEl.querySelector('[data-hud="prob"]');
  const hudOut = hudEl.querySelector('[data-hud="out"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2 text-xs">
      <div class="grid grid-cols-2 gap-3">
        <label class="space-y-0.5">
          <div class="flex justify-between font-mono text-slate-300"><span>Attention Focus</span><span data-val="foc" class="text-skyPop font-bold">30%</span></div>
          <input data-ctrl="slFoc" type="range" min="0" max="100" step="5" value="30" class="w-full accent-skyPop" />
        </label>
        <label class="space-y-0.5">
          <div class="flex justify-between font-mono text-slate-300"><span>Temperature</span><span data-val="tmp" class="text-goldStar font-bold">1.3</span></div>
          <input data-ctrl="slTmp" type="range" min="0.1" max="1.8" step="0.1" value="1.3" class="w-full accent-goldStar" />
        </label>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" data-ctrl="genBtn" class="btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
          <span>Predict Next Token</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold border border-white/10">Reset</button>
      </div>
      <div class="text-[11px] text-slate-400" data-ctrl="hint">Raise Attention Focus (≥70%) & lower Temperature (≤0.7) to predict "planet" cleanly!</div>
    </div>
  `;
  refreshIcons(controlsEl);

  const slFoc = controlsEl.querySelector('[data-ctrl="slFoc"]');
  const slTmp = controlsEl.querySelector('[data-ctrl="slTmp"]');
  const valFoc = controlsEl.querySelector('[data-val="foc"]');
  const valTmp = controlsEl.querySelector('[data-val="tmp"]');
  const genBtn = controlsEl.querySelector('[data-ctrl="genBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const p = computePrediction();
    onLiveStateChange(
      `CS Level 10 (Modern AI & LLMs): Focus=${focus}%, Temp=${temp.toFixed(1)}, P(planet)=${p.probPct}%, Predicted="${generatedWord}", Hallucinated=${hallucinated}.`
    );
  }

  function syncUI() {
    const p = computePrediction();
    valFoc.textContent = `${focus}%`;
    valTmp.textContent = temp.toFixed(1);
    hudProb.textContent = `P(planet): ${p.probPct}%`;
    hudPrompt.textContent = `"The rocket flew past the red ${generatedWord}"`;
    hudOut.textContent = generatedWord === '___' ? 'Next: ___' : hallucinated ? `Hallucination: ${generatedWord}` : `Predicted: ${generatedWord}`;
    hudOut.className = hallucinated
      ? 'px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono font-bold text-coralPop'
      : generatedWord === 'planet'
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-mintPop';
  }

  function onSliders() {
    focus = Number(slFoc.value);
    temp = Number(slTmp.value);
    generatedWord = '___';
    hallucinated = false;
    syncUI();
    reportLiveState();
  }

  function onGenerate() {
    const p = computePrediction();
    generatedWord = p.topWord;
    if (p.clean && p.topWord === 'planet') {
      hallucinated = false;
      hintEl.textContent = `Self-Attention locked onto "rocket", "flew", "red" → predicted "planet" (${p.probPct}%)!`;
      syncUI();
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('AI Pathfinder');
        }
      } else {
        SFX.tap();
      }
    } else {
      hallucinated = true;
      SFX.locked();
      hintEl.textContent = `Predicted "${p.topWord}"! Raise Attention Focus ≥70% and lower Temperature ≤0.7.`;
      syncUI();
    }
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    focus = 30;
    temp = 1.3;
    generatedWord = '___';
    hallucinated = false;
    slFoc.value = '30';
    slTmp.value = '1.3';
    hintEl.textContent = 'Raise Attention Focus (≥70%) & lower Temperature (≤0.7) to predict "planet" cleanly!';
    syncUI();
    reportLiveState();
  }

  slFoc.addEventListener('input', onSliders);
  slTmp.addEventListener('input', onSliders);
  genBtn.addEventListener('click', onGenerate);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  const colDim = new THREE.Color(0x475569);
  const colCyan = new THREE.Color(0x38bdf8);
  const colGold = new THREE.Color(0xfbbf24);
  const colMint = new THREE.Color(0x34d399);
  const colCoral = new THREE.Color(0xfb7185);

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-9 * dt);
    const focusNorm = focus / 100;
    const solved = generatedWord === 'planet' && !hallucinated;

    for (let i = 0; i < TOKENS.length; i++) {
      const isKey = TOKENS[i].key;
      const orb = tokenMeshes[i];
      orb.position.y = tokenPositions[i].y + Math.sin(elapsed * 2.2 + i) * 0.08;
      const weight = isKey ? 0.3 + focusNorm * 0.9 : 0.7 - focusNorm * 0.55;
      tokenMats[i].color.lerp(isKey ? (solved ? colMint : colCyan) : colDim, smooth);
      tokenMats[i].emissiveIntensity = 0.2 + weight * 0.55;

      const bv = beamViews[i];
      const beamScale = 0.4 + weight * 1.4;
      bv.mesh.scale.x += (beamScale - bv.mesh.scale.x) * smooth;
      bv.mesh.scale.z = bv.mesh.scale.x;
      bv.mat.color.lerp(isKey ? (solved ? colMint : colCyan) : colDim, smooth);
      bv.mat.opacity = 0.2 + weight * 0.65;
    }

    predMat.color.lerp(hallucinated ? colCoral : solved ? colMint : colGold, smooth);
    predOrb.scale.setScalar(solved ? 1.12 + Math.sin(elapsed * 5) * 0.07 : 1.0);
    predRing.rotation.y = elapsed * (1.2 + temp * 1.1);
    predRing.rotation.x = Math.sin(elapsed * 1.1) * 0.5;
  });

  function dispose() {
    slFoc.removeEventListener('input', onSliders);
    slTmp.removeEventListener('input', onSliders);
    genBtn.removeEventListener('click', onGenerate);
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
