import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../renderer3d.js';
import { SFX } from '../sfx.js';
import { refreshIcons } from '../../ui/icons.js';

const MEDIA = [
  { key: 'air', name: 'Air', n: 1.0, color: 0x64748B, edgeColor: 0x475569, opacity: 0.06 },
  { key: 'water', name: 'Water', n: 1.33, color: 0x0EA5E9, edgeColor: 0x38BDF8, opacity: 0.24 },
  { key: 'glass', name: 'Glass', n: 1.5, color: 0x38BDF8, edgeColor: 0x7DD3FC, opacity: 0.30 },
  { key: 'diamond', name: 'Diamond', n: 2.42, color: 0xA78BFA, edgeColor: 0xC4B5FD, opacity: 0.36 }
];

const N_AIR = 1.0;
const EMITTER_RADIUS = 3.75;
const BEAM_OUT_LEN = 4.35;
const ARC_SEGMENTS = 18;
const UP_Y = new THREE.Vector3(0, 1, 0);

function updateBeamGeometry(cylMesh, lineGeo, start, end, radiusScale) {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const dz = end.z - start.z;
  const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
  if (len < 0.001) return;

  cylMesh.position.set(
    (start.x + end.x) * 0.5,
    (start.y + end.y) * 0.5,
    (start.z + end.z) * 0.5
  );
  cylMesh.scale.set(radiusScale, len, radiusScale);
  const dir = new THREE.Vector3(dx / len, dy / len, dz / len);
  cylMesh.quaternion.setFromUnitVectors(UP_Y, dir);

  const arr = lineGeo.attributes.position.array;
  arr[0] = start.x; arr[1] = start.y; arr[2] = start.z;
  arr[3] = end.x;   arr[4] = end.y;   arr[5] = end.z;
  lineGeo.attributes.position.needsUpdate = true;
}

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  // Hide any default auto-added GridHelper so our optical interface plane is crisp
  scene.children.forEach((child) => {
    if (child.type === 'GridHelper') child.visible = false;
  });

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.2,
    theta: 0.14,
    phi: 1.4,
    target: new THREE.Vector3(0, 0.05, 0),
    minRadius: 7.5,
    maxRadius: 20.0,
    minPhi: 0.4,
    maxPhi: 1.9
  });

  // --- Lower Translucent 3D Refractive Medium Block (y < 0) ---
  const blockGeo = new THREE.BoxGeometry(10.0, 4.2, 3.8);
  const blockMat = new THREE.MeshStandardMaterial({
    color: 0x0EA5E9,
    emissive: 0x0284C7,
    emissiveIntensity: 0.14,
    transparent: true,
    opacity: 0.24,
    roughness: 0.15,
    metalness: 0.1
  });
  const mediumBlock = new THREE.Mesh(blockGeo, blockMat);
  mediumBlock.position.set(0, -2.12, 0);
  scene.add(mediumBlock);

  // Crisp glowing 3D wireframe border on the refractive block (looks great in WebGL & Canvas2D)
  const blockEdgeGeo = new THREE.EdgesGeometry(blockGeo);
  const blockEdgeMat = new THREE.LineBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.5 });
  const blockEdges = new THREE.LineSegments(blockEdgeGeo, blockEdgeMat);
  blockEdges.position.copy(mediumBlock.position);
  scene.add(blockEdges);

  // Subtle interface boundary glow strip at y = 0
  const ifaceLineGeo = new THREE.BufferGeometry();
  ifaceLineGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([-5.2, 0, 0, 5.2, 0, 0], 3)
  );
  const ifaceLine = new THREE.LineSegments(
    ifaceLineGeo,
    new THREE.LineBasicMaterial({ color: 0x7DD3FC, transparent: true, opacity: 0.65 })
  );
  scene.add(ifaceLine);

  // Subtle Protractor Reference Circle in XY plane (z = 0) via LineSegments so opacity works in WebGL & Canvas2D
  const protPts = [];
  const protSegs = 48;
  for (let i = 0; i < protSegs; i++) {
    const a0 = (i / protSegs) * Math.PI * 2;
    const a1 = ((i + 1) / protSegs) * Math.PI * 2;
    protPts.push(
      Math.cos(a0) * 3.15, Math.sin(a0) * 3.15, -0.02,
      Math.cos(a1) * 3.15, Math.sin(a1) * 3.15, -0.02
    );
  }
  const protGeo = new THREE.BufferGeometry();
  protGeo.setAttribute('position', new THREE.Float32BufferAttribute(protPts, 3));
  scene.add(
    new THREE.LineSegments(
      protGeo,
      new THREE.LineBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.35 })
    )
  );

  // --- Dashed Vertical Normal Line at (0, 0, 0) via LineSegments ---
  const normalPts = [];
  for (let y = -4.1; y < 4.05; y += 0.36) {
    normalPts.push(0, y, 0, 0, Math.min(4.1, y + 0.19), 0);
  }
  const normalGeo = new THREE.BufferGeometry();
  normalGeo.setAttribute('position', new THREE.Float32BufferAttribute(normalPts, 3));
  const normalLine = new THREE.LineSegments(
    normalGeo,
    new THREE.LineBasicMaterial({ color: 0x94A3B8, transparent: true, opacity: 0.78 })
  );
  scene.add(normalLine);

  // --- Pivoting 3D Glowing Laser Emitter ---
  const emitterGroup = new THREE.Group();
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.25, 0.92, 12),
    new THREE.MeshStandardMaterial({ color: 0x1E2949, roughness: 0.35, metalness: 0.6 })
  );
  barrel.position.y = -0.35;
  const emitterCollar = new THREE.Mesh(
    new THREE.TorusGeometry(0.24, 0.04, 8, 22),
    new THREE.MeshBasicMaterial({ color: 0x38BDF8 })
  );
  emitterCollar.rotation.x = Math.PI * 0.5;
  emitterCollar.position.y = 0.05;
  const emitterLens = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0x38BDF8, emissive: 0x38BDF8, emissiveIntensity: 0.95 })
  );
  emitterLens.position.y = 0.12;
  emitterGroup.add(barrel, emitterCollar, emitterLens);
  scene.add(emitterGroup);

  // --- Laser Beams (Unit Cylinder Core + Crisp Line Centerline) ---
  const unitCylGeo = new THREE.CylinderGeometry(0.055, 0.055, 1, 10);

  function createBeam(colorHex, opacity) {
    const mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.9,
      transparent: opacity < 1,
      opacity
    });
    const cyl = new THREE.Mesh(unitCylGeo, mat);
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
    const lMat = new THREE.LineBasicMaterial({ color: colorHex, transparent: opacity < 1, opacity });
    const line = new THREE.Line(lGeo, lMat);
    scene.add(cyl, line);
    return { cyl, mat, line, lGeo, lMat };
  }

  const incidentBeam = createBeam(0x38BDF8, 1.0);
  const refractedBeam = createBeam(0x34D399, 1.0);
  const reflectedBeam = createBeam(0xFBBF24, 0.38);

  // --- Dynamic Angle Arcs (theta1 & theta2 / TIR bounce) ---
  function createAngleArc(colorHex) {
    const arr = new Float32Array((ARC_SEGMENTS + 1) * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const mat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.85 });
    const line = new THREE.Line(geo, mat);
    scene.add(line);
    return { line, geo, mat, arr };
  }

  const arcInc = createAngleArc(0x38BDF8);
  const arcOut = createAngleArc(0x34D399);

  // --- Energized Interface Contact & TIR Flash Rings at (0, 0, 0) ---
  const impactOrbMat = new THREE.MeshBasicMaterial({ color: 0x38BDF8 });
  const impactOrb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), impactOrbMat);
  scene.add(impactOrb);

  const tirRingMat = new THREE.MeshBasicMaterial({
    color: 0xFBBF24,
    transparent: true,
    opacity: 0
  });
  const tirRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.055, 10, 32), tirRingMat);
  tirRing.rotation.x = Math.PI * 0.5;
  tirRing.visible = false;
  scene.add(tirRing);

  const tirBurstMat = new THREE.MeshBasicMaterial({
    color: 0xA78BFA,
    transparent: true,
    opacity: 0
  });
  const tirBurst = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.05, 10, 32), tirBurstMat);
  tirBurst.rotation.x = Math.PI * 0.5;
  tirBurst.visible = false;
  scene.add(tirBurst);

  // --- State ---
  let mediumIdx = 1; // Default: Water (1.33)
  let theta1Deg = 20; // Starts below Diamond's 24.4° critical angle so refraction is always seen first
  let wasTIR = false;
  let missionDone = false;
  let tirBurstTime = -1;
  let clock = 0;
  let disposed = false;

  const origin = new THREE.Vector3(0, 0, 0);
  const pEmit = new THREE.Vector3();
  const pRefract = new THREE.Vector3();
  const pReflect = new THREE.Vector3();
  const dirToOrigin = new THREE.Vector3();

  // --- HUD Telemetry ---
  hudEl.innerHTML = `
    <span data-hud="n1" class="px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/35 text-xs font-mono tabular-nums font-bold text-skyPop">n₁: 1.33</span>
    <span data-hud="t1" class="px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/35 text-xs font-mono tabular-nums font-bold text-white">θ₁: 20°</span>
    <span data-hud="t2" class="px-2.5 py-1 rounded-lg bg-night/85 border border-mintPop/40 text-xs font-mono tabular-nums font-bold text-mintPop">θ₂: 27.1°</span>
    <span data-hud="tc" class="px-2.5 py-1 rounded-lg bg-night/85 border border-violetPop/35 text-xs font-mono tabular-nums font-bold text-violetPop">θc: 48.8°</span>
  `;
  const hudN1 = hudEl.querySelector('[data-hud="n1"]');
  const hudT1 = hudEl.querySelector('[data-hud="t1"]');
  const hudT2 = hudEl.querySelector('[data-hud="t2"]');
  const hudTc = hudEl.querySelector('[data-hud="tc"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex items-center justify-between text-xs mb-1.5">
          <span class="text-skyPop font-semibold flex items-center gap-1.5">
            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
            <span>Lower Medium (n₁) into Air (n₂ = 1.00)</span>
          </span>
        </div>
        <div class="grid grid-cols-4 gap-1.5" data-ctrl="mediaRow">
          ${MEDIA.map((m, idx) => `
            <button type="button" data-medium="${idx}" class="btn-game ${idx === mediumIdx ? 'btn-cyan' : 'btn-slate'} py-2 px-1 rounded-xl font-display font-bold text-[11px] leading-tight text-center">
              <div>${m.name}</div>
              <div class="font-mono tabular-nums text-[10px] opacity-85">${m.n.toFixed(2)}</div>
            </button>
          `).join('')}
        </div>
      </div>

      <div>
        <div class="flex flex-wrap items-center justify-between gap-1 text-xs mb-1">
          <span class="text-mintPop font-semibold flex items-center gap-1.5">
            <i data-lucide="sun" class="w-3.5 h-3.5"></i>
            <span>Incidence Angle (θ₁)</span>
          </span>
          <span data-ctrl="angVal" class="font-mono tabular-nums font-bold text-white">${theta1Deg}°</span>
        </div>
        <input data-ctrl="angRange" type="range" min="10" max="75" step="1" value="${theta1Deg}" aria-label="Incidence Angle" />
        <div class="flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono tabular-nums text-slate-400 mt-0.5">
          <span>10° (Near Normal)</span>
          <span>75° (Wide / Grazing)</span>
        </div>
        <div data-ctrl="critHint" class="text-[10px] font-mono tabular-nums text-violetPop mt-0.5 text-center">Critical Angle θc: 48.8°</div>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const angRange = controlsEl.querySelector('[data-ctrl="angRange"]');
  const angValEl = controlsEl.querySelector('[data-ctrl="angVal"]');
  const critHintEl = controlsEl.querySelector('[data-ctrl="critHint"]');
  const mediaBtns = Array.from(controlsEl.querySelectorAll('[data-medium]'));

  function computeOptics() {
    const med = MEDIA[mediumIdx];
    const t1Rad = (theta1Deg * Math.PI) / 180;
    const sin2 = (med.n / N_AIR) * Math.sin(t1Rad);
    const critDeg = med.n > N_AIR ? (Math.asin(N_AIR / med.n) * 180) / Math.PI : null;
    const isTIR = med.n > N_AIR && sin2 > 1.00001;
    const t2Rad = isTIR ? null : Math.asin(Math.min(1, sin2));
    const t2Deg = t2Rad !== null ? (t2Rad * 180) / Math.PI : null;
    return { med, t1Rad, t2Rad, t2Deg, critDeg, isTIR };
  }

  function emitLiveState() {
    if (disposed || !onLiveStateChange) return;
    const { med, t2Deg, critDeg, isTIR } = computeOptics();
    const critStr = critDeg !== null ? `${critDeg.toFixed(1)}°` : 'none';
    const outStr = isTIR ? 'TOTAL INTERNAL REFLECTION (no refracted beam)' : `θ₂=${t2Deg.toFixed(1)}°`;
    onLiveStateChange(
      `Optics & Snell's Law Lab: Medium=${med.name} (n₁=${med.n.toFixed(2)}) into Air (n₂=1.00), θ₁=${theta1Deg}°, θc=${critStr}, result=${outStr}.`
    );
  }

  function updateAngleArc(arcObj, startAng, endAng, radius) {
    for (let i = 0; i <= ARC_SEGMENTS; i++) {
      const a = startAng + (endAng - startAng) * (i / ARC_SEGMENTS);
      arcObj.arr[i * 3] = Math.cos(a) * radius;
      arcObj.arr[i * 3 + 1] = Math.sin(a) * radius;
      arcObj.arr[i * 3 + 2] = 0.02;
    }
    arcObj.geo.attributes.position.needsUpdate = true;
  }

  function syncOptics(triggerEffects) {
    const { med, t1Rad, t2Rad, t2Deg, critDeg, isTIR } = computeOptics();

    // Update lower medium optical block appearance
    blockMat.color.setHex(med.color);
    blockMat.emissive.setHex(med.color);
    blockMat.opacity = med.opacity;
    blockEdgeMat.color.setHex(med.edgeColor);

    // Update medium selector buttons
    mediaBtns.forEach((btn, idx) => {
      const active = idx === mediumIdx;
      btn.className = `btn-game ${active ? 'btn-cyan' : 'btn-slate'} py-2 px-1 rounded-xl font-display font-bold text-[11px] leading-tight text-center`;
    });

    angValEl.textContent = `${theta1Deg}°`;
    critHintEl.textContent = critDeg !== null ? `Critical Angle θc: ${critDeg.toFixed(1)}°` : 'No Critical Angle (Air = Air)';

    // Position laser emitter in lower-left quadrant & orient toward (0,0,0)
    const sin1 = Math.sin(t1Rad);
    const cos1 = Math.cos(t1Rad);
    pEmit.set(-EMITTER_RADIUS * sin1, -EMITTER_RADIUS * cos1, 0);
    emitterGroup.position.copy(pEmit);
    dirToOrigin.set(sin1, cos1, 0);
    emitterGroup.quaternion.setFromUnitVectors(UP_Y, dirToOrigin);

    // 1. Incident Beam (Emitter -> Origin)
    updateBeamGeometry(incidentBeam.cyl, incidentBeam.lGeo, pEmit, origin, 1.0);

    // Angle arc for theta1 (between downward normal -PI/2 and incident ray -PI/2 - t1Rad)
    updateAngleArc(arcInc, -Math.PI * 0.5, -Math.PI * 0.5 - t1Rad, 1.35);

    // 2. Reflected Beam (Origin -> lower-right symmetric at theta1)
    pReflect.set(BEAM_OUT_LEN * sin1, -BEAM_OUT_LEN * cos1, 0);
    if (med.n <= 1.001) {
      // Air to Air: zero interface reflection
      reflectedBeam.cyl.visible = false;
      reflectedBeam.line.visible = false;
    } else {
      reflectedBeam.cyl.visible = true;
      reflectedBeam.line.visible = true;
      if (isTIR) {
        updateBeamGeometry(reflectedBeam.cyl, reflectedBeam.lGeo, origin, pReflect, 1.45);
        reflectedBeam.mat.color.setHex(0xFBBF24);
        reflectedBeam.mat.emissive.setHex(0xA78BFA);
        reflectedBeam.mat.emissiveIntensity = 1.0;
        reflectedBeam.mat.transparent = false;
        reflectedBeam.mat.opacity = 1.0;
        reflectedBeam.lMat.color.setHex(0xFDE047);
        reflectedBeam.lMat.transparent = false;
        reflectedBeam.lMat.opacity = 1.0;
      } else {
        const approachRatio = critDeg ? Math.min(1, theta1Deg / critDeg) : 0.3;
        const reflOpacity = 0.22 + 0.36 * Math.pow(approachRatio, 2);
        updateBeamGeometry(reflectedBeam.cyl, reflectedBeam.lGeo, origin, pReflect, 0.72);
        reflectedBeam.mat.color.setHex(0xFBBF24);
        reflectedBeam.mat.emissive.setHex(0xF59E0B);
        reflectedBeam.mat.emissiveIntensity = 0.45;
        reflectedBeam.mat.transparent = true;
        reflectedBeam.mat.opacity = reflOpacity;
        // Keep bold centerline hidden until TIR so partial reflection stays genuinely faint in Canvas2D too
        reflectedBeam.line.visible = false;
      }
    }

    // 3. Refracted Beam in Air (y > 0) or hidden on TIR
    if (isTIR) {
      refractedBeam.cyl.visible = false;
      refractedBeam.line.visible = false;

      // Show golden-violet reflection arc in lower-right
      arcOut.mat.color.setHex(0xFBBF24);
      updateAngleArc(arcOut, -Math.PI * 0.5, -Math.PI * 0.5 + t1Rad, 1.35);

      impactOrbMat.color.setHex(0xFBBF24);
      tirRing.visible = true;
      if (triggerEffects && !wasTIR) {
        tirBurstTime = 0;
        tirBurst.visible = true;
        SFX.impact();
      }
    } else {
      refractedBeam.cyl.visible = true;
      refractedBeam.line.visible = true;
      pRefract.set(BEAM_OUT_LEN * Math.sin(t2Rad), BEAM_OUT_LEN * Math.cos(t2Rad), 0);
      updateBeamGeometry(refractedBeam.cyl, refractedBeam.lGeo, origin, pRefract, 1.0);

      // Show mint refraction arc in upper-right between +Y normal (+PI/2) and refracted ray (+PI/2 - t2Rad)
      arcOut.mat.color.setHex(0x34D399);
      updateAngleArc(arcOut, Math.PI * 0.5, Math.PI * 0.5 - t2Rad, 1.35);

      impactOrbMat.color.setHex(0x34D399);
      tirRing.visible = false;
    }

    wasTIR = isTIR;

    // Update HUD pills
    if (hudN1) hudN1.textContent = `n₁: ${med.n.toFixed(2)} (${med.name})`;
    if (hudT1) hudT1.textContent = `θ₁: ${theta1Deg}°`;
    if (hudTc) hudTc.textContent = critDeg !== null ? `θc: ${critDeg.toFixed(1)}°` : 'θc: —';
    if (hudT2) {
      if (isTIR) {
        hudT2.textContent = 'TIR! Total Reflection';
        hudT2.className = 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/65 text-xs font-mono font-bold text-goldStar';
      } else {
        hudT2.textContent = `θ₂: ${t2Deg.toFixed(1)}°`;
        hudT2.className = 'px-2.5 py-1 rounded-lg bg-night/85 border border-mintPop/40 text-xs font-mono tabular-nums font-bold text-mintPop';
      }
    }

    // Star 1 Mission: Glass (1.50) or Diamond (2.42) + Total Internal Reflection!
    if (!missionDone && isTIR && (med.key === 'glass' || med.key === 'diamond')) {
      missionDone = true;
      SFX.correct();
      if (onMissionComplete) onMissionComplete('Total Internal Reflection!');
    }
  }

  mediaBtns.forEach((btn) => {
    btn.onclick = () => {
      const idx = parseInt(btn.getAttribute('data-medium'), 10);
      if (idx === mediumIdx) return;
      mediumIdx = idx;
      SFX.tap();
      syncOptics(true);
      emitLiveState();
    };
  });

  angRange.oninput = (ev) => {
    theta1Deg = parseInt(ev.target.value, 10);
    SFX.tick();
    syncOptics(true);
    emitLiveState();
  };

  syncOptics(false);
  emitLiveState();

  lab.startLoop((dt) => {
    if (disposed) return;
    clock += dt;

    if (tirRing.visible) {
      const pulse = 0.92 + 0.16 * Math.sin(clock * 7.5);
      tirRing.scale.set(pulse, pulse, pulse);
      tirRingMat.opacity = 0.65 + 0.3 * Math.sin(clock * 7.5);
    }

    if (tirBurstTime >= 0) {
      tirBurstTime += dt;
      const t = tirBurstTime / 0.55;
      if (t >= 1) {
        tirBurstTime = -1;
        tirBurst.visible = false;
      } else {
        const ease = 1 - Math.pow(1 - t, 3);
        const sc = 0.5 + ease * 3.2;
        tirBurst.scale.set(sc, sc, sc);
        tirBurstMat.opacity = (1 - t) * 0.9;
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
