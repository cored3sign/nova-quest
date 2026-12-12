import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

const GLOBE_R = 3.0;
const SHIP_R = 3.16;
const INIT_LAT = 8;

function latLonToVec3(latDeg, lonDeg, r, out) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = ((lonDeg + 35) * Math.PI) / 180;
  const cl = Math.cos(lat);
  out.set(r * cl * Math.sin(lon), r * Math.sin(lat), r * cl * Math.cos(lon));
  return out;
}

function classifyWindBand(latDeg) {
  if (latDeg < 15) {
    return { kind: 'doldrums', name: 'Doldrums (Calm)', dir: 'Weak / Calm', colorHex: 0x94A3B8 };
  }
  if (latDeg <= 28) {
    return { kind: 'trades', name: 'NE Trade Winds', dir: 'Blows West -> Americas', colorHex: 0x34D399 };
  }
  if (latDeg <= 34) {
    return { kind: 'horse', name: 'Horse Latitudes', dir: 'Stagnant High Pressure', colorHex: 0xFBBF24 };
  }
  return { kind: 'westerlies', name: 'Westerlies', dir: 'Blows East -> Europe', colorHex: 0x38BDF8 };
}

function buildSurfaceArc(pointsLatLon, rBase, archLift, colorHex, opacity) {
  const segs = pointsLatLon.length;
  const arr = new Float32Array(segs * 3);
  const tmp = new THREE.Vector3();
  for (let i = 0; i < segs; i++) {
    const t = segs > 1 ? i / (segs - 1) : 0;
    const lift = Math.sin(t * Math.PI) * archLift;
    latLonToVec3(pointsLatLon[i][0], pointsLatLon[i][1], rBase + lift, tmp);
    arr[i * 3] = tmp.x;
    arr[i * 3 + 1] = tmp.y;
    arr[i * 3 + 2] = tmp.z;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const mat = new THREE.LineBasicMaterial({ color: colorHex, transparent: opacity < 1, opacity });
  return new THREE.Line(geo, mat);
}

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  scene.children.forEach((child) => {
    if (child.type === 'GridHelper') child.visible = false;
  });

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 10.2,
    theta: 0.08,
    phi: 1.28,
    target: new THREE.Vector3(0, 0.2, 0),
    minRadius: 6.2,
    maxRadius: 17.5,
    minPhi: 0.35,
    maxPhi: 2.05
  });

  const globeGroup = new THREE.Group();
  scene.add(globeGroup);

  // --- Cobalt-Indigo 3D Earth Sphere ---
  const oceanSphere = new THREE.Mesh(
    new THREE.SphereGeometry(GLOBE_R, 24, 18),
    new THREE.MeshStandardMaterial({
      color: 0x1D4ED8,
      emissive: 0x1E3A8A,
      emissiveIntensity: 0.35,
      roughness: 0.42,
      metalness: 0.15
    })
  );
  globeGroup.add(oceanSphere);

  // Latitude & Longitude Wireframe Lines
  const graticulePts = [];
  const tmpA = new THREE.Vector3();
  const tmpB = new THREE.Vector3();
  const lats = [-60, -30, 0, 30, 60];
  for (let li = 0; li < lats.length; li++) {
    const lat = lats[li];
    for (let s = 0; s < 32; s++) {
      const lon0 = -180 + (s / 32) * 360;
      const lon1 = -180 + ((s + 1) / 32) * 360;
      latLonToVec3(lat, lon0, GLOBE_R + 0.02, tmpA);
      latLonToVec3(lat, lon1, GLOBE_R + 0.02, tmpB);
      graticulePts.push(tmpA.x, tmpA.y, tmpA.z, tmpB.x, tmpB.y, tmpB.z);
    }
  }
  for (let lon = -180; lon < 180; lon += 30) {
    for (let s = 0; s < 20; s++) {
      const lat0 = -80 + (s / 20) * 160;
      const lat1 = -80 + ((s + 1) / 20) * 160;
      latLonToVec3(lat0, lon, GLOBE_R + 0.02, tmpA);
      latLonToVec3(lat1, lon, GLOBE_R + 0.02, tmpB);
      graticulePts.push(tmpA.x, tmpA.y, tmpA.z, tmpB.x, tmpB.y, tmpB.z);
    }
  }
  const gratGeo = new THREE.BufferGeometry();
  gratGeo.setAttribute('position', new THREE.Float32BufferAttribute(graticulePts, 3));
  globeGroup.add(
    new THREE.LineSegments(
      gratGeo,
      new THREE.LineBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.24 })
    )
  );

  // --- Stylized Continental Patches (Americas, Europe/Africa, Asia) ---
  const landEmerald = new THREE.MeshStandardMaterial({
    color: 0x10B981,
    emissive: 0x059669,
    emissiveIntensity: 0.24,
    roughness: 0.6
  });
  const landAmber = new THREE.MeshStandardMaterial({
    color: 0xD97706,
    emissive: 0xB45309,
    emissiveIntensity: 0.22,
    roughness: 0.65
  });
  const patchGeo = new THREE.CylinderGeometry(1, 0.92, 0.14, 7);
  const continentPatches = [
    // North America
    { lat: 46, lon: -94, r: 0.78, mat: landEmerald },
    { lat: 34, lon: -88, r: 0.66, mat: landEmerald },
    { lat: 21, lon: -98, r: 0.42, mat: landAmber },
    // Caribbean & South America
    { lat: 18, lon: -72, r: 0.22, mat: landEmerald },
    { lat: -4, lon: -62, r: 0.68, mat: landEmerald },
    { lat: -22, lon: -58, r: 0.52, mat: landEmerald },
    { lat: -38, lon: -66, r: 0.34, mat: landAmber },
    // Europe
    { lat: 46, lon: 6, r: 0.58, mat: landEmerald },
    { lat: 40, lon: -5, r: 0.32, mat: landAmber },
    { lat: 55, lon: 22, r: 0.48, mat: landEmerald },
    // Africa
    { lat: 20, lon: 10, r: 0.78, mat: landAmber },
    { lat: 2, lon: 22, r: 0.64, mat: landEmerald },
    { lat: -18, lon: 24, r: 0.5, mat: landAmber },
    // Asia
    { lat: 44, lon: 78, r: 0.88, mat: landAmber },
    { lat: 28, lon: 104, r: 0.72, mat: landEmerald },
    { lat: 20, lon: 78, r: 0.5, mat: landEmerald }
  ];
  const radialDir = new THREE.Vector3();
  const upY = new THREE.Vector3(0, 1, 0);
  continentPatches.forEach((p) => {
    const m = new THREE.Mesh(patchGeo, p.mat);
    latLonToVec3(p.lat, p.lon, GLOBE_R - 0.01, m.position);
    radialDir.copy(m.position).normalize();
    m.quaternion.setFromUnitVectors(upY, radialDir);
    m.scale.set(p.r, 1, p.r);
    globeGroup.add(m);
  });

  // Glowing Port Beacons: Iberia (Lisbon) & Americas (Hispaniola)
  const portGeo = new THREE.SphereGeometry(0.11, 10, 8);
  const europePort = new THREE.Mesh(portGeo, new THREE.MeshBasicMaterial({ color: 0xFBBF24 }));
  latLonToVec3(36, -10, GLOBE_R + 0.09, europePort.position);
  const americaPort = new THREE.Mesh(portGeo, new THREE.MeshBasicMaterial({ color: 0x34D399 }));
  latLonToVec3(20, -70, GLOBE_R + 0.09, americaPort.position);
  globeGroup.add(europePort, americaPort);

  // --- Permanent Atlantic Wind Gyre Reference Arcs ---
  const tradeArcPts = [];
  const westArcPts = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    tradeArcPts.push([22 - Math.sin(t * Math.PI) * 3, -12 - t * 58]);
    westArcPts.push([38 + Math.sin(t * Math.PI) * 4, -70 + t * 60]);
  }
  globeGroup.add(buildSurfaceArc(tradeArcPts, GLOBE_R + 0.1, 0.06, 0x34D399, 0.52));
  globeGroup.add(buildSurfaceArc(westArcPts, GLOBE_R + 0.1, 0.06, 0x38BDF8, 0.52));

  // --- Active Selected Latitude Parallel Ring ---
  const latRingSegs = 36;
  const latRingArr = new Float32Array(latRingSegs * 2 * 3);
  const latRingGeo = new THREE.BufferGeometry();
  latRingGeo.setAttribute('position', new THREE.BufferAttribute(latRingArr, 3));
  const latRingMat = new THREE.LineBasicMaterial({ color: 0x94A3B8, transparent: true, opacity: 0.88 });
  const latRing = new THREE.LineSegments(latRingGeo, latRingMat);
  globeGroup.add(latRing);

  // --- Columbian Exchange Bidirectional Arcs & Cargo Orbs ---
  const exchWestPts = [];
  const exchEastPts = [];
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    exchWestPts.push([36 + (20 - 36) * t - Math.sin(t * Math.PI) * 6, -10 + (-70 - -10) * t]);
    exchEastPts.push([20 + (36 - 20) * t + Math.sin(t * Math.PI) * 11, -70 + (-10 - -70) * t]);
  }
  const exchGroup = new THREE.Group();
  const exchWestLine = buildSurfaceArc(exchWestPts, GLOBE_R + 0.14, 0.82, 0xFB7185, 0.95);
  const exchEastLine = buildSurfaceArc(exchEastPts, GLOBE_R + 0.14, 0.88, 0x34D399, 0.95);
  const orbWest = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xFBBF24 })
  );
  const orbEast = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0x34D399 })
  );
  exchGroup.add(exchWestLine, exchEastLine, orbWest, orbEast);
  exchGroup.visible = false;
  globeGroup.add(exchGroup);

  // --- 3D Sailing Caravel (Hull + Mast + Billowing Sail) ---
  const caravelGroup = new THREE.Group();
  const hull = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.12, 0.42),
    new THREE.MeshStandardMaterial({ color: 0xB45309, emissive: 0x78350F, emissiveIntensity: 0.25, roughness: 0.55 })
  );
  const stern = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.12, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x92400E, roughness: 0.6 })
  );
  stern.position.set(0, 0.08, -0.14);
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.025, 0.5, 8),
    new THREE.MeshStandardMaterial({ color: 0xD97706, roughness: 0.5 })
  );
  mast.position.set(0, 0.26, 0.02);
  const sail = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.24, 0.035),
    new THREE.MeshStandardMaterial({ color: 0xF8FAFC, emissive: 0xFEF08A, emissiveIntensity: 0.35, roughness: 0.35 })
  );
  sail.position.set(0, 0.31, 0.06);
  caravelGroup.add(hull, stern, mast, sail);
  globeGroup.add(caravelGroup);

  // --- Voyage State ---
  let latDeg = INIT_LAT;
  let showExchange = false;
  let sailing = false;
  let sailProgress = 0;
  let sailMode = 'idle'; // 'idle' | 'loop' | 'stall' | 'headwind'
  let sailStartLat = INIT_LAT;
  let loopCompleted = false;
  let missionDone = false;
  let clock = 0;
  let disposed = false;

  const shipPos = new THREE.Vector3();
  const shipNext = new THREE.Vector3();
  const shipUp = new THREE.Vector3();
  const shipFwd = new THREE.Vector3();
  const shipRight = new THREE.Vector3();
  const shipMat = new THREE.Matrix4();

  function sampleVoyageLatLon(t, mode, startLat) {
    if (mode === 'loop') {
      if (t < 0.48) {
        // Outbound westward riding NE Trade Winds from departure latitude to Caribbean
        const u = t / 0.48;
        const midLat = Math.max(16, Math.min(startLat, 22) - 2);
        const lat = startLat * (1 - u) * (1 - u) + midLat * 2 * (1 - u) * u + 20 * u * u;
        const lon = -14 + (-70 - -14) * u;
        return [lat, lon];
      }
      if (t < 0.6) {
        // Gulf Stream northward curve off Americas
        const u = (t - 0.48) / 0.12;
        return [20 + (40 - 20) * u, -70 - Math.sin(u * Math.PI) * 4];
      }
      // Return eastward riding Westerlies back to Iberia
      const u = (t - 0.6) / 0.4;
      const lat = 40 + (36 - 40) * u + Math.sin(u * Math.PI) * 5;
      const lon = -70 + (-14 - -70) * u;
      return [lat, lon];
    }
    if (mode === 'headwind') {
      const push = Math.sin(Math.min(1, t) * Math.PI) * 10;
      return [startLat, -14 - push];
    }
    // Doldrums or Horse latitudes: sluggish stall mid-ocean
    const drift = Math.min(1, t) * 20;
    return [startLat, -14 - drift];
  }

  function placeCaravel(lat, lon, nextLat, nextLon) {
    latLonToVec3(lat, lon, SHIP_R, shipPos);
    latLonToVec3(nextLat, nextLon, SHIP_R, shipNext);
    caravelGroup.position.copy(shipPos);

    shipUp.copy(shipPos).normalize();
    shipFwd.subVectors(shipNext, shipPos);
    if (shipFwd.lengthSq() < 0.00001) {
      shipFwd.set(-1, 0, 0);
    }
    shipFwd.addScaledVector(shipUp, -shipFwd.dot(shipUp)).normalize();
    shipRight.crossVectors(shipUp, shipFwd).normalize();
    shipMat.makeBasis(shipRight, shipUp, shipFwd);
    caravelGroup.quaternion.setFromRotationMatrix(shipMat);
  }

  function updateLatRing() {
    const band = classifyWindBand(latDeg);
    latRingMat.color.setHex(band.colorHex);
    for (let s = 0; s < latRingSegs; s++) {
      const lon0 = -180 + (s / latRingSegs) * 360;
      const lon1 = -180 + ((s + 1) / latRingSegs) * 360;
      latLonToVec3(latDeg, lon0, GLOBE_R + 0.08, tmpA);
      latLonToVec3(latDeg, lon1, GLOBE_R + 0.08, tmpB);
      const o = s * 6;
      latRingArr[o] = tmpA.x;     latRingArr[o + 1] = tmpA.y; latRingArr[o + 2] = tmpA.z;
      latRingArr[o + 3] = tmpB.x; latRingArr[o + 4] = tmpB.y; latRingArr[o + 5] = tmpB.z;
    }
    latRingGeo.attributes.position.needsUpdate = true;
  }

  // --- HUD Telemetry ---
  hudEl.innerHTML = `
    <span data-hud="band" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/15 text-xs font-mono font-bold text-slate-200">8° N · Doldrums</span>
    <span data-hud="voyage" class="px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/35 text-xs font-mono font-bold text-skyPop">Ready in Port</span>
    <span data-hud="exch" class="hidden px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/55 text-[11px] font-mono font-bold text-goldStar">Maize/Cacao ↔ Horses/Wheat · Disease</span>
  `;
  const hudBand = hudEl.querySelector('[data-hud="band"]');
  const hudVoyage = hudEl.querySelector('[data-hud="voyage"]');
  const hudExch = hudEl.querySelector('[data-hud="exch"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex flex-wrap items-center justify-between gap-1 text-xs mb-1">
          <span class="text-skyPop font-semibold flex items-center gap-1.5">
            <i data-lucide="compass" class="w-3.5 h-3.5"></i>
            <span>Departure Latitude Band</span>
          </span>
          <span data-ctrl="latVal" class="font-mono tabular-nums font-bold text-white">${INIT_LAT}° N · Doldrums</span>
        </div>
        <input data-ctrl="latRange" type="range" min="0" max="50" step="1" value="${INIT_LAT}" aria-label="Departure Latitude Band" />
        <div class="flex flex-wrap justify-between gap-1 text-[10px] font-mono tabular-nums text-slate-400 mt-0.5">
          <span>0° Doldrums</span>
          <span class="text-mintPop">15°–28° NE Trades</span>
          <span class="text-skyPop">35°+ Westerlies</span>
        </div>
      </div>

      <div class="flex flex-wrap gap-2 pt-0.5">
        <button type="button" data-ctrl="sail" class="btn-game btn-cyan flex-1 py-2.5 px-3 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 min-w-[120px]">
          <i data-lucide="ship" class="w-4 h-4 shrink-0"></i>
          <span>Set Sail</span>
        </button>
        <button type="button" data-ctrl="exchange" class="btn-game btn-slate flex-1 py-2.5 px-2.5 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 min-w-[130px]">
          <i data-lucide="globe" class="w-4 h-4 shrink-0"></i>
          <span>Exchange Map</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const latRange = controlsEl.querySelector('[data-ctrl="latRange"]');
  const latValEl = controlsEl.querySelector('[data-ctrl="latVal"]');
  const sailBtn = controlsEl.querySelector('[data-ctrl="sail"]');
  const exchangeBtn = controlsEl.querySelector('[data-ctrl="exchange"]');

  let lastLatValText = '';
  let lastBandText = '';
  let lastBandClass = '';
  let lastVoyText = '';
  let lastVoyClass = '';
  let lastExchVis = false;
  let lastExchBtnClass = '';

  function checkMission() {
    if (!missionDone && loopCompleted && showExchange) {
      missionDone = true;
      SFX.correct();
      if (onMissionComplete) onMissionComplete('Atlantic Gyre & Exchange Mapped!');
    }
  }

  function emitLiveState() {
    if (disposed || !onLiveStateChange) return;
    const band = classifyWindBand(latDeg);
    const status = loopCompleted
      ? 'completed full Atlantic wind loop'
      : sailing
      ? `sailing (${sailMode}, ${Math.round(sailProgress * 100)}%)`
      : 'in port';
    onLiveStateChange(
      `Ocean Voyages & Trade Winds: latitude=${latDeg}° N (${band.name} — ${band.dir}), Columbian Exchange map=${showExchange ? 'ON' : 'OFF'}, voyage=${status}.`
    );
  }

  function syncHud() {
    const band = classifyWindBand(latDeg);
    const nextLatValText = `${latDeg}° N · ${band.name}`;
    if (latValEl && nextLatValText !== lastLatValText) {
      latValEl.textContent = nextLatValText;
      lastLatValText = nextLatValText;
    }

    if (hudBand) {
      const nextText = `${latDeg}° N · ${band.name}`;
      const nextClass = band.kind === 'trades'
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/55 text-xs font-mono tabular-nums font-bold text-mintPop'
        : band.kind === 'westerlies'
        ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/40 text-xs font-mono tabular-nums font-bold text-skyPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/15 text-xs font-mono tabular-nums font-bold text-slate-200';
      if (nextText !== lastBandText) {
        hudBand.textContent = nextText;
        lastBandText = nextText;
      }
      if (nextClass !== lastBandClass) {
        hudBand.className = nextClass;
        lastBandClass = nextClass;
      }
    }

    if (hudVoyage) {
      let vText = 'Ready · Aim 15°–28° N';
      let vClass = 'px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/35 text-xs font-mono font-bold text-skyPop';
      if (loopCompleted && showExchange) {
        vText = 'Atlantic Loop + Exchange Mapped!';
        vClass = 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/55 text-xs font-mono font-bold text-mintPop';
      } else if (loopCompleted) {
        vText = 'Loop Done! Toggle Exchange Map';
        vClass = 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/55 text-xs font-mono font-bold text-goldStar';
      } else if (sailing && sailMode === 'loop') {
        vText = sailProgress < 0.5 ? 'Westbound · NE Trade Winds' : 'Return · Catching Westerlies';
        vClass = 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/55 text-xs font-mono font-bold text-mintPop';
      } else if (sailMode === 'headwind') {
        vText = 'Headwinds! Drop to 15°–28° N';
        vClass = 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/55 text-xs font-mono font-bold text-coralPop';
      } else if (sailMode === 'stall') {
        vText = 'Becalmed! Catch 15°–28° N Trades';
        vClass = 'px-2.5 py-1 rounded-lg bg-goldStar/20 border border-goldStar/55 text-xs font-mono font-bold text-goldStar';
      }
      if (vText !== lastVoyText) {
        hudVoyage.textContent = vText;
        lastVoyText = vText;
      }
      if (vClass !== lastVoyClass) {
        hudVoyage.className = vClass;
        lastVoyClass = vClass;
      }
    }

    if (hudExch && showExchange !== lastExchVis) {
      hudExch.classList.toggle('hidden', !showExchange);
      lastExchVis = showExchange;
    }

    exchGroup.visible = showExchange;
    const nextExchBtnClass = `btn-game ${showExchange ? 'btn-gold' : 'btn-slate'} flex-1 py-2.5 px-2.5 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 min-w-[130px]`;
    if (exchangeBtn && nextExchBtnClass !== lastExchBtnClass) {
      exchangeBtn.className = nextExchBtnClass;
      lastExchBtnClass = nextExchBtnClass;
    }
  }

  latRange.oninput = (ev) => {
    latDeg = parseInt(ev.target.value, 10);
    SFX.tick();
    updateLatRing();
    if (!sailing) {
      sailMode = 'idle';
      placeCaravel(latDeg, -14, latDeg, -22);
    }
    syncHud();
    emitLiveState();
  };

  sailBtn.onclick = () => {
    SFX.launch();
    const band = classifyWindBand(latDeg);
    sailStartLat = latDeg;
    sailProgress = 0;
    sailing = true;
    if (band.kind === 'trades') {
      sailMode = 'loop';
    } else if (band.kind === 'westerlies') {
      sailMode = 'headwind';
    } else {
      sailMode = 'stall';
    }
    syncHud();
    emitLiveState();
  };

  exchangeBtn.onclick = () => {
    SFX.tap();
    showExchange = !showExchange;
    checkMission();
    syncHud();
    emitLiveState();
  };

  updateLatRing();
  placeCaravel(INIT_LAT, -14, INIT_LAT, -22);
  syncHud();
  emitLiveState();

  lab.startLoop((dt) => {
    if (disposed) return;
    clock += dt;

    if (sailing) {
      const rate = sailMode === 'loop' ? 0.19 : 0.36;
      sailProgress += dt * rate;
      if (sailProgress >= 1) {
        sailProgress = 1;
        sailing = false;
        if (sailMode === 'loop') {
          loopCompleted = true;
          SFX.impact();
          checkMission();
        }
        syncHud();
        emitLiveState();
      } else {
        const [lat, lon] = sampleVoyageLatLon(sailProgress, sailMode, sailStartLat);
        const [nLat, nLon] = sampleVoyageLatLon(Math.min(1, sailProgress + 0.025), sailMode, sailStartLat);
        placeCaravel(lat, lon, nLat, nLon);
        if (sailMode === 'loop') syncHud();
      }
    }

    // Animate bidirectional Columbian Exchange cargo orbs when active
    if (showExchange) {
      const tW = (clock * 0.28) % 1;
      const tE = (clock * 0.28 + 0.5) % 1;
      const idxW = Math.min(exchWestPts.length - 1, Math.floor(tW * (exchWestPts.length - 1)));
      const idxE = Math.min(exchEastPts.length - 1, Math.floor(tE * (exchEastPts.length - 1)));
      latLonToVec3(exchWestPts[idxW][0], exchWestPts[idxW][1], GLOBE_R + 0.14 + Math.sin(tW * Math.PI) * 0.82, orbWest.position);
      latLonToVec3(exchEastPts[idxE][0], exchEastPts[idxE][1], GLOBE_R + 0.14 + Math.sin(tE * Math.PI) * 0.88, orbEast.position);
    }
  });

  return {
    get isFallback() {
      return lab.isFallback;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      if (latRange) latRange.oninput = null;
      if (sailBtn) sailBtn.onclick = null;
      if (exchangeBtn) exchangeBtn.onclick = null;
      if (orbit && typeof orbit.dispose === 'function') orbit.dispose();
      lab.dispose();
    },
    resetCamera() {
      if (orbit && typeof orbit.reset === 'function') orbit.reset();
    }
  };
}
