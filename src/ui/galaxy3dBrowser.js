/**
 * Nova Quest — Interactive 3D Planetary System Browser
 * Lets learners orbit, spin, and tap 3D planets across the 30-Star-System Galaxy
 * to inspect civilization archetypes and warp directly into playable worlds.
 * Uses createLabContext + attachTouchOrbit so it works seamlessly in both WebGL
 * and Canvas 2D Safe 3D fallback mode.
 */
import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../engine/renderer3d.js';
import {
  createProceduralTexture,
  createGlowSprite,
  createCosmicBackdropDome
} from '../engine/pbrEngine.js';
import { MODULE_CATALOG, UNCHARTED_SYSTEMS } from '../modules/registry.js';
import { getSystemArchetype, renderMiniPlanetSvg } from '../engine/planetaryLore.js';
import { renderWorldVistaBanner } from '../engine/worldVistas.js';
import { state, totalStars, maxStars, isSystemProbed } from '../engine/state.js';
import { SFX } from '../engine/sfx.js';
import { refreshIcons } from './icons.js';

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function hexToThreeColor(hexStr, fallback = 0x38bdf8) {
  if (typeof hexStr === 'string' && /^#[0-9a-fA-F]{6}$/.test(hexStr)) {
    return parseInt(hexStr.slice(1), 16);
  }
  return fallback;
}

