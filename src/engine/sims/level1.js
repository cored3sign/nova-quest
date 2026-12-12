import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../renderer3d.js';
import { SFX } from '../sfx.js';
import { refreshIcons } from '../../ui/icons.js';

const SCALES = [
  {
    lbl: '1 mm',
    obj: 'Grain of Sand',
    pow: '10⁻³ m',
    compareShort: '1,000× smaller',
    compareFull: '0.001 m · 1,000× smaller than 1 m',
    col: 0xfbbf24,
    textClass: 'text-goldStar',
    ringScale: 0.76
  },
  {
    lbl: '1 cm',
    obj: 'Ladybug',
    pow: '10⁻² m',
    compareShort: '100× smaller',
    compareFull: '0.01 m · 100× smaller than 1 m',
    col: 0xfb7185,
    textClass: 'text-coralPop',
    ringScale: 0.92
  },
  {
    lbl: '1 m',
    obj: 'Electric Guitar',
    pow: '10⁰ m',
    compareShort: '1× Base Unit',
    compareFull: '1.0 m · The SI Base Unit of Length',
    col: 0x38bdf8,
    textClass: 'text-skyPop',
    ringScale: 1.08
  },
  {
    lbl: '100 m',
    obj: 'Stadium Arena',
    pow: '10² m',
    compareShort: '100× larger',
    compareFull: '100 m · 100× larger than 1 m',
    col: 0x34d399,
    textClass: 'text-mintPop',
    ringScale: 1.28
  },
  {
    lbl: '1 km',
    obj: 'Suspension Bridge',
    pow: '10³ m',
    compareShort: '1,000× larger',
    compareFull: '1,000 m · 1,000× larger than 1 m',
    col: 0xa78bfa,
    textClass: 'text-violetPop',
    ringScale: 1.48
  }
];

function buildGrainOfSand() {
  const g = new THREE.Group();
  const mainMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.22,
    roughness: 0.32,
    metalness: 0.25
  });
  const lobeMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    emissive: 0xb45309,
    emissiveIntensity: 0.15,
    roughness: 0.28,
    metalness: 0.3
  });

  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.72, 0), mainMat);
  core.scale.set(1.15, 0.85, 0.95);
  core.rotation.set(0.3, 0.4, 0.2);
  g.add(core);

  const lobe1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), lobeMat);
  lobe1.position.set(0.46, 0.18, 0.26);
  lobe1.rotation.set(0.7, 0.2, 0.5);
  g.add(lobe1);

  const lobe2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.38, 0), mainMat);
  lobe2.position.set(-0.44, -0.15, -0.22);
  lobe2.rotation.set(-0.4, 0.8, 0.1);
  g.add(lobe2);

  // Micro-crystal companion flecks
  const speckGeo = new THREE.OctahedronGeometry(0.11, 0);
  const speckCoords = [
    [0.95, 0.55, -0.4],
    [-0.9, 0.42, 0.5],
    [0.25, -0.68, 0.72],
    [-0.62, -0.5, -0.68]
  ];
  for (let i = 0; i < speckCoords.length; i++) {
    const sp = new THREE.Mesh(speckGeo, lobeMat);
    sp.position.set(speckCoords[i][0], speckCoords[i][1], speckCoords[i][2]);
    g.add(sp);
  }
  return g;
}

