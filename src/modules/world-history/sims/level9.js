import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

const UP_Y = new THREE.Vector3(0, 1, 0);

const PILLAR_DEFS = [
  { key: 'exec', label: 'Executive', color: 0xFB7185, pos: new THREE.Vector3(-2.0, 0, 1.15) },
  { key: 'leg', label: 'Legislative', color: 0x38BDF8, pos: new THREE.Vector3(2.0, 0, 1.15) },
  { key: 'jud', label: 'Judicial', color: 0x34D399, pos: new THREE.Vector3(0.0, 0, -2.25) }
];

function pillarHeightForPct(pct) {
  // Maps 0%..100% share cleanly to architectural pillar height 0.75..4.15
  return 0.75 + (pct / 100) * 3.4;
}

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.2,
    theta: 0.28,
    phi: 1.14,
    target: new THREE.Vector3(0, 2.3, 0),
    minRadius: 7.5,
    maxRadius: 20.0,
    minPhi: 0.35,
    maxPhi: 1.48
  });

  // --- Stepped Neoclassical Rotunda Dais ---
  const daisMat = new THREE.MeshStandardMaterial({ color: 0x1E2949, roughness: 0.55, metalness: 0.25 });
  const daisStep1 = new THREE.Mesh(new THREE.CylinderGeometry(3.85, 4.1, 0.24, 24), daisMat);
  daisStep1.position.y = 0.12;
  const daisStep2 = new THREE.Mesh(new THREE.CylinderGeometry(3.35, 3.55, 0.22, 24), daisMat);
  daisStep2.position.y = 0.35;
  scene.add(daisStep1, daisStep2);
  const DAIS_TOP = 0.46;

  // --- Three Architectural Branch Pillars (Executive, Legislative, Judicial) ---
  const shaftGeo = new THREE.CylinderGeometry(0.4, 0.44, 1, 12);
  const plinthGeo = new THREE.BoxGeometry(1.08, 0.22, 1.08);
  const capGeo = new THREE.BoxGeometry(1.16, 0.2, 1.16);
  const marbleMat = new THREE.MeshStandardMaterial({ color: 0xCBD5E1, roughness: 0.4, metalness: 0.2 });

  const pillars = PILLAR_DEFS.map((def) => {
    const g = new THREE.Group();
    g.position.set(def.pos.x, DAIS_TOP, def.pos.z);

    const plinth = new THREE.Mesh(plinthGeo, marbleMat);
    plinth.position.y = 0.11;

    const shaftMat = new THREE.MeshStandardMaterial({
      color: def.color,
      emissive: def.color,
      emissiveIntensity: 0.35,
      roughness: 0.32,
      metalness: 0.25
    });
    const shaft = new THREE.Mesh(shaftGeo, shaftMat);
    const cap = new THREE.Mesh(capGeo, marbleMat);

    g.add(plinth, shaft, cap);
    scene.add(g);
    return { def, group: g, shaft, shaftMat, cap, currentH: 1.8, targetH: 1.8 };
  });

  // --- Grand Neoclassical Constitutional Dome (Layered Sculpted Cupola — WebGL & Canvas2D crisp) ---
  const domeGroup = new THREE.Group();
  scene.add(domeGroup);

  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xE2E8F0,
    emissive: 0x334155,
    emissiveIntensity: 0.18,
    roughness: 0.38,
    metalness: 0.22
  });
  const domeGoldMat = new THREE.MeshStandardMaterial({
    color: 0xFBBF24,
    emissive: 0xD97706,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.6
  });

  // Entablature Cornice Slab
  const cornice = new THREE.Mesh(new THREE.CylinderGeometry(2.72, 2.84, 0.28, 22), stoneMat);
  cornice.position.y = 0.14;
  // Classical Drum
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(2.22, 2.34, 0.56, 20), stoneMat);
  drum.position.y = 0.56;
  // Lower Cupola Curve
  const cupolaLower = new THREE.Mesh(new THREE.CylinderGeometry(1.58, 2.18, 0.64, 18), stoneMat);
  cupolaLower.position.y = 1.16;
  // Upper Cupola Crown
  const cupolaUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 1.56, 0.56, 16), domeGoldMat);
  cupolaUpper.position.y = 1.76;
  // Lantern Spire
  const lantern = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.65, 8), domeGoldMat);
  lantern.position.y = 2.36;
  domeGroup.add(cornice, drum, cupolaLower, cupolaUpper, lantern);

  // Orbiting Golden Citizen Rights Ring + 6 Star Beads
  const rightsRingGroup = new THREE.Group();
  rightsRingGroup.position.y = 1.02;
  const rightsRingMat = new THREE.MeshBasicMaterial({
    color: 0xFB7185,
    transparent: true,
    opacity: 0.9
  });
  const rightsRing = new THREE.Mesh(new THREE.TorusGeometry(3.22, 0.065, 10, 40), rightsRingMat);
  rightsRing.rotation.x = Math.PI * 0.5;
  rightsRingGroup.add(rightsRing);

  const beadGeo = new THREE.SphereGeometry(0.11, 10, 8);
  const beadMat = new THREE.MeshBasicMaterial({ color: 0xFBBF24 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const b = new THREE.Mesh(beadGeo, beadMat);
    b.position.set(Math.cos(a) * 3.22, 0, Math.sin(a) * 3.22);
    rightsRingGroup.add(b);
  }
  domeGroup.add(rightsRingGroup);

  // --- State (Starts skewed like an Absolute Monarchy: 80% / 10% / 10%) ---
  let rawExec = 80;
  let rawLeg = 10;
  let rawJud = 10;
  let clock = 0;
  let missionDone = false;
  let disposed = false;

  function getNormalizedShares() {
    const sum = rawExec + rawLeg + rawJud;
    if (sum <= 0) {
      return { pExec: 0, pLeg: 0, pJud: 0 };
    }
    const pExec = Math.round((rawExec / sum) * 100);
    const pLeg = Math.round((rawLeg / sum) * 100);
    const pJud = Math.max(0, 100 - pExec - pLeg);
    return { pExec, pLeg, pJud };
  }

  function isBalanced(s) {
    return (
      s.pExec >= 25 && s.pExec <= 42 &&
      s.pLeg >= 25 && s.pLeg <= 42 &&
      s.pJud >= 25 && s.pJud <= 42
    );
  }

  // --- HUD Telemetry ---
  hudEl.innerHTML = `
    <span data-hud="split" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/15 text-xs font-mono tabular-nums font-bold text-slate-200">E 80% · L 10% · J 10%</span>
    <span data-hud="tilt" class="px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/55 text-xs font-mono tabular-nums font-bold text-coralPop">Dome Tilt: Unstable</span>
    <span data-hud="rights" class="px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/55 text-xs font-mono font-bold text-coralPop">Rights: At Risk</span>
  `;
  const hudSplit = hudEl.querySelector('[data-hud="split"]');
  const hudTilt = hudEl.querySelector('[data-hud="tilt"]');
  const hudRights = hudEl.querySelector('[data-hud="rights"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-1.5">
        <span class="text-[11px] font-semibold text-goldStar flex items-center gap-1.5">
          <i data-lucide="gavel" class="w-3.5 h-3.5"></i>
          <span>Target: Each Branch 25%–42%</span>
        </span>
        <button type="button" data-ctrl="monarchy" class="btn-game btn-slate px-2.5 py-1 rounded-lg font-display font-bold text-[11px] flex items-center gap-1 text-coralPop">
          <i data-lucide="crown" class="w-3.5 h-3.5"></i>
          <span>Monarchy 100/0/0</span>
        </button>
      </div>

      <div>
        <div class="flex items-center justify-between text-xs mb-0.5">
          <span class="text-coralPop font-semibold">Executive Power</span>
          <span data-ctrl="ePct" class="font-mono tabular-nums font-bold text-coralPop">80%</span>
        </div>
        <input data-ctrl="eRng" type="range" min="0" max="100" step="5" value="80" aria-label="Executive Power" />
      </div>

      <div>
        <div class="flex items-center justify-between text-xs mb-0.5">
          <span class="text-skyPop font-semibold">Legislative Power</span>
          <span data-ctrl="lPct" class="font-mono tabular-nums font-bold text-skyPop">10%</span>
        </div>
        <input data-ctrl="lRng" type="range" min="0" max="100" step="5" value="10" aria-label="Legislative Power" />
      </div>

      <div>
        <div class="flex items-center justify-between text-xs mb-0.5">
          <span class="text-mintPop font-semibold">Judicial Power</span>
          <span data-ctrl="jPct" class="font-mono tabular-nums font-bold text-mintPop">10%</span>
        </div>
        <input data-ctrl="jRng" type="range" min="0" max="100" step="5" value="10" aria-label="Judicial Power" />
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const eRng = controlsEl.querySelector('[data-ctrl="eRng"]');
  const lRng = controlsEl.querySelector('[data-ctrl="lRng"]');
  const jRng = controlsEl.querySelector('[data-ctrl="jRng"]');
  const ePctEl = controlsEl.querySelector('[data-ctrl="ePct"]');
  const lPctEl = controlsEl.querySelector('[data-ctrl="lPct"]');
  const jPctEl = controlsEl.querySelector('[data-ctrl="jPct"]');
  const monarchyBtn = controlsEl.querySelector('[data-ctrl="monarchy"]');

  let lastSplitT = '';
  let lastTiltT = ''; let lastTiltC = '';
  let lastRightsT = ''; let lastRightsC = '';

  const p0 = new THREE.Vector3();
  const p1 = new THREE.Vector3();
  const p2 = new THREE.Vector3();
  const vecU = new THREE.Vector3();
  const vecV = new THREE.Vector3();
  const planeN = new THREE.Vector3();
  const targetQuat = new THREE.Quaternion();

  function emitLiveState() {
    if (disposed || !onLiveStateChange) return;
    const s = getNormalizedShares();
    const bal = isBalanced(s);
    const vacuum = s.pExec + s.pLeg + s.pJud === 0;
    const status = bal
      ? 'Balanced Constitutional Dome'
      : vacuum
      ? 'Unstable Power Vacuum (0/0/0)'
      : 'Unbalanced Power Tilt';
    onLiveStateChange(
      `Constitutional Checks & Balances: Executive=${s.pExec}%, Legislative=${s.pLeg}%, Judicial=${s.pJud}%, status=${status}.`
    );
  }

  function syncPowerTargets() {
    const s = getNormalizedShares();
    ePctEl.textContent = `${s.pExec}%`;
    lPctEl.textContent = `${s.pLeg}%`;
    jPctEl.textContent = `${s.pJud}%`;

    pillars[0].targetH = pillarHeightForPct(s.pExec);
    pillars[1].targetH = pillarHeightForPct(s.pLeg);
    pillars[2].targetH = pillarHeightForPct(s.pJud);

    const bal = isBalanced(s);

    if (hudSplit) {
      const nextT = `E ${s.pExec}% · L ${s.pLeg}% · J ${s.pJud}%`;
      if (nextT !== lastSplitT) {
        hudSplit.textContent = nextT;
        lastSplitT = nextT;
      }
    }

    if (hudRights) {
      const rT = bal ? 'Rights: Protected!' : 'Rights: At Risk';
      const rC = bal
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/55 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/55 text-xs font-mono font-bold text-coralPop';
      if (rT !== lastRightsT) { hudRights.textContent = rT; lastRightsT = rT; }
      if (rC !== lastRightsC) { hudRights.className = rC; lastRightsC = rC; }
    }

    if (!missionDone && bal) {
      missionDone = true;
      SFX.correct();
      if (onMissionComplete) onMissionComplete('Checks & Balances Restored!');
    }
  }

  eRng.oninput = (ev) => {
    rawExec = parseInt(ev.target.value, 10);
    SFX.tick();
    syncPowerTargets();
    emitLiveState();
  };
  lRng.oninput = (ev) => {
    rawLeg = parseInt(ev.target.value, 10);
    SFX.tick();
    syncPowerTargets();
    emitLiveState();
  };
  jRng.oninput = (ev) => {
    rawJud = parseInt(ev.target.value, 10);
    SFX.tick();
    syncPowerTargets();
    emitLiveState();
  };

  monarchyBtn.onclick = () => {
    SFX.impact();
    rawExec = 100;
    rawLeg = 0;
    rawJud = 0;
    eRng.value = '100';
    lRng.value = '0';
    jRng.value = '0';
    syncPowerTargets();
    emitLiveState();
  };

  // Snap initial heights immediately
  syncPowerTargets();
  pillars.forEach((p) => { p.currentH = p.targetH; });
  emitLiveState();

  lab.startLoop((dt) => {
    if (disposed) return;
    clock += dt;

    const s = getNormalizedShares();
    const bal = isBalanced(s);
    const lerpRate = Math.min(1, dt * 7.5);

    // Smoothly animate pillar shaft heights
    for (let i = 0; i < 3; i++) {
      const p = pillars[i];
      p.currentH += (p.targetH - p.currentH) * lerpRate;
      const shaftH = Math.max(0.35, p.currentH - 0.35);
      p.shaft.scale.set(1, shaftH, 1);
      p.shaft.position.y = 0.22 + shaftH * 0.5;
      p.cap.position.y = 0.22 + shaftH + 0.1;
      p.shaftMat.emissiveIntensity = bal ? 0.58 : 0.3;
    }

    // Compute exact 3D plane defined by the 3 pillar tops
    p0.set(PILLAR_DEFS[0].pos.x, DAIS_TOP + pillars[0].currentH, PILLAR_DEFS[0].pos.z);
    p1.set(PILLAR_DEFS[1].pos.x, DAIS_TOP + pillars[1].currentH, PILLAR_DEFS[1].pos.z);
    p2.set(PILLAR_DEFS[2].pos.x, DAIS_TOP + pillars[2].currentH, PILLAR_DEFS[2].pos.z);

    vecU.subVectors(p1, p0);
    vecV.subVectors(p2, p0);
    planeN.crossVectors(vecU, vecV).normalize();
    if (planeN.y < 0) planeN.negate();

    // Clamp max tilt to ~28 deg for dramatic readability without clipping
    const tiltRad = Math.acos(Math.max(-1, Math.min(1, planeN.y)));
    const tiltDeg = Math.round((tiltRad * 180) / Math.PI);
    const clampedRad = Math.min(tiltRad, 0.49);
    if (tiltRad > 0.001) {
      const horizLen = Math.sqrt(planeN.x * planeN.x + planeN.z * planeN.z) || 1;
      planeN.set(
        (planeN.x / horizLen) * Math.sin(clampedRad),
        Math.cos(clampedRad),
        (planeN.z / horizLen) * Math.sin(clampedRad)
      );
    }

    const avgY = (p0.y + p1.y + p2.y) / 3;
    domeGroup.position.set(0, avgY + 0.08, 0);
    targetQuat.setFromUnitVectors(UP_Y, planeN);
    domeGroup.quaternion.slerp(targetQuat, lerpRate);

    // Citizen Rights Ring: emerald-gold glow when balanced, flickering crimson when tilted
    if (bal) {
      rightsRingMat.color.setHex(0x34D399);
      rightsRingMat.opacity = 0.92;
      beadMat.color.setHex(0xFBBF24);
      rightsRingGroup.rotation.y += dt * 0.75;
    } else {
      const flicker = 0.4 + 0.5 * Math.abs(Math.sin(clock * 7.5));
      rightsRingMat.color.setHex(0xFB7185);
      rightsRingMat.opacity = flicker;
      beadMat.color.setHex(0xFB7185);
      rightsRingGroup.rotation.y += dt * 0.2;
    }

    // Cached tilt HUD pill
    if (hudTilt) {
      const vacuum = s.pExec + s.pLeg + s.pJud === 0;
      const nextT = bal
        ? `Dome Tilt: ${tiltDeg}° (${tiltDeg <= 2 ? 'Level!' : 'Stable!'})`
        : vacuum
        ? 'Dome: Power Vacuum!'
        : `Dome Tilt: ${tiltDeg}°`;
      const nextC = bal
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/55 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/55 text-xs font-mono tabular-nums font-bold text-coralPop';
      if (nextT !== lastTiltT) { hudTilt.textContent = nextT; lastTiltT = nextT; }
      if (nextC !== lastTiltC) { hudTilt.className = nextC; lastTiltC = nextC; }
    }
  });

  return {
    get isFallback() {
      return lab.isFallback;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      if (eRng) eRng.oninput = null;
      if (lRng) lRng.oninput = null;
      if (jRng) jRng.oninput = null;
      if (monarchyBtn) monarchyBtn.onclick = null;
      if (orbit && typeof orbit.dispose === 'function') orbit.dispose();
      lab.dispose();
    },
    resetCamera() {
      if (orbit && typeof orbit.reset === 'function') orbit.reset();
    }
  };
}
