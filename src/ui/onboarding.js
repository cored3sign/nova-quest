import * as THREE from 'three';
import { createLabContext } from '../engine/renderer3d.js';
import { GRADE_BANDS } from '../engine/gradeBands.js';
import { MODULE_CATALOG, UNCHARTED_SYSTEMS } from '../modules/registry.js';
import { state, saveState, setGradeLevel, setActiveModuleId } from '../engine/state.js';
import { SFX } from '../engine/sfx.js';
import { refreshIcons } from './icons.js';

let welcomeStep = 1;
let welcomeLabCtx = null;
let finishCallback = null;

function disposeWelcome3D() {
  if (welcomeLabCtx) {
    try {
      welcomeLabCtx.dispose();
    } catch (_) {}
    welcomeLabCtx = null;
  }
}

function mountWelcome3D(canvas) {
  disposeWelcome3D();
  if (!canvas) return;

  const ctx = createLabContext(canvas, { fov: 50, withGrid: false, grid: false, withLights: false });
  if (!ctx || !ctx.scene || !ctx.camera) return;

  const toRemove = [];
  ctx.scene.children.forEach((child) => {
    if (child && child.type === 'GridHelper') toRemove.push(child);
  });
  toRemove.forEach((child) => ctx.scene.remove(child));

  ctx.camera.position.set(0, 0, 9.2);
  ctx.camera.lookAt(0, 0.8, 0);

  const ringColors = [0x38BDF8, 0xA78BFA, 0xFBBF24];
  const rings = ringColors.map((hex, i) => {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(2.05 + i * 0.65, 0.032, 14, 72),
      new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0.48 })
    );
    mesh.rotation.set(Math.PI / 3 + i * 0.45, i * 0.72, 0);
    mesh.position.y = 1.05;
    ctx.scene.add(mesh);
    return mesh;
  });

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 24, 24),
    new THREE.MeshBasicMaterial({ color: 0x38BDF8 })
  );
  core.position.y = 1.05;
  ctx.scene.add(core);

  const electrons = ringColors.map((hex, i) => {
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 14, 14),
      new THREE.MeshBasicMaterial({ color: hex })
    );
    ctx.scene.add(orb);
    return {
      orb,
      radius: 2.05 + i * 0.65,
      speed: 0.9 + i * 0.35,
      phase: i * 2.1,
      tilt: Math.PI / 3 + i * 0.45
    };
  });

  let elapsed = 0;
  ctx.startLoop((dt) => {
    const step = typeof dt === 'number' && dt > 0 && dt < 0.12 ? dt : 0.016;
    elapsed += step;

    rings.forEach((mesh, i) => {
      mesh.rotation.z += step * 0.48 * (i % 2 ? -1 : 1);
      mesh.rotation.x += step * 0.16;
    });

    electrons.forEach((e) => {
      const a = elapsed * e.speed + e.phase;
      const x = Math.cos(a) * e.radius;
      const y = Math.sin(a) * e.radius * Math.cos(e.tilt);
      const z = Math.sin(a) * e.radius * Math.sin(e.tilt);
      e.orb.position.set(x, 1.05 + y, z);
    });

    const pulse = 1 + Math.sin(elapsed * 2.4) * 0.07;
    core.scale.set(pulse, pulse, pulse);
  });

  welcomeLabCtx = ctx;
}

function finishWelcome({ startBaseline = false } = {}) {
  disposeWelcome3D();
  state.onboarded = true;
  saveState();

  const el = document.getElementById('welcomeScreen');
  if (el) {
    el.classList.add('hidden');
    el.classList.remove('flex');
  }

  SFX.victory();
  if (typeof finishCallback === 'function') {
    finishCallback({
      moduleId: state.activeModuleId,
      startBaseline
    });
  }
}

