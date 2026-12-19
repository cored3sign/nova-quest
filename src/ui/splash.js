import * as THREE from 'three';
import { createLabContext } from '../engine/renderer3d.js';
import { createProceduralTexture, createGlowSprite } from '../engine/pbrEngine.js';
import { MODULE_CATALOG, UNCHARTED_SYSTEMS } from '../modules/registry.js';
import { state, globalTotalStars } from '../engine/state.js';
import { SFX } from '../engine/sfx.js';
import { refreshIcons } from './icons.js';

const WARP_END_SEC = 1.75;
const WARP_FLASH_PEAK_SEC = 1.65;
const HERO_ARRIVE_SEC = 3.35;
const TITLE_REVEAL_SEC = 2.85;
const CTA_REVEAL_SEC = 3.7;
const CTA_FAILSAFE_MS = 4400;
const REDUCED_MOTION_CTA_MS = 350;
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

function lerp(a, b, t) {
  return a + (b - a) * t;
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

function easeInOutCubic(u) {
  const t = clamp01(u);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function createSeededRandom(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function isReducedMotion() {
  if (
    typeof document !== 'undefined' &&
    document.documentElement &&
    document.documentElement.classList &&
    document.documentElement.classList.contains('reduce-motion')
  ) {
    return true;
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) {
      return false;
    }
  }
  return false;
}

function playWarpDropSafe() {
  try {
    if (SFX && typeof SFX.warpDrop === 'function') {
      SFX.warpDrop();
    }
  } catch (_) {}
}

function createStarshipRig(metalTex) {
  const group = new THREE.Group();

  const hullMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    map: metalTex || null,
    emissive: 0x1e293b,
    emissiveIntensity: 0.16,
    roughness: 0.28,
    metalness: 0.68
  });

  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.52,
    roughness: 0.24,
    metalness: 0.45
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0x6d28d9,
    emissiveIntensity: 0.38,
    roughness: 0.32,
    metalness: 0.35
  });

  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.42,
    metalness: 0.72
  });

  const canopyMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.78,
    roughness: 0.1,
    metalness: 0.25,
    transparent: true,
    opacity: 0.9
  });

  // Forward axis of the ship is +Z
  // Main sculpted fuselage
  const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.21, 0.88, 12), hullMat);
  fuselage.rotation.x = Math.PI / 2;
  group.add(fuselage);

  // Rear engine collar
  const rearHull = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.17, 0.22, 12), darkMetalMat);
  rearHull.rotation.x = Math.PI / 2;
  rearHull.position.z = -0.5;
  group.add(rearHull);

  // Pointed aerodynamic nose cone
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.48, 12), trimMat);
  nose.rotation.x = Math.PI / 2;
  nose.position.z = 0.68;
  group.add(nose);

  // Nose needle tip
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.16, 8), hullMat);
  tip.rotation.x = Math.PI / 2;
  tip.position.z = 0.98;
  group.add(tip);

  // Dorsal spine ridge
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.78), accentMat);
  spine.position.set(0, 0.16, -0.06);
  group.add(spine);

  // Tinted glowing glass canopy
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.125, 14, 10), canopyMat);
  canopy.scale.set(0.92, 0.68, 2.05);
  canopy.position.set(0, 0.14, 0.22);
  group.add(canopy);

  // Swept delta wings (left & right)
  const wingGeo = new THREE.BoxGeometry(0.58, 0.038, 0.42);
  const leftWing = new THREE.Mesh(wingGeo, hullMat);
  leftWing.position.set(-0.4, -0.02, -0.18);
  leftWing.rotation.y = 0.44;
  leftWing.rotation.z = -0.12;
  group.add(leftWing);

  const rightWing = new THREE.Mesh(wingGeo, hullMat);
  rightWing.position.set(0.4, -0.02, -0.18);
  rightWing.rotation.y = -0.44;
  rightWing.rotation.z = 0.12;
  group.add(rightWing);

  // Wing leading trim bars
  const trimBarGeo = new THREE.BoxGeometry(0.58, 0.044, 0.075);
  const leftTrim = new THREE.Mesh(trimBarGeo, trimMat);
  leftTrim.position.set(-0.4, -0.015, 0.0);
  leftTrim.rotation.y = 0.44;
  leftTrim.rotation.z = -0.12;
  group.add(leftTrim);

  const rightTrim = new THREE.Mesh(trimBarGeo, trimMat);
  rightTrim.position.set(0.4, -0.015, 0.0);
  rightTrim.rotation.y = -0.44;
  rightTrim.rotation.z = 0.12;
  group.add(rightTrim);

  // Angled wingtip stabilizers
  const tipFinGeo = new THREE.BoxGeometry(0.032, 0.22, 0.26);
  const leftFin = new THREE.Mesh(tipFinGeo, trimMat);
  leftFin.position.set(-0.68, 0.04, -0.32);
  leftFin.rotation.z = 0.28;
  group.add(leftFin);

  const rightFin = new THREE.Mesh(tipFinGeo, trimMat);
  rightFin.position.set(0.68, 0.04, -0.32);
  rightFin.rotation.z = -0.28;
  group.add(rightFin);

  // Dorsal tail stabilizer
  const dorsalFin = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.34, 0.32), accentMat);
  dorsalFin.position.set(0, 0.29, -0.36);
  dorsalFin.rotation.x = -0.32;
  group.add(dorsalFin);

  // Wingtip beacons (port coral, starboard emerald)
  const portBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.038, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xfb7185 })
  );
  portBeacon.position.set(-0.71, 0.13, -0.33);
  group.add(portBeacon);
  const portGlow = createGlowSprite(0xfb7185, 0.28, 0.85);
  portGlow.position.copy(portBeacon.position);
  group.add(portGlow);

  const starboardBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.038, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0x34d399 })
  );
  starboardBeacon.position.set(0.71, 0.13, -0.33);
  group.add(starboardBeacon);
  const starboardGlow = createGlowSprite(0x34d399, 0.28, 0.85);
  starboardGlow.position.copy(starboardBeacon.position);
  group.add(starboardGlow);

  // Twin plasma engine pods + additive thruster plumes
  const plumes = [];
  const podOffsets = [-0.25, 0.25];
  for (let i = 0; i < podOffsets.length; i += 1) {
    const ox = podOffsets[i];
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.108, 0.44, 10), darkMetalMat);
    pod.rotation.x = Math.PI / 2;
    pod.position.set(ox, -0.04, -0.44);
    group.add(pod);

    const nozzle = new THREE.Mesh(
      new THREE.TorusGeometry(0.082, 0.018, 8, 16),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.95,
        roughness: 0.2
      })
    );
    nozzle.position.set(ox, -0.04, -0.66);
    group.add(nozzle);

    const coreCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.068, 0.38, 10),
      new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    coreCone.rotation.x = -Math.PI / 2;
    coreCone.position.set(ox, -0.04, -0.84);
    group.add(coreCone);

    const outerCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.56, 10),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.46,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    outerCone.rotation.x = -Math.PI / 2;
    outerCone.position.set(ox, -0.04, -0.94);
    group.add(outerCone);

    const plumeGlow = createGlowSprite(0x38bdf8, 0.62, 0.78);
    plumeGlow.position.set(ox, -0.04, -0.78);
    group.add(plumeGlow);

    plumes.push({
      coreCone: coreCone,
      outerCone: outerCone,
      plumeGlow: plumeGlow,
      ox: ox
    });
  }

  return {
    group: group,
    plumes: plumes,
    portGlow: portGlow,
    starboardGlow: starboardGlow
  };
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

  const reduced = isReducedMotion();
  const isReturning = Boolean(state.onboarded || globalTotalStars() > 0);
  const ctaCaption = isReturning
    ? 'Welcome back — resume your voyage'
    : MODULE_CATALOG.length + ' Charted Systems · ' + UNCHARTED_SYSTEMS.length + ' Uncharted Frontiers';

  overlay.innerHTML =
    '<div id="splashWarpFlash" aria-hidden="true" style="position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 50%, rgba(255,255,255,0.95) 0%, rgba(125,211,252,0.72) 28%, rgba(167,139,250,0.34) 58%, rgba(11,16,38,0) 82%);transition:opacity 0.08s linear;"></div>' +
    '<div class="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 pointer-events-auto">' +
    '  <button id="splashSkipBtn" type="button" class="' + (reduced ? 'hidden ' : '') + 'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface/75 border border-white/15 text-slate-200 hover:text-white text-xs font-mono font-bold tracking-wider uppercase backdrop-blur-sm transition-opacity duration-200" aria-label="Skip intro">' +
    '    <span>Skip</span>' +
    '    <i data-lucide="fast-forward" class="w-3.5 h-3.5"></i>' +
    '  </button>' +
    '</div>' +
    '<div id="splashTitleBlock" class="relative z-10 pt-5 sm:pt-7 max-w-md mx-auto space-y-2.5 pointer-events-none ' + (reduced ? 'splash-title-visible' : 'splash-title-hidden') + '">' +
    '  <div class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface/85 border border-skyPop/40 text-skyPop text-[11px] font-mono font-bold tracking-widest uppercase shadow-lg">' +
    '    <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>' +
    '    <span>NOVA QUEST · V7</span>' +
    '  </div>' +
    '  <h1 class="font-display text-5xl sm:text-6xl font-bold text-white tracking-tight leading-none" style="text-shadow:0 0 28px rgba(56,189,248,0.55), 0 4px 16px rgba(2,6,23,0.85);">NOVA QUEST</h1>' +
    '  <p class="text-sm sm:text-base text-slate-200 font-medium leading-snug" style="text-shadow:0 2px 10px rgba(2,6,23,0.9);">' +
    '    Your Out-of-this-World Learning Tutor' +
    '  </p>' +
    '</div>' +
    '<div class="flex-1 pointer-events-none" aria-hidden="true"></div>' +
    '<div class="relative z-10 w-full max-w-sm mx-auto pb-6 sm:pb-10 flex flex-col items-center justify-end min-h-[118px]">' +
    '  <div id="splashProgressWrap" class="' + (reduced ? 'hidden ' : '') + 'w-full max-w-[230px] space-y-2 pointer-events-none transition-opacity duration-200">' +
    '    <p id="splashPhaseLabel" class="text-[11px] text-skyPop font-mono font-bold tracking-widest uppercase text-center">Engaging Hyperdrive...</p>' +
    '    <div class="h-1.5 w-full rounded-full bg-surface/90 border border-white/15 overflow-hidden">' +
    '      <div id="splashProgressFill" class="h-full rounded-full bg-gradient-to-r from-skyPop via-goldStar to-violetPop" style="width: 0%;"></div>' +
    '    </div>' +
    '  </div>' +
    '  <div id="splashCtaWrap" class="hidden flex-col items-center gap-3 w-full pointer-events-auto">' +
    '    <button id="splashGetStartedBtn" type="button" class="btn-game btn-cyan splash-cta-pulse splash-cta-reveal min-h-[52px] px-8 py-3.5 rounded-full font-display font-bold text-base inline-flex items-center justify-center gap-2.5 shadow-xl">' +
    '      <i data-lucide="rocket" class="w-5 h-5"></i>' +
    '      <span>LAUNCH ADVENTURE</span>' +
    '    </button>' +
    '    <p class="text-[11px] text-slate-300 font-medium leading-snug">' + ctaCaption + '</p>' +
    '  </div>' +
    '</div>';

  refreshIcons(overlay);

  const warpFlash = overlay.querySelector('#splashWarpFlash');
  const skipBtn = overlay.querySelector('#splashSkipBtn');
  const titleBlock = overlay.querySelector('#splashTitleBlock');
  const progressWrap = overlay.querySelector('#splashProgressWrap');
  const progressFill = overlay.querySelector('#splashProgressFill');
  const phaseLabel = overlay.querySelector('#splashPhaseLabel');
  const ctaWrap = overlay.querySelector('#splashCtaWrap');
  const getStartedBtn = overlay.querySelector('#splashGetStartedBtn');

  let titleRevealed = reduced;
  let ctaRevealed = false;
  let warpDropPlayed = reduced;
  let elapsed = reduced ? HERO_ARRIVE_SEC + 0.15 : 0;
  let parallaxTargetX = 0;
  let parallaxTargetY = 0;
  let parallaxX = 0;
  let parallaxY = 0;
  let trailTimer = 0;
  let trailHead = 0;
  const startWallMs =
    typeof performance !== 'undefined' && typeof performance.now === 'function'
      ? performance.now()
      : Date.now();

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
    if (warpFlash) warpFlash.style.opacity = '0';
    if (skipBtn) skipBtn.classList.add('hidden');
    if (progressFill) progressFill.style.width = '100%';
    if (progressWrap) progressWrap.classList.add('hidden');
    if (ctaWrap) {
      ctaWrap.classList.remove('hidden');
      ctaWrap.classList.add('flex');
    }
  }

  // Wall-clock failsafe guarantees button is ALWAYS visible <= 4.5s
  failsafeTimer = setTimeout(revealCta, reduced ? REDUCED_MOTION_CTA_MS : CTA_FAILSAFE_MS);

  function triggerGetStarted() {
    if (dismissing || !splashActive) return;
    dismissing = true;
    try {
      if (SFX && typeof SFX.launch === 'function') SFX.launch();
    } catch (_) {}
    if (typeof onBeforeFade === 'function') {
      try {
        onBeforeFade();
      } catch (_) {}
    }
    screen.classList.add('splash-fade-out');

    dismissTimer = setTimeout(function () {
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

  function fastForwardIntro() {
    if (dismissing || ctaRevealed) return;
    try {
      if (SFX && typeof SFX.tick === 'function') SFX.tick();
    } catch (_) {}
    elapsed = Math.max(elapsed, CTA_REVEAL_SEC + 0.15);
    warpDropPlayed = true;
    revealCta();
  }

  function onSkipClick(e) {
    if (e) e.stopPropagation();
    fastForwardIntro();
  }

  function onScreenTap(e) {
    if (dismissing || ctaRevealed) return;
    if (e && e.target && getStartedBtn && getStartedBtn.contains(e.target)) return;
    if (e && e.target && skipBtn && skipBtn.contains(e.target)) return;
    fastForwardIntro();
  }

  function updateParallaxFromClient(cx, cy) {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    parallaxTargetX = Math.max(-1, Math.min(1, (cx / w) * 2 - 1));
    parallaxTargetY = Math.max(-1, Math.min(1, (cy / h) * 2 - 1));
  }

  function onMouseMove(e) {
    if (!e) return;
    updateParallaxFromClient(e.clientX, e.clientY);
  }

  function onTouchMove(e) {
    if (!e || !e.touches || e.touches.length === 0) return;
    updateParallaxFromClient(e.touches[0].clientX, e.touches[0].clientY);
  }

  if (getStartedBtn) getStartedBtn.addEventListener('click', onGetStartedClick);
  if (skipBtn) skipBtn.addEventListener('click', onSkipClick);
  screen.addEventListener('click', onScreenTap);
  window.addEventListener('mousemove', onMouseMove, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: true });

  activeCleanup = function () {
    if (getStartedBtn) getStartedBtn.removeEventListener('click', onGetStartedClick);
    if (skipBtn) skipBtn.removeEventListener('click', onSkipClick);
    screen.removeEventListener('click', onScreenTap);
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('touchmove', onTouchMove);
  };

  // Mount Unity-style 3D context (auto WebGL + Canvas2D Safe 3D fallback + Eco 30fps)
  const ctx = createLabContext(canvas, {
    fov: 56,
    grid: false,
    fog: true,
    fogDensity: 0.012,
    motes: true,
    moteSpread: 26,
    env: true,
    backdrop: true,
    backdropAccent: 0x38bdf8,
    backdropSecondary: 0xa78bfa
  });

  if (!ctx || !ctx.scene || !ctx.camera) {
    revealCta();
    return;
  }

  splashLabCtx = ctx;
  const isFallback = Boolean(ctx.isFallback);
  const rand = createSeededRandom(202670);

  // Subtle extra key light to sculpt the hero planet & metallic starship
  const planetSunLight = new THREE.PointLight(0xfde68a, 1.4, 24);
  planetSunLight.position.set(4.5, 3.6, 5.5);
  ctx.scene.add(planetSunLight);

  // ------------------------------------------------------------------
  // Responsive Framing Helpers
  // ------------------------------------------------------------------
  let baseCamZ = 8.4;
  let planetRestX = 0.85;
  let planetRestY = 0.15;
  let shipRestX = -1.35;
  let shipRestY = 0.05;
  let shipRestZ = 2.05;

  function updateFraming() {
    const aspect = ctx.camera.aspect || 0.7;
    if (aspect < 0.78) {
      baseCamZ = Math.min(11.6, Math.max(9.2, 6.2 / Math.max(aspect, 0.44)));
      planetRestX = 0.35;
      planetRestY = 0.28;
      shipRestX = -0.68;
      shipRestY = -0.18;
      shipRestZ = 2.25;
    } else {
      baseCamZ = 7.9;
      planetRestX = 1.05;
      planetRestY = 0.1;
      shipRestX = -1.55;
      shipRestY = 0.02;
      shipRestZ = 1.85;
    }
    ctx.camera.position.set(0, 0.25, baseCamZ);
    ctx.camera.lookAt(0, 0.05, 0);
  }
  updateFraming();

  // ------------------------------------------------------------------
  // Deep Background Starfield (twinkles calmly in Acts 2 & 3)
  // ------------------------------------------------------------------
  const BG_STAR_COUNT = isFallback ? 70 : 160;
  const bgStarPos = new Float32Array(BG_STAR_COUNT * 3);
  const bgStarCol = new Float32Array(BG_STAR_COUNT * 3);
  const starPalette = [
    new THREE.Color(0xf8fafc),
    new THREE.Color(0x7dd3fc),
    new THREE.Color(0xfde68a),
    new THREE.Color(0xc4b5fd)
  ];
  for (let i = 0; i < BG_STAR_COUNT; i += 1) {
    const ang = rand() * Math.PI * 2;
    const rad = 3.2 + rand() * 14.5;
    bgStarPos[i * 3] = Math.cos(ang) * rad;
    bgStarPos[i * 3 + 1] = Math.sin(ang) * rad * 0.78;
    bgStarPos[i * 3 + 2] = -24 + rand() * 26;
    const c = starPalette[Math.floor(rand() * starPalette.length)];
    const b = 0.65 + rand() * 0.35;
    bgStarCol[i * 3] = c.r * b;
    bgStarCol[i * 3 + 1] = c.g * b;
    bgStarCol[i * 3 + 2] = c.b * b;
  }
  const bgStarGeo = new THREE.BufferGeometry();
  bgStarGeo.setAttribute('position', new THREE.BufferAttribute(bgStarPos, 3));
  bgStarGeo.setAttribute('color', new THREE.BufferAttribute(bgStarCol, 3));
  const bgStarMat = new THREE.PointsMaterial({
    size: 0.14,
    vertexColors: true,
    transparent: true,
    opacity: reduced ? 0.88 : 0.32,
    sizeAttenuation: true
  });
  const bgStars = new THREE.Points(bgStarGeo, bgStarMat);
  bgStars.frustumCulled = false;
  ctx.scene.add(bgStars);

  // ------------------------------------------------------------------
  // Act 1: Hyperspace Warp Tunnel (14 neon rings + streaking starlight)
  // ------------------------------------------------------------------
  const warpGroup = new THREE.Group();
  warpGroup.visible = !reduced;
  ctx.scene.add(warpGroup);

  const WARP_RING_COUNT = 14;
  const ringColors = [0x38bdf8, 0xa78bfa, 0xfbbf24];
  const warpRings = [];
  for (let i = 0; i < WARP_RING_COUNT; i += 1) {
    const col = ringColors[i % ringColors.length];
    const r = 1.95 + (i % 3) * 0.42;
    const tube = 0.042 + (i % 2) * 0.016;
    const mat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 1.0,
      roughness: 0.18,
      metalness: 0.1,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 10, 40), mat);
    const startZ = -34 + i * 2.95;
    mesh.position.z = startZ;
    mesh.rotation.z = i * 0.42;
    warpGroup.add(mesh);
    warpRings.push({
      mesh: mesh,
      mat: mat,
      z: startZ,
      baseRadius: r,
      rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.6 + (i % 4) * 0.25)
    });
  }

  // Streaking starlight lines (LineSegments warping toward camera)
  const STREAK_COUNT = isFallback ? 52 : 110;
  const streakPositions = new Float32Array(STREAK_COUNT * 2 * 3);
  const streakColors = new Float32Array(STREAK_COUNT * 2 * 3);
  const streakData = [];
  for (let i = 0; i < STREAK_COUNT; i += 1) {
    const ang = rand() * Math.PI * 2;
    const rad = 1.35 + rand() * 5.8;
    const z = -36 + rand() * 44;
    const speedMult = 0.8 + rand() * 0.75;
    streakData.push({
      x: Math.cos(ang) * rad,
      y: Math.sin(ang) * rad * 0.86,
      z: z,
      speedMult: speedMult
    });
    const col = starPalette[i % starPalette.length];
    const idx = i * 6;
    streakColors[idx] = col.r;
    streakColors[idx + 1] = col.g;
    streakColors[idx + 2] = col.b;
    streakColors[idx + 3] = col.r * 0.22;
    streakColors[idx + 4] = col.g * 0.22;
    streakColors[idx + 5] = col.b * 0.22;
  }
  const streakGeo = new THREE.BufferGeometry();
  streakGeo.setAttribute('position', new THREE.BufferAttribute(streakPositions, 3));
  streakGeo.setAttribute('color', new THREE.BufferAttribute(streakColors, 3));
  const streakMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const streakLines = new THREE.LineSegments(streakGeo, streakMat);
  streakLines.frustumCulled = false;
  warpGroup.add(streakLines);

  // ------------------------------------------------------------------
  // Act 2: Ringed PBR Hero Planet + 2 Orbiting Textured Moons
  // ------------------------------------------------------------------
  const heroGroup = new THREE.Group();
  heroGroup.visible = reduced;
  ctx.scene.add(heroGroup);

  const planetGroup = new THREE.Group();
  planetGroup.position.set(planetRestX, planetRestY, -0.8);
  heroGroup.add(planetGroup);

  const planetTex = createProceduralTexture('planet-banded', 0x38bdf8, 0xa78bfa);
  const planetMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1.42, 42, 32),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: planetTex || null,
      emissive: 0x0f172a,
      emissiveIntensity: 0.24,
      roughness: 0.48,
      metalness: 0.14
    })
  );
  planetGroup.add(planetMesh);

  // Atmospheric rim shell
  const atmoShell = new THREE.Mesh(
    new THREE.SphereGeometry(1.52, 28, 22),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  planetGroup.add(atmoShell);

  // Volumetric glow sprites for atmospheric bloom
  const planetBloom = createGlowSprite(0x38bdf8, 6.2, 0.42);
  planetGroup.add(planetBloom);

  const planetWarmRim = createGlowSprite(0xfbbf24, 3.9, 0.14);
  planetWarmRim.position.set(0.9, 0.85, -0.35);
  planetGroup.add(planetWarmRim);

  // Tilted double luminous ring system
  const ringSystem = new THREE.Group();
  ringSystem.rotation.set(1.22, 0.28, -0.22);
  planetGroup.add(ringSystem);

  const innerRing = new THREE.Mesh(
    new THREE.RingGeometry(1.78, 2.24, 64),
    new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.56,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  ringSystem.add(innerRing);

  const outerRing = new THREE.Mesh(
    new THREE.RingGeometry(2.38, 2.86, 64),
    new THREE.MeshBasicMaterial({
      color: 0xc4b5fd,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  ringSystem.add(outerRing);

  // Crisp luminous ring rail accents (also look great on Canvas2D Safe 3D)
  const railInner = new THREE.Mesh(
    new THREE.TorusGeometry(2.01, 0.024, 8, 64),
    new THREE.MeshBasicMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.78
    })
  );
  ringSystem.add(railInner);

  const railOuter = new THREE.Mesh(
    new THREE.TorusGeometry(2.62, 0.02, 8, 64),
    new THREE.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.62
    })
  );
  ringSystem.add(railOuter);

  // Orbiting Moon 1 (cratered warm gold/amber)
  const moonATex = createProceduralTexture('planet-crater', 0xfbbf24, 0xf97316);
  const moonAPivot = new THREE.Group();
  moonAPivot.rotation.set(0.32, 0, -0.24);
  planetGroup.add(moonAPivot);

  const moonA = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 20, 16),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: moonATex || null,
      emissive: 0x78350f,
      emissiveIntensity: 0.18,
      roughness: 0.68,
      metalness: 0.08
    })
  );
  moonAPivot.add(moonA);
  const moonAGlow = createGlowSprite(0xfbbf24, 1.05, 0.28);
  moonA.add(moonAGlow);

  // Orbiting Moon 2 (cyber violet/cyan)
  const moonBTex = createProceduralTexture('planet-cyber', 0xa78bfa, 0x38bdf8);
  const moonBPivot = new THREE.Group();
  moonBPivot.rotation.set(-0.48, 0.25, 0.36);
  planetGroup.add(moonBPivot);

  const moonB = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 18, 14),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: moonBTex || null,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.22,
      roughness: 0.5,
      metalness: 0.28
    })
  );
  moonBPivot.add(moonB);
  const moonBGlow = createGlowSprite(0xa78bfa, 0.88, 0.32);
  moonB.add(moonBGlow);

  // ------------------------------------------------------------------
  // Articulated 3D Nova Explorer Starship + Trail Beads
  // ------------------------------------------------------------------
  const metalTex = createProceduralTexture('brushed-metal', 0xe2e8f0, 0x64748b);
  const shipRig = createStarshipRig(metalTex);
  shipRig.group.scale.setScalar(0.95);
  heroGroup.add(shipRig.group);

  // Recycled thruster trail beads (twin-stream sparkle wake)
  const BEAD_COUNT = isFallback ? 8 : 14;
  const beadGeo = new THREE.SphereGeometry(0.06, 8, 8);
  const beads = [];
  for (let i = 0; i < BEAD_COUNT; i += 1) {
    const bMat = new THREE.MeshBasicMaterial({
      color: i % 2 === 0 ? 0x38bdf8 : 0xbae6fd,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const bMesh = new THREE.Mesh(beadGeo, bMat);
    bMesh.visible = false;
    heroGroup.add(bMesh);
    beads.push({
      mesh: bMesh,
      mat: bMat,
      age: 10,
      life: 0.65
    });
  }

  // ------------------------------------------------------------------
  // Act 3: Expanding Shockwave Torus
  // ------------------------------------------------------------------
  const shockMat = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const shockwave = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.065, 10, 64), shockMat);
  shockwave.position.set(0, 0.05, -0.4);
  shockwave.visible = false;
  ctx.scene.add(shockwave);

  const shockOuterMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const shockOuter = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.028, 8, 64), shockOuterMat);
  shockOuter.position.set(0, 0.05, -0.35);
  shockOuter.visible = false;
  ctx.scene.add(shockOuter);

  // Scratch vectors / quaternions (zero per-frame allocations)
  const shipPos = new THREE.Vector3();
  const shipNext = new THREE.Vector3();
  const lookTarget = new THREE.Vector3();
  const tmpEnginePos = new THREE.Vector3();
  const rollQuat = new THREE.Quaternion();
  const fwdAxis = new THREE.Vector3(0, 0, 1);

  let lastAspect = ctx.camera.aspect || 0.7;

  function evalShipPos(t, out) {
    if (reduced || t >= HERO_ARRIVE_SEC) {
      const idleT = Math.max(0, t - HERO_ARRIVE_SEC);
      return out.set(
        shipRestX + Math.sin(idleT * 0.95) * 0.14,
        shipRestY + Math.sin(idleT * 1.45) * 0.18,
        shipRestZ + Math.cos(idleT * 0.8) * 0.1
      );
    }
    const u = clamp01((t - (WARP_END_SEC - 0.12)) / (HERO_ARRIVE_SEC - (WARP_END_SEC - 0.12)));
    const e = easeOutCubic(u);
    const startX = -5.6;
    const startY = -3.4;
    const startZ = 6.2;
    const arcLift = Math.sin(u * Math.PI) * 1.25;
    const arcOut = Math.sin(u * Math.PI) * -0.95;
    return out.set(
      lerp(startX, shipRestX, e) + arcOut * 0.35,
      lerp(startY, shipRestY, e) + arcLift,
      lerp(startZ, shipRestZ, e)
    );
  }

  ctx.startLoop(function (dt) {
    const step = typeof dt === 'number' && dt > 0 && dt < 0.12 ? dt : 0.016;
    const wallSec =
      ((typeof performance !== 'undefined' && typeof performance.now === 'function'
        ? performance.now()
        : Date.now()) -
        startWallMs) /
      1000;

    elapsed = reduced
      ? Math.max(elapsed + step, HERO_ARRIVE_SEC + 0.15 + wallSec)
      : Math.max(elapsed + step, wallSec);

    if (Math.abs((ctx.camera.aspect || 0.7) - lastAspect) > 0.01) {
      lastAspect = ctx.camera.aspect || 0.7;
      updateFraming();
    }

    // Trigger warpDrop SFX right as the tunnel bursts open
    if (!warpDropPlayed && elapsed >= WARP_FLASH_PEAK_SEC - 0.05) {
      warpDropPlayed = true;
      playWarpDropSafe();
    }

    // UI timeline milestones
    if (!titleRevealed && elapsed >= TITLE_REVEAL_SEC) {
      revealTitle();
    }
    if (!ctaRevealed) {
      const pct = Math.min(100, Math.round((elapsed / CTA_REVEAL_SEC) * 100));
      if (progressFill) progressFill.style.width = pct + '%';
      if (phaseLabel) {
        if (elapsed < WARP_END_SEC) {
          phaseLabel.textContent = 'Hyperspace Jump...';
        } else if (elapsed < HERO_ARRIVE_SEC) {
          phaseLabel.textContent = 'Entering Nova Orbit...';
        } else {
          phaseLabel.textContent = 'Ready for Launch';
        }
      }
      if (elapsed >= CTA_REVEAL_SEC) {
        revealCta();
      }
    }

    // Damped interactive parallax (Act 2 & 3)
    const parallaxMix = reduced ? 0.55 : clamp01((elapsed - WARP_END_SEC) / 1.1);
    parallaxX = lerp(parallaxX, parallaxTargetX, Math.min(1, step * 5.2));
    parallaxY = lerp(parallaxY, parallaxTargetY, Math.min(1, step * 5.2));

    // Warp radial flash peaking at 1.65s
    if (warpFlash && !reduced) {
      let flashOp = 0;
      if (elapsed >= 1.15 && elapsed <= 2.3) {
        if (elapsed <= WARP_FLASH_PEAK_SEC) {
          flashOp = Math.pow(clamp01((elapsed - 1.15) / (WARP_FLASH_PEAK_SEC - 1.15)), 2.2) * 0.92;
        } else {
          flashOp = Math.pow(1 - clamp01((elapsed - WARP_FLASH_PEAK_SEC) / 0.65), 1.8) * 0.92;
        }
      }
      warpFlash.style.opacity = flashOp.toFixed(3);
    }

    // ----------------------------------------------------------------
    // Act 1 Update: Hyperspace Warp Tunnel
    // ----------------------------------------------------------------
    if (!reduced && elapsed < WARP_END_SEC + 0.95) {
      warpGroup.visible = true;
      const inWarp = clamp01(elapsed / WARP_END_SEC);
      const exitFade = clamp01((elapsed - WARP_END_SEC) / 0.85);
      const speed = (22 + inWarp * 36) * (1 - exitFade * 0.65);

      for (let i = 0; i < warpRings.length; i += 1) {
        const ring = warpRings[i];
        ring.z += speed * step;
        if (exitFade <= 0.02 && ring.z > 9.5) {
          ring.z -= 41.3;
        }
        ring.mesh.position.z = ring.z;
        ring.mesh.rotation.z += ring.rotSpeed * step;
        const expand = 1 + exitFade * 2.2;
        ring.mesh.scale.setScalar(expand);
        ring.mat.opacity = Math.max(0, (1 - exitFade) * 0.88);
      }

      const streakLen = 1.6 + inWarp * 5.2 * (1 - exitFade);
      const spAttr = streakGeo.attributes.position;
      for (let i = 0; i < STREAK_COUNT; i += 1) {
        const st = streakData[i];
        st.z += speed * 1.25 * st.speedMult * step;
        if (exitFade <= 0.02 && st.z > 10.5) {
          st.z -= 45.0;
        }
        const idx = i * 2;
        spAttr.setXYZ(idx, st.x, st.y, st.z);
        spAttr.setXYZ(idx + 1, st.x, st.y, st.z - streakLen * st.speedMult);
      }
      spAttr.needsUpdate = true;
      streakMat.opacity = Math.max(0, (1 - exitFade) * 0.86);
    } else {
      warpGroup.visible = false;
    }

    // Starfield fade-in + subtle drift
    bgStarMat.opacity = reduced ? 0.88 : lerp(0.28, 0.92, clamp01((elapsed - 1.2) / 1.0));
    bgStars.rotation.z += step * (reduced ? 0.004 : 0.014);

    // ----------------------------------------------------------------
    // Act 2 Update: Hero Planet + Moons + Banking Starship
    // ----------------------------------------------------------------
    if (reduced || elapsed >= WARP_END_SEC - 0.18) {
      heroGroup.visible = true;
      const arriveU = reduced ? 1 : clamp01((elapsed - (WARP_END_SEC - 0.18)) / 1.15);
      const planetScale = reduced ? 1 : 0.22 + 0.78 * easeOutExpo(arriveU);

      planetGroup.position.set(
        lerp(0, planetRestX, easeOutCubic(arriveU)),
        planetRestY + Math.sin(elapsed * 0.85) * 0.06,
        lerp(-14, -0.8, easeOutExpo(arriveU))
      );
      planetGroup.scale.setScalar(planetScale);

      planetMesh.rotation.y += step * (reduced ? 0.08 : 0.2);
      ringSystem.rotation.z = -0.22 + Math.sin(elapsed * 0.4) * 0.04;

      const bloomPulse = 1 + Math.sin(elapsed * 2.1) * 0.045;
      planetBloom.scale.set(6.2 * bloomPulse, 6.2 * bloomPulse, 1);

      // Orbiting Moon A
      const angA = elapsed * 0.62 + 0.8;
      moonA.position.set(Math.cos(angA) * 2.75, Math.sin(angA) * 0.35, Math.sin(angA) * 2.75);
      moonA.rotation.y += step * 0.55;

      // Orbiting Moon B
      const angB = -elapsed * 0.45 + 3.4;
      moonB.position.set(Math.cos(angB) * 3.35, Math.sin(angB) * 0.45, Math.sin(angB) * 3.35);
      moonB.rotation.y -= step * 0.7;

      // Starship swoop + joyous barrel roll -> hero hover
      evalShipPos(elapsed, shipPos);
      shipRig.group.position.copy(shipPos);

      if (reduced || elapsed >= HERO_ARRIVE_SEC) {
        const hoverT = Math.max(0, elapsed - HERO_ARRIVE_SEC);
        shipRig.group.rotation.set(
          -0.08 + Math.sin(hoverT * 1.1) * 0.06 - parallaxY * 0.16,
          0.62 + Math.cos(hoverT * 0.7) * 0.12 + parallaxX * 0.22,
          Math.sin(hoverT * 0.95) * 0.16 - parallaxX * 0.28
        );
      } else {
        evalShipPos(elapsed + 0.04, shipNext);
        lookTarget.copy(shipNext);
        shipRig.group.lookAt(lookTarget);
        const rollU = clamp01((elapsed - (WARP_END_SEC - 0.12)) / (HERO_ARRIVE_SEC - (WARP_END_SEC - 0.12)));
        // Smooth 360-degree celebratory barrel roll during swoop
        const barrelRoll = easeInOutCubic(rollU) * Math.PI * 2;
        rollQuat.setFromAxisAngle(fwdAxis, barrelRoll);
        shipRig.group.quaternion.multiply(rollQuat);
      }

      // Flickering plasma engine plumes
      const flicker = reduced ? 1 : 0.84 + Math.sin(elapsed * 32) * 0.22 + Math.cos(elapsed * 19) * 0.09;
      for (let i = 0; i < shipRig.plumes.length; i += 1) {
        const pl = shipRig.plumes[i];
        pl.coreCone.scale.set(1, flicker, 1);
        pl.outerCone.scale.set(1, flicker * 1.12, 1);
        pl.plumeGlow.scale.set(0.62 * flicker, 0.62 * flicker, 1);
      }

      // Pulse wingtip beacons
      const beaconPulse = reduced ? 0.8 : 0.45 + 0.55 * (Math.sin(elapsed * 7.5) * 0.5 + 0.5);
      shipRig.portGlow.material.opacity = beaconPulse;
      shipRig.starboardGlow.material.opacity = beaconPulse;

      // Thruster trail beads (recycled zero-allocation pool)
      if (!reduced) {
        trailTimer += step;
        if (trailTimer >= 0.042) {
          trailTimer = 0;
          const b = beads[trailHead];
          trailHead = (trailHead + 1) % BEAD_COUNT;
          const side = trailHead % 2 === 0 ? -0.24 : 0.24;
          tmpEnginePos.set(side, -0.04, -0.82);
          shipRig.group.localToWorld(tmpEnginePos);
          b.mesh.position.copy(tmpEnginePos);
          b.mesh.visible = true;
          b.age = 0;
        }
        for (let i = 0; i < beads.length; i += 1) {
          const b = beads[i];
          if (!b.mesh.visible) continue;
          b.age += step;
          if (b.age >= b.life) {
            b.mesh.visible = false;
            b.mat.opacity = 0;
          } else {
            const p = b.age / b.life;
            b.mesh.scale.setScalar(1.25 - p * 0.9);
            b.mat.opacity = (1 - p) * 0.62;
          }
        }
      }
    }

    // ----------------------------------------------------------------
    // Act 3 Update: Expanding Shockwave Reveal
    // ----------------------------------------------------------------
    const shockStart = HERO_ARRIVE_SEC - 0.1;
    if (!reduced && elapsed >= shockStart && elapsed <= shockStart + 1.45) {
      const su = clamp01((elapsed - shockStart) / 1.35);
      const se = easeOutExpo(su);
      shockwave.visible = true;
      shockOuter.visible = true;
      shockwave.scale.setScalar(0.35 + se * 6.8);
      shockMat.opacity = Math.max(0, (1 - su) * 0.72);
      shockOuter.scale.setScalar(0.28 + se * 8.1);
      shockOuterMat.opacity = Math.max(0, (1 - su) * 0.44);
    } else {
      shockwave.visible = false;
      shockOuter.visible = false;
    }

    // Camera animation: hyperspace push -> hero parallax idle
    if (!reduced && elapsed < WARP_END_SEC) {
      const wu = clamp01(elapsed / WARP_END_SEC);
      const shake = (1 - Math.abs(wu - 0.92)) * 0.045 * (wu > 0.3 ? 1 : 0);
      ctx.camera.position.set(
        Math.sin(elapsed * 42) * shake,
        0.18 + Math.cos(elapsed * 37) * shake,
        baseCamZ + 1.2 * (1 - easeOutCubic(wu))
      );
      ctx.camera.lookAt(0, 0.05, -6);
    } else {
      ctx.camera.position.set(
        parallaxX * 0.9 * parallaxMix,
        0.25 - parallaxY * 0.55 * parallaxMix,
        baseCamZ
      );
      ctx.camera.lookAt(parallaxX * 0.18 * parallaxMix, 0.05 - parallaxY * 0.1 * parallaxMix, 0);
    }
  });
}
