/**
 * Nova Quest v7.0.0 — 3D Space Lane Runner ("STAR-CORE BLITZ")
 *
 * A high-energy, kid-friendly 20-second 3D arcade mini-game built on the
 * shared lab renderer (WebGL PBR + Canvas2D Safe 3D fallback).
 *
 * ES2017 / Chrome 69 safe (no optional chaining, nullish coalescing, lookbehinds, or CSS `inset:`).
 */
import * as THREE from 'three';
import { createLabContext } from '../engine/renderer3d.js';
import { createProceduralTexture, createGlowSprite } from '../engine/pbrEngine.js';
import { awardBonusStardust, state } from '../engine/state.js';
import { SFX } from '../engine/sfx.js';
import * as GameFeel from '../engine/gameFeel.js';
import { refreshIcons } from './icons.js';
import { showToast } from './toast.js';

var RUN_DURATION = 20.0;
var LANE_POSITIONS = [-2.4, 0, 2.4];
var SPAWN_Z = -48;
var DESPAWN_Z = 10.5;
var PLAYER_Z = 4.2;
var BASE_SPEED = 18.5;
var MAX_SPEED = 36.0;
var COMBO_MILESTONES = [3, 5, 8, 12];

var _active = null;

function isReducedMotion() {
  if (GameFeel && typeof GameFeel.prefersReducedMotion === 'function') {
    return GameFeel.prefersReducedMotion();
  }
  if (state && state.reduceMotion) return true;
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) {}
  }
  return false;
}

function escapeHtml(str) {
  return String(str === undefined || str === null ? '' : str).replace(/[&<>"']/g, function (ch) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch];
  });
}

function parseAccentHex(accent) {
  if (typeof accent === 'number' && !isNaN(accent)) return accent;
  if (typeof accent === 'string') {
    var cleaned = accent.trim();
    if (cleaned.charAt(0) === '#') {
      var parsed = parseInt(cleaned.slice(1), 16);
      if (!isNaN(parsed)) return parsed;
    }
  }
  return 0x38bdf8;
}

function hexToCss(num, fallback) {
  try {
    return '#' + new THREE.Color(num).getHexString();
  } catch (_) {
    return fallback || '#38bdf8';
  }
}

function playSfxTap() {
  try {
    if (SFX && typeof SFX.tap === 'function') SFX.tap();
  } catch (_) {}
}

function playSfxCombo(combo) {
  try {
    if (SFX && typeof SFX.combo === 'function') {
      SFX.combo(combo);
    } else if (SFX && typeof SFX.star === 'function') {
      SFX.star(0);
    }
  } catch (_) {}
}

function playSfxArcadeHit() {
  try {
    if (SFX && typeof SFX.arcadeHit === 'function') {
      SFX.arcadeHit();
    } else if (SFX && typeof SFX.wrong === 'function') {
      SFX.wrong();
    }
  } catch (_) {}
}

function playSfxChestOpen() {
  try {
    if (SFX && typeof SFX.chestOpen === 'function') {
      SFX.chestOpen();
    } else if (SFX && typeof SFX.unlock === 'function') {
      SFX.unlock();
    }
  } catch (_) {}
}

function callShake(el, intensity, durationMs) {
  if (isReducedMotion() || !el) return;
  try {
    if (GameFeel && typeof GameFeel.triggerScreenShake === 'function') {
      GameFeel.triggerScreenShake(el, intensity, durationMs);
    }
  } catch (_) {}
}

function callComboBanner(combo, label, accentCss) {
  try {
    if (GameFeel && typeof GameFeel.showComboBanner === 'function') {
      GameFeel.showComboBanner(combo + '× ' + label, accentCss);
    }
  } catch (_) {}
}

function callFireworks() {
  if (isReducedMotion()) return;
  try {
    if (GameFeel && typeof GameFeel.launchCelebrationFireworks === 'function') {
      GameFeel.launchCelebrationFireworks();
    }
  } catch (_) {}
}

function callFlyOrb(fromEl, color, count) {
  if (isReducedMotion()) return;
  try {
    if (GameFeel && typeof GameFeel.flyOrbToHeader === 'function') {
      GameFeel.flyOrbToHeader(fromEl, color, count);
    }
  } catch (_) {}
}

function callFloatingReward(text, opts) {
  try {
    if (GameFeel && typeof GameFeel.spawnFloatingReward === 'function') {
      GameFeel.spawnFloatingReward(text, opts);
    }
  } catch (_) {}
}

function getComboMultiplier(combo) {
  if (combo >= 12) return 5;
  if (combo >= 8) return 4;
  if (combo >= 5) return 3;
  if (combo >= 3) return 2;
  return 1;
}

function getComboLabel(combo) {
  var mult = getComboMultiplier(combo);
  if (mult >= 5) return '×5 OVERDRIVE!';
  return '×' + mult + (combo > 0 ? ' · ' + combo : '');
}

function computePreviewStardust(score) {
  return Math.min(45, Math.max(10, score));
}

