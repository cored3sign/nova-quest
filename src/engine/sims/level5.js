import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../renderer3d.js';
import { SFX } from '../sfx.js';
import { refreshIcons } from '../../ui/icons.js';

const DRAG_MODES = [
  { key: 0, label: 'OFF', coeff: 0 },
  { key: 1, label: 'Low', coeff: 0.24 },
  { key: 2, label: 'High', coeff: 0.54 }
];

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.0,
    theta: 0.18,
    phi: 1.24,
    target: new THREE.Vector3(0, 3.0, 0),
    minRadius: 6,
    maxRadius: 22
  });

  // Physical constants (m = 2 kg, L = 2 m, g = 9.8 m/s^2)
  const MASS = 2.0;
  const L_PHYS = 2.0;
  const G = 9.8;
  const VISUAL_L = 3.8;
  const PIVOT_Y = 5.7;

  // --- Overhead Architectural Gantry Frame ---
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.65,
    roughness: 0.32
  });
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.6,
    roughness: 0.4
  });

  // Top crossbeam
  const topBeam = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.24, 0.34), frameMat);
  topBeam.position.set(0, 5.88, 0);
  scene.add(topBeam);

  // Twin side gantry columns + footplates
  for (let side = -1; side <= 1; side += 2) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.24, 5.85, 0.28), frameMat);
    col.position.set(side * 2.65, 2.92, 0);
    scene.add(col);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.16, 1.3), baseMat);
    foot.position.set(side * 2.65, 0.08, 0);
    scene.add(foot);
  }

  // Luminous pivot bearing hub
  const pivotHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.42, 14),
    new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.22,
      metalness: 0.8,
      roughness: 0.2
    })
  );
  pivotHub.rotation.x = Math.PI / 2;
  pivotHub.position.set(0, PIVOT_Y, 0);
  scene.add(pivotHub);

  // --- Glowing Reference Swing Arc & Bottom Nadir Marker ---
  const arcPts = [];
  const arcSteps = 44;
  const maxArcRad = (82 * Math.PI) / 180;
  for (let i = 0; i <= arcSteps; i++) {
    const a = -maxArcRad + (i / arcSteps) * (maxArcRad * 2);
    arcPts.push(new THREE.Vector3(Math.sin(a) * VISUAL_L, PIVOT_Y - Math.cos(a) * VISUAL_L, 0));
  }
  const refArc = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(arcPts),
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 })
  );
  scene.add(refArc);

  // Bottom lowest-point reference ring (PE = 0, KE = MAX)
  const nadirRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.03, 8, 24),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 })
  );
  nadirRing.rotation.x = Math.PI / 2;
  nadirRing.position.set(0, PIVOT_Y - VISUAL_L - 0.68, 0);
  scene.add(nadirRing);

  // --- Swinging Pendulum Assembly ---
  const pivotGroup = new THREE.Group();
  pivotGroup.position.set(0, PIVOT_Y, 0);
  scene.add(pivotGroup);

  const rod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, VISUAL_L, 10),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7, roughness: 0.25 })
  );
  rod.position.y = -VISUAL_L * 0.5;
  pivotGroup.add(rod);

  const bobMat = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0xa78bfa,
    emissiveIntensity: 0.52,
    roughness: 0.2,
    metalness: 0.25
  });
  const bob = new THREE.Mesh(new THREE.SphereGeometry(0.56, 20, 18), bobMat);
  bob.position.y = -VISUAL_L;
  pivotGroup.add(bob);

  const bobRingMat = new THREE.MeshBasicMaterial({
    color: 0xa78bfa,
    transparent: true,
    opacity: 0.72
  });
  const bobRing = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.036, 8, 28), bobRingMat);
  bobRing.rotation.x = Math.PI / 2;
  bobRing.position.y = -VISUAL_L;
  pivotGroup.add(bobRing);

  // Heat glow halo around bob (illuminates as mechanical energy converts to Heat under Air Drag)
  const heatHaloMat = new THREE.MeshBasicMaterial({
    color: 0xfb7185,
    transparent: true,
    opacity: 0
  });
  const heatHalo = new THREE.Mesh(new THREE.SphereGeometry(0.86, 16, 14), heatHaloMat);
  heatHalo.position.y = -VISUAL_L;
  heatHalo.visible = false;
  pivotGroup.add(heatHalo);

  const heatRingMat = new THREE.MeshBasicMaterial({
    color: 0xfb7185,
    transparent: true,
    opacity: 0
  });
  const heatRing = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.038, 8, 28), heatRingMat);
  heatRing.position.y = -VISUAL_L;
  heatRing.visible = false;
  pivotGroup.add(heatRing);

  // Physics & mission state
  let angDeg = 45;
  let dragIdx = 0; // 0: OFF, 1: Low, 2: High
  let theta = (angDeg * Math.PI) / 180;
  let omega = 0;
  let initE = MASS * G * L_PHYS * (1 - Math.cos(theta));
  let mechCap = initE; // Current mechanical energy budget (initE - thermalE)
  let thermalE = 0; // Irreversible accumulated thermal heat (2nd Law of Thermodynamics)
  let swingElapsed = 0;
  let missionArmed = false;
  let missionDone = false;

  const peColor = new THREE.Color(0xa78bfa);
  const keColor = new THREE.Color(0x38bdf8);
  const workColor = new THREE.Color();

  function resetPendulum(armMission) {
    theta = (angDeg * Math.PI) / 180;
    omega = 0;
    initE = Math.max(0.01, MASS * G * L_PHYS * (1 - Math.cos(theta)));
    mechCap = initE;
    thermalE = 0;
    swingElapsed = 0;
    pivotGroup.rotation.z = theta;
    if (armMission) {
      missionArmed = angDeg >= 60 && dragIdx > 0;
    } else {
      missionArmed = false;
    }
  }

  // Build static HUD pills
  hudEl.innerHTML = `
    <span data-hud="tot" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-white">E_total: 11.5 J</span>
    <span data-hud="ke" class="px-2 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-skyPop">KE: 0.0 J</span>
    <span data-hud="pe" class="px-2 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-violetPop">PE: 11.5 J</span>
    <span data-hud="heat" class="px-2 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-coralPop">Heat: 0.0 J</span>
  `;
  const hudTot = hudEl.querySelector('[data-hud="tot"]');
  const hudKe = hudEl.querySelector('[data-hud="ke"]');
  const hudPe = hudEl.querySelector('[data-hud="pe"]');
  const hudHeat = hudEl.querySelector('[data-hud="heat"]');

  // Build controls deck
  controlsEl.innerHTML = `
    <div class="grid grid-cols-2 gap-3 items-end">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-slate-300 font-semibold">Release Angle</span>
          <span data-ctrl="aVal" class="font-mono tabular-nums font-bold text-violetPop">45°</span>
        </div>
        <input data-ctrl="aRng" type="range" min="20" max="80" step="5" value="45" aria-label="Release Angle" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-slate-300 font-semibold inline-flex items-center gap-1"><i data-lucide="wind" class="w-3.5 h-3.5 text-coralPop"></i>Air Drag</span>
          <span data-ctrl="dVal" class="font-mono font-bold text-slate-400">OFF</span>
        </div>
        <div class="grid grid-cols-3 gap-1">
          ${DRAG_MODES.map(
            (m, i) => `
            <button type="button" data-drag="${i}" class="py-1.5 rounded-lg border text-[11px] font-mono font-bold transition ${
              i === 0
                ? 'bg-skyPop/20 border-skyPop/60 text-skyPop'
                : 'bg-night/70 border-white/10 text-slate-400 hover:text-white'
            }">${m.label}</button>`
          ).join('')}
        </div>
      </div>
    </div>

    <!-- Animated Conserved Energy Bars -->
    <div class="space-y-1.5 px-3 py-2.5 rounded-xl bg-night/75 border border-white/5">
      <div class="grid grid-cols-3 gap-2.5 text-[11px] font-mono tabular-nums">
        <div>
          <div class="flex justify-between text-skyPop font-semibold"><span>KE</span><span data-bar="keTxt">0.0 J</span></div>
          <div class="h-2 rounded-full bg-surface mt-1 overflow-hidden"><div data-bar="keFill" class="h-full bg-skyPop rounded-full" style="width:0%"></div></div>
        </div>
        <div>
          <div class="flex justify-between text-violetPop font-semibold"><span>PE</span><span data-bar="peTxt">11.5 J</span></div>
          <div class="h-2 rounded-full bg-surface mt-1 overflow-hidden"><div data-bar="peFill" class="h-full bg-violetPop rounded-full" style="width:100%"></div></div>
        </div>
        <div>
          <div class="flex justify-between text-coralPop font-semibold"><span>HEAT</span><span data-bar="thTxt">0.0 J</span></div>
          <div class="h-2 rounded-full bg-surface mt-1 overflow-hidden"><div data-bar="thFill" class="h-full bg-coralPop rounded-full" style="width:0%"></div></div>
        </div>
      </div>
      <div class="text-[10px] font-mono tabular-nums text-slate-400 text-center pt-0.5">
        <span data-bar="eqSum">KE + PE + Heat = 11.5 J (Conserved)</span>
      </div>
    </div>

    <button type="button" data-ctrl="relBtn" class="btn-game btn-violet w-full py-2.5 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-1.5">
      <i data-lucide="play" class="w-4 h-4"></i>
      <span>Release Pendulum</span>
    </button>
  `;
  refreshIcons(controlsEl);

  const aRng = controlsEl.querySelector('[data-ctrl="aRng"]');
  const aVal = controlsEl.querySelector('[data-ctrl="aVal"]');
  const dVal = controlsEl.querySelector('[data-ctrl="dVal"]');
  const dragBtns = Array.from(controlsEl.querySelectorAll('[data-drag]'));
  const relBtn = controlsEl.querySelector('[data-ctrl="relBtn"]');

  const keTxt = controlsEl.querySelector('[data-bar="keTxt"]');
  const peTxt = controlsEl.querySelector('[data-bar="peTxt"]');
  const thTxt = controlsEl.querySelector('[data-bar="thTxt"]');
  const keFill = controlsEl.querySelector('[data-bar="keFill"]');
  const peFill = controlsEl.querySelector('[data-bar="peFill"]');
  const thFill = controlsEl.querySelector('[data-bar="thFill"]');
  const eqSum = controlsEl.querySelector('[data-bar="eqSum"]');

  function syncDragButtons() {
    const mode = DRAG_MODES[dragIdx];
    dVal.textContent = mode.label;
    dVal.className = dragIdx > 0 ? 'font-mono font-bold text-coralPop' : 'font-mono font-bold text-slate-400';

    for (let i = 0; i < dragBtns.length; i++) {
      const active = i === dragIdx;
      dragBtns[i].className = active
        ? i > 0
          ? 'py-1.5 rounded-lg border text-[11px] font-mono font-bold transition bg-coralPop/20 border-coralPop/60 text-coralPop'
          : 'py-1.5 rounded-lg border text-[11px] font-mono font-bold transition bg-skyPop/20 border-skyPop/60 text-skyPop'
        : 'py-1.5 rounded-lg border text-[11px] font-mono font-bold transition bg-night/70 border-white/10 text-slate-400 hover:text-white';
    }
    updateReleasePromptGlow();
  }

  function updateReleasePromptGlow() {
    const readyToRelease = !missionDone && !missionArmed && angDeg >= 60 && dragIdx > 0;
    relBtn.className = readyToRelease
      ? 'btn-game btn-violet w-full py-2.5 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 ring-2 ring-goldStar/80'
      : 'btn-game btn-violet w-full py-2.5 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-1.5';
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const pe = MASS * G * L_PHYS * (1 - Math.cos(theta));
    const ke = 0.5 * MASS * Math.pow(omega * L_PHYS, 2);
    const heat = Math.max(thermalE, Math.max(0, initE - pe - ke));
    onLiveStateChange(
      `Level 5 Energy Pendulum (m=2 kg, L=2 m): Release Angle=${angDeg}°, Air Drag=${DRAG_MODES[dragIdx].label}, E_total=${initE.toFixed(1)} J (KE=${ke.toFixed(1)} J, PE=${pe.toFixed(1)} J, Heat=${heat.toFixed(1)} J).`
    );
  }

  function onAngleInput(e) {
    angDeg = parseInt(e.target.value, 10);
    aVal.textContent = `${angDeg}°`;
    SFX.tick();
    // Arm naturally on active swing if Air Drag is already ON and angle >= 60°
    resetPendulum(angDeg >= 60 && dragIdx > 0);
    updateReleasePromptGlow();
    reportLiveState();
  }

  const dragHandlers = [];
  for (let i = 0; i < dragBtns.length; i++) {
    const handler = () => {
      const prevDrag = dragIdx;
      dragIdx = i;
      SFX.tap();
      // When switching Air Drag OFF mid-swing, freeze remaining mechanical energy cap so accumulated Heat stays conserved
      if (prevDrag > 0 && dragIdx === 0) {
        const curPe = MASS * G * L_PHYS * (1 - Math.cos(theta));
        const curKe = 0.5 * MASS * Math.pow(omega * L_PHYS, 2);
        mechCap = Math.min(mechCap, Math.max(0, curPe + curKe));
        thermalE = Math.max(thermalE, Math.max(0, initE - mechCap));
      }
      // Allow mission arming on active swing when angle >= 60° and Air Drag is turned ON
      if (dragIdx > 0 && angDeg >= 60 && !missionDone && !missionArmed) {
        missionArmed = true;
        swingElapsed = 0;
      }
      syncDragButtons();
      reportLiveState();
    };
    dragBtns[i].addEventListener('click', handler);
    dragHandlers.push({ el: dragBtns[i], handler });
  }

  function onRelease() {
    SFX.launch();
    resetPendulum(true);
    updateReleasePromptGlow();
    reportLiveState();
  }

  aRng.addEventListener('input', onAngleInput);
  relBtn.addEventListener('click', onRelease);

  syncDragButtons();
  resetPendulum(false);
  reportLiveState();

  // Cached text strings to minimize DOM writes
  let lastTotStr = '';
  let lastKeStr = '';
  let lastPeStr = '';
  let lastThStr = '';
  let lastEqStr = '';

  lab.startLoop((dt, elapsed) => {
    const b = DRAG_MODES[dragIdx].coeff;

    // 4-substep RK2 Midpoint integrator for ultra-stable energy conservation
    const subSteps = 4;
    const h = dt / subSteps;
    for (let s = 0; s < subSteps; s++) {
      const a1 = -(G / L_PHYS) * Math.sin(theta) - b * omega;
      const thMid = theta + omega * (h * 0.5);
      const omMid = omega + a1 * (h * 0.5);
      const a2 = -(G / L_PHYS) * Math.sin(thMid) - b * omMid;
      theta += omMid * h;
      omega += a2 * h;
    }

    // 2nd Law of Thermodynamics energy accounting:
    // - With drag ON: mechanical energy decreases irreversibly into thermalE
    // - With drag OFF: KE + PE is conserved at frozen mechCap (never undoing generated Heat!)
    let pe = MASS * G * L_PHYS * (1 - Math.cos(theta));
    let ke = 0.5 * MASS * Math.pow(omega * L_PHYS, 2);
    if (b === 0) {
      const targetKe = Math.max(0, mechCap - pe);
      if (targetKe > 0.0001 && Math.abs(omega) > 0.02) {
        const idealSpeed = Math.sqrt((2 * targetKe) / MASS) / L_PHYS;
        omega = Math.sign(omega) * idealSpeed;
        ke = targetKe;
      } else if (pe > mechCap) {
        pe = mechCap;
        ke = 0;
      }
    } else {
      const eMech = pe + ke;
      if (eMech < mechCap) {
        mechCap = eMech;
      } else if (eMech > mechCap) {
        ke = Math.max(0, mechCap - pe);
      }
      thermalE = Math.max(thermalE, Math.max(0, initE - mechCap));
    }

    const totalE = Math.max(initE, 0.01);
    const heat = Math.max(0, Math.min(totalE, thermalE));

    pivotGroup.rotation.z = theta;

    // Smooth color morph: Violet (PE at peak) -> Cyan (KE at bottom)
    const keFrac = Math.max(0, Math.min(1, ke / totalE));
    const peFrac = Math.max(0, Math.min(1, pe / totalE));
    const heatFrac = Math.max(0, Math.min(1, heat / totalE));

    workColor.copy(peColor).lerp(keColor, keFrac);
    bobMat.color.copy(workColor);
    bobMat.emissive.copy(workColor);
    bobRingMat.color.copy(workColor);

    // Heat glow halo visibility & shimmer when Air Drag generates Heat
    if (heatFrac > 0.01) {
      heatHalo.visible = true;
      heatRing.visible = true;
      const heatAlpha = Math.min(0.42, 0.08 + heatFrac * 0.45);
      heatHaloMat.opacity = heatAlpha;
      heatRingMat.opacity = Math.min(0.85, 0.25 + heatFrac * 0.7);
      const pulse = 1 + Math.sin(elapsed * 7) * 0.06;
      heatHalo.scale.setScalar((0.92 + heatFrac * 0.28) * pulse);
      heatRing.rotation.z += 1.8 * dt;
    } else {
      heatHalo.visible = false;
      heatRing.visible = false;
    }

    // Star 1 Mission check: Angle >= 60°, Air Drag ON -> Heat grows noticeably
    if (missionArmed && !missionDone && dragIdx > 0) {
      swingElapsed += dt;
      if (heatFrac >= 0.08 || swingElapsed >= 1.5) {
        missionDone = true;
        SFX.correct();
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Energy Conservation Master');
        }
        reportLiveState();
      }
    }

    // Update animated energy bars
    keFill.style.width = `${(keFrac * 100).toFixed(1)}%`;
    peFill.style.width = `${(peFrac * 100).toFixed(1)}%`;
    thFill.style.width = `${(heatFrac * 100).toFixed(1)}%`;

    const totVal = totalE.toFixed(1);
    const totNum = Number(totVal);
    const keVal = Math.min(totNum, Number(ke.toFixed(1))).toFixed(1);
    let peVal;
    let thVal;
    if (thermalE < 0.005) {
      // Zero drag / zero heat: keep Heat strictly 0.0 J and ensure KE + PE = E_total
      peVal = Math.max(0, totNum - Number(keVal)).toFixed(1);
      thVal = '0.0';
    } else {
      let peNum = Number(pe.toFixed(1));
      if (Number(keVal) + peNum > totNum) {
        peNum = Math.max(0, totNum - Number(keVal));
      }
      peVal = peNum.toFixed(1);
      thVal = Math.max(0, totNum - Number(keVal) - Number(peVal)).toFixed(1);
    }

    if (totVal !== lastTotStr) {
      lastTotStr = totVal;
      hudTot.textContent = `E_total: ${totVal} J`;
    }
    if (keVal !== lastKeStr) {
      lastKeStr = keVal;
      hudKe.textContent = `KE: ${keVal} J`;
      keTxt.textContent = `${keVal} J`;
    }
    if (peVal !== lastPeStr) {
      lastPeStr = peVal;
      hudPe.textContent = `PE: ${peVal} J`;
      peTxt.textContent = `${peVal} J`;
    }
    if (thVal !== lastThStr) {
      lastThStr = thVal;
      hudHeat.textContent = `Heat: ${thVal} J`;
      thTxt.textContent = `${thVal} J`;
    }

    const eqStr = `${keVal} + ${peVal} + ${thVal} = ${totVal} J (Conserved)`;
    if (eqStr !== lastEqStr) {
      lastEqStr = eqStr;
      eqSum.textContent = eqStr;
    }
  });

  function dispose() {
    aRng.removeEventListener('input', onAngleInput);
    relBtn.removeEventListener('click', onRelease);
    for (let i = 0; i < dragHandlers.length; i++) {
      dragHandlers[i].el.removeEventListener('click', dragHandlers[i].handler);
    }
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
