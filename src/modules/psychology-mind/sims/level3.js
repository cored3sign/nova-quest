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
    theta: 0.24,
    phi: 1.08,
    target: new THREE.Vector3(0, 1.0, 0),
    minRadius: 7,
    maxRadius: 23
  });

  // --- 7 Working Memory Pedestal Slots (Miller's 7±2 Capacity Arc) ---
  const SLOT_COUNT = 7;
  const slotPositions = [];
  const slotMats = [];

  for (let i = 0; i < SLOT_COUNT; i++) {
    const t = i / (SLOT_COUNT - 1);
    const angle = -0.95 + t * 1.9;
    const x = Math.sin(angle) * 4.4;
    const z = -Math.cos(angle) * 2.1 + 1.4;
    slotPositions.push(new THREE.Vector3(x, 0.25, z));

    const mat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      emissive: 0x10b981,
      emissiveIntensity: 0.15,
      roughness: 0.35,
      metalness: 0.25
    });
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.62, 0.24, 16), mat);
    pad.position.set(x, 0.12, z);
    scene.add(pad);
    slotMats.push(mat);
  }

  // Green capacity boundary arc
  const capArc = new THREE.Mesh(
    new THREE.TorusGeometry(4.5, 0.05, 8, 36, Math.PI * 0.72),
    new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 0.5
    })
  );
  capArc.rotation.x = Math.PI / 2;
  capArc.rotation.z = Math.PI * 0.14;
  capArc.position.set(0, 0.04, 1.4);
  scene.add(capArc);

  // Overflow Spill Zone (back red-coral tray for items > 7)
  const overflowTray = new THREE.Mesh(
    new THREE.BoxGeometry(6.8, 0.16, 1.8),
    new THREE.MeshStandardMaterial({
      color: 0x3f1d2e,
      emissive: 0xf43f5e,
      emissiveIntensity: 0.22,
      roughness: 0.6
    })
  );
  overflowTray.position.set(0, 0.08, 3.0);
  scene.add(overflowTray);

  // --- 12 Raw Information Cubes ---
  const ITEM_COUNT = 12;
  const itemMeshes = [];
  const itemMats = [];
  const itemTargets = [];
  const chunkColors = [0x38bdf8, 0x34d399, 0xfbbf24, 0xa78bfa];
  const chunkColorObjs = chunkColors.map((hex) => new THREE.Color(hex));

  for (let i = 0; i < ITEM_COUNT; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.32,
      roughness: 0.28,
      metalness: 0.22
    });
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), mat);
    cube.position.set((i - 5.5) * 0.8, 1.4, 0);
    scene.add(cube);
    itemMeshes.push(cube);
    itemMats.push(mat);
    itemTargets.push(new THREE.Vector3());
  }

  // Glowing Chunk Binding Rings (up to 4 rings when grouped)
  const binderRings = [];
  for (let i = 0; i < 4; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.045, 8, 24),
      new THREE.MeshStandardMaterial({
        color: chunkColors[i],
        emissive: chunkColors[i],
        emissiveIntensity: 0.7
      })
    );
    ring.rotation.x = Math.PI / 2;
    ring.visible = false;
    scene.add(ring);
    binderRings.push(ring);
  }

  // --- Simulation State ---
  let chunkSize = 1; // 1, 2, 3, or 4 (12 items / chunkSize = active chunks)
  let missionDone = false;

  const colOverflow = new THREE.Color(0xf43f5e);
  const colSafe = new THREE.Color(0x34d399);
  const colWarn = new THREE.Color(0xfbbf24);
  const colIdle = new THREE.Color(0x1e293b);

  function evaluateMemory() {
    const chunks = Math.ceil(ITEM_COUNT / chunkSize);
    const overflow = Math.max(0, chunks - SLOT_COUNT);
    const inGreenZone = chunks <= 5;
    const status = overflow > 0 ? 'Overload!' : chunks <= 5 ? 'Green Capacity' : 'Near Limit';
    return { chunks, overflow, inGreenZone, status };
  }

  function computeItemTargets() {
    const { chunks } = evaluateMemory();
    const startSlot = Math.max(0, Math.floor((SLOT_COUNT - Math.min(chunks, SLOT_COUNT)) / 2));

    for (let i = 0; i < ITEM_COUNT; i++) {
      const chunkIdx = Math.floor(i / chunkSize);
      const localIdx = i % chunkSize;

      if (chunkIdx < SLOT_COUNT) {
        const slotPos = slotPositions[Math.min(SLOT_COUNT - 1, startSlot + chunkIdx)];
        if (chunkSize === 1) {
          itemTargets[i].set(slotPos.x, 0.72, slotPos.z);
        } else {
          // Compact stack / cluster inside the slot
          const offsetX = chunkSize === 2 ? (localIdx - 0.5) * 0.44 : (localIdx - (chunkSize - 1) / 2) * 0.24;
          const offsetY = 0.62 + localIdx * 0.42;
          itemTargets[i].set(slotPos.x + offsetX * 0.45, offsetY, slotPos.z);
        }
      } else {
        // Overflow spill tray
        const spillIdx = chunkIdx - SLOT_COUNT;
        const sx = -2.4 + spillIdx * 1.15;
        itemTargets[i].set(sx, 0.55 + localIdx * 0.35, 3.0);
      }
    }
  }

  computeItemTargets();

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="load" class="px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono tabular-nums font-bold text-coralPop">Load: 12 / 7 Slots</span>
    <span data-hud="chunks" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-skyPop">12 Chunks × 1 item</span>
    <span data-hud="status" class="px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono font-bold text-coralPop">Overload!</span>
  `;
  const hudLoad = hudEl.querySelector('[data-hud="load"]');
  const hudChunks = hudEl.querySelector('[data-hud="chunks"]');
  const hudStatus = hudEl.querySelector('[data-hud="status"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="boxes" class="w-3.5 h-3.5"></i>Chunking Combiner (Items per Chunk)
          </span>
          <span data-ctrl="chkVal" class="font-mono tabular-nums font-bold text-skyPop">1 item/chunk</span>
        </div>
        <input data-ctrl="chkRng" type="range" min="1" max="4" step="1" value="1" aria-label="Items per Chunk" />
      </div>
      <div class="flex flex-wrap items-center gap-2 pt-0.5">
        <button type="button" data-ctrl="groupBtn" class="btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="combine" class="w-3.5 h-3.5"></i>
          <span>Group into 4 Chunks (3×4)</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
        <span>Working memory holds ~4–7 meaningful chunks</span>
        <span class="inline-flex items-center gap-1 text-mintPop font-semibold">
          <i data-lucide="check-circle" class="w-3 h-3"></i>Goal: Group 12 items into ≤4 chunks
        </span>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const chkRng = controlsEl.querySelector('[data-ctrl="chkRng"]');
  const chkVal = controlsEl.querySelector('[data-ctrl="chkVal"]');
  const groupBtn = controlsEl.querySelector('[data-ctrl="groupBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { chunks, overflow, status } = evaluateMemory();
    onLiveStateChange(
      `Psychology Lab 3 (Working Memory Bottleneck): 12 Raw Items grouped by ${chunkSize} per chunk -> ${chunks} active chunks across 7 slots (${overflow} overflow). Status: ${status}.`
    );
  }

  function applyChunkSize(val) {
    chunkSize = Math.max(1, Math.min(4, val));
    chkRng.value = String(chunkSize);
    chkVal.textContent = chunkSize === 1 ? '1 item/chunk' : `${chunkSize} items/chunk`;
    computeItemTargets();
    const { chunks, inGreenZone } = evaluateMemory();
    if (inGreenZone && chunks <= 4 && !missionDone) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Chunking Architect');
      }
    }
    reportLiveState();
  }

  function onChkInput(e) {
    SFX.tick();
    applyChunkSize(parseInt(e.target.value, 10));
  }

  function onGroupClick() {
    SFX.tap();
    applyChunkSize(3);
  }

  function onReset() {
    SFX.tap();
    applyChunkSize(1);
  }

  chkRng.addEventListener('input', onChkInput);
  groupBtn.addEventListener('click', onGroupClick);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let lastLoadStr = '';
  let lastChkStr = '';
  let lastStatStr = '';

  lab.startLoop((dt, elapsed) => {
    const { chunks, overflow, inGreenZone, status } = evaluateMemory();
    const smooth = 1 - Math.exp(-6.5 * dt);
    const startSlot = Math.max(0, Math.floor((SLOT_COUNT - Math.min(chunks, SLOT_COUNT)) / 2));

    // Animate 12 cubes smoothly into their slots or chunks
    for (let i = 0; i < ITEM_COUNT; i++) {
      const chunkIdx = Math.floor(i / chunkSize);
      const isSpilled = chunkIdx >= SLOT_COUNT;
      const cube = itemMeshes[i];
      const tgt = itemTargets[i];

      const bob = isSpilled
        ? Math.sin(elapsed * 6 + i) * 0.08
        : Math.sin(elapsed * 2.2 + chunkIdx * 0.9) * 0.06;

      cube.position.x += (tgt.x - cube.position.x) * smooth;
      cube.position.y += (tgt.y + bob - cube.position.y) * smooth;
      cube.position.z += (tgt.z - cube.position.z) * smooth;
      cube.rotation.y = elapsed * (isSpilled ? 2.4 : 0.7) + chunkIdx * 0.5;

      const desiredColor = isSpilled
        ? colOverflow
        : chunkSize >= 3
          ? chunkColorObjs[chunkIdx % chunkColorObjs.length]
          : colWarn;
      itemMats[i].color.lerp(desiredColor, smooth);
      itemMats[i].emissive.lerp(desiredColor, smooth);
      itemMats[i].emissiveIntensity = isSpilled ? 0.55 : 0.35;
    }

    // Slot pedestal glow
    for (let s = 0; s < SLOT_COUNT; s++) {
      const occupied = s >= startSlot && s < startSlot + Math.min(chunks, SLOT_COUNT);
      const targetCol = !occupied ? colIdle : overflow > 0 ? colOverflow : inGreenZone ? colSafe : colWarn;
      slotMats[s].color.lerp(targetCol, smooth);
      slotMats[s].emissive.lerp(targetCol, smooth);
      slotMats[s].emissiveIntensity += ((occupied ? 0.42 : 0.06) - slotMats[s].emissiveIntensity) * smooth;
    }

    // Chunk binding rings visible when chunks <= 4
    for (let r = 0; r < binderRings.length; r++) {
      const show = chunkSize >= 3 && r < chunks;
      binderRings[r].visible = show;
      if (show) {
        const sp = slotPositions[Math.min(SLOT_COUNT - 1, startSlot + r)];
        binderRings[r].position.set(sp.x, 1.05 + Math.sin(elapsed * 3 + r) * 0.08, sp.z);
        binderRings[r].rotation.z = elapsed * 1.5;
      }
    }

    // HUD updates
    const loadStr = `Load: ${chunks} / 7 Slots`;
    if (loadStr !== lastLoadStr) {
      lastLoadStr = loadStr;
      hudLoad.textContent = loadStr;
      hudLoad.className = inGreenZone
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
        : overflow > 0
          ? 'px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono tabular-nums font-bold text-coralPop'
          : 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/50 text-xs font-mono tabular-nums font-bold text-goldStar';
    }

    const chkStr = `${chunks} Chunks × ${chunkSize} item${chunkSize > 1 ? 's' : ''}`;
    if (chkStr !== lastChkStr) {
      lastChkStr = chkStr;
      hudChunks.textContent = chkStr;
    }

    if (status !== lastStatStr) {
      lastStatStr = status;
      hudStatus.textContent = status;
      hudStatus.className = inGreenZone
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
        : overflow > 0
          ? 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono font-bold text-coralPop'
          : 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/50 text-xs font-mono font-bold text-goldStar';
    }
  });

  function dispose() {
    chkRng.removeEventListener('input', onChkInput);
    groupBtn.removeEventListener('click', onGroupClick);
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
