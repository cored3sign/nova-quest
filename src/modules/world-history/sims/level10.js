import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

const EARTH_R = 2.65;
const UP_Y = new THREE.Vector3(0, 1, 0);

const CONTINENTS = [
  { name: 'N. America', lat: 38, lon: -95, r: 0.72 },
  { name: 'Europe', lat: 50, lon: 14, r: 0.56 },
  { name: 'Asia', lat: 34, lon: 98, r: 0.85 },
  { name: 'Africa', lat: 6, lon: 20, r: 0.74 },
  { name: 'S. America', lat: -16, lon: -58, r: 0.62 },
  { name: 'Oceania', lat: -25, lon: 134, r: 0.52 }
];

const MILESTONES = [
  { id: 0, year: '1900', label: 'Telegraph', detail: 'Undersea cables link continents in minutes' },
  { id: 1, year: '1945', label: 'UN Diplomacy', detail: 'Global charter & multilateral peacekeeping' },
  { id: 2, year: '1969', label: 'Moon Landing', detail: 'Apollo 11 reaches lunar orbit & Tranquility Base' },
  { id: 3, year: '2000s', label: 'Internet', detail: 'Fiber optics & satellites unite Earth in real time' }
];

function latLonToVec3(latDeg, lonDeg, r, out) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const cl = Math.cos(lat);
  out.set(r * cl * Math.sin(lon), r * Math.sin(lat), r * cl * Math.cos(lon));
  return out;
}