function buildOverlayMarkup(moduleName, accentCss) {
  var safeName = escapeHtml(moduleName || 'Space Sector');
  return (
    '<div id="arcadeStageWrap" class="relative w-full h-full overflow-hidden select-none" style="position:relative;width:100%;height:100%;overflow:hidden;touch-action:none;background:radial-gradient(circle at 50% 35%, rgba(14,23,48,0.92) 0%, rgba(4,7,18,0.99) 78%);">' +
      '<canvas id="arcadeCanvas" class="w-full h-full block" style="position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block;touch-action:none;"></canvas>' +

      // Ambient vignette rim that pulses during Overdrive
      '<div id="arcadeOverdriveRim" aria-hidden="true" style="position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;opacity:0;transition:opacity 240ms ease;box-shadow:0 0 80px 18px ' + accentCss + '55, 0 0 140px 36px rgba(167,139,250,0.35);"></div>' +

      // Top Glassmorphic HUD
      '<div class="pointer-events-none" style="position:absolute;top:0;left:0;right:0;z-index:20;padding:calc(0.75rem + max(env(safe-area-inset-top, 0px), var(--safe-top, 0px))) 0.85rem 0.5rem 0.85rem;">' +
        '<div style="max-width:720px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">' +
          '<button type="button" id="arcadeExitBtn" class="pointer-events-auto" aria-label="Exit Star-Core Blitz" style="min-width:44px;min-height:44px;border-radius:14px;background:rgba(15,23,42,0.78);border:1px solid rgba(148,163,184,0.28);color:#f8fafc;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);">' +
            '<i data-lucide="x" class="w-5 h-5"></i>' +
          '</button>' +

          // Countdown Pill + Draining Bar
          '<div style="flex:1;min-width:128px;max-width:220px;padding:0.42rem 0.72rem;border-radius:14px;background:rgba(15,23,42,0.78);border:1px solid rgba(148,163,184,0.25);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;margin-bottom:0.25rem;">' +
              '<span style="display:inline-flex;align-items:center;gap:0.3rem;font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#94a3b8;">' +
                '<i data-lucide="clock" class="w-3.5 h-3.5" style="color:' + accentCss + ';"></i>Time' +
              '</span>' +
              '<span id="arcadeTimerText" style="font-family:\"JetBrains Mono\",monospace;font-size:14px;font-weight:800;color:#f8fafc;">20s</span>' +
            '</div>' +
            '<div style="height:6px;width:100%;border-radius:999px;background:rgba(30,41,59,0.92);overflow:hidden;">' +
              '<div id="arcadeTimerBar" style="height:100%;width:100%;border-radius:999px;background:linear-gradient(90deg, ' + accentCss + ', #a78bfa, #fbbf24);transform-origin:left center;transition:transform 100ms linear;"></div>' +
            '</div>' +
          '</div>' +

          // Score, Combo, Stardust Pills
          '<div style="display:flex;align-items:center;gap:0.42rem;flex-wrap:wrap;justify-content:flex-end;">' +
            '<div style="padding:0.4rem 0.68rem;border-radius:14px;background:rgba(15,23,42,0.78);border:1px solid rgba(56,189,248,0.32);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:inline-flex;align-items:center;gap:0.35rem;">' +
              '<i data-lucide="star" class="w-3.5 h-3.5" style="color:#38bdf8;"></i>' +
              '<span id="arcadeScoreText" style="font-family:\"JetBrains Mono\",monospace;font-size:14px;font-weight:800;color:#f8fafc;">0</span>' +
            '</div>' +

            '<div id="arcadeComboPill" style="padding:0.4rem 0.68rem;border-radius:14px;background:rgba(15,23,42,0.78);border:1px solid rgba(167,139,250,0.35);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:inline-flex;align-items:center;gap:0.3rem;transition:transform 160ms cubic-bezier(0.22,1,0.36,1),border-color 180ms ease,box-shadow 180ms ease;">' +
              '<i data-lucide="flame" class="w-3.5 h-3.5" style="color:#a78bfa;"></i>' +
              '<span id="arcadeComboText" style="font-family:\"JetBrains Mono\",monospace;font-size:12px;font-weight:800;color:#e2e8f0;">×1</span>' +
            '</div>' +

            '<div id="arcadeBankedPill" style="padding:0.4rem 0.68rem;border-radius:14px;background:rgba(15,23,42,0.78);border:1px solid rgba(251,191,36,0.38);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:inline-flex;align-items:center;gap:0.3rem;">' +
              '<i data-lucide="sparkles" class="w-3.5 h-3.5" style="color:#fbbf24;"></i>' +
              '<span id="arcadeBankedText" style="font-family:\"JetBrains Mono\",monospace;font-size:13px;font-weight:800;color:#fde68a;">+10✦</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // Bottom Tactile Steering Controls
      '<div id="arcadeControlsBar" class="pointer-events-none" style="position:absolute;left:0;right:0;bottom:0;z-index:20;padding:0.65rem 1rem calc(1rem + max(env(safe-area-inset-bottom, 0px), var(--safe-bottom, 0px))) 1rem;">' +
        '<div style="max-width:440px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:0.85rem;">' +
          '<button type="button" id="arcadeLeftBtn" class="pointer-events-auto" aria-label="Steer Left" style="flex:1;min-height:54px;border-radius:18px;background:rgba(15,23,42,0.76);border:1px solid rgba(56,189,248,0.38);color:#e0f2fe;font-weight:800;font-size:14px;letter-spacing:0.06em;display:inline-flex;align-items:center;justify-content:center;gap:0.45rem;cursor:pointer;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 10px 26px rgba(0,0,0,0.38);">' +
            '<i data-lucide="arrow-left" class="w-5 h-5"></i><span>LEFT</span>' +
          '</button>' +
          '<button type="button" id="arcadeRightBtn" class="pointer-events-auto" aria-label="Steer Right" style="flex:1;min-height:54px;border-radius:18px;background:rgba(15,23,42,0.76);border:1px solid rgba(56,189,248,0.38);color:#e0f2fe;font-weight:800;font-size:14px;letter-spacing:0.06em;display:inline-flex;align-items:center;justify-content:center;gap:0.45rem;cursor:pointer;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 10px 26px rgba(0,0,0,0.38);">' +
            '<span>RIGHT</span><i data-lucide="arrow-right" class="w-5 h-5"></i>' +
          '</button>' +
        '</div>' +
        '<div style="text-align:center;margin-top:0.45rem;font-size:11px;font-weight:600;letter-spacing:0.04em;color:rgba(203,213,225,0.72);">Swipe, tap lanes, or use Arrow / A–D keys</div>' +
      '</div>' +

      // Start Gate Overlay
      '<div id="arcadeStartGate" style="position:absolute;top:0;right:0;bottom:0;left:0;z-index:30;display:flex;align-items:center;justify-content:center;padding:1.25rem;background:radial-gradient(circle at 50% 45%, rgba(8,15,36,0.42) 0%, rgba(4,7,18,0.78) 100%);">' +
        '<div style="width:100%;max-width:380px;border-radius:26px;padding:1.6rem 1.4rem;text-align:center;background:rgba(15,23,42,0.88);border:1px solid ' + accentCss + '66;box-shadow:0 24px 60px rgba(0,0,0,0.6), 0 0 42px ' + accentCss + '22;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);">' +
          '<div style="display:inline-flex;align-items:center;gap:0.4rem;padding:0.28rem 0.75rem;border-radius:999px;background:rgba(56,189,248,0.14);border:1px solid ' + accentCss + '55;color:' + accentCss + ';font-size:11px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.7rem;">' +
            '<i data-lucide="orbit" class="w-3.5 h-3.5"></i>' + safeName +
          '</div>' +
          '<h2 style="margin:0;font-size:28px;line-height:1.1;font-weight:900;letter-spacing:0.04em;color:#f8fafc;">STAR-CORE BLITZ</h2>' +
          '<p style="margin:0.55rem 0 1rem 0;font-size:13px;line-height:1.45;color:#cbd5e1;">READY? Dash across 3 cyber lanes for 20 seconds. Collect glowing crystals &amp; supernova orbs — asteroids just bounce your shield!</p>' +
          '<div style="display:flex;align-items:center;justify-content:center;gap:0.65rem;margin-bottom:1.15rem;font-size:11px;font-weight:700;color:#e2e8f0;flex-wrap:wrap;">' +
            '<span style="display:inline-flex;align-items:center;gap:0.28rem;padding:0.28rem 0.58rem;border-radius:999px;background:rgba(251,191,36,0.15);border:1px solid rgba(251,191,36,0.35);color:#fde68a;"><i data-lucide="sparkles" class="w-3 h-3"></i>+1 Crystal</span>' +
            '<span style="display:inline-flex;align-items:center;gap:0.28rem;padding:0.28rem 0.58rem;border-radius:999px;background:rgba(167,139,250,0.18);border:1px solid rgba(167,139,250,0.4);color:#ddd6fe;"><i data-lucide="zap" class="w-3 h-3"></i>+3 Orb</span>' +
            '<span style="display:inline-flex;align-items:center;gap:0.28rem;padding:0.28rem 0.58rem;border-radius:999px;background:rgba(249,115,22,0.16);border:1px solid rgba(249,115,22,0.38);color:#fdba74;"><i data-lucide="shield" class="w-3 h-3"></i>Shield Bounce</span>' +
          '</div>' +
          '<button type="button" id="arcadeLaunchBtn" style="width:100%;min-height:54px;border-radius:16px;border:none;cursor:pointer;background:linear-gradient(135deg, ' + accentCss + ' 0%, #8b5cf6 100%);color:#0f172a;font-size:15px;font-weight:900;letter-spacing:0.08em;display:inline-flex;align-items:center;justify-content:center;gap:0.5rem;box-shadow:0 12px 30px ' + accentCss + '44;">' +
            '<i data-lucide="rocket" class="w-5 h-5"></i><span>LAUNCH BLITZ!</span>' +
          '</button>' +
        '</div>' +
      '</div>' +

      // Victory Settlement Overlay
      '<div id="arcadeFinishGate" style="display:none;position:absolute;top:0;right:0;bottom:0;left:0;z-index:35;align-items:center;justify-content:center;padding:1.25rem;background:radial-gradient(circle at 50% 45%, rgba(15,23,42,0.52) 0%, rgba(4,7,18,0.88) 100%);">' +
        '<div style="width:100%;max-width:390px;border-radius:26px;padding:1.6rem 1.4rem;text-align:center;background:rgba(15,23,42,0.92);border:1px solid rgba(251,191,36,0.5);box-shadow:0 24px 64px rgba(0,0,0,0.65), 0 0 46px rgba(251,191,36,0.2);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);">' +
          '<div style="width:58px;height:58px;margin:0 auto 0.7rem auto;border-radius:18px;background:linear-gradient(135deg, rgba(251,191,36,0.22), rgba(167,139,250,0.26));border:1px solid rgba(251,191,36,0.48);display:flex;align-items:center;justify-content:center;color:#fde68a;">' +
            '<i data-lucide="trophy" class="w-7 h-7"></i>' +
          '</div>' +
          '<h2 style="margin:0;font-size:26px;font-weight:900;letter-spacing:0.04em;color:#f8fafc;">BLITZ COMPLETE!</h2>' +
          '<p id="arcadeFinishSub" style="margin:0.35rem 0 1.1rem 0;font-size:13px;color:#cbd5e1;">Stellar piloting through ' + safeName + '.</p>' +

          '<div style="display:flex;gap:0.55rem;margin-bottom:1.15rem;">' +
            '<div style="flex:1;padding:0.75rem 0.5rem;border-radius:16px;background:rgba(30,41,59,0.72);border:1px solid rgba(56,189,248,0.28);">' +
              '<div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#94a3b8;">Score</div>' +
              '<div id="arcadeFinalScore" style="margin-top:0.2rem;font-family:\"JetBrains Mono\",monospace;font-size:22px;font-weight:900;color:#38bdf8;">0</div>' +
            '</div>' +
            '<div style="flex:1;padding:0.75rem 0.5rem;border-radius:16px;background:rgba(30,41,59,0.72);border:1px solid rgba(167,139,250,0.28);">' +
              '<div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#94a3b8;">Best Combo</div>' +
              '<div id="arcadeFinalCombo" style="margin-top:0.2rem;font-family:\"JetBrains Mono\",monospace;font-size:22px;font-weight:900;color:#c4b5fd;">0</div>' +
            '</div>' +
            '<div id="arcadeFinalRewardCard" style="flex:1;padding:0.75rem 0.5rem;border-radius:16px;background:rgba(30,41,59,0.72);border:1px solid rgba(251,191,36,0.36);">' +
              '<div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#fde68a;">Stardust</div>' +
              '<div id="arcadeFinalStardust" style="margin-top:0.2rem;font-family:\"JetBrains Mono\",monospace;font-size:22px;font-weight:900;color:#fde68a;">+10</div>' +
            '</div>' +
          '</div>' +

          '<div id="arcadeFinalXpPill" style="display:inline-flex;align-items:center;gap:0.35rem;padding:0.32rem 0.85rem;border-radius:999px;background:rgba(52,211,153,0.14);border:1px solid rgba(52,211,153,0.38);color:#6ee7b7;font-size:12px;font-weight:800;margin-bottom:1.1rem;">' +
            '<i data-lucide="sparkles" class="w-3.5 h-3.5"></i><span id="arcadeFinalXpText">+0 XP</span>' +
          '</div>' +

          '<div style="display:flex;gap:0.6rem;">' +
            '<button type="button" id="arcadeReplayBtn" style="flex:1;min-height:50px;border-radius:15px;border:none;cursor:pointer;background:linear-gradient(135deg, ' + accentCss + ' 0%, #8b5cf6 100%);color:#0f172a;font-size:14px;font-weight:900;letter-spacing:0.04em;display:inline-flex;align-items:center;justify-content:center;gap:0.4rem;">' +
              '<i data-lucide="rotate-ccw" class="w-4 h-4"></i><span>Play Again</span>' +
            '</button>' +
            '<button type="button" id="arcadeBackBtn" style="flex:1;min-height:50px;border-radius:15px;border:1px solid rgba(148,163,184,0.35);cursor:pointer;background:rgba(30,41,59,0.86);color:#f8fafc;font-size:14px;font-weight:800;letter-spacing:0.03em;display:inline-flex;align-items:center;justify-content:center;gap:0.4rem;">' +
              '<i data-lucide="play" class="w-4 h-4"></i><span>Back to Galaxy</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
  );
}

