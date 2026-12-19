import * as THREE from 'three';

var _envCache = new WeakMap();
var _glowTexCache = new Map();
var _procTexCache = new Map();

function normalizeHex(hex, fallback) {
  var c = new THREE.Color(hex !== undefined && hex !== null ? hex : fallback);
  return {
    color: c,
    hexStr: '#' + c.getHexString(),
    r: Math.round(c.r * 255),
    g: Math.round(c.g * 255),
    b: Math.round(c.b * 255)
  };
}

function rgbaStr(r, g, b, a) {
  return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
}

function mixByte(a, b, t) {
  return Math.round(a + (b - a) * t);
}

function seededRand(seed) {
  var s = seed >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function markShared(tex) {
  if (!tex) return tex;
  tex.userData = tex.userData || {};
  tex.userData.sharedCache = true;
  return tex;
}

function disposeObjectResources(obj) {
  if (obj.geometry && typeof obj.geometry.dispose === 'function') {
    obj.geometry.dispose();
  }
  if (obj.material) {
    if (Array.isArray(obj.material)) {
      for (var i = 0; i < obj.material.length; i++) {
        if (obj.material[i] && typeof obj.material[i].dispose === 'function') {
          obj.material[i].dispose();
        }
      }
    } else if (typeof obj.material.dispose === 'function') {
      obj.material.dispose();
    }
  }
}

/**
 * Builds and caches a lightweight Unity-style studio/cosmic PMREM environment map
 * for physically-based metallic/glossy reflections with zero leak on dispose.
 */
export function createStudioEnvironment(renderer) {
  if (
    !renderer ||
    !renderer.isWebGLRenderer ||
    typeof THREE.PMREMGenerator !== 'function'
  ) {
    return {
      texture: null,
      dispose: function () {}
    };
  }

  var existing = _envCache.get(renderer);
  if (existing && existing.texture) {
    existing.refs += 1;
    var releasedCached = false;
    return {
      texture: existing.texture,
      dispose: function () {
        if (releasedCached) return;
        releasedCached = true;
        existing.refs -= 1;
        if (existing.refs <= 0) {
          try {
            existing.target.dispose();
          } catch (_) {}
          _envCache.delete(renderer);
        }
      }
    };
  }

  var pmrem = null;
  var envScene = null;
  var target = null;

  try {
    envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x060a18);

    // Enclosing cosmic studio shell (BackSide)
    var shell = new THREE.Mesh(
      new THREE.SphereGeometry(20, 16, 12),
      new THREE.MeshBasicMaterial({
        color: 0x0b1228,
        side: THREE.BackSide
      })
    );
    envScene.add(shell);

    // Deep dark cosmic floor hemisphere for grounded lower-edge reflections
    var floorHemi = new THREE.Mesh(
      new THREE.SphereGeometry(18, 16, 10, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48),
      new THREE.MeshBasicMaterial({
        color: 0x050814,
        side: THREE.BackSide
      })
    );
    envScene.add(floorHemi);

    // Overhead warm key softbox panel
    var keyBox = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.MeshBasicMaterial({
        color: 0xfff6e5,
        side: THREE.DoubleSide
      })
    );
    keyBox.position.set(2, 11, 3);
    keyBox.lookAt(0, 0, 0);
    envScene.add(keyBox);

    // Cool cyan side light strip
    var cyanStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 13),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        side: THREE.DoubleSide
      })
    );
    cyanStrip.position.set(-10, 2.5, 4);
    cyanStrip.lookAt(0, 0, 0);
    envScene.add(cyanStrip);

    // Violet rim light strip
    var violetRim = new THREE.Mesh(
      new THREE.PlaneGeometry(11, 3.2),
      new THREE.MeshBasicMaterial({
        color: 0xa78bfa,
        side: THREE.DoubleSide
      })
    );
    violetRim.position.set(-3, 5, -10);
    violetRim.lookAt(0, 0, 0);
    envScene.add(violetRim);

    // Soft amber fill accent
    var amberFill = new THREE.Mesh(
      new THREE.PlaneGeometry(5.5, 4.5),
      new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        side: THREE.DoubleSide
      })
    );
    amberFill.position.set(10, 1.5, -4);
    amberFill.lookAt(0, 0, 0);
    envScene.add(amberFill);

    pmrem = new THREE.PMREMGenerator(renderer);
    target = pmrem.fromScene(envScene, 0.04);
    var tex = markShared(target.texture);

    var entry = { target: target, texture: tex, refs: 1 };
    _envCache.set(renderer, entry);

    // Immediately clean up temporary envScene & PMREMGenerator
    envScene.traverse(disposeObjectResources);
    envScene.clear();
    envScene = null;
    pmrem.dispose();
    pmrem = null;

    var released = false;
    return {
      texture: tex,
      dispose: function () {
        if (released) return;
        released = true;
        entry.refs -= 1;
        if (entry.refs <= 0) {
          try {
            entry.target.dispose();
          } catch (_) {}
          _envCache.delete(renderer);
        }
      }
    };
  } catch (_) {
    if (envScene) {
      try {
        envScene.traverse(disposeObjectResources);
        envScene.clear();
      } catch (__) {}
    }
    if (pmrem) {
      try {
        pmrem.dispose();
      } catch (__) {}
    }
    if (target) {
      try {
        target.dispose();
      } catch (__) {}
    }
    return {
      texture: null,
      dispose: function () {}
    };
  }
}

