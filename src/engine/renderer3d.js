import * as THREE from 'three';
import { PlatformBridge } from './platformBridge.js';
import { createStudioEnvironment, createCosmicBackdropDome } from './pbrEngine.js';

function isMotionReduced() {
  if (typeof document !== 'undefined' && document.documentElement && document.documentElement.classList.contains('reduce-motion')) {
    return true;
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) {}
  }
  return false;
}

let _webglSupported = null;

/**
 * Resets the cached WebGL availability probe so the next check re-evaluates
 * hardware capabilities (useful after toggling Safe 3D mode in settings).
 */
export function resetRendererProbe() {
  _webglSupported = null;
}

/**
 * Probes whether hardware WebGL rendering should be used.
 * Respects PlatformBridge.isSafe3DForced() immediately without requiring a restart.
 */
export function isWebGLAvailable() {
  if (
    PlatformBridge &&
    typeof PlatformBridge.isSafe3DForced === 'function' &&
    PlatformBridge.isSafe3DForced()
  ) {
    return false;
  }
  if (_webglSupported !== null) return _webglSupported;
  try {
    const testCanvas = document.createElement('canvas');
    const gl =
      testCanvas.getContext('webgl2') ||
      testCanvas.getContext('webgl') ||
      testCanvas.getContext('experimental-webgl');
    _webglSupported = !!(
      typeof window !== 'undefined' &&
      window.WebGLRenderingContext &&
      gl
    );
    if (gl) {
      const loseExt = gl.getExtension('WEBGL_lose_context');
      if (loseExt) loseExt.loseContext();
    }
  } catch (_) {
    _webglSupported = false;
  }
  return _webglSupported;
}

/**
 * High-speed Canvas2D software 3D renderer with Painter's algorithm depth sorting,
 * near-plane segment clipping, 3-point specular lighting, and full support for
 * Points, LineSegments (including GridHelper vertexColors), Line/ArrowHelper,
 * SphereGeometry, TorusGeometry, and general triangle meshes.
 */