function buildStarfighter(accentNum, isFallback) {
  var group = new THREE.Group();
  var hullTex = !isFallback ? createProceduralTexture('brushed-metal', accentNum, 0x38bdf8) : null;

  var hullMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    map: hullTex || null,
    metalness: 0.72,
    roughness: 0.24,
    emissive: accentNum,
    emissiveIntensity: 0.14
  });

  var accentMat = new THREE.MeshStandardMaterial({
    color: accentNum,
    metalness: 0.55,
    roughness: 0.22,
    emissive: accentNum,
    emissiveIntensity: 0.55
  });

  var canopyMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    metalness: 0.2,
    roughness: 0.08,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.75,
    transparent: true,
    opacity: 0.88
  });

  var thrusterMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.8,
    roughness: 0.3
  });

  // Sculpted fuselage nose cone pointing down -Z
  var nose = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.55, 6), hullMat);
  nose.rotation.x = -Math.PI / 2;
  nose.position.set(0, 0.05, -0.78);
  group.add(nose);

  // Main body fuselage
  var body = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.36, 1.35), hullMat);
  body.position.set(0, 0.02, 0.25);
  group.add(body);

  // Dorsal glowing spine
  var spine = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 1.55), accentMat);
  spine.position.set(0, 0.24, 0.12);
  group.add(spine);

  // Glowing cockpit canopy
  var canopy = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), canopyMat);
  canopy.scale.set(1.0, 0.65, 1.65);
  canopy.position.set(0, 0.25, -0.15);
  group.add(canopy);

  // Swept left & right wings
  var wingGeo = new THREE.BoxGeometry(1.18, 0.07, 0.74);
  var leftWing = new THREE.Mesh(wingGeo, hullMat);
  leftWing.position.set(-0.88, -0.04, 0.36);
  leftWing.rotation.y = 0.28;
  leftWing.rotation.z = -0.1;
  group.add(leftWing);

  var rightWing = new THREE.Mesh(wingGeo, hullMat);
  rightWing.position.set(0.88, -0.04, 0.36);
  rightWing.rotation.y = -0.28;
  rightWing.rotation.z = 0.1;
  group.add(rightWing);

  // Wingtip accent stabilizers
  var finGeo = new THREE.BoxGeometry(0.08, 0.32, 0.56);
  var leftFin = new THREE.Mesh(finGeo, accentMat);
  leftFin.position.set(-1.38, 0.12, 0.56);
  leftFin.rotation.z = 0.28;
  group.add(leftFin);

  var rightFin = new THREE.Mesh(finGeo, accentMat);
  rightFin.position.set(1.38, 0.12, 0.56);
  rightFin.rotation.z = -0.28;
  group.add(rightFin);

  // Twin thruster nacelles + additive exhaust flame sprites
  var nacelleGeo = new THREE.CylinderGeometry(0.16, 0.2, 0.66, 8);
  var leftNacelle = new THREE.Mesh(nacelleGeo, thrusterMat);
  leftNacelle.rotation.x = Math.PI / 2;
  leftNacelle.position.set(-0.34, -0.04, 0.96);
  group.add(leftNacelle);

  var rightNacelle = new THREE.Mesh(nacelleGeo, thrusterMat);
  rightNacelle.rotation.x = Math.PI / 2;
  rightNacelle.position.set(0.34, -0.04, 0.96);
  group.add(rightNacelle);

  var flameLeft = createGlowSprite(0x38bdf8, 1.25, 0.92);
  flameLeft.position.set(-0.34, -0.04, 1.38);
  group.add(flameLeft);

  var flameRight = createGlowSprite(0x38bdf8, 1.25, 0.92);
  flameRight.position.set(0.34, -0.04, 1.38);
  group.add(flameRight);

  var flameCore = createGlowSprite(0xfbbf24, 0.95, 0.65);
  flameCore.position.set(0, -0.02, 1.36);
  group.add(flameCore);

  // Protective energy shield bubble (flashes on pickup or deflect)
  var shieldMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.0,
    wireframe: !isFallback,
    depthWrite: false
  });
  var shieldSphere = new THREE.Mesh(new THREE.SphereGeometry(1.58, 14, 10), shieldMat);
  shieldSphere.position.set(0, 0.05, 0.15);
  group.add(shieldSphere);

  // Shield equator halo ring
  var shieldRingMat = new THREE.MeshBasicMaterial({
    color: accentNum,
    transparent: true,
    opacity: 0.22,
    depthWrite: false
  });
  var shieldRing = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.032, 6, 32), shieldRingMat);
  shieldRing.rotation.x = Math.PI / 2;
  shieldRing.position.set(0, -0.1, 0.15);
  group.add(shieldRing);

  return {
    group: group,
    flameLeft: flameLeft,
    flameRight: flameRight,
    flameCore: flameCore,
    shieldSphere: shieldSphere,
    shieldMat: shieldMat,
    shieldRing: shieldRing,
    shieldRingMat: shieldRingMat
  };
}

