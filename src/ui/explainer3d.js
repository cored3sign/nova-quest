import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../engine/renderer3d.js';
import { createGlowSprite, createProceduralTexture } from '../engine/pbrEngine.js';
import { prefersReducedMotion } from '../engine/gameFeel.js';
import { SFX } from '../engine/sfx.js';

function parseHexColor(hex, fallback) {
  if (typeof hex === 'string' && hex.trim()) {
    const clean = hex.trim().replace('#', '');
    const parsed = parseInt(clean, 16);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function registerPart(parts, obj, ex, ey, ez) {
  parts.push({
    obj: obj,
    restPos: new THREE.Vector3(obj.position.x, obj.position.y, obj.position.z),
    explodeOffset: new THREE.Vector3(ex || 0, ey || 0, ez || 0)
  });
  return obj;
}

function makeHotspot(id, label, title, tip, anchorObj, accentHex) {
  return {
    id: id,
    label: String(label),
    title: title,
    tip: tip,
    anchorObj: anchorObj,
    accent: accentHex
  };
}

function makeAnchor(parent, x, y, z) {
  const anchor = new THREE.Object3D();
  anchor.position.set(x || 0, y || 0, z || 0);
  parent.add(anchor);
  return anchor;
}

function makeCylinderBetween(a, b, radius, material, radialSegs) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radius, radius, len, radialSegs || 8);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

function addPlinth(scene, accentHex, secHex, textures) {
  const plinthGroup = new THREE.Group();
  plinthGroup.position.y = -1.68;

  const metalTex = createProceduralTexture('brushed-metal', 0x334155, 0x0f172a);
  const gridTex = createProceduralTexture('holo-grid', accentHex, secHex);
  textures.push(metalTex, gridTex);

  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    map: metalTex,
    roughness: 0.34,
    metalness: 0.78
  });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.58, 2.86, 0.24, 40), baseMat);
  base.receiveShadow = true;
  plinthGroup.add(base);

  // Lower machined bevel flange
  const flangeMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    map: metalTex,
    roughness: 0.28,
    metalness: 0.85
  });
  const flange = new THREE.Mesh(new THREE.CylinderGeometry(2.88, 2.98, 0.08, 40), flangeMat);
  flange.position.y = -0.14;
  plinthGroup.add(flange);

  // Upper machined trim ring
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.22,
    metalness: 0.9
  });
  const collar = new THREE.Mesh(new THREE.TorusGeometry(2.56, 0.045, 10, 48), collarMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.125;
  plinthGroup.add(collar);

  // Holographic grid top disc
  const topDiscMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    map: gridTex,
    emissive: accentHex,
    emissiveMap: gridTex,
    emissiveIntensity: 0.42,
    roughness: 0.35,
    metalness: 0.45
  });
  const topDisc = new THREE.Mesh(new THREE.CylinderGeometry(2.48, 2.48, 0.03, 40), topDiscMat);
  topDisc.position.y = 0.125;
  topDisc.receiveShadow = true;
  plinthGroup.add(topDisc);

  // Outer luminous energy ring
  const energyRimMat = new THREE.MeshBasicMaterial({
    color: accentHex,
    transparent: true,
    opacity: 0.72
  });
  const energyRim = new THREE.Mesh(new THREE.TorusGeometry(2.68, 0.032, 8, 56), energyRimMat);
  energyRim.rotation.x = Math.PI / 2;
  energyRim.position.y = 0.12;
  plinthGroup.add(energyRim);

  // Secondary subtle outer accent ring
  const outerRingMat = new THREE.MeshBasicMaterial({
    color: secHex,
    transparent: true,
    opacity: 0.36
  });
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(3.04, 0.018, 6, 64), outerRingMat);
  outerRing.rotation.x = Math.PI / 2;
  outerRing.position.y = -0.11;
  plinthGroup.add(outerRing);

  // Subtle dark grounding shadow disc beneath hovering sculpture
  const contactDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.42, 1.42, 0.016, 32),
    new THREE.MeshBasicMaterial({
      color: 0x020617,
      transparent: true,
      opacity: 0.45
    })
  );
  contactDisc.position.y = 0.145;
  plinthGroup.add(contactDisc);

  // Volumetric glow sprites underneath the plinth
  const underGlowA = createGlowSprite(accentHex, 6.2, 0.28);
  underGlowA.position.set(0, -0.35, 0);
  plinthGroup.add(underGlowA);

  const underGlowB = createGlowSprite(secHex, 3.8, 0.22);
  underGlowB.position.set(0, 0.18, 0);
  plinthGroup.add(underGlowB);

  scene.add(plinthGroup);

  return function updatePlinth(t, boost) {
    energyRimMat.opacity = 0.56 + Math.sin(t * 2.2) * 0.14 + boost * 0.28;
    topDiscMat.emissiveIntensity = 0.38 + Math.sin(t * 1.9) * 0.1 + boost * 0.45;
    outerRing.rotation.z = t * 0.08;
    underGlowA.material.opacity = 0.22 + Math.sin(t * 1.6) * 0.05 + boost * 0.16;
  };
}