function createCanvas2DRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  let width = canvas.clientWidth || 360;
  let height = canvas.clientHeight || 280;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Pre-allocated scratch math objects (zero per-frame allocations)
  const keyLight = new THREE.Vector3(0.48, 0.8, 0.36).normalize();
  const rimLight = new THREE.Vector3(-0.62, 0.42, -0.66).normalize();
  const tmpV = new THREE.Vector3();
  const tmpA = new THREE.Vector3();
  const tmpB = new THREE.Vector3();
  const tmpC = new THREE.Vector3();
  const csA = new THREE.Vector3();
  const csB = new THREE.Vector3();
  const ndcTmp = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  const fN = new THREE.Vector3();
  const cen = new THREE.Vector3();
  const camP = new THREE.Vector3();
  const vDir = new THREE.Vector3();
  const halfVec = new THREE.Vector3();
  const dPos = new THREE.Vector3();
  const dQuat = new THREE.Quaternion();
  const dScl = new THREE.Vector3();
  const fallbackColor = new THREE.Color(0x94a3b8);
  const vertColor = new THREE.Color();
  const glowColorTmp = new THREE.Color();

  const NEAR_CLIP = -0.14;

  function clampByte(n) {
    if (n <= 0) return 0;
    if (n >= 255) return 255;
    return Math.round(n);
  }

  function rgba(col, shade, em, emI, alpha, spec, rimAmt) {
    const er = em ? em.r * (emI || 0) : 0;
    const eg = em ? em.g * (emI || 0) : 0;
    const eb = em ? em.b * (emI || 0) : 0;
    const sp = spec || 0;
    const rm = rimAmt || 0;
    const r = clampByte((col.r * shade + er + sp * 0.85 + rm * 0.14) * 255);
    const g = clampByte((col.g * shade + eg + sp * 0.95 + rm * 0.12) * 255);
    const b = clampByte((col.b * shade + eb + sp + rm * 0.24) * 255);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function projectCamSpace(cs, cam) {
    ndcTmp.copy(cs).applyMatrix4(cam.projectionMatrix);
    return {
      x: (ndcTmp.x * 0.5 + 0.5) * width,
      y: (-ndcTmp.y * 0.5 + 0.5) * height,
      d: -cs.z
    };
  }

  function projWorld(v, cam) {
    csA.copy(v).applyMatrix4(cam.matrixWorldInverse);
    if (csA.z >= NEAR_CLIP) return null;
    return projectCamSpace(csA, cam);
  }

  function projectClippedSegment(wA, wB, cam) {
    csA.copy(wA).applyMatrix4(cam.matrixWorldInverse);
    csB.copy(wB).applyMatrix4(cam.matrixWorldInverse);
    const aBehind = csA.z >= NEAR_CLIP;
    const bBehind = csB.z >= NEAR_CLIP;
    if (aBehind && bBehind) return null;
    if (aBehind) {
      const t = (NEAR_CLIP - csA.z) / (csB.z - csA.z);
      csA.lerp(csB, t);
    } else if (bBehind) {
      const t = (NEAR_CLIP - csB.z) / (csA.z - csB.z);
      csB.lerp(csA, t);
    }
    return {
      pA: projectCamSpace(csA, cam),
      pB: projectCamSpace(csB, cam)
    };
  }

  function getMat(o) {
    if (!o.material) return {};
    return Array.isArray(o.material) ? (o.material[0] || {}) : o.material;
  }

  return {
    domElement: canvas,
    setPixelRatio(r) {
      dpr = Math.min(Math.max(r || 1, 0.5), 2);
    },
    setClearColor() {
      // Transparent background over the KINETIC surface backdrop
    },
    setSize(w, h) {
      width = Math.max(1, Math.floor(w));
      height = Math.max(1, Math.floor(h));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    },
    render(scene, cam) {
      if (!ctx) return;
      scene.updateMatrixWorld(true);
      cam.updateMatrixWorld(true);
      cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
      camP.setFromMatrixPosition(cam.matrixWorld);

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const q = [];
      const fovTan = Math.tan(((cam.fov || 46) * Math.PI) / 360);

      function walk(o) {
        if (!o.visible) return;
        if (o.userData && o.userData.isBackdropDome) return;
        const m = getMat(o);

        if (o.isSprite && o.userData && o.userData.isGlowSprite) {
          o.matrixWorld.decompose(dPos, dQuat, dScl);
          const pt = projWorld(dPos, cam);
          if (pt) {
            const worldSize = Math.max(Math.abs(dScl.x), Math.abs(dScl.y)) || 1;
            const rPx = Math.max(6, Math.min(220, ((worldSize * 0.5) / (pt.d * fovTan)) * (height * 0.5)));
            glowColorTmp.set(o.userData.glowColor !== undefined ? o.userData.glowColor : 0x38bdf8);
            const gOp = o.userData.glowOpacity !== undefined ? o.userData.glowOpacity : (m.opacity !== undefined ? m.opacity : 0.55);
            q.push({
              t: 'glow',
              d: pt.d + 0.02,
              x: pt.x,
              y: pt.y,
              r: rPx,
              col: glowColorTmp.clone(),
              a: Math.max(0, Math.min(1, gOp))
            });
          }
          return;
        }

        if (o.isPoints && o.geometry && o.geometry.attributes && o.geometry.attributes.position) {
          const p = o.geometry.attributes.position;
          const dr = o.geometry.drawRange;
          const start = dr ? Math.max(0, dr.start) : 0;
          const end = dr ? Math.min(p.count, start + dr.count) : p.count;
          const vc = m.vertexColors ? o.geometry.attributes.color : null;
          const baseCol = m.color || fallbackColor;
          const alpha = m.transparent ? (m.opacity !== undefined ? m.opacity : 0.75) : 1;
          const matSize = m.size || 0.16;
          const defaultFill = vc ? null : rgba(baseCol, 1, null, 0, alpha, 0);
          for (let i = start; i < end; i++) {
            tmpV.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
            const pt = projWorld(tmpV, cam);
            if (!pt) continue;
            let fill = defaultFill;
            if (vc) {
              vertColor.fromBufferAttribute(vc, i);
              fill = rgba(vertColor, 1, null, 0, alpha, 0);
            }
            const rPx = Math.max(1.2, Math.min(6.5, (matSize * 12.5) / (pt.d * fovTan)));
            q.push({ t: 'dot', d: pt.d, x: pt.x, y: pt.y, r: rPx, fill });
          }
        } else if (
          o.isLineSegments &&
          o.geometry &&
          o.geometry.attributes &&
          o.geometry.attributes.position
        ) {
          const p = o.geometry.attributes.position;
          const dr = o.geometry.drawRange;
          const start = dr ? Math.max(0, dr.start) : 0;
          const end = dr ? Math.min(p.count, start + dr.count) : p.count;
          const vc = m.vertexColors ? o.geometry.attributes.color : null;
          const baseCol = m.color || fallbackColor;
          const alpha = m.transparent ? (m.opacity !== undefined ? m.opacity : 0.35) : 0.85;
          const defaultStroke = vc ? null : rgba(baseCol, 1, null, 0, alpha, 0);
          const depthBias = o.type === 'GridHelper' ? 0.08 : 0;
          const lw = o.type === 'GridHelper' ? 1 : 1.4;
          for (let i = start; i + 1 < end; i += 2) {
            tmpA.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
            tmpB.fromBufferAttribute(p, i + 1).applyMatrix4(o.matrixWorld);
            const seg = projectClippedSegment(tmpA, tmpB, cam);
            if (!seg) continue;
            let stroke = defaultStroke;
            if (vc) {
              vertColor.fromBufferAttribute(vc, i);
              stroke = rgba(vertColor, 1, null, 0, alpha, 0);
            }
            q.push({
              t: 'seg',
              d: (seg.pA.d + seg.pB.d) * 0.5 + depthBias,
              x1: seg.pA.x,
              y1: seg.pA.y,
              x2: seg.pB.x,
              y2: seg.pB.y,
              stroke,
              lw
            });
          }
        } else if (
          o.isLine &&
          o.geometry &&
          o.geometry.attributes &&
          o.geometry.attributes.position
        ) {
          const p = o.geometry.attributes.position;
          const dr = o.geometry.drawRange;
          const start = dr ? Math.max(0, dr.start) : 0;
          const end = dr ? Math.min(p.count, start + dr.count) : p.count;
          const count = end - start;
          if (count >= 2) {
            const baseCol = m.color || fallbackColor;
            const alpha = m.transparent ? (m.opacity !== undefined ? m.opacity : 0.85) : 0.95;
            const stroke = rgba(baseCol, 1, null, 0, alpha, 0);
            const isArrowShaft = !!(o.parent && o.parent.type === 'ArrowHelper');
            const lw = isArrowShaft ? 3.2 : 2.5;
            const dashed = !!m.isLineDashedMaterial;
            if (count === 2) {
              tmpA.fromBufferAttribute(p, start).applyMatrix4(o.matrixWorld);
              tmpB.fromBufferAttribute(p, start + 1).applyMatrix4(o.matrixWorld);
              const seg = projectClippedSegment(tmpA, tmpB, cam);
              if (seg) {
                q.push({
                  t: 'seg',
                  d: (seg.pA.d + seg.pB.d) * 0.5,
                  x1: seg.pA.x,
                  y1: seg.pA.y,
                  x2: seg.pB.x,
                  y2: seg.pB.y,
                  stroke,
                  lw,
                  dashed
                });
              }
            } else {
              const pts = [];
              let ds = 0;
              for (let i = start; i < end; i++) {
                tmpV.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
                const pt = projWorld(tmpV, cam);
                if (pt) {
                  pts.push(pt);
                  ds += pt.d;
                }
              }
              if (pts.length >= 2) {
                q.push({
                  t: 'poly',
                  d: ds / pts.length,
                  pts,
                  stroke,
                  lw,
                  close: !!o.isLineLoop,
                  dashed
                });
              }
            }
          }
        } else if (o.isMesh && o.geometry) {
          const g = o.geometry;
          const col = m.color || fallbackColor;
          const em = m.emissive || null;
          const emI = m.emissiveIntensity || 0;
          const alpha = m.transparent ? (m.opacity !== undefined ? m.opacity : 0.5) : 1;
          const isBasic = !!m.isMeshBasicMaterial;
          const isWire = !!m.wireframe;

          if (g.type === 'SphereGeometry' && !isWire) {
            o.matrixWorld.decompose(dPos, dQuat, dScl);
            const maxS = Math.max(Math.abs(dScl.x), Math.abs(dScl.y), Math.abs(dScl.z));
            const minS = Math.min(Math.abs(dScl.x), Math.abs(dScl.y), Math.abs(dScl.z));
            const isUniform = maxS > 0 && (maxS - minS) / maxS < 0.08;
            if (isUniform) {
              const pt = projWorld(dPos, cam);
              if (pt) {
                const rad = (g.parameters && g.parameters.radius) || 0.5;
                const rPx = Math.max(2.2, ((rad * maxS) / (pt.d * fovTan)) * (height * 0.5));
                q.push({
                  t: 'sph',
                  d: pt.d,
                  x: pt.x,
                  y: pt.y,
                  r: rPx,
                  col: col.clone(),
                  em: em ? em.clone() : null,
                  emI,
                  a: alpha,
                  isBasic
                });
              }
            } else {
              pushTriangles(g, o, m, col, em, emI, alpha, isBasic, isWire);
            }
          } else if (g.type === 'TorusGeometry' && !isWire) {
            const R = (g.parameters && g.parameters.radius) || 1;
            const tube = (g.parameters && g.parameters.tube) || 0.06;
            const arc = (g.parameters && g.parameters.arc) || Math.PI * 2;
            const isClosed = Math.abs(arc - Math.PI * 2) < 1e-3;
            const segs = 36;
            const steps = isClosed ? segs : segs + 1;
            const pts = [];
            let ds = 0;
            for (let i = 0; i < steps; i++) {
              const ang = (i / segs) * arc;
              tmpV.set(Math.cos(ang) * R, Math.sin(ang) * R, 0).applyMatrix4(o.matrixWorld);
              const pt = projWorld(tmpV, cam);
              if (pt) {
                pts.push(pt);
                ds += pt.d;
              }
            }
            if (pts.length > 2) {
              o.matrixWorld.decompose(dPos, dQuat, dScl);
              const avgS = (Math.abs(dScl.x) + Math.abs(dScl.y) + Math.abs(dScl.z)) / 3;
              const ad = ds / pts.length;
              const lw = Math.min(11, Math.max(2, ((tube * avgS) / (ad * fovTan)) * height));
              q.push({
                t: 'poly',
                d: ad,
                pts,
                stroke: rgba(col, 1, em, emI, alpha, 0.12),
                lw,
                close: isClosed,
                glow: emI > 0.25 ? rgba(em || col, 1, null, 0, Math.min(0.35, alpha * 0.4), 0) : null
              });
            }
          } else if (g.attributes && g.attributes.position) {
            pushTriangles(g, o, m, col, em, emI, alpha, isBasic, isWire);
          }
        }

        for (let i = 0; i < o.children.length; i++) {
          walk(o.children[i]);
        }
      }

      function pushTriangles(g, o, m, col, em, emI, alpha, isBasic, isWire) {
        const pos = g.attributes.position;
        const idx = g.index;
        const tc = idx ? idx.count / 3 : pos.count / 3;
        const doubleSided = m.side === THREE.DoubleSide || m.transparent || isWire;
        const roughness = m.roughness !== undefined ? m.roughness : 0.45;
        const metalness = m.metalness !== undefined ? m.metalness : 0.2;
        const specScale = isBasic ? 0 : (1 - roughness) * (0.35 + metalness * 0.45);
        const edgeStroke = isWire
          ? rgba(col, 1, em, emI, alpha, 0)
          : alpha < 0.7
            ? 'rgba(226,232,240,0.12)'
            : null;

        for (let k = 0; k < tc; k++) {
          const ia = idx ? idx.getX(k * 3) : k * 3;
          const ib = idx ? idx.getX(k * 3 + 1) : k * 3 + 1;
          const ic = idx ? idx.getX(k * 3 + 2) : k * 3 + 2;
          tmpA.fromBufferAttribute(pos, ia).applyMatrix4(o.matrixWorld);
          tmpB.fromBufferAttribute(pos, ib).applyMatrix4(o.matrixWorld);
          tmpC.fromBufferAttribute(pos, ic).applyMatrix4(o.matrixWorld);

          e1.subVectors(tmpB, tmpA);
          e2.subVectors(tmpC, tmpA);
          fN.crossVectors(e1, e2);
          const nLen = fN.length();
          if (nLen < 1e-7) continue;
          fN.multiplyScalar(1 / nLen);

          cen.copy(tmpA).add(tmpB).add(tmpC).multiplyScalar(1 / 3);
          vDir.subVectors(camP, cen);
          const fac = fN.dot(vDir);
          if (!doubleSided && fac < 0) continue;
          if (fac < 0) fN.negate();

          const pA = projWorld(tmpA, cam);
          const pB = projWorld(tmpB, cam);
          const pC = projWorld(tmpC, cam);
          if (!pA || !pB || !pC) continue;

          let shade = 1;
          let spec = 0;
          let rimAmt = 0;
          if (!isBasic) {
            const diffKey = Math.max(0, fN.dot(keyLight));
            const diffRim = Math.max(0, fN.dot(rimLight));
            rimAmt = diffRim;
            shade = 0.34 + diffKey * 0.62 + diffRim * 0.2;
            if (specScale > 0.05) {
              vDir.normalize();
              halfVec.addVectors(keyLight, vDir).normalize();
              const ndh = Math.max(0, fN.dot(halfVec));
              spec = Math.pow(ndh, 18) * specScale;
            }
          }

          q.push({
            t: 'tri',
            d: (pA.d + pB.d + pC.d) / 3,
            pA,
            pB,
            pC,
            fill: isWire ? null : rgba(col, shade, em, emI, alpha, spec, rimAmt),
            stroke: edgeStroke
          });
        }
      }

      walk(scene);
      q.sort((a, b) => b.d - a.d);

      for (let i = 0; i < q.length; i++) {
        const it = q[i];
        if (it.t === 'dot') {
          ctx.fillStyle = it.fill;
          ctx.beginPath();
          ctx.arc(it.x, it.y, it.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (it.t === 'seg') {
          ctx.strokeStyle = it.stroke;
          ctx.lineWidth = it.lw || 1;
          ctx.lineCap = 'round';
          if (it.dashed) ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.moveTo(it.x1, it.y1);
          ctx.lineTo(it.x2, it.y2);
          ctx.stroke();
          if (it.dashed) ctx.setLineDash([]);
        } else if (it.t === 'poly') {
          if (it.glow) {
            ctx.strokeStyle = it.glow;
            ctx.lineWidth = it.lw + 4;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(it.pts[0].x, it.pts[0].y);
            for (let j = 1; j < it.pts.length; j++) ctx.lineTo(it.pts[j].x, it.pts[j].y);
            if (it.close) ctx.closePath();
            ctx.stroke();
          }
          ctx.strokeStyle = it.stroke;
          ctx.lineWidth = it.lw;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          if (it.dashed) ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.moveTo(it.pts[0].x, it.pts[0].y);
          for (let j = 1; j < it.pts.length; j++) ctx.lineTo(it.pts[j].x, it.pts[j].y);
          if (it.close) ctx.closePath();
          ctx.stroke();
          if (it.dashed) ctx.setLineDash([]);
        } else if (it.t === 'sph') {
          if (it.isBasic) {
            ctx.fillStyle = rgba(it.col, 1, it.em, it.emI, it.a, 0);
            ctx.beginPath();
            ctx.arc(it.x, it.y, it.r, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const g = ctx.createRadialGradient(
              it.x - it.r * 0.32,
              it.y - it.r * 0.32,
              it.r * 0.08,
              it.x,
              it.y,
              it.r
            );
            g.addColorStop(0, rgba(it.col, 1.32, it.em, it.emI * 0.55, it.a, 0.25));
            g.addColorStop(0.62, rgba(it.col, 0.88, it.em, it.emI * 0.35, it.a, 0));
            g.addColorStop(1, rgba(it.col, 0.32, it.em, it.emI * 0.14, it.a, 0));
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(it.x, it.y, it.r, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (it.t === 'glow') {
          const gg = ctx.createRadialGradient(it.x, it.y, 0, it.x, it.y, it.r);
          gg.addColorStop(0, rgba(it.col, 1.35, null, 0, it.a * 0.85, 0.35));
          gg.addColorStop(0.35, rgba(it.col, 1, null, 0, it.a * 0.45, 0));
          gg.addColorStop(1, rgba(it.col, 1, null, 0, 0, 0));
          ctx.fillStyle = gg;
          ctx.beginPath();
          ctx.arc(it.x, it.y, it.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (it.t === 'tri') {
          ctx.beginPath();
          ctx.moveTo(it.pA.x, it.pA.y);
          ctx.lineTo(it.pB.x, it.pB.y);
          ctx.lineTo(it.pC.x, it.pC.y);
          ctx.closePath();
          if (it.fill) {
            ctx.fillStyle = it.fill;
            ctx.fill();
          }
          if (it.stroke) {
            ctx.strokeStyle = it.stroke;
            ctx.lineWidth = it.fill ? 0.6 : 1.1;
            ctx.stroke();
          }
        }
      }

      ctx.restore();
    },
    dispose() {
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  };
}

/**
 * Safely instantiates a Three.js WebGLRenderer or transparently degrades to
 * the software 3D Canvas2D renderer with zero crashes.
 */
export function createSafeRenderer(canvas) {
  if (isWebGLAvailable()) {
    try {
      const eco =
        PlatformBridge && typeof PlatformBridge.isEcoMode === 'function'
          ? PlatformBridge.isEcoMode()
          : false;
      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !eco,
        alpha: true,
        powerPreference: 'default'
      });
      try {
        if (THREE.ACESFilmicToneMapping !== undefined) {
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.18;
        }
        if (THREE.sRGBEncoding !== undefined) {
          renderer.outputEncoding = THREE.sRGBEncoding;
        }
        if (renderer.shadowMap) {
          renderer.shadowMap.enabled = false;
          if (THREE.PCFSoftShadowMap !== undefined) {
            renderer.shadowMap.type = THREE.PCFSoftShadowMap;
          }
        }
      } catch (_) {}
      return { renderer, isFallback: false };
    } catch (_) {
      _webglSupported = false;
    }
  }
  return { renderer: createCanvas2DRenderer(canvas), isFallback: true };
}

/**
 * Creates a complete, lifecycle-managed 3D laboratory stage context:
 * - Safe WebGL / Canvas2D fallback (including live recovery from webglcontextlost)
 * - 3-point neon lab lighting + optional subtle metric GridHelper
 * - DPR capping (1.5 in Eco Mode, 2 normally) and ResizeObserver
 * - rAF loop with dt clamping (<= 0.05s), visibility/occlusion pause, and Eco 30fps throttling
 * - Leak-free geometry, material, texture, and renderer disposal
 */
export function createLabContext(canvas, options = {}) {
  const safe = createSafeRenderer(canvas);
  let activeRenderer = safe.renderer;
  let isFallback = safe.isFallback;
  let fallbackCanvas = null;

  function getTargetDpr() {
    const eco =
      PlatformBridge && typeof PlatformBridge.isEcoMode === 'function'
        ? PlatformBridge.isEcoMode()
        : false;
    const cap = eco ? 1.5 : 2;
    return Math.min(window.devicePixelRatio || 1, cap);
  }

  const host = canvas.parentElement || canvas;
  const initRect = host.getBoundingClientRect();
  let viewW = Math.max(1, initRect.width || canvas.clientWidth || 360);
  let viewH = Math.max(1, initRect.height || canvas.clientHeight || 270);

  activeRenderer.setPixelRatio(getTargetDpr());
  activeRenderer.setSize(viewW, viewH, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    options.fov || 46,
    viewW / viewH,
    options.near || 0.1,
    options.far || 180
  );

  // Attach Unity-style studio PMREM environment reflections (WebGL only)
  let envHandle = null;
  if (!isFallback && options.env !== false) {
    envHandle = createStudioEnvironment(activeRenderer);
    if (envHandle && envHandle.texture) {
      scene.environment = envHandle.texture;
    }
  }

  const ecoInitShadows =
    PlatformBridge && typeof PlatformBridge.isEcoMode === 'function'
      ? PlatformBridge.isEcoMode()
      : false;

  // Dimensional studio lighting: hemisphere bounce + warm/crisp key + cyan fill + violet rim
  if (options.withLights !== false && options.lights !== false) {
    const ambient = new THREE.AmbientLight(
      0xe2e8f0,
      options.ambientIntensity !== undefined ? options.ambientIntensity : 0.42
    );
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x0b1026, 0.55);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xf0f9ff, 1.25);
    keyLight.position.set(9, 15, 11);
    if (options.shadows === true && !ecoInitShadows && !isFallback) {
      try {
        if (activeRenderer.shadowMap) activeRenderer.shadowMap.enabled = true;
        keyLight.castShadow = true;
        const smSize = typeof window !== 'undefined' && window.innerWidth >= 640 ? 1024 : 512;
        keyLight.shadow.mapSize.width = smSize;
        keyLight.shadow.mapSize.height = smSize;
        keyLight.shadow.camera.left = -9;
        keyLight.shadow.camera.right = 9;
        keyLight.shadow.camera.top = 9;
        keyLight.shadow.camera.bottom = -9;
        keyLight.shadow.camera.near = 1;
        keyLight.shadow.camera.far = 42;
        keyLight.shadow.bias = -0.0005;
        keyLight.shadow.normalBias = 0.02;
      } catch (_) {}
    }
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.55);
    fillLight.position.set(-6, 5, 10);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xa78bfa, 0.85);
    rimLight.position.set(-9, 7, -9);
    scene.add(rimLight);
  }

  // Optional cosmic nebula backdrop dome (opt-in so custom skies keep working cleanly)
  if (options.backdrop === true) {
    const dome = createCosmicBackdropDome(
      options.backdropAccent !== undefined ? options.backdropAccent : 0x38bdf8,
      options.backdropSecondary !== undefined ? options.backdropSecondary : 0xa78bfa
    );
    scene.add(dome);
  }

  // Subtle atmospheric depth fog for richer spatial layering (WebGL only)
  if (options.fog !== false && !isFallback) {
    scene.fog = new THREE.FogExp2(0x0b1026, options.fogDensity !== undefined ? options.fogDensity : 0.014);
  }

  if (options.grid !== false && options.withGrid !== false) {
    const gSize = options.gridSize || 20;
    if (!isFallback) {
      const floorDisc = new THREE.Mesh(
        new THREE.CircleGeometry(gSize * 0.45, 48),
        new THREE.MeshStandardMaterial({
          color: 0x0b1226,
          roughness: 0.72,
          metalness: 0.25,
          transparent: true,
          opacity: 0.65
        })
      );
      floorDisc.rotation.x = -Math.PI / 2;
      floorDisc.position.y = -0.01;
      floorDisc.receiveShadow = true;
      scene.add(floorDisc);
    }

    const grid = new THREE.GridHelper(
      gSize,
      options.gridDivisions || 20,
      0x38bdf8,
      0x1e2949
    );
    grid.material.opacity = 0.24;
    grid.material.transparent = true;
    scene.add(grid);

    // Subtle studio floor horizon ring to ground 3D objects spatially
    const haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(gSize * 0.44, 0.035, 6, 48),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.18,
        depthWrite: false
      })
    );
    haloRing.rotation.x = Math.PI / 2;
    haloRing.position.y = 0.01;
    scene.add(haloRing);
  }

  // Lightweight ambient depth motes (32 normal / 14 Eco / off in Reduce Motion)
  let motePoints = null;
  let moteBaseY = null;
  if (options.motes !== false && !isMotionReduced()) {
    const ecoInit =
      PlatformBridge && typeof PlatformBridge.isEcoMode === 'function'
        ? PlatformBridge.isEcoMode()
        : false;
    const moteCount = ecoInit ? 14 : 32;
    const motePos = new Float32Array(moteCount * 3);
    const moteCol = new Float32Array(moteCount * 3);
    moteBaseY = new Float32Array(moteCount);
    const spread = options.moteSpread || 16;
    const cSky = new THREE.Color(0x7dd3fc);
    const cViolet = new THREE.Color(0xc4b5fd);
    const cGold = new THREE.Color(0xfde68a);
    for (let i = 0; i < moteCount; i++) {
      // Deterministic pseudo-random distribution for calm, even cosmic framing
      const a = i * 2.3999632;
      const rad = spread * (0.28 + 0.72 * Math.sqrt((i + 0.5) / moteCount));
      const y = 0.8 + ((i * 7) % 13) * 0.48;
      motePos[i * 3] = Math.cos(a) * rad;
      motePos[i * 3 + 1] = y;
      motePos[i * 3 + 2] = Math.sin(a) * rad;
      moteBaseY[i] = y;
      const pick = i % 3 === 0 ? cSky : i % 3 === 1 ? cViolet : cGold;
      moteCol[i * 3] = pick.r;
      moteCol[i * 3 + 1] = pick.g;
      moteCol[i * 3 + 2] = pick.b;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    moteGeo.setAttribute('color', new THREE.BufferAttribute(moteCol, 3));
    const moteMat = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.48,
      depthWrite: false
    });
    motePoints = new THREE.Points(moteGeo, moteMat);
    motePoints.renderOrder = -1;
    scene.add(motePoints);
  }

  function applySize() {
    const r = host.getBoundingClientRect();
    if (!r || !r.width || !r.height) return;
    viewW = r.width;
    viewH = r.height;
    camera.aspect = viewW / viewH;
    camera.updateProjectionMatrix();
    activeRenderer.setPixelRatio(getTargetDpr());
    activeRenderer.setSize(viewW, viewH, false);
  }

  /**
   * Seamless live switch to Canvas2D if WebGL context is lost or Safe 3D is forced.
   * Uses a sibling canvas underneath the original so pointer listeners on `canvas`
   * remain 100% intact.
   */
  function switchToCanvas2DFallback() {
    if (isFallback || disposed) return;
    isFallback = true;
    scene.environment = null;
    if (envHandle && typeof envHandle.dispose === 'function') {
      try {
        envHandle.dispose();
      } catch (_) {}
      envHandle = null;
    }
    try {
      activeRenderer.dispose();
    } catch (_) {}

    if (canvas.parentElement) {
      fallbackCanvas = document.createElement('canvas');
      fallbackCanvas.className = 'w-full h-full pointer-events-none';
      fallbackCanvas.style.position = 'absolute';
      fallbackCanvas.style.top = '0';
      fallbackCanvas.style.right = '0';
      fallbackCanvas.style.bottom = '0';
      fallbackCanvas.style.left = '0';
      fallbackCanvas.style.width = '100%';
      fallbackCanvas.style.height = '100%';
      fallbackCanvas.style.pointerEvents = 'none';
      canvas.parentElement.insertBefore(fallbackCanvas, canvas);
      canvas.style.opacity = '0';
      activeRenderer = createCanvas2DRenderer(fallbackCanvas);
    } else {
      activeRenderer = createCanvas2DRenderer(canvas);
    }
    activeRenderer.setPixelRatio(getTargetDpr());
    activeRenderer.setSize(viewW, viewH, false);
  }

  function onContextLost(e) {
    e.preventDefault();
    _webglSupported = false;
    switchToCanvas2DFallback();
    if (PlatformBridge && typeof PlatformBridge.setSafe3DForced === 'function') {
      PlatformBridge.setSafe3DForced(true);
    }
  }
  canvas.addEventListener('webglcontextlost', onContextLost, false);

  let resizeObserver = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(applySize);
    resizeObserver.observe(host);
  } else {
    window.addEventListener('resize', applySize);
  }

  let rafId = 0;
  let disposed = false;
  let lastTime = 0;
  let lastFrameTime = 0;

  function onVisibilityChange() {
    if (!document.hidden) {
      lastTime = 0;
    }
  }
  document.addEventListener('visibilitychange', onVisibilityChange);

  const unsubPause =
    PlatformBridge && typeof PlatformBridge.onPauseChange === 'function'
      ? PlatformBridge.onPauseChange((paused) => {
          if (!paused) lastTime = 0;
        })
      : null;

  const unsubRenderSettings =
    PlatformBridge && typeof PlatformBridge.onRenderSettingsChange === 'function'
      ? PlatformBridge.onRenderSettingsChange(() => {
          if (
            typeof PlatformBridge.isSafe3DForced === 'function' &&
            PlatformBridge.isSafe3DForced() &&
            !isFallback
          ) {
            switchToCanvas2DFallback();
          } else {
            activeRenderer.setPixelRatio(getTargetDpr());
            activeRenderer.setSize(viewW, viewH, false);
          }
        })
      : null;

  function startLoop(tickFn) {
    if (rafId) cancelAnimationFrame(rafId);
    lastTime = 0;
    lastFrameTime = 0;

    function frame(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(frame);

      const bridgePaused =
        PlatformBridge && typeof PlatformBridge.isPaused === 'function'
          ? PlatformBridge.isPaused()
          : false;
      if (document.hidden || bridgePaused) {
        lastTime = now;
        return;
      }

      const eco =
        PlatformBridge && typeof PlatformBridge.isEcoMode === 'function'
          ? PlatformBridge.isEcoMode()
          : false;
      const minInterval = eco ? 33.33 : 0;
      if (minInterval > 0 && lastFrameTime > 0 && now - lastFrameTime < minInterval) {
        return;
      }

      const rawDt = lastTime > 0 ? (now - lastTime) / 1000 : 1 / 60;
      lastTime = now;
      lastFrameTime = now;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);

      if (motePoints && moteBaseY) {
        const t = now * 0.00055;
        motePoints.rotation.y = t * 0.16;
        motePoints.position.y = Math.sin(t * 1.4) * 0.16;
      }

      if (typeof tickFn === 'function') {
        tickFn(dt, now * 0.001);
      }
      activeRenderer.render(scene, camera);
    }

    rafId = requestAnimationFrame(frame);
  }

  function disposeTextureIfUnshared(tex) {
    if (!tex || typeof tex.dispose !== 'function') return;
    if (tex.userData && tex.userData.sharedCache) return;
    tex.dispose();
  }

  function disposeMaterial(mat) {
    if (!mat) return;
    disposeTextureIfUnshared(mat.map);
    disposeTextureIfUnshared(mat.emissiveMap);
    disposeTextureIfUnshared(mat.alphaMap);
    if (typeof mat.dispose === 'function') mat.dispose();
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    } else {
      window.removeEventListener('resize', applySize);
    }
    document.removeEventListener('visibilitychange', onVisibilityChange);
    canvas.removeEventListener('webglcontextlost', onContextLost, false);
    if (typeof unsubPause === 'function') unsubPause();
    if (typeof unsubRenderSettings === 'function') unsubRenderSettings();

    scene.environment = null;
    if (envHandle && typeof envHandle.dispose === 'function') {
      try {
        envHandle.dispose();
      } catch (_) {}
      envHandle = null;
    }

    scene.traverse((obj) => {
      if (obj.geometry && typeof obj.geometry.dispose === 'function') {
        obj.geometry.dispose();
      }
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          for (let i = 0; i < obj.material.length; i++) {
            disposeMaterial(obj.material[i]);
          }
        } else {
          disposeMaterial(obj.material);
        }
      }
    });
    scene.clear();

    try {
      activeRenderer.dispose();
    } catch (_) {}

    if (fallbackCanvas && fallbackCanvas.parentElement) {
      fallbackCanvas.parentElement.removeChild(fallbackCanvas);
      fallbackCanvas = null;
      canvas.style.opacity = '';
    }
  }

  return {
    get renderer() {
      return activeRenderer;
    },
    get isFallback() {
      return isFallback;
    },
    scene,
    camera,
    startLoop,
    dispose
  };
}