function buildLadybug() {
  const g = new THREE.Group();
  const shellMat = new THREE.MeshStandardMaterial({
    color: 0xfb7185,
    emissive: 0xbe123c,
    emissiveIntensity: 0.2,
    roughness: 0.22,
    metalness: 0.2
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.35,
    metalness: 0.45
  });
  const accentMat = new THREE.MeshBasicMaterial({ color: 0xfda4af });

  // Domed coral carapace (non-uniformly scaled so Canvas2D renders true ellipsoid)
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.95, 14, 10), shellMat);
  shell.scale.set(0.98, 0.56, 1.18);
  shell.position.set(0, 0.06, -0.08);
  g.add(shell);

  // Dark glossy underside belly plate
  const belly = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.75, 0.14, 14), darkMat);
  belly.scale.set(0.96, 1, 1.16);
  belly.position.set(0, -0.14, -0.08);
  g.add(belly);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 10), darkMat);
  head.position.set(0, 0.04, 1.02);
  g.add(head);

  // Wing seam ridge
  const seam = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.52, 2.02), darkMat);
  seam.position.set(0, 0.18, -0.06);
  g.add(seam);

  // Dorsal spots
  const spotGeo = new THREE.SphereGeometry(0.16, 8, 8);
  const spots = [
    [0.42, 0.42, 0.32],
    [-0.42, 0.42, 0.32],
    [0.46, 0.39, -0.45],
    [-0.46, 0.39, -0.45]
  ];
  for (let i = 0; i < spots.length; i++) {
    const s = new THREE.Mesh(spotGeo, darkMat);
    s.position.set(spots[i][0], spots[i][1], spots[i][2]);
    g.add(s);
  }

  // Two tiny antennae
  const antGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.48, 6);
  const antL = new THREE.Mesh(antGeo, accentMat);
  antL.position.set(-0.18, 0.22, 1.42);
  antL.rotation.set(0.95, 0, 0.35);
  g.add(antL);

  const antR = new THREE.Mesh(antGeo, accentMat);
  antR.position.set(0.18, 0.22, 1.42);
  antR.rotation.set(0.95, 0, -0.35);
  g.add(antR);

  return g;
}

function buildElectricGuitar() {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.22,
    roughness: 0.24,
    metalness: 0.45
  });
  const neckMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.45,
    metalness: 0.3
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.25,
    roughness: 0.2,
    metalness: 0.8
  });

  const guitar = new THREE.Group();
  guitar.position.set(-0.32, 0, 0);
  guitar.rotation.z = -0.18;

  // Lower bout & upper bout silhouette
  const lowerBout = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.88, 0.2), bodyMat);
  lowerBout.position.set(0, -0.68, 0);
  guitar.add(lowerBout);

  const upperBout = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.56, 0.2), bodyMat);
  upperBout.position.set(0.04, -0.06, 0);
  guitar.add(upperBout);

  // Iconic upper cutaway horn
  const horn = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.18), bodyMat);
  horn.position.set(-0.34, 0.26, 0);
  horn.rotation.z = 0.22;
  guitar.add(horn);

  // Fretboard neck
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.62, 0.13), neckMat);
  neck.position.set(0, 0.92, 0.02);
  guitar.add(neck);

  // Headstock
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.48, 0.12), bodyMat);
  head.position.set(0.05, 1.88, 0.02);
  head.rotation.z = -0.16;
  guitar.add(head);

  // Pickups & bridge
  const pickup1 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.11, 0.24), chromeMat);
  pickup1.position.set(0, -0.26, 0.02);
  guitar.add(pickup1);

  const pickup2 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.11, 0.24), chromeMat);
  pickup2.position.set(0, -0.56, 0.02);
  guitar.add(pickup2);

  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.12, 0.24), chromeMat);
  bridge.position.set(0, -0.86, 0.02);
  guitar.add(bridge);

  g.add(guitar);

  // Glowing 1.0 m calibration meter stick beside the guitar
  const rulerVerts = [
    new THREE.Vector3(0.95, -1.15, 0),
    new THREE.Vector3(0.95, 1.55, 0),
    new THREE.Vector3(0.78, -1.15, 0),
    new THREE.Vector3(1.12, -1.15, 0),
    new THREE.Vector3(0.78, 1.55, 0),
    new THREE.Vector3(1.12, 1.55, 0)
  ];
  for (let i = 1; i < 10; i++) {
    const y = -1.15 + (i / 10) * 2.7;
    const len = i === 5 ? 0.16 : 0.09;
    rulerVerts.push(new THREE.Vector3(0.95 - len, y, 0), new THREE.Vector3(0.95 + len, y, 0));
  }
  const rulerGeo = new THREE.BufferGeometry().setFromPoints(rulerVerts);
  const ruler = new THREE.LineSegments(
    rulerGeo,
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 })
  );
  g.add(ruler);

  return g;
}

