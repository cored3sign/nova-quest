import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas, { grid: false });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 11.4,
    theta: 0.0,
    phi: 1.48,
    target: new THREE.Vector3(0, 1.85, 0),
    minRadius: 6.5,
    maxRadius: 19
  });

  // --- Diorama Stage Floor & Backdrop ---
  const stageFloor = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 0.28, 5.4),
    new THREE.MeshStandardMaterial({ color: 0x1e2536, roughness: 0.85 })
  );
  stageFloor.position.set(0, -0.14, 0);
  scene.add(stageFloor);

  const stageBack = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 4.8, 0.2),
    new THREE.MeshStandardMaterial({ color: 0x161d2e, roughness: 0.9 })
  );
  stageBack.position.set(0, 2.3, -2.5);
  scene.add(stageBack);

  // --- Glowing 3x3 Rule-of-Thirds Composition Frame ---
  // Outer frame width = 9.0 (-4.5..4.5), height = 4.5 (0.1..4.6)
  // Vertical thirds at x = -1.5, +1.5; Horizontal thirds at y = 1.6, 3.1
  const gridSegs = [
    // Outer border
    [-4.5, 0.1, 2.1], [4.5, 0.1, 2.1],
    [4.5, 0.1, 2.1], [4.5, 4.6, 2.1],
    [4.5, 4.6, 2.1], [-4.5, 4.6, 2.1],
    [-4.5, 4.6, 2.1], [-4.5, 0.1, 2.1],
    // Vertical thirds
    [-1.5, 0.1, 2.1], [-1.5, 4.6, 2.1],
    [1.5, 0.1, 2.1], [1.5, 4.6, 2.1],
    // Horizontal thirds
    [-4.5, 1.6, 2.1], [4.5, 1.6, 2.1],
    [-4.5, 3.1, 2.1], [4.5, 3.1, 2.1]
  ];
  const framePts = new Float32Array(gridSegs.length * 3);
  for (let i = 0; i < gridSegs.length; i++) {
    framePts[i * 3] = gridSegs[i][0];
    framePts[i * 3 + 1] = gridSegs[i][1];
    framePts[i * 3 + 2] = gridSegs[i][2];
  }
  const frameGeo = new THREE.BufferGeometry();
  frameGeo.setAttribute('position', new THREE.BufferAttribute(framePts, 3));
  const frameLines = new THREE.LineSegments(
    frameGeo,
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 })
  );
  scene.add(frameLines);

  // 4 Glowing Power-Point Intersection Rings
  const powerPoints = [
    [-1.5, 1.6],
    [1.5, 1.6],
    [-1.5, 3.1],
    [1.5, 3.1]
  ];
  const powerRings = [];
  for (let i = 0; i < powerPoints.length; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.035, 8, 20),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    ring.position.set(powerPoints[i][0], powerPoints[i][1], 2.12);
    scene.add(ring);
    powerRings.push(ring);
  }

  // --- Movable Hero Sculpture (Large Dominant Focal Mass) ---
  const heroGroup = new THREE.Group();
  scene.add(heroGroup);

  const heroMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xb45309,
    emissiveIntensity: 0.25,
    roughness: 0.3,
    metalness: 0.25
  });
  const heroPedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65, 0.75, 0.4, 16),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.65 })
  );
  heroPedestal.position.y = 0.2;
  heroGroup.add(heroPedestal);

  const heroColumn = new THREE.Mesh(new THREE.BoxGeometry(0.86, 2.2, 0.86), heroMat);
  heroColumn.position.y = 1.5;
  heroGroup.add(heroColumn);

  const heroOrb = new THREE.Mesh(new THREE.SphereGeometry(0.54, 16, 12), heroMat);
  heroOrb.position.y = 3.05;
  heroGroup.add(heroOrb);

  // --- Movable Smaller Counterweight Accent ---
  const counterGroup = new THREE.Group();
  scene.add(counterGroup);

  const counterMat = new THREE.MeshStandardMaterial({
    color: 0xfb7185,
    emissive: 0xbe123c,
    emissiveIntensity: 0.3,
    roughness: 0.32,
    metalness: 0.2
  });
  const counterBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.85, 14), counterMat);
  counterBase.position.y = 0.425;
  counterGroup.add(counterBase);

  const counterSphere = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 10), counterMat);
  counterSphere.position.y = 1.15;
  counterGroup.add(counterSphere);

  // --- Simulation State ---
  let heroX = 0.0; // -3.6 .. +3.6 (power points at ±1.5)
  let counterX = 0.6; // -3.6 .. +3.6
  let missionDone = false;

  function evaluateComposition() {
    const distToThird = Math.min(Math.abs(heroX - 1.5), Math.abs(heroX + 1.5));
    const onPowerPoint = distToThird <= 0.42;

    const oppositeSide = heroX * counterX < -1.0;
    const counterOffsetOk = Math.abs(counterX) >= 1.2 && Math.abs(counterX) <= 3.4;
    // Visual torque balance: larger hero (weight 2) closer to center vs smaller counterweight (weight 1) further out
    const torqueDiff = Math.abs(heroX * 1.35 + counterX * 0.85);
    const balanced = oppositeSide && counterOffsetOk && torqueDiff <= 1.8;

    const thirdScore = Math.max(0, Math.round(100 - distToThird * 55));
    const balScore = oppositeSide
      ? Math.max(20, Math.round(100 - torqueDiff * 24))
      : Math.max(0, Math.round(30 - Math.abs(heroX + counterX) * 5));
    const totalScore = Math.round(thirdScore * 0.55 + balScore * 0.45);

    let status = 'Dead-Center Static';
    if (onPowerPoint && balanced) {
      status = 'Dynamic Golden Balance';
    } else if (!onPowerPoint && Math.abs(heroX) < 0.5) {
      status = 'Bullseye Center (Static)';
    } else if (onPowerPoint && !oppositeSide) {
      status = 'Heavy on One Side';
    } else if (onPowerPoint) {
      status = 'Adjust Counterweight';
    } else {
      status = 'Off Thirds Grid';
    }

    return { totalScore, status, goalMet: onPowerPoint && balanced };
  }

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="bal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Balance: 19%</span>
    <span data-hud="status" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">Bullseye Center (Static)</span>
  `;
  const hudBal = hudEl.querySelector('[data-hud="bal"]');
  const hudStatus = hudEl.querySelector('[data-hud="status"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-goldStar font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="target" class="w-3.5 h-3.5"></i>Hero Sculpture X (Thirds: ±1.5)
          </span>
          <span data-ctrl="heroVal" class="font-mono tabular-nums font-bold text-goldStar">0.0</span>
        </div>
        <input data-ctrl="heroRng" type="range" min="-3.6" max="3.6" step="0.3" value="0.0" aria-label="Hero Sculpture X" />
      </div>
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="text-coralPop font-semibold inline-flex items-center gap-1.5">
            <i data-lucide="scale" class="w-3.5 h-3.5"></i>Counterweight Accent X
          </span>
          <span data-ctrl="cntVal" class="font-mono tabular-nums font-bold text-coralPop">+0.6</span>
        </div>
        <input data-ctrl="cntRng" type="range" min="-3.6" max="3.6" step="0.3" value="0.6" aria-label="Counterweight X" />
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <span class="text-[11px] text-slate-400">Goal: Hero on ±1.5 third + Counterweight on opposite side</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const heroRng = controlsEl.querySelector('[data-ctrl="heroRng"]');
  const cntRng = controlsEl.querySelector('[data-ctrl="cntRng"]');
  const heroVal = controlsEl.querySelector('[data-ctrl="heroVal"]');
  const cntVal = controlsEl.querySelector('[data-ctrl="cntVal"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function fmt(v) {
    return `${v > 0 ? '+' : ''}${v.toFixed(1)}`;
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const { totalScore, status } = evaluateComposition();
    onLiveStateChange(
      `Visual Art Studio 8 (Rule of Thirds & Visual Balance): Hero X=${fmt(heroX)}, Counterweight X=${fmt(counterX)}. Composition Balance=${totalScore}% (${status}).`
    );
  }

  function onHeroInput(e) {
    heroX = parseFloat(e.target.value);
    heroVal.textContent = fmt(heroX);
    SFX.tick();
    reportLiveState();
  }

  function onCntInput(e) {
    counterX = parseFloat(e.target.value);
    cntVal.textContent = fmt(counterX);
    SFX.tick();
    reportLiveState();
  }

  function onReset() {
    SFX.tap();
    heroX = 0.0;
    counterX = 0.6;
    heroRng.value = '0.0';
    cntRng.value = '0.6';
    heroVal.textContent = '0.0';
    cntVal.textContent = '+0.6';
    reportLiveState();
  }

  heroRng.addEventListener('input', onHeroInput);
  cntRng.addEventListener('input', onCntInput);
  rstBtn.addEventListener('click', onReset);

  reportLiveState();

  let curHeroX = heroX;
  let curCntX = counterX;
  let lastBalStr = '';
  let lastStatStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-7 * dt);
    curHeroX += (heroX - curHeroX) * smooth;
    curCntX += (counterX - curCntX) * smooth;

    heroGroup.position.set(curHeroX, 0, -0.1);
    counterGroup.position.set(curCntX, 0, 0.45);
    heroOrb.position.y = 3.05 + Math.sin(elapsed * 2.4) * 0.07;

    for (let i = 0; i < powerRings.length; i++) {
      const r = powerRings[i];
      const near = Math.abs(curHeroX - r.position.x) <= 0.42;
      r.scale.setScalar(near ? 1.25 + Math.sin(elapsed * 5) * 0.1 : 0.92);
    }

    const { totalScore, status, goalMet } = evaluateComposition();

    if (!missionDone && goalMet) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Composition Director');
      }
      reportLiveState();
    }

    const balStr = `Balance: ${totalScore}%`;
    if (balStr !== lastBalStr) {
      lastBalStr = balStr;
      hudBal.textContent = balStr;
      hudBal.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
    }

    if (status !== lastStatStr) {
      lastStatStr = status;
      hudStatus.textContent = status;
      hudStatus.className = goalMet
        ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
        : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop';
    }
  });

  function dispose() {
    heroRng.removeEventListener('input', onHeroInput);
    cntRng.removeEventListener('input', onCntInput);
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
