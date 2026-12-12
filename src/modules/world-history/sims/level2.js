import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.0,
    theta: 0.28,
    phi: 1.12,
    target: new THREE.Vector3(0, 1.35, 0),
    minRadius: 6.5,
    maxRadius: 23
  });

  // --- Ancient Near East Relief Map Platform ---
  const mapDeck = new THREE.Mesh(
    new THREE.BoxGeometry(12.2, 0.24, 7.6),
    new THREE.MeshStandardMaterial({ color: 0x241f1c, roughness: 0.8, metalness: 0.14 })
  );
  mapDeck.position.set(0, -0.12, 0);
  scene.add(mapDeck);

  // Subtle Mediterranean / Persian Gulf sea corner inlays
  const seaMat = new THREE.MeshStandardMaterial({
    color: 0x0c4a6e,
    transparent: true,
    opacity: 0.72,
    roughness: 0.3
  });
  const westSea = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.04, 3.0), seaMat);
  westSea.position.set(-4.1, 0.02, 1.9);
  scene.add(westSea);

  // --- Left Resource Peak: Cyprus Copper ---
  const copperGroup = new THREE.Group();
  copperGroup.position.set(-4.4, 0, -0.5);
  scene.add(copperGroup);

  const copperPeakMat = new THREE.MeshStandardMaterial({
    color: 0xc2410c,
    emissive: 0x9a3412,
    emissiveIntensity: 0.25,
    roughness: 0.48,
    metalness: 0.35
  });
  const copperPeakMain = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.95, 7), copperPeakMat);
  copperPeakMain.position.y = 0.98;
  copperGroup.add(copperPeakMain);

  const copperPeakSub = new THREE.Mesh(new THREE.ConeGeometry(0.72, 1.25, 6), copperPeakMat);
  copperPeakSub.position.set(0.75, 0.62, 0.45);
  copperGroup.add(copperPeakSub);

  const copperBeaconMat = new THREE.MeshBasicMaterial({ color: 0xfb923c });
  const copperBeacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), copperBeaconMat);
  copperBeacon.position.y = 2.35;
  copperGroup.add(copperBeacon);

  // --- Right Resource Peak: Afghan Tin ---
  const tinGroup = new THREE.Group();
  tinGroup.position.set(4.4, 0, -0.5);
  scene.add(tinGroup);

  const tinPeakMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    emissive: 0x0284c7,
    emissiveIntensity: 0.22,
    roughness: 0.35,
    metalness: 0.55
  });
  const tinPeakMain = new THREE.Mesh(new THREE.ConeGeometry(1.22, 2.2, 7), tinPeakMat);
  tinPeakMain.position.y = 1.1;
  tinGroup.add(tinPeakMain);

  const tinPeakSub = new THREE.Mesh(new THREE.ConeGeometry(0.78, 1.4, 6), tinPeakMat);
  tinPeakSub.position.set(-0.78, 0.7, 0.4);
  tinGroup.add(tinPeakSub);

  const tinBeaconMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
  const tinBeacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), tinBeaconMat);
  tinBeacon.position.y = 2.6;
  tinGroup.add(tinBeacon);

  // --- Trade Caravan Trails Feeding Into Central Crucible ---
  function sampleTradeCurve(fromX, fromZ, toX, toZ, bendZ, t, out) {
    const midX = (fromX + toX) * 0.5;
    const midZ = (fromZ + toZ) * 0.5 + bendZ;
    const u = 1 - t;
    const x = u * u * fromX + 2 * u * t * midX + t * t * toX;
    const z = u * u * fromZ + 2 * u * t * midZ + t * t * toZ;
    const y = 0.14 + Math.sin(t * Math.PI) * 0.24;
    return out.set(x, y, z);
  }

  const copperTrailPts = [];
  const tinTrailPts = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    copperTrailPts.push(sampleTradeCurve(-4.1, -0.2, -0.75, 0.72, 1.15, t, new THREE.Vector3()));
    tinTrailPts.push(sampleTradeCurve(4.1, -0.2, 0.75, 0.72, 1.15, t, new THREE.Vector3()));
  }

  const copperLineMat = new THREE.LineBasicMaterial({
    color: 0x475569,
    transparent: true,
    opacity: 0.35
  });
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(copperTrailPts), copperLineMat));

  const tinLineMat = new THREE.LineBasicMaterial({
    color: 0x475569,
    transparent: true,
    opacity: 0.35
  });
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(tinTrailPts), tinLineMat));

  // Moving caravan beads on both routes
  const copperBeads = [];
  const tinBeads = [];
  const beadGeo = new THREE.SphereGeometry(0.14, 10, 8);
  const copperBeadMat = new THREE.MeshBasicMaterial({ color: 0xfb923c });
  const tinBeadMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  for (let i = 0; i < 4; i++) {
    const cb = new THREE.Mesh(beadGeo, copperBeadMat);
    cb.visible = false;
    scene.add(cb);
    copperBeads.push(cb);

    const tb = new THREE.Mesh(beadGeo, tinBeadMat);
    tb.visible = false;
    scene.add(tb);
    tinBeads.push(tb);
  }

  // --- Central 3D Bronze Smelting Crucible ---
  const forgeGroup = new THREE.Group();
  forgeGroup.position.set(0, 0, 0.75);
  scene.add(forgeGroup);

  const hearth = new THREE.Mesh(
    new THREE.CylinderGeometry(1.38, 1.56, 0.34, 14),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72, metalness: 0.25 })
  );
  hearth.position.y = 0.17;
  forgeGroup.add(hearth);

  const crucibleBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 0.72, 1.05, 16),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.65 })
  );
  crucibleBody.position.y = 0.84;
  forgeGroup.add(crucibleBody);

  const crucibleRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.94, 0.08, 8, 28),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 })
  );
  crucibleRim.rotation.x = Math.PI / 2;
  crucibleRim.position.y = 1.36;
  forgeGroup.add(crucibleRim);

  const moltenMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xea580c,
    emissiveIntensity: 0.55,
    roughness: 0.18,
    metalness: 0.4
  });
  const moltenPool = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.8, 0.18, 16), moltenMat);
  moltenPool.position.y = 1.3;
  forgeGroup.add(moltenPool);

  // Expanding golden Forge Halo Ring when casting
  const forgeRingMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0
  });
  const forgeRing = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.06, 8, 36), forgeRingMat);
  forgeRing.rotation.x = Math.PI / 2;
  forgeRing.position.y = 1.35;
  forgeRing.visible = false;
  forgeGroup.add(forgeRing);

  // Rising forge sparks
  const SPARK_COUNT = 22;
  const sparkPos = new Float32Array(SPARK_COUNT * 3);
  const sparkPhase = new Float32Array(SPARK_COUNT);
  for (let i = 0; i < SPARK_COUNT; i++) {
    sparkPhase[i] = i / SPARK_COUNT;
  }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    color: 0xfbbf24,
    size: 0.18,
    transparent: true,
    opacity: 0.7
  });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  forgeGroup.add(sparks);

  // --- Rotating 3D Cuneiform Clay Tablet ---
  const tabletGroup = new THREE.Group();
  tabletGroup.position.set(0, 2.55, -1.75);
  scene.add(tabletGroup);

  const clayMat = new THREE.MeshStandardMaterial({
    color: 0xc28a5b,
    emissive: 0x78350f,
    emissiveIntensity: 0.12,
    roughness: 0.72,
    metalness: 0.08
  });
  const claySlab = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.2, 0.24), clayMat);
  tabletGroup.add(claySlab);

  // Cuneiform wedge tally lines etched on front and back faces
  const cuneiformPts = [];
  const zFaces = [0.135, -0.135];
  for (let f = 0; f < zFaces.length; f++) {
    const zf = zFaces[f];
    // Horizontal register dividers
    for (let r = -1; r <= 1; r++) {
      const yLine = r * 0.56 - 0.28;
      cuneiformPts.push(new THREE.Vector3(-0.78, yLine, zf), new THREE.Vector3(0.78, yLine, zf));
    }
    // Stylized cuneiform wedge strokes in 3 ledger rows
    const rowsY = [0.58, 0.02, -0.54];
    for (let r = 0; r < rowsY.length; r++) {
      const ry = rowsY[r];
      for (let col = 0; col < 5; col++) {
        const cx = -0.62 + col * 0.31;
        // Vertical wedge stroke
        cuneiformPts.push(new THREE.Vector3(cx, ry + 0.16, zf), new THREE.Vector3(cx, ry - 0.14, zf));
        // Angled stylus head tick
        cuneiformPts.push(
          new THREE.Vector3(cx - 0.07, ry + 0.14, zf),
          new THREE.Vector3(cx + 0.08, ry + 0.08, zf)
        );
        if ((r + col) % 2 === 0) {
          // Horizontal cross-wedge
          cuneiformPts.push(
            new THREE.Vector3(cx - 0.06, ry - 0.04, zf),
            new THREE.Vector3(cx + 0.12, ry - 0.04, zf)
          );
        }
      }
    }
  }
  const cuneiformMat = new THREE.LineBasicMaterial({
    color: 0x5c3a21,
    transparent: true,
    opacity: 0.85
  });
  const cuneiformLines = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(cuneiformPts),
    cuneiformMat
  );
  tabletGroup.add(cuneiformLines);

  // --- Simulation State ---
  let copperOpen = false;
  let tinOpen = false;
  let copperPct = 100; // 50..100% Copper
  let castStatus = 'Ready to Smelt';
  let castTone = 'neutral'; // 'neutral' | 'warn' | 'success'
  let ringPulse = 0; // 0..1 animation progress on Cast Bronze
  let tabletLit = false;
  let missionDone = false;

  const colCopper = new THREE.Color(0xf97316);
  const colBronzeGold = new THREE.Color(0xfbbf24);
  const colBrittleSilver = new THREE.Color(0x94a3b8);
  const colCuneiformDim = new THREE.Color(0x5c3a21);
  const colCuneiformGold = new THREE.Color(0xfde68a);
  const workColor = new THREE.Color();

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="mix" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">100% Cu / 0% Sn</span>
    <span data-hud="routes" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-slate-300">Routes: 0/2</span>
    <span data-hud="status" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">Ready to Smelt</span>
  `;
  const hudMix = hudEl.querySelector('[data-hud="mix"]');
  const hudRoutes = hudEl.querySelector('[data-hud="routes"]');
  const hudStatus = hudEl.querySelector('[data-hud="status"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-2 gap-2">
        <button type="button" data-ctrl="cuBtn" class="btn-game btn-slate py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="circle-dashed" class="w-3.5 h-3.5 shrink-0"></i>
          <span>Copper Route</span>
        </button>
        <button type="button" data-ctrl="snBtn" class="btn-game btn-slate py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="circle-dashed" class="w-3.5 h-3.5 shrink-0"></i>
          <span>Tin Route</span>
        </button>
      </div>
      <div>
        <div class="flex flex-wrap justify-between gap-1 text-xs mb-1">
          <span class="text-slate-300 font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="compass" class="w-3.5 h-3.5 text-goldStar"></i>Alloy Mix
          </span>
          <span data-ctrl="mixVal" class="font-mono tabular-nums font-bold text-goldStar">100% Cu / 0% Sn</span>
        </div>
        <input data-ctrl="mixRng" type="range" min="50" max="100" step="1" value="100" aria-label="Copper to Tin Alloy Mix" />
      </div>
      <button type="button" data-ctrl="castBtn" class="btn-game btn-gold w-full py-2.5 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-1.5">
        <i data-lucide="flame" class="w-4 h-4"></i>
        <span>Cast Bronze &amp; Stamp Ledger</span>
      </button>
      <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
        <span>Cyprus Copper + Afghan Tin</span>
        <span class="inline-flex items-center gap-1 text-goldStar font-semibold">
          <i data-lucide="scroll-text" class="w-3 h-3"></i>True Bronze: 88–92% Cu
        </span>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const cuBtn = controlsEl.querySelector('[data-ctrl="cuBtn"]');
  const snBtn = controlsEl.querySelector('[data-ctrl="snBtn"]');
  const mixRng = controlsEl.querySelector('[data-ctrl="mixRng"]');
  const mixVal = controlsEl.querySelector('[data-ctrl="mixVal"]');
  const castBtn = controlsEl.querySelector('[data-ctrl="castBtn"]');

  function syncRouteButtons() {
    cuBtn.className = copperOpen
      ? 'btn-game btn-gold py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5'
      : 'btn-game btn-slate py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10';
    cuBtn.innerHTML = `<i data-lucide="${copperOpen ? 'circle-check' : 'circle-dashed'}" class="w-3.5 h-3.5 shrink-0"></i><span>${copperOpen ? 'Copper: Open' : 'Open Copper'}</span>`;

    snBtn.className = tinOpen
      ? 'btn-game btn-cyan py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5'
      : 'btn-game btn-slate py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10';
    snBtn.innerHTML = `<i data-lucide="${tinOpen ? 'circle-check' : 'circle-dashed'}" class="w-3.5 h-3.5 shrink-0"></i><span>${tinOpen ? 'Tin: Open' : 'Open Tin'}</span>`;

    refreshIcons(controlsEl);
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const tinPct = 100 - copperPct;
    onLiveStateChange(
      `World History Moon 2 (Bronze Forge & Trade Map): Copper Route (Cyprus)=${copperOpen ? 'OPEN' : 'CLOSED'}, Tin Route (Afghanistan)=${tinOpen ? 'OPEN' : 'CLOSED'}, Alloy Mix=${copperPct}% Cu / ${tinPct}% Sn. Status: ${castStatus}.`
    );
  }

  function onCopperToggle() {
    copperOpen = !copperOpen;
    SFX.tap();
    syncRouteButtons();
    reportLiveState();
  }

  function onTinToggle() {
    tinOpen = !tinOpen;
    SFX.tap();
    syncRouteButtons();
    reportLiveState();
  }

  function onMixInput(e) {
    copperPct = parseInt(e.target.value, 10);
    const tinPct = 100 - copperPct;
    mixVal.textContent = `${copperPct}% Cu / ${tinPct}% Sn`;
    SFX.tick();
    reportLiveState();
  }

  function onCastBronze() {
    const tinPct = 100 - copperPct;
    if (!copperOpen || !tinOpen) {
      SFX.locked();
      castStatus = !copperOpen && !tinOpen
        ? 'Open Copper & Tin Routes!'
        : !copperOpen
          ? 'Open Cyprus Copper Route!'
          : 'Open Afghan Tin Route!';
      castTone = 'warn';
      reportLiveState();
      return;
    }

    ringPulse = 0.01;
    if (copperPct >= 88 && copperPct <= 92) {
      castStatus = `TRUE BRONZE! (${copperPct}/${tinPct})`;
      castTone = 'success';
      tabletLit = true;
      forgeRingMat.color.setHex(0xfbbf24);
      SFX.correct();
      if (!missionDone) {
        missionDone = true;
        if (typeof onMissionComplete === 'function') {
          onMissionComplete('Bronze Age Master');
        }
      }
    } else if (copperPct > 92) {
      castStatus = `Too Soft (${copperPct}% Cu — add Tin)`;
      castTone = 'warn';
      forgeRingMat.color.setHex(0xf97316);
      SFX.impact();
    } else {
      castStatus = `Too Brittle (${tinPct}% Sn — less Tin)`;
      castTone = 'warn';
      forgeRingMat.color.setHex(0x94a3b8);
      SFX.impact();
    }
    reportLiveState();
  }

  cuBtn.addEventListener('click', onCopperToggle);
  snBtn.addEventListener('click', onTinToggle);
  mixRng.addEventListener('input', onMixInput);
  castBtn.addEventListener('click', onCastBronze);

  syncRouteButtons();
  reportLiveState();

  // Cached HUD strings
  let lastMixStr = '';
  let lastRoutesStr = '';
  let lastStatusStr = '';
  let lastStatusTone = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-7 * dt);

    // Rotate resource beacons & clay tablet
    copperBeacon.rotation.y += 1.4 * dt;
    copperBeacon.position.y = 2.35 + Math.sin(elapsed * 2.6) * 0.1;
    tinBeacon.rotation.y -= 1.4 * dt;
    tinBeacon.position.y = 2.6 + Math.sin(elapsed * 2.6 + 1.2) * 0.1;

    tabletGroup.rotation.y = Math.sin(elapsed * 0.65) * 0.42;
    tabletGroup.position.y = 2.55 + Math.sin(elapsed * 1.8) * 0.07;

    // Trade trails & animated caravan beads
    copperLineMat.color.setHex(copperOpen ? 0xfb923c : 0x475569);
    copperLineMat.opacity = copperOpen ? 0.92 : 0.28;
    tinLineMat.color.setHex(tinOpen ? 0x38bdf8 : 0x475569);
    tinLineMat.opacity = tinOpen ? 0.92 : 0.28;

    for (let i = 0; i < 4; i++) {
      const t = (elapsed * 0.34 + i * 0.25) % 1;
      copperBeads[i].visible = copperOpen;
      if (copperOpen) {
        sampleTradeCurve(-4.1, -0.2, -0.75, 0.72, 1.15, t, copperBeads[i].position);
      }
      tinBeads[i].visible = tinOpen;
      if (tinOpen) {
        sampleTradeCurve(4.1, -0.2, 0.75, 0.72, 1.15, t, tinBeads[i].position);
      }
    }

    // Molten alloy pool color morphs accurately with mix
    if (copperPct >= 88 && copperPct <= 92 && copperOpen && tinOpen) {
      workColor.copy(colBronzeGold);
    } else if (copperPct > 92) {
      workColor.copy(colCopper);
    } else {
      const brittleT = Math.max(0, Math.min(1, (88 - copperPct) / 38));
      workColor.copy(colBronzeGold).lerp(colBrittleSilver, 0.35 + brittleT * 0.65);
    }
    moltenMat.color.lerp(workColor, smooth);
    moltenMat.emissive.lerp(workColor, smooth);
    moltenMat.emissiveIntensity =
      (copperOpen && tinOpen ? 0.65 : 0.3) + Math.sin(elapsed * 4.5) * 0.1;

    // Cuneiform tablet marks glow gold once bronze is successfully cast
    cuneiformMat.color.lerp(tabletLit ? colCuneiformGold : colCuneiformDim, smooth);
    clayMat.emissiveIntensity += ((tabletLit ? 0.32 : 0.1) - clayMat.emissiveIntensity) * smooth;

    // Expanding forge halo ring on cast
    if (ringPulse > 0) {
      ringPulse += dt * 1.15;
      if (ringPulse >= 1) {
        ringPulse = 0;
        forgeRing.visible = false;
      } else {
        forgeRing.visible = true;
        forgeRing.scale.setScalar(1 + ringPulse * 2.4);
        forgeRingMat.opacity = (1 - ringPulse) * 0.85;
      }
    }

    // Rising forge sparks
    const sAttr = sparkGeo.attributes.position;
    const sparkSpeed = copperOpen && tinOpen ? 0.55 : 0.25;
    for (let i = 0; i < SPARK_COUNT; i++) {
      sparkPhase[i] = (sparkPhase[i] + sparkSpeed * dt) % 1;
      const p = sparkPhase[i];
      const angle = i * 2.39996 + elapsed * 0.8;
      const rad = 0.25 + p * 0.75;
      sAttr.setXYZ(i, Math.cos(angle) * rad, 1.35 + p * 1.9, Math.sin(angle) * rad);
    }
    sAttr.needsUpdate = true;
    sparkMat.color.copy(moltenMat.color);

    // Cached HUD updates
    const mixStr = `${copperPct}% Cu / ${100 - copperPct}% Sn`;
    if (mixStr !== lastMixStr) {
      lastMixStr = mixStr;
      hudMix.textContent = mixStr;
    }

    const openCount = (copperOpen ? 1 : 0) + (tinOpen ? 1 : 0);
    const routesStr = `Routes: ${openCount}/2`;
    if (routesStr !== lastRoutesStr) {
      lastRoutesStr = routesStr;
      hudRoutes.textContent = routesStr;
      hudRoutes.className =
        openCount === 2
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono tabular-nums font-bold text-mintPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-slate-300';
    }

    if (castStatus !== lastStatusStr || castTone !== lastStatusTone) {
      lastStatusStr = castStatus;
      lastStatusTone = castTone;
      hudStatus.textContent = castStatus;
      hudStatus.className =
        castTone === 'success'
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
          : castTone === 'warn'
            ? 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono font-bold text-coralPop'
            : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop';
    }
  });

  function dispose() {
    cuBtn.removeEventListener('click', onCopperToggle);
    snBtn.removeEventListener('click', onTinToggle);
    mixRng.removeEventListener('input', onMixInput);
    castBtn.removeEventListener('click', onCastBronze);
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