function buildChemistrySculpture(root, accentHex, secHex, levelId, textures) {
  const parts = [];
  const animated = [];

  const metalTex = createProceduralTexture('brushed-metal', accentHex, 0x0f172a);
  textures.push(metalTex);

  const neutronMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    map: metalTex,
    emissive: accentHex,
    emissiveIntensity: 0.38,
    roughness: 0.26,
    metalness: 0.55
  });
  const protonMat = new THREE.MeshStandardMaterial({
    color: 0xfb7185,
    emissive: 0xe11d48,
    emissiveIntensity: 0.42,
    roughness: 0.24,
    metalness: 0.42
  });
  const shellRingMatA = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.3,
    roughness: 0.18,
    metalness: 0.82
  });
  const shellRingMatB = new THREE.MeshStandardMaterial({
    color: secHex,
    emissive: secHex,
    emissiveIntensity: 0.32,
    roughness: 0.2,
    metalness: 0.78
  });
  const electronMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: secHex,
    emissiveIntensity: 0.9,
    roughness: 0.14,
    metalness: 0.35
  });

  // 1. Multi-nucleon textured nucleus cluster
  const nucleusGroup = new THREE.Group();
  const nucOffsets = [
    [0, 0, 0],
    [0.34, 0.16, 0.14],
    [-0.32, -0.18, 0.16],
    [0.14, -0.28, -0.24],
    [-0.18, 0.26, -0.22],
    [0.24, 0.2, -0.26],
    [-0.28, -0.04, -0.24],
    [0.04, 0.12, 0.36]
  ];
  const nucCount = 6 + (levelId % 3);
  const nucGeo = new THREE.SphereGeometry(0.28, 20, 16);
  for (let i = 0; i < nucCount; i++) {
    const o = nucOffsets[i % nucOffsets.length];
    const m = new THREE.Mesh(nucGeo, i % 2 === 0 ? protonMat : neutronMat);
    m.position.set(o[0], o[1], o[2]);
    nucleusGroup.add(m);
  }
  const nucGlow = createGlowSprite(accentHex, 2.2, 0.42);
  nucleusGroup.add(nucGlow);
  root.add(nucleusGroup);
  registerPart(parts, nucleusGroup, 0, 0.1, 0);

  // Subtle translucent electron cloud aura
  const cloudGroup = new THREE.Group();
  const cloudMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: secHex,
    emissiveIntensity: 0.22,
    roughness: 0.1,
    metalness: 0.15,
    transparent: true,
    opacity: 0.14,
    depthWrite: false
  });
  const cloud = new THREE.Mesh(new THREE.SphereGeometry(1.78, 24, 18), cloudMat);
  cloudGroup.add(cloud);
  root.add(cloudGroup);
  registerPart(parts, cloudGroup, 0, -0.45, -0.85);

  // 2. Tilted metallic/glass orbital shells with glowing valence electrons
  const shellsGroup = new THREE.Group();
  const shellCount = 3;
  let outerElectronAnchor = null;
  for (let s = 0; s < shellCount; s++) {
    const shell = new THREE.Group();
    const radius = 1.05 + s * 0.36;
    const ringMat = s % 2 === 0 ? shellRingMatA : shellRingMatB;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.032, 12, 48), ringMat);
    shell.add(ring);

    const eCount = s === 0 ? 2 : s === 1 ? 2 : 1 + (levelId % 2);
    const eGeo = new THREE.SphereGeometry(0.135, 16, 12);
    for (let e = 0; e < eCount; e++) {
      const ang = (e / eCount) * Math.PI * 2;
      const eWrap = new THREE.Group();
      eWrap.position.set(Math.cos(ang) * radius, Math.sin(ang) * radius, 0);
      const orb = new THREE.Mesh(eGeo, electronMat);
      eWrap.add(orb);
      eWrap.add(createGlowSprite(s % 2 === 0 ? accentHex : secHex, 0.85, 0.65));
      shell.add(eWrap);
      if (s === 1 && e === 0) {
        outerElectronAnchor = makeAnchor(eWrap, 0, 0.18, 0);
      }
    }

    shell.rotation.x = 0.52 + s * 0.78;
    shell.rotation.y = s * 1.05;
    shellsGroup.add(shell);
    animated.push({
      obj: shell,
      rx: s % 2 === 0 ? 0.32 : -0.24,
      ry: 0.58 + s * 0.22
    });
  }
  root.add(shellsGroup);
  registerPart(parts, shellsGroup, 0.85, 0.45, 0.3);

  // 3. Covalent bond bridge + satellite partner atom
  const bondGroup = new THREE.Group();
  const bondMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.55,
    roughness: 0.22,
    metalness: 0.72
  });
  const bondBar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.55, 12), bondMat);
  bondBar.rotation.z = Math.PI / 2;
  bondBar.position.set(1.15, -0.35, 0);
  bondGroup.add(bondBar);

  const bondBar2 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.55, 12), bondMat);
  bondBar2.rotation.z = Math.PI / 2;
  bondBar2.position.set(1.15, -0.18, 0);
  bondGroup.add(bondBar2);

  const partnerAtom = new THREE.Mesh(new THREE.SphereGeometry(0.26, 18, 14), neutronMat);
  partnerAtom.position.set(1.9, -0.27, 0);
  bondGroup.add(partnerAtom);
  bondGroup.add(createGlowSprite(0xfbbf24, 1.05, 0.48));
  bondGroup.children[bondGroup.children.length - 1].position.set(1.9, -0.27, 0);

  root.add(bondGroup);
  registerPart(parts, bondGroup, 1.15, -0.42, 0.35);

  const nucAnchor = makeAnchor(nucleusGroup, -0.15, 0.42, 0.2);
  const bondAnchor = makeAnchor(bondGroup, 1.45, -0.1, 0.15);

  const hotspots = [
    makeHotspot(
      'nucleus',
      '1',
      'Nucleus',
      'Protons (+) and neutrons pack tightly here, holding nearly all of the atom’s mass.',
      nucAnchor,
      accentHex
    ),
    makeHotspot(
      'valence',
      '2',
      'Valence Shell',
      'Outer-shell electrons orbit in quantized energy levels and drive chemical reactions.',
      outerElectronAnchor || makeAnchor(shellsGroup, -1.0, 0.9, 0.4),
      secHex
    ),
    makeHotspot(
      'bond',
      '3',
      'Energy Bond',
      'Sharing electron pairs forms a covalent bridge that lowers energy and locks atoms together.',
      bondAnchor,
      0xfbbf24
    )
  ];

  return {
    parts: parts,
    hotspots: hotspots,
    animate: function (dt, t, boost, spinFactor) {
      root.rotation.y += dt * (0.24 * spinFactor + boost * 1.4);
      for (let i = 0; i < animated.length; i++) {
        const item = animated[i];
        item.obj.rotation.x += dt * item.rx * (0.85 * spinFactor + boost * 2.0);
        item.obj.rotation.y += dt * item.ry * (0.85 * spinFactor + boost * 2.0);
      }
      protonMat.emissiveIntensity = 0.4 + Math.sin(t * 3.1) * 0.15 + boost * 0.72;
      neutronMat.emissiveIntensity = 0.34 + Math.sin(t * 2.6 + 1) * 0.12 + boost * 0.6;
      bondMat.emissiveIntensity = 0.5 + Math.sin(t * 3.4) * 0.16 + boost * 0.75;
      nucGlow.material.opacity = 0.36 + Math.sin(t * 2.5) * 0.08 + boost * 0.25;
    }
  };
}

