import * as THREE from 'three';
import { createLabContext } from '../engine/renderer3d.js';
import { MODULE_CATALOG, UNCHARTED_SYSTEMS } from '../modules/registry.js';
import { state, globalTotalStars } from '../engine/state.js';
import { SFX } from '../engine/sfx.js';
import { refreshIcons } from './icons.js';

const TITLE_REVEAL_SEC = 1.2;
const CTA_REVEAL_SEC = 3.6;
const CTA_FAILSAFE_MS = 4200;
const REDUCED_MOTION_CTA_SEC = 0.3;
const FADE_OUT_MS = 260;

let splashActive = false;
let splashLabCtx = null;
let dismissing = false;
let dismissTimer = null;
let failsafeTimer = null;
let activeCleanup = null;

function clamp01(v) {
  if (v <= 0) return 0;
  if (v >= 1) return 1;
  return v;
}

function easeOutExpo(u) {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  return 1 - Math.pow(2, -9 * u);
}

function easeOutCubic(u) {
  const c = 1 - clamp01(u);
  return 1 - c * c * c;
}

function createSeededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (_) {
    return false;
  }
}

function createRocketGroup() {
  const group = new THREE.Group();

  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(0.13, 0.32, 10),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.36,
      roughness: 0.25,
      metalness: 0.2
    })
  );
  nose.position.y = 0.36;
  group.add(nose);

  const fuselage = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.145, 0.44, 10),
    new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0x475569,
      emissiveIntensity: 0.14,
      roughness: 0.28,
      metalness: 0.32
    })
  );
  group.add(fuselage);

  const porthole = new THREE.Mesh(
    new THREE.SphereGeometry(0.052, 10, 10),
    new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.72,
      roughness: 0.15,
      metalness: 0.1
    })
  );
  porthole.position.set(0, 0.07, 0.115);
  group.add(porthole);

  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.105, 0.085, 0.08, 8),
    new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.45,
      metalness: 0.45
    })
  );
  collar.position.y = -0.25;
  group.add(collar);

  const finMat = new THREE.MeshStandardMaterial({
    color: 0xfb7185,
    emissive: 0xe11d48,
    emissiveIntensity: 0.32,
    roughness: 0.32,
    metalness: 0.15
  });
  const finGeo = new THREE.BoxGeometry(0.028, 0.21, 0.17);
  for (let i = 0; i < 3; i += 1) {
    const finPivot = new THREE.Group();
    finPivot.rotation.y = (i * Math.PI * 2) / 3;
    const fin = new THREE.Mesh(finGeo, finMat);
    fin.position.set(0, -0.15, 0.155);
    fin.rotation.x = 0.18;
    finPivot.add(fin);
    group.add(finPivot);
  }

  const flameGroup = new THREE.Group();
  flameGroup.position.y = -0.29;

  const outerFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.095, 0.34, 8),
    new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.88,
      roughness: 0.2,
      transparent: true,
      opacity: 0.88
    })
  );
  outerFlame.rotation.x = Math.PI;
  outerFlame.position.y = -0.17;
  flameGroup.add(outerFlame);

  const innerFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.052, 0.22, 8),
    new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.96,
      roughness: 0.15,
      transparent: true,
      opacity: 0.94
    })
  );
  innerFlame.rotation.x = Math.PI;
  innerFlame.position.y = -0.11;
  flameGroup.add(innerFlame);

  group.add(flameGroup);
  group.scale.setScalar(0.86);

  return { group, flameGroup };
}

function evaluateRocketPosition(t, centerY, outVec) {
  const s = Math.max(0, t - 0.8);
  const u = clamp01(s / 2.4);
  const decay = Math.pow(1 - u, 3);
  const angle = -2.15 + s * 1.08;

  const patrolX = Math.cos(angle) * 2.5;
  const patrolY = centerY + Math.sin(angle) * 0.82;
  const patrolZ = Math.sin(angle + 0.88) * 1.95;

  // Smooth C1 swoop from lower-left foreground around the Nova Star System into outer patrol
  const x = patrolX + decay * -2.95;
  const y = patrolY + decay * -2.35;
  const z = patrolZ + decay * 5.25;

  return outVec.set(x, y, z);
}

function disposeSplash3D() {
  if (splashLabCtx) {
    try {
      splashLabCtx.dispose();
    } catch (_) {}
    splashLabCtx = null;
  }
}

