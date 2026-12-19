import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../engine/renderer3d.js';
import { SFX } from '../engine/sfx.js';

function parseHexColor(hex, fallback) {
  if (typeof hex === 'string' && hex.trim()) {
    const clean = hex.trim().replace('#', '');
    const parsed = parseInt(clean, 16);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function addPlinth(scene, accentHex) {
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(2.55, 2.8, 0.22, 28),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.45,
      metalness: 0.55
    })
  );
  base.position.y = -1.65;
  scene.add(base);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(2.6, 0.04, 6, 40),
    new THREE.MeshBasicMaterial({
      color: accentHex,
      transparent: true,
      opacity: 0.45
    })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -1.52;
  scene.add(rim);

  // Subtle dark grounding shadow disc beneath the hovering sculpture
  const contactDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.35, 1.35, 0.02, 24),
    new THREE.MeshBasicMaterial({
      color: 0x020617,
      transparent: true,
      opacity: 0.42
    })
  );
  contactDisc.position.y = -1.53;
  scene.add(contactDisc);
}

function buildChemistrySculpture(root, accentHex, secHex, levelId) {
  const animated = [];
  const coreMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.35
  });
  const protonMat = new THREE.MeshStandardMaterial({
    color: 0xfb7185,
    emissive: 0xe11d48,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.3
  });
  const electronMat = new THREE.MeshStandardMaterial({
    color: secHex,
    emissive: secHex,
    emissiveIntensity: 0.7,
    roughness: 0.2,
    metalness: 0.4
  });

  // Nucleus cluster
  const nucCount = 4 + (levelId % 3);
  for (let i = 0; i < nucCount; i++) {
    const a = (i / nucCount) * Math.PI * 2;
    const r = 0.28;
    const s = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 16, 12),
      i % 2 === 0 ? coreMat : protonMat
    );
    s.position.set(Math.cos(a) * r, (i % 2 === 0 ? 0.14 : -0.14), Math.sin(a) * r);
    root.add(s);
  }

  // Tilted glowing orbitals + electrons
  const shellCount = 2 + (levelId % 2);
  for (let s = 0; s < shellCount; s++) {
    const shell = new THREE.Group();
    const radius = 1.15 + s * 0.46;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.032, 8, 36),
      new THREE.MeshBasicMaterial({
        color: s % 2 === 0 ? accentHex : secHex,
        transparent: true,
        opacity: 0.55
      })
    );
    shell.add(ring);

    const eCount = 1 + (s % 2);
    for (let e = 0; e < eCount; e++) {
      const ang = (e / eCount) * Math.PI * 2;
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), electronMat);
      orb.position.set(Math.cos(ang) * radius, Math.sin(ang) * radius, 0);
      shell.add(orb);
    }

    shell.rotation.x = 0.6 + s * 0.75;
    shell.rotation.y = s * 1.1;
    root.add(shell);
    animated.push({ obj: shell, rx: (s % 2 === 0 ? 0.35 : -0.28), ry: 0.65 + s * 0.25, rz: 0.2 });
  }

  // Subtle covalent bond bridge on even levels
  if (levelId % 2 === 0) {
    const bridge = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 2.1, 10),
      new THREE.MeshStandardMaterial({
        color: 0xfde68a,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.45,
        roughness: 0.3
      })
    );
    bridge.rotation.z = Math.PI / 2;
    root.add(bridge);
  }

  return (dt, t, boost) => {
    root.rotation.y += dt * (0.28 + boost * 1.6);
    for (let i = 0; i < animated.length; i++) {
      const item = animated[i];
      item.obj.rotation.x += dt * item.rx * (1 + boost * 2.2);
      item.obj.rotation.y += dt * item.ry * (1 + boost * 2.2);
    }
    coreMat.emissiveIntensity = 0.45 + Math.sin(t * 3.1) * 0.14 + boost * 0.75;
  };
}

