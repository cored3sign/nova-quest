import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.6,
    theta: 0.34,
    phi: 1.15,
    target: new THREE.Vector3(0.4, 1.0, 0),
    minRadius: 7,
    maxRadius: 23
  });

  // Floor Grid
  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- Left: Domain Input Pedestal & Conveyor ---
  const railMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.4 });
  const inputRail = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 0.8), railMat);
  inputRail.position.set(-3.1, 0.9, 0);
  scene.add(inputRail);

  // --- Center: Glowing Function Portal Ring f(x) = 2x + 1 ---
  const portalGroup = new THREE.Group();
  portalGroup.position.set(-1.2, 1.35, 0);
  scene.add(portalGroup);

  const portalRingMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.65,
    roughness: 0.2,
    metalness: 0.4
  });
  const portalRing = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.1, 10, 28), portalRingMat);
  portalRing.rotation.y = Math.PI / 2;
  portalGroup.add(portalRing);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.86, 0.045, 8, 24),
    new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.8 })
  );
  innerRing.rotation.y = Math.PI / 2;
  portalGroup.add(innerRing);

  // --- Right: 3D Output Coordinate Board (x in [-1..3], y in [-1..7]) ---
  const boardGroup = new THREE.Group();
  boardGroup.position.set(2.8, 0.3, 0);
  scene.add(boardGroup);

  const boardBack = new THREE.Mesh(
    new THREE.BoxGeometry(4.8, 4.4, 0.1),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7, metalness: 0.2 })
  );
  boardBack.position.set(0, 1.8, -0.14);
  boardGroup.add(boardBack);

  function plotX(x) { return (x - 1) * 0.95; }
  function plotY(y) { return 0.35 + y * 0.48; }

  // Reference line y = 2x + 1 on the board
  const refPts = [
    plotX(-1.2), plotY(2 * -1.2 + 1), 0,
    plotX(3.2), plotY(2 * 3.2 + 1), 0
  ];
  const refGeo = new THREE.BufferGeometry();
  refGeo.setAttribute('position', new THREE.Float32BufferAttribute(refPts, 3));
  boardGroup.add(
    new THREE.Line(refGeo, new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 }))
  );

  // Vertical Line Test 3D Scanner Bar
  const scannerMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.7,
    transparent: true,
    opacity: 0.8
  });
  const scannerBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.2, 0.16), scannerMat);
  scannerBar.position.set(plotX(-1.4), 1.8, 0.12);
  scannerBar.visible = false;
  boardGroup.add(scannerBar);

  // Traveling Input-to-Output Orb
  const travelMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.6,
    roughness: 0.25
  });
  const travelOrb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), travelMat);
  travelOrb.visible = false;
  scene.add(travelOrb);

  // Plotted Output Orbs for x in [-1, 0, 1, 2, 3]
  const DOMAIN_VALUES = [-1, 0, 1, 2, 3];
  const plottedOrbs = {};
  for (let i = 0; i < DOMAIN_VALUES.length; i++) {
    const xv = DOMAIN_VALUES[i];
    const yv = 2 * xv + 1;
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 12, 10),
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x059669,
        emissiveIntensity: 0.55,
        roughness: 0.25
      })
    );
    orb.position.set(plotX(xv), plotY(yv), 0.06);
    orb.visible = false;
    boardGroup.add(orb);
    plottedOrbs[xv] = orb;
  }

  // --- State ---
  let selectedX = 1;
  const mappedSet = new Set();
  let vltPassed = false;
  let scanning = false;
  let scanT = 0;
  let travelActive = false;
  let travelT = 0;
  let travelTargetX = 1;
  let missionDone = false;

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="rule" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">f(x) = 2x + 1</span>
    <span data-hud="mapped" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Mapped: 0/3</span>
    <span data-hud="vlt" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">VLT: Pending</span>
  `;
  const hudMapped = hudEl.querySelector('[data-hud="mapped"]');
  const hudVlt = hudEl.querySelector('[data-hud="vlt"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="arrow-right-circle" class="w-3.5 h-3.5"></i>Domain Input (x)
          </span>
          <span data-ctrl="ioPreview" class="font-mono tabular-nums font-bold text-mintPop">f(1) = 3</span>
        </div>
        <div class="grid grid-cols-5 gap-1.5" data-ctrl="xBtns">
          <button type="button" data-x="-1" class="btn-game btn-slate py-1.5 rounded-lg text-xs font-mono font-bold border border-white/10">-1</button>
          <button type="button" data-x="0" class="btn-game btn-slate py-1.5 rounded-lg text-xs font-mono font-bold border border-white/10">0</button>
          <button type="button" data-x="1" class="btn-game btn-cyan py-1.5 rounded-lg text-xs font-mono font-bold">1</button>
          <button type="button" data-x="2" class="btn-game btn-slate py-1.5 rounded-lg text-xs font-mono font-bold border border-white/10">2</button>
          <button type="button" data-x="3" class="btn-game btn-slate py-1.5 rounded-lg text-xs font-mono font-bold border border-white/10">3</button>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" data-ctrl="feedBtn" class="btn-game btn-gold flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="zap" class="w-3.5 h-3.5"></i>
          <span>Feed Input</span>
        </button>
        <button type="button" data-ctrl="vltBtn" class="btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="scan-line" class="w-3.5 h-3.5"></i>
          <span>Vertical Line Test</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center border border-white/10" aria-label="Reset">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
        </button>
      </div>
      <div class="text-[11px] text-slate-400">
        Goal: Feed 3 inputs through the portal &amp; pass the Vertical Line Test (1 output per x)
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const xBtnsWrap = controlsEl.querySelector('[data-ctrl="xBtns"]');
  const xBtns = Array.prototype.slice.call(xBtnsWrap.querySelectorAll('button[data-x]'));
  const ioPreview = controlsEl.querySelector('[data-ctrl="ioPreview"]');
  const feedBtn = controlsEl.querySelector('[data-ctrl="feedBtn"]');
  const vltBtn = controlsEl.querySelector('[data-ctrl="vltBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `Algebra Level 5 (Functions as Machines): Rule f(x)=2x+1, Selected x=${selectedX} -> ${2 * selectedX + 1}, Mapped=${mappedSet.size}/3, Vertical Line Test=${vltPassed ? 'PASSED' : scanning ? 'SCANNING' : 'PENDING'}.`
    );
  }

  function highlightXButtons() {
    for (let i = 0; i < xBtns.length; i++) {
      const btn = xBtns[i];
      const xv = parseInt(btn.getAttribute('data-x'), 10);
      btn.className =
        xv === selectedX
          ? 'btn-game btn-cyan py-1.5 rounded-lg text-xs font-mono font-bold'
          : mappedSet.has(xv)
            ? 'btn-game btn-slate py-1.5 rounded-lg text-xs font-mono font-bold border border-mintPop/60 text-mintPop'
            : 'btn-game btn-slate py-1.5 rounded-lg text-xs font-mono font-bold border border-white/10';
    }
    ioPreview.textContent = `f(${selectedX}) = ${2 * selectedX + 1}`;
  }

  function onXBtnClick(e) {
    const btn = e.target.closest('button[data-x]');
    if (!btn) return;
    selectedX = parseInt(btn.getAttribute('data-x'), 10);
    SFX.tick();
    highlightXButtons();
    reportLiveState();
  }

  function checkMission() {
    if (!missionDone && mappedSet.size >= 3 && vltPassed) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Function Architect');
      }
      reportLiveState();
    }
  }

  function onFeed() {
    SFX.launch();
    travelTargetX = selectedX;
    travelActive = true;
    travelT = 0;
    travelOrb.visible = true;
    mappedSet.add(selectedX);
    highlightXButtons();
    checkMission();
    reportLiveState();
  }

  function onRunVlt() {
    if (mappedSet.size === 0) {
      SFX.locked();
      return;
    }
    SFX.tap();
    scanning = true;
    scanT = 0;
    scannerBar.visible = true;
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    mappedSet.clear();
    vltPassed = false;
    scanning = false;
    scanT = 0;
    travelActive = false;
    travelOrb.visible = false;
    scannerBar.visible = false;
    for (let i = 0; i < DOMAIN_VALUES.length; i++) {
      plottedOrbs[DOMAIN_VALUES[i]].visible = false;
    }
    selectedX = 1;
    highlightXButtons();
    reportLiveState();
  }

  xBtnsWrap.addEventListener('click', onXBtnClick);
  feedBtn.addEventListener('click', onFeed);
  vltBtn.addEventListener('click', onRunVlt);
  rstBtn.addEventListener('click', onReset);
  highlightXButtons();
  reportLiveState();

  const colGold = new THREE.Color(0xfbbf24);
  const colMint = new THREE.Color(0x34d399);
  let lastMappedStr = '';
  let lastVltStr = '';

  lab.startLoop((dt, elapsed) => {
    portalRing.rotation.x = elapsed * 0.9;
    innerRing.rotation.x = -elapsed * 1.4;

    // Traveling orb animation through portal to board
    if (travelActive) {
      travelT += dt * 1.55;
      const destX = 2.8 + plotX(travelTargetX);
      const destY = 0.3 + plotY(2 * travelTargetX + 1);
      if (travelT < 0.5) {
        const u = travelT / 0.5;
        travelOrb.position.set(-4.3 + u * 3.1, 1.35, 0);
        travelMat.color.copy(colGold);
      } else if (travelT < 1.0) {
        const u = (travelT - 0.5) / 0.5;
        travelOrb.position.set(-1.2 + u * (destX + 1.2), 1.35 + u * (destY - 1.35), 0.06);
        travelMat.color.copy(colMint);
      } else {
        travelActive = false;
        travelOrb.visible = false;
        plottedOrbs[travelTargetX].visible = true;
        SFX.impact();
      }
    }

    // Pulse plotted orbs
    for (let i = 0; i < DOMAIN_VALUES.length; i++) {
      const orb = plottedOrbs[DOMAIN_VALUES[i]];
      if (orb.visible) {
        orb.scale.setScalar(1 + Math.sin(elapsed * 4 + i) * 0.1);
      }
    }

    // Vertical Line Test Sweep
    if (scanning) {
      scanT += dt * 0.72;
      const sx = plotX(-1.4 + Math.min(1, scanT) * 4.8);
      scannerBar.position.x = sx;
      if (scanT >= 1) {
        scanning = false;
        vltPassed = true;
        SFX.star(1);
        checkMission();
        reportLiveState();
      }
    }

    const mStr = `Mapped: ${Math.min(3, mappedSet.size)}/3`;
    if (mStr !== lastMappedStr) {
      lastMappedStr = mStr;
      hudMapped.textContent = mStr;
      hudMapped.className =
        mappedSet.size >= 3
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
    }

    const vStr = vltPassed ? 'VLT: PASS (1:1)' : scanning ? 'VLT: Scanning...' : 'VLT: Pending';
    if (vStr !== lastVltStr) {
      lastVltStr = vStr;
      hudVlt.textContent = vStr;
      hudVlt.className = vltPassed
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';
    }
  });

  function dispose() {
    xBtnsWrap.removeEventListener('click', onXBtnClick);
    feedBtn.removeEventListener('click', onFeed);
    vltBtn.removeEventListener('click', onRunVlt);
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