function cleanupSplashListeners() {
  if (dismissTimer) {
    clearTimeout(dismissTimer);
    dismissTimer = null;
  }
  if (failsafeTimer) {
    clearTimeout(failsafeTimer);
    failsafeTimer = null;
  }
  if (typeof activeCleanup === 'function') {
    try {
      activeCleanup();
    } catch (_) {}
    activeCleanup = null;
  }
}

export function isSplashActive() {
  return splashActive;
}

export function dismissSplash() {
  cleanupSplashListeners();
  disposeSplash3D();
  splashActive = false;
  dismissing = false;

  const screen = document.getElementById('splashScreen');
  if (screen) {
    screen.classList.remove('splash-fade-out');
    screen.classList.add('hidden');
    screen.classList.remove('flex');
  }
}

export function startSplash(onGetStarted, onBeforeFade) {
  cleanupSplashListeners();
  disposeSplash3D();

  const screen = document.getElementById('splashScreen');
  const canvas = document.getElementById('splashCanvas');
  const overlay = document.getElementById('splashOverlay');

  if (!screen || !canvas || !overlay) {
    splashActive = false;
    if (typeof onGetStarted === 'function') onGetStarted();
    return;
  }

  splashActive = true;
  dismissing = false;

  screen.classList.remove('hidden', 'splash-fade-out');
  screen.classList.add('flex', 'splash-backdrop');

  const reduced = prefersReducedMotion();
  const isReturning = Boolean(state.onboarded || globalTotalStars() > 0);
  const ctaCaption = isReturning
    ? 'Welcome back — tap to resume your voyage'
    : `${MODULE_CATALOG.length} Charted Star Systems · ${UNCHARTED_SYSTEMS.length} Uncharted Frontiers`;

  overlay.innerHTML = `
    <div id="splashTitleBlock" class="pt-3 sm:pt-5 max-w-sm mx-auto space-y-2.5 pointer-events-none ${reduced ? 'splash-title-visible' : 'splash-title-hidden'}">
      <div class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface/85 border border-skyPop/30 text-skyPop text-[11px] font-mono font-bold tracking-wider uppercase shadow-lg">
        <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
        <span>NOVA QUEST GALAXY</span>
      </div>
      <h1 class="font-display text-5xl font-bold text-white tracking-tight leading-none drop-shadow-md">Nova Quest</h1>
      <p class="text-sm sm:text-base text-slate-200 font-medium leading-snug">
        Your Out-of-this-World Learning Tutor
      </p>
    </div>

    <div class="flex-1 pointer-events-none" aria-hidden="true"></div>

    <div class="w-full max-w-xs mx-auto pb-6 sm:pb-10 flex flex-col items-center justify-end min-h-[108px]">
      <div id="splashProgressWrap" class="w-full max-w-[220px] space-y-2 transition-opacity duration-200 pointer-events-none">
        <p class="text-xs text-slate-300 font-medium tracking-wide">Charting star systems...</p>
        <div class="h-1.5 w-full rounded-full bg-surface/90 border border-white/10 overflow-hidden">
          <div id="splashProgressFill" class="h-full rounded-full bg-gradient-to-r from-skyPop via-goldStar to-violetPop" style="width: 0%;"></div>
        </div>
        <p class="text-[10px] font-mono text-slate-400">Tap anywhere to skip intro</p>
      </div>

      <div id="splashCtaWrap" class="hidden flex-col items-center gap-3 w-full pointer-events-auto">
        <button
          id="splashGetStartedBtn"
          type="button"
          class="btn-game btn-cyan px-8 py-4 rounded-full font-display font-bold text-base inline-flex items-center justify-center gap-2.5 shadow-xl splash-cta-reveal splash-cta-pulse"
        >
          <i data-lucide="play" class="w-5 h-5 fill-current"></i>
          <span>Get Started</span>
        </button>
        <p class="text-[11px] text-slate-300 font-medium leading-snug">${ctaCaption}</p>
      </div>
    </div>
  `;

  refreshIcons(overlay);

  const titleBlock = overlay.querySelector('#splashTitleBlock');
  const progressWrap = overlay.querySelector('#splashProgressWrap');
  const progressFill = overlay.querySelector('#splashProgressFill');
  const ctaWrap = overlay.querySelector('#splashCtaWrap');
  const getStartedBtn = overlay.querySelector('#splashGetStartedBtn');

  let titleRevealed = reduced;
  let ctaRevealed = false;
  let elapsed = reduced ? CTA_REVEAL_SEC - REDUCED_MOTION_CTA_SEC : 0;
  const startWallMs = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
  let trailNeedsReset = true;

  function revealTitle() {
    if (titleRevealed) return;
    titleRevealed = true;
    if (titleBlock) {
      titleBlock.classList.remove('splash-title-hidden');
      titleBlock.classList.add('splash-title-visible');
    }
  }

  function revealCta() {
    if (ctaRevealed) return;
    ctaRevealed = true;
    if (failsafeTimer) {
      clearTimeout(failsafeTimer);
      failsafeTimer = null;
    }
    revealTitle();
    if (progressFill) progressFill.style.width = '100%';
    if (progressWrap) progressWrap.classList.add('hidden');
    if (ctaWrap) {
      ctaWrap.classList.remove('hidden');
      ctaWrap.classList.add('flex');
    }
  }

  // Wall-clock failsafe guarantees Get Started ALWAYS appears strictly under 5 seconds even on low-FPS Safe 3D
  failsafeTimer = setTimeout(revealCta, reduced ? 400 : CTA_FAILSAFE_MS);

  function triggerGetStarted() {
    if (dismissing || !splashActive) return;
    dismissing = true;
    SFX.launch();
    if (typeof onBeforeFade === 'function') {
      try {
        onBeforeFade();
      } catch (_) {}
    }
    screen.classList.add('splash-fade-out');

    dismissTimer = setTimeout(() => {
      dismissSplash();
      if (typeof onGetStarted === 'function') {
        onGetStarted();
      }
    }, FADE_OUT_MS);
  }

  function onGetStartedClick(e) {
    if (e) e.stopPropagation();
    triggerGetStarted();
  }

  function onScreenFastForward(e) {
    if (dismissing || ctaRevealed) return;
    if (e && e.target && getStartedBtn && getStartedBtn.contains(e.target)) return;
    SFX.tick();
    elapsed = CTA_REVEAL_SEC + 0.1;
    trailNeedsReset = true;
    revealCta();
  }

  if (getStartedBtn) {
    getStartedBtn.addEventListener('click', onGetStartedClick);
  }
  screen.addEventListener('click', onScreenFastForward);

  activeCleanup = () => {
    if (getStartedBtn) {
      getStartedBtn.removeEventListener('click', onGetStartedClick);
    }
    screen.removeEventListener('click', onScreenFastForward);
  };

  // Mount 3D Cosmic Diorama via createLabContext (auto WebGL + Canvas2D Safe 3D + Eco 30fps)
  const ctx = createLabContext(canvas, { fov: 48, withGrid: false, grid: false, withLights: true });
  if (!ctx || !ctx.scene || !ctx.camera) {
    revealCta();
    return;
  }

  // Defensively remove any GridHelper if present
  const gridHelpers = [];
  ctx.scene.children.forEach((child) => {
    if (child && child.type === 'GridHelper') gridHelpers.push(child);
  });
  gridHelpers.forEach((child) => ctx.scene.remove(child));

  const CENTER_Y = 0.35;

  function updateCameraFraming() {
    const aspect = ctx.camera.aspect || 0.6;
    const halfFovTan = Math.tan(((ctx.camera.fov || 48) * Math.PI) / 360);
    const neededZ = 3.05 / (Math.max(aspect, 0.36) * halfFovTan);
    const targetZ = aspect < 0.78 ? Math.min(13.8, Math.max(9.4, neededZ)) : 9.2;
    ctx.camera.position.set(0, 0.55, targetZ);
    ctx.camera.lookAt(0, 0.18, 0);
  }
  updateCameraFraming();

  // Warm central starlight for WebGL shading
  const sunLight = new THREE.PointLight(0xfcd34d, 1.5, 16);
  sunLight.position.set(0, CENTER_Y, 0);
  ctx.scene.add(sunLight);

  // 1. Starfield (~120 stars) with warp arrival deceleration
  const STAR_COUNT = 120;
  const starPositions = new Float32Array(STAR_COUNT * 3);
  const starColors = new Float32Array(STAR_COUNT * 3);
  const rand = createSeededRandom(202607);
  const palette = [
    new THREE.Color(0xf8fafc),
    new THREE.Color(0x7dd3fc),
    new THREE.Color(0xfde68a),
    new THREE.Color(0xddd6fe)
  ];

  for (let i = 0; i < STAR_COUNT; i += 1) {
    const ang = rand() * Math.PI * 2;
    const rad = 1.65 + rand() * 8.2;
    starPositions[i * 3] = Math.cos(ang) * rad;
    starPositions[i * 3 + 1] = CENTER_Y + Math.sin(ang) * rad * 0.9;
    starPositions[i * 3 + 2] = -16 + rand() * 25;

    const c = palette[Math.floor(rand() * palette.length)];
    const bright = 0.72 + rand() * 0.28;
    starColors[i * 3] = c.r * bright;
    starColors[i * 3 + 1] = c.g * bright;
    starColors[i * 3 + 2] = c.b * bright;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const starMat = new THREE.PointsMaterial({
    size: 0.14,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true
  });
  const starField = new THREE.Points(starGeo, starMat);
  starField.frustumCulled = false;
  ctx.scene.add(starField);

  // 2. Central Nova Sun Core + pulsing amber corona + 4-point crystalline spark
  const sunGroup = new THREE.Group();
  sunGroup.position.set(0, CENTER_Y, 0);
  ctx.scene.add(sunGroup);

  const sunCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.46, 22, 22),
    new THREE.MeshStandardMaterial({
      color: 0xfcd34d,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.78,
      roughness: 0.2,
      metalness: 0.05
    })
  );
  sunGroup.add(sunCore);

  const sunCorona = new THREE.Mesh(
    new THREE.SphereGeometry(0.72, 20, 20),
    new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.24,
      depthWrite: false
    })
  );
  sunGroup.add(sunCorona);

  const sunHalo = new THREE.Mesh(
    new THREE.SphereGeometry(1.02, 18, 18),
    new THREE.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.09,
      depthWrite: false
    })
  );
  sunGroup.add(sunHalo);

  const sparkGroup = new THREE.Group();
  const sparkMat = new THREE.MeshStandardMaterial({
    color: 0xfffbeb,
    emissive: 0xfde68a,
    emissiveIntensity: 0.85,
    roughness: 0.12,
    metalness: 0.2,
    transparent: true,
    opacity: 0.88
  });
  const sparkVert = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), sparkMat);
  sparkVert.scale.set(0.45, 2.55, 0.45);
  sparkGroup.add(sparkVert);

  const sparkHoriz = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), sparkMat);
  sparkHoriz.scale.set(2.55, 0.45, 0.45);
  sparkGroup.add(sparkHoriz);

  sunGroup.add(sparkGroup);

  // 3. Three Tilted Orbital Tracks & Miniature 3D Worlds
  const tracks = [];

  // Track 1: Cyan — Physics (KINETIC) with ringed planet
  const kineticTrackGroup = new THREE.Group();
  kineticTrackGroup.position.set(0, CENTER_Y, 0);
  kineticTrackGroup.rotation.set(1.18, 0.26, -0.14);
  ctx.scene.add(kineticTrackGroup);

  const kineticRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.022, 10, 56),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.48,
      roughness: 0.25,
      transparent: true,
      opacity: 0.78
    })
  );
  kineticTrackGroup.add(kineticRing);

  const kineticWorld = new THREE.Group();
  const kineticPlanet = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 20, 20),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.36,
      roughness: 0.3,
      metalness: 0.18
    })
  );
  kineticWorld.add(kineticPlanet);

  const kineticMiniRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.36, 0.026, 8, 32),
    new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.44,
      roughness: 0.25,
      transparent: true,
      opacity: 0.88
    })
  );
  kineticMiniRing.rotation.set(1.22, 0.32, 0);
  kineticWorld.add(kineticMiniRing);
  kineticTrackGroup.add(kineticWorld);

  tracks.push({
    ring: kineticRing,
    world: kineticWorld,
    radius: 1.42,
    startSec: 0.5,
    endSec: 1.65,
    speed: 0.85,
    phase: 0.55
  });

  // Track 2: Amber-Gold — World History (CHRONOS) warm gold & emerald globe
  const chronosTrackGroup = new THREE.Group();
  chronosTrackGroup.position.set(0, CENTER_Y, 0);
  chronosTrackGroup.rotation.set(1.32, -0.34, 0.22);
  ctx.scene.add(chronosTrackGroup);

  const chronosRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.02, 0.022, 10, 64),
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      transparent: true,
      opacity: 0.74
    })
  );
  chronosTrackGroup.add(chronosRing);

  const chronosWorld = new THREE.Group();
  const chronosGlobe = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 20, 20),
    new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x059669,
      emissiveIntensity: 0.32,
      roughness: 0.34,
      metalness: 0.12
    })
  );
  chronosWorld.add(chronosGlobe);

  const chronosBandA = new THREE.Mesh(
    new THREE.TorusGeometry(0.31, 0.024, 8, 28),
    new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.5,
      roughness: 0.25,
      transparent: true,
      opacity: 0.9
    })
  );
  chronosBandA.rotation.set(0.45, 0.2, 0);
  chronosWorld.add(chronosBandA);

  const chronosBandB = new THREE.Mesh(
    new THREE.TorusGeometry(0.33, 0.016, 8, 28),
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.42,
      roughness: 0.28,
      transparent: true,
      opacity: 0.82
    })
  );
  chronosBandB.rotation.set(Math.PI / 2 + 0.3, 0.6, 0);
  chronosWorld.add(chronosBandB);
  chronosTrackGroup.add(chronosWorld);

  tracks.push({
    ring: chronosRing,
    world: chronosWorld,
    radius: 2.02,
    startSec: 0.78,
    endSec: 1.92,
    speed: -0.62,
    phase: 2.65
  });

  // Track 3: Violet — 10 Uncharted Star Systems frontier planet + tiny silver moon
  const frontierTrackGroup = new THREE.Group();
  frontierTrackGroup.position.set(0, CENTER_Y, 0);
  frontierTrackGroup.rotation.set(1.06, 0.42, 0.28);
  ctx.scene.add(frontierTrackGroup);

  const frontierRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.62, 0.02, 10, 68),
    new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0xa78bfa,
      emissiveIntensity: 0.44,
      roughness: 0.28,
      transparent: true,
      opacity: 0.68
    })
  );
  frontierTrackGroup.add(frontierRing);

  const frontierWorld = new THREE.Group();
  const frontierPlanet = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 18, 18),
    new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.36,
      roughness: 0.32,
      metalness: 0.16
    })
  );
  frontierWorld.add(frontierPlanet);

  const silverMoonPivot = new THREE.Group();
  const silverMoon = new THREE.Mesh(
    new THREE.SphereGeometry(0.072, 12, 12),
    new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: 0x94a3b8,
      emissiveIntensity: 0.35,
      roughness: 0.35,
      metalness: 0.25
    })
  );
  silverMoon.position.set(0.38, 0.06, 0);
  silverMoonPivot.add(silverMoon);
  frontierWorld.add(silverMoonPivot);
  frontierTrackGroup.add(frontierWorld);

  tracks.push({
    ring: frontierRing,
    world: frontierWorld,
    radius: 2.62,
    startSec: 1.05,
    endSec: 2.2,
    speed: 0.46,
    phase: 4.55
  });

  // 4. 3D Nova Explorer Rocket + glowing exhaust trail ribbon
  const rocketRig = createRocketGroup();
  rocketRig.group.visible = false;
  ctx.scene.add(rocketRig.group);

  const TRAIL_LEN = 18;
  const trailPositions = new Float32Array(TRAIL_LEN * 3);
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
  const trailLine = new THREE.Line(
    trailGeo,
    new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.46
    })
  );
  trailLine.frustumCulled = false;
  trailLine.visible = false;
  ctx.scene.add(trailLine);

  // Scratch vectors (zero per-frame allocations)
  const posNow = new THREE.Vector3();
  const posNext = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const upAxis = new THREE.Vector3(0, 1, 0);
  const bankQuat = new THREE.Quaternion();
  const orientQuat = new THREE.Quaternion();

  let lastAspect = ctx.camera.aspect;

  ctx.startLoop((dt) => {
    const step = typeof dt === 'number' && dt > 0 && dt < 0.12 ? dt : 0.016;
    const wallSec =
      ((typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now()) - startWallMs) / 1000;
    elapsed = Math.max(elapsed + step, reduced ? CTA_REVEAL_SEC - REDUCED_MOTION_CTA_SEC + wallSec : wallSec);

    if (Math.abs((ctx.camera.aspect || 0.6) - lastAspect) > 0.01) {
      lastAspect = ctx.camera.aspect || 0.6;
      updateCameraFraming();
    }

    // UI choreography milestones
    if (!titleRevealed && elapsed >= TITLE_REVEAL_SEC) {
      revealTitle();
    }
    if (!ctaRevealed) {
      const pct = Math.min(100, Math.round((elapsed / CTA_REVEAL_SEC) * 100));
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (elapsed >= CTA_REVEAL_SEC) {
        revealCta();
      }
    }

    // 1. Starfield warp deceleration (0.0s -> 1.4s) then slow parallax drift
    const warpFactor = Math.pow(1 - clamp01(elapsed / 1.4), 2.3);
    const starSpeed = reduced ? 0.18 : 11.2 * warpFactor + 0.36;
    const posAttr = starGeo.attributes.position;
    for (let i = 0; i < STAR_COUNT; i += 1) {
      let z = posAttr.getZ(i) + starSpeed * step;
      if (z > 9.5) z -= 25.5;
      posAttr.setZ(i, z);
    }
    posAttr.needsUpdate = true;
    starField.rotation.z += step * (reduced ? 0.005 : 0.02);

    // 2. Central Nova Sun Core ignition & pulse
    const sunIntro = easeOutCubic(elapsed / 0.85);
    const sunPulse = 1 + Math.sin(elapsed * 2.6) * 0.045;
    sunGroup.scale.setScalar((0.12 + 0.88 * sunIntro) * sunPulse);

    const coronaScale = 1 + Math.sin(elapsed * 3.4) * 0.085;
    sunCorona.scale.setScalar(coronaScale);
    sunHalo.scale.setScalar(1 + Math.cos(elapsed * 2.1) * 0.07);

    sparkGroup.rotation.z = elapsed * (reduced ? 0.18 : 0.68);
    sparkGroup.rotation.y = elapsed * (reduced ? 0.12 : 0.44);

    // 3. Unfurling orbital tracks (0.5s -> 2.2s) & orbiting miniature worlds
    for (let i = 0; i < tracks.length; i += 1) {
      const tr = tracks[i];
      const u = clamp01((elapsed - tr.startSec) / (tr.endSec - tr.startSec));
      const isVisible = u > 0;
      tr.ring.visible = isVisible;
      tr.world.visible = isVisible;
      if (!isVisible) continue;
      const unfurl = 0.05 + 0.95 * easeOutExpo(u);
      tr.ring.scale.setScalar(unfurl);

      const angle = elapsed * tr.speed + tr.phase;
      const orbitR = tr.radius * unfurl;
      tr.world.position.set(Math.cos(angle) * orbitR, Math.sin(angle) * orbitR, 0);
      tr.world.scale.setScalar(Math.max(0.01, easeOutCubic(u)));
      tr.world.rotation.y += step * 0.7;
    }
    silverMoonPivot.rotation.z = elapsed * 2.1;
    silverMoonPivot.rotation.x = 0.55;

    // 4. 3D Nova Explorer Rocket swooping trajectory (0.8s -> 3.2s) -> continuous patrol
    if (elapsed >= 0.8) {
      rocketRig.group.visible = true;
      evaluateRocketPosition(elapsed, CENTER_Y, posNow);
      evaluateRocketPosition(elapsed + 0.04, CENTER_Y, posNext);
      tangent.subVectors(posNext, posNow);
      if (tangent.lengthSq() > 1e-6) {
        tangent.normalize();
        orientQuat.setFromUnitVectors(upAxis, tangent);
        const bankAngle = Math.sin(elapsed * 1.45) * 0.42;
        bankQuat.setFromAxisAngle(upAxis, bankAngle);
        rocketRig.group.quaternion.copy(orientQuat).multiply(bankQuat);
      }
      rocketRig.group.position.copy(posNow);

      const flicker = reduced ? 1 : 0.86 + Math.sin(elapsed * 28) * 0.22;
      rocketRig.flameGroup.scale.set(1, flicker, 1);

      // Update exhaust trail ribbon cleanly
      const tAttr = trailGeo.attributes.position;
      if (trailNeedsReset) {
        trailNeedsReset = false;
        for (let k = 0; k < TRAIL_LEN; k += 1) {
          tAttr.setXYZ(k, posNow.x, posNow.y, posNow.z);
        }
      } else {
        for (let k = TRAIL_LEN - 1; k > 0; k -= 1) {
          tAttr.setXYZ(k, tAttr.getX(k - 1), tAttr.getY(k - 1), tAttr.getZ(k - 1));
        }
        tAttr.setXYZ(0, posNow.x, posNow.y, posNow.z);
      }
      tAttr.needsUpdate = true;
      trailLine.visible = true;
    }
  });

  splashLabCtx = ctx;
}
