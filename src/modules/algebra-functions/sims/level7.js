import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 14.2,
    theta: 0.24,
    phi: 1.18,
    target: new THREE.Vector3(0, 1.0, 0),
    minRadius: 7.5,
    maxRadius: 24
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- Left Side: 3D Area-Model Tile Matrix for (x + p)(x + q) ---
  const areaGroup = new THREE.Group();
  areaGroup.position.set(-3.1, 1.5, 0);
  scene.add(areaGroup);

  const frameBack = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 3.8, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 })
  );
  frameBack.position.z = -0.18;
  areaGroup.add(frameBack);

  // 4 Area Tiles: x^2 (top-left), p*x (top-right), q*x (bottom-left), p*q (bottom-right)
  const tileX2 = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 1.4, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.4, roughness: 0.3 })
  );
  tileX2.position.set(-0.78, 0.78, 0);
  areaGroup.add(tileX2);

  const tilePxMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xb45309, emissiveIntensity: 0.35, roughness: 0.3 });
  const tilePx = new THREE.Mesh(new THREE.BoxGeometry(1, 1.4, 0.24), tilePxMat);
  areaGroup.add(tilePx);

  const tileQxMat = new THREE.MeshStandardMaterial({ color: 0xfb7185, emissive: 0xbe123c, emissiveIntensity: 0.35, roughness: 0.3 });
  const tileQx = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1, 0.24), tileQxMat);
  areaGroup.add(tileQx);

  const tilePqMat = new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.4, roughness: 0.3 });
  const tilePq = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.24), tilePqMat);
  areaGroup.add(tilePq);

  // --- Right Side: 3D Parabola Graph with Root Snap Rings at x = 2 and x = 3 ---
  const graphGroup = new THREE.Group();
  graphGroup.position.set(2.5, 1.35, 0);
  scene.add(graphGroup);

  function gx(x) { return (x - 2) * 0.85; }
  function gy(y) { return y * 0.38; }

  // X and Y axes
  const gxAxis = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.06, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x64748b, emissive: 0x334155, emissiveIntensity: 0.35 })
  );
  gxAxis.position.set(0, 0, 0);
  graphGroup.add(gxAxis);

  const gyAxis = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 4.4, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x64748b, emissive: 0x334155, emissiveIntensity: 0.35 })
  );
  gyAxis.position.set(gx(0), 0.6, 0);
  graphGroup.add(gyAxis);

  // Target Root Rings at x = 2 and x = 3
  function createRootRing(rx) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.85 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.04, 8, 18), mat);
    ring.position.set(gx(rx), 0, 0.06);
    graphGroup.add(ring);
    return { ring, mat };
  }
  const rootTarget1 = createRootRing(2);
  const rootTarget2 = createRootRing(3);

  // Live Root Orbs (at x = -p and x = -q)
  const rootOrbMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.65,
    roughness: 0.25
  });
  const rootOrb1 = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), rootOrbMat);
  const rootOrb2 = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), rootOrbMat);
  graphGroup.add(rootOrb1);
  graphGroup.add(rootOrb2);

  // Parabola Line
  const CURVE_PTS = 35;
  const curveArr = new Float32Array(CURVE_PTS * 3);
  const curveGeo = new THREE.BufferGeometry();
  curveGeo.setAttribute('position', new THREE.BufferAttribute(curveArr, 3));
  const curveMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
  const curveLine = new THREE.Line(curveGeo, curveMat);
  graphGroup.add(curveLine);

  // --- State ---
  let pVal = 1;
  let qVal = -1;
  let missionDone = false;

  function formatPoly() {
    const b = pVal + qVal;
    const c = pVal * qVal;
    const bPart = b === 0 ? '' : b > 0 ? ` + ${b}x` : ` − ${Math.abs(b)}x`;
    const cPart = c === 0 ? '' : c > 0 ? ` + ${c}` : ` − ${Math.abs(c)}`;
    return `x²${bPart}${cPart}`;
  }

  function formatFactored() {
    const ps = pVal >= 0 ? `+ ${pVal}` : `− ${Math.abs(pVal)}`;
    const qs = qVal >= 0 ? `+ ${qVal}` : `− ${Math.abs(qVal)}`;
    return `(x ${ps})(x ${qs})`;
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="poly" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">x² − 1</span>
    <span data-hud="roots" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Roots: x = -1, 1</span>
    <span data-hud="target" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">Target: x² − 5x + 6</span>
  `;
  const hudPoly = hudEl.querySelector('[data-hud="poly"]');
  const hudRoots = hudEl.querySelector('[data-hud="roots"]');
  const hudTarget = hudEl.querySelector('[data-hud="target"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-2.5">
        <div>
          <div class="flex justify-between text-xs mb-1">
            <span class="text-goldStar font-semibold">Factor p in (x + p)</span>
            <span data-ctrl="pLbl" class="font-mono tabular-nums font-bold text-goldStar">+1</span>
          </div>
          <input data-ctrl="pRng" type="range" min="-4" max="4" step="1" value="1" aria-label="Factor p" />
        </div>
        <div>
          <div class="flex justify-between text-xs mb-1">
            <span class="text-coralPop font-semibold">Factor q in (x + q)</span>
            <span data-ctrl="qLbl" class="font-mono tabular-nums font-bold text-coralPop">-1</span>
          </div>
          <input data-ctrl="qRng" type="range" min="-4" max="4" step="1" value="-1" aria-label="Factor q" />
        </div>
      </div>
      <div class="flex items-center justify-between gap-2">
        <span class="text-[11px] text-slate-400">Find p + q = −5 and p·q = +6 to snap roots at <strong class="text-goldStar">2</strong> &amp; <strong class="text-goldStar">3</strong></span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const pRng = controlsEl.querySelector('[data-ctrl="pRng"]');
  const qRng = controlsEl.querySelector('[data-ctrl="qRng"]');
  const pLbl = controlsEl.querySelector('[data-ctrl="pLbl"]');
  const qLbl = controlsEl.querySelector('[data-ctrl="qLbl"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Algebra Level 7 (Factoring & Roots): ${formatFactored()} = ${formatPoly()}, Roots x=${-pVal} and x=${-qVal}, Target=x^2 - 5x + 6 (roots 2, 3).`
    );
  }

  function onP(e) {
    pVal = parseInt(e.target.value, 10);
    pLbl.textContent = pVal >= 0 ? `+${pVal}` : `${pVal}`;
    SFX.tick();
    reportLiveState();
  }
  function onQ(e) {
    qVal = parseInt(e.target.value, 10);
    qLbl.textContent = qVal >= 0 ? `+${qVal}` : `${qVal}`;
    SFX.tick();
    reportLiveState();
  }
  function onReset() {
    SFX.tap();
    pVal = 1; qVal = -1;
    pRng.value = '1'; qRng.value = '-1';
    pLbl.textContent = '+1'; qLbl.textContent = '-1';
    reportLiveState();
  }

  pRng.addEventListener('input', onP);
  qRng.addEventListener('input', onQ);
  rstBtn.addEventListener('click', onReset);
  reportLiveState();

  const colGold = new THREE.Color(0xfbbf24);
  const colCoral = new THREE.Color(0xfb7185);
  const colMint = new THREE.Color(0x34d399);
  const colCyan = new THREE.Color(0x38bdf8);

  let lastPolyStr = '';
  let lastRootsStr = '';
  let lastTargetStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);

    // Update 3D Area-Model Tiles
    const pW = Math.max(0.18, Math.abs(pVal) * 0.38);
    const qH = Math.max(0.18, Math.abs(qVal) * 0.38);

    tilePx.visible = pVal !== 0;
    tilePx.scale.x += (pW - tilePx.scale.x) * smooth;
    tilePx.position.set(0.02 + tilePx.scale.x * 0.5, 0.78, 0);
    tilePxMat.color.lerp(pVal < 0 ? colCoral : colGold, smooth);

    tileQx.visible = qVal !== 0;
    tileQx.scale.y += (qH - tileQx.scale.y) * smooth;
    tileQx.position.set(-0.78, -0.02 - tileQx.scale.y * 0.5, 0);
    tileQxMat.color.lerp(qVal < 0 ? colCoral : colGold, smooth);

    tilePq.visible = pVal !== 0 && qVal !== 0;
    tilePq.scale.x += (pW - tilePq.scale.x) * smooth;
    tilePq.scale.y += (qH - tilePq.scale.y) * smooth;
    tilePq.position.set(0.02 + tilePq.scale.x * 0.5, -0.02 - tilePq.scale.y * 0.5, 0);
    tilePqMat.color.lerp(pVal * qVal > 0 ? colMint : colCoral, smooth);

    // Update Parabola Curve y = (x + p)(x + q) for x in [-1.2..5.2]
    const posAttr = curveGeo.attributes.position;
    for (let i = 0; i < CURVE_PTS; i++) {
      const mx = -1.2 + (i / (CURVE_PTS - 1)) * 6.4;
      const my = Math.max(-4.5, Math.min(6.5, (mx + pVal) * (mx + qVal)));
      posAttr.setXYZ(i, gx(mx), gy(my), 0.02);
    }
    posAttr.needsUpdate = true;

    const r1 = -pVal;
    const r2 = -qVal;
    rootOrb1.position.set(gx(Math.max(-1.2, Math.min(5.2, r1))), 0, 0.1);
    rootOrb2.position.set(gx(Math.max(-1.2, Math.min(5.2, r2))), 0, 0.1);

    const solved = (pVal === -2 && qVal === -3) || (pVal === -3 && qVal === -2);
    const has2 = r1 === 2 || r2 === 2;
    const has3 = r1 === 3 || r2 === 3;

    rootTarget1.mat.color.lerp(has2 ? colMint : colGold, smooth);
    rootTarget2.mat.color.lerp(has3 ? colMint : colGold, smooth);
    rootTarget1.ring.rotation.z = elapsed * (has2 ? 2.5 : 0.8);
    rootTarget2.ring.rotation.z = -elapsed * (has3 ? 2.5 : 0.8);
    curveMat.color.lerp(solved ? colMint : colCyan, smooth);

    if (!missionDone && solved) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Root Decoder');
      }
      reportLiveState();
    }

    const pStr = formatPoly();
    if (pStr !== lastPolyStr) { lastPolyStr = pStr; hudPoly.textContent = pStr; }

    const rStr = `Roots: x = ${Math.min(r1, r2)}, ${Math.max(r1, r2)}`;
    if (rStr !== lastRootsStr) { lastRootsStr = rStr; hudRoots.textContent = rStr; }

    const tStr = solved ? 'Matched: (x−2)(x−3)!' : 'Target: x² − 5x + 6';
    if (tStr !== lastTargetStr) {
      lastTargetStr = tStr;
      hudTarget.textContent = tStr;
      hudTarget.className = solved
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';
    }
  });

  function dispose() {
    pRng.removeEventListener('input', onP);
    qRng.removeEventListener('input', onQ);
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