function getGlowTexture(colorInfo) {
  var key = colorInfo.hexStr;
  if (_glowTexCache.has(key)) {
    return _glowTexCache.get(key);
  }
  if (typeof document === 'undefined') return null;

  var size = 128;
  var canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  var ctx = canvas.getContext('2d');
  if (!ctx) return null;

  var cx = size * 0.5;
  var cy = size * 0.5;
  var grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, cx);
  var r = colorInfo.r;
  var g = colorInfo.g;
  var b = colorInfo.b;

  grad.addColorStop(0.0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.14, rgbaStr(mixByte(r, 255, 0.72), mixByte(g, 255, 0.72), mixByte(b, 255, 0.72), 0.92));
  grad.addColorStop(0.36, rgbaStr(r, g, b, 0.55));
  grad.addColorStop(0.68, rgbaStr(r, g, b, 0.16));
  grad.addColorStop(1.0, rgbaStr(r, g, b, 0));

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  var tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  if (THREE.sRGBEncoding !== undefined) {
    tex.encoding = THREE.sRGBEncoding;
  }
  markShared(tex);
  _glowTexCache.set(key, tex);
  return tex;
}

/**
 * Creates an additive volumetric glow halo sprite with a cached 128x128 radial
 * CanvasTexture. Marks userData for graceful Canvas2D Safe 3D fallback rendering.
 */
export function createGlowSprite(colorHex, scale, opacity) {
  var cHex = colorHex !== undefined ? colorHex : 0x38bdf8;
  var s = scale !== undefined ? scale : 2.5;
  var op = opacity !== undefined ? opacity : 0.55;
  var cInfo = normalizeHex(cHex, 0x38bdf8);
  var map = getGlowTexture(cInfo);

  var mat = new THREE.SpriteMaterial({
    map: map,
    color: 0xffffff,
    transparent: true,
    opacity: op,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false
  });

  var sprite = new THREE.Sprite(mat);
  sprite.scale.set(s, s, 1);
  sprite.userData.isGlowSprite = true;
  sprite.userData.glowColor = cHex;
  sprite.userData.glowOpacity = op;
  return sprite;
}

