import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

const POLARIS_DEG = 33;
const LOCK_MIN_DEG = 30;
const LOCK_MAX_DEG = 36;
const STAR_RADIUS = 5.6;
const INIT_SIGHT_DEG = 16;
const UP_Y = new THREE.Vector3(0, 1, 0);

const HUBS = [
  {
    key: 'baghdad',
    name: 'Baghdad',
    tag: 'Algebra',
    color: 0x38BDF8,
    pos: new THREE.Vector3(-3.35, -1.65, 1.55)
  },
  {
    key: 'hangzhou',
    name: 'Hangzhou',
    tag: 'Compass/Print',
    color: 0x34D399,
    pos: new THREE.Vector3(3.35, -1.65, 1.55)
  },
  {
    key: 'timbuktu',
    name: 'Timbuktu',
    tag: 'Manuscripts',
    color: 0xFBBF24,
    pos: new THREE.Vector3(0, -2.05, -2.75)
  }
];

function buildCurvedArc(pA, pB, liftY, colorHex) {
  const segs = 20;
  const pts = new Float32Array((segs + 1) * 3);
  const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5);
  mid.y += liftY;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const u = 1 - t;
    pts[i * 3] = u * u * pA.x + 2 * u * t * mid.x + t * t * pB.x;
    pts[i * 3 + 1] = u * u * pA.y + 2 * u * t * mid.y + t * t * pB.y;
    pts[i * 3 + 2] = u * u * pA.z + 2 * u * t * mid.z + t * t * pB.z;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
  const mat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.9 });
  const line = new THREE.Line(geo, mat);
  line.visible = false;
  return line;
}

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  scene.children.forEach((child) => {
    if (child.type === 'GridHelper') child.visible = false;
  });

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 11.4,
    theta: 0.24,
    phi: 1.24,
    target: new THREE.Vector3(0, 0.25, 0),
    minRadius: 7.0,
    maxRadius: 20.0,
    minPhi: 0.32,
    maxPhi: 1.85
  });

  // --- Celestial Star Dome & Meridian Arcs ---
  const starCount = 68;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const phi = Math.acos(1 - ((i + 0.5) / starCount) * 1.15);
    const theta = i * 2.39996323;
    const rad = 7.4 + (i % 4) * 0.65;
    starPos[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = rad * Math.cos(phi) + 0.6;
    starPos[i * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  scene.add(
    new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xE2E8F0, size: 0.16, transparent: true, opacity: 0.72 })
    )
  );

  // Subtle celestial horizon + sighting meridian wireframe
  const domePts = [];
  const domeSegs = 36;
  const domeR = 5.6;
  for (let i = 0; i < domeSegs; i++) {
    const a0 = (i / domeSegs) * Math.PI * 2;
    const a1 = ((i + 1) / domeSegs) * Math.PI * 2;
    domePts.push(
      Math.cos(a0) * domeR, 0, Math.sin(a0) * domeR,
      Math.cos(a1) * domeR, 0, Math.sin(a1) * domeR
    );
  }
  for (let i = 0; i < 18; i++) {
    const a0 = (i / 18) * Math.PI;
    const a1 = ((i + 1) / 18) * Math.PI;
    domePts.push(
      Math.cos(a0) * domeR, Math.sin(a0) * domeR, 0,
      Math.cos(a1) * domeR, Math.sin(a1) * domeR, 0
    );
  }
  const domeGeo = new THREE.BufferGeometry();
  domeGeo.setAttribute('position', new THREE.Float32BufferAttribute(domePts, 3));
  scene.add(
    new THREE.LineSegments(
      domeGeo,
      new THREE.LineBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.22 })
    )
  );

  // --- Polaris North Star Beacon at 33 deg Altitude (Baghdad's Latitude) ---
  const polRad = (POLARIS_DEG * Math.PI) / 180;
  const polarisPos = new THREE.Vector3(
    Math.cos(polRad) * STAR_RADIUS,
    Math.sin(polRad) * STAR_RADIUS,
    0
  );
  const polarisCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 14, 12),
    new THREE.MeshStandardMaterial({
      color: 0xFEF08A,
      emissive: 0xFBBF24,
      emissiveIntensity: 0.95,
      roughness: 0.15
    })
  );
  polarisCore.position.copy(polarisPos);
  const polarisHalo = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xFBBF24, transparent: true, opacity: 0.25 })
  );
  polarisHalo.position.copy(polarisPos);

  const lockRingMat = new THREE.MeshBasicMaterial({
    color: 0x34D399,
    transparent: true,
    opacity: 0.95
  });
  const polarisLockRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.055, 10, 28), lockRingMat);
  polarisLockRing.position.copy(polarisPos);
  polarisLockRing.visible = false;
  scene.add(polarisCore, polarisHalo, polarisLockRing);

  // --- Ornate 3D Golden-Brass Astrolabe ---
  const astroGroup = new THREE.Group();
  scene.add(astroGroup);

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xD97706,
    emissive: 0x92400E,
    emissiveIntensity: 0.24,
    roughness: 0.28,
    metalness: 0.65
  });
  const brightGoldMat = new THREE.MeshStandardMaterial({
    color: 0xFBBF24,
    emissive: 0xD97706,
    emissiveIntensity: 0.32,
    roughness: 0.24,
    metalness: 0.62
  });

  // Outer Mater Ring
  const materRing = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.13, 12, 44), brassMat);
  astroGroup.add(materRing);

  // Throne (Kursi) & Top Suspension Ring
  const throne = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.42, 6), brassMat);
  throne.position.set(0, 2.55, 0);
  const suspRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.048, 8, 22), brightGoldMat);
  suspRing.position.set(0, 2.9, 0);
  astroGroup.add(throne, suspRing);

  // Inner Tympan Plate
  const plateGeo = new THREE.CylinderGeometry(2.14, 2.14, 0.05, 24);
  plateGeo.rotateX(Math.PI * 0.5);
  const tympanPlate = new THREE.Mesh(
    plateGeo,
    new THREE.MeshStandardMaterial({
      color: 0x1E2949,
      emissive: 0x0F172A,
      emissiveIntensity: 0.2,
      transparent: true,
      opacity: 0.62,
      roughness: 0.4
    })
  );
  astroGroup.add(tympanPlate);

  // Etched latitude rings on tympan
  const innerRing1 = new THREE.Mesh(
    new THREE.TorusGeometry(1.45, 0.025, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0xF59E0B, transparent: true, opacity: 0.5 })
  );
  const innerRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(0.82, 0.022, 8, 24),
    new THREE.MeshBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.4 })
  );
  innerRing1.position.z = 0.04;
  innerRing2.position.z = 0.04;
  astroGroup.add(innerRing1, innerRing2);

  // Graduated Degree Rim ticks (every 10 degrees)
  const tickPts = [];
  for (let deg = 0; deg < 360; deg += 10) {
    const a = (deg * Math.PI) / 180;
    const rIn = deg % 30 === 0 ? 1.98 : 2.1;
    const rOut = 2.26;
    tickPts.push(
      Math.cos(a) * rIn, Math.sin(a) * rIn, 0.06,
      Math.cos(a) * rOut, Math.sin(a) * rOut, 0.06
    );
  }
  const tickGeo = new THREE.BufferGeometry();
  tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickPts, 3));
  astroGroup.add(
    new THREE.LineSegments(
      tickGeo,
      new THREE.LineBasicMaterial({ color: 0xFDE047, transparent: true, opacity: 0.72 })
    )
  );

  // Rotating Rete (Ecliptic Ring + Star Pointers)
  const reteGroup = new THREE.Group();
  reteGroup.position.z = 0.09;
  const eclipticRing = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.042, 8, 32), brightGoldMat);
  eclipticRing.position.set(0.24, 0.2, 0);
  reteGroup.add(eclipticRing);

  const ptrGeo = new THREE.ConeGeometry(0.055, 0.34, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    const ptr = new THREE.Mesh(ptrGeo, brightGoldMat);
    ptr.position.set(Math.cos(a) * 1.48, Math.sin(a) * 1.48, 0);
    ptr.rotation.z = a + Math.PI * 0.5;
    reteGroup.add(ptr);
  }
  astroGroup.add(reteGroup);

  // Pivoting Alidade Sighting Bar
  const alidadeGroup = new THREE.Group();
  alidadeGroup.position.z = 0.16;
  const ruleBar = new THREE.Mesh(new THREE.BoxGeometry(4.55, 0.15, 0.07), brightGoldMat);
  const centerPinGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.18, 12);
  centerPinGeo.rotateX(Math.PI * 0.5);
  const centerPin = new THREE.Mesh(centerPinGeo, brassMat);
  const vaneGeo = new THREE.BoxGeometry(0.08, 0.28, 0.22);
  const vaneL = new THREE.Mesh(vaneGeo, brightGoldMat);
  vaneL.position.set(-1.72, 0.14, 0.08);
  const vaneR = new THREE.Mesh(vaneGeo, brightGoldMat);
  vaneR.position.set(1.72, 0.14, 0.08);
  alidadeGroup.add(ruleBar, centerPin, vaneL, vaneR);
  astroGroup.add(alidadeGroup);

  // Glowing Sighting Ray from center toward star dome
  const rayMat = new THREE.MeshStandardMaterial({
    color: 0x38BDF8,
    emissive: 0x38BDF8,
    emissiveIntensity: 0.9,
    transparent: true,
    opacity: 0.85
  });
  const rayCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1, 8), rayMat);
  const rayLineArr = new Float32Array(6);
  const rayLineGeo = new THREE.BufferGeometry();
  rayLineGeo.setAttribute('position', new THREE.BufferAttribute(rayLineArr, 3));
  const rayLineMat = new THREE.LineBasicMaterial({ color: 0x38BDF8 });
  const rayLine = new THREE.Line(rayLineGeo, rayLineMat);
  scene.add(rayCyl, rayLine);

  // --- 3 Golden Age Scholar Hub Orbs & Connecting Knowledge Arcs ---
  const hubMeshes = [];
  const hubToAstroArcs = [];
  const hubPairArcs = [];
  const astroBase = new THREE.Vector3(0, -1.65, 0);

  const hubCoreGeo = new THREE.SphereGeometry(0.32, 14, 12);
  const hubRingGeo = new THREE.TorusGeometry(0.5, 0.036, 8, 24);

  HUBS.forEach((hub) => {
    const g = new THREE.Group();
    g.position.copy(hub.pos);
    const coreMat = new THREE.MeshStandardMaterial({
      color: hub.color,
      emissive: hub.color,
      emissiveIntensity: 0.22,
      roughness: 0.3,
      metalness: 0.25
    });
    const ringMat = new THREE.MeshBasicMaterial({
      color: hub.color,
      transparent: true,
      opacity: 0.3
    });
    const core = new THREE.Mesh(hubCoreGeo, coreMat);
    const ring = new THREE.Mesh(hubRingGeo, ringMat);
    ring.rotation.x = Math.PI * 0.5;
    g.add(core, ring);
    scene.add(g);
    hubMeshes.push({ group: g, coreMat, ringMat, ring });

    const spokeArc = buildCurvedArc(hub.pos, astroBase, 0.85, hub.color);
    scene.add(spokeArc);
    hubToAstroArcs.push(spokeArc);
  });

  // Pairwise arcs between hubs (0-1, 1-2, 2-0)
  const pairs = [[0, 1], [1, 2], [2, 0]];
  pairs.forEach(([a, b]) => {
    const arc = buildCurvedArc(HUBS[a].pos, HUBS[b].pos, 1.15, 0xFBBF24);
    scene.add(arc);
    hubPairArcs.push({ a, b, line: arc });
  });

  // --- State ---
  let sightDeg = INIT_SIGHT_DEG;
  const linked = { baghdad: false, hangzhou: false, timbuktu: false };
  let wasLocked = false;
  let missionDone = false;
  let clock = 0;
  let disposed = false;

  // --- HUD Telemetry ---
  hudEl.innerHTML = `
    <span data-hud="sight" class="px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/35 text-xs font-mono tabular-nums font-bold text-skyPop">Sight: ${INIT_SIGHT_DEG}°</span>
    <span data-hud="polaris" class="px-2.5 py-1 rounded-lg bg-night/85 border border-goldStar/35 text-xs font-mono tabular-nums font-bold text-goldStar">Polaris: 33° N</span>
    <span data-hud="hubs" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/15 text-xs font-mono tabular-nums font-bold text-slate-200">Hubs: 0 / 3</span>
  `;
  const hudSight = hudEl.querySelector('[data-hud="sight"]');
  const hudHubs = hudEl.querySelector('[data-hud="hubs"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex flex-wrap items-center justify-between gap-1 text-xs mb-1">
          <span class="text-goldStar font-semibold flex items-center gap-1.5">
            <i data-lucide="telescope" class="w-3.5 h-3.5"></i>
            <span>Alidade Sight Angle</span>
          </span>
          <span data-ctrl="angVal" class="font-mono tabular-nums font-bold text-white">${INIT_SIGHT_DEG}°</span>
        </div>
        <input data-ctrl="angRange" type="range" min="10" max="65" step="1" value="${INIT_SIGHT_DEG}" aria-label="Alidade Sight Angle" />
        <div class="flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono tabular-nums text-slate-400 mt-0.5">
          <span>10° Horizon</span>
          <span class="text-goldStar">Polaris Target: 33° N</span>
          <span>65° High Sky</span>
        </div>
      </div>

      <div>
        <div class="text-[11px] font-semibold text-skyPop mb-1.5 flex items-center gap-1.5">
          <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
          <span>Link Golden Age Knowledge Hubs</span>
        </div>
        <div class="grid grid-cols-3 gap-1.5">
          ${HUBS.map((h) => `
            <button type="button" data-hub="${h.key}" class="btn-game btn-slate py-2 px-1.5 rounded-xl font-display font-bold text-[11px] leading-tight text-center">
              <div>${h.name}</div>
              <div class="font-mono text-[9px] opacity-80">${h.tag}</div>
            </button>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const angRange = controlsEl.querySelector('[data-ctrl="angRange"]');
  const angValEl = controlsEl.querySelector('[data-ctrl="angVal"]');
  const hubBtns = Array.from(controlsEl.querySelectorAll('[data-hub]'));

  let lastSightText = '';
  let lastSightClass = '';
  let lastHubsText = '';
  let lastHubsClass = '';

  const rayDir = new THREE.Vector3();

  function countLinked() {
    return (linked.baghdad ? 1 : 0) + (linked.hangzhou ? 1 : 0) + (linked.timbuktu ? 1 : 0);
  }

  function emitLiveState() {
    if (disposed || !onLiveStateChange) return;
    const locked = sightDeg >= LOCK_MIN_DEG && sightDeg <= LOCK_MAX_DEG;
    const linkedList = HUBS.filter((h) => linked[h.key]).map((h) => h.name);
    onLiveStateChange(
      `Golden Age Astrolabe: alidade=${sightDeg}° (Polaris at 33° N, ${locked ? 'LOCKED' : 'aligning'}), linked hubs=${linkedList.length}/3 (${linkedList.join(', ') || 'none'}).`
    );
  }

  function syncScene(allowSfx) {
    const rad = (sightDeg * Math.PI) / 180;
    const isLocked = sightDeg >= LOCK_MIN_DEG && sightDeg <= LOCK_MAX_DEG;
    const nLinked = countLinked();

    alidadeGroup.rotation.z = rad;
    angValEl.textContent = `${sightDeg}°`;

    // Update sighting ray cylinder + centerline
    const endX = Math.cos(rad) * STAR_RADIUS;
    const endY = Math.sin(rad) * STAR_RADIUS;
    rayCyl.position.set(endX * 0.5, endY * 0.5, 0.14);
    rayCyl.scale.set(isLocked ? 1.35 : 1.0, STAR_RADIUS, isLocked ? 1.35 : 1.0);
    rayDir.set(Math.cos(rad), Math.sin(rad), 0);
    rayCyl.quaternion.setFromUnitVectors(UP_Y, rayDir);

    rayLineArr[0] = 0;    rayLineArr[1] = 0;    rayLineArr[2] = 0.14;
    rayLineArr[3] = endX; rayLineArr[4] = endY; rayLineArr[5] = 0.14;
    rayLineGeo.attributes.position.needsUpdate = true;

    const rayHex = isLocked ? 0x34D399 : 0x38BDF8;
    rayMat.color.setHex(rayHex);
    rayMat.emissive.setHex(rayHex);
    rayLineMat.color.setHex(rayHex);
    polarisLockRing.visible = isLocked;

    if (allowSfx && isLocked && !wasLocked) {
      SFX.impact();
    }
    wasLocked = isLocked;

    // Update hub visuals & connecting arcs
    HUBS.forEach((hub, idx) => {
      const on = linked[hub.key];
      hubMeshes[idx].coreMat.emissiveIntensity = on ? 0.85 : 0.2;
      hubMeshes[idx].ringMat.opacity = on ? 0.92 : 0.28;
      hubToAstroArcs[idx].visible = on;
    });

    hubPairArcs.forEach((p) => {
      p.line.visible = linked[HUBS[p.a].key] && linked[HUBS[p.b].key];
    });

    hubBtns.forEach((btn) => {
      const k = btn.getAttribute('data-hub');
      const on = linked[k];
      btn.className = `btn-game ${on ? 'btn-gold' : 'btn-slate'} py-2 px-1.5 rounded-xl font-display font-bold text-[11px] leading-tight text-center`;
    });

    // Cached HUD updates
    if (hudSight) {
      const nextText = isLocked ? `Sight: ${sightDeg}° · Polaris Lock!` : `Sight: ${sightDeg}°`;
      const nextClass = isLocked
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/55 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/35 text-xs font-mono tabular-nums font-bold text-skyPop';
      if (nextText !== lastSightText) {
        hudSight.textContent = nextText;
        lastSightText = nextText;
      }
      if (nextClass !== lastSightClass) {
        hudSight.className = nextClass;
        lastSightClass = nextClass;
      }
    }

    if (hudHubs) {
      const nextHText = `Hubs: ${nLinked} / 3`;
      const nextHClass = nLinked === 3
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/55 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/15 text-xs font-mono tabular-nums font-bold text-slate-200';
      if (nextHText !== lastHubsText) {
        hudHubs.textContent = nextHText;
        lastHubsText = nextHText;
      }
      if (nextHClass !== lastHubsClass) {
        hudHubs.className = nextHClass;
        lastHubsClass = nextHClass;
      }
    }

    // Star 1 Mission: Align to Polaris (30-36 deg) AND link all 3 hubs
    if (!missionDone && isLocked && nLinked === 3) {
      missionDone = true;
      SFX.correct();
      if (onMissionComplete) onMissionComplete('Golden Age Network Aligned!');
    }
  }

  angRange.oninput = (ev) => {
    sightDeg = parseInt(ev.target.value, 10);
    SFX.tick();
    syncScene(true);
    emitLiveState();
  };

  hubBtns.forEach((btn) => {
    btn.onclick = () => {
      const k = btn.getAttribute('data-hub');
      linked[k] = !linked[k];
      SFX.tap();
      syncScene(true);
      emitLiveState();
    };
  });

  syncScene(false);
  emitLiveState();

  lab.startLoop((dt) => {
    if (disposed) return;
    clock += dt;

    reteGroup.rotation.z -= dt * 0.22;

    if (polarisLockRing.visible) {
      const s = 0.94 + 0.1 * Math.sin(clock * 5.2);
      polarisLockRing.scale.set(s, s, s);
      polarisLockRing.rotation.z += dt * 0.8;
    }

    for (let i = 0; i < hubMeshes.length; i++) {
      const h = hubMeshes[i];
      const on = linked[HUBS[i].key];
      h.ring.rotation.z += dt * (on ? 1.4 : 0.4);
      h.group.position.y = HUBS[i].pos.y + Math.sin(clock * 2.0 + i * 2.1) * 0.08;
    }
  });

  return {
    get isFallback() {
      return lab.isFallback;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      if (angRange) angRange.oninput = null;
      hubBtns.forEach((btn) => { btn.onclick = null; });
      if (orbit && typeof orbit.dispose === 'function') orbit.dispose();
      lab.dispose();
    },
    resetCamera() {
      if (orbit && typeof orbit.reset === 'function') orbit.reset();
    }
  };
}
