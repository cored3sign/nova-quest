import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../renderer3d.js';
import { SFX } from '../sfx.js';
import { refreshIcons } from '../../ui/icons.js';

const TABLE_Y = 0.24;
const TABLE_H = 0.34;
const TABLE_TOP_Y = TABLE_Y + TABLE_H * 0.5;
const LOOP_Y = 0.96;
const HALF_X = 3.8;
const HALF_Z = 2.2;
const SEG_W = HALF_X * 2; // 7.6
const SEG_D = HALF_Z * 2; // 4.4
const PERIMETER = 2 * (SEG_W + SEG_D); // 24.0
const ELECTRON_COUNT = 24;
const INIT_V = 12;
const INIT_R = 12;

function sampleLoopPoint(s, out) {
  let d = s % PERIMETER;
  if (d < 0) d += PERIMETER;
  if (d < SEG_W) {
    out.set(-HALF_X + d, LOOP_Y, HALF_Z);
  } else if (d < SEG_W + SEG_D) {
    out.set(HALF_X, LOOP_Y, HALF_Z - (d - SEG_W));
  } else if (d < SEG_W * 2 + SEG_D) {
    out.set(HALF_X - (d - SEG_W - SEG_D), LOOP_Y, -HALF_Z);
  } else {
    out.set(-HALF_X, LOOP_Y, -HALF_Z + (d - SEG_W * 2 - SEG_D));
  }
}

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.0,
    theta: 0.34,
    phi: 1.0,
    target: new THREE.Vector3(0, 0.72, 0),
    minRadius: 7.0,
    maxRadius: 20.0,
    minPhi: 0.32,
    maxPhi: 1.44
  });

  // --- Elevated Dark Electronics Lab Table ---
  const tableGroup = new THREE.Group();
  scene.add(tableGroup);

  const tableTop = new THREE.Mesh(
    new THREE.BoxGeometry(11.4, TABLE_H, 7.2),
    new THREE.MeshStandardMaterial({ color: 0x131B33, roughness: 0.55, metalness: 0.35 })
  );
  tableTop.position.y = TABLE_Y;
  tableGroup.add(tableTop);

  // Crisp glowing circuit board border around tabletop
  const borderPts = [
    -5.45, TABLE_TOP_Y + 0.015, -3.35,  5.45, TABLE_TOP_Y + 0.015, -3.35,
     5.45, TABLE_TOP_Y + 0.015, -3.35,  5.45, TABLE_TOP_Y + 0.015,  3.35,
     5.45, TABLE_TOP_Y + 0.015,  3.35, -5.45, TABLE_TOP_Y + 0.015,  3.35,
    -5.45, TABLE_TOP_Y + 0.015,  3.35, -5.45, TABLE_TOP_Y + 0.015, -3.35
  ];
  const borderGeo = new THREE.BufferGeometry();
  borderGeo.setAttribute('position', new THREE.Float32BufferAttribute(borderPts, 3));
  tableGroup.add(
    new THREE.LineSegments(
      borderGeo,
      new THREE.LineBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.36 })
    )
  );

  // Corner insulated standoffs supporting the loop rails
  const standoffGeo = new THREE.CylinderGeometry(0.11, 0.14, LOOP_Y - TABLE_TOP_Y, 10);
  const standoffMat = new THREE.MeshStandardMaterial({ color: 0x1E2949, roughness: 0.5, metalness: 0.3 });
  const cornerGeo = new THREE.SphereGeometry(0.17, 12, 10);
  const cornerMat = new THREE.MeshStandardMaterial({
    color: 0xF59E0B,
    emissive: 0xD97706,
    emissiveIntensity: 0.3,
    roughness: 0.3,
    metalness: 0.5
  });

  [
    [-HALF_X, -HALF_Z],
    [HALF_X, -HALF_Z],
    [HALF_X, HALF_Z],
    [-HALF_X, HALF_Z]
  ].forEach(([cx, cz]) => {
    const post = new THREE.Mesh(standoffGeo, standoffMat);
    post.position.set(cx, TABLE_TOP_Y + (LOOP_Y - TABLE_TOP_Y) * 0.5, cz);
    const node = new THREE.Mesh(cornerGeo, cornerMat);
    node.position.set(cx, LOOP_Y, cz);
    tableGroup.add(post, node);
  });

  // --- Copper/Glass Wire Rails ---
  const wireMat = new THREE.MeshStandardMaterial({
    color: 0xD97706,
    emissive: 0x38BDF8,
    emissiveIntensity: 0.16,
    roughness: 0.32,
    metalness: 0.55
  });

  const horizRailGeo = new THREE.CylinderGeometry(0.08, 0.08, SEG_W, 10);
  horizRailGeo.rotateZ(Math.PI * 0.5);
  const topRail = new THREE.Mesh(horizRailGeo, wireMat);
  topRail.position.set(0, LOOP_Y, -HALF_Z);
  const bottomRail = new THREE.Mesh(horizRailGeo, wireMat);
  bottomRail.position.set(0, LOOP_Y, HALF_Z);

  const sideRailGeo = new THREE.CylinderGeometry(0.08, 0.08, SEG_D, 10);
  sideRailGeo.rotateX(Math.PI * 0.5);
  const leftRail = new THREE.Mesh(sideRailGeo, wireMat);
  leftRail.position.set(-HALF_X, LOOP_Y, 0);
  const rightRail = new THREE.Mesh(sideRailGeo, wireMat);
  rightRail.position.set(HALF_X, LOOP_Y, 0);
  scene.add(topRail, bottomRail, leftRail, rightRail);

  // --- Left Side: Glowing Battery Cylinder Stack (+ at -Z, - at +Z) ---
  const batteryGroup = new THREE.Group();
  batteryGroup.position.set(-HALF_X, LOOP_Y, 0);
  scene.add(batteryGroup);

  const batBodyGeo = new THREE.CylinderGeometry(0.5, 0.5, 2.25, 16);
  batBodyGeo.rotateX(Math.PI * 0.5);
  const batBody = new THREE.Mesh(
    batBodyGeo,
    new THREE.MeshStandardMaterial({ color: 0x1E2949, roughness: 0.38, metalness: 0.55 })
  );
  batteryGroup.add(batBody);

  // Gold Positive (+) Terminal Cap at -Z end
  const posCapGeo = new THREE.CylinderGeometry(0.28, 0.34, 0.28, 12);
  posCapGeo.rotateX(Math.PI * 0.5);
  const posCap = new THREE.Mesh(
    posCapGeo,
    new THREE.MeshStandardMaterial({
      color: 0xFBBF24,
      emissive: 0xF59E0B,
      emissiveIntensity: 0.6,
      roughness: 0.25
    })
  );
  posCap.position.z = -1.24;
  batteryGroup.add(posCap);

  // 3D '+' symbol floating cleanly above the + end
  const plusMat = new THREE.MeshBasicMaterial({ color: 0xFBBF24 });
  const plusA = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.07, 0.07), plusMat);
  const plusB = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.32), plusMat);
  plusA.position.set(0, 0.68, -1.24);
  plusB.position.set(0, 0.68, -1.24);
  batteryGroup.add(plusA, plusB);

  // Cyan Negative (-) Terminal Cap at +Z end
  const negCapGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.22, 12);
  negCapGeo.rotateX(Math.PI * 0.5);
  const negCap = new THREE.Mesh(
    negCapGeo,
    new THREE.MeshStandardMaterial({
      color: 0x38BDF8,
      emissive: 0x0EA5E9,
      emissiveIntensity: 0.55,
      roughness: 0.25
    })
  );
  negCap.position.z = 1.22;
  batteryGroup.add(negCap);

  // 3D '-' symbol above the - end
  const minusBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.07, 0.07),
    new THREE.MeshBasicMaterial({ color: 0x38BDF8 })
  );
  minusBar.position.set(0, 0.68, 1.22);
  batteryGroup.add(minusBar);

  // 4 Voltage charge rings wrapping the battery body
  const batRings = [];
  const batRingGeo = new THREE.TorusGeometry(0.54, 0.04, 10, 26);
  for (let i = 0; i < 4; i++) {
    const rMat = new THREE.MeshBasicMaterial({
      color: i < 2 ? 0xFBBF24 : 0x38BDF8,
      transparent: true,
      opacity: 0.85
    });
    const ring = new THREE.Mesh(batRingGeo, rMat);
    ring.position.z = -0.66 + i * 0.44;
    batteryGroup.add(ring);
    batRings.push(ring);
  }

  // --- Right Side: Coiled Thermal Resistor Cylinder ---
  const resistorGroup = new THREE.Group();
  resistorGroup.position.set(HALF_X, LOOP_Y, 0);
  scene.add(resistorGroup);

  const resCoreGeo = new THREE.CylinderGeometry(0.33, 0.33, 2.3, 14);
  resCoreGeo.rotateX(Math.PI * 0.5);
  const resCoreMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    emissive: 0xF59E0B,
    emissiveIntensity: 0.15,
    roughness: 0.5,
    metalness: 0.25
  });
  resistorGroup.add(new THREE.Mesh(resCoreGeo, resCoreMat));

  // 6 glowing resistor coils along the cylinder
  const coilGeo = new THREE.TorusGeometry(0.41, 0.06, 10, 24);
  const coilMat = new THREE.MeshStandardMaterial({
    color: 0xF59E0B,
    emissive: 0xF59E0B,
    emissiveIntensity: 0.3,
    roughness: 0.3,
    metalness: 0.45
  });
  for (let i = 0; i < 6; i++) {
    const coil = new THREE.Mesh(coilGeo, coilMat);
    coil.position.z = -0.88 + (i / 5) * 1.76;
    resistorGroup.add(coil);
  }

  // Overheat warning halo ring around resistor
  const overheatMat = new THREE.MeshBasicMaterial({
    color: 0xFB7185,
    transparent: true,
    opacity: 0
  });
  const overheatHalo = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.045, 10, 28), overheatMat);
  overheatHalo.rotation.x = Math.PI * 0.5;
  overheatHalo.visible = false;
  resistorGroup.add(overheatHalo);

  // --- Center Tabletop 3D Ammeter Gauge ---
  const gaugeGroup = new THREE.Group();
  gaugeGroup.position.set(0, TABLE_TOP_Y + 0.08, 0);
  scene.add(gaugeGroup);

  const gaugeBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 1.04, 0.14, 20),
    new THREE.MeshStandardMaterial({ color: 0x1B2442, roughness: 0.4, metalness: 0.4 })
  );
  gaugeGroup.add(gaugeBase);

  const gaugeRimMat = new THREE.MeshBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.8 });
  const gaugeRim = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.04, 10, 32), gaugeRimMat);
  gaugeRim.rotation.x = Math.PI * 0.5;
  gaugeRim.position.y = 0.08;
  gaugeGroup.add(gaugeRim);

  // Pivoting ammeter needle
  const needlePivot = new THREE.Group();
  needlePivot.position.y = 0.11;
  const needleMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.04, 0.72),
    new THREE.MeshBasicMaterial({ color: 0x38BDF8 })
  );
  needleMesh.position.z = -0.28;
  needlePivot.add(needleMesh);
  gaugeGroup.add(needlePivot);

  // --- 24 Animated Cyan Electron Spheres ---
  const electronGeo = new THREE.SphereGeometry(0.145, 10, 8);
  const electronMat = new THREE.MeshStandardMaterial({
    color: 0x38BDF8,
    emissive: 0x38BDF8,
    emissiveIntensity: 0.75,
    roughness: 0.2
  });
  const electrons = [];
  for (let i = 0; i < ELECTRON_COUNT; i++) {
    const e = new THREE.Mesh(electronGeo, electronMat);
    scene.add(e);
    electrons.push(e);
  }

  // --- Simulation State ---
  let voltage = INIT_V;
  let resistance = INIT_R;
  let loopPhase = 0;
  let clock = 0;
  let targetHold = 0;
  let missionDone = false;
  let disposed = false;

  const tmpPos = new THREE.Vector3();
  const colCool = new THREE.Color(0xF59E0B);
  const colHot = new THREE.Color(0xFB7185);
  const colOver = new THREE.Color(0xEF4444);

  // --- HUD Telemetry ---
  hudEl.innerHTML = `
    <span data-hud="i" class="px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/35 text-xs font-mono tabular-nums font-bold text-skyPop">I: 1.00 A</span>
    <span data-hud="p" class="px-2.5 py-1 rounded-lg bg-night/85 border border-goldStar/35 text-xs font-mono tabular-nums font-bold text-goldStar">P: 12.0 W</span>
    <span data-hud="status" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/15 text-xs font-mono font-bold text-slate-200">Safe</span>
  `;
  const hudI = hudEl.querySelector('[data-hud="i"]');
  const hudP = hudEl.querySelector('[data-hud="p"]');
  const hudStatus = hudEl.querySelector('[data-hud="status"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex items-center justify-between text-xs mb-1">
          <span class="text-goldStar font-semibold flex items-center gap-1.5">
            <i data-lucide="battery-charging" class="w-3.5 h-3.5"></i>
            <span>Battery Voltage (V)</span>
          </span>
          <span data-ctrl="vVal" class="font-mono tabular-nums font-bold text-goldStar">${voltage} V</span>
        </div>
        <input data-ctrl="vRange" type="range" min="2" max="24" step="1" value="${voltage}" aria-label="Battery Voltage" />
      </div>

      <div>
        <div class="flex items-center justify-between text-xs mb-1">
          <span class="text-coralPop font-semibold flex items-center gap-1.5">
            <i data-lucide="flame" class="w-3.5 h-3.5"></i>
            <span>Resistance (R)</span>
          </span>
          <span data-ctrl="rVal" class="font-mono tabular-nums font-bold text-coralPop">${resistance} Ω</span>
        </div>
        <input data-ctrl="rRange" type="range" min="2" max="20" step="1" value="${resistance}" aria-label="Resistance" />
      </div>

      <div class="flex items-center justify-between gap-2 pt-0.5">
        <div class="px-2.5 py-1.5 rounded-xl bg-night/60 border border-white/10 text-[11px] font-mono tabular-nums text-slate-300 flex items-center gap-1.5">
          <i data-lucide="target" class="w-3.5 h-3.5 text-mintPop shrink-0"></i>
          <span>Target: <strong class="text-mintPop">I = 2.0 A</strong> (Safe &le; 4.0 A)</span>
        </div>
        <button type="button" data-ctrl="reset" class="btn-game btn-slate px-3.5 py-2 rounded-xl font-display font-bold text-xs flex items-center gap-1.5 shrink-0">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
          <span>Reset</span>
        </button>
      </div>
      <div class="text-[10px] font-mono text-slate-400 leading-snug">
        <span class="text-skyPop font-semibold">e⁻ flow (− → +):</span> Cyan spheres show physical electron motion, opposite conventional (+ → −) diagram arrows.
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const vRange = controlsEl.querySelector('[data-ctrl="vRange"]');
  const vValEl = controlsEl.querySelector('[data-ctrl="vVal"]');
  const rRange = controlsEl.querySelector('[data-ctrl="rRange"]');
  const rValEl = controlsEl.querySelector('[data-ctrl="rVal"]');
  const resetBtn = controlsEl.querySelector('[data-ctrl="reset"]');

  function getCircuitMetrics() {
    const current = voltage / resistance;
    const power = voltage * current;
    const isOverheat = current > 4.0;
    const isTarget = current >= 1.85 && current <= 2.15;
    return { current, power, isOverheat, isTarget };
  }

  function emitLiveState() {
    if (disposed || !onLiveStateChange) return;
    const { current, power, isOverheat, isTarget } = getCircuitMetrics();
    const status = isOverheat ? 'Overheat (> 4.0 A)' : isTarget ? 'Target 2.0 A Hit' : 'Safe';
    onLiveStateChange(
      `Circuit Lab (Ohm's Law): V=${voltage} V, R=${resistance} Ω, Current I=${current.toFixed(2)} A, Power P=${power.toFixed(1)} W, Status=${status}.`
    );
  }

  function syncCircuitState() {
    const { current, power, isOverheat, isTarget } = getCircuitMetrics();

    vValEl.textContent = `${voltage} V`;
    rValEl.textContent = `${resistance} Ω`;

    if (hudI) {
      hudI.textContent = `I: ${current.toFixed(2)} A`;
      hudI.className = isOverheat
        ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-coralPop/50 text-xs font-mono tabular-nums font-bold text-coralPop'
        : isTarget
        ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-mintPop/55 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/35 text-xs font-mono tabular-nums font-bold text-skyPop';
    }
    if (hudP) {
      hudP.textContent = `P: ${power.toFixed(1)} W`;
    }
    if (hudStatus) {
      if (isOverheat) {
        hudStatus.textContent = 'Overheat > 4.0 A!';
        hudStatus.className = 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/60 text-xs font-mono font-bold text-coralPop';
      } else if (isTarget) {
        hudStatus.textContent = 'Target Hit!';
        hudStatus.className = 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
      } else {
        hudStatus.textContent = 'Safe';
        hudStatus.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/15 text-xs font-mono font-bold text-slate-200';
      }
    }

    // Battery ring charge visual scales with Voltage (2..24V)
    const vNorm = (voltage - 2) / 22;
    for (let i = 0; i < batRings.length; i++) {
      const thresh = i / batRings.length;
      batRings[i].material.opacity = vNorm >= thresh ? 0.95 : 0.18;
    }

    // Resistor thermal glow scales smoothly with electrical Power P = V * I
    const heatNorm = Math.min(1, power / 72);
    if (isOverheat) {
      coilMat.color.copy(colOver);
      coilMat.emissive.copy(colOver);
      coilMat.emissiveIntensity = 1.05;
      resCoreMat.emissive.copy(colOver);
      resCoreMat.emissiveIntensity = 0.65;
    } else {
      coilMat.color.copy(colCool).lerp(colHot, heatNorm);
      coilMat.emissive.copy(colCool).lerp(colHot, heatNorm);
      coilMat.emissiveIntensity = 0.22 + heatNorm * 0.78;
      resCoreMat.emissive.copy(colCool).lerp(colHot, heatNorm);
      resCoreMat.emissiveIntensity = 0.1 + heatNorm * 0.45;
    }

    // Wire & electron tint reflects circuit state
    wireMat.emissiveIntensity = 0.12 + Math.min(0.45, current * 0.09);
    if (isOverheat) {
      electronMat.color.setHex(0xFCA5A5);
      electronMat.emissive.setHex(0xFB7185);
      gaugeRimMat.color.setHex(0xFB7185);
      needleMesh.material.color.setHex(0xFB7185);
    } else if (isTarget) {
      electronMat.color.setHex(0x34D399);
      electronMat.emissive.setHex(0x34D399);
      gaugeRimMat.color.setHex(0x34D399);
      needleMesh.material.color.setHex(0x34D399);
    } else {
      electronMat.color.setHex(0x38BDF8);
      electronMat.emissive.setHex(0x38BDF8);
      gaugeRimMat.color.setHex(0x38BDF8);
      needleMesh.material.color.setHex(0x38BDF8);
    }
  }

  vRange.oninput = (ev) => {
    voltage = parseInt(ev.target.value, 10);
    SFX.tick();
    syncCircuitState();
    emitLiveState();
  };

  rRange.oninput = (ev) => {
    resistance = parseInt(ev.target.value, 10);
    SFX.tick();
    syncCircuitState();
    emitLiveState();
  };

  resetBtn.onclick = () => {
    SFX.tap();
    voltage = INIT_V;
    resistance = INIT_R;
    vRange.value = String(INIT_V);
    rRange.value = String(INIT_R);
    targetHold = 0;
    syncCircuitState();
    emitLiveState();
  };

  syncCircuitState();
  emitLiveState();

  let needleAngle = 0;

  lab.startLoop((dt) => {
    if (disposed) return;

    clock += dt;
    const { current, isOverheat, isTarget } = getCircuitMetrics();

    // Advance 24 electrons smoothly around the loop at speed proportional to current I
    const visualSpeed = Math.min(current, 10.0) * 1.65;
    loopPhase = (loopPhase + dt * visualSpeed) % PERIMETER;

    const spacing = PERIMETER / ELECTRON_COUNT;
    for (let i = 0; i < ELECTRON_COUNT; i++) {
      sampleLoopPoint(loopPhase + i * spacing, tmpPos);
      electrons[i].position.copy(tmpPos);
    }

    // Smoothly rotate ammeter dial needle (-1.9 rad at 0 A to +1.9 rad at 6 A)
    const desiredAngle = 1.9 - Math.min(1, current / 6.0) * 3.8;
    needleAngle += (desiredAngle - needleAngle) * Math.min(1, dt * 9);
    needlePivot.rotation.y = needleAngle;

    // Overheat halo pulse & resistor shimmer
    if (isOverheat) {
      overheatHalo.visible = true;
      const pulse = 0.95 + 0.25 * Math.sin(clock * 10);
      overheatHalo.scale.set(pulse, pulse, pulse);
      overheatMat.opacity = 0.55 + 0.35 * Math.sin(clock * 10);
      resistorGroup.position.x = HALF_X + Math.sin(clock * 42) * 0.03;
    } else {
      overheatHalo.visible = false;
      resistorGroup.position.x = HALF_X;
    }

    // Star 1 Mission: hold safe target current 2.0 A (1.85 <= I <= 2.15) cleanly
    if (!missionDone) {
      if (isTarget && !isOverheat) {
        targetHold += dt;
        if (targetHold >= 0.18) {
          missionDone = true;
          SFX.correct();
          if (onMissionComplete) onMissionComplete('2.0 A Target Current Locked!');
        }
      } else {
        targetHold = 0;
      }
    }
  });

  return {
    get isFallback() {
      return lab.isFallback;
    },
    dispose() {
      disposed = true;
      if (orbit && typeof orbit.dispose === 'function') orbit.dispose();
      lab.dispose();
    },
    resetCamera() {
      if (orbit && typeof orbit.reset === 'function') orbit.reset();
    }
  };
}
