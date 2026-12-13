import { mountSim as mountLevel1 } from './level1.js';
import { mountSim as mountLevel2 } from './level2.js';
import { mountSim as mountLevel3 } from './level3.js';
import { mountSim as mountLevel4 } from './level4.js';
import { mountSim as mountLevel5 } from './level5.js';
import { mountSim as mountLevel6 } from './level6.js';
import { mountSim as mountLevel7 } from './level7.js';
import { mountSim as mountLevel8 } from './level8.js';
import { mountSim as mountLevel9 } from './level9.js';
import { mountSim as mountLevel10 } from './level10.js';

const SIM_REGISTRY = {
  1: mountLevel1,
  2: mountLevel2,
  3: mountLevel3,
  4: mountLevel4,
  5: mountLevel5,
  6: mountLevel6,
  7: mountLevel7,
  8: mountLevel8,
  9: mountLevel9,
  10: mountLevel10
};

/**
 * Mounts the interactive 3D Visual Art & Spatial Design studio for the given level ID (1..10).
 * @param {number|string} levelId
 * @param {{ canvas: HTMLCanvasElement, hudEl: HTMLElement, controlsEl: HTMLElement, onMissionComplete?: (badgeText?: string) => void, onLiveStateChange?: (summary: string) => void }} ctx
 * @returns {{ dispose: () => void, resetCamera: () => void, readonly isFallback: boolean }}
 */
export function mountArtSim(levelId, ctx) {
  const id = Number(levelId);
  const mountFn = SIM_REGISTRY[id];

  if (typeof mountFn !== 'function') {
    console.warn(`[ATELIER] No 3D Visual Art & Spatial Design studio registered for level ${levelId}.`);
    if (ctx && ctx.controlsEl) {
      ctx.controlsEl.innerHTML = `
        <div class="p-3 rounded-xl bg-night/70 border border-white/10 text-xs text-slate-300 text-center">
          3D studio for Level ${id || levelId} is unavailable.
        </div>
      `;
    }
    return {
      get isFallback() {
        return false;
      },
      dispose() {},
      resetCamera() {}
    };
  }

  return mountFn(ctx);
}
