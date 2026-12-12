import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

const HUB_SPECS = [
  { id: 'dunhuang', label: 'Dunhuang Oasis', x: 2.75, z: -1.35, color: 0x34d399 },
  { id: 'samarkand', label: 'Samarkand', x: -0.25, z: -1.45, color: 0x38bdf8 },
  { id: 'alexandria', label: 'Alexandria Port', x: -3.1, z: 0.65, color: 0xfbbf24 },
  { id: 'monsoon', label: 'Monsoon Sea', x: 0.85, z: 2.45, color: 0x22d3ee }
];

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 14.5,
    theta: 0.16,
    phi: 1.02,
    target: new THREE.Vector3(0, 0.7, 0.2),
    minRadius: 7.5,
    maxRadius: 25
  });

  // --- Stylized Topographic Eurasian Corridor ---
  const landSlab = new THREE.Mesh(
    new THREE.BoxGeometry(13.6, 0.24, 5.6),
    new THREE.MeshStandardMaterial({ color: 0x2a241d, roughness: 0.82, metalness: 0.1 })
  );
  landSlab.position.set(0, -0.12, -0.65);
  scene.add(landSlab);

  // Southern Indian Ocean / Monsoon Sea strip
  const seaSlab = new THREE.Mesh(
    new THREE.BoxGeometry(13.6, 0.16, 2.5),
    new THREE.MeshStandardMaterial({
      color: 0x0c4a6e,
      emissive: 0x0369a1,
      emissiveIntensity: 0.24,
      transparent: true,
      opacity: 0.85,
      roughness: 0.25
    })
  );
  seaSlab.position.set(0, -0.1, 2.65);
  scene.add(seaSlab);

  // Taklamakan / Gobi Desert Dunes (East-Central barrier)
  const duneMat = new THREE.MeshStandardMaterial({ color: 0x92683a, roughness: 0.85 });
  const duneSpecs = [
    [3.1, 0.15, 0.85, 0.65],
    [2.25, -0.25, 0.95, 0.78],
    [1.65, 0.45, 0.75, 0.58]
  ];
  for (let i = 0; i < duneSpecs.length; i++) {
    const d = new THREE.Mesh(new THREE.ConeGeometry(duneSpecs[i][2], duneSpecs[i][3], 6), duneMat);
    d.position.set(duneSpecs[i][0], duneSpecs[i][3] * 0.5, duneSpecs[i][1]);
    scene.add(d);
  }

  // Pamir / Tian Shan Mountain Ridge (Central barrier)
  const mtnMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.7,
    metalness: 0.18
  });
  const mtnSpecs = [
    [0.65, -0.35, 0.88, 1.55],
    [0.05, 0.15, 0.76, 1.28],
    [-0.75, -0.4, 0.82, 1.38]
  ];
  for (let i = 0; i < mtnSpecs.length; i++) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(mtnSpecs[i][2], mtnSpecs[i][3], 6), mtnMat);
    m.position.set(mtnSpecs[i][0], mtnSpecs[i][3] * 0.5, mtnSpecs[i][1]);
    scene.add(m);
  }

  // --- Endpoint 1: Chang'an (East, Gold Pagoda Beacon) ---
  const CHANGAN_POS = new THREE.Vector3(5.45, 0.35, -0.65);
  const changanGroup = new THREE.Group();
  changanGroup.position.set(CHANGAN_POS.x, 0, CHANGAN_POS.z);
  scene.add(changanGroup);

  const goldBuildMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xb45309,
    emissiveIntensity: 0.32,
    roughness: 0.32,
    metalness: 0.4
  });
  const pag1 = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.48, 1.15), goldBuildMat);
  pag1.position.y = 0.24;
  changanGroup.add(pag1);
  const pag2 = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.42, 0.84), goldBuildMat);
  pag2.position.y = 0.68;
  changanGroup.add(pag2);
  const pag3 = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.38, 0.52), goldBuildMat);
  pag3.position.y = 1.06;
  changanGroup.add(pag3);

  const changanBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xfde68a })
  );
  changanBeacon.position.y = 1.56;
  changanGroup.add(changanBeacon);

  // --- Endpoint 2: Rome (West, Coral-Violet Rotunda Beacon) ---
  const ROME_POS = new THREE.Vector3(-5.45, 0.35, -0.35);
  const romeGroup = new THREE.Group();
  romeGroup.position.set(ROME_POS.x, 0, ROME_POS.z);
  scene.add(romeGroup);

  const romeMat = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0x6d28d9,
    emissiveIntensity: 0.3,
    roughness: 0.35,
    metalness: 0.35
  });
  const rotunda = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.74, 0.72, 14), romeMat);
  rotunda.position.y = 0.36;
  romeGroup.add(rotunda);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.66, 14, 10), romeMat);
  dome.scale.set(1, 0.65, 1);
  dome.position.y = 0.72;
  romeGroup.add(dome);

  const romeBeaconMat = new THREE.MeshBasicMaterial({ color: 0xfb7185 });
  const romeBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), romeBeaconMat);
  romeBeacon.position.y = 1.48;
  romeGroup.add(romeBeacon);

  // --- 4 Toggleable Relay Hubs ---
  const hubMeshes = {};
  const hubState = {
    dunhuang: false,
    samarkand: false,
    alexandria: false,
    monsoon: false
  };

  for (let i = 0; i < HUB_SPECS.length; i++) {
    const hs = HUB_SPECS[i];
    const g = new THREE.Group();
    g.position.set(hs.x, 0, hs.z);
    scene.add(g);

    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      emissive: hs.color,
      emissiveIntensity: 0.05,
      roughness: 0.4,
      metalness: 0.35
    });

    if (hs.id === 'alexandria') {
      // Pharos Lighthouse silhouette
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 1.25, 10), baseMat);
      tower.position.y = 0.62;
      g.add(tower);
    } else if (hs.id === 'monsoon') {
      // Stylized maritime ship/dhow buoy
      const hull = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.24, 0.42), baseMat);
      hull.position.y = 0.16;
      g.add(hull);
      const sail = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.78, 4), baseMat);
      sail.position.y = 0.65;
      g.add(sail);
    } else {
      // Oasis / Crossroads domed caravanserai
      const hall = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.52, 0.48, 12), baseMat);
      hall.position.y = 0.24;
      g.add(hall);
      const cup = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 8), baseMat);
      cup.position.y = 0.52;
      g.add(cup);
    }

    const ringMat = new THREE.MeshBasicMaterial({
      color: hs.color,
      transparent: true,
      opacity: 0.2
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.045, 8, 24), ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.12;
    g.add(ring);

    const orbMat = new THREE.MeshBasicMaterial({ color: 0x475569 });
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), orbMat);
    orb.position.y = hs.id === 'alexandria' ? 1.42 : 1.12;
    g.add(orb);

    hubMeshes[hs.id] = { group: g, baseMat, ring, ringMat, orbMat, colorHex: hs.color, ripple: 0 };
  }

  // --- Dynamic Overland & Maritime Route Lines ---
  function makeArcLine(pA, pB, liftY, colorHex, bendZ) {
    const pts = [];
    const mid = new THREE.Vector3(
      (pA.x + pB.x) * 0.5,
      Math.max(pA.y, pB.y) + liftY,
      (pA.z + pB.z) * 0.5 + (bendZ || 0)
    );
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      const u = 1 - t;
      pts.push(
        new THREE.Vector3(
          u * u * pA.x + 2 * u * t * mid.x + t * t * pB.x,
          u * u * pA.y + 2 * u * t * mid.y + t * t * pB.y,
          u * u * pA.z + 2 * u * t * mid.z + t * t * pB.z
        )
      );
    }
    const mat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.22 });
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat);
    scene.add(line);
    return { line, mat };
  }

  const pDun = new THREE.Vector3(2.75, 0.25, -1.35);
  const pSam = new THREE.Vector3(-0.25, 0.25, -1.45);
  const pAlex = new THREE.Vector3(-3.1, 0.25, 0.65);
  const pMon = new THREE.Vector3(0.85, 0.22, 2.45);

  const routeLinks = [
    { req: ['dunhuang'], seg: makeArcLine(CHANGAN_POS, pDun, 0.45, 0xfbbf24, -0.3) },
    { req: ['dunhuang', 'samarkand'], seg: makeArcLine(pDun, pSam, 0.55, 0x38bdf8, -0.35) },
    { req: ['samarkand', 'alexandria'], seg: makeArcLine(pSam, pAlex, 0.45, 0xa78bfa, 0.15) },
    { req: ['alexandria'], seg: makeArcLine(pAlex, ROME_POS, 0.4, 0xfb7185, 0.2) },
    { req: ['samarkand'], seg: makeArcLine(pSam, ROME_POS, 0.65, 0x38bdf8, -0.8) },
    { req: ['monsoon'], seg: makeArcLine(CHANGAN_POS, pMon, 0.35, 0x22d3ee, 1.2) },
    { req: ['monsoon'], seg: makeArcLine(pMon, pAlex, 0.3, 0x22d3ee, 0.85) },
    { req: ['monsoon'], seg: makeArcLine(pMon, ROME_POS, 0.35, 0x22d3ee, 1.35) }
  ];

  // --- Moving 3D Caravan Orbs (Silk gold, Paper cyan, Glass/Ideas violet) ---
  const cargoDefs = [
    { color: 0xfbbf24, lag: 0.0, size: 0.24 }, // Silk
    { color: 0x38bdf8, lag: 0.06, size: 0.2 }, // Paper Tech
    { color: 0xa78bfa, lag: 0.12, size: 0.19 } // Glass & Ideas
  ];
  const caravanOrbs = [];
  for (let i = 0; i < cargoDefs.length; i++) {
    const cd = cargoDefs[i];
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(cd.size, 12, 10),
      new THREE.MeshStandardMaterial({
        color: cd.color,
        emissive: cd.color,
        emissiveIntensity: 0.75,
        roughness: 0.2
      })
    );
    orb.visible = false;
    scene.add(orb);
    caravanOrbs.push({ mesh: orb, lag: cd.lag });
  }

  // Parallel maritime caravan orb along the southern Monsoon Sea route
  const seaShipOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee })
  );
  seaShipOrb.visible = false;
  scene.add(seaShipOrb);

  // Expanding Celebration Ripple Ring at Rome
  const romeRippleMat = new THREE.MeshBasicMaterial({
    color: 0x34d399,
    transparent: true,
    opacity: 0
  });
  const romeRipple = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.06, 8, 32), romeRippleMat);
  romeRipple.rotation.x = Math.PI / 2;
  romeRipple.position.set(ROME_POS.x, 0.22, ROME_POS.z);
  romeRipple.visible = false;
  scene.add(romeRipple);

  // --- Simulation State ---
  let caravanActive = false;
  let caravanProgress = 0; // 0..1
  let caravanWillSucceed = false;
  let caravanWaypoints = [];
  let caravanStatus = 'Activate ≥ 3 hubs & dispatch';
  let statusTone = 'neutral';
  let romePulse = 0;
  let stallFlash = 0;
  let missionDone = false;

  function activeHubCount() {
    let n = 0;
    for (let i = 0; i < HUB_SPECS.length; i++) {
      if (hubState[HUB_SPECS[i].id]) n++;
    }
    return n;
  }

  function buildWaypoints(succeeds) {
    if (!succeeds) {
      return [
        CHANGAN_POS.clone(),
        new THREE.Vector3(3.2, 0.45, -0.45),
        new THREE.Vector3(1.55, 0.55, -0.1) // Stalls in the Taklamakan/Pamir desert
      ];
    }
    const pts = [CHANGAN_POS.clone()];
    if (hubState.dunhuang) pts.push(pDun.clone());
    if (hubState.samarkand) pts.push(pSam.clone());
    if (!hubState.dunhuang && !hubState.samarkand && hubState.monsoon) pts.push(pMon.clone());
    if (hubState.alexandria) pts.push(pAlex.clone());
    pts.push(ROME_POS.clone());
    return pts;
  }

  const tmpLerpPos = new THREE.Vector3();
  function samplePolyline(pts, u, out) {
    if (pts.length === 0) return out.copy(CHANGAN_POS);
    if (pts.length === 1) return out.copy(pts[0]);
    const clamped = Math.max(0, Math.min(1, u));
    const scaled = clamped * (pts.length - 1);
    const idx = Math.min(pts.length - 2, Math.floor(scaled));
    const frac = scaled - idx;
    out.lerpVectors(pts[idx], pts[idx + 1], frac);
    out.y += Math.sin(frac * Math.PI) * 0.45;
    return out;
  }

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="hubs" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Hubs: 0/4</span>
    <span data-hud="status" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-200">Activate ≥ 3 hubs &amp; dispatch</span>
  `;
  const hudHubs = hudEl.querySelector('[data-hud="hubs"]');
  const hudStatus = hudEl.querySelector('[data-hud="status"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
        <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-goldStar"></span>Silk</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-skyPop"></span>Paper Tech</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-violetPop"></span>Glass &amp; Ideas</span>
        <span class="text-slate-400 font-mono">East → West</span>
      </div>
      <div class="grid grid-cols-2 gap-1.5">
        ${HUB_SPECS.map(
          (h) => `
          <button type="button" data-hub="${h.id}" class="py-2 px-2 rounded-xl border text-xs font-display font-bold transition inline-flex items-center justify-center gap-1.5 bg-night/70 border-white/10 text-slate-300 hover:text-white">
            <i data-lucide="circle-dashed" class="w-3.5 h-3.5 shrink-0"></i>
            <span class="truncate">${h.label}</span>
          </button>`
        ).join('')}
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" data-ctrl="goBtn" class="btn-game btn-gold flex-1 py-2.5 px-3 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-1.5">
          <i data-lucide="play" class="w-4 h-4"></i>
          <span>Dispatch Caravan</span>
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2.5 px-3 rounded-xl font-display font-bold text-xs inline-flex items-center justify-center gap-1 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
        <span>Chang&apos;an (East) → Rome (West)</span>
        <span class="inline-flex items-center gap-1 text-mintPop font-semibold">
          <i data-lucide="flag" class="w-3 h-3"></i>Goal: ≥ 3 Hubs &amp; Reach Rome
        </span>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const hubBtns = Array.from(controlsEl.querySelectorAll('[data-hub]'));
  const goBtn = controlsEl.querySelector('[data-ctrl="goBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function syncHubButtons() {
    for (let i = 0; i < hubBtns.length; i++) {
      const btn = hubBtns[i];
      const id = btn.getAttribute('data-hub');
      const spec = HUB_SPECS[i];
      const on = hubState[id];
      btn.className = on
        ? 'py-2 px-2 rounded-xl border text-xs font-display font-bold transition inline-flex items-center justify-center gap-1.5 bg-mintPop/15 border-mintPop/55 text-mintPop'
        : 'py-2 px-2 rounded-xl border text-xs font-display font-bold transition inline-flex items-center justify-center gap-1.5 bg-night/70 border-white/10 text-slate-300 hover:text-white';
      btn.innerHTML = `<i data-lucide="${on ? 'circle-check' : 'circle-dashed'}" class="w-3.5 h-3.5 shrink-0"></i><span class="truncate">${spec.label}</span>`;
    }
    refreshIcons(controlsEl);
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const activeNames = HUB_SPECS.filter((h) => hubState[h.id]).map((h) => h.label);
    onLiveStateChange(
      `World History Moon 4 (Eurasian Silk Road): Active Relay Hubs (${activeNames.length}/4): ${activeNames.length ? activeNames.join(', ') : 'None'}. Caravan status: ${caravanStatus}.`
    );
  }

  const hubHandlers = [];
  for (let i = 0; i < hubBtns.length; i++) {
    const id = hubBtns[i].getAttribute('data-hub');
    const handler = () => {
      hubState[id] = !hubState[id];
      SFX.tap();
      if (hubState[id]) {
        hubMeshes[id].ripple = 0.01;
      }
      syncHubButtons();
      reportLiveState();
    };
    hubBtns[i].addEventListener('click', handler);
    hubHandlers.push({ el: hubBtns[i], handler });
  }

  function onDispatch() {
    const count = activeHubCount();
    caravanWillSucceed = count >= 3;
    caravanWaypoints = buildWaypoints(caravanWillSucceed);
    caravanProgress = 0;
    caravanActive = true;
    stallFlash = 0;
    SFX.launch();

    caravanStatus = caravanWillSucceed
      ? 'Caravan Crossing Eurasia...'
      : 'Departing Chang\'an (Low Relays)...';
    statusTone = 'neutral';
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    for (let i = 0; i < HUB_SPECS.length; i++) {
      hubState[HUB_SPECS[i].id] = false;
    }
    caravanActive = false;
    caravanProgress = 0;
    stallFlash = 0;
    for (let i = 0; i < caravanOrbs.length; i++) caravanOrbs[i].mesh.visible = false;
    seaShipOrb.visible = false;
    caravanStatus = 'Activate ≥ 3 hubs & dispatch';
    statusTone = 'neutral';
    syncHubButtons();
    reportLiveState();
  }

  goBtn.addEventListener('click', onDispatch);
  rstBtn.addEventListener('click', onReset);

  syncHubButtons();
  reportLiveState();

  // Cached HUD strings
  let lastHubsStr = '';
  let lastStatusStr = '';
  let lastStatusTone = '';

  const colDimSlate = new THREE.Color(0x334155);
  const colWork = new THREE.Color();

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-7 * dt);

    // Endpoint beacons gentle bob
    changanBeacon.position.y = 1.56 + Math.sin(elapsed * 2.8) * 0.08;
    romeBeacon.position.y = 1.48 + Math.sin(elapsed * 2.8 + 1.1) * 0.08;

    // Update 4 relay hub visuals
    for (let i = 0; i < HUB_SPECS.length; i++) {
      const hs = HUB_SPECS[i];
      const hm = hubMeshes[hs.id];
      const on = hubState[hs.id];
      colWork.setHex(on ? hs.color : 0x334155);
      hm.baseMat.color.lerp(on ? colWork : colDimSlate, smooth);
      hm.baseMat.emissiveIntensity += ((on ? 0.42 : 0.04) - hm.baseMat.emissiveIntensity) * smooth;
      hm.orbMat.color.setHex(on ? hs.color : 0x475569);
      hm.ringMat.opacity += ((on ? 0.78 : 0.14) - hm.ringMat.opacity) * smooth;

      if (hm.ripple > 0) {
        hm.ripple += dt * 1.6;
        if (hm.ripple >= 1) {
          hm.ripple = 0;
          hm.ring.scale.setScalar(1);
        } else {
          hm.ring.scale.setScalar(1 + Math.sin(hm.ripple * Math.PI) * 0.55);
        }
      } else {
        hm.ring.scale.setScalar(on ? 1 + Math.sin(elapsed * 3.5 + i) * 0.06 : 0.9);
      }
    }

    // Update network route line brightness
    for (let i = 0; i < routeLinks.length; i++) {
      const rl = routeLinks[i];
      let allOn = true;
      for (let k = 0; k < rl.req.length; k++) {
        if (!hubState[rl.req[k]]) {
          allOn = false;
          break;
        }
      }
      rl.seg.mat.opacity += ((allOn ? 0.9 : 0.14) - rl.seg.mat.opacity) * smooth;
    }

    // Animate moving caravan orbs
    if (caravanActive) {
      const speed = caravanWillSucceed ? 0.3 : 0.45;
      caravanProgress += dt * speed;

      for (let i = 0; i < caravanOrbs.length; i++) {
        const co = caravanOrbs[i];
        const u = Math.max(0, Math.min(1, caravanProgress - co.lag));
        co.mesh.visible = true;
        samplePolyline(caravanWaypoints, u, co.mesh.position);
      }

      // Parallel maritime Monsoon vessel if sea hub is active and succeeding
      if (caravanWillSucceed && hubState.monsoon) {
        seaShipOrb.visible = true;
        const mu = Math.min(1, caravanProgress);
        const mx = 5.45 * (1 - mu) + -5.45 * mu;
        const mz = -0.5 + Math.sin(mu * Math.PI) * 3.15;
        seaShipOrb.position.set(mx, 0.34, mz);
      } else {
        seaShipOrb.visible = false;
      }

      if (caravanProgress >= 1.12) {
        caravanActive = false;
        if (caravanWillSucceed) {
          romePulse = 0.01;
          romeBeaconMat.color.setHex(0x34d399);
          for (let i = 0; i < HUB_SPECS.length; i++) {
            if (hubState[HUB_SPECS[i].id]) hubMeshes[HUB_SPECS[i].id].ripple = 0.01;
          }
          caravanStatus = 'SILK & PAPER DELIVERED TO ROME!';
          statusTone = 'success';
          SFX.correct();
          if (!missionDone) {
            missionDone = true;
            if (typeof onMissionComplete === 'function') {
              onMissionComplete('Silk Road Navigator');
            }
          }
        } else {
          stallFlash = 1.0;
          caravanStatus = 'Stalled in Desert! Activate ≥ 3 Hubs';
          statusTone = 'warn';
          SFX.impact();
        }
        reportLiveState();
      }
    } else if (stallFlash > 0) {
      stallFlash = Math.max(0, stallFlash - dt * 0.9);
      const jitter = Math.sin(elapsed * 28) * 0.09 * stallFlash;
      for (let i = 0; i < caravanOrbs.length; i++) {
        if (caravanOrbs[i].mesh.visible) {
          samplePolyline(caravanWaypoints, 1 - caravanOrbs[i].lag * 0.5, tmpLerpPos);
          caravanOrbs[i].mesh.position.set(tmpLerpPos.x + jitter, tmpLerpPos.y, tmpLerpPos.z);
        }
      }
    }

    // Celebratory Rome arrival ripple
    if (romePulse > 0) {
      romePulse += dt * 0.95;
      if (romePulse >= 1) {
        romePulse = 0;
        romeRipple.visible = false;
      } else {
        romeRipple.visible = true;
        romeRipple.scale.setScalar(1 + romePulse * 3.0);
        romeRippleMat.opacity = (1 - romePulse) * 0.85;
      }
    }

    // Cached HUD updates
    const count = activeHubCount();
    const hubsStr = `Hubs: ${count}/4`;
    if (hubsStr !== lastHubsStr) {
      lastHubsStr = hubsStr;
      hudHubs.textContent = hubsStr;
      hudHubs.className =
        count >= 3
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono tabular-nums font-bold text-mintPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
    }

    if (caravanStatus !== lastStatusStr || statusTone !== lastStatusTone) {
      lastStatusStr = caravanStatus;
      lastStatusTone = statusTone;
      hudStatus.textContent = caravanStatus;
      hudStatus.className =
        statusTone === 'success'
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
          : statusTone === 'warn'
            ? 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono font-bold text-coralPop'
            : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-200';
    }
  });

  function dispose() {
    for (let i = 0; i < hubHandlers.length; i++) {
      hubHandlers[i].el.removeEventListener('click', hubHandlers[i].handler);
    }
    goBtn.removeEventListener('click', onDispatch);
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
