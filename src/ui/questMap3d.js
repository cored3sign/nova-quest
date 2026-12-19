/**
 * Nova Quest 2.0 — 3D Star System Orbit Map
 * Renders a full-viewport interactive Unity-style planetary quest map with a
 * central PBR hero planet, luminous double rings, 4 world orbit tracks, 10
 * interactive orbiting moons with 3D star satellites, an animated explorer
 * rocket hovering beside the active mission, tap raycasting, and projected
 * floating HTML moon badges.
 *
 * ES2017 / Chrome 69 safe (no optional chaining, no nullish coalescing, no regex lookbehinds).
 */
import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../engine/renderer3d.js';
import { createGlowSprite, createProceduralTexture } from '../engine/pbrEngine.js';
import { getSystemArchetype } from '../engine/planetaryLore.js';

const MOON_SLOTS = [
  { radius: 3.9, angle: 0.15, y: -0.35, speed: 0.042 },
  { radius: 4.45, angle: 1.48, y: 0.48, speed: 0.037 },
  { radius: 5.0, angle: 2.72, y: -0.52, speed: 0.033 },
  { radius: 5.55, angle: 3.95, y: 0.62, speed: 0.030 },
  { radius: 6.1, angle: 5.15, y: -0.25, speed: 0.027 },
  { radius: 6.65, angle: 0.78, y: 0.74, speed: 0.024 },
  { radius: 7.2, angle: 2.12, y: -0.76, speed: 0.022 },
  { radius: 7.8, angle: 3.38, y: 0.30, speed: 0.019 },
  { radius: 8.4, angle: 4.62, y: -0.56, speed: 0.017 },
  { radius: 9.0, angle: 5.82, y: 0.86, speed: 0.015 }
];

function hexToInt(hexStr, fallback) {
  if (typeof hexStr === 'string' && /^#[0-9a-fA-F]{6}$/.test(hexStr)) {
    return parseInt(hexStr.slice(1), 16);
  }
  return typeof fallback === 'number' ? fallback : 0x38bdf8;
}

function pickPlanetTextureStyle(mod, arch) {
  const id = (mod && mod.id) || '';
  if (
    id === 'computer-science' ||
    id === 'engineering-architecture' ||
    id === 'algebra-functions' ||
    id === 'geometry-trig' ||
    id === 'precalc-calculus' ||
    id === 'probability-stats' ||
    (arch && arch.id === 'cyber')
  ) {
    return 'planet-cyber';
  }
  if (id === 'world-history' || (arch && arch.id === 'archive')) {
    return 'planet-crater';
  }
  return 'planet-banded';
}

function isMotionReduced() {
  if (
    typeof document !== 'undefined' &&
    document.documentElement &&
    document.documentElement.classList.contains('reduce-motion')
  ) {
    return true;
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) {}
  }
  return false;
}

function buildExplorerRocket(accentHex) {
  const rocket = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    metalness: 0.65,
    roughness: 0.28
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.45,
    metalness: 0.55,
    roughness: 0.3
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.7,
    roughness: 0.25
  });

  // Fuselage
  const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.145, 0.44, 14), bodyMat);
  rocket.add(fuselage);

  // Nose cone
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 14), trimMat);
  nose.position.y = 0.34;
  rocket.add(nose);

  // Cockpit ring
  const porthole = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), new THREE.MeshBasicMaterial({ color: 0x7dd3fc }));
  porthole.position.set(0, 0.08, 0.105);
  rocket.add(porthole);

  // Engine nozzle
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.105, 0.1, 10), darkMat);
  nozzle.position.y = -0.26;
  rocket.add(nozzle);

  // 3 swept fins
  const finGeo = new THREE.BoxGeometry(0.025, 0.2, 0.16);
  for (let i = 0; i < 3; i += 1) {
    const fin = new THREE.Mesh(finGeo, trimMat);
    const a = (i / 3) * Math.PI * 2;
    fin.position.set(Math.sin(a) * 0.15, -0.14, Math.cos(a) * 0.15);
    fin.rotation.y = a;
    fin.rotation.x = 0.18;
    rocket.add(fin);
  }

  // Flickering cyan-amber thruster glow sprites
  const flameOuter = createGlowSprite(0xf59e0b, 0.62, 0.85);
  flameOuter.position.y = -0.44;
  rocket.add(flameOuter);

  const flameCore = createGlowSprite(0x38bdf8, 0.38, 0.95);
  flameCore.position.y = -0.37;
  rocket.add(flameCore);

  rocket.userData.flameOuter = flameOuter;
  rocket.userData.flameCore = flameCore;

  return rocket;
}

