import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 11.8,
    theta: 0.42,
    phi: 1.12,
    target: new THREE.Vector3(0, 2.2, 0),
    minRadius: 6.5,
    maxRadius: 21
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- 4-Tier Abstraction Stack Tower ---
  const TIERS = [
    { id: 'machine', name: 'Machine Code', lines: 48, speed: '1.0x (Native)', y: 0.45, r: 2.5, color: 0x64748b },
    { id: 'assembly', name: 'Assembly', lines: 18, speed: '1.1x (Assembled)', y: 1.6, r: 2.1, color: 0xfbbf24 },
    { id: 'csharp', name: 'C# Compiled', lines: 5, speed: '1.3x (JIT)', y: 2.75, r: 1.7, color: 0xa78bfa },
    { id: 'python', name: 'Python High-Level', lines: 2, speed: '8.0x (Interpreted)', y: 3.9, r: 1.3, color: 0x38bdf8 }
  ];

  const tierMeshes = [];
  const tierMats = [];
  const tierRings = [];

  for (let i = 0; i < TIERS.length; i++) {
    const t = TIERS[i];
    const mat = new THREE.MeshStandardMaterial({
      color: t.color,
      emissive: 0x0f172a,
      emissiveIntensity: 0.35,
      roughness: 0.32,
      metalness: 0.4
    });
    const slab = new THREE.Mesh(new THREE.CylinderGeometry(t.r, t.r + 0.12, 0.58, 20), mat);
    slab.position.y = t.y;
    scene.add(slab);
    tierMeshes.push(slab);
    tierMats.push(mat);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(t.r + 0.16, 0.05, 8, 24),
      new THREE.MeshStandardMaterial({ color: t.color, emissive: t.color, emissiveIntensity: 0.45 })
    );
    ring.rotation.x = Math.PI * 0.5;
    ring.position.y = t.y;
    scene.add(ring);
    tierRings.push(ring);
  }

  // Central Compiler / Loop Execution Beam
  const beamMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.85,
    transparent: true,
    opacity: 0.85
  });
  const loopBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 4.2, 14), beamMat);
  loopBeam.position.y = 2.15;
  loopBeam.visible = false;
  scene.add(loopBeam);

  const pulseOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 14, 10),
    new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.85 })
  );
  pulseOrb.position.y = 3.9;
  pulseOrb.visible = false;
  scene.add(pulseOrb);

  // --- State ---
  let activeIdx = 3; // Default Python
  const executed = { assembly: false, csharp: false, python: false };
  let beamTimer = 0;
  let beamStartY = 3.9;
  let missionDone = false;

  function executedCount() {
    return (executed.assembly ? 1 : 0) + (executed.csharp ? 1 : 0) + (executed.python ? 1 : 0);
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="tier" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">Python High-Level</span>
    <span data-hud="stats" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar">2 lines · 8.0x</span>
    <span data-hud="prog" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-mintPop">Tested 0/3</span>
  `;
  const hudTier = hudEl.querySelector('[data-hud="tier"]');
  const hudStats = hudEl.querySelector('[data-hud="stats"]');
  const hudProg = hudEl.querySelector('[data-hud="prog"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-3 gap-1.5">
        <button type="button" data-tier="3" class="btn-game btn-cyan py-1.5 px-2 rounded-xl text-xs font-display font-bold">Python</button>
        <button type="button" data-tier="2" class="btn-game btn-slate py-1.5 px-2 rounded-xl text-xs font-display font-bold border border-white/10">C#</button>
        <button type="button" data-tier="1" class="btn-game btn-slate py-1.5 px-2 rounded-xl text-xs font-display font-bold border border-white/10">Assembly</button>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" data-ctrl="runBtn" class="btn-game btn-gold flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="zap" class="w-3.5 h-3.5"></i>
          <span>Run Loop Beam</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div class="text-[11px] text-slate-400" data-ctrl="hint">Select each tier and Run Loop Beam to compare abstraction vs. speed</div>
    </div>
  `;
  refreshIcons(controlsEl);

  const tierBtns = [3, 2, 1].map((idx) => ({ idx, el: controlsEl.querySelector(`[data-tier="${idx}"]`) }));
  const runBtn = controlsEl.querySelector('[data-ctrl="runBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const t = TIERS[activeIdx];
    onLiveStateChange(
      `CS Level 3 (High-Level Languages): Tier=${t.name}, Lines=${t.lines}, Speed=${t.speed}, Tested=${executedCount()}/3.`
    );
  }

  function syncUI() {
    const t = TIERS[activeIdx];
    hudTier.textContent = t.name;
    hudStats.textContent = `${t.lines} lines · ${t.speed}`;
    const count = executedCount();
    hudProg.textContent = count === 3 ? 'All 3 Tested!' : `Tested ${count}/3`;
    hudProg.className = count === 3
      ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
      : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-mintPop';

    for (let i = 0; i < tierBtns.length; i++) {
      const b = tierBtns[i];
      const tierId = TIERS[b.idx].id;
      const isSelected = b.idx === activeIdx;
      const doneMark = executed[tierId] ? ' ✓' : '';
      const label = b.idx === 3 ? 'Python' : b.idx === 2 ? 'C#' : 'Assembly';
      b.el.textContent = `${label}${doneMark}`;
      b.el.className = isSelected
        ? 'btn-game btn-cyan py-1.5 px-2 rounded-xl text-xs font-display font-bold'
        : 'btn-game btn-slate py-1.5 px-2 rounded-xl text-xs font-display font-bold border border-white/10';
    }
  }

  const tierHandlers = tierBtns.map((b) => () => {
    activeIdx = b.idx;
    SFX.tap();
    const t = TIERS[activeIdx];
    hintEl.textContent = `${t.name}: ${t.lines} lines of code, ${t.speed}. Press Run Loop Beam!`;
    syncUI();
    reportLiveState();
  });

  for (let i = 0; i < tierBtns.length; i++) {
    tierBtns[i].el.addEventListener('click', tierHandlers[i]);
  }

  function onRunBeam() {
    const t = TIERS[activeIdx];
    beamStartY = t.y;
    beamTimer = 1.2;
    executed[t.id] = true;
    SFX.tap();
    hintEl.textContent = `Compiled & ran ${t.name} (${t.lines} lines) → Machine Code (48 lines)!`;
    syncUI();

    if (executedCount() === 3 && !missionDone) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Polyglot Coder');
      }
    }
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    activeIdx = 3;
    executed.assembly = false;
    executed.csharp = false;
    executed.python = false;
    beamTimer = 0;
    hintEl.textContent = 'Select each tier and Run Loop Beam to compare abstraction vs. speed';
    syncUI();
    reportLiveState();
  }

  runBtn.addEventListener('click', onRunBeam);
  rstBtn.addEventListener('click', onReset);

  syncUI();
  reportLiveState();

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);

    for (let i = 0; i < TIERS.length; i++) {
      const isSelected = i === activeIdx;
      const isDone = executed[TIERS[i].id];
      const targetScale = isSelected ? 1.07 : 1.0;
      const m = tierMeshes[i];
      m.scale.x += (targetScale - m.scale.x) * smooth;
      m.scale.z = m.scale.x;
      tierMats[i].emissiveIntensity = isSelected ? 0.55 + Math.sin(elapsed * 4) * 0.15 : isDone ? 0.4 : 0.18;
      tierRings[i].rotation.z = elapsed * (isSelected ? 1.5 : 0.35) * (i % 2 === 0 ? 1 : -1);
    }

    if (beamTimer > 0) {
      beamTimer = Math.max(0, beamTimer - dt);
      const frac = 1 - beamTimer / 1.2;
      loopBeam.visible = true;
      pulseOrb.visible = true;
      const span = Math.max(0.4, beamStartY - 0.45);
      loopBeam.scale.y = span / 4.2;
      loopBeam.position.y = 0.45 + span * 0.5;
      pulseOrb.position.y = beamStartY - span * frac;
    } else {
      loopBeam.visible = false;
      pulseOrb.visible = false;
    }
  });

  function dispose() {
    for (let i = 0; i < tierBtns.length; i++) {
      tierBtns[i].el.removeEventListener('click', tierHandlers[i]);
    }
    runBtn.removeEventListener('click', onRunBeam);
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