function buildArchitectureSculpture(root, accentHex, secHex, levelId, textures) {
  const parts = [];
  const metalTex = createProceduralTexture('brushed-metal', 0x64748b, 0x1e293b);
  textures.push(metalTex);

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    map: metalTex,
    roughness: 0.3,
    metalness: 0.82
  });
  const concreteMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.72,
    metalness: 0.22
  });
  const archMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.44,
    roughness: 0.24,
    metalness: 0.65
  });
  const strutMat = new THREE.MeshStandardMaterial({
    color: secHex,
    emissive: secHex,
    emissiveIntensity: 0.36,
    roughness: 0.28,
    metalness: 0.7
  });
  const cableMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.25,
    metalness: 0.9
  });

  // 1. Brushed-steel piers & concrete deck slabs
  const deckGroup = new THREE.Group();
  const deckSlab = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.2, 1.38), concreteMat);
  deckSlab.position.y = -0.35;
  deckGroup.add(deckSlab);

  const deckEdgeMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.55,
    roughness: 0.3
  });
  const frontRail = new THREE.Mesh(new THREE.BoxGeometry(3.88, 0.05, 0.06), deckEdgeMat);
  frontRail.position.set(0, -0.24, 0.68);
  const backRail = frontRail.clone();
  backRail.position.z = -0.68;
  deckGroup.add(frontRail, backRail);

  // Moving load sensor beacon on the deck
  const beaconWrap = new THREE.Group();
  beaconWrap.position.set(0, -0.04, 0);
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.72,
    roughness: 0.18,
    metalness: 0.5
  });
  const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), beaconMat);
  beaconWrap.add(beacon);
  beaconWrap.add(createGlowSprite(0xfbbf24, 1.0, 0.62));
  deckGroup.add(beaconWrap);

  root.add(deckGroup);
  registerPart(parts, deckGroup, 0, -0.45, 0.45);

  const piersGroup = new THREE.Group();
  const pierGeo = new THREE.BoxGeometry(0.36, 1.32, 1.15);
  const capGeo = new THREE.BoxGeometry(0.48, 0.14, 1.28);
  const pL = new THREE.Mesh(pierGeo, steelMat);
  pL.position.set(-1.5, -0.96, 0);
  const pR = new THREE.Mesh(pierGeo, steelMat);
  pR.position.set(1.5, -0.96, 0);
  const cL = new THREE.Mesh(capGeo, concreteMat);
  cL.position.set(-1.5, -0.28, 0);
  const cR = new THREE.Mesh(capGeo, concreteMat);
  cR.position.set(1.5, -0.28, 0);
  piersGroup.add(pL, pR, cL, cR);
  root.add(piersGroup);
  registerPart(parts, piersGroup, 0, -0.82, 0);

  // 2. Arched glowing keystone rib (front + back)
  const archGroup = new THREE.Group();
  const archF = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.09, 12, 40, Math.PI), archMat);
  archF.position.set(0, -0.32, 0.5);
  const archB = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.09, 12, 40, Math.PI), archMat);
  archB.position.set(0, -0.32, -0.5);
  const keystone = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 1.2), beaconMat);
  keystone.position.set(0, 1.2, 0);
  archGroup.add(archF, archB, keystone);
  archGroup.add(createGlowSprite(accentHex, 1.3, 0.45));
  archGroup.children[archGroup.children.length - 1].position.set(0, 1.2, 0);
  root.add(archGroup);
  registerPart(parts, archGroup, 0, 0.92, -0.15);

  // 3. Triangulated cross-bracing struts & suspension cables
  const trussGroup = new THREE.Group();
  const bays = 5 + (levelId % 2);
  const prevTop = [];
  for (let i = 0; i < bays; i++) {
    const f = i / (bays - 1) - 0.5;
    const x = f * 2.55;
    const h = Math.max(0.26, Math.sqrt(Math.max(0, 1.52 * 1.52 - x * x)));
    const topF = new THREE.Vector3(x, -0.32 + h, 0.5);
    const botF = new THREE.Vector3(x, -0.28, 0.5);
    const topB = new THREE.Vector3(x, -0.32 + h, -0.5);
    const botB = new THREE.Vector3(x, -0.28, -0.5);

    trussGroup.add(makeCylinderBetween(botF, topF, 0.036, strutMat, 8));
    trussGroup.add(makeCylinderBetween(botB, topB, 0.036, strutMat, 8));
    trussGroup.add(makeCylinderBetween(topF, topB, 0.03, cableMat, 8));

    if (prevTop.length) {
      const p = prevTop[prevTop.length - 1];
      trussGroup.add(makeCylinderBetween(p.botF, topF, 0.022, cableMat, 6));
      trussGroup.add(makeCylinderBetween(p.botB, topB, 0.022, cableMat, 6));
    }
    prevTop.push({ botF: botF, botB: botB });
  }
  root.add(trussGroup);
  registerPart(parts, trussGroup, 0, 0.35, -0.78);

  const hotspots = [
    makeHotspot(
      'arch',
      '1',
      'Arch Rib',
      'Curved geometry turns downward gravity load into outward compression toward the piers.',
      makeAnchor(archGroup, 0, 1.38, 0.12),
      accentHex
    ),
    makeHotspot(
      'truss',
      '2',
      'Truss Bracing',
      'Triangles cannot shear out of shape—cross-struts share tension and stop wobbling.',
      makeAnchor(trussGroup, -0.85, 0.65, 0.56),
      secHex
    ),
    makeHotspot(
      'deck',
      '3',
      'Load Deck',
      'The moving load transfers force into the deck slab, then straight through hangers to the arch.',
      makeAnchor(beaconWrap, 0, 0.34, 0),
      0xfbbf24
    )
  ];

  return {
    parts: parts,
    hotspots: hotspots,
    animate: function (dt, t, boost, spinFactor) {
      root.rotation.y += dt * (0.2 * spinFactor + boost * 1.3);
      beaconWrap.position.x = Math.sin(t * (1.15 + boost * 2.1)) * 1.3;
      beacon.rotation.y += dt * (1.8 + boost * 3.0);
      archMat.emissiveIntensity = 0.42 + Math.sin(t * 2.4) * 0.14 + boost * 0.78;
      strutMat.emissiveIntensity = 0.34 + Math.sin(t * 2.8 + 0.8) * 0.12 + boost * 0.65;
    }
  };
}

function buildPhysicsSculpture(root, accentHex, secHex, textures) {
  const parts = [];
  const planetTex = createProceduralTexture('planet-banded', accentHex, secHex);
  const solarTex = createProceduralTexture('planet-cyber', 0x38bdf8, 0x0f172a);
  textures.push(planetTex, solarTex);

  // 1. Banded textured planet core + atmospheric glow shell
  const planetGroup = new THREE.Group();
  const planetMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: planetTex,
    emissive: accentHex,
    emissiveIntensity: 0.24,
    roughness: 0.45,
    metalness: 0.2
  });
  const planet = new THREE.Mesh(new THREE.SphereGeometry(0.84, 32, 24), planetMat);
  planetGroup.add(planet);

  const atmoMat = new THREE.MeshBasicMaterial({
    color: accentHex,
    transparent: true,
    opacity: 0.18,
    side: THREE.BackSide,
    depthWrite: false
  });
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(0.98, 28, 20), atmoMat);
  planetGroup.add(atmo);
  planetGroup.add(createGlowSprite(accentHex, 2.85, 0.34));

  root.add(planetGroup);
  registerPart(parts, planetGroup, -0.55, 0.08, 0);

  // 2. Inclined orbital ring
  const orbitGroup = new THREE.Group();
  orbitGroup.rotation.x = Math.PI / 2.35;
  orbitGroup.rotation.y = 0.22;
  const ringMat = new THREE.MeshStandardMaterial({
    color: secHex,
    emissive: secHex,
    emissiveIntensity: 0.48,
    roughness: 0.22,
    metalness: 0.72,
    transparent: true,
    opacity: 0.78
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.66, 0.036, 10, 64), ringMat);
  orbitGroup.add(ring);

  // 3. Detailed satellite probe + velocity & centripetal vectors
  const satPivot = new THREE.Group();
  const satProbe = new THREE.Group();
  satProbe.position.set(1.66, 0, 0);

  const satBodyMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.38,
    roughness: 0.24,
    metalness: 0.85
  });
  const satBody = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.34, 12), satBodyMat);
  satBody.rotation.z = Math.PI / 2;
  satProbe.add(satBody);

  const dish = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.1, 14, 1, true),
    new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.22,
      metalness: 0.9,
      side: THREE.DoubleSide
    })
  );
  dish.rotation.z = -Math.PI / 2;
  dish.position.set(-0.22, 0, 0);
  satProbe.add(dish);

  const panelMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    map: solarTex,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.65
  });
  const panelGeo = new THREE.BoxGeometry(0.18, 0.56, 0.025);
  const wingL = new THREE.Mesh(panelGeo, panelMat);
  wingL.position.set(0, 0.42, 0);
  const wingR = new THREE.Mesh(panelGeo, panelMat);
  wingR.position.set(0, -0.42, 0);
  satProbe.add(wingL, wingR);
  satProbe.add(createGlowSprite(0xfbbf24, 0.9, 0.5));

  // Velocity tangent arrow (green)
  const velArrow = new THREE.ArrowHelper(
    new THREE.Vector3(0, -1, 0),
    new THREE.Vector3(0, 0, 0),
    0.96,
    0x34d399,
    0.26,
    0.15
  );
  satProbe.add(velArrow);

  // Inward centripetal force arrow (rose)
  const pullArrow = new THREE.ArrowHelper(
    new THREE.Vector3(-1, 0, 0),
    new THREE.Vector3(0, 0, 0),
    0.78,
    0xfb7185,
    0.22,
    0.14
  );
  satProbe.add(pullArrow);

  satPivot.add(satProbe);
  orbitGroup.add(satPivot);
  root.add(orbitGroup);
  registerPart(parts, orbitGroup, 0.65, 0.55, 0.25);

  const hotspots = [
    makeHotspot(
      'gravity',
      '1',
      'Gravity Core',
      'Mass bends spacetime inward, creating the pull that traps satellites in curved orbit.',
      makeAnchor(planetGroup, -0.25, 0.85, 0.25),
      accentHex
    ),
    makeHotspot(
      'velocity',
      '2',
      'Orbit Vector',
      'Tangential speed keeps the probe falling past the horizon instead of dropping straight down.',
      makeAnchor(satProbe, 0.12, -0.62, 0.12),
      0x34d399
    ),
    makeHotspot(
      'centripetal',
      '3',
      'Centripetal Pull',
      'Gravity acts perpendicular to motion, curving the straight-line inertia into a smooth loop.',
      makeAnchor(satProbe, -0.58, 0.16, 0.1),
      0xfb7185
    )
  ];

  return {
    parts: parts,
    hotspots: hotspots,
    animate: function (dt, t, boost, spinFactor) {
      planet.rotation.y += dt * (0.28 * spinFactor + boost * 1.6);
      satPivot.rotation.z -= dt * (0.82 * spinFactor + boost * 2.4);
      planetMat.emissiveIntensity = 0.22 + Math.sin(t * 2.3) * 0.08 + boost * 0.5;
      ringMat.emissiveIntensity = 0.44 + Math.sin(t * 2.1) * 0.12 + boost * 0.55;
    }
  };
}