function buildRunway(scene, accentNum, isFallback) {
  var holoTex = null;
  if (!isFallback) {
    var baseHolo = createProceduralTexture('holo-grid', accentNum, 0xa78bfa);
    holoTex = baseHolo && typeof baseHolo.clone === 'function' ? baseHolo.clone() : null;
    if (holoTex) {
      holoTex.userData = {};
      holoTex.needsUpdate = true;
      holoTex.repeat.set(3, 14);
    }
    var deckGeo = new THREE.PlaneGeometry(10.6, 86);
    var deckMat = new THREE.MeshStandardMaterial({
      color: 0x0b1633,
      map: holoTex || null,
      emissive: accentNum,
      emissiveMap: holoTex || null,
      emissiveIntensity: 0.45,
      roughness: 0.35,
      metalness: 0.42,
      transparent: true,
      opacity: 0.92
    });
    var deck = new THREE.Mesh(deckGeo, deckMat);
    deck.rotation.x = -Math.PI / 2;
    deck.position.set(0, -0.68, -26);
    scene.add(deck);
  }

  // Luminous lane divider rails & outer cyber guardrails
  var railXs = [-3.65, -1.2, 1.2, 3.65];
  var railGeo = new THREE.BoxGeometry(0.11, 0.08, 86);
  for (var r = 0; r < railXs.length; r += 1) {
    var isOuter = r === 0 || r === railXs.length - 1;
    var railMat = new THREE.MeshBasicMaterial({
      color: isOuter ? accentNum : 0xa78bfa,
      transparent: true,
      opacity: isOuter ? 0.85 : 0.48
    });
    var rail = new THREE.Mesh(railGeo, railMat);
    rail.position.set(railXs[r], isOuter ? -0.52 : -0.62, -26);
    scene.add(rail);
  }

  // Pooled scrolling chevron bars across the 3 lanes
  var chevrons = [];
  var barGeo = new THREE.BoxGeometry(1.72, 0.04, 0.24);
  var barMat = new THREE.MeshBasicMaterial({
    color: accentNum,
    transparent: true,
    opacity: 0.36
  });
  var rows = 9;
  for (var i = 0; i < rows; i += 1) {
    var zPos = -56 + i * 7.8;
    for (var l = 0; l < 3; l += 1) {
      var bar = new THREE.Mesh(barGeo, barMat);
      bar.position.set(LANE_POSITIONS[l], -0.63, zPos);
      scene.add(bar);
      chevrons.push(bar);
    }
  }

  // Side warp-gate pylons for intense peripheral speed sensation
  var gates = [];
  var pylonGeo = new THREE.BoxGeometry(0.26, 2.8, 0.34);
  var pylonMat = new THREE.MeshBasicMaterial({
    color: 0xa78bfa,
    transparent: true,
    opacity: 0.52
  });
  var capMat = new THREE.MeshBasicMaterial({
    color: accentNum,
    transparent: true,
    opacity: 0.82
  });
  var capGeo = new THREE.BoxGeometry(0.42, 0.22, 0.42);
  var gateCount = 7;
  for (var g = 0; g < gateCount; g += 1) {
    var gGroup = new THREE.Group();
    var leftP = new THREE.Mesh(pylonGeo, pylonMat);
    leftP.position.set(-4.35, 0.72, 0);
    gGroup.add(leftP);

    var rightP = new THREE.Mesh(pylonGeo, pylonMat);
    rightP.position.set(4.35, 0.72, 0);
    gGroup.add(rightP);

    var leftCap = new THREE.Mesh(capGeo, capMat);
    leftCap.position.set(-4.35, 2.18, 0);
    gGroup.add(leftCap);

    var rightCap = new THREE.Mesh(capGeo, capMat);
    rightCap.position.set(4.35, 2.18, 0);
    gGroup.add(rightCap);

    gGroup.position.z = -56 + g * 10.2;
    scene.add(gGroup);
    gates.push(gGroup);
  }

  return {
    holoTex: holoTex,
    chevrons: chevrons,
    gates: gates
  };
}

