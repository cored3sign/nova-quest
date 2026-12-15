import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 11.4,
    theta: 0.24,
    phi: 1.08,
    target: new THREE.Vector3(0, 0.7, 0),
    minRadius: 6.5,
    maxRadius: 20
  });

  // --- Floor Grid & Circuit Board Base ---
  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  const pcbMat = new THREE.MeshStandardMaterial({
    color: 0x0f2942,
    emissive: 0x082f49,
    emissiveIntensity: 0.22,
    roughness: 0.45,
    metalness: 0.35
  });
  const pcbBoard = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.28, 5.2), pcbMat);
  pcbBoard.position.set(0, 0.14, 0);
  scene.add(pcbBoard);

  // --- 4-Bit Switch Assemblies (8, 4, 2, 1) ---
  const bitValues = [8, 4, 2, 1];
  const bitX = [-2.55, -0.85, 0.85, 2.55];
  const bits = [0, 0, 0, 0];

  const switchGroups = [];
  const ledMats = [];
  const traceMats = [];
  const leverPivots = [];

  const colOff = new THREE.Color(0x334155);
  const colCyan = new THREE.Color(0x38bdf8);
  const colMint = new THREE.Color(0x34d399);
  const colAmber = new THREE.Color(0xfbbf24);
  const colDarkEm = new THREE.Color(0x0f172a);
  const colCyanEm = new THREE.Color(0x0284c7);
  const colMintEm = new THREE.Color(0x059669);

  const housingMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.4,
    metalness: 0.5
  });

  for (let i = 0; i < 4; i++) {
    const x = bitX[i];
    const g = new THREE.Group();
    g.position.set(x, 0.28, 1.45);
    scene.add(g);
    switchGroups.push(g);

    const housing = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.28, 1.35), housingMat);
    housing.position.y = 0.14;
    g.add(housing);

    const pivot = new THREE.Group();
    pivot.position.set(0, 0.28, 0.12);
    g.add(pivot);
    leverPivots.push(pivot);

    const leverStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.1, 0.62, 10),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.6 })
    );
    leverStem.position.y = 0.31;
    pivot.add(leverStem);

    const ledMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      emissive: 0x0f172a,
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.3
    });
    ledMats.push(ledMat);

    const leverCap = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), ledMat);
    leverCap.position.y = 0.65;
    pivot.add(leverCap);

    // Status LED pill on front of switch
    const frontLed = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.14, 0.18), ledMat);
    frontLed.position.set(0, 0.18, -0.52);
    g.add(frontLed);

    // Circuit trace from switch back to XOR Gate housing
    const traceMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      emissive: 0x0f172a,
      emissiveIntensity: 0.4,
      roughness: 0.35,
      metalness: 0.5
    });
    traceMats.push(traceMat);

    const traceZ = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 1.55), traceMat);
    traceZ.position.set(x, 0.31, 0.05);
    scene.add(traceZ);

    // Horizontal bus segment connecting outer traces into central XOR gate
    if (Math.abs(x) > 0.1) {
      const busLen = Math.abs(x);
      const busX = x * 0.5;
      const traceX = new THREE.Mesh(new THREE.BoxGeometry(busLen, 0.06, 0.14), traceMat);
      traceX.position.set(busX, 0.31, -0.72);
      scene.add(traceX);
    }
  }

  // --- Central XOR Logic Gate Block & Output Orb ---
  const gateMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    emissive: 0x1e3a8a,
    emissiveIntensity: 0.3,
    roughness: 0.3,
    metalness: 0.5
  });
  const gateHousing = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.55, 1.1), gateMat);
  gateHousing.position.set(0, 0.55, -0.85);
  scene.add(gateHousing);

  const gateRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.45, 0.07, 10, 20),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.5,
      roughness: 0.25
    })
  );
  gateRing.rotation.x = Math.PI * 0.5;
  gateRing.position.set(0, 0.86, -0.85);
  scene.add(gateRing);

  const outTraceMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    emissive: 0x0f172a,
    emissiveIntensity: 0.45,
    roughness: 0.3
  });
  const outTrace = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.9), outTraceMat);
  outTrace.position.set(0, 0.32, -1.65);
  scene.add(outTrace);

  const orbPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 0.3, 18), housingMat);
  orbPedestal.position.set(0, 0.42, -2.05);
  scene.add(orbPedestal);

  const orbMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    emissive: 0x0f172a,
    emissiveIntensity: 0.5,
    roughness: 0.2,
    metalness: 0.25
  });
  const outputOrb = new THREE.Mesh(new THREE.SphereGeometry(0.54, 16, 12), orbMat);
  outputOrb.position.set(0, 1.25, -2.05);
  scene.add(outputOrb);

  // --- State & Logic ---
  let missionDone = false;

  function getDecimal() {
    return bits[0] * 8 + bits[1] * 4 + bits[2] * 2 + bits[3] * 1;
  }

  function getBinaryStr() {
    return `${bits[0]}${bits[1]}${bits[2]}${bits[3]}`;
  }

  function getXorPass() {
    // Upper nibble XOR (bit8 ^ bit4) AND lower nibble XOR (bit2 ^ bit1)
    const upperXor = bits[0] ^ bits[1];
    const lowerXor = bits[2] ^ bits[3];
    return upperXor === 1 && lowerXor === 1;
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="bin" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">0000₂ = 0</span>
    <span data-hud="xor" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">XOR: LOW</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-goldStar">Target: 10 (1010₂)</span>
  `;
  const hudBin = hudEl.querySelector('[data-hud="bin"]');
  const hudXor = hudEl.querySelector('[data-hud="xor"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-4 gap-2">
        <button type="button" data-bit="0" class="btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10">
          <div class="text-[10px] text-slate-400">BIT 8</div>
          <div data-bit-val="0" class="text-sm font-mono text-skyPop">0</div>
        </button>
        <button type="button" data-bit="1" class="btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10">
          <div class="text-[10px] text-slate-400">BIT 4</div>
          <div data-bit-val="1" class="text-sm font-mono text-skyPop">0</div>
        </button>
        <button type="button" data-bit="2" class="btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10">
          <div class="text-[10px] text-slate-400">BIT 2</div>
          <div data-bit-val="2" class="text-sm font-mono text-skyPop">0</div>
        </button>
        <button type="button" data-bit="3" class="btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10">
          <div class="text-[10px] text-slate-400">BIT 1</div>
          <div data-bit-val="3" class="text-sm font-mono text-skyPop">0</div>
        </button>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Toggle switches to sum 8+4+2+1 to decimal 10</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const bitBtns = [0, 1, 2, 3].map((i) => controlsEl.querySelector(`[data-bit="${i}"]`));
  const bitValEls = [0, 1, 2, 3].map((i) => controlsEl.querySelector(`[data-bit-val="${i}"]`));
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `CS Level 1 (Binary & Logic Gates): Binary=${getBinaryStr()}, Decimal=${getDecimal()}, XORGate=${getXorPass() ? 'PASS' : 'LOW'}.`
    );
  }

  function syncButtons() {
    for (let i = 0; i < 4; i++) {
      const on = bits[i] === 1;
      bitValEls[i].textContent = on ? '1' : '0';
      bitBtns[i].className = on
        ? 'btn-game btn-cyan py-2 px-2 rounded-xl text-xs font-display font-bold border border-skyPop/60'
        : 'btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-white/10';
    }
    const dec = getDecimal();
    const xorOk = getXorPass();
    if (dec === 10 && xorOk) {
      hintEl.textContent = '1010₂ = 10 & XOR Gate HIGH — Circuit unlocked!';
    } else if (xorOk) {
      hintEl.textContent = `XOR Gate HIGH, but decimal is ${dec} — aim for 10!`;
    } else {
      hintEl.textContent = `Decimal = ${dec}. Flip bits 8 and 2 to build 1010₂ = 10.`;
    }
  }

  function toggleBit(idx) {
    bits[idx] = bits[idx] === 1 ? 0 : 1;
    SFX.tap();
    syncButtons();
    if (getDecimal() === 10 && getXorPass() && !missionDone) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Logic Architect');
      }
    }
    reportLiveState();
  }

  const bitHandlers = [0, 1, 2, 3].map((i) => () => toggleBit(i));
  for (let i = 0; i < 4; i++) {
    bitBtns[i].addEventListener('click', bitHandlers[i]);
  }

  function onReset() {
    SFX.tap();
    for (let i = 0; i < 4; i++) bits[i] = 0;
    syncButtons();
    reportLiveState();
  }
  rstBtn.addEventListener('click', onReset);

  syncButtons();
  reportLiveState();

  let lastBinStr = '';
  let lastXorStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-10 * dt);
    const dec = getDecimal();
    const xorOk = getXorPass();
    const solved = dec === 10 && xorOk;

    for (let i = 0; i < 4; i++) {
      const on = bits[i] === 1;
      const targetAngle = on ? -0.46 : 0.46;
      leverPivots[i].rotation.x += (targetAngle - leverPivots[i].rotation.x) * smooth;
      ledMats[i].color.lerp(on ? (solved ? colMint : colCyan) : colOff, smooth);
      ledMats[i].emissive.lerp(on ? (solved ? colMintEm : colCyanEm) : colDarkEm, smooth);
      traceMats[i].color.lerp(on ? (solved ? colMint : colCyan) : colOff, smooth);
      traceMats[i].emissive.lerp(on ? (solved ? colMintEm : colCyanEm) : colDarkEm, smooth);
    }

    gateRing.rotation.z = elapsed * (xorOk ? 1.8 : 0.4);
    outTraceMat.color.lerp(solved ? colMint : xorOk ? colAmber : colOff, smooth);
    outTraceMat.emissive.lerp(solved ? colMintEm : colDarkEm, smooth);

    orbMat.color.lerp(solved ? colMint : xorOk ? colAmber : colOff, smooth);
    orbMat.emissive.lerp(solved ? colMintEm : xorOk ? colCyanEm : colDarkEm, smooth);
    const orbScale = solved ? 1.12 + Math.sin(elapsed * 5) * 0.08 : xorOk ? 1.03 : 0.95;
    outputOrb.scale.setScalar(outputOrb.scale.x + (orbScale - outputOrb.scale.x) * smooth);
    outputOrb.position.y = 1.25 + Math.sin(elapsed * 2.5) * 0.06;

    const binStr = `${getBinaryStr()}₂ = ${dec}`;
    if (binStr !== lastBinStr) {
      lastBinStr = binStr;
      hudBin.textContent = binStr;
    }

    const xorStr = solved ? 'XOR: PASS' : xorOk ? 'XOR: HIGH' : 'XOR: LOW';
    if (xorStr !== lastXorStr) {
      lastXorStr = xorStr;
      hudXor.textContent = xorStr;
      hudXor.className = solved
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : xorOk
          ? 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/50 text-xs font-mono font-bold text-goldStar'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';
      hudGoal.textContent = solved ? 'Circuit Solved!' : 'Target: 10 (1010₂)';
    }
  });

  function dispose() {
    for (let i = 0; i < 4; i++) {
      bitBtns[i].removeEventListener('click', bitHandlers[i]);
    }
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