function buildIntercontinentalArc(vA, vB, lift, colorHex) {
  const segs = 20;
  const arr = new Float32Array((segs + 1) * 3);
  const p = new THREE.Vector3();
  const nA = vA.clone().normalize();
  const nB = vB.clone().normalize();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    p.copy(nA).lerp(nB, t).normalize();
    const r = EARTH_R + 0.08 + Math.sin(t * Math.PI) * lift;
    p.multiplyScalar(r);
    arr[i * 3] = p.x;
    arr[i * 3 + 1] = p.y;
    arr[i * 3 + 2] = p.z;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const mat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.92 });
  const line = new THREE.Line(geo, mat);
  line.visible = false;
  return { line, mat };
}

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  scene.children.forEach((child) => {
    if (child.type === 'GridHelper') child.visible = false;
  });

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.2,
    theta: 0.45,
    phi: 1.16,
    target: new THREE.Vector3(0, 0, 0),
    minRadius: 7.2,
    maxRadius: 21.0,
    minPhi: 0.28,
    maxPhi: 2.15
  });

  // --- Deep-Space Starfield ---
  const starArr = new Float32Array(54 * 3);
  for (let i = 0; i < 54; i++) {
    const th = i * 2.39996323;
    const ph = Math.acos(1 - 2 * ((i + 0.5) / 54));
    const rad = 18.5 + (i % 5) * 1.4;
    starArr[i * 3] = rad * Math.sin(ph) * Math.cos(th);
    starArr[i * 3 + 1] = rad * Math.cos(ph);
    starArr[i * 3 + 2] = rad * Math.sin(ph) * Math.sin(th);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starArr, 3));
  scene.add(
    new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xCBD5E1, size: 0.16, transparent: true, opacity: 0.58 })
    )
  );

  // --- Modern Earth Assembly (Rotates gently) ---
  const earthGroup = new THREE.Group();
  scene.add(earthGroup);

  const earthCore = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_R, 24, 18),
    new THREE.MeshStandardMaterial({
      color: 0x0369A1,
      emissive: 0x0C4A6E,
      emissiveIntensity: 0.36,
      roughness: 0.38,
      metalness: 0.2
    })
  );
  const earthAtmo = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_R * 1.07, 18, 14),
    new THREE.MeshBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.14 })
  );
  earthGroup.add(earthCore, earthAtmo);

  // Subtle Latitude/Longitude Graticule
  const gratPts = [];
  const tmpA = new THREE.Vector3();
  const tmpB = new THREE.Vector3();
  [-45, 0, 45].forEach((lat) => {
    for (let s = 0; s < 28; s++) {
      latLonToVec3(lat, -180 + (s / 28) * 360, EARTH_R + 0.02, tmpA);
      latLonToVec3(lat, -180 + ((s + 1) / 28) * 360, EARTH_R + 0.02, tmpB);
      gratPts.push(tmpA.x, tmpA.y, tmpA.z, tmpB.x, tmpB.y, tmpB.z);
    }
  });
  for (let lon = -180; lon < 180; lon += 45) {
    for (let s = 0; s < 16; s++) {
      latLonToVec3(-75 + (s / 16) * 150, lon, EARTH_R + 0.02, tmpA);
      latLonToVec3(-75 + ((s + 1) / 16) * 150, lon, EARTH_R + 0.02, tmpB);
      gratPts.push(tmpA.x, tmpA.y, tmpA.z, tmpB.x, tmpB.y, tmpB.z);
    }
  }
  const gratGeo = new THREE.BufferGeometry();
  gratGeo.setAttribute('position', new THREE.Float32BufferAttribute(gratPts, 3));
  earthGroup.add(
    new THREE.LineSegments(
      gratGeo,
      new THREE.LineBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.2 })
    )
  );

  // --- 6 Continental Relay Nodes (Hex Plates + Glowing Beacons) ---
  const landGeo = new THREE.CylinderGeometry(1, 0.92, 0.12, 7);
  const landMat = new THREE.MeshStandardMaterial({
    color: 0x10B981,
    emissive: 0x059669,
    emissiveIntensity: 0.22,
    roughness: 0.6
  });
  const beaconGeo = new THREE.SphereGeometry(0.15, 10, 8);
  const haloGeo = new THREE.TorusGeometry(0.28, 0.032, 8, 22);
  const radialDir = new THREE.Vector3();

  const continentPos = [];
  const continentNodes = CONTINENTS.map((c) => {
    const pos = latLonToVec3(c.lat, c.lon, EARTH_R, new THREE.Vector3());
    continentPos.push(pos);
    radialDir.copy(pos).normalize();

    const plate = new THREE.Mesh(landGeo, landMat);
    plate.position.copy(pos);
    plate.quaternion.setFromUnitVectors(UP_Y, radialDir);
    plate.scale.set(c.r, 1, c.r);
    earthGroup.add(plate);

    const bMat = new THREE.MeshStandardMaterial({
      color: 0x64748B,
      emissive: 0x38BDF8,
      emissiveIntensity: 0.15,
      roughness: 0.25
    });
    const beacon = new THREE.Mesh(beaconGeo, bMat);
    beacon.position.copy(pos).multiplyScalar(1.045);

    const hMat = new THREE.MeshBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.2 });
    const halo = new THREE.Mesh(haloGeo, hMat);
    halo.position.copy(pos).multiplyScalar(1.04);
    halo.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), radialDir);

    earthGroup.add(beacon, halo);
    return { beacon, bMat, halo, hMat };
  });

  // --- Intercontinental Fiber & Radio Arcs ---
  const arcPairs = [
    [0, 1], // N. America <-> Europe (1900 Telegraph)
    [1, 2], // Europe <-> Asia
    [1, 3], // Europe <-> Africa
    [2, 3], // Asia <-> Africa
    [0, 4], // N. America <-> S. America
    [4, 3], // S. America <-> Africa
    [2, 5], // Asia <-> Oceania
    [0, 5], // N. America <-> Oceania
    [4, 1], // S. America <-> Europe
    [0, 2]  // N. America <-> Asia
  ];
  const networkArcs = arcPairs.map(([a, b], idx) => {
    const lift = idx === 0 ? 0.65 : 0.72 + (idx % 3) * 0.16;
    const arc = buildIntercontinentalArc(continentPos[a], continentPos[b], lift, 0x38BDF8);
    earthGroup.add(arc.line);
    return { a, b, ...arc };
  });

  // --- 3 Tilted Orbital Satellite Rings + 6 Metallic Relay Satellites ---
  const ringConfigs = [
    { r: 3.65, rx: Math.PI * 0.5 + 0.35, ry: 0.15, col: 0x38BDF8 },
    { r: 3.95, rx: Math.PI * 0.5 - 0.55, ry: 1.1, col: 0xA78BFA },
    { r: 4.25, rx: Math.PI * 0.5 + 0.75, ry: 2.2, col: 0x34D399 }
  ];
  const satCoreGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
  const satPanelGeo = new THREE.BoxGeometry(0.62, 0.03, 0.16);
  const satCoreMat = new THREE.MeshStandardMaterial({
    color: 0xFBBF24,
    emissive: 0xF59E0B,
    emissiveIntensity: 0.65,
    metalness: 0.6,
    roughness: 0.25
  });
  const satPanelMat = new THREE.MeshStandardMaterial({
    color: 0x38BDF8,
    emissive: 0x0EA5E9,
    emissiveIntensity: 0.55,
    roughness: 0.3
  });

  const satellites = [];
  ringConfigs.forEach((cfg, ri) => {
    const ringPivot = new THREE.Group();
    ringPivot.rotation.set(cfg.rx, cfg.ry, 0);
    const ringMesh = new THREE.Mesh(
      new THREE.TorusGeometry(cfg.r, 0.022, 8, 44),
      new THREE.MeshBasicMaterial({ color: cfg.col, transparent: true, opacity: 0.28 })
    );
    ringPivot.add(ringMesh);
    scene.add(ringPivot);

    // 2 satellites per ring (total 6)
    for (let k = 0; k < 2; k++) {
      const sat = new THREE.Group();
      sat.add(new THREE.Mesh(satCoreGeo, satCoreMat));
      sat.add(new THREE.Mesh(satPanelGeo, satPanelMat));
      ringPivot.add(sat);
      satellites.push({
        mesh: sat,
        radius: cfg.r,
        angle: k * Math.PI + ri * 0.9,
        speed: 0.55 + ri * 0.15
      });
    }
  });

  // --- Era-Specific Visual Highlights (1945 UN Diplomacy Ring & 1969 Lunar Orbiter) ---
  const unPeaceMat = new THREE.MeshBasicMaterial({ color: 0xFBBF24, transparent: true, opacity: 0.75 });
  const unPeaceRing = new THREE.Mesh(new THREE.TorusGeometry(3.22, 0.048, 8, 44), unPeaceMat);
  unPeaceRing.rotation.x = Math.PI * 0.5;
  unPeaceRing.visible = false;
  scene.add(unPeaceRing);

  const lunarOrbitGroup = new THREE.Group();
  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.54, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0xCBD5E1, emissive: 0x94A3B8, emissiveIntensity: 0.25, roughness: 0.75 })
  );
  moonMesh.position.set(5.35, 1.35, 0);
  const apolloRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.84, 0.025, 8, 28),
    new THREE.MeshBasicMaterial({ color: 0xFBBF24, transparent: true, opacity: 0.8 })
  );
  apolloRing.position.copy(moonMesh.position);
  apolloRing.rotation.x = Math.PI * 0.35;
  const apolloCraft = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xFEF08A })
  );
  // Translunar trajectory arc from Earth to Moon
  const tliPts = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    tliPts.push(
      2.65 + (5.35 - 2.65) * t,
      Math.sin(t * Math.PI) * 0.85 + t * 1.35,
      Math.sin(t * Math.PI) * 0.9
    );
  }
  const tliGeo = new THREE.BufferGeometry();
  tliGeo.setAttribute('position', new THREE.Float32BufferAttribute(tliPts, 3));
  const tliLine = new THREE.Line(
    tliGeo,
    new THREE.LineBasicMaterial({ color: 0xFBBF24, transparent: true, opacity: 0.85 })
  );
  lunarOrbitGroup.add(moonMesh, apolloRing, apolloCraft, tliLine);
  lunarOrbitGroup.visible = false;
  scene.add(lunarOrbitGroup);

  // --- State ---
  let activeMilestone = 0; // Starts at 1900 Telegraph
  const visited = new Set([0]);
  let relayCount = 1; // Starts with 1/6 continents linked
  let clock = 0;
  let missionDone = false;
  let disposed = false;

  // --- HUD Telemetry ---
  hudEl.innerHTML = `
    <span data-hud="era" class="px-2.5 py-1 rounded-lg bg-night/85 border border-goldStar/40 text-xs font-mono font-bold text-goldStar">1900 · Telegraph</span>
    <span data-hud="relays" class="px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/35 text-xs font-mono tabular-nums font-bold text-skyPop">Continents: 1 / 6</span>
    <span data-hud="steps" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/15 text-xs font-mono tabular-nums font-bold text-slate-200">Eras: 1 / 4</span>
  `;
  const hudEra = hudEl.querySelector('[data-hud="era"]');
  const hudRelays = hudEl.querySelector('[data-hud="relays"]');
  const hudSteps = hudEl.querySelector('[data-hud="steps"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex flex-wrap items-center justify-between gap-1 text-xs mb-1.5">
          <span class="text-goldStar font-semibold flex items-center gap-1.5">
            <i data-lucide="globe" class="w-3.5 h-3.5"></i>
            <span>Modern Era Milestones</span>
          </span>
          <span data-ctrl="eraDesc" class="text-[10px] font-mono text-slate-300 truncate max-w-[200px]">${MILESTONES[0].detail}</span>
        </div>
        <div class="grid grid-cols-4 gap-1.5">
          ${MILESTONES.map((m) => `
            <button type="button" data-ms="${m.id}" class="btn-game ${m.id === 0 ? 'btn-gold' : 'btn-slate'} py-2 px-1 rounded-xl font-display font-bold text-[10px] leading-tight text-center">
              <div class="font-mono tabular-nums">${m.year}</div>
              <div class="truncate opacity-90">${m.label}</div>
            </button>
          `).join('')}
        </div>
      </div>

      <div>
        <div class="flex flex-wrap items-center justify-between gap-1 text-xs mb-1">
          <span class="text-skyPop font-semibold flex items-center gap-1.5">
            <i data-lucide="network" class="w-3.5 h-3.5"></i>
            <span>Orbital Relay Satellites</span>
          </span>
          <span data-ctrl="satVal" class="font-mono tabular-nums font-bold text-white">${relayCount} / 6 Continents</span>
        </div>
        <input data-ctrl="satRange" type="range" min="0" max="6" step="1" value="${relayCount}" aria-label="Orbital Relay Satellites" />
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const satRange = controlsEl.querySelector('[data-ctrl="satRange"]');
  const satValEl = controlsEl.querySelector('[data-ctrl="satVal"]');
  const eraDescEl = controlsEl.querySelector('[data-ctrl="eraDesc"]');
  const msBtns = Array.from(controlsEl.querySelectorAll('[data-ms]'));

  let lastEraT = '';
  let lastRelT = ''; let lastRelC = '';
  let lastStpT = ''; let lastStpC = '';

  function emitLiveState() {
    if (disposed || !onLiveStateChange) return;
    const ms = MILESTONES[activeMilestone];
    onLiveStateChange(
      `Connected Planet: milestone=${ms.year} ${ms.label} (${visited.size}/4 explored), orbitalRelays=${relayCount}/6 continents linked.`
    );
  }

  function syncPlanetState() {
    const ms = MILESTONES[activeMilestone];
    satValEl.textContent = `${relayCount} / 6 Continents`;
    eraDescEl.textContent = ms.detail;

    // Show active orbital satellites
    for (let i = 0; i < satellites.length; i++) {
      satellites[i].mesh.visible = i < relayCount;
    }

    // Light up continental relay beacons 0..relayCount-1
    for (let i = 0; i < continentNodes.length; i++) {
      const online = i < relayCount;
      const node = continentNodes[i];
      if (online) {
        const isWebEra = activeMilestone === 3;
        node.bMat.color.setHex(isWebEra ? 0x34D399 : 0xFBBF24);
        node.bMat.emissive.setHex(isWebEra ? 0x34D399 : 0x38BDF8);
        node.bMat.emissiveIntensity = isWebEra ? 0.95 : 0.72;
        node.hMat.color.setHex(isWebEra ? 0x34D399 : 0xFBBF24);
        node.hMat.opacity = 0.88;
      } else {
        node.bMat.color.setHex(0x64748B);
        node.bMat.emissive.setHex(0x38BDF8);
        node.bMat.emissiveIntensity = 0.14;
        node.hMat.color.setHex(0x38BDF8);
        node.hMat.opacity = 0.18;
      }
    }

    // Snap intercontinental fiber / telegraph / diplomacy arcs online
    for (let i = 0; i < networkArcs.length; i++) {
      const arc = networkArcs[i];
      const bothOnline = arc.a < relayCount && arc.b < relayCount;
      // In 1900 Telegraph mode, also show transatlantic telegraph arc even at 1 relay
      const telegraphBonus = activeMilestone === 0 && i === 0 && relayCount >= 1;
      arc.line.visible = bothOnline || telegraphBonus;
      if (activeMilestone === 3) {
        arc.mat.color.setHex(i % 2 === 0 ? 0x38BDF8 : 0x34D399);
      } else if (activeMilestone === 1) {
        arc.mat.color.setHex(0xFBBF24);
      } else if (activeMilestone === 0 && i === 0) {
        arc.mat.color.setHex(0xF59E0B);
      } else {
        arc.mat.color.setHex(0x38BDF8);
      }
    }

    // Milestone-specific 3D accents
    unPeaceRing.visible = activeMilestone === 1;
    lunarOrbitGroup.visible = activeMilestone === 2;
    earthAtmo.material.opacity = activeMilestone === 3 && relayCount === 6 ? 0.28 : 0.14;

    // Update milestone button styles (gold = active, mint = visited, slate = unvisited)
    msBtns.forEach((btn) => {
      const id = parseInt(btn.getAttribute('data-ms'), 10);
      const isActive = id === activeMilestone;
      const isVis = visited.has(id);
      const cls = isActive ? 'btn-gold' : isVis ? 'btn-cyan' : 'btn-slate';
      btn.className = `btn-game ${cls} py-2 px-1 rounded-xl font-display font-bold text-[10px] leading-tight text-center`;
    });

    // Cached HUD updates
    if (hudEra) {
      const nextT = `${ms.year} · ${ms.label}`;
      if (nextT !== lastEraT) { hudEra.textContent = nextT; lastEraT = nextT; }
    }
    if (hudRelays) {
      const nextT = `Continents: ${relayCount} / 6`;
      const nextC = relayCount === 6
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/55 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/35 text-xs font-mono tabular-nums font-bold text-skyPop';
      if (nextT !== lastRelT) { hudRelays.textContent = nextT; lastRelT = nextT; }
      if (nextC !== lastRelC) { hudRelays.className = nextC; lastRelC = nextC; }
    }
    if (hudSteps) {
      const nextT = `Eras: ${visited.size} / 4`;
      const nextC = visited.size === 4
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/55 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/15 text-xs font-mono tabular-nums font-bold text-slate-200';
      if (nextT !== lastStpT) { hudSteps.textContent = nextT; lastStpT = nextT; }
      if (nextC !== lastStpC) { hudSteps.className = nextC; lastStpC = nextC; }
    }

    // Star 1 Mission: All 6 continents linked AND all 4 modern milestones explored!
    if (!missionDone && relayCount === 6 && visited.size === 4) {
      missionDone = true;
      SFX.correct();
      if (onMissionComplete) onMissionComplete('Connected Planet Ignited!');
    }
  }

  msBtns.forEach((btn) => {
    btn.onclick = () => {
      const id = parseInt(btn.getAttribute('data-ms'), 10);
      activeMilestone = id;
      visited.add(id);
      SFX.tap();
      syncPlanetState();
      emitLiveState();
    };
  });

  satRange.oninput = (ev) => {
    relayCount = parseInt(ev.target.value, 10);
    SFX.tick();
    syncPlanetState();
    emitLiveState();
  };

  syncPlanetState();
  emitLiveState();

  lab.startLoop((dt) => {
    if (disposed) return;
    clock += dt;

    // Gentle planetary spin
    earthGroup.rotation.y += dt * 0.16;

    // Orbit active relay satellites along tilted constellations
    for (let i = 0; i < satellites.length; i++) {
      const s = satellites[i];
      if (!s.mesh.visible) continue;
      s.angle += dt * s.speed;
      s.mesh.position.set(Math.cos(s.angle) * s.radius, Math.sin(s.angle) * s.radius, 0);
      s.mesh.rotation.z = s.angle;
    }

    // 1945 UN Diplomacy Ring gentle pulse
    if (unPeaceRing.visible) {
      const p = 1.0 + 0.04 * Math.sin(clock * 3.5);
      unPeaceRing.scale.set(p, p, p);
      unPeaceRing.rotation.z += dt * 0.4;
    }

    // 1969 Lunar Orbiter animation
    if (lunarOrbitGroup.visible) {
      lunarOrbitGroup.rotation.y += dt * 0.22;
      const a = clock * 2.2;
      apolloCraft.position.set(
        moonMesh.position.x + Math.cos(a) * 0.84,
        moonMesh.position.y + Math.sin(a) * 0.84 * Math.cos(Math.PI * 0.35),
        moonMesh.position.z + Math.sin(a) * 0.84 * Math.sin(Math.PI * 0.35)
      );
    }
  });

  return {
    get isFallback() {
      return lab.isFallback;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      if (satRange) satRange.oninput = null;
      msBtns.forEach((btn) => { btn.onclick = null; });
      if (orbit && typeof orbit.dispose === 'function') orbit.dispose();
      lab.dispose();
    },
    resetCamera() {
      if (orbit && typeof orbit.reset === 'function') orbit.reset();
    }
  };
}