function buildHistorySculpture(root, accentHex, secHex, textures) {
  const parts = [];
  const brassTex = createProceduralTexture('brushed-metal', 0xfbbf24, 0x78350f);
  textures.push(brassTex);

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    map: brassTex,
    emissive: accentHex,
    emissiveIntensity: 0.24,
    roughness: 0.24,
    metalness: 0.88
  });
  const patinaMat = new THREE.MeshStandardMaterial({
    color: secHex,
    map: brassTex,
    emissive: secHex,
    emissiveIntensity: 0.28,
    roughness: 0.3,
    metalness: 0.78
  });

  // 1. Engraved meridian rings
  const ringsGroup = new THREE.Group();
  const outer = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.08, 12, 52), brassMat);
  const outerBeadGeo = new THREE.SphereGeometry(0.055, 8, 8);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const tick = new THREE.Mesh(outerBeadGeo, brassMat);
    tick.position.set(Math.cos(a) * 1.66, Math.sin(a) * 1.66, 0);
    outer.add(tick);
  }
  const mid = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.055, 10, 44), patinaMat);
  mid.rotation.x = Math.PI / 2.55;
  const latArc = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.036, 10, 36), brassMat);
  latArc.rotation.y = Math.PI / 3;
  ringsGroup.add(outer, mid, latArc);
  root.add(ringsGroup);
  registerPart(parts, ringsGroup, -0.55, 0.25, 0);

  // 2. Floating compass crown at apex
  const crownGroup = new THREE.Group();
  crownGroup.position.set(0, 1.72, 0);
  const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 10, 24), brassMat);
  const crownPin = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 8), patinaMat);
  crownPin.position.y = -0.18;
  crownPin.rotation.z = Math.PI;
  crownGroup.add(crownRing, crownPin);
  root.add(crownGroup);
  registerPart(parts, crownGroup, 0, 0.85, 0);

  // 3. Brushed-metal alidade sighting rule
  const alidadeGroup = new THREE.Group();
  const bar = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.09, 0.06), brassMat);
  const sightL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, 0.12), patinaMat);
  sightL.position.set(-1.12, 0.14, 0);
  const sightR = sightL.clone();
  sightR.position.x = 1.12;
  alidadeGroup.add(bar, sightL, sightR);
  alidadeGroup.rotation.z = 0.48;
  root.add(alidadeGroup);
  registerPart(parts, alidadeGroup, 0.72, -0.35, 0.65);

  // 4. Central golden star core
  const coreGroup = new THREE.Group();
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.75,
    roughness: 0.16,
    metalness: 0.55
  });
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), coreMat);
  coreGroup.add(core);
  coreGroup.add(createGlowSprite(0xfbbf24, 1.85, 0.48));
  root.add(coreGroup);
  registerPart(parts, coreGroup, 0, 0.05, 0.55);

  const hotspots = [
    makeHotspot(
      'meridian',
      '1',
      'Meridian Ring',
      'Graduated brass rings mapped star altitudes so travelers could measure latitude anywhere.',
      makeAnchor(outer, 0, 1.48, 0.12),
      accentHex
    ),
    makeHotspot(
      'alidade',
      '2',
      'Sighting Rule',
      'Rotating the alidade aligns two peepholes with a star to read its exact angle in degrees.',
      makeAnchor(alidadeGroup, 1.08, 0.26, 0.12),
      secHex
    ),
    makeHotspot(
      'core',
      '3',
      'Star Core',
      'The central pivot anchors the heavens to local time—turning sky charts into a pocket computer.',
      makeAnchor(coreGroup, 0, 0.42, 0.15),
      0xfbbf24
    )
  ];

  return {
    parts: parts,
    hotspots: hotspots,
    animate: function (dt, t, boost, spinFactor) {
      outer.rotation.y += dt * (0.28 * spinFactor + boost * 1.4);
      mid.rotation.z -= dt * (0.42 * spinFactor + boost * 1.9);
      latArc.rotation.x += dt * (0.58 * spinFactor + boost * 2.2);
      alidadeGroup.rotation.z = 0.48 + Math.sin(t * 0.85) * 0.32;
      core.rotation.y -= dt * (0.85 * spinFactor + boost * 2.6);
      coreGroup.position.y = Math.sin(t * 2.1) * 0.07;
      brassMat.emissiveIntensity = 0.22 + Math.sin(t * 2.2) * 0.08 + boost * 0.6;
    }
  };
}

