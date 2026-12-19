import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.6,
    theta: 0.24,
    phi: 1.08,
    target: new THREE.Vector3(0, 1.35, 0),
    minRadius: 7.0,
    maxRadius: 22
  });

  const floorGrid = new THREE.GridHelper(14, 14, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- Materials ---
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6, metalness: 0.45 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.75 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.12,
    metalness: 0.2,
    transparent: true,
    opacity: 0.28
  });
  const fluidMat = new THREE.MeshStandardMaterial({
    color: 0x06b6d4,
    emissive: 0x0891b2,
    emissiveIntensity: 0.65,
    roughness: 0.15,
    metalness: 0.3,
    transparent: true,
    opacity: 0.85
  });
  const roverMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.45 });

  // Lab Base
  const base = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.3, 4.0), baseMat);
  base.position.set(0, 0.15, 0);
  scene.add(base);

  // Connecting Fluid Pipe
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 4.4, 12), fluidMat);
  pipe.rotation.z = Math.PI * 0.5;
  pipe.position.set(0, 0.46, 0);
  scene.add(pipe);

  // --- Left Input Cylinder (Small) ---
  const inX = -2.2;
  const inGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 2.2, 16), glassMat);
  inGlass.position.set(inX, 1.4, 0);
  scene.add(inGlass);

  const inFluid = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.4, 14), fluidMat);
  inFluid.position.set(inX, 1.0, 0);
  scene.add(inFluid);

  const inPiston = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.22, 16), steelMat);
  inPiston.position.set(inX, 1.75, 0);
  scene.add(inPiston);

  const inRod = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.1, 10), steelMat);
  inRod.position.set(inX, 2.4, 0);
  scene.add(inRod);

  const inCap = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.16, 12), new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45
  }));
  inCap.position.set(inX, 3.0, 0);
  scene.add(inCap);

  // --- Right Output Cylinder (Variable Area) ---
  const outX = 2.0;
  const outGroup = new THREE.Group();
  outGroup.position.set(outX, 0, 0);
  scene.add(outGroup);

  const outGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 2.2, 18), glassMat);
  outGlass.position.y = 1.4;
  outGroup.add(outGlass);

  const outFluid = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.9, 16), fluidMat);
  outFluid.position.y = 0.75;
  outGroup.add(outFluid);

  const outPiston = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.22, 18), steelMat);
  outPiston.position.y = 1.25;
  outGroup.add(outPiston);

  // Platform & Heavy Rover sitting on Output Piston
  const roverGroup = new THREE.Group();
  roverGroup.position.set(outX, 1.38, 0);
  scene.add(roverGroup);

  const plat = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.16, 2.1), steelMat);
  roverGroup.add(plat);

  const roverBody = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.56, 1.05), roverMat);
  roverBody.position.set(0, 0.56, 0);
  roverGroup.add(roverBody);

  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.55, 8), steelMat);
  mast.position.set(0.45, 1.02, 0);
  roverGroup.add(mast);

  const camHead = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.3), new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.7
  }));
  camHead.position.set(0.48, 1.3, 0);
  roverGroup.add(camHead);

  const wPositions = [[-0.55, 0.24, 0.62], [0.55, 0.24, 0.62], [-0.55, 0.24, -0.62], [0.55, 0.24, -0.62]];
  for (let i = 0; i < wPositions.length; i++) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.16, 12), baseMat);
    wheel.rotation.x = Math.PI * 0.5;
    wheel.position.set(wPositions[i][0], wPositions[i][1], wPositions[i][2]);
    roverGroup.add(wheel);
  }

  // --- State ---
  let areaRatio = 2.0; // Output area multiplier (1..6x)
  let inputForce = 40; // N (10..100)
  const targetForce = 240; // Rover weight N
  let missionDone = false;

  const colMint = new THREE.Color(0x34d399);
  const colMintEm = new THREE.Color(0x059669);
  const colAqua = new THREE.Color(0x06b6d4);
  const colAquaEm = new THREE.Color(0x0891b2);

  function getOutputForce() {
    return Math.round(inputForce * areaRatio);
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="fout" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">Output: 80 N</span>
    <span data-hud="press" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-slate-300">P = 40 Pa</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-goldStar">Rover: 240 N</span>
  `;
  const hudFout = hudEl.querySelector('[data-hud="fout"]');
  const hudPress = hudEl.querySelector('[data-hud="press"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-3">
        <label class="block space-y-1">
          <div class="flex justify-between text-[11px] font-mono">
            <span class="text-slate-300">Output Piston Area</span>
            <span data-ctrl="areaVal" class="text-skyPop font-bold">2.0×</span>
          </div>
          <input data-ctrl="areaSlider" type="range" min="1" max="6" step="0.5" value="2" class="w-full accent-skyPop" />
        </label>
        <label class="block space-y-1">
          <div class="flex justify-between text-[11px] font-mono">
            <span class="text-slate-300">Input Force</span>
            <span data-ctrl="fVal" class="text-goldStar font-bold">40 N</span>
          </div>
          <input data-ctrl="fSlider" type="range" min="10" max="100" step="5" value="40" class="w-full accent-goldStar" />
        </label>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Pascal's Law: F_out = F_in × (A_out / A_in). Reach ≥240 N!</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const areaSlider = controlsEl.querySelector('[data-ctrl="areaSlider"]');
  const fSlider = controlsEl.querySelector('[data-ctrl="fSlider"]');
  const areaVal = controlsEl.querySelector('[data-ctrl="areaVal"]');
  const fVal = controlsEl.querySelector('[data-ctrl="fVal"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Engineering Level 6 (Hydraulics): OutputArea=${areaRatio.toFixed(1)}x, InputForce=${inputForce}N, OutputForce=${getOutputForce()}N.`
    );
  }

  function syncUI() {
    areaVal.textContent = `${areaRatio.toFixed(1)}×`;
    fVal.textContent = `${inputForce} N`;
    const fOut = getOutputForce();
    hudFout.textContent = `Output: ${fOut} N`;
    hudPress.textContent = `P = ${inputForce} Pa`;

    if (fOut >= targetForce) {
      hudFout.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop';
      hudGoal.textContent = 'ROVER LIFTED!';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = `Pascal multiplication generated ${fOut} N — rover lifted cleanly!`;
      if (!missionDone) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Hydraulics Ace');
        }
      }
    } else {
      hudFout.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop';
      hudGoal.textContent = 'Rover: 240 N';
      hudGoal.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-goldStar';
      hintEl.textContent = `Need ${targetForce - fOut} N more output force to lift the heavy rover.`;
    }
  }

  function onInput() {
    areaRatio = Number(areaSlider.value);
    inputForce = Number(fSlider.value);
    SFX.tap();
    syncUI();
    reportLiveState();
  }
  function onReset() {
    SFX.tap();
    areaRatio = 2.0;
    inputForce = 40;
    areaSlider.value = '2';
    fSlider.value = '40';
    syncUI();
    reportLiveState();
  }

  areaSlider.addEventListener('input', onInput);
  fSlider.addEventListener('input', onInput);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-7 * dt);
    const fOut = getOutputForce();
    const lifted = Math.max(0, Math.min(1, fOut / targetForce));

    // Scale right cylinder radius smoothly with areaRatio (radius ~ sqrt(area))
    const radScale = Math.sqrt(areaRatio) * 0.92;
    outGlass.scale.x += (radScale - outGlass.scale.x) * smooth;
    outGlass.scale.z = outGlass.scale.x;
    outFluid.scale.x = outGlass.scale.x;
    outFluid.scale.z = outGlass.scale.x;
    outPiston.scale.x = outGlass.scale.x;
    outPiston.scale.z = outGlass.scale.x;

    // Input pushes down, Output pushes rover up
    const inHeight = 1.65 - (inputForce / 100) * 0.85;
    inFluid.scale.y += ((inHeight / 1.4) - inFluid.scale.y) * smooth;
    inFluid.position.y = 0.3 + inFluid.scale.y * 0.7;
    inPiston.position.y = 0.3 + inFluid.scale.y * 1.4 + 0.1;
    inRod.position.y = inPiston.position.y + 0.65;
    inCap.position.y = inPiston.position.y + 1.25;

    const outHeight = 0.5 + lifted * 1.35 + (fOut >= targetForce ? Math.sin(elapsed * 2) * 0.03 : 0);
    outFluid.scale.y += ((outHeight / 0.9) - outFluid.scale.y) * smooth;
    outFluid.position.y = 0.3 + outFluid.scale.y * 0.45;
    outPiston.position.y = 0.3 + outFluid.scale.y * 0.9 + 0.1;
    roverGroup.position.y = outPiston.position.y + 0.18;

    fluidMat.color.lerp(fOut >= targetForce ? colMint : colAqua, smooth);
    fluidMat.emissive.lerp(fOut >= targetForce ? colMintEm : colAquaEm, smooth);
  });

  function dispose() {
    areaSlider.removeEventListener('input', onInput);
    fSlider.removeEventListener('input', onInput);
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