function buildPools(scene, isFallback) {
  var crystals = [];
  var orbs = [];
  var asteroids = [];
  var bursts = [];

  // Shared geometries & materials for zero-leak pooled entities
  var crystalGeo = new THREE.OctahedronGeometry(0.56, 0);
  var crystalMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.65,
    metalness: 0.35,
    roughness: 0.14
  });
  for (var c = 0; c < 14; c += 1) {
    var cGroup = new THREE.Group();
    var cMesh = new THREE.Mesh(crystalGeo, crystalMat);
    cMesh.scale.set(0.88, 1.24, 0.88);
    cGroup.add(cMesh);
    var cGlow = createGlowSprite(0xfbbf24, 2.0, 0.72);
    cGroup.add(cGlow);
    cGroup.visible = false;
    scene.add(cGroup);
    crystals.push({
      kind: 'crystal',
      mesh: cGroup,
      spinMesh: cMesh,
      active: false,
      lane: 1,
      z: SPAWN_Z,
      phase: c * 0.7
    });
  }

  var orbGeo = new THREE.SphereGeometry(0.58, 14, 10);
  var orbMat = new THREE.MeshStandardMaterial({
    color: 0xd8b4fe,
    emissive: 0x8b5cf6,
    emissiveIntensity: 0.9,
    metalness: 0.25,
    roughness: 0.12
  });
  var orbRingGeo = new THREE.TorusGeometry(0.82, 0.055, 6, 20);
  var orbRingMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.88
  });
  for (var o = 0; o < 4; o += 1) {
    var oGroup = new THREE.Group();
    var oSphere = new THREE.Mesh(orbGeo, orbMat);
    oGroup.add(oSphere);
    var oRing = new THREE.Mesh(orbRingGeo, orbRingMat);
    oRing.rotation.x = Math.PI * 0.36;
    oGroup.add(oRing);
    var oGlow = createGlowSprite(0xa78bfa, 2.95, 0.88);
    oGroup.add(oGlow);
    oGroup.visible = false;
    scene.add(oGroup);
    orbs.push({
      kind: 'orb',
      mesh: oGroup,
      spinMesh: oRing,
      active: false,
      lane: 1,
      z: SPAWN_Z,
      phase: o * 1.1
    });
  }

  var craterTex = !isFallback ? createProceduralTexture('planet-crater', 0xf97316, 0x7c2d12) : null;
  var rockGeo = new THREE.IcosahedronGeometry(0.76, 1);
  var rockMat = new THREE.MeshStandardMaterial({
    color: 0xc2410c,
    map: craterTex || null,
    emissive: 0xea580c,
    emissiveIntensity: 0.36,
    roughness: 0.78,
    metalness: 0.18
  });
  var warnRingGeo = new THREE.TorusGeometry(0.95, 0.055, 6, 22);
  var warnRingMat = new THREE.MeshBasicMaterial({
    color: 0xfb923c,
    transparent: true,
    opacity: 0.72
  });
  for (var a = 0; a < 8; a += 1) {
    var aGroup = new THREE.Group();
    var aRock = new THREE.Mesh(rockGeo, rockMat);
    aGroup.add(aRock);
    var aRing = new THREE.Mesh(warnRingGeo, warnRingMat);
    aRing.rotation.x = Math.PI / 2;
    aGroup.add(aRing);
    var aGlow = createGlowSprite(0xf97316, 2.35, 0.56);
    aGroup.add(aGlow);
    aGroup.visible = false;
    scene.add(aGroup);
    asteroids.push({
      kind: 'asteroid',
      mesh: aGroup,
      spinMesh: aRock,
      active: false,
      lane: 1,
      z: SPAWN_Z,
      spinX: 1.1 + (a % 3) * 0.45,
      spinY: 0.9 + (a % 4) * 0.35
    });
  }

  // Pooled 3D pickup burst sparks
  var burstGeo = new THREE.OctahedronGeometry(0.14, 0);
  for (var b = 0; b < 18; b += 1) {
    var bMat = new THREE.MeshBasicMaterial({
      color: 0xfde047,
      transparent: true,
      opacity: 0.0
    });
    var bMesh = new THREE.Mesh(burstGeo, bMat);
    bMesh.visible = false;
    scene.add(bMesh);
    bursts.push({
      mesh: bMesh,
      mat: bMat,
      active: false,
      life: 0,
      maxLife: 0.45,
      vx: 0,
      vy: 0,
      vz: 0
    });
  }

  return {
    crystals: crystals,
    orbs: orbs,
    asteroids: asteroids,
    bursts: bursts
  };
}

function acquireFromPool(pool) {
  for (var i = 0; i < pool.length; i += 1) {
    if (!pool[i].active) {
      pool[i].active = true;
      pool[i].mesh.visible = true;
      return pool[i];
    }
  }
  return null;
}

function spawn3DBurst(pools, x, y, z, colorHex, count) {
  if (isReducedMotion()) return;
  var spawned = 0;
  for (var i = 0; i < pools.bursts.length && spawned < count; i += 1) {
    var p = pools.bursts[i];
    if (p.active) continue;
    p.active = true;
    p.life = 0;
    p.maxLife = 0.38 + Math.random() * 0.2;
    p.mesh.visible = true;
    p.mesh.position.set(x, y, z);
    p.mesh.scale.set(1, 1, 1);
    p.mat.color.setHex(colorHex);
    p.mat.opacity = 1;
    var angle = (spawned / count) * Math.PI * 2 + Math.random() * 0.4;
    var spd = 2.6 + Math.random() * 2.8;
    p.vx = Math.cos(angle) * spd;
    p.vy = 1.6 + Math.sin(angle) * 2.2;
    p.vz = -1.5 + Math.random() * 2.5;
    spawned += 1;
  }
}

export function isArcadeBlitzActive() {
  return Boolean(_active);
}

export function closeArcadeBlitz(opts) {
  var options = opts || {};
  if (!_active) return;

  var session = _active;
  _active = null;

  // Detach listeners
  for (var i = 0; i < session.cleanupFns.length; i += 1) {
    try {
      session.cleanupFns[i]();
    } catch (_) {}
  }
  session.cleanupFns.length = 0;

  // Clear timers
  for (var t = 0; t < session.timers.length; t += 1) {
    try {
      window.clearTimeout(session.timers[t]);
    } catch (_) {}
  }
  session.timers.length = 0;

  // Dispose 3D lab context
  if (session.lab && typeof session.lab.dispose === 'function') {
    try {
      session.lab.dispose();
    } catch (_) {}
  }

  // Hide and clear overlay
  if (session.overlayEl) {
    session.overlayEl.classList.add('hidden');
    session.overlayEl.style.display = 'none';
    session.overlayEl.innerHTML = '';
  }

  if (!options.silent && typeof session.onClose === 'function') {
    try {
      session.onClose();
    } catch (_) {}
  }
}