function buildStadium() {
  const g = new THREE.Group();
  const bowlMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.22,
    roughness: 0.35,
    metalness: 0.3
  });
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.5,
    metalness: 0.35
  });
  const turfMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x047857,
    emissiveIntensity: 0.25,
    roughness: 0.7
  });
  const towerMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.6,
    roughness: 0.3
  });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });

  // Outer & inner tiered stadium bowl rings
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.26, 10, 32), bowlMat);
  outerRing.rotation.x = Math.PI / 2;
  outerRing.scale.set(1.18, 0.88, 1.0);
  outerRing.position.y = 0.24;
  g.add(outerRing);

  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.34, 0.16, 8, 28), innerMat);
  innerRing.rotation.x = Math.PI / 2;
  innerRing.scale.set(1.18, 0.88, 1.0);
  innerRing.position.y = 0.04;
  g.add(innerRing);

  // Emerald playing field
  const pitch = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.08, 1.24), turfMat);
  pitch.position.y = -0.14;
  g.add(pitch);

  // Crisp field pitch markings
  const fieldPts = [
    new THREE.Vector3(-0.96, -0.09, -0.56),
    new THREE.Vector3(0.96, -0.09, -0.56),
    new THREE.Vector3(0.96, -0.09, -0.56),
    new THREE.Vector3(0.96, -0.09, 0.56),
    new THREE.Vector3(0.96, -0.09, 0.56),
    new THREE.Vector3(-0.96, -0.09, 0.56),
    new THREE.Vector3(-0.96, -0.09, 0.56),
    new THREE.Vector3(-0.96, -0.09, -0.56),
    new THREE.Vector3(0, -0.09, -0.56),
    new THREE.Vector3(0, -0.09, 0.56)
  ];
  const fieldLines = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(fieldPts),
    new THREE.LineBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.85 })
  );
  g.add(fieldLines);

  // 4 stadium floodlight towers
  const mastGeo = new THREE.CylinderGeometry(0.045, 0.065, 1.15, 8);
  const headGeo = new THREE.BoxGeometry(0.32, 0.12, 0.12);
  const corners = [
    [1.62, 1.12],
    [-1.62, 1.12],
    [1.62, -1.12],
    [-1.62, -1.12]
  ];
  for (let i = 0; i < corners.length; i++) {
    const cx = corners[i][0];
    const cz = corners[i][1];
    const mast = new THREE.Mesh(mastGeo, towerMat);
    mast.position.set(cx, 0.72, cz);
    g.add(mast);

    const lamp = new THREE.Mesh(headGeo, lampMat);
    lamp.position.set(cx * 0.95, 1.32, cz * 0.95);
    lamp.lookAt(0, 0, 0);
    g.add(lamp);
  }

  return g;
}

