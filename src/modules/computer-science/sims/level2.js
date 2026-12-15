import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.0,
    theta: 0.35,
    phi: 1.05,
    target: new THREE.Vector3(0, 0.8, 0),
    minRadius: 6.5,
    maxRadius: 21
  });

  // --- Grid & Silicon Die ---
  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  const dieBase = new THREE.Mesh(
    new THREE.BoxGeometry(7.8, 0.3, 5.6),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.45 })
  );
  dieBase.position.y = 0.15;
  scene.add(dieBase);

  // --- Register Blocks: R0, R1, ACC + RAM & ALU ---
  function makeUnit(x, z, w, h, d, color) {
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive: 0x0f172a,
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.45
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, 0.3 + h * 0.5, z);
    scene.add(mesh);
    return { mesh, mat };
  }

  const ramUnit = makeUnit(-2.6, -1.5, 1.8, 0.75, 1.5, 0x475569);
  const aluUnit = makeUnit(0, 0, 1.7, 0.95, 1.7, 0x38bdf8);
  const r0Unit = makeUnit(-2.5, 1.55, 1.5, 0.65, 1.15, 0x334155);
  const r1Unit = makeUnit(0, 1.55, 1.5, 0.65, 1.15, 0x334155);
  const accUnit = makeUnit(2.5, 1.55, 1.5, 0.65, 1.15, 0x334155);
  const outMemUnit = makeUnit(2.6, -1.5, 1.8, 0.75, 1.5, 0x334155);

  // Value indicator pillars on top of R0, R1, ACC, RAM Out
  const barMatCyan = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.5,
    roughness: 0.25
  });
  const barMatGold = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xb45309,
    emissiveIntensity: 0.45,
    roughness: 0.25
  });
  const barMatMint = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.55,
    roughness: 0.25
  });

  const r0Bar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1, 0.65), barMatCyan);
  r0Bar.position.set(-2.5, 0.95, 1.55);
  scene.add(r0Bar);

  const r1Bar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1, 0.65), barMatGold);
  r1Bar.position.set(0, 0.95, 1.55);
  scene.add(r1Bar);

  const accBar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1, 0.65), barMatMint);
  accBar.position.set(2.5, 0.95, 1.55);
  scene.add(accBar);

  const memBar = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1, 0.75), barMatMint);
  memBar.position.set(2.6, 1.05, -1.5);
  scene.add(memBar);

  // Instruction & Data Bus Tracks
  const busMat = new THREE.MeshStandardMaterial({
    color: 0x1e3a8a,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    roughness: 0.35,
    metalness: 0.5
  });
  const busH = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.07, 0.16), busMat);
  busH.position.set(0, 0.34, 0);
  scene.add(busH);
  const busV1 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.07, 3.1), busMat);
  busV1.position.set(-2.55, 0.34, 0);
  scene.add(busV1);
  const busV2 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.07, 3.1), busMat);
  busV2.position.set(2.55, 0.34, 0);
  scene.add(busV2);
  const busVmid = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.07, 1.6), busMat);
  busVmid.position.set(0, 0.34, 0.8);
  scene.add(busVmid);

  // ALU spinning clock ring
  const aluRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.06, 10, 22),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xb45309, emissiveIntensity: 0.5 })
  );
  aluRing.rotation.x = Math.PI * 0.5;
  aluRing.position.set(0, 1.35, 0);
  scene.add(aluRing);

  // Moving Data Pulse Orb
  const pulseOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 14, 10),
    new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.8 })
  );
  pulseOrb.position.set(-2.6, 1.15, -1.5);
  scene.add(pulseOrb);

  // --- CPU Program State ---
  const PROGRAM = [
    { op: 'LOAD R0, 6', phase: 'FETCH → DECODE → EXECUTE', desc: 'Loaded 6 into register R0' },
    { op: 'LOAD R1, 4', phase: 'FETCH → DECODE → EXECUTE', desc: 'Loaded 4 into register R1' },
    { op: 'ADD ACC, R0, R1', phase: 'ALU EXECUTE (6 + 4)', desc: 'ALU computed 6 + 4 = 10 into ACC' },
    { op: 'STORE ACC', phase: 'WRITE BACK → RAM', desc: 'Stored ACC (10) to Output Memory!' }
  ];

  let pc = 0; // 0..4
  let r0 = 0;
  let r1 = 0;
  let acc = 0;
  let stored = 0;
  let missionDone = false;
  let pulseTarget = new THREE.Vector3(-2.6, 1.2, -1.5);

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="op" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">NEXT: LOAD R0, 6</span>
    <span data-hud="regs" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar">R0:0 R1:0 ACC:0</span>
    <span data-hud="stage" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-mintPop">Step 0/4</span>
  `;
  const hudOp = hudEl.querySelector('[data-hud="op"]');
  const hudRegs = hudEl.querySelector('[data-hud="regs"]');
  const hudStage = hudEl.querySelector('[data-hud="stage"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-2">
        <button type="button" data-ctrl="stepBtn" class="btn-game btn-cyan py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="play" class="w-3.5 h-3.5"></i>
          <span>Step CPU Cycle</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset CPU</span>
        </button>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
        <span data-ctrl="hint">Tap Step CPU Cycle to execute Fetch-Decode-Execute</span>
        <span class="font-mono text-mintPop font-semibold">Goal: ACC = 10 Stored</span>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const stepBtn = controlsEl.querySelector('[data-ctrl="stepBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const opStr = pc < PROGRAM.length ? PROGRAM[pc].op : 'HALT (DONE)';
    onLiveStateChange(
      `CS Level 2 (Assembly & CPU Cycle): PC=${pc}/4, Next=${opStr}, R0=${r0}, R1=${r1}, ACC=${acc}, Stored=${stored}.`
    );
  }

  function syncUI() {
    stepBtn.disabled = pc >= PROGRAM.length;
    stepBtn.style.opacity = pc >= PROGRAM.length ? '0.45' : '1';
    hudOp.textContent = pc < PROGRAM.length ? `NEXT: ${PROGRAM[pc].op}` : 'HALT: STORED 10';
    hudRegs.textContent = `R0:${r0} R1:${r1} ACC:${acc}`;
    hudStage.textContent = pc >= PROGRAM.length ? 'Cycle Complete' : `Step ${pc}/4`;
    hudStage.className = pc >= PROGRAM.length
      ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
      : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-mintPop';
  }

  function onStep() {
    if (pc >= PROGRAM.length) return;
    const instr = PROGRAM[pc];
    if (pc === 0) {
      r0 = 6;
      pulseTarget.set(-2.5, 1.35, 1.55);
    } else if (pc === 1) {
      r1 = 4;
      pulseTarget.set(0, 1.35, 1.55);
    } else if (pc === 2) {
      acc = r0 + r1;
      pulseTarget.set(2.5, 1.35, 1.55);
    } else if (pc === 3) {
      stored = acc;
      pulseTarget.set(2.6, 1.45, -1.5);
    }
    pc += 1;
    hintEl.textContent = `${instr.op} — ${instr.desc}`;
    SFX.tap();
    syncUI();

    if (pc === 4 && stored === 10 && !missionDone) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Silicon Commander');
      }
    }
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    pc = 0;
    r0 = 0;
    r1 = 0;
    acc = 0;
    stored = 0;
    pulseTarget.set(-2.6, 1.2, -1.5);
    hintEl.textContent = 'Tap Step CPU Cycle to execute Fetch-Decode-Execute';
    syncUI();
    reportLiveState();
  }

  stepBtn.addEventListener('click', onStep);
  rstBtn.addEventListener('click', onReset);
  syncUI();
  reportLiveState();

  const colIdle = new THREE.Color(0x334155);
  const colCyan = new THREE.Color(0x38bdf8);
  const colGold = new THREE.Color(0xfbbf24);
  const colMint = new THREE.Color(0x34d399);

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);

    pulseOrb.position.lerp(pulseTarget, smooth);
    pulseOrb.position.y += Math.sin(elapsed * 5) * 0.008;
    aluRing.rotation.z = elapsed * (pc === 3 ? 4.2 : 1.1);

    // Animate register height pillars
    const hR0 = Math.max(0.05, r0 * 0.16);
    const hR1 = Math.max(0.05, r1 * 0.16);
    const hAcc = Math.max(0.05, acc * 0.15);
    const hMem = Math.max(0.05, stored * 0.15);

    r0Bar.scale.y += (hR0 - r0Bar.scale.y) * smooth;
    r0Bar.position.y = 0.95 + r0Bar.scale.y * 0.5;
    r0Bar.visible = r0 > 0;

    r1Bar.scale.y += (hR1 - r1Bar.scale.y) * smooth;
    r1Bar.position.y = 0.95 + r1Bar.scale.y * 0.5;
    r1Bar.visible = r1 > 0;

    accBar.scale.y += (hAcc - accBar.scale.y) * smooth;
    accBar.position.y = 0.95 + accBar.scale.y * 0.5;
    accBar.visible = acc > 0;

    memBar.scale.y += (hMem - memBar.scale.y) * smooth;
    memBar.position.y = 1.05 + memBar.scale.y * 0.5;
    memBar.visible = stored > 0;

    r0Unit.mat.color.lerp(r0 > 0 ? colCyan : colIdle, smooth);
    r1Unit.mat.color.lerp(r1 > 0 ? colGold : colIdle, smooth);
    accUnit.mat.color.lerp(acc > 0 ? colMint : colIdle, smooth);
    outMemUnit.mat.color.lerp(stored > 0 ? colMint : colIdle, smooth);
    aluUnit.mat.emissiveIntensity = 0.35 + Math.sin(elapsed * 3.5) * 0.15;
  });

  function dispose() {
    stepBtn.removeEventListener('click', onStep);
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
