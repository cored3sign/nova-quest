import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../renderer3d.js';
import { SFX } from '../sfx.js';
import { refreshIcons } from '../../ui/icons.js';

const GM = 24.0;
const R0 = 4.0;
const V_CIRC_SIM = Math.sqrt(GM / R0); // sqrt(6) ≈ 2.44949
const SPEED_SCALE = 7.8 / V_CIRC_SIM;  // ≈ 3.18434 -> v_circ = 7.8 km/s, v_esc = 11.03 km/s
const PLANET_RADIUS = 0.94;
const CRASH_RADIUS = 1.05;
const ESCAPE_RADIUS = 16.5;
const MAX_TRAIL = 260;
const INIT_SPEED_KMS = 6.0;

function funnelY(r) {
  return -2.2 / (r + 0.6);
}

function classifyOrbit(speedKmS) {
  const vSim = speedKmS / SPEED_SCALE;
  const q = (R0 * vSim * vSim) / GM;
  const e = Math.abs(q - 1.0);
  if (q >= 2.0) {
    return { kind: 'escape', label: 'Escape Trajectory!', ecc: e, colorHex: 0xA78BFA };
  }
  if (q < 1.0) {
    const rMin = (R0 * (1.0 - e)) / (1.0 + e);
    if (rMin <= CRASH_RADIUS) {
      return { kind: 'crash', label: 'Sub-orbital Crash', ecc: e, colorHex: 0xFB7185 };
    }
  }
  if (e < 0.12) {
    return { kind: 'circular', label: 'Circular Orbit!', ecc: e, colorHex: 0x34D399 };
  }
  return { kind: 'elliptical', label: 'Elliptical Orbit', ecc: e, colorHex: 0x38BDF8 };
}

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  // Hide any default flat GridHelper so the 3D warped spacetime gravity funnel shines clearly
  scene.children.forEach((child) => {
    if (child.type === 'GridHelper') child.visible = false;
  });

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 15.0,
    theta: 0.48,
    phi: 0.95,
    target: new THREE.Vector3(0, -0.45, 0),
    minRadius: 8.5,
    maxRadius: 26.0,
    minPhi: 0.25,
    maxPhi: 1.45
  });

  // --- 3D Warped Spacetime Gravity Well Funnel: y = -2.2 / (r + 0.6) ---
  const ringRadii = [1.25, 1.85, 2.55, 3.25, 4.0, 5.1, 6.3, 7.6];
  const ringSegs = 28;
  const wellRingPts = [];
  for (let ri = 0; ri < ringRadii.length; ri++) {
    const r = ringRadii[ri];
    const y = funnelY(r);
    for (let s = 0; s < ringSegs; s++) {
      const a0 = (s / ringSegs) * Math.PI * 2;
      const a1 = ((s + 1) / ringSegs) * Math.PI * 2;
      wellRingPts.push(
        Math.cos(a0) * r, y, Math.sin(a0) * r,
        Math.cos(a1) * r, y, Math.sin(a1) * r
      );
    }
  }
  const wellRingGeo = new THREE.BufferGeometry();
  wellRingGeo.setAttribute('position', new THREE.Float32BufferAttribute(wellRingPts, 3));
  scene.add(
    new THREE.LineSegments(
      wellRingGeo,
      new THREE.LineBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.3 })
    )
  );

  // Radial warped meridian lines descending into the gravity well
  const spokeCount = 12;
  const spokeSteps = 10;
  const wellSpokePts = [];
  for (let k = 0; k < spokeCount; k++) {
    const ang = (k / spokeCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    for (let step = 0; step < spokeSteps; step++) {
      const rA = 1.2 + (step / spokeSteps) * (7.6 - 1.2);
      const rB = 1.2 + ((step + 1) / spokeSteps) * (7.6 - 1.2);
      wellSpokePts.push(
        ca * rA, funnelY(rA), sa * rA,
        ca * rB, funnelY(rB), sa * rB
      );
    }
  }
  const wellSpokeGeo = new THREE.BufferGeometry();
  wellSpokeGeo.setAttribute('position', new THREE.Float32BufferAttribute(wellSpokePts, 3));
  scene.add(
    new THREE.LineSegments(
      wellSpokeGeo,
      new THREE.LineBasicMaterial({ color: 0xA78BFA, transparent: true, opacity: 0.28 })
    )
  );

  // Subtle Reference Circular Orbit Ring at r = 4.0, y = 0
  const refOrbitMat = new THREE.MeshBasicMaterial({
    color: 0x34D399,
    transparent: true,
    opacity: 0.22
  });
  const refOrbitRing = new THREE.Mesh(new THREE.TorusGeometry(R0, 0.025, 8, 56), refOrbitMat);
  refOrbitRing.rotation.x = Math.PI * 0.5;
  scene.add(refOrbitRing);

  // Subtle Deep-Space Starfield (48 lightweight points)
  const starPts = new Float32Array(48 * 3);
  for (let i = 0; i < 48; i++) {
    const u = (i * 0.6180339887) % 1;
    const th = u * Math.PI * 2;
    const ph = Math.acos(1 - 2 * (((i + 0.5) / 48) * 0.85 + 0.075));
    const rad = 23 + (i % 5) * 1.8;
    starPts[i * 3] = rad * Math.sin(ph) * Math.cos(th);
    starPts[i * 3 + 1] = rad * Math.cos(ph);
    starPts[i * 3 + 2] = rad * Math.sin(ph) * Math.sin(th);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPts, 3));
  scene.add(
    new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xCBD5E1, size: 0.16, transparent: true, opacity: 0.55 })
    )
  );

  // --- Central Glowing Cobalt-Cyan Planet + Axial Ring ---
  const planetGroup = new THREE.Group();
  scene.add(planetGroup);

  const planetCore = new THREE.Mesh(
    new THREE.SphereGeometry(PLANET_RADIUS, 22, 18),
    new THREE.MeshStandardMaterial({
      color: 0x0284C7,
      emissive: 0x38BDF8,
      emissiveIntensity: 0.36,
      roughness: 0.32,
      metalness: 0.22
    })
  );
  const planetAtmo = new THREE.Mesh(
    new THREE.SphereGeometry(PLANET_RADIUS * 1.13, 18, 14),
    new THREE.MeshBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.16 })
  );
  const axialRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.48, 0.045, 10, 44),
    new THREE.MeshBasicMaterial({ color: 0xA78BFA, transparent: true, opacity: 0.56 })
  );
  axialRing.rotation.x = Math.PI * 0.5 - 0.32;
  axialRing.rotation.y = 0.28;
  planetGroup.add(planetCore, planetAtmo, axialRing);

  // --- Satellite Sphere + Solar Wings ---
  const satGroup = new THREE.Group();
  const satBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 14, 12),
    new THREE.MeshStandardMaterial({
      color: 0xFBBF24,
      emissive: 0xF59E0B,
      emissiveIntensity: 0.72,
      roughness: 0.25
    })
  );
  const satWings = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.04, 0.2),
    new THREE.MeshStandardMaterial({
      color: 0x38BDF8,
      emissive: 0x0EA5E9,
      emissiveIntensity: 0.45,
      roughness: 0.3
    })
  );
  satGroup.add(satBody, satWings);
  scene.add(satGroup);

  // Vertical gravity-well drop tether from satellite to funnel surface
  const tetherArr = new Float32Array(6);
  const tetherGeo = new THREE.BufferGeometry();
  tetherGeo.setAttribute('position', new THREE.BufferAttribute(tetherArr, 3));
  const tetherLine = new THREE.LineSegments(
    tetherGeo,
    new THREE.LineBasicMaterial({ color: 0xFBBF24, transparent: true, opacity: 0.45 })
  );
  scene.add(tetherLine);

  // Live Velocity Vector Arrow on Satellite
  const velArrow = new THREE.ArrowHelper(
    new THREE.Vector3(0, 0, -1),
    new THREE.Vector3(R0, 0, 0),
    1.8,
    0x38BDF8,
    0.42,
    0.24
  );
  scene.add(velArrow);

  // Luminous Orbit Trail (Pre-allocated zero-GC buffer)
  const trailArr = new Float32Array(MAX_TRAIL * 3);
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailArr, 3));
  trailGeo.setDrawRange(0, 0);
  const trailMat = new THREE.LineBasicMaterial({ color: 0x38BDF8 });
  const trailLine = new THREE.Line(trailGeo, trailMat);
  trailLine.visible = false;
  scene.add(trailLine);

  // Crash Shockwave Ring
  const crashRingMat = new THREE.MeshBasicMaterial({
    color: 0xFB7185,
    transparent: true,
    opacity: 0
  });
  const crashRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.055, 10, 28), crashRingMat);
  crashRing.rotation.x = Math.PI * 0.5;
  crashRing.visible = false;
  scene.add(crashRing);

  // --- Orbital Physics State ---
  let launchSpeedKmS = INIT_SPEED_KMS;
  let px = R0;
  let pz = 0;
  let vx = 0;
  let vz = -INIT_SPEED_KMS / SPEED_SCALE;
  let launched = false;
  let crashed = false;
  let escaped = false;
  let attempts = 0;
  let missionDone = false;
  let sweptRad = 0;
  let prevAngle = 0;
  let trailCount = 0;
  let lastTrailX = R0;
  let lastTrailZ = 0;
  let crashFlashTime = -1;
  let launchClass = classifyOrbit(INIT_SPEED_KMS);
  let disposed = false;

  const velDir = new THREE.Vector3(0, 0, -1);

  // --- HUD Telemetry ---
  hudEl.innerHTML = `
    <span data-hud="cls" class="px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/35 text-xs font-mono font-bold text-skyPop">Ready · Elliptical Orbit</span>
    <span data-hud="spd" class="px-2.5 py-1 rounded-lg bg-night/85 border border-goldStar/35 text-xs font-mono tabular-nums font-bold text-goldStar">v: 6.0 km/s</span>
    <span data-hud="ecc" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/15 text-xs font-mono tabular-nums font-bold text-slate-200">e: 0.41</span>
    <span data-hud="sweep" class="hidden px-2.5 py-1 rounded-lg bg-night/85 border border-mintPop/45 text-xs font-mono tabular-nums font-bold text-mintPop">Sweep: 0° / 180°</span>
  `;
  const hudCls = hudEl.querySelector('[data-hud="cls"]');
  const hudSpd = hudEl.querySelector('[data-hud="spd"]');
  const hudEcc = hudEl.querySelector('[data-hud="ecc"]');
  const hudSweep = hudEl.querySelector('[data-hud="sweep"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex flex-wrap items-center justify-between gap-1 text-xs mb-1">
          <span class="text-mintPop font-semibold flex items-center gap-1.5">
            <i data-lucide="orbit" class="w-3.5 h-3.5"></i>
            <span>Launch Speed (v₀)</span>
          </span>
          <div class="flex items-center gap-1.5">
            <span data-ctrl="hint" class="hidden px-2 py-0.5 rounded-md bg-mintPop/15 border border-mintPop/35 text-[10px] font-mono tabular-nums font-bold text-mintPop">Target: ~7.8 km/s</span>
            <span data-ctrl="spdVal" class="font-mono tabular-nums font-bold text-white">${INIT_SPEED_KMS.toFixed(1)} km/s</span>
          </div>
        </div>
        <input data-ctrl="spdRange" type="range" min="4.5" max="12.5" step="0.1" value="${INIT_SPEED_KMS.toFixed(1)}" aria-label="Launch Speed" />
        <div class="flex justify-between text-[10px] font-mono tabular-nums text-slate-400 mt-0.5">
          <span>4.5 km/s (Slow)</span>
          <span>8.5 km/s</span>
          <span>12.5 km/s (Escape)</span>
        </div>
      </div>

      <div class="flex gap-2 pt-0.5">
        <button type="button" data-ctrl="launch" class="btn-game btn-mint flex-1 py-2.5 px-3 rounded-xl font-display font-bold text-sm flex items-center justify-center gap-2">
          <i data-lucide="rocket" class="w-4 h-4"></i>
          <span>Launch Satellite</span>
        </button>
        <button type="button" data-ctrl="reset" aria-label="Reset satellite" class="btn-game btn-slate px-3.5 py-2.5 rounded-xl font-display font-bold text-sm flex items-center justify-center gap-1.5">
          <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const spdRange = controlsEl.querySelector('[data-ctrl="spdRange"]');
  const spdValEl = controlsEl.querySelector('[data-ctrl="spdVal"]');
  const hintBadge = controlsEl.querySelector('[data-ctrl="hint"]');
  const launchBtn = controlsEl.querySelector('[data-ctrl="launch"]');
  const resetBtn = controlsEl.querySelector('[data-ctrl="reset"]');

  function emitLiveState() {
    if (disposed || !onLiveStateChange) return;
    const liveSpeedKmS = Math.sqrt(vx * vx + vz * vz) * SPEED_SCALE;
    const status = crashed
      ? 'crashed into planet'
      : escaped
      ? 'escaped gravity well'
      : launched
      ? `orbiting (${Math.round((sweptRad * 180) / Math.PI)}° swept)`
      : 'ready on launch pad';
    onLiveStateChange(
      `Gravity & Orbits Lab: launchSpeed=${launchSpeedKmS.toFixed(1)} km/s, currentSpeed=${liveSpeedKmS.toFixed(1)} km/s, eccentricity=${launchClass.ecc.toFixed(2)}, predicted=${launchClass.label}, status=${status}.`
    );
  }

  function pushTrailPoint(x, z) {
    if (trailCount < MAX_TRAIL) {
      trailArr[trailCount * 3] = x;
      trailArr[trailCount * 3 + 1] = 0;
      trailArr[trailCount * 3 + 2] = z;
      trailCount++;
      // Pad unused slots with current tip so Canvas2D fallback never draws a stray line to (0,0,0)
      for (let i = trailCount; i < MAX_TRAIL; i++) {
        trailArr[i * 3] = x;
        trailArr[i * 3 + 1] = 0;
        trailArr[i * 3 + 2] = z;
      }
    } else {
      // Shift left cleanly to keep the newest MAX_TRAIL points during endless orbits
      trailArr.copyWithin(0, 3);
      const last = (MAX_TRAIL - 1) * 3;
      trailArr[last] = x;
      trailArr[last + 1] = 0;
      trailArr[last + 2] = z;
    }
    trailLine.visible = trailCount >= 2;
    trailGeo.setDrawRange(0, trailCount);
    trailGeo.attributes.position.needsUpdate = true;
    lastTrailX = x;
    lastTrailZ = z;
  }

  let lastClsText = '';
  let lastClsClass = '';
  let lastSpdText = '';
  let lastEccText = '';
  let lastEccClass = '';
  let lastSweepVisible = false;
  let lastSweepText = '';
  let lastHintVisible = false;

  function updateHudAndVectors() {
    const liveSpeedSim = Math.sqrt(vx * vx + vz * vz);
    const liveSpeedKmS = liveSpeedSim * SPEED_SCALE;
    const cls = launchClass;

    satGroup.position.set(px, 0, pz);
    satGroup.visible = !crashed;

    // Orient solar wings perpendicular to velocity
    if (liveSpeedSim > 0.05) {
      satGroup.rotation.y = Math.atan2(vx, vz);
    }

    // Update gravity well vertical tether
    const rNow = Math.sqrt(px * px + pz * pz);
    if (!crashed && rNow <= 8.2) {
      tetherLine.visible = true;
      tetherArr[0] = px; tetherArr[1] = 0;            tetherArr[2] = pz;
      tetherArr[3] = px; tetherArr[4] = funnelY(rNow); tetherArr[5] = pz;
      tetherGeo.attributes.position.needsUpdate = true;
    } else {
      tetherLine.visible = false;
    }

    // Update live velocity arrow
    if (!crashed && !escaped && liveSpeedSim > 0.08) {
      velArrow.visible = true;
      velArrow.position.set(px, 0, pz);
      velDir.set(vx / liveSpeedSim, 0, vz / liveSpeedSim);
      velArrow.setDirection(velDir);
      const aLen = Math.min(3.5, Math.max(0.65, liveSpeedSim * 0.72));
      velArrow.setLength(aLen, Math.min(0.45, aLen * 0.34), 0.24);
      velArrow.setColor(cls.colorHex);
    } else {
      velArrow.visible = false;
    }

    // Update HUD pills (cached so DOM only mutates on actual change)
    if (hudCls) {
      let badgeText = launched ? cls.label : `Ready · ${cls.label}`;
      let clsKind = cls.kind;
      if (crashed) {
        badgeText = 'Sub-orbital Crash!';
        clsKind = 'crash';
      } else if (escaped) {
        badgeText = 'Escape Trajectory!';
        clsKind = 'escape';
      }
      let nextClsClass;
      if (clsKind === 'circular') {
        nextClsClass = 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/55 text-xs font-mono font-bold text-mintPop';
      } else if (clsKind === 'crash') {
        nextClsClass = 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/55 text-xs font-mono font-bold text-coralPop';
      } else if (clsKind === 'escape') {
        nextClsClass = 'px-2.5 py-1 rounded-lg bg-violetPop/20 border border-violetPop/55 text-xs font-mono font-bold text-violetPop';
      } else {
        nextClsClass = 'px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/40 text-xs font-mono font-bold text-skyPop';
      }
      if (badgeText !== lastClsText) {
        hudCls.textContent = badgeText;
        lastClsText = badgeText;
      }
      if (nextClsClass !== lastClsClass) {
        hudCls.className = nextClsClass;
        lastClsClass = nextClsClass;
      }
    }

    if (hudSpd) {
      const nextSpdText = `v: ${liveSpeedKmS.toFixed(1)} km/s`;
      if (nextSpdText !== lastSpdText) {
        hudSpd.textContent = nextSpdText;
        lastSpdText = nextSpdText;
      }
    }

    if (hudEcc) {
      const nextEccText = `e: ${cls.ecc.toFixed(2)}`;
      const nextEccClass = cls.ecc < 0.12
        ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-mintPop/50 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/15 text-xs font-mono tabular-nums font-bold text-slate-200';
      if (nextEccText !== lastEccText) {
        hudEcc.textContent = nextEccText;
        lastEccText = nextEccText;
      }
      if (nextEccClass !== lastEccClass) {
        hudEcc.className = nextEccClass;
        lastEccClass = nextEccClass;
      }
    }

    if (hudSweep) {
      const showSweep = launched && !crashed && !escaped && cls.ecc < 0.12;
      if (showSweep !== lastSweepVisible) {
        hudSweep.classList.toggle('hidden', !showSweep);
        lastSweepVisible = showSweep;
      }
      if (showSweep) {
        const deg = Math.min(360, Math.round((sweptRad * 180) / Math.PI));
        const nextSweepText = missionDone ? `Orbit Locked! (${deg}°)` : `Sweep: ${deg}° / 180°`;
        if (nextSweepText !== lastSweepText) {
          hudSweep.textContent = nextSweepText;
          lastSweepText = nextSweepText;
        }
      }
    }

    if (hintBadge) {
      const showHint = attempts >= 1 && !missionDone;
      if (showHint !== lastHintVisible) {
        hintBadge.classList.toggle('hidden', !showHint);
        lastHintVisible = showHint;
      }
    }
  }

  function resetOrbit(announce) {
    px = R0;
    pz = 0;
    vx = 0;
    vz = -launchSpeedKmS / SPEED_SCALE;
    launched = false;
    crashed = false;
    escaped = false;
    sweptRad = 0;
    prevAngle = 0;
    trailCount = 0;
    crashFlashTime = -1;
    crashRing.visible = false;
    trailLine.visible = false;
    trailGeo.setDrawRange(0, 0);
    launchClass = classifyOrbit(launchSpeedKmS);
    trailMat.color.setHex(launchClass.colorHex);
    refOrbitMat.opacity = missionDone ? 0.55 : 0.22;
    updateHudAndVectors();
    if (announce) emitLiveState();
  }

  function launchSatellite() {
    SFX.launch();
    attempts++;
    resetOrbit(false);
    launched = true;
    pushTrailPoint(px, pz);
    updateHudAndVectors();
    emitLiveState();
  }

  spdRange.oninput = (ev) => {
    launchSpeedKmS = parseFloat(ev.target.value);
    SFX.tick();
    spdValEl.textContent = `${launchSpeedKmS.toFixed(1)} km/s`;
    resetOrbit(true);
  };

  launchBtn.onclick = () => {
    launchSatellite();
  };

  resetBtn.onclick = () => {
    SFX.tap();
    resetOrbit(true);
  };

  resetOrbit(true);

  lab.startLoop((dt) => {
    if (disposed) return;

    // Gentle planet rotation
    planetCore.rotation.y += dt * 0.25;
    axialRing.rotation.z += dt * 0.14;

    if (launched && !crashed && !escaped) {
      // Symplectic Velocity-Verlet integrator (8 substeps/frame for rock-solid orbital energy conservation)
      const subSteps = 8;
      const h = (dt * 1.45) / subSteps;

      for (let s = 0; s < subSteps; s++) {
        const r2 = px * px + pz * pz;
        const r = Math.sqrt(r2);
        if (r <= CRASH_RADIUS) {
          crashed = true;
          crashRing.position.set(px, 0, pz);
          crashRing.visible = true;
          crashFlashTime = 0;
          SFX.impact();
          emitLiveState();
          break;
        }
        if (r >= ESCAPE_RADIUS && launchClass.kind === 'escape') {
          escaped = true;
          emitLiveState();
          break;
        }

        const invR3 = -GM / (r2 * r);
        const ax = px * invR3;
        const az = pz * invR3;

        px += vx * h + 0.5 * ax * h * h;
        pz += vz * h + 0.5 * az * h * h;

        const nr2 = px * px + pz * pz;
        const nr = Math.sqrt(nr2);
        const nInvR3 = -GM / (nr2 * nr);
        const nax = px * nInvR3;
        const naz = pz * nInvR3;

        vx += 0.5 * (ax + nax) * h;
        vz += 0.5 * (az + naz) * h;
      }

      if (!crashed && !escaped) {
        // Record trail vertex every ~0.16 units traveled
        const dx = px - lastTrailX;
        const dz = pz - lastTrailZ;
        if (dx * dx + dz * dz >= 0.025) {
          pushTrailPoint(px, pz);
        }

        // Accumulate swept orbital angle cleanly
        const ang = Math.atan2(-pz, px);
        let dAng = ang - prevAngle;
        if (dAng > Math.PI) dAng -= Math.PI * 2;
        if (dAng < -Math.PI) dAng += Math.PI * 2;
        sweptRad += Math.abs(dAng);
        prevAngle = ang;

        // Star 1 Mission: Circular Orbit (e < 0.12) & >= 180 deg sweep without crash/escape
        if (!missionDone && launchClass.ecc < 0.12 && sweptRad >= Math.PI) {
          missionDone = true;
          refOrbitMat.opacity = 0.65;
          SFX.correct();
          if (onMissionComplete) onMissionComplete('Stable Circular Orbit!');
          emitLiveState();
        }
      }

      updateHudAndVectors();
    }

    // Animate crash shockwave ring
    if (crashFlashTime >= 0) {
      crashFlashTime += dt;
      const t = crashFlashTime / 0.65;
      if (t >= 1) {
        crashFlashTime = -1;
        crashRing.visible = false;
      } else {
        const ease = 1 - Math.pow(1 - t, 3);
        const sc = 0.4 + ease * 3.2;
        crashRing.scale.set(sc, sc, sc);
        crashRingMat.opacity = (1 - t) * 0.92;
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
