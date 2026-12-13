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
    theta: 0.22,
    phi: 1.15,
    target: new THREE.Vector3(0, 1.8, 0),
    minRadius: 7,
    maxRadius: 24
  });

  // --- Base Platform & 3D Ebbinghaus Curve Stage ---
  const basePlate = new THREE.Mesh(
    new THREE.BoxGeometry(10.8, 0.22, 4.6),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8, metalness: 0.15 })
  );
  basePlate.position.set(0, -0.11, 0);
  scene.add(basePlate);

  // 85% Target Threshold Plane (emerald translucent reference bar)
  const targetY = 0.2 + 0.85 * 3.8; // y = 3.43
  const targetLineGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-4.6, targetY, -0.6),
    new THREE.Vector3(4.6, targetY, -0.6)
  ]);
  const targetLine = new THREE.Line(
    targetLineGeo,
    new THREE.LineDashedMaterial({ color: 0x34d399, dashSize: 0.3, gapSize: 0.2 })
  );
  scene.add(targetLine);

  // Axis frame lines (Day 0..30 on X, Retention 0..100% on Y)
  const axisGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-4.6, 4.1, -0.6),
    new THREE.Vector3(-4.6, 0.2, -0.6),
    new THREE.Vector3(4.6, 0.2, -0.6)
  ]);
  const axisLine = new THREE.Line(
    axisGeo,
    new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.7 })
  );
  scene.add(axisLine);

  // --- Live 3D Ebbinghaus Decay Curve (61 sample points: Day 0..30 in 0.5-day steps) ---
  const SAMPLES = 61;
  const curvePositions = new Float32Array(SAMPLES * 3);
  const curveGeo = new THREE.BufferGeometry();
  curveGeo.setAttribute('position', new THREE.BufferAttribute(curvePositions, 3));
  const curveMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
  const curveLine = new THREE.Line(curveGeo, curveMat);
  scene.add(curveLine);

  // Glowing 3D vertical bars under key days (Day 1, 3, 7, 15, 30)
  const markerDays = [1, 3, 7, 15, 30];
  const markerBars = [];
  const markerMats = [];
  for (let i = 0; i < markerDays.length; i++) {
    const x = -4.6 + (markerDays[i] / 30) * 9.2;
    const mat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.3
    });
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.0, 0.24), mat);
    bar.position.set(x, 0.7, -0.6);
    scene.add(bar);
    markerBars.push(bar);
    markerMats.push(mat);
  }

  // --- 3D Synaptic Bridge (Foreground Neural Terminals + Energy Arch) ---
  const bridgeGroup = new THREE.Group();
  bridgeGroup.position.set(0, 0.2, 1.25);
  scene.add(bridgeGroup);

  const terminalMat = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0x6d28d9,
    emissiveIntensity: 0.4,
    roughness: 0.3,
    metalness: 0.25
  });
  const leftSoma = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), terminalMat);
  leftSoma.position.set(-3.6, 0.65, 0);
  bridgeGroup.add(leftSoma);

  const rightSoma = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), terminalMat);
  rightSoma.position.set(3.6, 0.65, 0);
  bridgeGroup.add(rightSoma);

  // Synaptic bridge segments (9 glowing links forming a bridge whose thickness reflects retention)
  const BRIDGE_SEGS = 9;
  const bridgeSegs = [];
  const bridgeMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.5,
    roughness: 0.25
  });
  for (let i = 0; i < BRIDGE_SEGS; i++) {
    const t = (i + 0.5) / BRIDGE_SEGS;
    const x = -3.1 + t * 6.2;
    const archY = 0.65 + Math.sin(t * Math.PI) * 0.65;
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.62, 10), bridgeMat);
    seg.rotation.z = Math.PI / 2 - Math.cos(t * Math.PI) * 0.28;
    seg.position.set(x, archY, 0);
    bridgeGroup.add(seg);
    bridgeSegs.push(seg);
  }

  // Travelling synaptic pulse orb
  const pulseOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0x34d399 })
  );
  bridgeGroup.add(pulseOrb);

  // --- Simulation State ---
  let revDay1 = false;
  let revDay3 = false;
  let revDay7 = false;
  let missionDone = false;
  let pulseU = 0;

  const colWeak = new THREE.Color(0xf43f5e);
  const colMid = new THREE.Color(0xfbbf24);
  const colStrong = new THREE.Color(0x34d399);

  function retentionAtDay(day) {
    // Ebbinghaus exponential decay with spaced-repetition stability multiplier S
    let s = 2.6; // base stability (days) -> ~18% at day 30 without review
    let lastReview = 0;

    if (revDay1 && day >= 1) {
      s *= 2.4;
      lastReview = 1;
    }
    if (revDay3 && day >= 3) {
      s *= revDay1 ? 2.8 : 2.1;
      lastReview = 3;
    }
    if (revDay7 && day >= 7) {
      s *= revDay1 && revDay3 ? 6.5 : revDay1 || revDay3 ? 3.2 : 2.0;
      lastReview = 7;
    }

    const dtSince = Math.max(0, day - lastReview);
    const r = Math.exp(-dtSince / s);
    // Floor at 0.14 so curve stays legible
    return Math.max(0.14, Math.min(1.0, r));
  }

  function getDay30RetentionPct() {
    return Math.round(retentionAtDay(30) * 100);
  }

  function updateCurveGeometry() {
    const pos = curveGeo.attributes.position;
    for (let i = 0; i < SAMPLES; i++) {
      const day = i * 0.5;
      const x = -4.6 + (day / 30) * 9.2;
      const y = 0.2 + retentionAtDay(day) * 3.8;
      pos.setXYZ(i, x, y, -0.6);
    }
    pos.needsUpdate = true;
  }

  updateCurveGeometry();

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="ret" class="px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono tabular-nums font-bold text-coralPop">30-Day Retention: 14%</span>
    <span data-hud="rev" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-skyPop">Reviews: 0 / 3</span>
    <span data-hud="bridge" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">Bridge: Fragile</span>
  `;
  const hudRet = hudEl.querySelector('[data-hud="ret"]');
  const hudRev = hudEl.querySelector('[data-hud="rev"]');
  const hudBridge = hudEl.querySelector('[data-hud="bridge"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="text-xs text-slate-300 font-semibold flex items-center justify-between">
        <span class="inline-flex items-center gap-1.5 text-skyPop">
          <i data-lucide="calendar-clock" class="w-3.5 h-3.5"></i>Schedule Spaced Reviews
        </span>
        <span class="font-mono text-[11px] text-mintPop">Target: ≥85% at Day 30</span>
      </div>
      <div class="grid grid-cols-3 gap-2">
        <button type="button" data-ctrl="d1Btn" class="btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10">
          Day 1: OFF
        </button>
        <button type="button" data-ctrl="d3Btn" class="btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10">
          Day 3: OFF
        </button>
        <button type="button" data-ctrl="d7Btn" class="btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10">
          Day 7: OFF
        </button>
      </div>
      <div class="flex items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-slate-400">Each spaced recall resets decay &amp; strengthens synapses</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>Reset
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const d1Btn = controlsEl.querySelector('[data-ctrl="d1Btn"]');
  const d3Btn = controlsEl.querySelector('[data-ctrl="d3Btn"]');
  const d7Btn = controlsEl.querySelector('[data-ctrl="d7Btn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function syncButtons() {
    d1Btn.textContent = revDay1 ? 'Day 1: ON' : 'Day 1: OFF';
    d1Btn.className = revDay1
      ? 'btn-game btn-cyan py-2 px-2 rounded-xl text-xs font-display font-bold'
      : 'btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10';

    d3Btn.textContent = revDay3 ? 'Day 3: ON' : 'Day 3: OFF';
    d3Btn.className = revDay3
      ? 'btn-game btn-cyan py-2 px-2 rounded-xl text-xs font-display font-bold'
      : 'btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10';

    d7Btn.textContent = revDay7 ? 'Day 7: ON' : 'Day 7: OFF';
    d7Btn.className = revDay7
      ? 'btn-game btn-mint py-2 px-2 rounded-xl text-xs font-display font-bold'
      : 'btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10';
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const pct = getDay30RetentionPct();
    onLiveStateChange(
      `Psychology Lab 4 (Forgetting Curve & Spacing): Day 1 Review=${revDay1 ? 'ON' : 'OFF'}, Day 3 Review=${revDay3 ? 'ON' : 'OFF'}, Day 7 Review=${revDay7 ? 'ON' : 'OFF'}. 30-Day Retention=${pct}% (Target >= 85%).`
    );
  }

  function checkMission() {
    updateCurveGeometry();
    const pct = getDay30RetentionPct();
    if (pct >= 85 && !missionDone) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Memory Weaver');
      }
    }
    reportLiveState();
  }

  function onD1Click() {
    revDay1 = !revDay1;
    SFX.tap();
    syncButtons();
    checkMission();
  }

  function onD3Click() {
    revDay3 = !revDay3;
    SFX.tap();
    syncButtons();
    checkMission();
  }

  function onD7Click() {
    revDay7 = !revDay7;
    SFX.tap();
    syncButtons();
    checkMission();
  }

  function onReset() {
    SFX.tap();
    revDay1 = false;
    revDay3 = false;
    revDay7 = false;
    syncButtons();
    updateCurveGeometry();
    reportLiveState();
  }

  d1Btn.addEventListener('click', onD1Click);
  d3Btn.addEventListener('click', onD3Click);
  d7Btn.addEventListener('click', onD7Click);
  rstBtn.addEventListener('click', onReset);

  syncButtons();
  reportLiveState();

  let lastRetStr = '';
  let lastRevStr = '';
  let lastBrStr = '';

  lab.startLoop((dt, elapsed) => {
    const pct = getDay30RetentionPct();
    const retNorm = pct / 100;
    const smooth = 1 - Math.exp(-6 * dt);

    // Update marker bar heights
    for (let i = 0; i < markerDays.length; i++) {
      const r = retentionAtDay(markerDays[i]);
      const targetH = Math.max(0.2, r * 3.8);
      const bar = markerBars[i];
      bar.scale.y += (targetH - bar.scale.y) * smooth;
      bar.position.y = 0.2 + bar.scale.y * 0.5;
      const barCol = r >= 0.85 ? colStrong : r >= 0.45 ? colMid : colWeak;
      markerMats[i].color.lerp(barCol, smooth);
      markerMats[i].emissive.lerp(barCol, smooth);
    }

    // Synaptic bridge thickness & color scale with 30-day retention
    const targetCol = pct >= 85 ? colStrong : pct >= 45 ? colMid : colWeak;
    bridgeMat.color.lerp(targetCol, smooth);
    bridgeMat.emissive.lerp(targetCol, smooth);
    curveMat.color.lerp(targetCol, smooth);

    const targetThickness = 0.45 + retNorm * 1.45;
    for (let i = 0; i < BRIDGE_SEGS; i++) {
      const seg = bridgeSegs[i];
      seg.scale.x += (targetThickness - seg.scale.x) * smooth;
      seg.scale.z += (targetThickness - seg.scale.z) * smooth;
    }

    // Pulse orb travels across synaptic bridge faster when stronger
    const pulseSpeed = 0.25 + retNorm * 0.75;
    pulseU = (pulseU + pulseSpeed * dt) % 1;
    const px = -3.4 + pulseU * 6.8;
    const py = 0.65 + Math.sin(pulseU * Math.PI) * 0.65;
    pulseOrb.position.set(px, py, 0);
    pulseOrb.scale.setScalar(0.75 + retNorm * 0.55 + Math.sin(elapsed * 8) * 0.08);

    // HUD updates
    const retStr = `30-Day Retention: ${pct}%`;
    if (retStr !== lastRetStr) {
      lastRetStr = retStr;
      hudRet.textContent = retStr;
      hudRet.className =
        pct >= 85
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
          : pct >= 45
            ? 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/50 text-xs font-mono tabular-nums font-bold text-goldStar'
            : 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono tabular-nums font-bold text-coralPop';
    }

    const activeCount = (revDay1 ? 1 : 0) + (revDay3 ? 1 : 0) + (revDay7 ? 1 : 0);
    const revStr = `Reviews: ${activeCount} / 3`;
    if (revStr !== lastRevStr) {
      lastRevStr = revStr;
      hudRev.textContent = revStr;
    }

    const brStr = pct >= 85 ? 'Bridge: Long-Term' : pct >= 45 ? 'Bridge: Forming' : 'Bridge: Fragile';
    if (brStr !== lastBrStr) {
      lastBrStr = brStr;
      hudBridge.textContent = brStr;
      hudBridge.className =
        pct >= 85
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';
    }
  });

  function dispose() {
    d1Btn.removeEventListener('click', onD1Click);
    d3Btn.removeEventListener('click', onD3Click);
    d7Btn.removeEventListener('click', onD7Click);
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
