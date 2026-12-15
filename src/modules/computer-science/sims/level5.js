import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.6,
    theta: 0.18,
    phi: 1.02,
    target: new THREE.Vector3(0, 0.7, 0),
    minRadius: 6.5,
    maxRadius: 22
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- 7 Network Server Nodes (A..G) ---
  const NODES = {
    A: new THREE.Vector3(-3.4, 0.75, 0.0),
    B: new THREE.Vector3(-1.3, 0.95, -2.0),
    C: new THREE.Vector3(-1.3, 0.95, 2.0),
    D: new THREE.Vector3(0.0, 1.05, 0.0),
    E: new THREE.Vector3(1.5, 0.95, -1.7),
    F: new THREE.Vector3(1.5, 0.95, 1.7),
    G: new THREE.Vector3(3.4, 0.75, 0.0)
  };

  // Weighted directed edges (clean shortest path: A -> B (2) -> E (3) -> G (2) = 7ms)
  const EDGES = [
    { from: 'A', to: 'B', w: 2, congested: false },
    { from: 'A', to: 'D', w: 25, congested: true },
    { from: 'A', to: 'C', w: 4, congested: false },
    { from: 'B', to: 'E', w: 3, congested: false },
    { from: 'B', to: 'D', w: 5, congested: false },
    { from: 'C', to: 'F', w: 4, congested: false },
    { from: 'C', to: 'D', w: 6, congested: false },
    { from: 'D', to: 'G', w: 2, congested: false },
    { from: 'E', to: 'G', w: 2, congested: false },
    { from: 'F', to: 'G', w: 3, congested: false }
  ];

  const nodeMats = {};
  const nodeMeshes = {};
  const nodeKeys = Object.keys(NODES);

  for (let i = 0; i < nodeKeys.length; i++) {
    const k = nodeKeys[i];
    const pos = NODES[k];
    const mat = new THREE.MeshStandardMaterial({
      color: k === 'A' ? 0x38bdf8 : k === 'G' ? 0xfbbf24 : 0x475569,
      emissive: k === 'A' ? 0x0284c7 : k === 'G' ? 0xb45309 : 0x0f172a,
      emissiveIntensity: 0.45,
      roughness: 0.28,
      metalness: 0.45
    });
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.52, 0.7, 16), mat);
    mesh.position.copy(pos);
    scene.add(mesh);
    nodeMats[k] = mat;
    nodeMeshes[k] = mesh;
  }

  // Build 3D edge cylinders
  const edgeViews = [];
  const upVec = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < EDGES.length; i++) {
    const e = EDGES[i];
    const p1 = NODES[e.from];
    const p2 = NODES[e.to];
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    const mat = new THREE.MeshStandardMaterial({
      color: e.congested ? 0xfb7185 : 0x334155,
      emissive: e.congested ? 0x9f1239 : 0x0f172a,
      emissiveIntensity: e.congested ? 0.65 : 0.25,
      roughness: 0.35
    });
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(e.congested ? 0.09 : 0.06, e.congested ? 0.09 : 0.06, len, 8), mat);
    cyl.position.copy(p1).add(p2).multiplyScalar(0.5);
    cyl.quaternion.setFromUnitVectors(upVec, dir.clone().normalize());
    scene.add(cyl);
    edgeViews.push({ edge: e, mat, mesh: cyl });
  }

  // Glowing Data Packet Orb
  const packetOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 14, 10),
    new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.85 })
  );
  packetOrb.position.copy(NODES.A).add(new THREE.Vector3(0, 0.65, 0));
  scene.add(packetOrb);

  // --- Routing State ---
  let path = ['A'];
  let totalMs = 0;
  let usedCongested = false;
  let missionDone = false;

  function currentNode() {
    return path[path.length - 1];
  }

  function outgoingEdges(nodeId) {
    return EDGES.filter((e) => e.from === nodeId);
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="path" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-skyPop">Path: A</span>
    <span data-hud="ms" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono tabular-nums text-goldStar">Latency: 0ms</span>
    <span data-hud="goal" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-mintPop">Best: 7ms → G</span>
  `;
  const hudPath = hudEl.querySelector('[data-hud="path"]');
  const hudMs = hudEl.querySelector('[data-hud="ms"]');
  const hudGoal = hudEl.querySelector('[data-hud="goal"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div data-ctrl="hopRow" class="flex flex-wrap gap-2"></div>
      <div class="flex items-center justify-between gap-2">
        <span data-ctrl="hint" class="text-[11px] text-slate-400">Pick next hop from Node A to reach G in 7ms (avoid red link!)</span>
        <button type="button" data-ctrl="rstBtn" class="btn-game btn-slate shrink-0 py-1.5 px-3 rounded-xl text-xs font-display font-bold inline-flex items-center gap-1.5 border border-white/10">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-skyPop"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>
  `;
  refreshIcons(controlsEl);

  const hopRow = controlsEl.querySelector('[data-ctrl="hopRow"]');
  const rstBtn = controlsEl.querySelector('[data-ctrl="rstBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `CS Level 5 (Graphs & Pathfinding): Path=${path.join('->')}, Latency=${totalMs}ms, Congested=${usedCongested ? 'YES' : 'NO'}.`
    );
  }

  function pickHop(edge) {
    path.push(edge.to);
    totalMs += edge.w;
    if (edge.congested) usedCongested = true;

    if (edge.congested) {
      SFX.locked();
      hintEl.textContent = `Congested link A→D added 25ms! Reset to find the clean 7ms shortest path.`;
    } else if (edge.to === 'G') {
      if (totalMs === 7 && !usedCongested) {
        hintEl.textContent = `Optimal shortest path A→B→E→G (7ms)! Packet delivered cleanly.`;
        if (!missionDone) {
          missionDone = true;
          SFX.correct();
          if (typeof onMissionComplete === 'function') {
            onMissionComplete('Network Navigator');
          }
        }
      } else {
        SFX.tap();
        hintEl.textContent = `Reached G in ${totalMs}ms — can you find the 7ms shortest path?`;
      }
    } else {
      SFX.tap();
      hintEl.textContent = `Packet at Node ${edge.to} (${totalMs}ms). Choose next hop toward G!`;
    }
    renderHops();
    reportLiveState();
  }

  function renderHops() {
    const cur = currentNode();
    hudPath.textContent = `Path: ${path.join('→')}`;
    hudMs.textContent = `Latency: ${totalMs}ms`;
    const optimal = cur === 'G' && totalMs === 7 && !usedCongested;
    hudGoal.textContent = optimal ? 'Optimal 7ms!' : 'Best: 7ms → G';
    hudGoal.className = optimal
      ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
      : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-mintPop';

    const outs = outgoingEdges(cur);
    hopRow.innerHTML = '';
    if (outs.length === 0) {
      const donePill = document.createElement('div');
      donePill.className = 'text-xs font-mono text-mintPop py-1';
      donePill.textContent = optimal ? 'Destination G reached via shortest route!' : 'Destination G reached — tap Reset to try 7ms route.';
      hopRow.appendChild(donePill);
      return;
    }

    for (let i = 0; i < outs.length; i++) {
      const e = outs[i];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = e.congested
        ? 'btn-game btn-slate flex-1 py-2 px-2.5 rounded-xl text-xs font-display font-bold border border-coralPop/60 text-coralPop'
        : 'btn-game btn-cyan flex-1 py-2 px-2.5 rounded-xl text-xs font-display font-bold';
      btn.textContent = e.congested ? `→ ${e.to} (${e.w}ms RED)` : `→ ${e.to} (${e.w}ms)`;
      btn.addEventListener('click', () => pickHop(e));
      hopRow.appendChild(btn);
    }
  }

  function onReset() {
    SFX.tap();
    path = ['A'];
    totalMs = 0;
    usedCongested = false;
    hintEl.textContent = 'Pick next hop from Node A to reach G in 7ms (avoid red link!)';
    renderHops();
    reportLiveState();
  }

  rstBtn.addEventListener('click', onReset);
  renderHops();
  reportLiveState();

  const colIdle = new THREE.Color(0x475569);
  const colCyan = new THREE.Color(0x38bdf8);
  const colGold = new THREE.Color(0xfbbf24);
  const colMint = new THREE.Color(0x34d399);
  const colCoral = new THREE.Color(0xfb7185);
  const colEdgeIdle = new THREE.Color(0x334155);

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-9 * dt);
    const cur = currentNode();
    const targetPos = NODES[cur].clone().add(new THREE.Vector3(0, 0.68 + Math.sin(elapsed * 4) * 0.08, 0));
    packetOrb.position.lerp(targetPos, smooth);

    for (let i = 0; i < nodeKeys.length; i++) {
      const k = nodeKeys[i];
      const inPath = path.indexOf(k) !== -1;
      const targetCol = inPath ? (usedCongested && k === 'D' ? colCoral : colMint) : k === 'G' ? colGold : k === 'A' ? colCyan : colIdle;
      nodeMats[k].color.lerp(targetCol, smooth);
    }

    for (let i = 0; i < edgeViews.length; i++) {
      const ev = edgeViews[i];
      let traversed = false;
      for (let p = 0; p < path.length - 1; p++) {
        if (path[p] === ev.edge.from && path[p + 1] === ev.edge.to) {
          traversed = true;
          break;
        }
      }
      const targetCol = ev.edge.congested ? colCoral : traversed ? colMint : colEdgeIdle;
      ev.mat.color.lerp(targetCol, smooth);
      if (ev.edge.congested) {
        ev.mat.emissiveIntensity = 0.55 + Math.sin(elapsed * 6) * 0.25;
      }
    }
  });

  function dispose() {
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
