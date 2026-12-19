import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

// Level 5: Balancing Chemical Reactions — a H2 + b O2 -> c H2O (Mass Conservation)
export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 11.4,
    theta: 0.16,
    phi: 1.12,
    target: new THREE.Vector3(0, 1.35, 0),
    minRadius: 6.5,
    maxRadius: 21
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x34d399, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  const plateMat = new THREE.MeshStandardMaterial({ color: 0x0f2537, roughness: 0.42, metalness: 0.5 });
  const leftPlate = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.24, 3.6), plateMat);
  leftPlate.position.set(-2.45, 0.12, 0);
  scene.add(leftPlate);

  const rightPlate = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.24, 3.6), plateMat);
  rightPlate.position.set(2.45, 0.12, 0);
  scene.add(rightPlate);

  const arrowMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xb45309,
    emissiveIntensity: 0.5,
    roughness: 0.25,
    metalness: 0.5
  });
  const arrowShaft = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 0.22), arrowMat);
  arrowShaft.position.set(0, 1.35, 0);
  scene.add(arrowShaft);
  const arrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.45, 10), arrowMat);
  arrowHead.rotation.z = -Math.PI * 0.5;
  arrowHead.position.set(0.55, 1.35, 0);
  scene.add(arrowHead);

  const hMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.22,
    roughness: 0.26,
    metalness: 0.25
  });
  const oMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0x9f1239,
    emissiveIntensity: 0.35,
    roughness: 0.26,
    metalness: 0.35
  });
  const flashMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.85,
    transparent: true,
    opacity: 0
  });
  const flashRing = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.1, 10, 36), flashMat);
  flashRing.rotation.x = Math.PI * 0.5;
  flashRing.position.set(0, 1.35, 0);
  scene.add(flashRing);

  const reactH2Group = new THREE.Group();
  const reactO2Group = new THREE.Group();
  const prodH2OGroup = new THREE.Group();
  scene.add(reactH2Group);
  scene.add(reactO2Group);
  scene.add(prodH2OGroup);

  function buildH2() {
    const g = new THREE.Group();
    const a = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), hMat);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), hMat);
    a.position.x = -0.22;
    b.position.x = 0.22;
    g.add(a);
    g.add(b);
    return g;
  }

  function buildO2() {
    const g = new THREE.Group();
    const a = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), oMat);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), oMat);
    a.position.x = -0.3;
    b.position.x = 0.3;
    g.add(a);
    g.add(b);
    return g;
  }

  function buildH2O() {
    const g = new THREE.Group();
    const o = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), oMat);
    const h1 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), hMat);
    const h2 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), hMat);
    h1.position.set(-0.36, -0.26, 0);
    h2.position.set(0.36, -0.26, 0);
    g.add(o);
    g.add(h1);
    g.add(h2);
    return g;
  }

  const h2Pool = [];
  const o2Pool = [];
  const h2oPool = [];
  for (let i = 0; i < 4; i++) {
    const m = buildH2();
    m.position.set(-3.2 + (i % 2) * 1.4, 1.0 + Math.floor(i / 2) * 1.05, -0.75);
    reactH2Group.add(m);
    h2Pool.push(m);

    const o = buildO2();
    o.position.set(-3.1 + (i % 2) * 1.5, 1.0 + Math.floor(i / 2) * 1.05, 0.85);
    reactO2Group.add(o);
    o2Pool.push(o);

    const w = buildH2O();
    w.position.set(1.75 + (i % 2) * 1.45, 1.05 + Math.floor(i / 2) * 1.15, (i % 2 === 0 ? -0.3 : 0.3));
    prodH2OGroup.add(w);
    h2oPool.push(w);
  }

  let a = 1;
  let b = 1;
  let c = 1;
  let flashTime = 0;
  let missionDone = false;

  function isBalanced() {
    const hL = 2 * a;
    const hR = 2 * c;
    const oL = 2 * b;
    const oR = c;
    return hL === hR && oL === oR && a >= 1 && b >= 1 && c >= 1;
  }

  // HUD
  hudEl.innerHTML = `
    <span data-hud="eq" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">1 H₂ + 1 O₂ → 1 H₂O</span>
    <span data-hud="atoms" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-slate-200">H: 2≠2 | O: 2≠1</span>
    <span data-hud="state" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar">Unbalanced</span>
  `;
  const hudEq = hudEl.querySelector('[data-hud="eq"]');
  const hudAtoms = hudEl.querySelector('[data-hud="atoms"]');
  const hudState = hudEl.querySelector('[data-hud="state"]');

  // Controls
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-3 gap-2">
        <div class="p-2 rounded-xl bg-night/70 border border-white/10 flex flex-col items-center gap-1">
          <div class="text-[10px] font-bold text-slate-300">a (H₂)</div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-act="a-" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">-</button>
            <span data-val="a" class="w-4 text-center font-mono text-sm font-bold text-white">1</span>
            <button type="button" data-act="a+" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">+</button>
          </div>
        </div>
        <div class="p-2 rounded-xl bg-night/70 border border-rose-500/30 flex flex-col items-center gap-1">
          <div class="text-[10px] font-bold text-rose-400">b (O₂)</div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-act="b-" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">-</button>
            <span data-val="b" class="w-4 text-center font-mono text-sm font-bold text-white">1</span>
            <button type="button" data-act="b+" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">+</button>
          </div>
        </div>
        <div class="p-2 rounded-xl bg-night/70 border border-skyPop/30 flex flex-col items-center gap-1">
          <div class="text-[10px] font-bold text-skyPop">c (H₂O)</div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-act="c-" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">-</button>
            <span data-val="c" class="w-4 text-center font-mono text-sm font-bold text-white">1</span>
            <button type="button" data-act="c+" class="btn-game btn-slate w-7 h-7 rounded-lg text-xs font-bold">+</button>
          </div>
        </div>
      </div>
      <div class="flex items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Balance Hydrogen and Oxygen atoms on both sides (conservation of mass).</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const valA = controlsEl.querySelector('[data-val="a"]');
  const valB = controlsEl.querySelector('[data-val="b"]');
  const valC = controlsEl.querySelector('[data-val="c"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const btns = ['a-', 'a+', 'b-', 'b+', 'c-', 'c+'].map((k) => controlsEl.querySelector(`[data-act="${k}"]`));

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Chemistry Level 5 (Balancing Reactions): ${a} H2 + ${b} O2 -> ${c} H2O, H=${2 * a}:${2 * c}, O=${2 * b}:${c}, balanced=${isBalanced()}.`
    );
  }

  function updateUI() {
    valA.textContent = String(a);
    valB.textContent = String(b);
    valC.textContent = String(c);

    for (let i = 0; i < 4; i++) {
      h2Pool[i].visible = i < a;
      o2Pool[i].visible = i < b;
      h2oPool[i].visible = i < c;
    }

    const hL = 2 * a;
    const hR = 2 * c;
    const oL = 2 * b;
    const oR = c;
    hudEq.textContent = `${a} H₂ + ${b} O₂ → ${c} H₂O`;
    hudAtoms.textContent = `H: ${hL}${hL === hR ? '=' : '≠'}${hR} | O: ${oL}${oL === oR ? '=' : '≠'}${oR}`;

    const bal = isBalanced();
    if (bal) {
      hudState.textContent = 'Balanced!';
      hudState.className = 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
      hintEl.textContent = `Mass conserved: ${hL} H atoms and ${oL} O atoms on both sides!`;
      if (!missionDone) {
        missionDone = true;
        flashTime = 1.0;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Mass Guardian');
        }
      }
    } else {
      hudState.textContent = 'Unbalanced';
      hudState.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar';
      hintEl.textContent = `Tip: try 2 H₂ + 1 O₂ → 2 H₂O so H is 4=4 and O is 2=2.`;
    }
    reportLiveState();
  }

  const handlers = [
    () => { SFX.tap(); a = Math.max(1, a - 1); updateUI(); },
    () => { SFX.tap(); a = Math.min(4, a + 1); updateUI(); },
    () => { SFX.tap(); b = Math.max(1, b - 1); updateUI(); },
    () => { SFX.tap(); b = Math.min(4, b + 1); updateUI(); },
    () => { SFX.tap(); c = Math.max(1, c - 1); updateUI(); },
    () => { SFX.tap(); c = Math.min(4, c + 1); updateUI(); }
  ];
  for (let i = 0; i < btns.length; i++) btns[i].addEventListener('click', handlers[i]);

  function onReset() {
    SFX.tap();
    a = 1; b = 1; c = 1;
    updateUI();
  }
  rstBtn.addEventListener('click', onReset);

  updateUI();

  const colMint = new THREE.Color(0x34d399);
  const colGold = new THREE.Color(0xfbbf24);

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);
    const bal = isBalanced();

    for (let i = 0; i < 4; i++) {
      if (h2Pool[i].visible) h2Pool[i].rotation.y = elapsed * 1.1 + i;
      if (o2Pool[i].visible) o2Pool[i].rotation.y = -elapsed * 0.9 + i;
      if (h2oPool[i].visible) h2oPool[i].rotation.y = Math.sin(elapsed * 1.3 + i) * 0.45;
    }

    arrowMat.color.lerp(bal ? colMint : colGold, smooth);
    if (flashTime > 0) {
      flashTime = Math.max(0, flashTime - dt * 0.9);
      flashMat.opacity = flashTime * 0.85;
      flashRing.scale.setScalar(1 + (1 - flashTime) * 1.4);
    } else {
      flashMat.opacity = 0;
    }
  });

  function dispose() {
    for (let i = 0; i < btns.length; i++) btns[i].removeEventListener('click', handlers[i]);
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
