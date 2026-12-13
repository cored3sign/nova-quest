import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.6,
    theta: 0.16,
    phi: 1.16,
    target: new THREE.Vector3(0, 1.9, 0),
    minRadius: 7,
    maxRadius: 23
  });

  // --- Central Fulcrum Pillar & Truth Scale ---
  const basePedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(1.1, 1.4, 0.35, 18),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.25 })
  );
  basePedestal.position.y = 0.175;
  scene.add(basePedestal);

  const pillar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.26, 2.8, 14),
    new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.4, metalness: 0.4 })
  );
  pillar.position.y = 1.6;
  scene.add(pillar);

  // Evidence Prism atop fulcrum
  const prismMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    roughness: 0.2,
    metalness: 0.3
  });
  const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), prismMat);
  prism.position.y = 3.25;
  scene.add(prism);

  // Tilting Balance Beam Group
  const beamGroup = new THREE.Group();
  beamGroup.position.set(0, 2.85, 0);
  scene.add(beamGroup);

  const beamMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.15,
    roughness: 0.3,
    metalness: 0.45
  });
  const beamBar = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.16, 0.24), beamMat);
  beamGroup.add(beamBar);

  // Left Pan: Confirming / Supporting Evidence (starts with 3 orbs)
  const leftPanGroup = new THREE.Group();
  leftPanGroup.position.set(-3.1, -0.75, 0);
  beamGroup.add(leftPanGroup);

  const leftChain = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.75, 8),
    beamMat
  );
  leftChain.position.y = 0.375;
  leftPanGroup.add(leftChain);

  const leftDish = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 0.72, 0.14, 18),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.3 })
  );
  leftPanGroup.add(leftDish);

  // 3 Confirming evidence orbs already seated on Left Pan
  const confirmOrbMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.55
  });
  const leftOffsets = [
    [-0.35, 0.28, 0.15],
    [0.35, 0.28, 0.15],
    [0, 0.28, -0.32]
  ];
  for (let i = 0; i < 3; i++) {
    const o = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), confirmOrbMat);
    o.position.set(leftOffsets[i][0], leftOffsets[i][1], leftOffsets[i][2]);
    leftPanGroup.add(o);
  }

  // Right Pan: Disconfirming Evidence (starts empty: 0 orbs)
  const rightPanGroup = new THREE.Group();
  rightPanGroup.position.set(3.1, -0.75, 0);
  beamGroup.add(rightPanGroup);

  const rightChain = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.75, 8),
    beamMat
  );
  rightChain.position.y = 0.375;
  rightPanGroup.add(rightChain);

  const rightDish = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 0.72, 0.14, 18),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xb45309, emissiveIntensity: 0.3 })
  );
  rightPanGroup.add(rightDish);

  const disconfirmOrbs = [];
  const disconfirmMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.55
  });
  for (let i = 0; i < 3; i++) {
    const o = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), disconfirmMat);
    o.position.set(leftOffsets[i][0], leftOffsets[i][1], leftOffsets[i][2]);
    o.visible = false;
    rightPanGroup.add(o);
    disconfirmOrbs.push(o);
  }

  // --- Confirmation Bias Filter Shield (Rosy-Red Lens blocking the Right Pan) ---
  const filterMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xe11d48,
    emissiveIntensity: 0.55,
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide
  });
  const filterShield = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.14, 2.3), filterMat);
  filterShield.position.set(3.1, 3.65, 0);
  scene.add(filterShield);

  // Flying test evidence orb (animates either bouncing off filter or landing on Right Pan)
  const testOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.8 })
  );
  testOrb.visible = false;
  scene.add(testOrb);

  // --- Simulation State ---
  let biasFilterOn = true;
  let disconfirmCount = 0; // 0..3 (3 balances the 3 confirming orbs)
  let flying = false;
  let flyT = 0;
  let flyBlocked = false;
  let missionDone = false;

  const colBias = new THREE.Color(0xf43f5e);
  const colOpen = new THREE.Color(0x38bdf8);
  const colBalanced = new THREE.Color(0x34d399);

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="filter" class="px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono font-bold text-coralPop">Bias Filter: ACTIVE</span>
    <span data-hud="ev" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar">Counter-Evidence: 0 / 3</span>
    <span data-hud="scale" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-coralPop">Scale: Skewed</span>
  `;
  const hudFilter = hudEl.querySelector('[data-hud="filter"]');
  const hudEv = hudEl.querySelector('[data-hud="ev"]');
  const hudScale = hudEl.querySelector('[data-hud="scale"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" data-ctrl="fltBtn" class="btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="filter" class="w-3.5 h-3.5"></i>
          <span data-ctrl="fltLbl">Bias Filter: ON (Disable)</span>
        </button>
        <button type="button" data-ctrl="tstBtn" class="btn-game btn-mint flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="scale" class="w-3.5 h-3.5"></i>
          <span>Test Disconfirming Data</span>
        </button>
      </div>
      <div class="flex items-center justify-between gap-2">
        <span class="text-[11px] text-slate-400">Turn off bias filter so counter-evidence can land</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>Reset
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const fltBtn = controlsEl.querySelector('[data-ctrl="fltBtn"]');
  const fltLbl = controlsEl.querySelector('[data-ctrl="fltLbl"]');
  const tstBtn = controlsEl.querySelector('[data-ctrl="tstBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function syncFilterBtn() {
    fltLbl.textContent = biasFilterOn ? 'Bias Filter: ON (Disable)' : 'Bias Filter: OFF (Open Mind)';
    fltBtn.className = biasFilterOn
      ? 'btn-game btn-slate flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-coralPop/50 text-coralPop'
      : 'btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5';
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const balanced = !biasFilterOn && disconfirmCount >= 3;
    onLiveStateChange(
      `Psychology Lab 6 (Confirmation Bias): Bias Filter=${biasFilterOn ? 'ON' : 'OFF'}, Supporting Evidence=3, Disconfirming Evidence=${disconfirmCount}/3, Scale=${balanced ? 'Balanced' : 'Skewed'}.`
    );
  }

  function onFilterToggle() {
    biasFilterOn = !biasFilterOn;
    SFX.tap();
    syncFilterBtn();
    reportLiveState();
  }

  function onTestClick() {
    if (flying) return;
    if (disconfirmCount >= 3 && !biasFilterOn) {
      SFX.tap();
      return;
    }
    flying = true;
    flyT = 0;
    flyBlocked = biasFilterOn;
    testOrb.visible = true;
    if (flyBlocked) {
      SFX.locked();
    } else {
      SFX.launch();
    }
  }

  function onReset() {
    SFX.tap();
    biasFilterOn = true;
    disconfirmCount = 0;
    flying = false;
    testOrb.visible = false;
    for (let i = 0; i < disconfirmOrbs.length; i++) {
      disconfirmOrbs[i].visible = false;
    }
    syncFilterBtn();
    reportLiveState();
  }

  fltBtn.addEventListener('click', onFilterToggle);
  tstBtn.addEventListener('click', onTestClick);
  rstBtn.addEventListener('click', onReset);

  syncFilterBtn();
  reportLiveState();

  let lastFltStr = '';
  let lastEvStr = '';
  let lastScStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-5.5 * dt);
    const balanced = !biasFilterOn && disconfirmCount >= 3;

    // Beam tilts down on left (positive Z rotation) when left > right
    const diff = 3 - disconfirmCount;
    const targetTilt = diff * 0.13;
    beamGroup.rotation.z += (targetTilt - beamGroup.rotation.z) * smooth;
    // Keep pans hanging upright
    leftPanGroup.rotation.z = -beamGroup.rotation.z;
    rightPanGroup.rotation.z = -beamGroup.rotation.z;

    // Prism rotates & changes color
    prism.rotation.y = elapsed * 1.1;
    prismMat.color.lerp(balanced ? colBalanced : biasFilterOn ? colBias : colOpen, smooth);
    prismMat.emissive.lerp(balanced ? colBalanced : biasFilterOn ? colBias : colOpen, smooth);

    // Filter shield slides/fades out when disabled
    filterShield.visible = filterMat.opacity > 0.03 || biasFilterOn;
    const targetOp = biasFilterOn ? 0.52 + Math.sin(elapsed * 4) * 0.08 : 0.0;
    filterMat.opacity += (targetOp - filterMat.opacity) * smooth;
    filterShield.position.y += ((biasFilterOn ? 3.55 : 4.9) - filterShield.position.y) * smooth;

    // Flying disconfirming orb animation
    if (flying) {
      flyT += dt * 1.65;
      if (flyBlocked) {
        // Drops toward shield then bounces away!
        if (flyT < 0.45) {
          const u = flyT / 0.45;
          testOrb.position.set(3.1, 5.4 - u * 1.6, 0);
        } else {
          const u = (flyT - 0.45) / 0.55;
          testOrb.position.set(3.1 + u * 2.6, 3.8 + Math.sin(u * Math.PI) * 1.1 - u * 1.2, u * 1.4);
        }
      } else {
        const u = Math.min(1, flyT);
        testOrb.position.set(3.1, 5.4 - u * 3.1, 0);
      }

      if (flyT >= 1.0) {
        flying = false;
        testOrb.visible = false;
        if (!flyBlocked && disconfirmCount < 3) {
          disconfirmOrbs[disconfirmCount].visible = true;
          disconfirmCount += 1;
          SFX.impact();
          if (disconfirmCount >= 3 && !biasFilterOn && !missionDone) {
            missionDone = true;
            SFX.correct();
            if (typeof onMissionComplete === 'function') {
              onMissionComplete('Bias Buster');
            }
          }
          reportLiveState();
        }
      }
    }

    // HUD updates
    const fStr = biasFilterOn ? 'Bias Filter: ACTIVE' : 'Bias Filter: OFF';
    if (fStr !== lastFltStr) {
      lastFltStr = fStr;
      hudFilter.textContent = fStr;
      hudFilter.className = biasFilterOn
        ? 'px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono font-bold text-coralPop'
        : 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop';
    }

    const eStr = `Counter-Evidence: ${disconfirmCount} / 3`;
    if (eStr !== lastEvStr) {
      lastEvStr = eStr;
      hudEv.textContent = eStr;
    }

    const sStr = balanced ? 'Scale: Balanced!' : `Scale: Skewed (${diff} left)`;
    if (sStr !== lastScStr) {
      lastScStr = sStr;
      hudScale.textContent = sStr;
      hudScale.className = balanced
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-coralPop';
    }
  });

  function dispose() {
    fltBtn.removeEventListener('click', onFilterToggle);
    tstBtn.removeEventListener('click', onTestClick);
    rstBtn.removeEventListener('click', onReset);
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