export function mountGalaxy3DBrowser(containerEl, hooks = {}) {
  if (!containerEl) return { dispose() {} };

  const allSystems = [
    ...MODULE_CATALOG.map((m) => ({ ...m, playable: true })),
    ...UNCHARTED_SYSTEMS.map((u) => ({ ...u, playable: false }))
  ];

  let selectedId = state.activeModuleId || MODULE_CATALOG[0].id;
  let disposed = false;

  containerEl.innerHTML = `
    <div class="rounded-2xl bg-night border border-white/10 overflow-hidden shadow-xl">
      <div class="relative h-[240px] w-full select-none overflow-hidden" id="galaxy3dStage">
        <canvas id="galaxy3dCanvas" class="w-full h-full block"></canvas>
        <div id="galaxy3dLabels" class="pointer-events-none absolute top-0 right-0 bottom-0 left-0 overflow-hidden"></div>
        <div class="pointer-events-none absolute top-2.5 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-night/75 border border-white/10 text-[10px] font-mono text-skyPop backdrop-blur-sm">
          <i data-lucide="orbit" class="w-3 h-3"></i>
          <span>3D Planetary System · Drag to Orbit · Tap a World</span>
        </div>
      </div>

      <!-- Quick Playable World Orbit Pills -->
      <div class="px-3 py-2 border-t border-white/10 bg-surface/60 flex items-center gap-1.5 overflow-x-auto no-scrollbar" id="galaxy3dQuickPills">
        ${MODULE_CATALOG.map((m) => {
          const arch = getSystemArchetype(m);
          const isSel = m.id === selectedId;
          return `
            <button
              type="button"
              data-orbit-pick="${escapeHtml(m.id)}"
              class="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border transition ${
                isSel
                  ? 'bg-skyPop/20 border-skyPop/60 text-white'
                  : 'bg-night/70 border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
              }"
            >
              <span class="w-2 h-2 rounded-full" style="background:${arch.accent};"></span>
              <span>${escapeHtml(m.codename)}</span>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Selected Planet Inspection Strip -->
      <div id="galaxy3dInspector" class="p-3.5 border-t border-white/10 bg-night/90"></div>
    </div>
  `;

  refreshIcons(containerEl);

  const canvas = containerEl.querySelector('#galaxy3dCanvas');
  const labelsLayer = containerEl.querySelector('#galaxy3dLabels');
  const inspectorEl = containerEl.querySelector('#galaxy3dInspector');
  const quickPillsEl = containerEl.querySelector('#galaxy3dQuickPills');

  const lab = createLabContext(canvas, {
    grid: false,
    backdrop: true,
    backdropAccent: 0x38bdf8,
    backdropSecondary: 0xa78bfa,
    fog: true,
    fogDensity: 0.008,
    env: true
  });
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 17.5,
    theta: 0.45,
    phi: 0.92,
    target: new THREE.Vector3(0, 0, 0),
    minRadius: 10,
    maxRadius: 27
  });

  // Subtle starfield background
  const STAR_COUNT = 120;
  const starPos = new Float32Array(STAR_COUNT * 3);
  for (let i = 0; i < STAR_COUNT; i += 1) {
    const a = i * 2.39996;
    const r = 24 + (i % 7) * 2.8;
    starPos[i * 3] = Math.cos(a) * r;
    starPos[i * 3 + 1] = ((i * 19) % 24) - 12;
    starPos[i * 3 + 2] = Math.sin(a) * r;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starPoints = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.16, transparent: true, opacity: 0.72 })
  );
  scene.add(starPoints);

  // Central Nova Sun
  const sunCore = new THREE.Mesh(
    new THREE.SphereGeometry(1.18, 20, 16),
    new THREE.MeshBasicMaterial({ color: 0xfde68a })
  );
  scene.add(sunCore);

  const sunCorona = new THREE.Mesh(
    new THREE.SphereGeometry(1.58, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.24 })
  );
  scene.add(sunCorona);

  const sunBloom = createGlowSprite(0xfbbf24, 5.2, 0.72);
  if (sunBloom) scene.add(sunBloom);

  // Selection highlight halo
  const selectionRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.055, 8, 28),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 })
  );
  selectionRing.rotation.x = Math.PI / 2;
  scene.add(selectionRing);

  // Build 3D planets & orbital rings
  const planetNodes = [];
  const pickableMeshes = [];

  // 8 Playable Worlds on spacious inner orbits
  const innerRadii = [3.0, 4.1, 5.2, 6.3, 7.4, 8.5, 9.6, 10.7];
  const innerSpeeds = [0.22, -0.18, 0.15, -0.125, 0.105, -0.09, 0.078, -0.068];
  const innerPhases = [0.15, 0.95, 1.75, 2.55, 3.35, 4.15, 4.95, 5.75];

  MODULE_CATALOG.forEach((mod, idx) => {
    const arch = getSystemArchetype(mod);
    const radius = innerRadii[idx] || 4 + idx * 1.5;

    // Subtle orbit track
    const track = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.025, 6, 48),
      new THREE.MeshBasicMaterial({
        color: hexToThreeColor(arch.accent),
        transparent: true,
        opacity: 0.28
      })
    );
    track.rotation.x = Math.PI / 2;
    scene.add(track);

    const group = new THREE.Group();
    const colorHex = hexToThreeColor(mod.accent || arch.accent);
    const texStyle =
      arch.id === 'cyber'
        ? 'planet-cyber'
        : arch.id === 'archive'
          ? 'planet-crater'
          : 'planet-banded';
    const secondaryHex = hexToThreeColor(mod.secondaryAccent || arch.ringHex || 0xa78bfa);
    const planetTex = createProceduralTexture(texStyle, colorHex, secondaryHex);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: planetTex ? 0xffffff : colorHex,
      map: planetTex || null,
      emissive: arch.emissiveHex,
      emissiveIntensity: 0.3,
      roughness: 0.38,
      metalness: arch.id === 'cyber' ? 0.55 : 0.18
    });
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.68, 20, 16),
      sphereMat
    );
    sphere.userData.systemId = mod.id;
    group.add(sphere);
    pickableMeshes.push(sphere);

    const atmosGlow = createGlowSprite(colorHex, 2.25, 0.32);
    if (atmosGlow) group.add(atmosGlow);

    // Civilization-specific 3D planetary motif
    if (arch.id === 'cyber') {
      const lattice = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.84, 0),
        new THREE.MeshBasicMaterial({ color: 0x7dd3fc, wireframe: true, transparent: true, opacity: 0.45 })
      );
      group.add(lattice);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.12, 0.035, 6, 28),
        new THREE.MeshBasicMaterial({ color: arch.ringHex, transparent: true, opacity: 0.72 })
      );
      ring.rotation.x = Math.PI / 2.4;
      group.add(ring);
    } else if (arch.id === 'archive') {
      const astro1 = new THREE.Mesh(
        new THREE.TorusGeometry(0.98, 0.035, 6, 28),
        new THREE.MeshBasicMaterial({ color: 0xfcd34d, transparent: true, opacity: 0.8 })
      );
      astro1.rotation.x = Math.PI / 2.2;
      group.add(astro1);
      const astro2 = new THREE.Mesh(
        new THREE.TorusGeometry(0.88, 0.025, 6, 24),
        new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.6 })
      );
      astro2.rotation.y = Math.PI / 3;
      group.add(astro2);
    } else if (arch.id === 'ethereal') {
      const aura = new THREE.Mesh(
        new THREE.SphereGeometry(0.86, 14, 12),
        new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.2 })
      );
      group.add(aura);
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(1.08, 0.032, 6, 28),
        new THREE.MeshBasicMaterial({ color: arch.ringHex, transparent: true, opacity: 0.75 })
      );
      halo.rotation.x = Math.PI / 2.7;
      halo.rotation.y = 0.4;
      group.add(halo);
    } else {
      // Biosphere / Sciences
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.05, 0.04, 6, 28),
        new THREE.MeshBasicMaterial({ color: 0x6ee7b7, transparent: true, opacity: 0.72 })
      );
      ring.rotation.x = Math.PI / 2.3;
      group.add(ring);
      const moon = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 10, 8),
        new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
      );
      moon.position.set(1.12, 0.25, 0);
      group.add(moon);
    }

    scene.add(group);
    planetNodes.push({
      id: mod.id,
      name: mod.name,
      codename: mod.codename,
      playable: true,
      accent: mod.accent || arch.accent,
      group,
      radius,
      speed: innerSpeeds[idx] || 0.12,
      angle: innerPhases[idx] || idx * 1.25,
      yOffset: (idx % 2 === 0 ? 0.3 : -0.25),
      scaleBase: 1
    });
  });

  // 22 Uncharted Frontiers on outer harmonious belt
  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(12.6, 0.02, 6, 64),
    new THREE.MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.22 })
  );
  outerRing.rotation.x = Math.PI / 2;
  scene.add(outerRing);

  UNCHARTED_SYSTEMS.forEach((sys, idx) => {
    const arch = getSystemArchetype(sys);
    const radius = 11.8 + (idx % 3) * 0.9;
    const angle = (idx / UNCHARTED_SYSTEMS.length) * Math.PI * 2;
    const group = new THREE.Group();
    const colorHex = hexToThreeColor(arch.accent);
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.27, 10, 8),
      new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: arch.emissiveHex,
        emissiveIntensity: isSystemProbed(sys.id) ? 0.55 : 0.18,
        roughness: 0.55,
        transparent: true,
        opacity: isSystemProbed(sys.id) ? 0.95 : 0.65
      })
    );
    orb.userData.systemId = sys.id;
    group.add(orb);
    pickableMeshes.push(orb);

    scene.add(group);
    planetNodes.push({
      id: sys.id,
      name: sys.name,
      codename: sys.codename,
      playable: false,
      accent: arch.accent,
      group,
      radius,
      speed: 0.032,
      angle,
      yOffset: ((idx % 5) - 2) * 0.35,
      scaleBase: 0.45
    });
  });

  // Create floating HTML label buttons for the 5 playable worlds + 1 dynamic label for selected uncharted
  const labelButtons = new Map();
  planetNodes.forEach((node) => {
    if (!node.playable) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className =
      'pointer-events-auto absolute -translate-x-1/2 -translate-y-full px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border backdrop-blur-sm transition whitespace-nowrap shadow-md';
    btn.style.backgroundColor = 'rgba(11, 16, 32, 0.82)';
    btn.style.borderColor = node.accent + '88';
    btn.style.color = '#F8FAFC';
    btn.textContent = node.codename;
    btn.setAttribute('data-label-sys', node.id);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectSystem(node.id, true);
    });
    labelsLayer.appendChild(btn);
    labelButtons.set(node.id, btn);
  });

  const unchartedLabelBtn = document.createElement('button');
  unchartedLabelBtn.type = 'button';
  unchartedLabelBtn.className =
    'pointer-events-auto hidden absolute -translate-x-1/2 -translate-y-full px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border backdrop-blur-sm whitespace-nowrap shadow-md';
  unchartedLabelBtn.style.backgroundColor = 'rgba(11, 16, 32, 0.88)';
  unchartedLabelBtn.style.color = '#E2E8F0';
  labelsLayer.appendChild(unchartedLabelBtn);

  function renderInspector() {
    const sys = allSystems.find((s) => s.id === selectedId) || allSystems[0];
    if (!sys || !inspectorEl) return;
    const arch = getSystemArchetype(sys);
    const isActive = sys.playable && state.activeModuleId === sys.id;
    const probed = !sys.playable && isSystemProbed(sys.id);

    let actionHtml = '';
    if (sys.playable) {
      const earned = totalStars(sys.id);
      const max = maxStars(sys.id);
      actionHtml = isActive
        ? `
          <div class="flex items-center gap-2 shrink-0">
            <span class="font-mono text-[11px] font-bold text-goldStar tabular-nums">★ ${earned}/${max}</span>
            <span class="px-2.5 py-1.5 rounded-xl bg-mintPop/15 border border-mintPop/40 text-mintPop font-display font-bold text-xs">Active</span>
          </div>
        `
        : `
          <button type="button" data-browser-warp="${escapeHtml(sys.id)}" class="btn-game btn-cyan px-3.5 py-2 rounded-xl font-display font-bold text-xs flex items-center gap-1.5 shrink-0">
            <span>Warp Here</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </button>
        `;
    } else {
      actionHtml = `
        <button type="button" data-browser-probe="${escapeHtml(sys.id)}" class="px-3 py-2 rounded-xl font-mono font-bold text-[11px] border transition flex items-center gap-1.5 shrink-0 ${
          probed
            ? 'bg-skyPop/20 border-skyPop/50 text-skyPop'
            : 'bg-surface border-white/15 text-slate-200 hover:border-skyPop/45 hover:text-white'
        }">
          <i data-lucide="${probed ? 'radio' : 'satellite'}" class="w-3.5 h-3.5"></i>
          <span>${probed ? 'Inspect Signal' : 'Send Probe'}</span>
        </button>
      `;
    }

    inspectorEl.innerHTML = `
      ${sys.playable ? renderWorldVistaBanner(sys, { heightClass: 'h-16 mb-2.5', badge: sys.codename }) : ''}
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 min-w-0 flex-1">
          ${renderMiniPlanetSvg(sys, 42, !sys.playable)}
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="font-display font-bold text-sm text-white leading-tight truncate">${escapeHtml(sys.name)}</span>
              <span class="px-1.5 py-0.5 rounded-md font-mono text-[9px] font-bold" style="background:${arch.accent}22; color:${arch.accent};">
                ${escapeHtml(arch.shortTag)}
              </span>
            </div>
            <p class="text-[11px] text-slate-300 leading-snug line-clamp-2 mt-0.5">${escapeHtml(sys.tagline)}</p>
          </div>
        </div>
        ${actionHtml}
      </div>
    `;
    refreshIcons(inspectorEl);

    const warpBtn = inspectorEl.querySelector('[data-browser-warp]');
    if (warpBtn) {
      warpBtn.addEventListener('click', () => {
        if (typeof hooks.onWarp === 'function') hooks.onWarp(sys.id);
      });
    }
    const probeBtn = inspectorEl.querySelector('[data-browser-probe]');
    if (probeBtn) {
      probeBtn.addEventListener('click', () => {
        if (typeof hooks.onProbe === 'function') hooks.onProbe(sys.id);
      });
    }
  }

  function syncQuickPills() {
    if (!quickPillsEl) return;
    quickPillsEl.querySelectorAll('[data-orbit-pick]').forEach((btn) => {
      const id = btn.getAttribute('data-orbit-pick');
      const isSel = id === selectedId;
      btn.className = `shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border transition ${
        isSel
          ? 'bg-skyPop/20 border-skyPop/60 text-white'
          : 'bg-night/70 border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
      }`;
    });
  }

  function selectSystem(id, playSound = false) {
    if (disposed || !id) return;
    selectedId = id;
    if (playSound) SFX.tap();
    syncQuickPills();
    renderInspector();
  }

  function onQuickPillClick(e) {
    const btn = e.target.closest('[data-orbit-pick]');
    if (!btn) return;
    selectSystem(btn.getAttribute('data-orbit-pick'), true);
  }

  if (quickPillsEl) {
    quickPillsEl.addEventListener('click', onQuickPillClick);
  }

  // Tap raycasting on canvas (distinguish click from drag)
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  let downX = 0;
  let downY = 0;

  function onPointerDown(e) {
    downX = e.clientX;
    downY = e.clientY;
  }

  function onPointerUp(e) {
    const dx = e.clientX - downX;
    const dy = e.clientY - downY;
    if (dx * dx + dy * dy > 64) return; // dragged to orbit
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(pickableMeshes, false);
    if (hits.length > 0 && hits[0].object && hits[0].object.userData.systemId) {
      selectSystem(hits[0].object.userData.systemId, true);
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);

  renderInspector();

  const projVec = new THREE.Vector3();
  lab.startLoop((dt, elapsed) => {
    if (disposed) return;

    sunCore.rotation.y += dt * 0.3;
    const pulse = 1 + Math.sin(elapsed * 2.2) * 0.05;
    sunCorona.scale.set(pulse, pulse, pulse);

    const w = canvas.clientWidth || 320;
    const h = canvas.clientHeight || 240;

    let selectedNode = null;
    for (let i = 0; i < planetNodes.length; i += 1) {
      const node = planetNodes[i];
      node.angle += dt * node.speed;
      const x = Math.cos(node.angle) * node.radius;
      const z = Math.sin(node.angle) * node.radius;
      node.group.position.set(x, node.yOffset, z);
      node.group.rotation.y += dt * (node.playable ? 0.55 : 0.25);

      const isSel = node.id === selectedId;
      if (isSel) selectedNode = node;

      if (node.playable) {
        const s = isSel ? 1.18 : 1.0;
        node.group.scale.set(s, s, s);
        const btn = labelButtons.get(node.id);
        if (btn) {
          projVec.set(x, node.yOffset + 1.05, z).project(camera);
          if (projVec.z > -1 && projVec.z < 1) {
            const sx = (projVec.x * 0.5 + 0.5) * w;
            const sy = (-projVec.y * 0.5 + 0.5) * h;
            btn.style.left = `${Math.max(36, Math.min(w - 36, sx))}px`;
            btn.style.top = `${Math.max(24, Math.min(h - 6, sy))}px`;
            btn.style.borderColor = isSel ? '#38BDF8' : `${node.accent}77`;
            btn.style.backgroundColor = isSel ? 'rgba(56, 189, 248, 0.28)' : 'rgba(11, 16, 32, 0.78)';
            btn.style.display = 'block';
          } else {
            btn.style.display = 'none';
          }
        }
      }
    }

    if (selectedNode) {
      selectionRing.position.copy(selectedNode.group.position);
      const ringScale = selectedNode.playable ? 1.12 + Math.sin(elapsed * 4) * 0.06 : 0.48;
      selectionRing.scale.set(ringScale, ringScale, ringScale);
      selectionRing.visible = true;

      if (!selectedNode.playable) {
        projVec.copy(selectedNode.group.position);
        projVec.y += 0.55;
        projVec.project(camera);
        if (projVec.z > -1 && projVec.z < 1) {
          const sx = (projVec.x * 0.5 + 0.5) * w;
          const sy = (-projVec.y * 0.5 + 0.5) * h;
          unchartedLabelBtn.textContent = `${selectedNode.codename}`;
          unchartedLabelBtn.style.borderColor = selectedNode.accent;
          unchartedLabelBtn.style.left = `${Math.max(36, Math.min(w - 36, sx))}px`;
          unchartedLabelBtn.style.top = `${Math.max(24, Math.min(h - 6, sy))}px`;
          unchartedLabelBtn.classList.remove('hidden');
        } else {
          unchartedLabelBtn.classList.add('hidden');
        }
      } else {
        unchartedLabelBtn.classList.add('hidden');
      }
    } else {
      selectionRing.visible = false;
      unchartedLabelBtn.classList.add('hidden');
    }
  });

  return {
    selectSystem,
    dispose() {
      disposed = true;
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      if (quickPillsEl) {
        quickPillsEl.removeEventListener('click', onQuickPillClick);
      }
      if (labelsLayer) {
        labelsLayer.innerHTML = '';
      }
      labelButtons.clear();
      try {
        orbit.dispose();
      } catch (_) {}
      try {
        lab.dispose();
      } catch (_) {}
    }
  };
}