function drawPlanetBanded(ctx, size, accent, secondary) {
  var rand = seededRand(104729);
  var baseGrad = ctx.createLinearGradient(0, 0, 0, size);
  baseGrad.addColorStop(0.0, rgbaStr(mixByte(secondary.r, 12, 0.65), mixByte(secondary.g, 18, 0.65), mixByte(secondary.b, 38, 0.65), 1));
  baseGrad.addColorStop(0.2, rgbaStr(mixByte(accent.r, 24, 0.35), mixByte(accent.g, 36, 0.35), mixByte(accent.b, 68, 0.35), 1));
  baseGrad.addColorStop(0.5, rgbaStr(mixByte(accent.r, 240, 0.25), mixByte(accent.g, 245, 0.25), mixByte(accent.b, 255, 0.25), 1));
  baseGrad.addColorStop(0.8, rgbaStr(mixByte(secondary.r, 32, 0.25), mixByte(secondary.g, 28, 0.25), mixByte(secondary.b, 64, 0.25), 1));
  baseGrad.addColorStop(1.0, rgbaStr(mixByte(secondary.r, 10, 0.72), mixByte(secondary.g, 14, 0.72), mixByte(secondary.b, 32, 0.72), 1));
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  // Layered wavy atmospheric bands
  var bandCount = 26;
  for (var i = 0; i < bandCount; i++) {
    var y = (i / bandCount) * size;
    var h = 5 + rand() * 14;
    var mixT = rand();
    var br = mixByte(accent.r, secondary.r, mixT);
    var bg = mixByte(accent.g, secondary.g, mixT);
    var bb = mixByte(accent.b, secondary.b, mixT);
    var bright = rand() > 0.55 ? 0.38 : -0.32;
    if (bright > 0) {
      br = mixByte(br, 255, bright);
      bg = mixByte(bg, 255, bright);
      bb = mixByte(bb, 255, bright);
    } else {
      br = mixByte(br, 14, -bright);
      bg = mixByte(bg, 18, -bright);
      bb = mixByte(bb, 38, -bright);
    }
    var alpha = 0.24 + rand() * 0.42;
    var amp = 2 + rand() * 4.5;
    var phase = rand() * Math.PI * 2;
    var freq = (1 + Math.floor(rand() * 3)) * ((Math.PI * 2) / size);

    ctx.fillStyle = rgbaStr(br, bg, bb, alpha);
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (var x = 0; x <= size; x += 8) {
      ctx.lineTo(x, y + Math.sin(x * freq + phase) * amp);
    }
    for (var xb = size; xb >= 0; xb -= 8) {
      ctx.lineTo(xb, y + h + Math.sin(xb * freq + phase + 0.4) * amp);
    }
    ctx.closePath();
    ctx.fill();
  }

  // Swirling storm ovals
  for (var s = 0; s < 5; s++) {
    var sx = 24 + rand() * (size - 48);
    var sy = 44 + rand() * (size - 88);
    var rx = 14 + rand() * 20;
    var ry = 6 + rand() * 8;
    var sGrad = ctx.createRadialGradient(sx, sy, 1, sx, sy, rx);
    sGrad.addColorStop(0.0, rgbaStr(255, 244, 224, 0.55));
    sGrad.addColorStop(0.45, rgbaStr(mixByte(accent.r, 255, 0.35), mixByte(accent.g, 200, 0.35), mixByte(accent.b, 140, 0.35), 0.42));
    sGrad.addColorStop(1.0, rgbaStr(secondary.r, secondary.g, secondary.b, 0));
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(1, ry / rx);
    ctx.fillStyle = sGrad;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Subtle polar darkening
  var northPole = ctx.createLinearGradient(0, 0, 0, size * 0.2);
  northPole.addColorStop(0, 'rgba(6,10,24,0.68)');
  northPole.addColorStop(1, 'rgba(6,10,24,0)');
  ctx.fillStyle = northPole;
  ctx.fillRect(0, 0, size, size * 0.2);

  var southPole = ctx.createLinearGradient(0, size * 0.8, 0, size);
  southPole.addColorStop(0, 'rgba(6,10,24,0)');
  southPole.addColorStop(1, 'rgba(6,10,24,0.68)');
  ctx.fillStyle = southPole;
  ctx.fillRect(0, size * 0.8, size, size * 0.2);

  // Micro grain
  for (var g = 0; g < 260; g++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(6,10,24,0.06)';
    ctx.fillRect(rand() * size, rand() * size, 2, 1);
  }
}

function drawPlanetCyber(ctx, size, accent, secondary) {
  var rand = seededRand(208391);
  ctx.fillStyle = '#070d1f';
  ctx.fillRect(0, 0, size, size);

  // Metallic plate backdrop
  var plate = 32;
  for (var py = 0; py < size; py += plate) {
    for (var px = 0; px < size; px += plate) {
      var tone = 12 + Math.floor(rand() * 18);
      ctx.fillStyle = rgbaStr(tone, tone + 8, tone + 28, 0.9);
      ctx.fillRect(px + 1, py + 1, plate - 2, plate - 2);
      ctx.strokeStyle = 'rgba(148,163,184,0.12)';
      ctx.lineWidth = 1;
      ctx.strokeRect(px + 0.5, py + 0.5, plate - 1, plate - 1);
    }
  }

  // Hexagonal panel seams
  var hexR = 22;
  var hexH = Math.sqrt(3) * hexR;
  ctx.strokeStyle = rgbaStr(accent.r, accent.g, accent.b, 0.16);
  ctx.lineWidth = 1;
  for (var row = -1; row < size / hexH + 2; row++) {
    for (var col = -1; col < size / (hexR * 1.5) + 2; col++) {
      var cx = col * hexR * 1.5;
      var cy = row * hexH + (col % 2 === 0 ? 0 : hexH * 0.5);
      ctx.beginPath();
      for (var k = 0; k < 6; k++) {
        var ang = (k * Math.PI) / 3;
        var hx = cx + Math.cos(ang) * (hexR - 2);
        var hy = cy + Math.sin(ang) * (hexR - 2);
        if (k === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }

  // Glowing data avenues (horizontal + vertical circuit traces)
  for (var t = 0; t < 18; t++) {
    var horiz = rand() > 0.42;
    var useSec = rand() > 0.62;
    var c = useSec ? secondary : accent;
    var pos = Math.floor(rand() * 16) * 16 + 8;
    var start = Math.floor(rand() * 8) * 16;
    var len = 48 + Math.floor(rand() * 12) * 16;

    ctx.strokeStyle = rgbaStr(c.r, c.g, c.b, 0.25);
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    if (horiz) {
      ctx.moveTo(start, pos);
      ctx.lineTo(start + len, pos);
    } else {
      ctx.moveTo(pos, start);
      ctx.lineTo(pos, start + len);
    }
    ctx.stroke();

    ctx.strokeStyle = rgbaStr(mixByte(c.r, 255, 0.45), mixByte(c.g, 255, 0.45), mixByte(c.b, 255, 0.45), 0.78);
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  // Lit node clusters
  for (var n = 0; n < 36; n++) {
    var nx = Math.floor(rand() * 16) * 16 + 8;
    var ny = Math.floor(rand() * 16) * 16 + 8;
    var nc = rand() > 0.45 ? accent : secondary;
    var nr = 2 + rand() * 3.5;
    var ng = ctx.createRadialGradient(nx, ny, 0.4, nx, ny, nr * 2.4);
    ng.addColorStop(0, rgbaStr(255, 255, 255, 0.95));
    ng.addColorStop(0.35, rgbaStr(nc.r, nc.g, nc.b, 0.75));
    ng.addColorStop(1, rgbaStr(nc.r, nc.g, nc.b, 0));
    ctx.fillStyle = ng;
    ctx.beginPath();
    ctx.arc(nx, ny, nr * 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawPlanetCrater(ctx, size, accent, secondary) {
  var rand = seededRand(312553);
  var grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0.0, rgbaStr(mixByte(secondary.r, 52, 0.65), mixByte(secondary.g, 56, 0.65), mixByte(secondary.b, 72, 0.65), 1));
  grad.addColorStop(0.5, rgbaStr(mixByte(accent.r, 92, 0.62), mixByte(accent.g, 84, 0.62), mixByte(accent.b, 78, 0.62), 1));
  grad.addColorStop(1.0, rgbaStr(mixByte(secondary.r, 42, 0.7), mixByte(secondary.g, 46, 0.7), mixByte(secondary.b, 62, 0.7), 1));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle strata lines
  for (var st = 0; st < 22; st++) {
    var sy = rand() * size;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,248,235,0.06)' : 'rgba(15,23,42,0.12)';
    ctx.fillRect(0, sy, size, 2 + rand() * 5);
  }

  // Terrain noise speckles
  for (var d = 0; d < 650; d++) {
    var bright = rand() > 0.5;
    ctx.fillStyle = bright ? 'rgba(248,250,252,0.08)' : 'rgba(15,23,42,0.14)';
    var sz = 1 + rand() * 3;
    ctx.fillRect(rand() * size, rand() * size, sz, sz);
  }

  // Impact craters with shadowed bowls & bright rims
  var craters = 24;
  for (var i = 0; i < craters; i++) {
    var cx = rand() * size;
    var cy = rand() * size;
    var cr = 5 + rand() * 20;

    // Bright ejecta rim (bottom-right lit)
    var rimGrad = ctx.createRadialGradient(cx + cr * 0.25, cy + cr * 0.25, cr * 0.62, cx, cy, cr * 1.18);
    rimGrad.addColorStop(0.0, 'rgba(255,255,255,0)');
    rimGrad.addColorStop(0.7, 'rgba(241,245,249,0.28)');
    rimGrad.addColorStop(1.0, 'rgba(241,245,249,0)');
    ctx.fillStyle = rimGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, cr * 1.18, 0, Math.PI * 2);
    ctx.fill();

    // Shadowed bowl
    var bowlGrad = ctx.createRadialGradient(cx - cr * 0.28, cy - cr * 0.28, cr * 0.1, cx, cy, cr);
    bowlGrad.addColorStop(0.0, 'rgba(15,23,42,0.62)');
    bowlGrad.addColorStop(0.75, 'rgba(30,41,59,0.34)');
    bowlGrad.addColorStop(1.0, 'rgba(255,255,255,0.12)');
    ctx.fillStyle = bowlGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBrushedMetal(ctx, size, accent, secondary) {
  var rand = seededRand(419017);
  var grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0.0, rgbaStr(mixByte(accent.r, 110, 0.72), mixByte(accent.g, 122, 0.72), mixByte(accent.b, 142, 0.72), 1));
  grad.addColorStop(0.48, rgbaStr(mixByte(secondary.r, 168, 0.76), mixByte(secondary.g, 178, 0.76), mixByte(secondary.b, 194, 0.76), 1));
  grad.addColorStop(1.0, rgbaStr(mixByte(accent.r, 94, 0.74), mixByte(accent.g, 108, 0.74), mixByte(accent.b, 130, 0.74), 1));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Horizontal anodized brushed streaks
  for (var i = 0; i < 420; i++) {
    var y = rand() * size;
    var alpha = 0.03 + rand() * 0.08;
    ctx.fillStyle = rand() > 0.45 ? rgbaStr(255, 255, 255, alpha) : rgbaStr(15, 23, 42, alpha * 1.15);
    ctx.fillRect(0, y, size, rand() > 0.75 ? 1.5 : 1);
  }

  // Panel bevel seams
  var seams = [64, 128, 192];
  for (var s = 0; s < seams.length; s++) {
    var p = seams[s];
    ctx.fillStyle = 'rgba(15,23,42,0.42)';
    ctx.fillRect(0, p, size, 1.5);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(0, p + 1.5, size, 1);

    if (s === 1) {
      ctx.fillStyle = 'rgba(15,23,42,0.38)';
      ctx.fillRect(p, 0, 1.5, size);
      ctx.fillStyle = 'rgba(255,255,255,0.2)';
      ctx.fillRect(p + 1.5, 0, 1, size);
    }
  }

  // Micro rivets near seams
  var rivetCoords = [
    [14, 14], [114, 14], [142, 14], [242, 14],
    [14, 52], [114, 52], [142, 52], [242, 52],
    [14, 78], [114, 78], [142, 78], [242, 78],
    [14, 116], [114, 116], [142, 116], [242, 116],
    [14, 142], [114, 142], [142, 142], [242, 142],
    [14, 180], [114, 180], [142, 180], [242, 180],
    [14, 206], [114, 206], [142, 206], [242, 206],
    [14, 242], [114, 242], [142, 242], [242, 242]
  ];
  for (var r = 0; r < rivetCoords.length; r++) {
    var rx = rivetCoords[r][0];
    var ry = rivetCoords[r][1];
    ctx.fillStyle = 'rgba(15,23,42,0.45)';
    ctx.beginPath();
    ctx.arc(rx, ry, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(248,250,252,0.5)';
    ctx.beginPath();
    ctx.arc(rx - 0.6, ry - 0.6, 1.0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawNebulaDome(ctx, size, accent, secondary) {
  var rand = seededRand(524287);
  var skyGrad = ctx.createLinearGradient(0, 0, 0, size);
  skyGrad.addColorStop(0.0, '#040614');
  skyGrad.addColorStop(0.42, '#080e26');
  skyGrad.addColorStop(0.75, '#0b122e');
  skyGrad.addColorStop(1.0, '#040712');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, size, size);

  // Soft multi-colored nebula wisps (accent, secondary, subtle warm amber contrast)
  var puffs = [
    { x: size * 0.24, y: size * 0.34, r: 92, c: accent, a: 0.22 },
    { x: size * 0.72, y: size * 0.38, r: 105, c: secondary, a: 0.2 },
    { x: size * 0.52, y: size * 0.62, r: 84, c: { r: 245, g: 158, b: 11 }, a: 0.08 },
    { x: size * 0.16, y: size * 0.68, r: 78, c: secondary, a: 0.16 },
    { x: size * 0.84, y: size * 0.26, r: 76, c: accent, a: 0.15 }
  ];
  for (var p = 0; p < puffs.length; p++) {
    var pf = puffs[p];
    var ng = ctx.createRadialGradient(pf.x, pf.y, 4, pf.x, pf.y, pf.r);
    ng.addColorStop(0.0, rgbaStr(pf.c.r, pf.c.g, pf.c.b, pf.a));
    ng.addColorStop(0.55, rgbaStr(pf.c.r, pf.c.g, pf.c.b, pf.a * 0.35));
    ng.addColorStop(1.0, rgbaStr(pf.c.r, pf.c.g, pf.c.b, 0));
    ctx.fillStyle = ng;
    ctx.fillRect(0, 0, size, size);
  }

  // Pinpoint star clusters
  for (var s = 0; s < 170; s++) {
    var sx = rand() * size;
    var sy = rand() * size;
    var sr = rand() > 0.92 ? 1.5 : 0.65 + rand() * 0.55;
    var sa = 0.28 + rand() * 0.72;
    var tint = rand();
    if (tint < 0.18) {
      ctx.fillStyle = rgbaStr(mixByte(accent.r, 255, 0.55), mixByte(accent.g, 255, 0.55), mixByte(accent.b, 255, 0.55), sa);
    } else if (tint < 0.3) {
      ctx.fillStyle = rgbaStr(255, 232, 185, sa);
    } else if (tint < 0.42) {
      ctx.fillStyle = rgbaStr(mixByte(secondary.r, 255, 0.6), mixByte(secondary.g, 255, 0.6), mixByte(secondary.b, 255, 0.6), sa);
    } else {
      ctx.fillStyle = rgbaStr(248, 250, 252, sa);
    }
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHoloGrid(ctx, size, accent, secondary) {
  ctx.fillStyle = '#050b1c';
  ctx.fillRect(0, 0, size, size);

  var step = 32;
  var sub = 8;

  // Sub-grid fine lines
  ctx.strokeStyle = rgbaStr(secondary.r, secondary.g, secondary.b, 0.12);
  ctx.lineWidth = 0.75;
  for (var i = 0; i <= size; i += sub) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  // Primary tactical coordinate lines
  ctx.strokeStyle = rgbaStr(accent.r, accent.g, accent.b, 0.45);
  ctx.lineWidth = 1.4;
  for (var j = 0; j <= size; j += step) {
    ctx.beginPath();
    ctx.moveTo(j, 0);
    ctx.lineTo(j, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, j);
    ctx.lineTo(size, j);
    ctx.stroke();
  }

  // Glowing cross ticks at intersections
  ctx.strokeStyle = rgbaStr(mixByte(accent.r, 255, 0.65), mixByte(accent.g, 255, 0.65), mixByte(accent.b, 255, 0.65), 0.9);
  ctx.lineWidth = 1.6;
  for (var gx = 0; gx <= size; gx += step) {
    for (var gy = 0; gy <= size; gy += step) {
      ctx.beginPath();
      ctx.moveTo(gx - 4, gy);
      ctx.lineTo(gx + 4, gy);
      ctx.moveTo(gx, gy - 4);
      ctx.lineTo(gx, gy + 4);
      ctx.stroke();
    }
  }

  // Subtle radial glow + edge vignette
  var rGrad = ctx.createRadialGradient(size * 0.5, size * 0.5, size * 0.08, size * 0.5, size * 0.5, size * 0.56);
  rGrad.addColorStop(0.0, rgbaStr(accent.r, accent.g, accent.b, 0.14));
  rGrad.addColorStop(0.7, 'rgba(5,11,28,0)');
  rGrad.addColorStop(1.0, 'rgba(5,11,28,0.52)');
  ctx.fillStyle = rGrad;
  ctx.fillRect(0, 0, size, size);
}

/**
 * Generates and caches a crisp 256x256 procedural CanvasTexture for 3D surfaces.
 * Styles: 'planet-banded', 'planet-cyber', 'planet-crater', 'brushed-metal',
 * 'nebula-dome', 'holo-grid'.
 */
export function createProceduralTexture(style, accentHex, secondaryHex) {
  var st = style || 'planet-banded';
  var accent = normalizeHex(accentHex, 0x38bdf8);
  var secondary = normalizeHex(secondaryHex, 0xa78bfa);
  var key = st + '|' + accent.hexStr + '|' + secondary.hexStr;

  if (_procTexCache.has(key)) {
    return _procTexCache.get(key);
  }
  if (typeof document === 'undefined') return null;

  var size = 256;
  var canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  var ctx = canvas.getContext('2d');
  if (!ctx) return null;

  if (st === 'planet-cyber') {
    drawPlanetCyber(ctx, size, accent, secondary);
  } else if (st === 'planet-crater') {
    drawPlanetCrater(ctx, size, accent, secondary);
  } else if (st === 'brushed-metal') {
    drawBrushedMetal(ctx, size, accent, secondary);
  } else if (st === 'nebula-dome') {
    drawNebulaDome(ctx, size, accent, secondary);
  } else if (st === 'holo-grid') {
    drawHoloGrid(ctx, size, accent, secondary);
  } else {
    drawPlanetBanded(ctx, size, accent, secondary);
  }

  var tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  if (THREE.sRGBEncoding !== undefined) {
    tex.encoding = THREE.sRGBEncoding;
  }
  tex.needsUpdate = true;
  markShared(tex);
  _procTexCache.set(key, tex);
  return tex;
}

/**
 * Creates an inverted cosmic nebula backdrop dome mesh with depthWrite disabled
 * and fog disabled so WebGL scenes feel richly framed in deep space.
 */
export function createCosmicBackdropDome(accentHex, secondaryHex) {
  var aHex = accentHex !== undefined ? accentHex : 0x38bdf8;
  var sHex = secondaryHex !== undefined ? secondaryHex : 0xa78bfa;
  var tex = createProceduralTexture('nebula-dome', aHex, sHex);
  var geo = new THREE.SphereGeometry(62, 24, 16);
  var mat = new THREE.MeshBasicMaterial({
    map: tex,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false
  });
  var mesh = new THREE.Mesh(geo, mat);
  mesh.userData.isBackdropDome = true;
  mesh.renderOrder = -10;
  return mesh;
}