function buildArchitectureSculpture(root, accentHex, secHex, levelId) {
  const beamMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.32,
    metalness: 0.72
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.4
  });
  const deckMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.45,
    metalness: 0.5
  });

  // Main deck span
  const deck = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.18, 1.3), deckMat);
  deck.position.y = -0.35;
  root.add(deck);

  // Twin pillars
  const pGeo = new THREE.BoxGeometry(0.28, 1.35, 0.9);
  const pL = new THREE.Mesh(pGeo, beamMat);
  pL.position.set(-1.35, -0.9, 0);
  const pR = new THREE.Mesh(pGeo, beamMat);
  pR.position.set(1.35, -0.9, 0);
  root.add(pL, pR);

  // Illuminated arch / truss crown
  const arch = new THREE.Mesh(
    new THREE.TorusGeometry(1.38, 0.1, 8, 28, Math.PI),
    glowMat
  );
  arch.position.y = -0.32;
  root.add(arch);

  // Triangular truss bracing struts (shared material)
  const strutMat = new THREE.MeshStandardMaterial({
    color: secHex,
    emissive: secHex,
    emissiveIntensity: 0.35,
    roughness: 0.35,
    metalness: 0.55
  });
  const struts = 4 + (levelId % 2);
  for (let i = 0; i < struts; i++) {
    const f = i / (struts - 1) - 0.5;
    const x = f * 2.3;
    const h = Math.max(0.28, Math.sqrt(Math.max(0, 1.38 * 1.38 - x * x)));
    const strut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, h, 8),
      strutMat
    );
    strut.position.set(x, -0.32 + h * 0.5, 0.42);
    const backStrut = strut.clone();
    backStrut.position.z = -0.42;
    root.add(strut, backStrut);
  }

  // Hovering load beacon moving along span
  const beacon = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24, 0),
    new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.65,
      roughness: 0.2
    })
  );
  beacon.position.y = 0.05;
  root.add(beacon);

  return (dt, t, boost) => {
    root.rotation.y += dt * (0.25 + boost * 1.5);
    beacon.position.x = Math.sin(t * (1.25 + boost * 2)) * 1.15;
    beacon.rotation.y += dt * 1.8;
    glowMat.emissiveIntensity = 0.45 + Math.sin(t * 2.6) * 0.14 + boost * 0.8;
  };
}

function buildPhysicsSculpture(root, accentHex, secHex) {
  const planetMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.42,
    roughness: 0.3,
    metalness: 0.35
  });
  const planet = new THREE.Mesh(new THREE.SphereGeometry(0.76, 18, 14), planetMat);
  root.add(planet);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.55, 0.04, 8, 40),
    new THREE.MeshBasicMaterial({ color: secHex, transparent: true, opacity: 0.6 })
  );
  ring.rotation.x = Math.PI / 2.25;
  root.add(ring);

  const sat = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 12, 10),
    new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.6,
      roughness: 0.25
    })
  );
  body.position.x = 1.55;
  sat.add(body);

  const arrow = new THREE.ArrowHelper(
    new THREE.Vector3(0, 0, -1),
    new THREE.Vector3(1.55, 0, 0),
    0.88,
    0x34d399,
    0.26,
    0.16
  );
  sat.add(arrow);
  ring.add(sat);

  return (dt, t, boost) => {
    planet.rotation.y += dt * (0.4 + boost * 2.0);
    sat.rotation.z += dt * (1.2 + boost * 3.0);
    planetMat.emissiveIntensity = 0.42 + Math.sin(t * 2.5) * 0.14 + boost * 0.7;
  };
}

function buildHistorySculpture(root, accentHex, secHex) {
  const goldMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.78
  });

  const outer = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.075, 10, 40), goldMat);
  const mid = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, 0.055, 8, 36),
    new THREE.MeshStandardMaterial({
      color: secHex,
      emissive: secHex,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.65
    })
  );
  mid.rotation.x = Math.PI / 2.6;
  const inner = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.04, 8, 32), goldMat);
  inner.rotation.y = Math.PI / 3;

  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42, 0),
    new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.65,
      roughness: 0.18,
      metalness: 0.4
    })
  );

  root.add(outer, mid, inner, core);
  return (dt, t, boost) => {
    outer.rotation.y += dt * (0.36 + boost * 1.6);
    mid.rotation.z -= dt * (0.55 + boost * 2.2);
    inner.rotation.x += dt * (0.72 + boost * 2.5);
    core.rotation.y -= dt * 0.9;
    core.position.y = Math.sin(t * 2.4) * 0.09;
    goldMat.emissiveIntensity = 0.35 + boost * 0.7;
  };
}