function buildAlgebraSculpture(root, accentHex, secHex, levelId, textures) {
  const parts = [];
  const gridTex = createProceduralTexture('holo-grid', accentHex, secHex);
  textures.push(gridTex);

  // 1. Holo-grid coordinate stage
  const stageGroup = new THREE.Group();
  const stageMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    map: gridTex,
    emissive: accentHex,
    emissiveMap: gridTex,
    emissiveIntensity: 0.4,
    roughness: 0.3,
    metalness: 0.55,
    transparent: true,
    opacity: 0.88
  });
  const stagePlane = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.06, 1.85), stageMat);
  stagePlane.position.y = -0.95;
  stageGroup.add(stagePlane);

  const axisMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    emissive: secHex,
    emissiveIntensity: 0.22,
    roughness: 0.3,
    metalness: 0.78
  });
  const axisX = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 3.65, 8), axisMat);
  axisX.rotation.z = Math.PI / 2;
  axisX.position.y = -0.88;
  const axisY = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.55, 8), axisMat);
  axisY.position.y = 0.36;
  stageGroup.add(axisX, axisY);
  root.add(stageGroup);
  registerPart(parts, stageGroup, 0, -0.58, 0);

  // Function shape varies by levelId: sine wave vs parabola vs exponential
  const mode = levelId % 3;
  const evalY = function (x) {
    if (mode === 0) return Math.sin(x * 1.85) * 0.68 + 0.15;
    if (mode === 1) return x * x * 0.46 - 0.58;
    return Math.exp(x * 0.82) * 0.44 - 0.78;
  };

  // 2. Extruded curved TubeGeometry along CatmullRomCurve3
  const curveGroup = new THREE.Group();
  const samplePts = [];
  for (let i = -16; i <= 16; i++) {
    const x = i * 0.1;
    samplePts.push(new THREE.Vector3(x, Math.min(1.25, Math.max(-0.85, evalY(x))), 0));
  }
  const curve = new THREE.CatmullRomCurve3(samplePts);
  const tubeMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.58,
    roughness: 0.2,
    metalness: 0.65
  });
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.068, 8, false), tubeMat);
  curveGroup.add(tube);

  // Floating coordinate pillars below key samples
  const pillarMat = new THREE.MeshStandardMaterial({
    color: secHex,
    emissive: secHex,
    emissiveIntensity: 0.32,
    roughness: 0.28,
    metalness: 0.55,
    transparent: true,
    opacity: 0.65
  });
  const sampleX = [-1.2, -0.6, 0, 0.6, 1.2];
  for (let i = 0; i < sampleX.length; i++) {
    const sx = sampleX[i];
    const sy = Math.min(1.25, Math.max(-0.85, evalY(sx)));
    const h = Math.max(0.12, sy + 0.88);
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, h, 8), pillarMat);
    pillar.position.set(sx, -0.88 + h * 0.5, 0);
    curveGroup.add(pillar);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), pillarMat);
    dot.position.set(sx, sy, 0);
    curveGroup.add(dot);
  }
  root.add(curveGroup);
  registerPart(parts, curveGroup, 0, 0.48, 0.25);

  // 3. Moving tangent-beacon sphere with glow sprite
  const beaconWrap = new THREE.Group();
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.82,
    roughness: 0.16,
    metalness: 0.35
  });
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.19, 18, 14), beaconMat);
  beaconWrap.add(beacon);
  beaconWrap.add(createGlowSprite(0xfbbf24, 1.15, 0.68));
  root.add(beaconWrap);
  registerPart(parts, beaconWrap, 0, 0.65, 0.72);

  const vertexAnchor = makeAnchor(curveGroup, 0, Math.min(1.25, Math.max(-0.85, evalY(0))) + 0.18, 0.18);

  const hotspots = [
    makeHotspot(
      'curve',
      '1',
      'Curve Path',
      'Every point along the tube pairs an input x with its exact output f(x) in 3D space.',
      makeAnchor(curveGroup, -0.95, evalY(-0.95) + 0.16, 0.16),
      accentHex
    ),
    makeHotspot(
      'vertex',
      '2',
      'Key Vertex',
      'Critical points reveal turning peaks, y-intercepts, and rapid growth thresholds.',
      vertexAnchor,
      secHex
    ),
    makeHotspot(
      'tangent',
      '3',
      'Slope Tracker',
      'Watch how steeply the glowing beacon climbs—that rate of change is the function’s slope.',
      makeAnchor(beaconWrap, 0, 0.26, 0.12),
      0xfbbf24
    )
  ];

  return {
    parts: parts,
    hotspots: hotspots,
    animate: function (dt, t, boost, spinFactor) {
      root.rotation.y += dt * (0.2 * spinFactor + boost * 1.2);
      const bx = Math.sin(t * (1.05 + boost * 1.9)) * 1.48;
      const by = Math.min(1.25, Math.max(-0.85, evalY(bx)));
      beaconWrap.position.set(bx, by, 0);
      tubeMat.emissiveIntensity = 0.52 + Math.sin(t * 2.5) * 0.14 + boost * 0.68;
      stageMat.emissiveIntensity = 0.36 + Math.sin(t * 2.0) * 0.08 + boost * 0.4;
    }
  };
}

function buildPsychologySculpture(root, accentHex, secHex, textures) {
  const parts = [];
  const metalTex = createProceduralTexture('brushed-metal', secHex, 0x0f172a);
  textures.push(metalTex);

  const nodes = [
    new THREE.Vector3(0, 0.05, 0),
    new THREE.Vector3(1.18, 0.72, 0.38),
    new THREE.Vector3(-1.12, 0.66, -0.34),
    new THREE.Vector3(1.05, -0.68, -0.45),
    new THREE.Vector3(-0.98, -0.62, 0.52),
    new THREE.Vector3(0.18, 1.18, -0.35),
    new THREE.Vector3(0.24, -0.95, 0.78),
    new THREE.Vector3(-0.42, 0.45, 1.05),
    new THREE.Vector3(0.55, -0.18, -1.08)
  ];

  // 1. Central thalamus hub + halo ring
  const hubGroup = new THREE.Group();
  const hubMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    map: metalTex,
    emissive: accentHex,
    emissiveIntensity: 0.56,
    roughness: 0.22,
    metalness: 0.58
  });
  const hub = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), hubMat);
  hub.position.copy(nodes[0]);
  hubGroup.add(hub);
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.76, 0.025, 10, 40),
    new THREE.MeshBasicMaterial({ color: secHex, transparent: true, opacity: 0.65 })
  );
  halo.rotation.x = Math.PI / 2.2;
  hubGroup.add(halo);
  hubGroup.add(createGlowSprite(accentHex, 2.0, 0.45));
  root.add(hubGroup);
  registerPart(parts, hubGroup, 0, 0.15, 0);

  // 2. 8 interconnected synaptic lobes + thick axon bridges
  const lobesGroup = new THREE.Group();
  const linksGroup = new THREE.Group();
  const lobeMat = new THREE.MeshStandardMaterial({
    color: secHex,
    emissive: secHex,
    emissiveIntensity: 0.45,
    roughness: 0.26,
    metalness: 0.45
  });
  const axonMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.34,
    roughness: 0.3,
    metalness: 0.55,
    transparent: true,
    opacity: 0.85
  });
  const lobeGeo = new THREE.SphereGeometry(0.18, 16, 12);
  for (let i = 1; i < nodes.length; i++) {
    const lobe = new THREE.Mesh(lobeGeo, lobeMat);
    lobe.position.copy(nodes[i]);
    lobesGroup.add(lobe);
    linksGroup.add(makeCylinderBetween(nodes[0], nodes[i], 0.03, axonMat, 8));
    if (i > 1) {
      const prev = nodes[i - 1];
      if (nodes[i].distanceTo(prev) < 2.2) {
        linksGroup.add(makeCylinderBetween(prev, nodes[i], 0.018, axonMat, 6));
      }
    }
  }
  root.add(lobesGroup, linksGroup);
  registerPart(parts, lobesGroup, 0.72, 0.55, 0.35);
  registerPart(parts, linksGroup, -0.45, -0.32, -0.42);

  // 3. Racing luminous impulse spheres
  const pulsesGroup = new THREE.Group();
  const pulseMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const pulseA = new THREE.Group();
  pulseA.add(new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), pulseMat));
  pulseA.add(createGlowSprite(0xfbbf24, 0.72, 0.75));
  const pulseB = new THREE.Group();
  pulseB.add(new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), pulseMat));
  pulseB.add(createGlowSprite(accentHex, 0.65, 0.7));
  pulsesGroup.add(pulseA, pulseB);
  root.add(pulsesGroup);
  registerPart(parts, pulsesGroup, 0, 0.1, 0.58);

  const hotspots = [
    makeHotspot(
      'hub',
      '1',
      'Core Hub',
      'The thalamus acts like a high-speed relay station, routing senses to the cortex.',
      makeAnchor(hubGroup, 0, 0.52, 0.15),
      accentHex
    ),
    makeHotspot(
      'synapses',
      '2',
      'Synapse Links',
      'Repeated practice thickens axon pathways so memories and skills fire with less effort.',
      makeAnchor(lobesGroup, 1.1, 0.85, 0.32),
      secHex
    ),
    makeHotspot(
      'impulse',
      '3',
      'Signal Pulse',
      'Electrochemical spikes race between lobes in milliseconds to fuse perception and action.',
      makeAnchor(pulseA, 0, 0.18, 0.1),
      0xfbbf24
    )
  ];

  return {
    parts: parts,
    hotspots: hotspots,
    animate: function (dt, t, boost, spinFactor) {
      root.rotation.y += dt * (0.24 * spinFactor + boost * 1.5);
      halo.rotation.z += dt * (0.62 * spinFactor + boost * 1.8);
      const speed = 1.4 + boost * 2.4;
      const idxA = 1 + (Math.floor(t * speed) % (nodes.length - 1));
      const fracA = (t * speed) % 1;
      pulseA.position.lerpVectors(nodes[0], nodes[idxA], fracA);

      const idxB = 1 + (Math.floor(t * speed * 0.82 + 3) % (nodes.length - 1));
      const fracB = (t * speed * 0.82 + 0.4) % 1;
      pulseB.position.lerpVectors(nodes[idxB], nodes[0], fracB);

      hubMat.emissiveIntensity = 0.5 + Math.sin(t * 3.2) * 0.18 + boost * 0.78;
      lobeMat.emissiveIntensity = 0.4 + Math.sin(t * 2.4 + 1) * 0.12 + boost * 0.6;
    }
  };
}