/**
 * Unified Pointer Events orbit + two-finger pinch zoom + mouse wheel zoom + double-tap reset.
 * Returns `{ reset(), dispose() }`.
 */
export function attachTouchOrbit(camera, canvas, opts = {}) {
  const initRadius = opts.radius !== undefined ? opts.radius : 11;
  const initTheta = opts.theta !== undefined ? opts.theta : 0.45;
  const initPhi = opts.phi !== undefined ? opts.phi : 1.15;
  const initTarget = opts.target ? opts.target.clone() : new THREE.Vector3(0, 1.2, 0);
  const minPhi = opts.minPhi !== undefined ? opts.minPhi : 0.25;
  const maxPhi = opts.maxPhi !== undefined ? opts.maxPhi : Math.PI / 2 - 0.05;
  const minRadius = opts.minRadius !== undefined ? opts.minRadius : 4;
  const maxRadius = opts.maxRadius !== undefined ? opts.maxRadius : 26;

  const reduced = isMotionReduced();
  let radius = reduced || opts.noIntro ? initRadius : clamp(initRadius * 1.18, minRadius, maxRadius);
  let theta = initTheta;
  let phi = initPhi;
  let targetRadius = initRadius;
  let targetTheta = initTheta;
  let targetPhi = initPhi;
  const target = initTarget.clone();

  const pointers = new Map();
  let lastPinchDist = 0;
  let lastTapTime = 0;
  let downStart = null;
  let movedDist = 0;
  let dampRafId = 0;
  let lastDampTime = 0;
  let disposed = false;

  const prevTouchAction = canvas.style.touchAction;
  canvas.style.touchAction = 'none';

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function update() {
    camera.position.set(
      target.x + radius * Math.sin(phi) * Math.sin(theta),
      target.y + radius * Math.cos(phi),
      target.z + radius * Math.sin(phi) * Math.cos(theta)
    );
    camera.lookAt(target);
  }

  function scheduleDamp() {
    if (disposed || dampRafId) return;
    if (isMotionReduced()) {
      radius = targetRadius;
      theta = targetTheta;
      phi = targetPhi;
      update();
      return;
    }
    lastDampTime = 0;
    const step = (now) => {
      dampRafId = 0;
      if (disposed) return;
      const dt = lastDampTime > 0 ? Math.min(Math.max((now - lastDampTime) / 1000, 0.001), 0.05) : 1 / 60;
      lastDampTime = now;
      const lerp = 1 - Math.exp(-12 * dt);
      theta += (targetTheta - theta) * lerp;
      phi += (targetPhi - phi) * lerp;
      radius += (targetRadius - radius) * lerp;
      const done =
        Math.abs(targetTheta - theta) < 0.0012 &&
        Math.abs(targetPhi - phi) < 0.0012 &&
        Math.abs(targetRadius - radius) < 0.008;
      if (done) {
        theta = targetTheta;
        phi = targetPhi;
        radius = targetRadius;
      }
      update();
      if (!done) {
        dampRafId = requestAnimationFrame(step);
      }
    };
    dampRafId = requestAnimationFrame(step);
  }

  function reset() {
    targetRadius = initRadius;
    targetTheta = initTheta;
    targetPhi = initPhi;
    target.copy(initTarget);
    if (isMotionReduced()) {
      radius = initRadius;
      theta = initTheta;
      phi = initPhi;
      update();
    } else {
      scheduleDamp();
    }
  }

  function getPinchDistance() {
    const vals = Array.from(pointers.values());
    if (vals.length < 2) return 0;
    const dx = vals[0].x - vals[1].x;
    const dy = vals[0].y - vals[1].y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function onPointerDown(e) {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (_) {}

    if (pointers.size === 1) {
      downStart = { x: e.clientX, y: e.clientY, time: performance.now() };
      movedDist = 0;
      lastPinchDist = 0;
    } else if (pointers.size === 2) {
      downStart = null;
      lastPinchDist = getPinchDistance();
    }
  }

  function onPointerMove(e) {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    prev.x = e.clientX;
    prev.y = e.clientY;

    if (pointers.size === 1) {
      movedDist += Math.abs(dx) + Math.abs(dy);
      targetTheta -= dx * 0.009;
      targetPhi = clamp(targetPhi - dy * 0.009, minPhi, maxPhi);
      scheduleDamp();
    } else if (pointers.size === 2) {
      const dist = getPinchDistance();
      if (lastPinchDist > 4 && dist > 4) {
        targetRadius = clamp(targetRadius * (lastPinchDist / dist), minRadius, maxRadius);
        scheduleDamp();
      }
      lastPinchDist = dist;
    }
  }

  function cleanupPointer(e) {
    pointers.delete(e.pointerId);
    try {
      if (canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    } catch (_) {}
    if (pointers.size < 2) {
      lastPinchDist = 0;
    }
  }

  function onPointerUp(e) {
    cleanupPointer(e);

    if (pointers.size === 0 && downStart && movedDist < 12) {
      const now = performance.now();
      if (now - lastTapTime < 320) {
        reset();
        lastTapTime = 0;
      } else {
        lastTapTime = now;
      }
    }
    downStart = null;
  }

  function onPointerCancel(e) {
    cleanupPointer(e);
    downStart = null;
  }

  function onWheel(e) {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 1.09 : 0.92;
    targetRadius = clamp(targetRadius * factor, minRadius, maxRadius);
    scheduleDamp();
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerCancel);
  canvas.addEventListener('wheel', onWheel, { passive: false });

  update();
  if (!reduced && !opts.noIntro) {
    scheduleDamp();
  }

  function dispose() {
    disposed = true;
    if (dampRafId) {
      cancelAnimationFrame(dampRafId);
      dampRafId = 0;
    }
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', onPointerUp);
    canvas.removeEventListener('pointercancel', onPointerCancel);
    canvas.removeEventListener('wheel', onWheel);
    pointers.clear();
    canvas.style.touchAction = prevTouchAction;
  }

  return { reset, dispose };
}