function buildAlgebraSculpture(root, accentHex, secHex, levelId) {
  const pts = [];
  const waveAmp = 0.55 + (levelId % 3) * 0.15;
  for (let i = -14; i <= 14; i++) {
    const x = i * 0.12;
    const y = levelId % 2 === 0 ? Math.sin(x * 1.7) * waveAmp : (x * x * 0.48 - 0.85);
    pts.push(new THREE.Vector3(x, y, 0));
  }
  const curveGeo = new THREE.BufferGeometry().setFromPoints(pts);
  const curveLine = new THREE.Line(
    curveGeo,
    new THREE.LineBasicMaterial({ color: accentHex })
  );
  root.add(curveLine);

  const beadMat = new THREE.MeshStandardMaterial({
    color: secHex,
    emissive: secHex,
    emissiveIntensity: 0.6,
    roughness: 0.25
  });
  const beads = [];
  for (let i = 0; i < pts.length; i += 4) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), beadMat);
    b.position.copy(pts[i]);
    root.add(b);
    beads.push(b);
  }

  const beacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 14, 12),
    new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.75,
      roughness: 0.2
    })
  );
  root.add(beacon);

  const axisX = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-1.9, -0.85, 0), new THREE.Vector3(1.9, -0.85, 0)]),
    new THREE.LineBasicMaterial({ color: 0x475569 })
  );
  const axisY = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -1.35, 0), new THREE.Vector3(0, 1.35, 0)]),
    new THREE.LineBasicMaterial({ color: 0x475569 })
  );
  root.add(axisX, axisY);

  return (dt, t, boost) => {
    root.rotation.y += dt * (0.32 + boost * 1.6);
    const p = Math.sin(t * (1.2 + boost * 2.0));
    const bx = p * 1.56;
    const by = levelId % 2 === 0 ? Math.sin(bx * 1.7) * waveAmp : (bx * bx * 0.48 - 0.85);
    beacon.position.set(bx, by, 0);
    beadMat.emissiveIntensity = 0.55 + boost * 0.7;
  };
}

function buildPsychologySculpture(root, accentHex, secHex) {
  const nodes = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(1.1, 0.7, 0.35),
    new THREE.Vector3(-1.05, 0.65, -0.3),
    new THREE.Vector3(0.95, -0.75, -0.4),
    new THREE.Vector3(-0.9, -0.7, 0.45),
    new THREE.Vector3(0, 1.2, -0.35),
    new THREE.Vector3(0.2, -1.0, 0.85)
  ];
  const nodeMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.5,
    roughness: 0.25
  });
  const spheres = [];
  nodes.forEach((p, idx) => {
    const s = new THREE.Mesh(
      new THREE.SphereGeometry(idx === 0 ? 0.34 : 0.18, 12, 10),
      nodeMat
    );
    s.position.copy(p);
    root.add(s);
    spheres.push(s);
  });

  const lineMat = new THREE.LineBasicMaterial({ color: secHex, transparent: true, opacity: 0.65 });
  for (let i = 1; i < nodes.length; i++) {
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([nodes[0], nodes[i]]), lineMat);
    root.add(l);
  }
  const pulse = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xfde68a })
  );
  root.add(pulse);

  return (dt, t, boost) => {
    root.rotation.y += dt * (0.34 + boost * 1.8);
    root.rotation.x = Math.sin(t * 0.6) * 0.15;
    const idx = 1 + (Math.floor(t * 1.5) % (nodes.length - 1));
    const frac = (t * 1.5) % 1;
    pulse.position.lerpVectors(nodes[0], nodes[idx], frac);
    nodeMat.emissiveIntensity = 0.48 + Math.sin(t * 3.4) * 0.18 + boost * 0.8;
  };
}

function buildArtSculpture(root, accentHex, secHex) {
  const prismMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    emissive: accentHex,
    emissiveIntensity: 0.35,
    roughness: 0.14,
    metalness: 0.3,
    transparent: true,
    opacity: 0.82
  });
  const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), prismMat);
  root.add(prism);

  const ringColors = [accentHex, secHex, 0x38bdf8];
  const halos = [];
  ringColors.forEach((col, i) => {
    const h = new THREE.Mesh(
      new THREE.TorusGeometry(1.22 + i * 0.24, 0.036, 8, 36),
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.72 })
    );
    h.rotation.x = 0.55 + i * 0.72;
    h.rotation.y = i * 1.1;
    root.add(h);
    halos.push(h);
  });

  return (dt, t, boost) => {
    prism.rotation.y += dt * (0.45 + boost * 2.2);
    prism.rotation.x = Math.sin(t * 0.9) * 0.25;
    halos.forEach((h, i) => {
      h.rotation.z += dt * ((i % 2 === 0 ? 0.5 : -0.42) + boost * 1.8);
    });
    prismMat.emissiveIntensity = 0.35 + Math.sin(t * 2.8) * 0.16 + boost * 0.75;
  };
}