function buildArtSculpture(root, accentHex, secHex, textures) {
  const parts = [];
  const prismTex = createProceduralTexture('brushed-metal', 0xe0f2fe, accentHex);
  textures.push(prismTex);

  // 1. Faceted translucent crystal prism
  const prismGroup = new THREE.Group();
  const prismMat = new THREE.MeshStandardMaterial({
    color: 0xf0f9ff,
    map: prismTex,
    emissive: accentHex,
    emissiveIntensity: 0.36,
    roughness: 0.08,
    metalness: 0.35,
    transparent: true,
    opacity: 0.84
  });
  const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.92, 0), prismMat);
  prismGroup.add(prism);

  const wirePrism = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.96, 0),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    })
  );
  prismGroup.add(wirePrism);
  prismGroup.add(createGlowSprite(accentHex, 2.1, 0.38));
  root.add(prismGroup);
  registerPart(parts, prismGroup, 0, 0.12, 0);

  // 2. Layered warm/cool HSV color harmony rings + golden-ratio frame
  const ringsGroup = new THREE.Group();
  const ringColors = [0xfb7185, 0xfbbf24, 0x38bdf8];
  const halos = [];
  for (let i = 0; i < ringColors.length; i++) {
    const rMat = new THREE.MeshStandardMaterial({
      color: ringColors[i],
      emissive: ringColors[i],
      emissiveIntensity: 0.48,
      roughness: 0.22,
      metalness: 0.55
    });
    const h = new THREE.Mesh(new THREE.TorusGeometry(1.22 + i * 0.24, 0.036, 10, 48), rMat);
    h.rotation.x = 0.52 + i * 0.72;
    h.rotation.y = i * 1.05;
    ringsGroup.add(h);
    halos.push(h);
  }
  const phiFrame = new THREE.Mesh(
    new THREE.TorusGeometry(1.88, 0.022, 8, 64),
    new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.48 })
  );
  ringsGroup.add(phiFrame);
  root.add(ringsGroup);
  registerPart(parts, ringsGroup, -0.58, 0.45, -0.35);

  // 3. Angled studio key-light emitter cone + glowing focal orb
  const lightGroup = new THREE.Group();
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xfef3c7,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(0.92, 2.2, 24, 1, true), coneMat);
  beam.position.set(1.25, 0.95, 0.25);
  beam.rotation.z = 0.92;
  lightGroup.add(beam);

  const focalOrb = new THREE.Group();
  focalOrb.position.set(1.52, 1.18, 0.25);
  focalOrb.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 16, 12),
      new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.85,
        roughness: 0.15
      })
    )
  );
  focalOrb.add(createGlowSprite(0xfde68a, 1.35, 0.7));
  lightGroup.add(focalOrb);
  root.add(lightGroup);
  registerPart(parts, lightGroup, 0.88, 0.65, 0.42);

  const hotspots = [
    makeHotspot(
      'prism',
      '1',
      'Light Prism',
      'Refraction bends each wavelength differently, splitting white light into a full spectrum.',
      makeAnchor(prismGroup, -0.25, 0.78, 0.3),
      accentHex
    ),
    makeHotspot(
      'harmony',
      '2',
      'Color Harmony',
      'Warm rose/gold hues energize the eye while cool cyan balances depth and contrast.',
      makeAnchor(ringsGroup, -1.25, 0.45, 0.45),
      0xfb7185
    ),
    makeHotspot(
      'focal',
      '3',
      'Focal Point',
      'A directional key light carves highlights and shadows that guide where the viewer looks first.',
      makeAnchor(focalOrb, 0, 0.22, 0.1),
      0xfbbf24
    )
  ];

  return {
    parts: parts,
    hotspots: hotspots,
    animate: function (dt, t, boost, spinFactor) {
      prism.rotation.y += dt * (0.38 * spinFactor + boost * 1.9);
      wirePrism.rotation.y = prism.rotation.y;
      prism.rotation.x = Math.sin(t * 0.85) * 0.22;
      wirePrism.rotation.x = prism.rotation.x;
      for (let i = 0; i < halos.length; i++) {
        halos[i].rotation.z += dt * ((i % 2 === 0 ? 0.38 : -0.32) * spinFactor + boost * 1.6);
      }
      phiFrame.rotation.z -= dt * 0.12 * spinFactor;
      prismMat.emissiveIntensity = 0.34 + Math.sin(t * 2.6) * 0.16 + boost * 0.72;
    }
  };
}