function buildSuspensionBridge() {
  const g = new THREE.Group();
  const deckMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.45,
    metalness: 0.5
  });
  const towerMat = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0x6d28d9,
    emissiveIntensity: 0.28,
    roughness: 0.28,
    metalness: 0.45
  });
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xe9d5ff });

  // Roadway deck
  const deck = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.14, 0.66), deckMat);
  deck.position.y = -0.25;
  g.add(deck);

  // Glowing center highway stripe
  const roadLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-2.28, -0.17, 0),
      new THREE.Vector3(2.28, -0.17, 0)
    ]),
    new THREE.LineBasicMaterial({ color: 0xfbbf24 })
  );
  g.add(roadLine);

  // Twin H-frame suspension towers at x = +/-1.12
  const pillarGeo = new THREE.BoxGeometry(0.14, 2.05, 0.14);
  const crossGeo = new THREE.BoxGeometry(0.12, 0.12, 0.68);
  const beaconGeo = new THREE.SphereGeometry(0.08, 8, 8);
  const towerXs = [-1.12, 1.12];
  for (let i = 0; i < towerXs.length; i++) {
    const tx = towerXs[i];
    for (let s = -1; s <= 1; s += 2) {
      const p = new THREE.Mesh(pillarGeo, towerMat);
      p.position.set(tx, 0.42, s * 0.31);
      g.add(p);

      const b = new THREE.Mesh(beaconGeo, beaconMat);
      b.position.set(tx, 1.48, s * 0.31);
      g.add(b);
    }
    const crossTop = new THREE.Mesh(crossGeo, towerMat);
    crossTop.position.set(tx, 1.24, 0);
    g.add(crossTop);

    const crossMid = new THREE.Mesh(crossGeo, towerMat);
    crossMid.position.set(tx, 0.42, 0);
    g.add(crossMid);
  }

  // Parabolic main suspension cables + vertical suspenders on both sides
  function cableY(x) {
    const ax = Math.abs(x);
    if (ax <= 1.12) {
      // Midspan parabola dipping from y = 1.42 at towers down to y = 0.08 at center
      const u = ax / 1.12;
      return 0.08 + 1.34 * u * u;
    }
    // Side spans descending to anchorage at x = +/-2.3
    const u = Math.min(1, (ax - 1.12) / (2.3 - 1.12));
    return 1.42 - 1.62 * Math.pow(u, 1.35);
  }

  const cableMat = new THREE.LineBasicMaterial({ color: 0xc4b5fd });
  const suspenderPts = [];
  const zSides = [-0.31, 0.31];
  for (let s = 0; s < zSides.length; s++) {
    const zs = zSides[s];
    const pts = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const x = -2.3 + (i / steps) * 4.6;
      pts.push(new THREE.Vector3(x, cableY(x), zs));
    }
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), cableMat));

    // Vertical suspender cables
    for (let x = -2.0; x <= 2.01; x += 0.36) {
      if (Math.abs(Math.abs(x) - 1.12) < 0.14) continue;
      suspenderPts.push(new THREE.Vector3(x, -0.18, zs), new THREE.Vector3(x, cableY(x), zs));
    }
  }

  const suspenders = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(suspenderPts),
    new THREE.LineBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.55 })
  );
  g.add(suspenders);

  return g;
}

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 8.6,
    theta: 0.48,
    phi: 1.12,
    target: new THREE.Vector3(0, 1.5, 0),
    minRadius: 5,
    maxRadius: 18
  });

  // Chamber stage root
  const chamber = new THREE.Group();
  chamber.position.set(0, 1.6, 0);
  scene.add(chamber);

  // Build all 5 metric stop silhouettes
  const stopModels = [
    buildGrainOfSand(),
    buildLadybug(),
    buildElectricGuitar(),
    buildStadium(),
    buildSuspensionBridge()
  ];
  for (let i = 0; i < stopModels.length; i++) {
    stopModels[i].visible = i === 2;
    stopModels[i].scale.setScalar(i === 2 ? 1 : 0.01);
    chamber.add(stopModels[i]);
  }

  // Orbiting holographic metric scale rings
  const ringMat1 = new THREE.MeshBasicMaterial({
    color: SCALES[2].col,
    transparent: true,
    opacity: 0.52
  });
  const ringMat2 = new THREE.MeshBasicMaterial({
    color: SCALES[2].col,
    transparent: true,
    opacity: 0.28
  });
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.038, 10, 48), ringMat1);
  outerRing.rotation.x = Math.PI / 2;
  chamber.add(outerRing);

  const tiltedRing = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.022, 8, 44), ringMat2);
  tiltedRing.rotation.set(Math.PI / 2.6, 0.35, 0);
  chamber.add(tiltedRing);

  // Subtle floating metric dust/calibration points
  const ptCoords = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const r = 2.15 + (i % 3) * 0.38;
    const y = ((i % 5) - 2) * 0.42;
    ptCoords.push(Math.cos(a) * r, y, Math.sin(a) * r);
  }
  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute('position', new THREE.Float32BufferAttribute(ptCoords, 3));
  const ptMat = new THREE.PointsMaterial({
    color: SCALES[2].col,
    size: 0.14,
    transparent: true,
    opacity: 0.65
  });
  const dust = new THREE.Points(ptGeo, ptMat);
  chamber.add(dust);

  // Simulation state
  let idx = 2;
  let sawMin = false;
  let sawMax = false;
  let missionDone = false;
  const targetColor = new THREE.Color(SCALES[idx].col);

  // Build static HUD structure once (zero per-frame DOM thrashing)
  hudEl.innerHTML = `
    <span data-hud="pow" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-skyPop">1 m · 10⁰ m</span>
    <span data-hud="cmp" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-slate-200">1× Base Unit</span>
    <span data-hud="bMin" class="px-2 py-1 rounded-lg bg-night/85 border border-white/10 text-[11px] font-mono text-slate-400 inline-flex items-center gap-1"><i data-lucide="circle-dashed" class="w-3 h-3"></i>1 mm</span>
    <span data-hud="bMax" class="px-2 py-1 rounded-lg bg-night/85 border border-white/10 text-[11px] font-mono text-slate-400 inline-flex items-center gap-1"><i data-lucide="circle-dashed" class="w-3 h-3"></i>1 km</span>
  `;

  const hudPow = hudEl.querySelector('[data-hud="pow"]');
  const hudCmp = hudEl.querySelector('[data-hud="cmp"]');
  const hudBMin = hudEl.querySelector('[data-hud="bMin"]');
  const hudBMax = hudEl.querySelector('[data-hud="bMax"]');

  // Build controls deck
  controlsEl.innerHTML = `
    <div class="flex items-center justify-between gap-2 text-xs">
      <span class="text-slate-400 inline-flex items-center gap-1.5 font-semibold">
        <i data-lucide="ruler" class="w-3.5 h-3.5 text-skyPop"></i>Metric Scale
      </span>
      <span data-ctrl="title" class="font-mono font-bold text-skyPop tabular-nums">1 m · Electric Guitar</span>
    </div>
    <input data-ctrl="slider" type="range" min="0" max="4" step="1" value="2" aria-label="Metric Scale Stop" />
    <div class="grid grid-cols-5 gap-1.5">
      ${SCALES.map(
        (s, i) => `
        <button type="button" data-stop="${i}" class="py-1.5 px-1 rounded-lg border text-[11px] font-mono tabular-nums font-semibold transition flex items-center justify-center gap-1 ${
          i === 2
            ? 'bg-skyPop/20 border-skyPop/60 text-skyPop'
            : 'bg-night/70 border-white/10 text-slate-400 hover:text-white'
        }">
          <span>${s.lbl}</span>
        </button>`
      ).join('')}
    </div>
    <div class="flex flex-wrap items-center justify-between gap-1 px-3 py-2 rounded-xl bg-night/70 border border-white/5 text-[11px]">
      <span class="text-slate-400 font-semibold">Compare to 1 m:</span>
      <span data-ctrl="compare" class="font-mono tabular-nums text-slate-200 font-semibold">1.0 m · The SI Base Unit of Length</span>
    </div>
  `;

  const sliderEl = controlsEl.querySelector('[data-ctrl="slider"]');
  const titleEl = controlsEl.querySelector('[data-ctrl="title"]');
  const compareEl = controlsEl.querySelector('[data-ctrl="compare"]');
  const stopBtns = Array.from(controlsEl.querySelectorAll('[data-stop]'));

  function updateVisitedBadges() {
    if (hudBMin) {
      hudBMin.className = sawMin
        ? 'px-2 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-[11px] font-mono font-bold text-mintPop inline-flex items-center gap-1'
        : 'px-2 py-1 rounded-lg bg-night/85 border border-white/10 text-[11px] font-mono text-slate-400 inline-flex items-center gap-1';
      hudBMin.innerHTML = `<i data-lucide="${sawMin ? 'circle-check' : 'circle-dashed'}" class="w-3 h-3"></i>1 mm`;
    }
    if (hudBMax) {
      hudBMax.className = sawMax
        ? 'px-2 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-[11px] font-mono font-bold text-mintPop inline-flex items-center gap-1'
        : 'px-2 py-1 rounded-lg bg-night/85 border border-white/10 text-[11px] font-mono text-slate-400 inline-flex items-center gap-1';
      hudBMax.innerHTML = `<i data-lucide="${sawMax ? 'circle-check' : 'circle-dashed'}" class="w-3 h-3"></i>1 km`;
    }
    refreshIcons(hudEl);
  }

  function syncUI(playSfx) {
    const s = SCALES[idx];

    let badgeChanged = false;
    if (idx === 0 && !sawMin) {
      sawMin = true;
      badgeChanged = true;
    }
    if (idx === 4 && !sawMax) {
      sawMax = true;
      badgeChanged = true;
    }

    sliderEl.value = String(idx);
    titleEl.textContent = `${s.lbl} · ${s.obj}`;
    titleEl.className = `font-mono font-bold tabular-nums ${s.textClass}`;
    compareEl.textContent = s.compareFull;

    hudPow.textContent = `${s.lbl} · ${s.pow}`;
    hudPow.className = `px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold ${s.textClass}`;
    hudCmp.textContent = s.compareShort;

    targetColor.setHex(s.col);

    for (let i = 0; i < stopBtns.length; i++) {
      const btn = stopBtns[i];
      const isSelected = i === idx;
      const isChecked = (i === 0 && sawMin) || (i === 4 && sawMax);
      btn.className = isSelected
        ? `py-1.5 px-1 rounded-lg border text-[11px] font-mono tabular-nums font-bold transition flex items-center justify-center gap-0.5 bg-card border-white/30 ${SCALES[i].textClass}`
        : isChecked
          ? 'py-1.5 px-1 rounded-lg border text-[11px] font-mono tabular-nums font-semibold transition flex items-center justify-center gap-0.5 bg-mintPop/10 border-mintPop/40 text-mintPop'
          : 'py-1.5 px-1 rounded-lg border text-[11px] font-mono tabular-nums font-semibold transition flex items-center justify-center gap-0.5 bg-night/70 border-white/10 text-slate-400 hover:text-white';
      btn.innerHTML = isChecked
        ? `<i data-lucide="check" class="w-3 h-3 shrink-0"></i><span>${SCALES[i].lbl}</span>`
        : `<span>${SCALES[i].lbl}</span>`;
    }
    refreshIcons(controlsEl);

    if (badgeChanged) {
      updateVisitedBadges();
    }

    if (playSfx) SFX.tick();

    if (sawMin && sawMax && !missionDone) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Scale Explorer: 1 mm to 1 km');
      }
    }

    if (typeof onLiveStateChange === 'function') {
      onLiveStateChange(
        `Level 1 Scale Chamber: Viewing ${s.lbl} (${s.obj}, ${s.pow} = ${s.compareShort} vs 1 m). Extremes visited: 1 mm ${sawMin ? 'done' : 'pending'}, 1 km ${sawMax ? 'done' : 'pending'}.`
      );
    }
  }

  function onSliderInput(e) {
    const next = parseInt(e.target.value, 10);
    if (next !== idx) {
      idx = next;
      syncUI(true);
    }
  }

  sliderEl.addEventListener('input', onSliderInput);
  const stopHandlers = [];
  for (let i = 0; i < stopBtns.length; i++) {
    const handler = () => {
      if (idx !== i) {
        idx = i;
        syncUI(true);
      } else {
        SFX.tap();
      }
    };
    stopBtns[i].addEventListener('click', handler);
    stopHandlers.push({ el: stopBtns[i], handler });
  }

  updateVisitedBadges();
  syncUI(false);

  // Smooth scale morphing & ambient holographic orbit
  let currentRingScale = SCALES[idx].ringScale;
  const targetVec = new THREE.Vector3();

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-9 * dt);
    const activeRingTarget = SCALES[idx].ringScale;
    currentRingScale += (activeRingTarget - currentRingScale) * smooth;

    outerRing.scale.setScalar(currentRingScale);
    tiltedRing.scale.setScalar(currentRingScale);
    dust.scale.setScalar(currentRingScale);

    ringMat1.color.lerp(targetColor, smooth);
    ringMat2.color.lerp(targetColor, smooth);
    ptMat.color.lerp(targetColor, smooth);

    outerRing.rotation.z -= 0.45 * dt;
    tiltedRing.rotation.z += 0.32 * dt;
    dust.rotation.y += 0.25 * dt;

    for (let i = 0; i < stopModels.length; i++) {
      const m = stopModels[i];
      const desired = i === idx ? 1 : 0.001;
      if (i === idx) m.visible = true;
      targetVec.set(desired, desired, desired);
      m.scale.lerp(targetVec, smooth);
      if (i !== idx && m.scale.x < 0.03) {
        m.visible = false;
      }
      if (m.visible) {
        m.rotation.y += 0.55 * dt;
        m.position.y = Math.sin(elapsed * 2.0 + i) * 0.08;
      }
    }
  });

  function dispose() {
    sliderEl.removeEventListener('input', onSliderInput);
    for (let i = 0; i < stopHandlers.length; i++) {
      stopHandlers[i].el.removeEventListener('click', stopHandlers[i].handler);
    }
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