function renderWelcomeStep() {
  const box = document.getElementById('welcomeContent');
  if (!box) return;

  if (welcomeStep <= 1) {
    box.innerHTML = `
      <div class="pt-2 space-y-2 animate-slide-up">
        <div class="flex items-center justify-between text-xs font-mono text-skyPop font-bold">
          <span>STEP 1 OF 2</span>
          <span class="inline-flex items-center gap-1 text-[11px] text-slate-300 font-semibold">
            <i data-lucide="sparkles" class="w-3.5 h-3.5 text-skyPop"></i>
            <span>NOVA QUEST SETUP</span>
          </span>
        </div>
        <h2 class="font-display text-3xl font-bold text-white leading-tight tracking-tight">Pick your grade orbit</h2>
        <p class="text-sm text-slate-300 leading-relaxed">
          Coach Nova and every lesson lens automatically match your depth — changeable anytime in Settings.
        </p>
      </div>

      <div class="space-y-2.5 my-4" id="welcomeGradeList">
        ${GRADE_BANDS.map((band) => {
          const selected = state.gradeLevel === band.id;
          return `
            <button
              type="button"
              data-grade-id="${band.id}"
              class="w-full text-left p-3.5 rounded-2xl border-2 transition flex items-center gap-3.5 ${
                selected
                  ? 'bg-skyPop/15 border-skyPop shadow-lg'
                  : 'bg-surface/95 border-white/10 hover:border-white/25'
              }"
            >
              <div class="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0" style="background:${band.accent}22; color:${band.accent};">
                <i data-lucide="${band.icon}" class="w-5 h-5"></i>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2">
                  <p class="font-display font-bold text-base text-white">${band.label}</p>
                  <span class="font-mono text-[11px] font-bold px-2 py-0.5 rounded-full bg-night text-slate-200">${band.grades}</span>
                </div>
                <p class="text-xs text-slate-300 mt-0.5 leading-snug">${band.tagline}</p>
              </div>
              ${selected ? '<i data-lucide="check-circle-2" class="w-5 h-5 text-skyPop shrink-0"></i>' : ''}
            </button>
          `;
        }).join('')}
      </div>

      <div class="pb-2">
        <button id="welcomeToStep2Btn" type="button" class="btn-game btn-cyan w-full py-4 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2">
          <span>Choose First Star System</span>
          <i data-lucide="arrow-right" class="w-5 h-5"></i>
        </button>
      </div>
    `;

    box.querySelectorAll('[data-grade-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-grade-id');
        if (id) {
          SFX.tap();
          setGradeLevel(id);
          renderWelcomeStep();
        }
      });
    });

    const nextBtn = document.getElementById('welcomeToStep2Btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        SFX.tap();
        welcomeStep = 2;
        renderWelcomeStep();
      });
    }
  } else {
    const frontierLabels = [
      'Algebra',
      'Chemistry',
      'World Languages',
      'Music Theory',
      'Psychology',
      'Astronomy',
      'Philosophy',
      'Architecture'
    ];
    const remainingFrontiers = Math.max(0, UNCHARTED_SYSTEMS.length - frontierLabels.length);

    box.innerHTML = `
      <div class="pt-2 space-y-2 animate-slide-up">
        <div class="flex items-center justify-between text-xs font-mono text-skyPop font-bold">
          <span>STEP 2 OF 2</span>
          <button id="welcomeBack1" type="button" class="text-slate-300 hover:text-white inline-flex items-center gap-1">
            <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i>
            <span>Back</span>
          </button>
        </div>
        <h2 class="font-display text-3xl font-bold text-white leading-tight tracking-tight">Choose your first Star System</h2>
        <p class="text-sm text-slate-300 leading-relaxed">
          Switch freely between galaxies anytime from the top header — your tools unlock once for all worlds!
        </p>
      </div>

      <div class="space-y-3 my-4" id="welcomeModuleList">
        ${MODULE_CATALOG.map((mod) => {
          const selected = state.activeModuleId === mod.id;
          return `
            <button
              type="button"
              data-mod-id="${mod.id}"
              class="w-full text-left p-4 rounded-2xl border-2 transition flex items-center gap-3.5 ${
                selected
                  ? 'bg-skyPop/15 border-skyPop shadow-lg'
                  : 'bg-surface/95 border-white/10 hover:border-white/25'
              }"
            >
              <div class="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style="background:${mod.accent}24; color:${mod.accent};">
                <i data-lucide="${mod.icon}" class="w-6 h-6"></i>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                  <p class="font-display font-bold text-lg text-white">${mod.name}</p>
                  <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded-md bg-night text-slate-300">${mod.codename}</span>
                </div>
                <p class="text-xs text-slate-300 mt-0.5 leading-snug">${mod.tagline}</p>
              </div>
              ${selected ? '<i data-lucide="check-circle-2" class="w-5 h-5 text-skyPop shrink-0"></i>' : ''}
            </button>
          `;
        }).join('')}

        <div class="p-3.5 rounded-2xl bg-night/70 border border-dashed border-white/15 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <i data-lucide="radar" class="w-4 h-4 text-violetPop shrink-0"></i>
              <p class="font-display font-bold text-xs text-slate-200 truncate">${UNCHARTED_SYSTEMS.length} Uncharted Frontiers Awaiting Discovery</p>
            </div>
            <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-surface text-slate-300 shrink-0">Deep Space</span>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${frontierLabels
              .map(
                (label) =>
                  `<span class="px-2 py-0.5 rounded-full bg-surface/85 border border-white/10 text-[10px] font-medium text-slate-300">${label}</span>`
              )
              .join('')}
            ${
              remainingFrontiers > 0
                ? `<span class="px-2 py-0.5 rounded-full bg-violetPop/15 border border-violetPop/30 text-[10px] font-mono font-bold text-violetPop">+${remainingFrontiers} more</span>`
                : ''
            }
          </div>
        </div>
      </div>

      <div class="pb-2 space-y-2.5">
        <button id="welcomeBaselineBtn" type="button" class="btn-game btn-violet w-full py-3.5 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2">
          <i data-lucide="telescope" class="w-4 h-4"></i>
          <span>Start Star Chart Calibration (60s)</span>
        </button>
        <button id="welcomeJumpBtn" type="button" class="btn-game btn-mint w-full py-3.5 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2">
          <span>Jump Straight to Moon 1</span>
          <i data-lucide="star" class="w-4 h-4 fill-current"></i>
        </button>
      </div>
    `;

    const backBtn = document.getElementById('welcomeBack1');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        SFX.tap();
        welcomeStep = 1;
        renderWelcomeStep();
      });
    }

    box.querySelectorAll('[data-mod-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-mod-id');
        if (id) {
          SFX.tap();
          setActiveModuleId(id);
          renderWelcomeStep();
        }
      });
    });

    const baseBtn = document.getElementById('welcomeBaselineBtn');
    if (baseBtn) {
      baseBtn.addEventListener('click', () => finishWelcome({ startBaseline: true }));
    }

    const jumpBtn = document.getElementById('welcomeJumpBtn');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => finishWelcome({ startBaseline: false }));
    }
  }

  refreshIcons(box);
}

export function startWelcome(onFinish) {
  finishCallback = typeof onFinish === 'function' ? onFinish : null;
  welcomeStep = 1;

  const el = document.getElementById('welcomeScreen');
  if (!el) return;
  el.classList.remove('hidden');
  el.classList.add('flex');

  const canvas = document.getElementById('welcomeCanvas');
  mountWelcome3D(canvas);
  renderWelcomeStep();
}