function buildCSSculpture(root, accentHex, secHex, textures) {
  const parts = [];
  const cyberTex = createProceduralTexture('planet-cyber', accentHex, 0x0f172a);
  textures.push(cyberTex);

  // 1. Cyber-textured silicon processor wafer base
  const waferGroup = new THREE.Group();
  const waferMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    map: cyberTex,
    emissive: accentHex,
    emissiveMap: cyberTex,
    emissiveIntensity: 0.42,
    roughness: 0.28,
    metalness: 0.72
  });
  const wafer = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.16, 2.65), waferMat);
  wafer.position.y = -1.05;
  waferGroup.add(wafer);
  root.add(waferGroup);
  registerPart(parts, waferGroup, 0, -0.68, 0);

  // 2. Rotating wireframe logic cube + stacked register rings
  const cubeGroup = new THREE.Group();
  const wireCube = new THREE.Mesh(
    new THREE.BoxGeometry(1.88, 1.88, 1.88),
    new THREE.MeshBasicMaterial({
      color: accentHex,
      wireframe: true,
      transparent: true,
      opacity: 0.62
    })
  );
  cubeGroup.add(wireCube);

  const regRingMat = new THREE.MeshStandardMaterial({
    color: secHex,
    emissive: secHex,
    emissiveIntensity: 0.48,
    roughness: 0.2,
    metalness: 0.8
  });
  const regRingA = new THREE.Mesh(new THREE.TorusGeometry(1.24, 0.032, 8, 40), regRingMat);
  regRingA.rotation.x = Math.PI / 2;
  regRingA.position.y = -0.35;
  const regRingB = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.028, 8, 40), regRingMat);
  regRingB.rotation.x = Math.PI / 2;
  regRingB.position.y = 0.35;
  cubeGroup.add(regRingA, regRingB);
  root.add(cubeGroup);
  registerPart(parts, cubeGroup, -0.68, 0.48, 0);

  // 3. Hovering binary octahedron core with glow sprite
  const coreGroup = new THREE.Group();
  const coreMat = new THREE.MeshStandardMaterial({
    color: secHex,
    emissive: accentHex,
    emissiveIntensity: 0.68,
    roughness: 0.16,
    metalness: 0.72
  });
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), coreMat);
  coreGroup.add(core);
  coreGroup.add(createGlowSprite(accentHex, 2.0, 0.5));
  root.add(coreGroup);
  registerPart(parts, coreGroup, 0, 0.68, 0.45);

  // 4. 6 orbiting data bus cubes
  const busGroup = new THREE.Group();
  const nodes = [];
  const nodeGeo = new THREE.BoxGeometry(0.24, 0.24, 0.24);
  const evenNodeMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.62,
    roughness: 0.24,
    metalness: 0.6
  });
  const oddNodeMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.62,
    roughness: 0.24,
    metalness: 0.6
  });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const node = new THREE.Mesh(nodeGeo, i % 2 === 0 ? evenNodeMat : oddNodeMat);
    node.position.set(Math.cos(a) * 1.54, Math.sin(a * 2) * 0.45, Math.sin(a) * 1.54);
    busGroup.add(node);
    nodes.push({ mesh: node, a: a });
  }
  root.add(busGroup);
  registerPart(parts, busGroup, 0.85, 0.25, -0.35);

  const hotspots = [
    makeHotspot(
      'logic-cube',
      '1',
      'Logic Cube',
      'Nested Boolean gates turn simple 0s and 1s into decisions, loops, and complex algorithms.',
      makeAnchor(cubeGroup, -0.92, 0.92, 0.55),
      accentHex
    ),
    makeHotspot(
      'neural-core',
      '2',
      'Neural Core',
      'The central ALU executes math and state updates every clock cycle, millions of times per second.',
      makeAnchor(coreGroup, 0, 0.65, 0.15),
      secHex
    ),
    makeHotspot(
      'data-bus',
      '3',
      'Data Bus',
      'Packetized buses carry instructions and memory values cleanly between processor registers.',
      makeAnchor(nodes[0].mesh, 0, 0.24, 0.1),
      0x34d399
    )
  ];

  return {
    parts: parts,
    hotspots: hotspots,
    animate: function (dt, t, boost, spinFactor) {
      wireCube.rotation.y += dt * (0.3 * spinFactor + boost * 1.6);
      wireCube.rotation.x += dt * (0.14 * spinFactor + boost * 0.85);
      regRingA.rotation.z += dt * 0.45 * spinFactor;
      regRingB.rotation.z -= dt * 0.55 * spinFactor;
      core.rotation.y -= dt * (0.72 * spinFactor + boost * 2.4);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const ang = n.a + t * (0.78 * spinFactor + boost * 2.0);
        n.mesh.position.set(
          Math.cos(ang) * 1.54,
          Math.sin(ang * 2 + i) * 0.48,
          Math.sin(ang) * 1.54
        );
        n.mesh.rotation.y += dt * 1.5;
      }
      coreMat.emissiveIntensity = 0.62 + Math.sin(t * 3.0) * 0.16 + boost * 0.8;
    }
  };
}

/**
 * Mounts an interactive, textured PBR 3D Concept Explainer inside Stage 1
 * with live-projected 3D hotspot callout pins and CAD-style Exploded View.
 */