function buildCSSculpture(root, accentHex, secHex) {
  const wireCube = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 1.9, 1.9),
    new THREE.MeshBasicMaterial({
      color: accentHex,
      wireframe: true,
      transparent: true,
      opacity: 0.55
    })
  );
  root.add(wireCube);

  const coreMat = new THREE.MeshStandardMaterial({
    color: secHex,
    emissive: accentHex,
    emissiveIntensity: 0.55,
    roughness: 0.2,
    metalness: 0.6
  });
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), coreMat);
  root.add(core);

  const nodes = [];
  const nodeGeo = new THREE.BoxGeometry(0.22, 0.22, 0.22);
  const evenNodeMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.55,
    roughness: 0.3
  });
  const oddNodeMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.55,
    roughness: 0.3
  });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const node = new THREE.Mesh(nodeGeo, i % 2 === 0 ? evenNodeMat : oddNodeMat);
    node.position.set(Math.cos(a) * 1.5, Math.sin(a * 2) * 0.5, Math.sin(a) * 1.5);
    root.add(node);
    nodes.push({ mesh: node, a });
  }

  return (dt, t, boost) => {
    wireCube.rotation.y += dt * (0.35 + boost * 1.8);
    wireCube.rotation.x += dt * (0.18 + boost * 0.9);
    core.rotation.y -= dt * (0.75 + boost * 2.5);
    nodes.forEach((n, i) => {
      const ang = n.a + t * (0.85 + boost * 2.2);
      n.mesh.position.set(Math.cos(ang) * 1.48, Math.sin(ang * 2 + i) * 0.55, Math.sin(ang) * 1.48);
      n.mesh.rotation.y += dt * 1.5;
    });
    coreMat.emissiveIntensity = 0.52 + Math.sin(t * 3.0) * 0.16 + boost * 0.85;
  };
}

/**
 * Mounts a lightweight, interactive 3D Concept Explainer miniature inside Stage 1.
 * Spin, zoom, or tap the sculpture to trigger a playful energy pulse.
 */
export function mountConceptExplainer(canvas, opts = {}) {
  if (!canvas) {
    return { dispose() {}, resetCamera() {}, pulse() {}, isFallback: true };
  }

  const moduleId = opts.moduleId || 'physics';
  const levelId = Number(opts.levelId) || 1;
  const accentHex = parseHexColor(opts.accent, 0x38bdf8);
  const secHex = parseHexColor(opts.secondaryAccent, 0xa78bfa);

  const ctx = createLabContext(canvas, {
    fov: 42,
    grid: false,
    fog: false,
    motes: true,
    moteSpread: 8
  });

  const { scene, camera } = ctx;
  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 5.6,
    theta: 0.45,
    phi: 1.18,
    minRadius: 3.4,
    maxRadius: 9.5,
    target: new THREE.Vector3(0, -0.1, 0)
  });

  addPlinth(scene, accentHex);

  const root = new THREE.Group();
  root.position.y = 0.05;
  scene.add(root);

  let animateSculpture;
  if (moduleId === 'chemistry') {
    animateSculpture = buildChemistrySculpture(root, accentHex, secHex, levelId);
  } else if (moduleId === 'engineering-architecture') {
    animateSculpture = buildArchitectureSculpture(root, accentHex, secHex, levelId);
  } else if (moduleId === 'world-history') {
    animateSculpture = buildHistorySculpture(root, accentHex, secHex);
  } else if (moduleId === 'algebra-functions') {
    animateSculpture = buildAlgebraSculpture(root, accentHex, secHex, levelId);
  } else if (moduleId === 'psychology-mind') {
    animateSculpture = buildPsychologySculpture(root, accentHex, secHex);
  } else if (moduleId === 'visual-art-design') {
    animateSculpture = buildArtSculpture(root, accentHex, secHex);
  } else if (moduleId === 'computer-science') {
    animateSculpture = buildCSSculpture(root, accentHex, secHex);
  } else {
    animateSculpture = buildPhysicsSculpture(root, accentHex, secHex);
  }

  let boost = 0;
  function pulse() {
    boost = 1.0;
    SFX.tap();
    if (typeof opts.onInteract === 'function') {
      opts.onInteract();
    }
  }

  let downX = 0;
  let downY = 0;
  const onPointerDown = (e) => {
    downX = e.clientX;
    downY = e.clientY;
  };
  const onPointerUp = (e) => {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) < 9) {
      pulse();
    }
  };
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);

  ctx.startLoop((dt, t) => {
    if (boost > 0) {
      boost = Math.max(0, boost - dt * 1.45);
    }
    const bob = Math.sin(t * 1.7) * 0.08;
    const scale = 1 + boost * 0.09;
    root.position.y = 0.05 + bob;
    root.scale.set(scale, scale, scale);
    animateSculpture(dt, t, boost);
  });

  return {
    get isFallback() {
      return ctx.isFallback;
    },
    pulse,
    resetCamera: () => orbit.reset(),
    dispose: () => {
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      orbit.dispose();
      ctx.dispose();
    }
  };
}
