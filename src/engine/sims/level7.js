import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../renderer3d.js';
import { SFX } from '../sfx.js';
import { refreshIcons } from '../../ui/icons.js';

const NODE_COUNT = 57;
const X_MIN = -6.0;
const X_MAX = 6.0;
const STRING_LEN = X_MAX - X_MIN;
const BASE_Y = 2.1;
const WAVE_SPEED = 6.0;
const MAX_NODE_MARKERS = 22;

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 14.2,
    theta: 0.26,
    phi: 1.18,
    target: new THREE.Vector3(0, BASE_Y, 0),
    minRadius: 8.0,
    maxRadius: 23.0,
    minPhi: 0.35,
    maxPhi: 1.48
  });

  // --- Endpoint Support Posts & Equilibrium Baseline ---
  const postGeo = new THREE.CylinderGeometry(0.075, 0.11, BASE_Y + 1.8, 10);
  const postMat = new THREE.MeshStandardMaterial({ color: 0x1E2949, roughness: 0.45, metalness: 0.45 });
  const anchorGeo = new THREE.SphereGeometry(0.16, 12, 10);
  const anchorMat = new THREE.MeshStandardMaterial({
    color: 0x38BDF8,
    emissive: 0x38BDF8,
    emissiveIntensity: 0.45,
    roughness: 0.3
  });

  [X_MIN, X_MAX].forEach((px) => {
    const post = new THREE.Mesh(postGeo, postMat);
    post.position.set(px, (BASE_Y + 1.8) * 0.5, 0);
    const anchor = new THREE.Mesh(anchorGeo, anchorMat);
    anchor.position.set(px, BASE_Y, 0);
    scene.add(post, anchor);
  });

  // Equilibrium baseline
  const baseLineGeo = new THREE.BufferGeometry();
  baseLineGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([X_MIN, BASE_Y, 0, X_MAX, BASE_Y, 0], 3)
  );
  const baseLine = new THREE.LineSegments(
    baseLineGeo,
    new THREE.LineBasicMaterial({ color: 0x64748B, transparent: true, opacity: 0.55 })
  );
  scene.add(baseLine);

  // --- 57 Luminous Wave Spheres (Shared Geometry, zero aliasing across f = 0.5..4.0 Hz) ---
  const sphereGeo = new THREE.SphereGeometry(0.145, 12, 10);
  const dots = [];
  const dotXs = new Float32Array(NODE_COUNT);

  for (let i = 0; i < NODE_COUNT; i++) {
    const x = X_MIN + (i / (NODE_COUNT - 1)) * STRING_LEN;
    dotXs[i] = x;
    const mat = new THREE.MeshStandardMaterial({
      color: 0xA78BFA,
      emissive: 0x38BDF8,
      emissiveIntensity: 0.42,
      roughness: 0.25,
      metalness: 0.2
    });
    const m = new THREE.Mesh(sphereGeo, mat);
    m.position.set(x, BASE_Y, 0);
    scene.add(m);
    dots.push(m);
  }

  // --- Luminous Connecting Wave Backbone ---
  const backboneArr = new Float32Array(NODE_COUNT * 3);
  for (let i = 0; i < NODE_COUNT; i++) {
    backboneArr[i * 3] = dotXs[i];
    backboneArr[i * 3 + 1] = BASE_Y;
    backboneArr[i * 3 + 2] = 0;
  }
  const backboneGeo = new THREE.BufferGeometry();
  backboneGeo.setAttribute('position', new THREE.BufferAttribute(backboneArr, 3));
  const backboneMat = new THREE.LineBasicMaterial({ color: 0x38BDF8 });
  const backboneLine = new THREE.Line(backboneGeo, backboneMat);
  scene.add(backboneLine);

  // --- Vertical Displacement Drop-Stems ---
  const stemArr = new Float32Array(NODE_COUNT * 2 * 3);
  for (let i = 0; i < NODE_COUNT; i++) {
    const o = i * 6;
    stemArr[o] = dotXs[i];
    stemArr[o + 1] = BASE_Y;
    stemArr[o + 2] = 0;
    stemArr[o + 3] = dotXs[i];
    stemArr[o + 4] = BASE_Y;
    stemArr[o + 5] = 0;
  }
  const stemGeo = new THREE.BufferGeometry();
  stemGeo.setAttribute('position', new THREE.BufferAttribute(stemArr, 3));
  const stemLines = new THREE.LineSegments(
    stemGeo,
    new THREE.LineBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.24 })
  );
  scene.add(stemLines);

  // --- Live Wavelength (lambda) Reference Bracket above Wave ---
  const lamBracketArr = new Float32Array(4 * 3);
  const lamBracketGeo = new THREE.BufferGeometry();
  lamBracketGeo.setAttribute('position', new THREE.BufferAttribute(lamBracketArr, 3));
  const lamBracket = new THREE.Line(
    lamBracketGeo,
    new THREE.LineBasicMaterial({ color: 0x34D399, transparent: true, opacity: 0.85 })
  );
  scene.add(lamBracket);

  // --- Standing Wave Crimson Node Ring Markers Pool ---
  const nodeRingGeo = new THREE.TorusGeometry(0.32, 0.042, 10, 26);
  const nodeRingMat = new THREE.MeshBasicMaterial({
    color: 0xFB7185,
    transparent: true,
    opacity: 0.92
  });
  const nodeCoreGeo = new THREE.SphereGeometry(0.095, 10, 8);
  const nodeCoreMat = new THREE.MeshBasicMaterial({ color: 0xFFE4E6 });

  const nodeMarkers = [];
  for (let i = 0; i < MAX_NODE_MARKERS; i++) {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(nodeRingGeo, nodeRingMat);
    ring.rotation.y = Math.PI * 0.5;
    const core = new THREE.Mesh(nodeCoreGeo, nodeCoreMat);
    g.add(ring, core);
    g.visible = false;
    scene.add(g);
    nodeMarkers.push(g);
  }

  // --- State ---
  let freq = 1.5;
  let amp = 1.2;
  let standing = false;
  let phase = 0;
  let pulseClock = 0;
  let activeNodeCount = 0;
  let missionDone = false;
  let disposed = false;

  // --- HUD Telemetry ---
  hudEl.innerHTML = `
    <span data-hud="f" class="px-2.5 py-1 rounded-lg bg-night/85 border border-violetPop/35 text-xs font-mono tabular-nums font-bold text-violetPop">f: 1.5 Hz</span>
    <span data-hud="lam" class="px-2.5 py-1 rounded-lg bg-night/85 border border-mintPop/35 text-xs font-mono tabular-nums font-bold text-mintPop">λ: 4.00 m</span>
    <span data-hud="v" class="px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/30 text-xs font-mono tabular-nums font-bold text-skyPop">v = f·λ = 6.0 m/s</span>
    <span data-hud="nodes" class="hidden px-2.5 py-1 rounded-lg bg-night/85 border border-coralPop/45 text-xs font-mono tabular-nums font-bold text-coralPop">Nodes: 0</span>
  `;
  const hudF = hudEl.querySelector('[data-hud="f"]');
  const hudLam = hudEl.querySelector('[data-hud="lam"]');
  const hudV = hudEl.querySelector('[data-hud="v"]');
  const hudNodes = hudEl.querySelector('[data-hud="nodes"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex items-center justify-between text-xs mb-1">
          <span class="text-violetPop font-semibold">Frequency (f)</span>
          <span data-ctrl="fVal" class="font-mono tabular-nums font-bold text-violetPop">${freq.toFixed(1)} Hz</span>
        </div>
        <input data-ctrl="fRange" type="range" min="0.5" max="4.0" step="0.5" value="1.5" aria-label="Frequency" />
      </div>

      <div>
        <div class="flex items-center justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold">Amplitude (A)</span>
          <span data-ctrl="aVal" class="font-mono tabular-nums font-bold text-skyPop">${amp.toFixed(1)} m</span>
        </div>
        <input data-ctrl="aRange" type="range" min="0.6" max="2.0" step="0.2" value="1.2" aria-label="Amplitude" />
      </div>

      <div class="grid grid-cols-2 gap-2 pt-0.5">
        <button type="button" data-ctrl="travel" class="btn-game btn-cyan py-2.5 px-2.5 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">
          <i data-lucide="waves" class="w-4 h-4 shrink-0"></i>
          <span>Traveling Wave</span>
        </button>
        <button type="button" data-ctrl="stand" class="btn-game btn-slate py-2.5 px-2.5 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">
          <i data-lucide="radio" class="w-4 h-4 shrink-0"></i>
          <span>Standing Wave</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const fRange = controlsEl.querySelector('[data-ctrl="fRange"]');
  const fValEl = controlsEl.querySelector('[data-ctrl="fVal"]');
  const aRange = controlsEl.querySelector('[data-ctrl="aRange"]');
  const aValEl = controlsEl.querySelector('[data-ctrl="aVal"]');
  const travelBtn = controlsEl.querySelector('[data-ctrl="travel"]');
  const standBtn = controlsEl.querySelector('[data-ctrl="stand"]');

  function emitLiveState() {
    if (disposed || !onLiveStateChange) return;
    const lam = WAVE_SPEED / freq;
    onLiveStateChange(
      `Harmonic Wave Field: mode=${standing ? 'Standing Wave' : 'Traveling Wave'}, f=${freq.toFixed(1)} Hz, A=${amp.toFixed(1)} m, λ=${lam.toFixed(2)} m, v=${WAVE_SPEED.toFixed(1)} m/s${standing ? `, frozen crimson nodes=${activeNodeCount}` : ''}.`
    );
  }

  function updateNodeMarkersAndHud() {
    const lam = WAVE_SPEED / freq;
    const halfLam = lam * 0.5;

    // Position frozen crimson Nodes where sin(k * (x - X_MIN)) == 0
    let count = 0;
    if (standing) {
      for (let n = 0; n < MAX_NODE_MARKERS; n++) {
        const xn = X_MIN + n * halfLam;
        if (xn <= X_MAX + 0.02) {
          nodeMarkers[n].visible = true;
          nodeMarkers[n].position.set(xn, BASE_Y, 0);
          count++;
        } else {
          nodeMarkers[n].visible = false;
        }
      }
    } else {
      for (let n = 0; n < MAX_NODE_MARKERS; n++) {
        nodeMarkers[n].visible = false;
      }
    }
    activeNodeCount = count;

    // Update Wavelength reference bracket spanning one lambda
    const bStart = Math.max(X_MIN, -lam * 0.5);
    const bEnd = Math.min(X_MAX, bStart + lam);
    const bTop = BASE_Y + amp + 0.45;
    const bLeg = bTop - 0.22;
    lamBracketArr[0] = bStart; lamBracketArr[1] = bLeg; lamBracketArr[2] = 0;
    lamBracketArr[3] = bStart; lamBracketArr[4] = bTop; lamBracketArr[5] = 0;
    lamBracketArr[6] = bEnd;   lamBracketArr[7] = bTop; lamBracketArr[8] = 0;
    lamBracketArr[9] = bEnd;   lamBracketArr[10] = bLeg; lamBracketArr[11] = 0;
    lamBracketGeo.attributes.position.needsUpdate = true;

    backboneMat.color.setHex(standing ? 0xA78BFA : 0x38BDF8);

    // Update mode toggle button styles
    if (standing) {
      travelBtn.className = 'btn-game btn-slate py-2.5 px-2.5 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 text-slate-300';
      standBtn.className = 'btn-game btn-violet py-2.5 px-2.5 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5';
    } else {
      travelBtn.className = 'btn-game btn-cyan py-2.5 px-2.5 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5';
      standBtn.className = 'btn-game btn-slate py-2.5 px-2.5 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 text-slate-300';
    }

    // Update HUD pills
    if (hudF) hudF.textContent = `f: ${freq.toFixed(1)} Hz`;
    if (hudLam) hudLam.textContent = `λ: ${lam.toFixed(2)} m`;
    if (hudV) hudV.textContent = `v = f·λ = ${WAVE_SPEED.toFixed(1)} m/s`;
    if (hudNodes) {
      if (standing) {
        hudNodes.classList.remove('hidden');
        hudNodes.textContent = `Nodes: ${activeNodeCount}`;
      } else {
        hudNodes.classList.add('hidden');
      }
    }

    // Check Star 1 Mission: f >= 3.0 Hz AND Standing Wave mode
    if (!missionDone && freq >= 3.0 && standing) {
      missionDone = true;
      SFX.correct();
      if (onMissionComplete) onMissionComplete('Standing Wave Nodes Frozen!');
    }
  }

  fRange.oninput = (ev) => {
    freq = parseFloat(ev.target.value);
    SFX.tick();
    fValEl.textContent = `${freq.toFixed(1)} Hz`;
    updateNodeMarkersAndHud();
    emitLiveState();
  };

  aRange.oninput = (ev) => {
    amp = parseFloat(ev.target.value);
    SFX.tick();
    aValEl.textContent = `${amp.toFixed(1)} m`;
    updateNodeMarkersAndHud();
    emitLiveState();
  };

  travelBtn.onclick = () => {
    if (!standing) return;
    SFX.tap();
    standing = false;
    updateNodeMarkersAndHud();
    emitLiveState();
  };

  standBtn.onclick = () => {
    if (standing) return;
    SFX.tap();
    standing = true;
    updateNodeMarkersAndHud();
    emitLiveState();
  };

  updateNodeMarkersAndHud();
  emitLiveState();

  const colorAntinode = new THREE.Color(0x38BDF8);
  const colorStandingPeak = new THREE.Color(0xA78BFA);
  const colorNodeNear = new THREE.Color(0xFB7185);
  const tmpColor = new THREE.Color();

  lab.startLoop((dt) => {
    if (disposed) return;

    // Smooth visual time factor (0.45x) keeps high frequencies crisp even at 30fps Eco Mode
    phase += dt * Math.PI * 2 * freq * 0.45;
    pulseClock += dt;

    const lam = WAVE_SPEED / freq;
    const k = (Math.PI * 2) / lam;
    const cosPh = Math.cos(phase);

    for (let i = 0; i < NODE_COUNT; i++) {
      const x = dotXs[i];
      let disp;
      let envMag;
      if (standing) {
        const spatial = Math.sin(k * (x - X_MIN));
        disp = amp * spatial * cosPh;
        envMag = Math.abs(spatial);
      } else {
        disp = amp * Math.sin(k * x - phase);
        envMag = Math.min(1, Math.abs(disp) / Math.max(amp, 0.1));
      }
      const py = BASE_Y + disp;
      const dot = dots[i];
      dot.position.y = py;

      // Subtle color response: highlight frozen nodes vs energetic antinodes
      if (standing) {
        tmpColor.copy(colorNodeNear).lerp(colorStandingPeak, Math.min(1, envMag * 1.4));
        dot.material.color.copy(tmpColor);
        dot.material.emissiveIntensity = 0.25 + envMag * 0.45;
      } else {
        tmpColor.copy(colorStandingPeak).lerp(colorAntinode, envMag);
        dot.material.color.copy(tmpColor);
        dot.material.emissiveIntensity = 0.32 + envMag * 0.35;
      }

      backboneArr[i * 3 + 1] = py;
      stemArr[i * 6 + 4] = py;
    }

    backboneGeo.attributes.position.needsUpdate = true;
    stemGeo.attributes.position.needsUpdate = true;

    if (standing) {
      const s = 1.0 + 0.08 * Math.sin(pulseClock * 5.0);
      for (let n = 0; n < activeNodeCount; n++) {
        nodeMarkers[n].scale.set(s, s, s);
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