export function mountConceptExplainer(canvas, opts = {}) {
  if (!canvas) {
    return {
      isFallback: true,
      pulse: function () {},
      resetCamera: function () {},
      setExploded: function () {},
      isExploded: function () { return false; },
      setAutoSpin: function () {},
      toggleAutoSpin: function () { return false; },
      isAutoSpin: function () { return false; },
      setHotspotsVisible: function () {},
      focusHotspot: function () {},
      getHotspots: function () { return []; },
      dispose: function () {}
    };
  }

  const moduleId = opts.moduleId || 'physics';
  const levelId = Number(opts.levelId) || 1;
  const accentHex = parseHexColor(opts.accent, 0x38bdf8);
  const secHex = parseHexColor(opts.secondaryAccent, 0xa78bfa);
  const overlayEl = opts.overlayEl || null;
  const onHotspotSelect = typeof opts.onHotspotSelect === 'function' ? opts.onHotspotSelect : null;
  const onInteract = typeof opts.onInteract === 'function' ? opts.onInteract : null;

  const ctx = createLabContext(canvas, {
    fov: 42,
    grid: false,
    fog: true,
    fogDensity: 0.012,
    motes: true,
    moteSpread: 10,
    env: true,
    backdrop: true,
    backdropAccent: accentHex,
    backdropSecondary: secHex
  });

  const scene = ctx.scene;
  const camera = ctx.camera;
  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 5.85,
    theta: 0.48,
    phi: 1.18,
    minRadius: 3.2,
    maxRadius: 10.2,
    target: new THREE.Vector3(0, -0.08, 0)
  });

  const textures = [];
  const updatePlinth = addPlinth(scene, accentHex, secHex, textures);

  const root = new THREE.Group();
  root.position.y = 0.06;
  scene.add(root);

  let built;
  if (moduleId === 'chemistry') {
    built = buildChemistrySculpture(root, accentHex, secHex, levelId, textures);
  } else if (moduleId === 'engineering-architecture') {
    built = buildArchitectureSculpture(root, accentHex, secHex, levelId, textures);
  } else if (moduleId === 'world-history') {
    built = buildHistorySculpture(root, accentHex, secHex, textures);
  } else if (moduleId === 'algebra-functions') {
    built = buildAlgebraSculpture(root, accentHex, secHex, levelId, textures);
  } else if (moduleId === 'psychology-mind') {
    built = buildPsychologySculpture(root, accentHex, secHex, textures);
  } else if (moduleId === 'visual-art-design') {
    built = buildArtSculpture(root, accentHex, secHex, textures);
  } else if (moduleId === 'computer-science') {
    built = buildCSSculpture(root, accentHex, secHex, textures);
  } else {
    built = buildPhysicsSculpture(root, accentHex, secHex, textures);
  }

  const parts = built.parts || [];
  const hotspots = built.hotspots || [];
  const animateSculpture = built.animate;

  let boost = 0;
  let exploded = false;
  let explodeAlpha = 0;
  let autoSpin = !prefersReducedMotion();
  let hotspotsVisible = true;
  let activeHotspotIdx = -1;
  let disposed = false;

  // Create live-projected DOM hotspot pins when overlayEl is provided
  const pinEls = [];
  const pinHandlers = [];
  if (overlayEl && hotspots.length) {
    for (let i = 0; i < hotspots.length; i++) {
      const h = hotspots[i];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hotspot-pin';
      btn.setAttribute('data-hotspot-idx', String(i));
      btn.setAttribute('aria-label', h.label + ' ' + h.title);
      btn.title = h.title;
      btn.textContent = h.label;
      btn.style.position = 'absolute';
      btn.style.left = '0';
      btn.style.top = '0';
      btn.style.willChange = 'transform';
      const idxCopy = i;
      const handler = function (ev) {
        ev.stopPropagation();
        focusHotspot(idxCopy);
      };
      btn.addEventListener('click', handler);
      overlayEl.appendChild(btn);
      pinEls.push(btn);
      pinHandlers.push({ el: btn, fn: handler });
    }
  }

  function syncPinActiveState() {
    for (let i = 0; i < pinEls.length; i++) {
      pinEls[i].classList.toggle('hotspot-pin-active', i === activeHotspotIdx);
    }
  }

  function pulse() {
    boost = 1.0;
    SFX.tap();
    if (onInteract) {
      onInteract();
    }
  }

  function focusHotspot(idx) {
    if (idx < 0 || idx >= hotspots.length) return;
    activeHotspotIdx = idx;
    syncPinActiveState();
    boost = Math.max(boost, 0.85);
    SFX.tap();
    if (onHotspotSelect) {
      onHotspotSelect(hotspots[idx], idx);
    }
  }

  function setExploded(flag) {
    exploded = Boolean(flag);
  }

  function setAutoSpin(flag) {
    autoSpin = Boolean(flag);
  }

  function toggleAutoSpin() {
    autoSpin = !autoSpin;
    return autoSpin;
  }

  function setHotspotsVisible(flag) {
    hotspotsVisible = Boolean(flag);
    if (!hotspotsVisible) {
      for (let i = 0; i < pinEls.length; i++) {
        pinEls[i].style.display = 'none';
      }
    }
  }

  let downX = 0;
  let downY = 0;
  const onPointerDown = function (e) {
    downX = e.clientX;
    downY = e.clientY;
  };
  const onPointerUp = function (e) {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) < 9) {
      pulse();
    }
  };
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);

  // Cache viewport dimensions so the animation loop never forces layout reflow
  let viewW = Math.max(1, canvas.clientWidth || 360);
  let viewH = Math.max(1, canvas.clientHeight || 270);
  const updateCachedSize = function () {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w > 0) viewW = w;
    if (h > 0) viewH = h;
  };
  window.addEventListener('resize', updateCachedSize);

  let resizeObserver = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(updateCachedSize);
    resizeObserver.observe(canvas);
  }

  // Pre-allocated projection vector (zero allocations per frame)
  const _projVec = new THREE.Vector3();

  ctx.startLoop(function (dt, t) {
    if (disposed) return;

    const clampedDt = dt > 0.08 ? 0.08 : dt;
    if (boost > 0) {
      boost = Math.max(0, boost - clampedDt * 1.45);
    }

    // Frame-rate-independent explode damping
    const targetExplode = exploded ? 1 : 0;
    const lerpFactor = 1 - Math.exp(-8 * clampedDt);
    explodeAlpha += (targetExplode - explodeAlpha) * lerpFactor;

    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      p.obj.position.set(
        p.restPos.x + p.explodeOffset.x * explodeAlpha,
        p.restPos.y + p.explodeOffset.y * explodeAlpha,
        p.restPos.z + p.explodeOffset.z * explodeAlpha
      );
    }

    const reduced = prefersReducedMotion();
    const spinFactor = autoSpin && !reduced ? 1 : 0;
    const bob = reduced ? 0 : Math.sin(t * 1.65) * 0.065;
    const scale = 1 + boost * 0.08;
    root.position.y = 0.06 + bob;
    root.scale.set(scale, scale, scale);

    animateSculpture(clampedDt, t, boost, spinFactor);
    updatePlinth(t, boost);

    // Live-project 3D hotspot anchors into overlayEl
    if (pinEls.length && hotspotsVisible) {
      scene.updateMatrixWorld();
      const pad = 20;
      const halfW = viewW * 0.5;
      const halfH = viewH * 0.5;
      for (let i = 0; i < pinEls.length; i++) {
        const el = pinEls[i];
        const anchor = hotspots[i].anchorObj;
        anchor.getWorldPosition(_projVec);
        _projVec.project(camera);
        if (_projVec.z < -1 || _projVec.z > 1) {
          el.style.display = 'none';
        } else {
          let sx = _projVec.x * halfW + halfW;
          let sy = -_projVec.y * halfH + halfH;
          if (sx < pad) sx = pad;
          else if (sx > viewW - pad) sx = viewW - pad;
          if (sy < pad) sy = pad;
          else if (sy > viewH - pad) sy = viewH - pad;
          el.style.display = '';
          el.style.transform =
            'translate3d(' + Math.round(sx) + 'px, ' + Math.round(sy) + 'px, 0) translate(-50%, -50%)';
        }
      }
    }
  });

  return {
    get isFallback() {
      return ctx.isFallback;
    },
    pulse: pulse,
    resetCamera: function () {
      orbit.reset();
    },
    setExploded: setExploded,
    isExploded: function () {
      return exploded;
    },
    setAutoSpin: setAutoSpin,
    toggleAutoSpin: toggleAutoSpin,
    isAutoSpin: function () {
      return autoSpin;
    },
    setHotspotsVisible: setHotspotsVisible,
    focusHotspot: focusHotspot,
    getHotspots: function () {
      return hotspots.slice();
    },
    dispose: function () {
      if (disposed) return;
      disposed = true;
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', updateCachedSize);
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      for (let i = 0; i < pinHandlers.length; i++) {
        const ph = pinHandlers[i];
        ph.el.removeEventListener('click', ph.fn);
        if (ph.el.parentNode) {
          ph.el.parentNode.removeChild(ph.el);
        }
      }
      for (let i = 0; i < textures.length; i++) {
        const tex = textures[i];
        if (tex && typeof tex.dispose === 'function' && !(tex.userData && tex.userData.sharedCache)) {
          tex.dispose();
        }
      }
      orbit.dispose();
      ctx.dispose();
    }
  };
}