export function mountQuestMap3D(canvas, opts) {
  if (!canvas || !opts || !opts.mod) {
    return {
      focusLevel: function () {},
      resetCamera: function () {},
      setAutoOrbit: function () {},
      dispose: function () {}
    };
  }

  const mod = opts.mod;
  const levels = Array.isArray(opts.levels) ? opts.levels : (Array.isArray(mod.levels) ? mod.levels : []);
  const unlockedIds = opts.unlockedIds instanceof Set
    ? opts.unlockedIds
    : new Set(Array.isArray(opts.unlockedIds) ? opts.unlockedIds : [1]);
  const starsMap = opts.starsMap || {};
  const currentLevelId = Number(opts.currentLevelId) || (levels[0] ? levels[0].id : 1);
  const overlayEl = opts.overlayEl || null;
  const onSelectLevel = typeof opts.onSelectLevel === 'function' ? opts.onSelectLevel : function () {};
  const onFocusChange = typeof opts.onFocusChange === 'function' ? opts.onFocusChange : function () {};

  const arch = getSystemArchetype(mod);
  const accentStr = mod.accent || arch.accent || '#38BDF8';
  const secondaryStr = arch.secondary || '#7DD3FC';
  const accentInt = hexToInt(accentStr, 0x38bdf8);
  const secondaryInt = hexToInt(secondaryStr, 0x7dd3fc);
  const deepInt = hexToInt(arch.deep, 0x0c4a6e);

  let disposed = false;
  let autoOrbit = !isMotionReduced();
  let focusedLevelId = currentLevelId;

  const createdTextures = [];
  const labelButtons = new Map();
  const moonNodes = [];
  const pickableMeshes = [];

  const lab = createLabContext(canvas, {
    fov: 44,
    grid: false,
    fog: true,
    fogDensity: 0.008,
    motes: true,
    moteSpread: 24,
    env: true,
    backdrop: true,
    backdropAccent: accentStr,
    backdropSecondary: secondaryStr
  });
  const scene = lab.scene;
  const camera = lab.camera;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 14.5,
    theta: 0.35,
    phi: 1.02,
    minRadius: 7,
    maxRadius: 24,
    target: new THREE.Vector3(0, 0.2, 0)
  });

  // Extra crisp hero lighting for dramatic planetary PBR specular rim
  const heroKey = new THREE.PointLight(0xfff7ed, 2.2, 42);
  heroKey.position.set(8, 10, 9);
  scene.add(heroKey);

  const heroRim = new THREE.PointLight(accentInt, 1.8, 36);
  heroRim.position.set(-9, -4, -8);
  scene.add(heroRim);

  // Subtle deep starfield points for parallax depth
  const STAR_COUNT = 180;
  const starPositions = new Float32Array(STAR_COUNT * 3);
  for (let i = 0; i < STAR_COUNT; i += 1) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / STAR_COUNT);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const dist = 26 + (i % 5) * 4.5;
    starPositions[i * 3] = Math.sin(phi) * Math.cos(theta) * dist;
    starPositions[i * 3 + 1] = Math.cos(phi) * dist * 0.72;
    starPositions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * dist;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starPoints = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.13, transparent: true, opacity: 0.72 })
  );
  scene.add(starPoints);

  // ── Central Hero Planet ────────────────────────────────────────────────
  const heroGroup = new THREE.Group();
  const planetStyle = pickPlanetTextureStyle(mod, arch);
  const planetTex = createProceduralTexture(planetStyle, accentStr, secondaryStr);
  if (planetTex) createdTextures.push(planetTex);

  const heroPlanetMat = new THREE.MeshStandardMaterial({
    map: planetTex || null,
    color: planetTex ? 0xffffff : accentInt,
    emissive: deepInt,
    emissiveIntensity: 0.36,
    metalness: planetStyle === 'planet-cyber' ? 0.52 : 0.22,
    roughness: planetStyle === 'planet-cyber' ? 0.28 : 0.42
  });
  const heroPlanet = new THREE.Mesh(new THREE.SphereGeometry(2.1, 36, 28), heroPlanetMat);
  heroGroup.add(heroPlanet);

  // Subtle geometric lattice for cyber worlds
  if (planetStyle === 'planet-cyber') {
    const lattice = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.26, 1),
      new THREE.MeshBasicMaterial({
        color: secondaryInt,
        wireframe: true,
        transparent: true,
        opacity: 0.16
      })
    );
    heroGroup.add(lattice);
  }

  // Atmospheric Fresnel-like glow shell
  const atmosShell = new THREE.Mesh(
    new THREE.SphereGeometry(2.36, 28, 22),
    new THREE.MeshBasicMaterial({
      color: accentInt,
      transparent: true,
      opacity: 0.17,
      depthWrite: false
    })
  );
  heroGroup.add(atmosShell);

  // Volumetric glow halo sprite
  const heroGlow = createGlowSprite(accentInt, 8.2, 0.38);
  heroGroup.add(heroGlow);

  // Tilted luminous double ring
  const ringPivot = new THREE.Group();
  ringPivot.rotation.x = Math.PI / 2.25;
  ringPivot.rotation.y = 0.24;

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.0, 0.065, 10, 72),
    new THREE.MeshBasicMaterial({
      color: secondaryInt,
      transparent: true,
      opacity: 0.68
    })
  );
  ringPivot.add(innerRing);

  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.48, 0.036, 8, 72),
    new THREE.MeshBasicMaterial({
      color: accentInt,
      transparent: true,
      opacity: 0.48
    })
  );
  ringPivot.add(outerRing);

  const fineRingBand = new THREE.Mesh(
    new THREE.RingGeometry(2.85, 3.62, 64),
    new THREE.MeshBasicMaterial({
      color: accentInt,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.1,
      depthWrite: false
    })
  );
  ringPivot.add(fineRingBand);

  heroGroup.add(ringPivot);
  scene.add(heroGroup);

  // ── 4 World Orbit Rings ────────────────────────────────────────────────
  const worlds = Array.isArray(mod.worlds) ? mod.worlds : [];
  const worldRadii = [4.2, 5.75, 7.25, 8.75];
  const worldTilts = [
    { x: 0.08, z: -0.05 },
    { x: -0.09, z: 0.06 },
    { x: 0.06, z: 0.09 },
    { x: -0.07, z: -0.08 }
  ];

  for (let wIdx = 0; wIdx < 4; wIdx += 1) {
    const worldMeta = worlds[wIdx];
    const wColor = hexToInt(worldMeta && worldMeta.accent ? worldMeta.accent : accentStr, accentInt);
    const orbitTrack = new THREE.Mesh(
      new THREE.TorusGeometry(worldRadii[wIdx], 0.022, 6, 88),
      new THREE.MeshBasicMaterial({
        color: wColor,
        transparent: true,
        opacity: 0.25
      })
    );
    orbitTrack.rotation.x = Math.PI / 2 + worldTilts[wIdx].x;
    orbitTrack.rotation.y = worldTilts[wIdx].z;
    scene.add(orbitTrack);
  }

  // ── Selection Highlight Ring ───────────────────────────────────────────
  const focusHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.76, 0.036, 8, 36),
    new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.9 })
  );
  focusHalo.rotation.x = Math.PI / 2;
  scene.add(focusHalo);

  // ── Animated Explorer Rocket ───────────────────────────────────────────
  const rocket = buildExplorerRocket(accentInt);
  scene.add(rocket);

  // Shared moon textures for performance & visual richness
  const moonTexBand = createProceduralTexture('planet-banded', accentStr, secondaryStr);
  const moonTexCrater = createProceduralTexture('planet-crater', '#94A3B8', '#475569');
  if (moonTexBand) createdTextures.push(moonTexBand);
  if (moonTexCrater) createdTextures.push(moonTexCrater);

  // Prepare overlay layer
  if (overlayEl) {
    overlayEl.innerHTML = '';
  }

  const starGeoSat = new THREE.OctahedronGeometry(0.105, 0);
  const starMatGold = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.72,
    metalness: 0.7,
    roughness: 0.2
  });

  // ── 10 Interactive 3D Moons ────────────────────────────────────────────
  levels.forEach(function (lv, idx) {
    const slot = MOON_SLOTS[idx % MOON_SLOTS.length];
    const unlocked = unlockedIds.has(lv.id);
    const stars = Number(starsMap[lv.id]) || 0;
    const isCurrent = lv.id === currentLevelId && unlocked;
    const isMastered = stars >= 3;
    const isCompleted = stars > 0;

    const group = new THREE.Group();

    const moonRadius = isCurrent ? 0.5 : (unlocked ? 0.43 : 0.37);
    let moonColor = 0x475569;
    let moonEmissive = 0x0f172a;
    let emissiveInt = 0.16;
    let roughness = 0.76;
    let metalness = 0.14;
    let tex = moonTexCrater;
    let glowColor = 0x64748b;
    let glowOpacity = 0;
    let glowScale = 0;

    if (unlocked) {
      tex = moonTexBand;
      roughness = 0.36;
      metalness = 0.3;
      if (isCurrent) {
        moonColor = 0x38bdf8;
        moonEmissive = 0x0284c7;
        emissiveInt = 0.65;
        glowColor = 0x38bdf8;
        glowOpacity = 0.65;
        glowScale = 2.05;
      } else if (isMastered) {
        moonColor = 0xfbbf24;
        moonEmissive = 0xb45309;
        emissiveInt = 0.5;
        glowColor = 0xfde047;
        glowOpacity = 0.58;
        glowScale = 1.9;
      } else if (isCompleted) {
        moonColor = 0x34d399;
        moonEmissive = 0x059669;
        emissiveInt = 0.38;
        glowColor = 0x34d399;
        glowOpacity = 0.42;
        glowScale = 1.6;
      } else {
        moonColor = hexToInt(lv.accent || accentStr, 0xa78bfa);
        moonEmissive = moonColor;
        emissiveInt = 0.32;
        glowColor = moonColor;
        glowOpacity = 0.34;
        glowScale = 1.45;
      }
    }

    const moonMesh = new THREE.Mesh(
      new THREE.SphereGeometry(moonRadius, 24, 18),
      new THREE.MeshStandardMaterial({
        map: tex || null,
        color: moonColor,
        emissive: moonEmissive,
        emissiveIntensity: emissiveInt,
        roughness: roughness,
        metalness: metalness
      })
    );
    group.add(moonMesh);

    // Invisible forgiving tap hit-sphere for easy mobile touch selection
    const hitMesh = new THREE.Mesh(
      new THREE.SphereGeometry(Math.max(moonRadius + 0.3, 0.72), 10, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitMesh.userData.levelId = lv.id;
    group.add(hitMesh);
    pickableMeshes.push(hitMesh);

    // Volumetric glow halo
    let moonGlow = null;
    if (glowOpacity > 0) {
      moonGlow = createGlowSprite(glowColor, glowScale, glowOpacity);
      group.add(moonGlow);
    }

    // Current-level pulsing beacon ring
    let beaconRing = null;
    let beaconRingOuter = null;
    if (isCurrent) {
      beaconRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.74, 0.032, 8, 36),
        new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.9 })
      );
      beaconRing.rotation.x = Math.PI / 2;
      group.add(beaconRing);

      beaconRingOuter = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.02, 6, 36),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5 })
      );
      beaconRingOuter.rotation.x = Math.PI / 2;
      group.add(beaconRingOuter);
    }

    // Subtle tiny orbiting ring on mastered 3-star moons
    if (isMastered && !isCurrent) {
      const crownRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.68, 0.026, 6, 32),
        new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.72 })
      );
      crownRing.rotation.x = Math.PI / 2.4;
      group.add(crownRing);
    }

    // 3 floating miniature Star Satellites matching earned stars (1..3)
    const starSatellites = [];
    for (let s = 0; s < Math.min(stars, 3); s += 1) {
      const sat = new THREE.Mesh(starGeoSat, starMatGold);
      group.add(sat);
      starSatellites.push({
        mesh: sat,
        phase: (s / Math.max(stars, 1)) * Math.PI * 2
      });
    }

    const initX = Math.cos(slot.angle) * slot.radius;
    const initZ = Math.sin(slot.angle) * slot.radius;
    group.position.set(initX, slot.y, initZ);
    scene.add(group);

    moonNodes.push({
      id: lv.id,
      level: lv,
      unlocked: unlocked,
      stars: stars,
      isCurrent: isCurrent,
      isMastered: isMastered,
      group: group,
      moonMesh: moonMesh,
      moonGlow: moonGlow,
      beaconRing: beaconRing,
      beaconRingOuter: beaconRingOuter,
      starSatellites: starSatellites,
      radius: slot.radius,
      angle: slot.angle,
      baseY: slot.y,
      speed: slot.speed,
      bobPhase: idx * 0.9
    });

    // Projected floating HTML pill badge
    if (overlayEl) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('data-map3d-badge', String(lv.id));
      btn.className = 'pointer-events-auto absolute -translate-x-1/2 -translate-y-full inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[10px] font-bold border transition whitespace-nowrap shadow-lg backdrop-blur-md';
      btn.style.touchAction = 'manipulation';

      let badgeContent = '<span>M' + lv.id + '</span>';
      if (!unlocked) {
        badgeContent += '<span class="opacity-70" aria-hidden="true">&#128274;</span>';
      } else if (stars > 0) {
        let starStr = '';
        for (let k = 0; k < stars; k += 1) {
          starStr += '&#9733;';
        }
        badgeContent += '<span style="color:#FDE047;letter-spacing:-1px;">' + starStr + '</span>';
      } else if (isCurrent) {
        badgeContent += '<span style="color:#38BDF8;">&#9679;</span>';
      }
      btn.innerHTML = badgeContent;

      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        focusLevel(lv.id);
        onSelectLevel(lv.id);
      });

      overlayEl.appendChild(btn);
      labelButtons.set(lv.id, btn);
    }
  });

  // Initial focus halo placement
  const initialFocus = moonNodes.find(function (n) { return n.id === focusedLevelId; }) || moonNodes[0];
  if (initialFocus) {
    focusedLevelId = initialFocus.id;
    focusHalo.position.copy(initialFocus.group.position);
  }

  function focusLevel(levelId) {
    const id = Number(levelId);
    const exists = moonNodes.find(function (n) { return n.id === id; });
    if (!exists) return;
    if (focusedLevelId !== id) {
      focusedLevelId = id;
      onFocusChange(id);
    }
  }

  // ── Tap Raycasting (distinguish tap < 10px drag from orbit drag) ───────
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  let downX = 0;
  let downY = 0;

  function onPointerDown(e) {
    downX = e.clientX;
    downY = e.clientY;
  }

  function onPointerUp(e) {
    const dx = e.clientX - downX;
    const dy = e.clientY - downY;
    if (dx * dx + dy * dy >= 100) return; // dragged >= 10px to orbit

    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(pickableMeshes, false);
    if (hits.length > 0 && hits[0].object && hits[0].object.userData.levelId) {
      const hitId = Number(hits[0].object.userData.levelId);
      focusLevel(hitId);
      onSelectLevel(hitId);
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);

  // ── Animation Loop ─────────────────────────────────────────────────────
  const projVec = new THREE.Vector3();
  const targetHaloPos = new THREE.Vector3();
  const rocketTargetPos = new THREE.Vector3();
  const reduced = isMotionReduced();

  lab.startLoop(function (dt, elapsed) {
    if (disposed) return;

    const w = canvas.clientWidth || 360;
    const h = canvas.clientHeight || 420;

    // Central hero planet slow majestic spin & ring breath
    if (!reduced) {
      heroPlanet.rotation.y += dt * 0.14;
      ringPivot.rotation.z += dt * 0.035;
      const glowPulse = 1 + Math.sin(elapsed * 1.6) * 0.035;
      heroGlow.scale.set(8.2 * glowPulse, 8.2 * glowPulse, 1);
      starPoints.rotation.y += dt * 0.008;
    }

    let focusedNode = null;
    let currentNode = null;

    for (let i = 0; i < moonNodes.length; i += 1) {
      const node = moonNodes[i];

      if (autoOrbit && !reduced) {
        node.angle += dt * node.speed;
      }
      const bob = reduced ? 0 : Math.sin(elapsed * 1.4 + node.bobPhase) * 0.12;
      const x = Math.cos(node.angle) * node.radius;
      const z = Math.sin(node.angle) * node.radius;
      const y = node.baseY + bob;

      node.group.position.set(x, y, z);
      if (!reduced) {
        node.moonMesh.rotation.y += dt * (node.unlocked ? 0.45 : 0.15);
      }

      const isFocused = node.id === focusedLevelId;
      if (isFocused) focusedNode = node;
      if (node.isCurrent) currentNode = node;

      // Subtle scale highlight for focused moon
      const desiredScale = isFocused ? 1.18 : 1.0;
      const curScale = node.group.scale.x;
      const nextScale = curScale + (desiredScale - curScale) * Math.min(1, dt * 10);
      node.group.scale.set(nextScale, nextScale, nextScale);

      // Current-level pulsing beacon rings
      if (node.beaconRing && node.beaconRingOuter && !reduced) {
        const b1 = 1 + Math.sin(elapsed * 3.1) * 0.09;
        const b2 = 1 + Math.sin(elapsed * 2.2 + 1.2) * 0.14;
        node.beaconRing.scale.set(b1, b1, b1);
        node.beaconRingOuter.scale.set(b2, b2, b2);
        node.beaconRingOuter.material.opacity = 0.25 + (Math.sin(elapsed * 2.2 + 1.2) * 0.5 + 0.5) * 0.35;
      }

      // Orbiting 3D star satellites on completed moons
      for (let s = 0; s < node.starSatellites.length; s += 1) {
        const satObj = node.starSatellites[s];
        const satAngle = satObj.phase + elapsed * 1.85;
        const satDist = node.isCurrent ? 0.84 : 0.72;
        satObj.mesh.position.set(
          Math.cos(satAngle) * satDist,
          0.32 + Math.sin(satAngle * 2) * 0.09,
          Math.sin(satAngle) * satDist
        );
        satObj.mesh.rotation.y = elapsed * 2.4 + s;
        satObj.mesh.rotation.x = elapsed * 1.5;
      }

      // Project floating HTML badge
      const btn = labelButtons.get(node.id);
      if (btn) {
        projVec.set(x, y + (node.isCurrent ? 0.92 : 0.74), z).project(camera);
        if (projVec.z < 1 && projVec.z > -1) {
          const sx = (projVec.x * 0.5 + 0.5) * w;
          const sy = (-projVec.y * 0.5 + 0.5) * h;
          const clampX = Math.max(30, Math.min(w - 30, sx));
          const clampY = Math.max(146, Math.min(h - 152, sy));
          btn.style.left = clampX + 'px';
          btn.style.top = clampY + 'px';
          btn.style.display = 'inline-flex';
          btn.style.opacity = isFocused ? '1' : (node.unlocked ? '0.92' : '0.68');
          btn.style.zIndex = isFocused ? '30' : (node.isCurrent ? '25' : '15');

          if (isFocused) {
            btn.style.backgroundColor = 'rgba(14, 165, 233, 0.9)';
            btn.style.borderColor = '#BAE6FD';
            btn.style.color = '#FFFFFF';
          } else if (node.isCurrent) {
            btn.style.backgroundColor = 'rgba(11, 16, 32, 0.9)';
            btn.style.borderColor = '#38BDF8';
            btn.style.color = '#E0F2FE';
          } else if (node.isMastered) {
            btn.style.backgroundColor = 'rgba(11, 16, 32, 0.86)';
            btn.style.borderColor = '#FBBF24';
            btn.style.color = '#FEF3C7';
          } else if (node.stars > 0) {
            btn.style.backgroundColor = 'rgba(11, 16, 32, 0.84)';
            btn.style.borderColor = '#34D399';
            btn.style.color = '#D1FAE5';
          } else if (node.unlocked) {
            btn.style.backgroundColor = 'rgba(11, 16, 32, 0.82)';
            btn.style.borderColor = 'rgba(167, 139, 250, 0.7)';
            btn.style.color = '#F1F5F9';
          } else {
            btn.style.backgroundColor = 'rgba(15, 23, 42, 0.72)';
            btn.style.borderColor = 'rgba(100, 116, 139, 0.45)';
            btn.style.color = '#94A3B8';
          }
        } else {
          btn.style.display = 'none';
        }
      }
    }

    // Smooth focus halo tracking
    if (focusedNode) {
      targetHaloPos.copy(focusedNode.group.position);
      focusHalo.position.lerp(targetHaloPos, Math.min(1, dt * 10));
      focusHalo.visible = true;
      const fp = 1.06 + (reduced ? 0 : Math.sin(elapsed * 4.2) * 0.08);
      focusHalo.scale.set(fp, fp, fp);
      focusHalo.rotation.z = elapsed * 0.8;
    } else {
      focusHalo.visible = false;
    }

    // Animated Explorer Rocket hovering & gently banking beside current level
    const anchorNode = currentNode || focusedNode || moonNodes[0];
    if (anchorNode) {
      const hoverAngle = elapsed * 1.1;
      rocketTargetPos.set(
        anchorNode.group.position.x + Math.cos(hoverAngle) * 0.88,
        anchorNode.group.position.y + 0.56 + Math.sin(elapsed * 2.6) * 0.14,
        anchorNode.group.position.z + Math.sin(hoverAngle) * 0.88
      );
      rocket.position.lerp(rocketTargetPos, Math.min(1, dt * 4.5));
      rocket.rotation.z = Math.sin(elapsed * 2.0) * 0.22 - 0.18;
      rocket.rotation.y = -hoverAngle + Math.PI * 0.5;
      rocket.rotation.x = 0.28 + Math.cos(elapsed * 1.6) * 0.1;

      const flameOuter = rocket.userData.flameOuter;
      const flameCore = rocket.userData.flameCore;
      if (flameOuter && flameCore && !reduced) {
        const flicker = 0.88 + Math.sin(elapsed * 28) * 0.16 + Math.cos(elapsed * 19) * 0.1;
        flameOuter.scale.set(0.56, 0.72 * flicker, 1);
        flameCore.scale.set(0.36, 0.44 * flicker, 1);
      }
      rocket.visible = true;
    } else {
      rocket.visible = false;
    }
  });

  return {
    focusLevel: focusLevel,
    resetCamera: function () {
      if (orbit && typeof orbit.reset === 'function') {
        orbit.reset();
      }
    },
    setAutoOrbit: function (enabled) {
      autoOrbit = Boolean(enabled);
    },
    dispose: function () {
      disposed = true;
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      if (overlayEl) {
        overlayEl.innerHTML = '';
      }
      labelButtons.clear();
      for (let i = 0; i < createdTextures.length; i += 1) {
        try {
          const tex = createdTextures[i];
          if (tex && typeof tex.dispose === 'function' && !(tex.userData && tex.userData.sharedCache)) {
            tex.dispose();
          }
        } catch (_) {}
      }
      try {
        orbit.dispose();
      } catch (_) {}
      try {
        lab.dispose();
      } catch (_) {}
    }
  };
}
