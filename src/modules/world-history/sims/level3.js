import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

const MODES = [
  { id: 'monarchy', label: 'Monarchy', icon: 'crown' },
  { id: 'oligarchy', label: 'Oligarchy', icon: 'scale' },
  { id: 'democracy', label: 'Democracy', icon: 'landmark' }
];

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.8,
    theta: 0.22,
    phi: 1.08,
    target: new THREE.Vector3(0, 1.4, -0.35),
    minRadius: 7,
    maxRadius: 24
  });

  // --- Marble Materials ---
  const marbleMat = new THREE.MeshStandardMaterial({
    color: 0xdbe3ee,
    roughness: 0.45,
    metalness: 0.12
  });
  const marbleShadowMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.55,
    metalness: 0.14
  });
  const marbleWarmMat = new THREE.MeshStandardMaterial({
    color: 0xe2d9c8,
    roughness: 0.5,
    metalness: 0.1
  });

  // --- Central Pnyx Floor & Bema Speaker's Podium ---
  const floorDisc = new THREE.Mesh(new THREE.CylinderGeometry(2.45, 2.75, 0.24, 20), marbleShadowMat);
  floorDisc.position.set(0, 0.12, 1.35);
  scene.add(floorDisc);

  const bemaBase = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.36, 1.05), marbleMat);
  bemaBase.position.set(0, 0.4, 2.05);
  scene.add(bemaBase);

  const bemaPodium = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.48, 0.65), marbleWarmMat);
  bemaPodium.position.set(0, 0.82, 2.05);
  scene.add(bemaPodium);

  // Speaker / Monarch orb hovering above the Bema podium
  const podiumOrbMat = new THREE.MeshStandardMaterial({
    color: 0xfb7185,
    emissive: 0xfb7185,
    emissiveIntensity: 0.72,
    roughness: 0.2,
    metalness: 0.25
  });
  const podiumOrb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), podiumOrbMat);
  podiumOrb.position.set(0, 1.48, 2.05);
  scene.add(podiumOrb);

  // --- Semicircular 3-Tier Marble Amphitheater ---
  const CENTER_Z = 1.45;
  const TIER_SPECS = [
    { radius: 3.1, y: 0.52, seats: 8, arcBlocks: 7 },
    { radius: 4.15, y: 1.08, seats: 12, arcBlocks: 9 },
    { radius: 5.2, y: 1.66, seats: 16, arcBlocks: 11 }
  ];

  // Build stepped stone seating tiers spanning an amphitheater semicircle facing +Z
  for (let t = 0; t < TIER_SPECS.length; t++) {
    const ts = TIER_SPECS[t];
    const span = (154 * Math.PI) / 180;
    const stepAngle = span / ts.arcBlocks;
    const chord = 2 * ts.radius * Math.sin(stepAngle * 0.52);
    for (let b = 0; b < ts.arcBlocks; b++) {
      const a = -span * 0.5 + (b + 0.5) * stepAngle;
      const bx = Math.sin(a) * ts.radius;
      const bz = CENTER_Z - Math.cos(a) * ts.radius;
      const bench = new THREE.Mesh(
        new THREE.BoxGeometry(chord + 0.08, ts.y, 0.96),
        t % 2 === 0 ? marbleMat : marbleWarmMat
      );
      bench.position.set(bx, ts.y * 0.5, bz);
      bench.rotation.y = -a;
      scene.add(bench);
    }
  }

  // --- 6 Classical Parthenon-Style Columns & Pediment Backdrop ---
  const templeGroup = new THREE.Group();
  templeGroup.position.set(0, 1.85, -4.35);
  scene.add(templeGroup);

  const stylobate = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.34, 1.25), marbleShadowMat);
  stylobate.position.y = 0.17;
  templeGroup.add(stylobate);

  const colGeo = new THREE.CylinderGeometry(0.18, 0.22, 2.85, 10);
  const capGeo = new THREE.BoxGeometry(0.54, 0.16, 0.54);
  for (let c = 0; c < 6; c++) {
    const cx = -2.9 + c * 1.16;
    const col = new THREE.Mesh(colGeo, marbleMat);
    col.position.set(cx, 1.76, 0);
    templeGroup.add(col);

    const cap = new THREE.Mesh(capGeo, marbleWarmMat);
    cap.position.set(cx, 3.24, 0);
    templeGroup.add(cap);
  }

  const entablature = new THREE.Mesh(new THREE.BoxGeometry(7.1, 0.42, 0.9), marbleWarmMat);
  entablature.position.y = 3.53;
  templeGroup.add(entablature);

  // Clean triangular pediment silhouette using two angled roofline beams
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.22, 0.85), marbleMat);
  roofL.position.set(-1.75, 4.12, 0);
  roofL.rotation.z = 0.22;
  templeGroup.add(roofL);

  const roofR = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.22, 0.85), marbleMat);
  roofR.position.set(1.75, 4.12, 0);
  roofR.rotation.z = -0.22;
  templeGroup.add(roofR);

  // --- 36 Citizen Orbs Seated Across the 3 Amphitheater Tiers ---
  const citizenOrbs = []; // { mesh, mat, baseY, tier, isNoble, demoRank }
  const orbGeo = new THREE.SphereGeometry(0.23, 10, 8);
  let seatIdx = 0;
  for (let t = 0; t < TIER_SPECS.length; t++) {
    const ts = TIER_SPECS[t];
    const span = (146 * Math.PI) / 180;
    for (let s = 0; s < ts.seats; s++) {
      const frac = ts.seats > 1 ? s / (ts.seats - 1) : 0.5;
      const a = -span * 0.5 + frac * span;
      const ox = Math.sin(a) * ts.radius;
      const oz = CENTER_Z - Math.cos(a) * ts.radius;
      const oy = ts.y + 0.32;

      const mat = new THREE.MeshStandardMaterial({
        color: 0x334155,
        emissive: 0x0f172a,
        emissiveIntensity: 0.08,
        roughness: 0.25,
        metalness: 0.2
      });
      const mesh = new THREE.Mesh(orbGeo, mat);
      mesh.position.set(ox, oy, oz);
      scene.add(mesh);

      // Top 6 aristocratic seats: central 6 seats of the upper VIP colonnade tier
      const isNoble = t === 2 && s >= 5 && s <= 10;
      // Spread democratic participation evenly across all 3 tiers (coprime bijection mod 36)
      const demoRank = ((seatIdx * 13) % 36) / 36;

      citizenOrbs.push({ mesh, mat, baseY: oy, tier: t, isNoble, demoRank });
      seatIdx++;
    }
  }

  // --- Expanding Civic Decree Halo Ring above the Pnyx ---
  const decreeRingMat = new THREE.MeshBasicMaterial({
    color: 0x34d399,
    transparent: true,
    opacity: 0
  });
  const decreeRing = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.06, 8, 36), decreeRingMat);
  decreeRing.rotation.x = Math.PI / 2;
  decreeRing.position.set(0, 1.5, 1.6);
  decreeRing.visible = false;
  scene.add(decreeRing);

  // --- Simulation State ---
  let mode = 'monarchy'; // 'monarchy' | 'oligarchy' | 'democracy'
  let quorumPct = 35; // 20..90%
  let voteMessage = 'Select a government & vote';
  let voteTone = 'neutral'; // 'neutral' | 'warn' | 'success'
  let wavePulse = 0; // 0..1 celebratory vote surge
  let missionDone = false;

  const colDim = new THREE.Color(0x334155);
  const colDimEm = new THREE.Color(0x0f172a);
  const colCrimson = new THREE.Color(0xfb7185);
  const colGold = new THREE.Color(0xfbbf24);
  const colCyan = new THREE.Color(0x38bdf8);
  const colMint = new THREE.Color(0x34d399);

  // --- Static HUD Pills ---
  hudEl.innerHTML = `
    <span data-hud="mode" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-coralPop">Monarchy · 1 Ruler</span>
    <span data-hud="vote" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-200">Select a government &amp; vote</span>
    <span data-hud="limit" class="px-2 py-0.5 rounded-lg bg-night/80 border border-white/10 text-[10px] font-mono text-slate-300">Citizens voting (note: women &amp; enslaved people excluded)</span>
  `;
  const hudMode = hudEl.querySelector('[data-hud="mode"]');
  const hudVote = hudEl.querySelector('[data-hud="vote"]');

  // --- Controls Deck ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-3 gap-1.5">
        ${MODES.map(
          (m) => `
          <button type="button" data-mode="${m.id}" class="py-2 px-1.5 rounded-xl border text-xs font-display font-bold transition inline-flex items-center justify-center gap-1 ${
            m.id === 'monarchy'
              ? 'bg-coralPop/20 border-coralPop/60 text-coralPop'
              : 'bg-night/70 border-white/10 text-slate-400 hover:text-white'
          }">
            <i data-lucide="${m.icon}" class="w-3.5 h-3.5 shrink-0"></i>
            <span>${m.label}</span>
          </button>`
        ).join('')}
      </div>
      <div>
        <div class="flex flex-wrap justify-between gap-1 text-xs mb-1">
          <span class="text-slate-300 font-semibold">Civic Participation / Rally</span>
          <span data-ctrl="qVal" class="font-mono tabular-nums font-bold text-skyPop">35% Quorum</span>
        </div>
        <input data-ctrl="qRng" type="range" min="20" max="90" step="5" value="35" aria-label="Civic Participation Quorum" />
      </div>
      <button type="button" data-ctrl="voteBtn" class="btn-game btn-cyan w-full py-2.5 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-1.5">
        <i data-lucide="gavel" class="w-4 h-4"></i>
        <span>Call Assembly Vote</span>
      </button>
      <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
        <span>Athenian Pnyx Assembly (36 citizen seats)</span>
        <span class="text-mintPop font-semibold">Goal: Democracy · ≥ 60% Quorum</span>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const modeBtns = Array.from(controlsEl.querySelectorAll('[data-mode]'));
  const qRng = controlsEl.querySelector('[data-ctrl="qRng"]');
  const qVal = controlsEl.querySelector('[data-ctrl="qVal"]');
  const voteBtn = controlsEl.querySelector('[data-ctrl="voteBtn"]');

  function syncModeButtons() {
    for (let i = 0; i < modeBtns.length; i++) {
      const btn = modeBtns[i];
      const id = btn.getAttribute('data-mode');
      const active = id === mode;
      if (active && id === 'monarchy') {
        btn.className =
          'py-2 px-1.5 rounded-xl border text-xs font-display font-bold transition inline-flex items-center justify-center gap-1 bg-coralPop/20 border-coralPop/60 text-coralPop';
      } else if (active && id === 'oligarchy') {
        btn.className =
          'py-2 px-1.5 rounded-xl border text-xs font-display font-bold transition inline-flex items-center justify-center gap-1 bg-goldStar/20 border-goldStar/60 text-goldStar';
      } else if (active && id === 'democracy') {
        btn.className =
          'py-2 px-1.5 rounded-xl border text-xs font-display font-bold transition inline-flex items-center justify-center gap-1 bg-skyPop/20 border-skyPop/60 text-skyPop';
      } else {
        btn.className =
          'py-2 px-1.5 rounded-xl border text-xs font-display font-bold transition inline-flex items-center justify-center gap-1 bg-night/70 border-white/10 text-slate-400 hover:text-white';
      }
    }
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const activeVoters =
      mode === 'monarchy'
        ? 1
        : mode === 'oligarchy'
          ? 6
          : Math.round((quorumPct / 100) * citizenOrbs.length);
    onLiveStateChange(
      `World History Moon 3 (Athens Pnyx Amphitheater): Government=${mode}, Civic Participation Slider=${quorumPct}%, Active Voting Voices=${activeVoters}/36 (historical limit: adult male citizens only; women & enslaved excluded). Vote status: ${voteMessage}.`
    );
  }

  const modeHandlers = [];
  for (let i = 0; i < modeBtns.length; i++) {
    const id = modeBtns[i].getAttribute('data-mode');
    const handler = () => {
      mode = id;
      SFX.tap();
      voteMessage =
        mode === 'monarchy'
          ? '1 Ruler decides alone'
          : mode === 'oligarchy'
            ? 'Top 6 nobles hold power'
            : `Citizens gathered (${quorumPct}%)`;
      voteTone = 'neutral';
      syncModeButtons();
      reportLiveState();
    };
    modeBtns[i].addEventListener('click', handler);
    modeHandlers.push({ el: modeBtns[i], handler });
  }

  function onQuorumInput(e) {
    quorumPct = parseInt(e.target.value, 10);
    qVal.textContent = `${quorumPct}% Quorum`;
    SFX.tick();
    if (mode === 'democracy') {
      voteMessage = `Citizens gathered (${quorumPct}%)`;
      voteTone = 'neutral';
    }
    reportLiveState();
  }

  function onCallVote() {
    if (mode === 'monarchy') {
      SFX.locked();
      voteMessage = 'Royal Edict Only — Citizens Locked Out!';
      voteTone = 'warn';
      reportLiveState();
      return;
    }
    if (mode === 'oligarchy') {
      SFX.locked();
      voteMessage = 'Only 6 Aristocrats Vote — Switch to Democracy!';
      voteTone = 'warn';
      reportLiveState();
      return;
    }
    if (quorumPct < 60) {
      SFX.impact();
      voteMessage = `Quorum Too Low (${quorumPct}% — Need ≥ 60%)`;
      voteTone = 'warn';
      reportLiveState();
      return;
    }

    // Direct Democracy with >= 60% Quorum -> Pass Civic Decree!
    wavePulse = 0.01;
    voteMessage = `DECREE PASSED! (${quorumPct}% Citizen Quorum)`;
    voteTone = 'success';
    SFX.correct();
    if (!missionDone) {
      missionDone = true;
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Athenian Assembly Passed');
      }
    }
    reportLiveState();
  }

  qRng.addEventListener('input', onQuorumInput);
  voteBtn.addEventListener('click', onCallVote);

  syncModeButtons();
  reportLiveState();

  // Cached HUD strings
  let lastModeStr = '';
  let lastVoteStr = '';
  let lastVoteTone = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-7 * dt);

    // Podium orb behavior by mode
    if (mode === 'monarchy') {
      podiumOrbMat.color.lerp(colCrimson, smooth);
      podiumOrbMat.emissive.lerp(colCrimson, smooth);
      podiumOrbMat.emissiveIntensity += (0.85 - podiumOrbMat.emissiveIntensity) * smooth;
      podiumOrb.scale.setScalar(1.15 + Math.sin(elapsed * 3.5) * 0.08);
    } else if (mode === 'oligarchy') {
      podiumOrbMat.color.lerp(colGold, smooth);
      podiumOrbMat.emissive.lerp(colGold, smooth);
      podiumOrbMat.emissiveIntensity += (0.42 - podiumOrbMat.emissiveIntensity) * smooth;
      podiumOrb.scale.setScalar(0.95);
    } else {
      podiumOrbMat.color.lerp(colCyan, smooth);
      podiumOrbMat.emissive.lerp(colMint, smooth);
      podiumOrbMat.emissiveIntensity += (0.65 - podiumOrbMat.emissiveIntensity) * smooth;
      podiumOrb.scale.setScalar(1.0 + Math.sin(elapsed * 4.0) * 0.05);
    }

    // Celebratory wave pulse when Assembly Decree passes
    if (wavePulse > 0) {
      wavePulse += dt * 0.9;
      if (wavePulse >= 1) {
        wavePulse = 0;
        decreeRing.visible = false;
      } else {
        decreeRing.visible = true;
        decreeRing.scale.setScalar(1 + wavePulse * 2.2);
        decreeRingMat.opacity = (1 - wavePulse) * 0.85;
      }
    }

    // Update all 36 citizen orbs across tiers
    const activeThreshold = quorumPct / 100;
    for (let i = 0; i < citizenOrbs.length; i++) {
      const c = citizenOrbs[i];
      let lit = false;
      let targetCol = colDim;
      let targetEm = colDimEm;
      let targetEmI = 0.06;

      if (mode === 'oligarchy' && c.isNoble) {
        lit = true;
        targetCol = colGold;
        targetEm = colGold;
        targetEmI = 0.65;
      } else if (mode === 'democracy' && c.demoRank < activeThreshold) {
        lit = true;
        const useMint = i % 3 === 0 || missionDone;
        targetCol = useMint ? colMint : colCyan;
        targetEm = targetCol;
        targetEmI = 0.62;
      }

      c.mat.color.lerp(targetCol, smooth);
      c.mat.emissive.lerp(targetEm, smooth);
      c.mat.emissiveIntensity += (targetEmI - c.mat.emissiveIntensity) * smooth;

      const waveLift =
        lit && wavePulse > 0 ? Math.sin(Math.min(Math.PI, wavePulse * Math.PI * 1.4 - c.tier * 0.35)) * 0.48 : 0;
      const debateBob = lit ? Math.sin(elapsed * 3.2 + i * 0.7) * 0.05 : 0;
      c.mesh.position.y = c.baseY + Math.max(0, waveLift) + debateBob;
    }

    // Cached HUD pill updates
    const modeStr =
      mode === 'monarchy'
        ? 'Monarchy · 1 Ruler'
        : mode === 'oligarchy'
          ? 'Oligarchy · 6 Nobles'
          : `Democracy · ${quorumPct}% Quorum`;
    if (modeStr !== lastModeStr) {
      lastModeStr = modeStr;
      hudMode.textContent = modeStr;
      hudMode.className =
        mode === 'monarchy'
          ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-coralPop/40 text-xs font-mono font-bold text-coralPop'
          : mode === 'oligarchy'
            ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-goldStar/40 text-xs font-mono font-bold text-goldStar'
            : 'px-2.5 py-1 rounded-lg bg-night/85 border border-skyPop/40 text-xs font-mono font-bold text-skyPop';
    }

    if (voteMessage !== lastVoteStr || voteTone !== lastVoteTone) {
      lastVoteStr = voteMessage;
      lastVoteTone = voteTone;
      hudVote.textContent = voteMessage;
      hudVote.className =
        voteTone === 'success'
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
          : voteTone === 'warn'
            ? 'px-2.5 py-1 rounded-lg bg-coralPop/20 border border-coralPop/50 text-xs font-mono font-bold text-coralPop'
            : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-200';
    }
  });

  function dispose() {
    for (let i = 0; i < modeHandlers.length; i++) {
      modeHandlers[i].el.removeEventListener('click', modeHandlers[i].handler);
    }
    qRng.removeEventListener('input', onQuorumInput);
    voteBtn.removeEventListener('click', onCallVote);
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