export function startArcadeBlitz(opts) {
  var options = opts || {};
  var overlayEl = options.overlayEl || document.getElementById('arcadeOverlay');
  if (!overlayEl) {
    showToast('Arcade view unavailable right now.', 'warn');
    return null;
  }

  if (_active) {
    closeArcadeBlitz({ silent: true });
  }

  var moduleId = options.moduleId || 'galaxy';
  var moduleName = options.moduleName || 'Space Sector';
  var accentNum = parseAccentHex(options.accent);
  var accentCss = hexToCss(accentNum, '#38bdf8');

  overlayEl.classList.remove('hidden');
  overlayEl.style.display = 'block';
  overlayEl.innerHTML = buildOverlayMarkup(moduleName, accentCss);
  refreshIcons(overlayEl);

  var stageWrap = overlayEl.querySelector('#arcadeStageWrap');
  var canvas = overlayEl.querySelector('#arcadeCanvas');
  var exitBtn = overlayEl.querySelector('#arcadeExitBtn');
  var leftBtn = overlayEl.querySelector('#arcadeLeftBtn');
  var rightBtn = overlayEl.querySelector('#arcadeRightBtn');
  var startGate = overlayEl.querySelector('#arcadeStartGate');
  var launchBtn = overlayEl.querySelector('#arcadeLaunchBtn');
  var finishGate = overlayEl.querySelector('#arcadeFinishGate');
  var replayBtn = overlayEl.querySelector('#arcadeReplayBtn');
  var backBtn = overlayEl.querySelector('#arcadeBackBtn');
  var overdriveRim = overlayEl.querySelector('#arcadeOverdriveRim');

  var timerText = overlayEl.querySelector('#arcadeTimerText');
  var timerBar = overlayEl.querySelector('#arcadeTimerBar');
  var scoreText = overlayEl.querySelector('#arcadeScoreText');
  var comboPill = overlayEl.querySelector('#arcadeComboPill');
  var comboText = overlayEl.querySelector('#arcadeComboText');
  var bankedText = overlayEl.querySelector('#arcadeBankedText');

  var finalScoreEl = overlayEl.querySelector('#arcadeFinalScore');
  var finalComboEl = overlayEl.querySelector('#arcadeFinalCombo');
  var finalStardustEl = overlayEl.querySelector('#arcadeFinalStardust');
  var finalRewardCard = overlayEl.querySelector('#arcadeFinalRewardCard');
  var finalXpText = overlayEl.querySelector('#arcadeFinalXpText');

  var lab = createLabContext(canvas, {
    fov: 58,
    grid: false,
    fog: true,
    fogDensity: 0.018,
    motes: true,
    moteSpread: 22,
    env: true,
    backdrop: true,
    backdropAccent: accentNum,
    backdropSecondary: 0xa78bfa
  });

  lab.camera.position.set(0, 3.85, 9.2);
  lab.camera.lookAt(0, 0.85, -18);

  var runway = buildRunway(lab.scene, accentNum, lab.isFallback);
  var ship = buildStarfighter(accentNum, lab.isFallback);
  ship.group.position.set(0, 0.15, PLAYER_Z);
  lab.scene.add(ship.group);

  var pools = buildPools(lab.scene, lab.isFallback);

  var session = {
    overlayEl: overlayEl,
    lab: lab,
    onClose: options.onClose,
    onReward: options.onReward,
    cleanupFns: [],
    timers: []
  };
  _active = session;

  // Game state
  var phase = 'ready'; // 'ready' | 'playing' | 'finished'
  var settled = false;
  var timeLeft = RUN_DURATION;
  var score = 0;
  var combo = 0;
  var bestCombo = 0;
  var targetLane = 1; // 0 = left, 1 = center, 2 = right
  var shipX = 0;
  var shipVelX = 0;
  var shieldFlash = 0;
  var shieldFlashColor = 0x38bdf8;
  var shipPulse = 0;
  var spawnTimer = 0.25;
  var waveCount = 0;
  var lastComboMilestone = 0;
  var lastDisplayedSecond = 20;
  var pointerStartX = null;
  var pointerStartY = null;
  var pointerMoved = false;

  function updateHud() {
    if (scoreText) scoreText.textContent = String(score);
    if (bankedText) bankedText.textContent = '+' + computePreviewStardust(score) + '✦';

    var mult = getComboMultiplier(combo);
    if (comboText) {
      comboText.textContent = getComboLabel(combo);
      comboText.style.color = mult >= 5 ? '#fde047' : mult >= 3 ? '#c4b5fd' : '#e2e8f0';
    }
    if (comboPill) {
      if (mult >= 5) {
        comboPill.style.borderColor = 'rgba(253,224,71,0.75)';
        comboPill.style.boxShadow = '0 0 18px rgba(253,224,71,0.42)';
      } else if (mult >= 3) {
        comboPill.style.borderColor = 'rgba(167,139,250,0.68)';
        comboPill.style.boxShadow = '0 0 14px rgba(167,139,250,0.34)';
      } else {
        comboPill.style.borderColor = 'rgba(167,139,250,0.35)';
        comboPill.style.boxShadow = 'none';
      }
    }
    if (overdriveRim) {
      overdriveRim.style.opacity = phase === 'playing' && mult >= 4 ? (mult >= 5 ? '1' : '0.58') : '0';
    }

    var sec = Math.max(0, Math.ceil(timeLeft));
    if (sec !== lastDisplayedSecond && timerText) {
      lastDisplayedSecond = sec;
      timerText.textContent = sec + 's';
      timerText.style.color = sec <= 5 ? '#fda4af' : '#f8fafc';
    }
    if (timerBar) {
      var ratio = Math.max(0, Math.min(1, timeLeft / RUN_DURATION));
      timerBar.style.transform = 'scaleX(' + ratio.toFixed(3) + ')';
    }
  }

  function pulseComboPill() {
    if (!comboPill || isReducedMotion() || typeof comboPill.animate !== 'function') return;
    try {
      comboPill.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }],
        { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
    } catch (_) {}
  }

  function clearEntities() {
    var lists = [pools.crystals, pools.orbs, pools.asteroids, pools.bursts];
    for (var i = 0; i < lists.length; i += 1) {
      var arr = lists[i];
      for (var j = 0; j < arr.length; j += 1) {
        arr[j].active = false;
        arr[j].mesh.visible = false;
      }
    }
  }

  function spawnWave() {
    waveCount += 1;
    // Choose a guaranteed safe reward lane
    var safeLane = Math.floor(Math.random() * 3);
    var spawnOrb = waveCount % 4 === 0;

    if (spawnOrb) {
      var orb = acquireFromPool(pools.orbs);
      if (orb) {
        orb.lane = safeLane;
        orb.z = SPAWN_Z;
        orb.mesh.position.set(LANE_POSITIONS[safeLane], 0.32, SPAWN_Z);
      }
    } else {
      var cry = acquireFromPool(pools.crystals);
      if (cry) {
        cry.lane = safeLane;
        cry.z = SPAWN_Z;
        cry.mesh.position.set(LANE_POSITIONS[safeLane], 0.25, SPAWN_Z);
      }
      // 42% chance for a trailing mini-crystal right behind it
      if (Math.random() < 0.42) {
        var cry2 = acquireFromPool(pools.crystals);
        if (cry2) {
          cry2.lane = safeLane;
          cry2.z = SPAWN_Z - 4.2;
          cry2.mesh.position.set(LANE_POSITIONS[safeLane], 0.25, SPAWN_Z - 4.2);
        }
      }
    }

    // Spawn 1 or 2 asteroids in the OTHER lanes (never blocking all 3 lanes)
    var otherLanes = [];
    for (var l = 0; l < 3; l += 1) {
      if (l !== safeLane) otherLanes.push(l);
    }

    var progress = 1 - Math.max(0, timeLeft / RUN_DURATION);
    var asteroidCount = progress > 0.25 && Math.random() < 0.52 + progress * 0.25 ? 2 : 1;

    if (asteroidCount === 2) {
      for (var k = 0; k < otherLanes.length; k += 1) {
        var ast = acquireFromPool(pools.asteroids);
        if (ast) {
          ast.lane = otherLanes[k];
          ast.z = SPAWN_Z;
          ast.mesh.position.set(LANE_POSITIONS[otherLanes[k]], 0.22, SPAWN_Z);
        }
      }
    } else {
      var pick = otherLanes[Math.floor(Math.random() * otherLanes.length)];
      var astOne = acquireFromPool(pools.asteroids);
      if (astOne) {
        astOne.lane = pick;
        astOne.z = SPAWN_Z;
        astOne.mesh.position.set(LANE_POSITIONS[pick], 0.22, SPAWN_Z);
      }
      // Occasionally put a bonus crystal in the third open lane
      if (Math.random() < 0.45) {
        var thirdLane = otherLanes[0] === pick ? otherLanes[1] : otherLanes[0];
        var bonusCry = acquireFromPool(pools.crystals);
        if (bonusCry) {
          bonusCry.lane = thirdLane;
          bonusCry.z = SPAWN_Z - 0.8;
          bonusCry.mesh.position.set(LANE_POSITIONS[thirdLane], 0.25, SPAWN_Z - 0.8);
        }
      }
    }
  }

  function startRun() {
    clearEntities();
    phase = 'playing';
    settled = false;
    timeLeft = RUN_DURATION;
    score = 0;
    combo = 0;
    bestCombo = 0;
    lastComboMilestone = 0;
    lastDisplayedSecond = 20;
    targetLane = 1;
    shipX = 0;
    shipVelX = 0;
    shieldFlash = 0.5;
    shieldFlashColor = accentNum;
    shipPulse = 0.2;
    spawnTimer = 0.15;
    waveCount = 0;
    ship.group.position.set(0, 0.15, PLAYER_Z);
    ship.group.rotation.set(0, 0, 0);

    if (startGate) startGate.style.display = 'none';
    if (finishGate) finishGate.style.display = 'none';
    if (timerText) {
      timerText.textContent = '20s';
      timerText.style.color = '#f8fafc';
    }
    updateHud();
    playSfxTap();
  }

  function steerToLane(nextLane) {
    var clamped = Math.max(0, Math.min(2, nextLane));
    if (phase === 'ready') {
      targetLane = clamped;
      startRun();
      return;
    }
    if (phase !== 'playing') return;
    if (clamped !== targetLane) {
      targetLane = clamped;
      playSfxTap();
    }
  }

  function shiftLane(delta) {
    steerToLane(targetLane + delta);
  }

  function checkComboMilestone() {
    for (var i = COMBO_MILESTONES.length - 1; i >= 0; i -= 1) {
      var m = COMBO_MILESTONES[i];
      if (combo >= m && lastComboMilestone < m) {
        lastComboMilestone = m;
        var bannerText = m >= 12 ? 'OVERDRIVE!' : m >= 8 ? 'SUPER STREAK!' : m >= 5 ? 'COMBO FEVER!' : 'ON FIRE!';
        callComboBanner(combo, bannerText, accentCss);
        break;
      }
    }
  }

  function handlePickup(item) {
    var isOrb = item.kind === 'orb';
    var points = isOrb ? 3 : 1;
    var comboAdd = isOrb ? 2 : 1;

    score += points;
    combo += comboAdd;
    if (combo > bestCombo) bestCombo = combo;

    shieldFlash = isOrb ? 1.0 : 0.7;
    shieldFlashColor = isOrb ? 0xa78bfa : 0x38bdf8;
    shipPulse = isOrb ? 0.34 : 0.2;

    spawn3DBurst(pools, item.mesh.position.x, item.mesh.position.y, PLAYER_Z, isOrb ? 0xc084fc : 0xfde047, isOrb ? 10 : 6);
    playSfxCombo(combo);
    pulseComboPill();
    checkComboMilestone();

    if (scoreText) {
      callFloatingReward(isOrb ? '+3 ORB!' : '+1 ✦', {
        anchorEl: scoreText,
        color: isOrb ? '#ddd6fe' : '#fde68a'
      });
    }
    updateHud();
  }

  function handleAsteroidBounce(item) {
    combo = 0;
    lastComboMilestone = 0;
    shieldFlash = 1.0;
    shieldFlashColor = 0xf97316;
    shipPulse = -0.18;

    spawn3DBurst(pools, item.mesh.position.x, item.mesh.position.y, PLAYER_Z, 0xfb923c, 7);
    playSfxArcadeHit();
    callShake(stageWrap, 7, 260);
    if (comboPill) {
      callFloatingReward('DEFLECTED!', {
        anchorEl: comboPill,
        color: '#fdba74'
      });
    }
    updateHud();
  }

  function finishRun() {
    if (settled) return;
    settled = true;
    phase = 'finished';
    clearEntities();
    if (overdriveRim) overdriveRim.style.opacity = '0';

    var stardustGain = computePreviewStardust(score);
    var xpGain = score * 2;
    awardBonusStardust(stardustGain, xpGain);

    if (finalScoreEl) finalScoreEl.textContent = String(score);
    if (finalComboEl) finalComboEl.textContent = String(bestCombo);
    if (finalStardustEl) finalStardustEl.textContent = '+' + stardustGain;
    if (finalXpText) finalXpText.textContent = '+' + xpGain + ' XP';

    if (finishGate) finishGate.style.display = 'flex';
    refreshIcons(finishGate);

    playSfxChestOpen();
    callFireworks();

    if (finalRewardCard) {
      callFlyOrb(finalRewardCard, '#fbbf24', 6);
    }

    if (typeof session.onReward === 'function') {
      try {
        session.onReward({
          score: score,
          bestCombo: bestCombo,
          stardustEarned: stardustGain,
          xpEarned: xpGain,
          moduleId: moduleId
        });
      } catch (_) {}
    }

    showToast('+' + stardustGain + ' Stardust & +' + xpGain + ' XP banked!', 'success');
  }

  // Event listeners
  function bind(el, evt, fn, optsEvt) {
    if (!el) return;
    el.addEventListener(evt, fn, optsEvt || false);
    session.cleanupFns.push(function () {
      el.removeEventListener(evt, fn, optsEvt || false);
    });
  }

  bind(exitBtn, 'click', function () {
    playSfxTap();
    closeArcadeBlitz();
  });

  bind(backBtn, 'click', function () {
    playSfxTap();
    closeArcadeBlitz();
  });

  bind(launchBtn, 'click', function () {
    startRun();
  });

  bind(replayBtn, 'click', function () {
    startRun();
  });

  bind(leftBtn, 'click', function (e) {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    shiftLane(-1);
  });

  bind(rightBtn, 'click', function (e) {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    shiftLane(1);
  });

  function onPointerDown(e) {
    pointerStartX = e.clientX;
    pointerStartY = e.clientY;
    pointerMoved = false;
  }

  function onPointerMove(e) {
    if (pointerStartX === null) return;
    var dx = e.clientX - pointerStartX;
    var dy = e.clientY - pointerStartY;
    if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy) * 0.85) {
      pointerMoved = true;
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
      shiftLane(dx > 0 ? 1 : -1);
    }
  }

  function onPointerUp(e) {
    if (pointerStartX !== null && !pointerMoved && phase === 'playing') {
      var rect = canvas.getBoundingClientRect();
      var relX = rect.width > 0 ? (e.clientX - rect.left) / rect.width : 0.5;
      if (relX < 0.36) {
        steerToLane(0);
      } else if (relX > 0.64) {
        steerToLane(2);
      } else {
        steerToLane(1);
      }
    }
    pointerStartX = null;
    pointerStartY = null;
    pointerMoved = false;
  }

  function onPointerCancel() {
    pointerStartX = null;
    pointerStartY = null;
    pointerMoved = false;
  }

  bind(canvas, 'pointerdown', onPointerDown);
  bind(canvas, 'pointermove', onPointerMove);
  bind(canvas, 'pointerup', onPointerUp);
  bind(canvas, 'pointercancel', onPointerCancel);

  function onKeyDown(e) {
    var key = e.key || '';
    if (key === 'Escape') {
      closeArcadeBlitz();
      return;
    }
    if (phase === 'ready' && (key === ' ' || key === 'Enter')) {
      e.preventDefault();
      startRun();
      return;
    }
    if (phase === 'finished' && (key === ' ' || key === 'Enter')) {
      e.preventDefault();
      startRun();
      return;
    }
    if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
      e.preventDefault();
      shiftLane(-1);
    } else if (key === 'ArrowRight' || key === 'd' || key === 'D') {
      e.preventDefault();
      shiftLane(1);
    }
  }
  bind(window, 'keydown', onKeyDown);

  // Main 3D Simulation Loop
  lab.startLoop(function (dt, elapsed) {
    var reduced = isReducedMotion();
    var speed = phase === 'playing'
      ? BASE_SPEED + (MAX_SPEED - BASE_SPEED) * (1 - Math.max(0, timeLeft / RUN_DURATION))
      : 10.5;

    // Scroll runway texture + chevrons + warp gates
    if (runway.holoTex && !reduced) {
      runway.holoTex.offset.y += dt * speed * 0.22;
    }
    var motionScale = reduced ? 0.25 : 1;
    for (var ch = 0; ch < runway.chevrons.length; ch += 1) {
      var bar = runway.chevrons[ch];
      bar.position.z += dt * speed * motionScale;
      if (bar.position.z > 14) bar.position.z -= 70.2;
    }
    for (var g = 0; g < runway.gates.length; g += 1) {
      var gate = runway.gates[g];
      gate.position.z += dt * speed * motionScale;
      if (gate.position.z > 15) gate.position.z -= 71.4;
    }

    // Spring-damped starfighter lateral steering & banking
    var targetX = LANE_POSITIONS[targetLane];
    var dx = targetX - shipX;
    if (reduced) {
      shipX = targetX;
      shipVelX = 0;
    } else {
      shipVelX += dx * 98 * dt;
      shipVelX *= Math.pow(0.012, dt);
      shipX += shipVelX * dt;
    }
    var hoverY = reduced ? 0.15 : 0.15 + Math.sin(elapsed * 4.4) * 0.08;
    ship.group.position.set(shipX, hoverY, PLAYER_Z);
    ship.group.rotation.z = reduced ? 0 : Math.max(-0.55, Math.min(0.55, -shipVelX * 0.068));
    ship.group.rotation.x = reduced ? 0 : Math.sin(elapsed * 3.1) * 0.035;

    // Ship pickup/deflect pulse & shield glow decay
    if (shipPulse > 0.001 || shipPulse < -0.001) {
      shipPulse *= Math.pow(0.01, dt);
      var sScale = 1 + shipPulse;
      ship.group.scale.set(sScale, sScale, sScale);
    } else {
      ship.group.scale.set(1, 1, 1);
    }

    if (shieldFlash > 0.005) {
      shieldFlash = Math.max(0, shieldFlash - dt * 2.4);
      ship.shieldMat.color.setHex(shieldFlashColor);
      ship.shieldMat.opacity = shieldFlash * 0.48;
      ship.shieldRingMat.color.setHex(shieldFlashColor);
      ship.shieldRingMat.opacity = 0.24 + shieldFlash * 0.65;
    } else {
      ship.shieldMat.opacity = 0;
      ship.shieldRingMat.color.setHex(accentNum);
      ship.shieldRingMat.opacity = 0.22;
    }

    // Flickering additive thruster flames
    var flameBoost = phase === 'playing' ? 1 + (getComboMultiplier(combo) - 1) * 0.14 : 0.78;
    var flick = reduced ? 1 : (0.88 + Math.sin(elapsed * 46) * 0.14);
    ship.flameLeft.scale.set(1.18 * flameBoost, 1.18 * flameBoost * flick, 1);
    ship.flameRight.scale.set(1.18 * flameBoost, 1.18 * flameBoost * (reduced ? 1 : 0.9 + Math.cos(elapsed * 42) * 0.14), 1);
    ship.flameCore.scale.set(0.9 * flameBoost, 0.9 * flameBoost * flick, 1);

    // Subtle camera follow & Overdrive FOV feel
    lab.camera.position.x += (shipX * 0.24 - lab.camera.position.x) * Math.min(1, dt * 7);
    var targetFov = phase === 'playing' && !reduced
      ? 58 + (getComboMultiplier(combo) - 1) * 1.6
      : 58;
    if (Math.abs(lab.camera.fov - targetFov) > 0.08) {
      lab.camera.fov += (targetFov - lab.camera.fov) * Math.min(1, dt * 4);
      lab.camera.updateProjectionMatrix();
    }

    // Gameplay countdown & wave spawning
    if (phase === 'playing') {
      timeLeft -= dt;
      if (timeLeft <= 0) {
        timeLeft = 0;
        updateHud();
        finishRun();
        return;
      }

      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnWave();
        var progress = 1 - Math.max(0, timeLeft / RUN_DURATION);
        spawnTimer = Math.max(0.46, 0.92 - progress * 0.36);
      }

      // Advance crystals
      for (var c = 0; c < pools.crystals.length; c += 1) {
        var cr = pools.crystals[c];
        if (!cr.active) continue;
        var crPrevZ = cr.z;
        cr.z += dt * speed;
        cr.mesh.position.z = cr.z;
        cr.mesh.position.y = 0.28 + Math.sin(elapsed * 5 + cr.phase) * 0.1;
        cr.spinMesh.rotation.y += dt * 3.1;
        if (crPrevZ <= PLAYER_Z + 1.15 && cr.z >= PLAYER_Z - 1.15 && Math.abs(cr.mesh.position.x - shipX) < 1.18) {
          cr.active = false;
          cr.mesh.visible = false;
          handlePickup(cr);
        } else if (cr.z > DESPAWN_Z) {
          cr.active = false;
          cr.mesh.visible = false;
        }
      }

      // Advance Supernova orbs
      for (var o = 0; o < pools.orbs.length; o += 1) {
        var ob = pools.orbs[o];
        if (!ob.active) continue;
        var obPrevZ = ob.z;
        ob.z += dt * speed;
        ob.mesh.position.z = ob.z;
        ob.mesh.position.y = 0.36 + Math.sin(elapsed * 4.5 + ob.phase) * 0.12;
        ob.spinMesh.rotation.z += dt * 3.8;
        ob.spinMesh.rotation.y += dt * 2.2;
        if (obPrevZ <= PLAYER_Z + 1.25 && ob.z >= PLAYER_Z - 1.25 && Math.abs(ob.mesh.position.x - shipX) < 1.25) {
          ob.active = false;
          ob.mesh.visible = false;
          handlePickup(ob);
        } else if (ob.z > DESPAWN_Z) {
          ob.active = false;
          ob.mesh.visible = false;
        }
      }

      // Advance Magma asteroids
      for (var a = 0; a < pools.asteroids.length; a += 1) {
        var as = pools.asteroids[a];
        if (!as.active) continue;
        var asPrevZ = as.z;
        as.z += dt * speed;
        as.mesh.position.z = as.z;
        as.spinMesh.rotation.x += dt * as.spinX;
        as.spinMesh.rotation.y += dt * as.spinY;
        if (asPrevZ <= PLAYER_Z + 0.98 && as.z >= PLAYER_Z - 0.98 && Math.abs(as.mesh.position.x - shipX) < 0.96) {
          as.active = false;
          as.mesh.visible = false;
          handleAsteroidBounce(as);
        } else if (as.z > DESPAWN_Z) {
          as.active = false;
          as.mesh.visible = false;
        }
      }

      updateHud();
    }

    // Advance 3D pickup/deflect burst particles
    for (var b = 0; b < pools.bursts.length; b += 1) {
      var pt = pools.bursts[b];
      if (!pt.active) continue;
      pt.life += dt;
      if (pt.life >= pt.maxLife) {
        pt.active = false;
        pt.mesh.visible = false;
        continue;
      }
      var k = 1 - pt.life / pt.maxLife;
      pt.mesh.position.x += pt.vx * dt;
      pt.mesh.position.y += pt.vy * dt;
      pt.mesh.position.z += pt.vz * dt;
      pt.mesh.rotation.x += dt * 7;
      pt.mesh.rotation.y += dt * 5;
      pt.mesh.scale.set(k, k, k);
      pt.mat.opacity = k;
    }
  });

  updateHud();
  return session;
}
