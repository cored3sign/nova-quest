import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

const PUZZLES = [
  {
    id: 1,
    prompt: 'Bat + Ball = $1.10. Bat costs $1.00 more than Ball. How much is the Ball?',
    optimal: 2,
    hint: 'Intuition shouts 10¢, but algebra reveals 5¢ — needs System 2!'
  },
  {
    id: 2,
    prompt: 'A baseball flies straight at your face from 3 meters away!',
    optimal: 1,
    hint: 'Split-second reflex saves you — needs System 1!'
  },
  {
    id: 3,
    prompt: '5 machines make 5 widgets in 5 min. How long for 100 machines to make 100?',
    optimal: 2,
    hint: 'Impulse says 100 min, but careful rate math gives 5 min — needs System 2!'
  }
];

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 13.8,
    theta: 0.12,
    phi: 1.04,
    target: new THREE.Vector3(0, 0.9, 0.2),
    minRadius: 7,
    maxRadius: 23
  });

  // --- Switchboard Base ---
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(10.2, 0.24, 8.2),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.78, metalness: 0.18 })
  );
  board.position.set(0, -0.12, 0);
  scene.add(board);

  // Incoming Input Track (z = 3.6 -> 0.4)
  const inTrack = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.14, 3.2),
    new THREE.MeshStandardMaterial({ color: 0x475569, emissive: 0x38bdf8, emissiveIntensity: 0.2 })
  );
  inTrack.position.set(0, 0.08, 2.1);
  scene.add(inTrack);

  // Left Track: System 1 (Fast / Coral-Amber Impulse Lane)
  const sys1Mat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xea580c,
    emissiveIntensity: 0.45,
    roughness: 0.3
  });
  const sys1Track = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.16, 4.4), sys1Mat);
  sys1Track.position.set(-1.9, 0.09, -1.2);
  sys1Track.rotation.y = 0.52;
  scene.add(sys1Track);

  // System 1 Gate Arch
  const sys1Gate = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.09, 10, 24, Math.PI),
    sys1Mat
  );
  sys1Gate.position.set(-2.5, 0.2, -2.1);
  sys1Gate.rotation.y = 0.52;
  scene.add(sys1Gate);

  // Right Track: System 2 (Slow / Cyan-Indigo Analytical Lane)
  const sys2Mat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    roughness: 0.3
  });
  const sys2Track = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.16, 4.4), sys2Mat);
  sys2Track.position.set(1.9, 0.09, -1.2);
  sys2Track.rotation.y = -0.52;
  scene.add(sys2Track);

  // System 2 Gate Arch
  const sys2Gate = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.09, 10, 24, Math.PI),
    sys2Mat
  );
  sys2Gate.position.set(2.5, 0.2, -2.1);
  sys2Gate.rotation.y = -0.52;
  scene.add(sys2Gate);

  // Central Diverter Switch Gate
  const diverterGroup = new THREE.Group();
  diverterGroup.position.set(0, 0.25, 0.5);
  scene.add(diverterGroup);

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.48, 0.35, 16),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.45, roughness: 0.3 })
  );
  diverterGroup.add(hub);

  const bladeMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.55,
    roughness: 0.25
  });
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.32, 1.45), bladeMat);
  blade.position.set(0, 0.12, -0.65);
  diverterGroup.add(blade);

  // Thought Orb traveling along the switchboard
  const orbMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.65,
    roughness: 0.2
  });
  const thoughtOrb = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 14), orbMat);
  thoughtOrb.position.set(0, 0.58, 3.2);
  scene.add(thoughtOrb);

  // 3 Puzzle Progress Beacons at back of board
  const progressBeacons = [];
  const beaconMats = [];
  for (let i = 0; i < 3; i++) {
    const bMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      emissive: 0x10b981,
      emissiveIntensity: 0.05,
      roughness: 0.3
    });
    const b = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), bMat);
    b.position.set((i - 1) * 1.4, 1.35, -3.5);
    scene.add(b);
    progressBeacons.push(b);
    beaconMats.push(bMat);
  }

  // --- Simulation State ---
  let selectedTrack = 1; // 1 = System 1, 2 = System 2
  let puzzleIdx = 0;
  let solvedCount = 0;
  let animState = 'idle'; // 'idle' | 'traveling' | 'result'
  let animT = 0;
  let lastResult = '';
  let missionDone = false;

  const colSys1 = new THREE.Color(0xf97316);
  const colSys2 = new THREE.Color(0x38bdf8);
  const colOk = new THREE.Color(0x34d399);
  const colErr = new THREE.Color(0xf43f5e);

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="solved" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar">Routed: 0 / 3</span>
    <span data-hud="track" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-coralPop">Gate: System 1 (Fast)</span>
    <span data-hud="fb" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300">Ready</span>
  `;
  const hudSolved = hudEl.querySelector('[data-hud="solved"]');
  const hudTrack = hudEl.querySelector('[data-hud="track"]');
  const hudFb = hudEl.querySelector('[data-hud="fb"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="p-2.5 rounded-xl bg-night/80 border border-white/10 text-xs text-slate-200 leading-snug">
        <span data-ctrl="pTag" class="font-mono font-bold text-skyPop mr-1.5">Puzzle 1/3:</span>
        <span data-ctrl="pText">${PUZZLES[0].prompt}</span>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" data-ctrl="s1Btn" class="btn-game btn-cyan py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="zap" class="w-3.5 h-3.5"></i>System 1 (Fast)
        </button>
        <button type="button" data-ctrl="s2Btn" class="btn-game btn-slate py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10">
          <i data-lucide="brain" class="w-3.5 h-3.5"></i>System 2 (Slow)
        </button>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" data-ctrl="goBtn" class="btn-game btn-mint flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5">
          <i data-lucide="send" class="w-3.5 h-3.5"></i>Route Thought
        </button>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-2 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>Reset
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const pTag = controlsEl.querySelector('[data-ctrl="pTag"]');
  const pText = controlsEl.querySelector('[data-ctrl="pText"]');
  const s1Btn = controlsEl.querySelector('[data-ctrl="s1Btn"]');
  const s2Btn = controlsEl.querySelector('[data-ctrl="s2Btn"]');
  const goBtn = controlsEl.querySelector('[data-ctrl="goBtn"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');

  function syncTrackButtons() {
    s1Btn.className =
      selectedTrack === 1
        ? 'btn-game btn-cyan py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5'
        : 'btn-game btn-slate py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10';
    s2Btn.className =
      selectedTrack === 2
        ? 'btn-game btn-cyan py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5'
        : 'btn-game btn-slate py-2 px-2.5 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 border border-white/10';
  }

  function syncPuzzleCard() {
    if (solvedCount >= PUZZLES.length) {
      pTag.textContent = 'All 3 Routed:';
      pText.textContent = 'You mastered switching between System 1 instinct and System 2 analysis!';
    } else {
      const p = PUZZLES[puzzleIdx];
      pTag.textContent = `Puzzle ${puzzleIdx + 1}/3:`;
      pText.textContent = p.prompt;
    }
  }

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const p = PUZZLES[Math.min(puzzleIdx, PUZZLES.length - 1)];
    onLiveStateChange(
      `Psychology Lab 5 (Fast vs Slow Thinking): Selected Gate=System ${selectedTrack}, Puzzles Routed=${solvedCount}/3, Current Puzzle="${p.prompt}", Last Result=${lastResult || 'None'}.`
    );
  }

  function onSelectS1() {
    selectedTrack = 1;
    SFX.tick();
    syncTrackButtons();
    reportLiveState();
  }

  function onSelectS2() {
    selectedTrack = 2;
    SFX.tick();
    syncTrackButtons();
    reportLiveState();
  }

  function onRouteClick() {
    if (animState === 'traveling') return;
    if (solvedCount >= PUZZLES.length) {
      SFX.tap();
      return;
    }
    SFX.launch();
    animState = 'traveling';
    animT = 0;
  }

  function onReset() {
    SFX.tap();
    selectedTrack = 1;
    puzzleIdx = 0;
    solvedCount = 0;
    animState = 'idle';
    animT = 0;
    lastResult = '';
    for (let i = 0; i < beaconMats.length; i++) {
      beaconMats[i].color.setHex(0x334155);
      beaconMats[i].emissiveIntensity = 0.05;
    }
    syncTrackButtons();
    syncPuzzleCard();
    reportLiveState();
  }

  s1Btn.addEventListener('click', onSelectS1);
  s2Btn.addEventListener('click', onSelectS2);
  goBtn.addEventListener('click', onRouteClick);
  rstBtn.addEventListener('click', onReset);

  syncTrackButtons();
  syncPuzzleCard();
  reportLiveState();

  let lastSolvedStr = '';
  let lastTrackStr = '';
  let lastFbStr = '';

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);

    // Diverter gate points toward System 1 (left, +0.52) or System 2 (right, -0.52)
    const targetGateY = selectedTrack === 1 ? 0.52 : -0.52;
    diverterGroup.rotation.y += (targetGateY - diverterGroup.rotation.y) * smooth;

    sys1Mat.emissiveIntensity = selectedTrack === 1 ? 0.65 + Math.sin(elapsed * 5) * 0.12 : 0.18;
    sys2Mat.emissiveIntensity = selectedTrack === 2 ? 0.65 + Math.sin(elapsed * 5) * 0.12 : 0.18;

    // Thought orb movement
    if (animState === 'traveling') {
      const speed = selectedTrack === 1 ? 1.65 : 0.95; // System 1 is fast, System 2 is deliberate!
      animT += dt * speed;
      if (animT < 0.45) {
        const u = animT / 0.45;
        thoughtOrb.position.set(0, 0.58, 3.2 - u * 2.7);
      } else {
        const u = Math.min(1, (animT - 0.45) / 0.55);
        const dir = selectedTrack === 1 ? -1 : 1;
        thoughtOrb.position.set(dir * u * 3.1, 0.58 + Math.sin(u * Math.PI) * 0.35, 0.5 - u * 3.5);
      }

      if (animT >= 1.0) {
        animState = 'idle';
        const p = PUZZLES[puzzleIdx];
        if (selectedTrack === p.optimal) {
          SFX.correct();
          beaconMats[puzzleIdx].color.copy(colOk);
          beaconMats[puzzleIdx].emissiveIntensity = 0.75;
          solvedCount += 1;
          puzzleIdx = Math.min(PUZZLES.length - 1, solvedCount);
          lastResult = 'Optimal Track!';
          syncPuzzleCard();
          if (solvedCount >= PUZZLES.length && !missionDone) {
            missionDone = true;
            if (typeof onMissionComplete === 'function') {
              onMissionComplete('Dual-Process Navigator');
            }
          }
        } else {
          SFX.locked();
          lastResult = 'Cognitive Trap! Try other track';
        }
        reportLiveState();
      }
    } else {
      thoughtOrb.position.x += (0 - thoughtOrb.position.x) * smooth;
      thoughtOrb.position.z += (3.2 - thoughtOrb.position.z) * smooth;
      thoughtOrb.position.y = 0.58 + Math.sin(elapsed * 3.2) * 0.1;
    }

    const orbCol =
      lastResult === 'Cognitive Trap! Try other track' && animState === 'idle'
        ? colErr
        : selectedTrack === 1
          ? colSys1
          : colSys2;
    orbMat.color.lerp(orbCol, smooth);
    orbMat.emissive.lerp(orbCol, smooth);

    for (let i = 0; i < progressBeacons.length; i++) {
      progressBeacons[i].rotation.y = elapsed * (i < solvedCount ? 2.1 : 0.6) + i;
    }

    // HUD updates
    const sStr = `Routed: ${solvedCount} / 3`;
    if (sStr !== lastSolvedStr) {
      lastSolvedStr = sStr;
      hudSolved.textContent = sStr;
      hudSolved.className =
        solvedCount >= 3
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono tabular-nums font-bold text-mintPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums font-bold text-goldStar';
    }

    const tStr = selectedTrack === 1 ? 'Gate: System 1 (Fast)' : 'Gate: System 2 (Slow)';
    if (tStr !== lastTrackStr) {
      lastTrackStr = tStr;
      hudTrack.textContent = tStr;
      hudTrack.className =
        selectedTrack === 1
          ? 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-coralPop'
          : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop';
    }

    const fStr = lastResult || 'Pick Gate & Route';
    if (fStr !== lastFbStr) {
      lastFbStr = fStr;
      hudFb.textContent = fStr;
      hudFb.className =
        fStr === 'Optimal Track!'
          ? 'px-2.5 py-1 rounded-lg bg-mintPop/20 border border-mintPop/50 text-xs font-mono font-bold text-mintPop'
          : fStr.indexOf('Trap') !== -1
            ? 'px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono font-bold text-coralPop'
            : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-slate-300';
    }
  });

  function dispose() {
    s1Btn.removeEventListener('click', onSelectS1);
    s2Btn.removeEventListener('click', onSelectS2);
    goBtn.removeEventListener('click', onRouteClick);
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
