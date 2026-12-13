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
    theta: 0.3,
    phi: 1.18,
    target: new THREE.Vector3(0, 1.4, 0),
    minRadius: 7,
    maxRadius: 24
  });

  // Coordinate mapping: math (x, y) -> 3D (x - 1, y, 0) so vertex (1, 4) sits at 3D (0, 4, 0)
  function toWX(mx) { return mx - 1; }
  function toWY(my) { return my; }

  // Floor Grid & Canyon Cliffs
  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  const cliffMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8, metalness: 0.15 });
  const leftCliff = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.5, 2.6), cliffMat);
  leftCliff.position.set(toWX(-2.6), -0.25, 0);
  scene.add(leftCliff);

  const rightCliff = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.5, 2.6), cliffMat);
  rightCliff.position.set(toWX(4.6), -0.25, 0);
  scene.add(rightCliff);

  // Bridge Deck spanning between piers x = -1 and x = 3
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.14, 1.1),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5, metalness: 0.35 })
  );
  deck.position.set(toWX(1), -0.05, 0);
  scene.add(deck);

  // Two Canyon Pier Anchors at (-1, 0) and (3, 0)
  function createPier(mx) {
    const mat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xb45309,
      emissiveIntensity: 0.45,
      roughness: 0.3
    });
    const pier = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.5, 12), mat);
    pier.position.set(toWX(mx), 0.15, 0);
    scene.add(pier);
    return { pier, mat, mx };
  }
  const pierL = createPier(-1);
  const pierR = createPier(3);

  // Target Vertex Beacon at (1, 4)
  const targetVertexGroup = new THREE.Group();
  targetVertexGroup.position.set(toWX(1), toWY(4), 0);
  scene.add(targetVertexGroup);

  const targetVMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.55,
    roughness: 0.25
  });
  const targetVCore = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), targetVMat);
  targetVertexGroup.add(targetVCore);
  const targetVRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.04, 8, 20),
    new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.8 })
  );
  targetVertexGroup.add(targetVRing);

  // --- Live 3D Parabola Arch (Line + Nodes + Suspension Cables) ---
  const SEG_PTS = 33;
  const curvePositions = new Float32Array(SEG_PTS * 3);
  const curveGeo = new THREE.BufferGeometry();
  curveGeo.setAttribute('position', new THREE.BufferAttribute(curvePositions, 3));
  const curveMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
  const curveLine = new THREE.Line(curveGeo, curveMat);
  scene.add(curveLine);

  // Glowing Arch Nodes along the parabola
  const nodeMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.55,
    roughness: 0.25
  });
  const archNodes = [];
  const NODE_COUNT = 13;
  for (let i = 0; i < NODE_COUNT; i++) {
    const n = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), nodeMat);
    scene.add(n);
    archNodes.push(n);
  }

  // Live Vertex Marker
  const liveVertex = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 14, 10),
    new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x059669,
      emissiveIntensity: 0.65,
      roughness: 0.2
    })
  );
  scene.add(liveVertex);

  // Vertical suspension cables (7 cables between x=-0.5 and x=2.5)
  const cableMeshes = [];
  const cableMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.55 });
  const cableXs = [-0.5, 0, 0.5, 1, 1.5, 2, 2.5];
  for (let i = 0; i < cableXs.length; i++) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 6), cableMat);
    scene.add(c);
    cableMeshes.push(c);
  }

  // --- State ---
  let paramA = 0.5;
  let paramH = -1.0;
  let paramK = 1.0;
  let missionDone = false;

  function evalP(x) {
    return paramA * (x - paramH) * (x - paramH) + paramK;
  }

  function formatEq() {
    const aStr = paramA.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
    const hAbs = Math.abs(paramH).toFixed(1).replace(/\.0$/, '');
    const hPart = paramH === 0 ? 'x' : paramH > 0 ? `(x − ${hAbs})` : `(x + ${hAbs})`;
    const kAbs = Math.abs(paramK).toFixed(1).replace(/\.0$/, '');
    const kPart = paramK === 0 ? '' : paramK > 0 ? ` + ${kAbs}` : ` − ${kAbs}`;
    return `y = ${aStr}${hPart}²${kPart}`;
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="eq" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">y = 0.5(x + 1)² + 1</span>
    <span data-hud="vertex" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Vertex: (-1, 1)</span>
    <span data-hud="piers" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">Piers: 0/2</span>
  `;
  const hudEq = hudEl.querySelector('[data-hud="eq"]');
  const hudVertex = hudEl.querySelector('[data-hud="vertex"]');
  const hudPiers = hudEl.querySelector('[data-hud="piers"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2">
      <div>
        <div class="flex justify-between text-xs mb-0.5">
          <span class="text-skyPop font-semibold">Stretch &amp; Flip (a)</span>
          <span data-ctrl="aVal" class="font-mono tabular-nums font-bold text-skyPop">0.50</span>
        </div>
        <input data-ctrl="aRng" type="range" min="-1.5" max="1.5" step="0.25" value="0.5" aria-label="Stretch a" />
      </div>
      <div class="grid grid-cols-2 gap-2.5">
        <div>
          <div class="flex justify-between text-xs mb-0.5">
            <span class="text-goldStar font-semibold">Vertex X (h)</span>
            <span data-ctrl="hVal" class="font-mono tabular-nums font-bold text-goldStar">-1.0</span>
          </div>
          <input data-ctrl="hRng" type="range" min="-2" max="3" step="0.5" value="-1" aria-label="Vertex X h" />
        </div>
        <div>
          <div class="flex justify-between text-xs mb-0.5">
            <span class="text-mintPop font-semibold">Vertex Y (k)</span>
            <span data-ctrl="kVal" class="font-mono tabular-nums font-bold text-mintPop">1.0</span>
          </div>
          <input data-ctrl="kRng" type="range" min="-1" max="5" step="0.5" value="1" aria-label="Vertex Y k" />
        </div>
      </div>
      <div class="flex items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-slate-400">Goal: Vertex <strong class="text-goldStar">(1, 4)</strong> spanning piers <strong class="text-goldStar">(-1,0)</strong> &amp; <strong class="text-goldStar">(3,0)</strong></span>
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
    const hitL = Math.abs(evalP(-1)) < 0.08;
    const hitR = Math.abs(evalP(3)) < 0.08;
    onLiveStateChange(
      `Algebra Level 6 (Sculpting the Parabola): ${formatEq()}, Vertex=(${paramH.toFixed(1)}, ${paramK.toFixed(1)}), Piers Spanned=${(hitL ? 1 : 0) + (hitR ? 1 : 0)}/2.`
    );
  }

  function onA(e) { paramA = parseFloat(e.target.value); aVal.textContent = paramA.toFixed(2); SFX.tick(); reportLiveState(); }
  function onH(e) { paramH = parseFloat(e.target.value); hVal.textContent = paramH.toFixed(1); SFX.tick(); reportLiveState(); }
  function onK(e) { paramK = parseFloat(e.target.value); kVal.textContent = paramK.toFixed(1); SFX.tick(); reportLiveState(); }

  function onReset() {
    SFX.tap();
    paramA = 0.5; paramH = -1.0; paramK = 1.0;
    aRng.value = '0.5'; hRng.value = '-1'; kRng.value = '1';
    aVal.textContent = '0.50'; hVal.textContent = '-1.0'; kVal.textContent = '1.0';
    reportLiveState();
  }

  aRng.addEventListener('input', onA);
  hRng.addEventListener('input', onH);
  kRng.addEventListener('input', onK);
  rstBtn.addEventListener('click', onReset);
  reportLiveState();

  const colGold = new THREE.Color(0xfbbf24);
  const colMint = new THREE.Color(0x34d399);
  const colCyan = new THREE.Color(0x38bdf8);

  let lastEqStr = '';
  let lastVStr = '';
  let lastPStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);

    // Update parabola curve points for x in [-1.5..3.5]
    const posAttr = curveGeo.attributes.position;
    for (let i = 0; i < SEG_PTS; i++) {
      const mx = -1.5 + (i / (SEG_PTS - 1)) * 5.0;
      const my = Math.max(-2.2, Math.min(6.2, evalP(mx)));
      posAttr.setXYZ(i, toWX(mx), toWY(my), 0);
    }
    posAttr.needsUpdate = true;

    for (let i = 0; i < NODE_COUNT; i++) {
      const mx = -1.0 + (i / (NODE_COUNT - 1)) * 4.0;
      const my = Math.max(-2.0, Math.min(6.0, evalP(mx)));
      archNodes[i].position.set(toWX(mx), toWY(my), 0);
    }

    liveVertex.position.set(toWX(paramH), toWY(Math.max(-2, Math.min(6, paramK))), 0.08);

    // Update suspension cables when arch is above deck
    for (let i = 0; i < cableXs.length; i++) {
      const mx = cableXs[i];
      const my = evalP(mx);
      const c = cableMeshes[i];
      if (my > 0.15 && my < 5.5) {
        c.visible = true;
        c.scale.set(1, my, 1);
        c.position.set(toWX(mx), my * 0.5, 0);
      } else {
        c.visible = false;
      }
    }

    const vHit = Math.abs(paramH - 1) < 0.05 && Math.abs(paramK - 4) < 0.05;
    const hitL = Math.abs(evalP(-1)) < 0.08;
    const hitR = Math.abs(evalP(3)) < 0.08;
    const piersHit = (hitL ? 1 : 0) + (hitR ? 1 : 0);
    const solved = vHit && hitL && hitR;

    targetVRing.rotation.z = elapsed * (vHit ? 2.6 : 0.9);
    targetVMat.color.lerp(vHit ? colMint : colGold, smooth);
    pierL.mat.color.lerp(hitL ? colMint : colGold, smooth);
    pierR.mat.color.lerp(hitR ? colMint : colGold, smooth);
    nodeMat.color.lerp(solved ? colMint : colCyan, smooth);
    curveMat.color.lerp(solved ? colMint : colCyan, smooth);

    if (!missionDone && solved) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Parabola Sculptor');
      }
      reportLiveState();
    }

    const eqStr = formatEq();
    if (eqStr !== lastEqStr) { lastEqStr = eqStr; hudEq.textContent = eqStr; }

    const vStr = `Vertex: (${paramH.toFixed(1)}, ${paramK.toFixed(1)})`;
    if (vStr !== lastVStr) { lastVStr = vStr; hudVertex.textContent = vStr; }

    const pStr = solved ? 'Arch Locked!' : `Piers: ${piersHit}/2`;
    if (pStr !== lastPStr) {
      lastPStr = pStr;
      hudPiers.textContent = pStr;
      hudPiers.className = solved
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';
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
