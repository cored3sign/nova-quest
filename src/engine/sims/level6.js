import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../renderer3d.js';
import { SFX } from '../sfx.js';
import { refreshIcons } from '../../ui/icons.js';

const TRACK_HALF = 7.4;
const BUMPER_LIMIT = 6.95;
const DECK_TOP_Y = 0.24;
const MASS_B = 3;
const INIT_XA = -4.2;
const INIT_XB = 4.2;
const INIT_VA = 4.0;
const INIT_VB = -1.0;

function radiusForMass(m) {
  return 0.44 * Math.cbrt(m);
}

function elasticityLabel(e) {
  const pct = Math.round(e * 100);
  if (pct === 0) return '0% · Sticky (Inelastic)';
  if (pct === 100) return '100% · Perfectly Elastic';
  return `${pct}% · Partially Elastic`;
}

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.0,
    theta: 0.22,
    phi: 1.18,
    target: new THREE.Vector3(0, 0.95, 0),
    minRadius: 7.5,
    maxRadius: 21.0,
    minPhi: 0.35,
    maxPhi: 1.48
  });

  // --- 3D Air-Track Rail & End Bumpers ---
  const trackGroup = new THREE.Group();
  scene.add(trackGroup);

  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(TRACK_HALF * 2, DECK_TOP_Y, 2.2),
    new THREE.MeshStandardMaterial({ color: 0x1B2442, roughness: 0.5, metalness: 0.35 })
  );
  deck.position.y = DECK_TOP_Y * 0.5;
  trackGroup.add(deck);

  const railMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    emissive: 0x38BDF8,
    emissiveIntensity: 0.18,
    roughness: 0.35,
    metalness: 0.5
  });
  const railGeo = new THREE.BoxGeometry(TRACK_HALF * 2, 0.08, 0.12);
  const railFront = new THREE.Mesh(railGeo, railMat);
  railFront.position.set(0, DECK_TOP_Y + 0.04, 0.96);
  const railBack = new THREE.Mesh(railGeo, railMat);
  railBack.position.set(0, DECK_TOP_Y + 0.04, -0.96);
  trackGroup.add(railFront, railBack);

  // Scale ruler tick marks along the track deck
  const tickPts = [];
  for (let x = -6; x <= 6; x += 1) {
    const halfW = x === 0 ? 0.78 : 0.42;
    tickPts.push(x, DECK_TOP_Y + 0.015, -halfW, x, DECK_TOP_Y + 0.015, halfW);
  }
  const tickGeo = new THREE.BufferGeometry();
  tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickPts, 3));
  const ticks = new THREE.LineSegments(
    tickGeo,
    new THREE.LineBasicMaterial({ color: 0x64748B, transparent: true, opacity: 0.55 })
  );
  trackGroup.add(ticks);

  // Left & Right End Bumpers
  const bumperBaseGeo = new THREE.BoxGeometry(0.42, 0.96, 2.15);
  const bumperBaseMat = new THREE.MeshStandardMaterial({ color: 0x0F172A, roughness: 0.5, metalness: 0.45 });
  const bumperPadGeo = new THREE.BoxGeometry(0.16, 0.72, 1.85);
  const bumperPadMat = new THREE.MeshStandardMaterial({
    color: 0xFB7185,
    emissive: 0xFB7185,
    emissiveIntensity: 0.35,
    roughness: 0.4
  });

  [-1, 1].forEach((side) => {
    const base = new THREE.Mesh(bumperBaseGeo, bumperBaseMat);
    base.position.set(side * (TRACK_HALF - 0.15), 0.48, 0);
    const pad = new THREE.Mesh(bumperPadGeo, bumperPadMat);
    pad.position.set(side * (TRACK_HALF - 0.42), 0.52, 0);
    trackGroup.add(base, pad);
  });

  // --- Spheres A (Cyan) & B (Gold) ---
  const unitSphereGeo = new THREE.SphereGeometry(1, 20, 16);
  const matA = new THREE.MeshStandardMaterial({
    color: 0x38BDF8,
    emissive: 0x0EA5E9,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.25
  });
  const matB = new THREE.MeshStandardMaterial({
    color: 0xFBBF24,
    emissive: 0xD97706,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.25
  });

  const sphereA = new THREE.Mesh(unitSphereGeo, matA);
  const sphereB = new THREE.Mesh(unitSphereGeo, matB);
  scene.add(sphereA, sphereB);

  // --- Live 3D Velocity ArrowHelpers ---
  const arrowA = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(), 1.5, 0x38BDF8, 0.42, 0.24);
  const arrowB = new THREE.ArrowHelper(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(), 0.7, 0xFBBF24, 0.34, 0.2);
  scene.add(arrowA, arrowB);

  // --- Expanding Impact Shockwave Rings ---
  const shockMatOuter = new THREE.MeshBasicMaterial({
    color: 0xA78BFA,
    transparent: true,
    opacity: 0
  });
  const shockOuter = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.045, 10, 32), shockMatOuter);
  shockOuter.rotation.y = Math.PI * 0.5;
  shockOuter.visible = false;

  const shockMatInner = new THREE.MeshBasicMaterial({
    color: 0x38BDF8,
    transparent: true,
    opacity: 0
  });
  const shockInner = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.035, 10, 28), shockMatInner);
  shockInner.rotation.y = Math.PI * 0.5;
  shockInner.visible = false;
  scene.add(shockOuter, shockInner);

  // Sticky coupling ring shown when spheres fuse together at e = 0
  const bondMat = new THREE.MeshBasicMaterial({
    color: 0x34D399,
    transparent: true,
    opacity: 0.88
  });
  const bondRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 10, 28), bondMat);
  bondRing.rotation.y = Math.PI * 0.5;
  bondRing.visible = false;
  scene.add(bondRing);

  // --- Simulation State ---
  let eRest = 1.0;
  let mA = 3;
  let rA = radiusForMass(mA);
  const rB = radiusForMass(MASS_B);
  let xA = INIT_XA;
  let xB = INIT_XB;
  let vA = INIT_VA;
  let vB = INIT_VB;
  let moving = false;
  let collided = false;
  let stuck = false;
  let missionDone = false;
  let keBefore = 0.5 * mA * INIT_VA * INIT_VA + 0.5 * MASS_B * INIT_VB * INIT_VB;
  let shockElapsed = -1;
  let flashElapsed = -1;
  let disposed = false;

  const dirPosX = new THREE.Vector3(1, 0, 0);
  const dirNegX = new THREE.Vector3(-1, 0, 0);

  // --- HUD Telemetry ---
  hudEl.innerHTML = `
    <span data-hud="p" class="px-2.5 py-1 rounded-lg bg-night/85 border border-violetPop/30 text-xs font-mono tabular-nums font-bold text-violetPop">p_total: 9.0 kg·m/s</span>
    <span data-hud="ke" class="px-2.5 py-1 rounded-lg bg-night/85 border border-goldStar/30 text-xs font-mono tabular-nums font-bold text-goldStar">KE: 25.5 J</span>
    <span data-hud="vel" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-[11px] font-mono tabular-nums text-slate-200">vA +4.0 | vB -1.0 m/s</span>
  `;
  const hudP = hudEl.querySelector('[data-hud="p"]');
  const hudKE = hudEl.querySelector('[data-hud="ke"]');
  const hudVel = hudEl.querySelector('[data-hud="vel"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex items-center justify-between text-xs mb-1">
          <span class="text-violetPop font-semibold">Elasticity (e)</span>
          <span data-ctrl="eVal" class="font-mono tabular-nums font-bold text-white">${elasticityLabel(eRest)}</span>
        </div>
        <input data-ctrl="eRange" type="range" min="0" max="1" step="0.25" value="1" aria-label="Elasticity" />
        <div class="flex justify-between text-[10px] font-mono text-slate-400 mt-0.5">
          <span>0% Sticky</span><span>50%</span><span>100% Bouncy</span>
        </div>
      </div>

      <div>
        <div class="flex items-center justify-between text-xs mb-1">
          <span class="text-skyPop font-semibold">Cyan Sphere Mass (mA)</span>
          <span data-ctrl="mVal" class="font-mono tabular-nums font-bold text-skyPop">${mA} kg <span class="text-slate-400 font-normal">(Gold mB = ${MASS_B} kg)</span></span>
        </div>
        <input data-ctrl="mRange" type="range" min="1" max="6" step="1" value="3" aria-label="Mass A" />
      </div>

      <div class="flex gap-2 pt-0.5">
        <button type="button" data-ctrl="go" class="btn-game btn-violet flex-1 py-2.5 px-3 rounded-xl font-display font-bold text-sm flex items-center justify-center gap-2">
          <i data-lucide="zap" class="w-4 h-4"></i>
          <span>Collide Spheres</span>
        </button>
        <button type="button" data-ctrl="reset" aria-label="Reset spheres" class="btn-game btn-slate px-3.5 py-2.5 rounded-xl font-display font-bold text-sm flex items-center justify-center">
          <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const eRange = controlsEl.querySelector('[data-ctrl="eRange"]');
  const eValEl = controlsEl.querySelector('[data-ctrl="eVal"]');
  const mRange = controlsEl.querySelector('[data-ctrl="mRange"]');
  const mValEl = controlsEl.querySelector('[data-ctrl="mVal"]');
  const goBtn = controlsEl.querySelector('[data-ctrl="go"]');
  const resetBtn = controlsEl.querySelector('[data-ctrl="reset"]');

  function emitLiveState() {
    if (disposed || !onLiveStateChange) return;
    const pTot = mA * vA + MASS_B * vB;
    const keTot = 0.5 * mA * vA * vA + 0.5 * MASS_B * vB * vB;
    const phase = collided ? (stuck ? 'stuck together after inelastic collision' : 'separated after collision') : (moving ? 'approaching collision' : 'ready to collide');
    onLiveStateChange(
      `Collision Track: Elasticity=${Math.round(eRest * 100)}%, mA=${mA} kg, mB=${MASS_B} kg, vA=${vA.toFixed(1)} m/s, vB=${vB.toFixed(1)} m/s, p_total=${pTot.toFixed(1)} kg·m/s, KE_total=${keTot.toFixed(1)} J (${phase}).`
    );
  }

  function updateArrow(arrow, x, radius, vel) {
    const speed = Math.abs(vel);
    if (speed < 0.08) {
      arrow.visible = false;
      return;
    }
    arrow.visible = true;
    arrow.position.set(x, DECK_TOP_Y + radius * 2 + 0.34, 0);
    arrow.setDirection(vel >= 0 ? dirPosX : dirNegX);
    const len = Math.min(3.3, Math.max(0.45, speed * 0.48));
    const headLen = Math.min(0.44, len * 0.38);
    const headWid = headLen * 0.58;
    arrow.setLength(len, headLen, headWid);
  }

  let lastHudPText = '';
  let lastHudPClass = '';
  let lastHudKEText = '';
  let lastHudKEClass = '';
  let lastHudVelText = '';

  function syncVisuals() {
    rA = radiusForMass(mA);
    sphereA.scale.set(rA, rA, rA);
    sphereB.scale.set(rB, rB, rB);
    sphereA.position.set(xA, DECK_TOP_Y + rA, 0);
    sphereB.position.set(xB, DECK_TOP_Y + rB, 0);

    updateArrow(arrowA, xA, rA, vA);
    updateArrow(arrowB, xB, rB, vB);

    if (stuck) {
      bondRing.visible = true;
      bondRing.position.set(xA + rA, DECK_TOP_Y + (rA + rB) * 0.5, 0);
    } else {
      bondRing.visible = false;
    }

    const pTot = mA * vA + MASS_B * vB;
    const keTot = 0.5 * mA * vA * vA + 0.5 * MASS_B * vB * vB;

    if (hudP) {
      const nextPText = collided
        ? `p_total: ${pTot.toFixed(1)} kg·m/s (Conserved)`
        : `p_total: ${pTot.toFixed(1)} kg·m/s`;
      const nextPClass = collided
        ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-mintPop/50 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-violetPop/30 text-xs font-mono tabular-nums font-bold text-violetPop';
      if (nextPText !== lastHudPText) {
        hudP.textContent = nextPText;
        lastHudPText = nextPText;
      }
      if (nextPClass !== lastHudPClass) {
        hudP.className = nextPClass;
        lastHudPClass = nextPClass;
      }
    }
    if (hudKE) {
      let nextKEText;
      let nextKEClass;
      if (collided && keBefore > 0.01 && keTot < keBefore - 0.15) {
        const lossPct = Math.round(((keBefore - keTot) / keBefore) * 100);
        nextKEText = `KE: ${keTot.toFixed(1)} J (-${lossPct}% heat)`;
        nextKEClass = 'px-2.5 py-1 rounded-lg bg-night/85 border border-coralPop/40 text-xs font-mono tabular-nums font-bold text-coralPop';
      } else {
        nextKEText = `KE: ${keTot.toFixed(1)} J`;
        nextKEClass = 'px-2.5 py-1 rounded-lg bg-night/85 border border-goldStar/30 text-xs font-mono tabular-nums font-bold text-goldStar';
      }
      if (nextKEText !== lastHudKEText) {
        hudKE.textContent = nextKEText;
        lastHudKEText = nextKEText;
      }
      if (nextKEClass !== lastHudKEClass) {
        hudKE.className = nextKEClass;
        lastHudKEClass = nextKEClass;
      }
    }
    if (hudVel) {
      const signA = vA >= 0 ? '+' : '';
      const signB = vB >= 0 ? '+' : '';
      const nextVelText = `vA ${signA}${vA.toFixed(1)} | vB ${signB}${vB.toFixed(1)} m/s`;
      if (nextVelText !== lastHudVelText) {
        hudVel.textContent = nextVelText;
        lastHudVelText = nextVelText;
      }
    }
  }

  function resetTrack(announce) {
    xA = INIT_XA;
    xB = INIT_XB;
    vA = INIT_VA;
    vB = INIT_VB;
    keBefore = 0.5 * mA * INIT_VA * INIT_VA + 0.5 * MASS_B * INIT_VB * INIT_VB;
    moving = false;
    collided = false;
    stuck = false;
    shockElapsed = -1;
    flashElapsed = -1;
    shockOuter.visible = false;
    shockInner.visible = false;
    matA.emissiveIntensity = 0.35;
    matB.emissiveIntensity = 0.35;
    syncVisuals();
    if (announce) emitLiveState();
  }

  function launchCollision() {
    SFX.launch();
    resetTrack(false);
    moving = true;
    emitLiveState();
  }

  eRange.oninput = (ev) => {
    eRest = parseFloat(ev.target.value);
    SFX.tick();
    eValEl.textContent = elasticityLabel(eRest);
    if (!moving) {
      resetTrack(false);
    }
    emitLiveState();
  };

  mRange.oninput = (ev) => {
    mA = parseInt(ev.target.value, 10);
    SFX.tick();
    mValEl.innerHTML = `${mA} kg <span class="text-slate-400 font-normal">(Gold mB = ${MASS_B} kg)</span>`;
    resetTrack(false);
    emitLiveState();
  };

  goBtn.onclick = () => {
    launchCollision();
  };

  resetBtn.onclick = () => {
    SFX.tap();
    resetTrack(true);
  };

  resetTrack(true);

  lab.startLoop((dt) => {
    if (disposed) return;

    if (moving) {
      xA += vA * dt;
      xB += vB * dt;

      // Exact 1D collision check
      const minDist = rA + rB;
      if (!collided && xB - xA <= minDist && vA > vB) {
        const overlap = minDist - (xB - xA);
        xA -= overlap * 0.5;
        xB += overlap * 0.5;

        const nvA = ((mA - eRest * MASS_B) * vA + (1 + eRest) * MASS_B * vB) / (mA + MASS_B);
        const nvB = ((MASS_B - eRest * mA) * vB + (1 + eRest) * mA * vA) / (mA + MASS_B);
        vA = nvA;
        vB = nvB;
        collided = true;
        stuck = eRest === 0;

        // Trigger shockwave torus at contact point
        const contactX = xA + rA;
        const contactY = DECK_TOP_Y + (rA + rB) * 0.5;
        shockOuter.position.set(contactX, contactY, 0);
        shockInner.position.set(contactX, contactY, 0);
        shockMatOuter.color.setHex(stuck ? 0x34D399 : 0xA78BFA);
        shockOuter.visible = true;
        shockInner.visible = true;
        shockElapsed = 0;
        flashElapsed = 0;

        SFX.impact();

        if (stuck && !missionDone) {
          missionDone = true;
          SFX.correct();
          if (onMissionComplete) onMissionComplete('Momentum Conserved!');
        }
        emitLiveState();
      }

      // Stop smoothly at end bumpers while preserving post-collision velocity readouts
      if (xA - rA <= -BUMPER_LIMIT) {
        xA = -BUMPER_LIMIT + rA;
        moving = false;
      } else if (xB + rB >= BUMPER_LIMIT) {
        xB = BUMPER_LIMIT - rB;
        if (stuck) xA = xB - (rA + rB);
        moving = false;
      }
    }

    // Animate impact shockwave ring expansion
    if (shockElapsed >= 0) {
      shockElapsed += dt;
      const t = shockElapsed / 0.65;
      if (t >= 1) {
        shockElapsed = -1;
        shockOuter.visible = false;
        shockInner.visible = false;
      } else {
        const ease = 1 - Math.pow(1 - t, 3);
        const sc1 = 0.4 + ease * 3.0;
        const sc2 = 0.3 + ease * 2.0;
        shockOuter.scale.set(sc1, sc1, sc1);
        shockInner.scale.set(sc2, sc2, sc2);
        shockMatOuter.opacity = (1 - t) * 0.9;
        shockMatInner.opacity = (1 - t) * 0.7;
      }
    }

    // Subtle emissive impact flash on spheres
    if (flashElapsed >= 0) {
      flashElapsed += dt;
      const ft = flashElapsed / 0.35;
      if (ft >= 1) {
        flashElapsed = -1;
        matA.emissiveIntensity = 0.35;
        matB.emissiveIntensity = 0.35;
      } else {
        const boost = (1 - ft) * 0.65;
        matA.emissiveIntensity = 0.35 + boost;
        matB.emissiveIntensity = 0.35 + boost;
      }
    }

    // Subtle pulse on sticky bond ring
    if (stuck) {
      const pulse = 1 + 0.08 * Math.sin(performance.now() * 0.008);
      bondRing.scale.set(pulse, pulse, pulse);
    }

    syncVisuals();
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
