import { getActiveModule } from '../modules/registry.js';
import { formatMathHtml } from '../engine/mathFormat.js';
import { recordBaselineResult } from '../engine/state.js';
import { SFX } from '../engine/sfx.js';
import { spawnFloatingReward, burstAt } from '../engine/gameFeel.js';
import { refreshIcons } from './icons.js';
import { showToast } from './toast.js';

let baselineRun = null;
let baselineOnComplete = null;

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

export function isBaselineActive() {
  return Boolean(baselineRun);
}

export function closeBaselineTest(opts = {}) {
  baselineRun = null;
  const ov = document.getElementById('baselineOverlay');
  if (ov) {
    ov.classList.add('hidden');
    ov.classList.remove('flex');
    ov.innerHTML = '';
  }
  const cb = baselineOnComplete;
  baselineOnComplete = null;
  if (!opts.silent && typeof cb === 'function') {
    cb();
  }
}

function renderBaselineSummary(overlay) {
  const mod = baselineRun.mod;
  const { result, stardustGain, xpGain, newSecrets } = recordBaselineResult(mod.id, baselineRun.answers);
  SFX.victory();

  if (Array.isArray(newSecrets) && newSecrets.length > 0) {
    setTimeout(() => {
      SFX.unlock();
      showToast(`Secret Unlocked: ${newSecrets[0].title} (+${newSecrets[0].reward} Stardust)`, 'unlock');
    }, 350);
  }

  const statusMeta = {
    known: {
      label: 'Known',
      cls: 'bg-mintPop/20 text-mintPop border-mintPop/35',
      icon: 'check-circle-2',
      note: 'Early unlock granted — replay anytime for 3 Stars!'
    },
    focus: {
      label: 'Focus Orbit',
      cls: 'bg-goldStar/20 text-goldStar border-goldStar/40',
      icon: 'target',
      note: 'Highlighted on your Quest Map & Daily Spark.'
    },
    horizon: {
      label: 'On the Horizon',
      cls: 'bg-violetPop/20 text-violet-200 border-violetPop/35',
      icon: 'telescope',
      note: 'Frontier waiting ahead on your star chart.'
    }
  };

  overlay.innerHTML = `
    <div class="shrink-0 px-4 flex items-center justify-between border-b border-white/10 bg-night/95 safe-header">
      <div class="flex items-center gap-2 text-skyPop font-display font-bold text-base">
        <i data-lucide="telescope" class="w-4 h-4"></i>
        <span>Star Chart Ready</span>
      </div>
      <button id="baseSummaryCloseBtn" type="button" aria-label="Close Calibration" class="w-9 h-9 rounded-xl bg-surface border border-white/10 text-slate-300 hover:text-white flex items-center justify-center">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>

    <div class="flex-1 overflow-y-auto flex flex-col justify-between p-5 gap-5 safe-pad-bottom animate-slide-up">
      <div class="space-y-4">
        <div class="p-5 rounded-3xl bg-surface border border-skyPop/35 text-center space-y-2.5">
          <div class="w-16 h-16 rounded-3xl bg-gradient-to-br from-skyPop to-violetPop flex items-center justify-center mx-auto text-white shadow-xl animate-spring">
            <i data-lucide="telescope" class="w-8 h-8"></i>
          </div>
          <h2 class="font-display text-2xl font-bold text-white">${escapeHtml(mod.name)} Charted!</h2>
          <p class="text-xs text-slate-200 leading-relaxed">
            You answered <strong class="text-white tabular-nums">${result.score} / ${result.total}</strong> diagnostic checks. Every world is mapped to your exact starting edge.
          </p>
          ${stardustGain > 0 ? `
            <div class="flex items-center justify-center gap-2 flex-wrap" id="baselineRewardChip">
              <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violetPop/20 border border-violetPop/35 text-violet-200 font-mono text-xs font-bold tabular-nums">
                <i data-lucide="gem" class="w-3.5 h-3.5 text-violetPop"></i>
                <span>+${stardustGain} Stardust Awarded</span>
              </div>
              ${xpGain > 0 ? `
                <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-mintPop/15 border border-mintPop/35 text-mintPop font-mono text-xs font-bold tabular-nums">
                  <span>+${xpGain} XP</span>
                </div>
              ` : ''}
            </div>
          ` : `
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-skyPop/15 border border-skyPop/30 text-sky-200 font-mono text-xs font-bold">
              <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-skyPop"></i>
              <span>Star Chart Recalibrated</span>
            </div>
          `}
        </div>

        ${Array.isArray(newSecrets) && newSecrets.length > 0 ? `
          <div class="space-y-2">
            ${newSecrets.map((sec) => `
              <div class="p-3.5 rounded-2xl bg-violetPop/15 border border-violetPop/45 flex items-center gap-3 text-left animate-spring">
                <div class="w-10 h-10 rounded-xl bg-violetPop/25 text-violetPop flex items-center justify-center shrink-0">
                  <i data-lucide="${escapeHtml(sec.icon)}" class="w-5 h-5"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center justify-between gap-2">
                    <p class="font-mono text-[10px] font-bold text-violet-200 uppercase">Secret Badge Unlocked!</p>
                    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-violetPop/25 text-violet-100 font-mono text-[10px] font-bold tabular-nums shrink-0">
                      <i data-lucide="gem" class="w-3 h-3 text-violetPop"></i>
                      <span>+${Number(sec.reward) || 75}</span>
                    </span>
                  </div>
                  <p class="font-display font-bold text-sm text-white truncate">${escapeHtml(sec.title)}</p>
                  ${sec.desc ? `<p class="text-[11px] text-slate-300 leading-snug mt-0.5">${escapeHtml(sec.desc)}</p>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="space-y-2.5">
          ${mod.worlds.map((w) => {
            const st = statusMeta[result.worldStatus[w.id]] || statusMeta.horizon;
            return `
              <div class="p-3.5 rounded-2xl bg-surface border border-white/10 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-display font-bold text-sm text-white truncate">${escapeHtml(w.name)}</span>
                  <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-bold shrink-0 ${st.cls}">
                    <i data-lucide="${st.icon}" class="w-3 h-3"></i>
                    <span>${st.label}</span>
                  </span>
                </div>
                <p class="text-xs text-slate-300 leading-snug">${st.note}</p>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <button id="baseDoneBtn" type="button" class="btn-game btn-cyan w-full py-4 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2">
        <span>Explore My Star Chart</span>
        <i data-lucide="arrow-right" class="w-4 h-4"></i>
      </button>
    </div>
  `;

  refreshIcons(overlay);
  const rewardEl = overlay.querySelector('#baselineRewardChip');
  if (stardustGain > 0 && rewardEl) {
    burstAt(rewardEl, { count: 18, distance: 72, colors: ['#A78BFA', '#38BDF8', '#FDE68A'] });
    spawnFloatingReward(`+${stardustGain} ✦ CHARTED`, { anchorEl: rewardEl, color: '#FDE68A' });
  }

  const finish = () => {
    SFX.tap();
    closeBaselineTest();
  };
  const closeBtn = overlay.querySelector('#baseSummaryCloseBtn');
  const doneBtn = overlay.querySelector('#baseDoneBtn');
  if (closeBtn) closeBtn.addEventListener('click', finish);
  if (doneBtn) doneBtn.addEventListener('click', finish);
}

function renderBaselineQuestion() {
  const overlay = document.getElementById('baselineOverlay');
  if (!overlay || !baselineRun) return;

  if (baselineRun.idx >= baselineRun.questions.length) {
    renderBaselineSummary(overlay);
    return;
  }

  const mod = baselineRun.mod;
  const q = baselineRun.questions[baselineRun.idx];
  const total = baselineRun.questions.length;
  const pct = Math.round(((baselineRun.idx + 1) / total) * 100);
  const worldObj = mod.worlds.find((w) => w.id === q.world);
  baselineRun.answeredCurrent = false;

  overlay.innerHTML = `
    <div class="shrink-0 px-4 flex items-center gap-3 border-b border-white/10 bg-night/95 safe-header">
      <button id="baseExitBtn" type="button" aria-label="Skip Calibration" class="w-9 h-9 rounded-xl bg-surface hover:bg-card border border-white/10 flex items-center justify-center text-slate-300 transition">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
      <div class="flex-1 flex flex-col gap-1 min-w-0">
        <div class="flex justify-between items-center text-xs">
          <span class="font-display font-bold text-skyPop flex items-center gap-1.5 truncate">
            <i data-lucide="telescope" class="w-3.5 h-3.5 shrink-0"></i>
            <span class="truncate">${escapeHtml(mod.name)} Calibration</span>
          </span>
          <span class="font-mono font-bold text-white tabular-nums shrink-0">${baselineRun.idx + 1} / ${total}</span>
        </div>
        <div class="h-2 rounded-full bg-surface overflow-hidden">
          <div class="h-full bg-gradient-to-r from-skyPop to-violetPop transition-all duration-300 rounded-full" style="width:${pct}%;"></div>
        </div>
      </div>
    </div>

    <div class="flex-1 overflow-y-auto flex flex-col justify-between p-5 gap-4 safe-pad-bottom animate-slide-up">
      <div class="space-y-4">
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="px-2.5 py-1 rounded-full bg-surface border border-white/10 text-slate-200 font-medium truncate">
            ${escapeHtml(q.topic || mod.name)}
          </span>
          ${worldObj ? `
            <span class="px-2.5 py-1 rounded-full font-mono text-[10px] font-bold shrink-0" style="background:${worldObj.accent}22; color:${worldObj.accent};">
              ${escapeHtml(mod.planetLabel.toUpperCase())} ${worldObj.id}
            </span>
          ` : ''}
        </div>

        <div class="p-5 rounded-3xl bg-surface border border-white/10 space-y-4">
          <p class="text-xs text-slate-300">Zero-stress check — pick your best instinct (skipping grades nothing!).</p>
          <h3 class="font-display text-xl font-bold text-white leading-snug">${formatMathHtml(q.q)}</h3>
          <div class="space-y-2.5" id="baseOptsList">
            ${q.opts.map((opt, idx) => `
              <button
                type="button"
                data-base-opt="${idx}"
                class="btn-game btn-slate w-full text-left px-4 py-3.5 rounded-2xl text-sm font-medium border border-white/10"
              >
                ${formatMathHtml(opt)}
              </button>
            `).join('')}
          </div>
          <div id="baseFeedback" class="hidden p-3.5 rounded-2xl text-xs leading-relaxed"></div>
        </div>
      </div>

      <div id="baseNextWrap" class="hidden pt-1">
        <button id="baseNextBtn" type="button" class="btn-game btn-cyan w-full py-4 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2">
          <span>${baselineRun.idx < total - 1 ? 'Next Signal' : 'View My Star Chart'}</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </div>
    </div>
  `;

  refreshIcons(overlay);

  const exitBtn = overlay.querySelector('#baseExitBtn');
  if (exitBtn) {
    exitBtn.addEventListener('click', () => {
      SFX.tap();
      closeBaselineTest();
    });
  }

  overlay.querySelectorAll('[data-base-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!baselineRun || baselineRun.answeredCurrent) return;
      baselineRun.answeredCurrent = true;

      const idx = Number(btn.getAttribute('data-base-opt'));
      const correct = idx === q.ans;

      baselineRun.answers.push({
        id: q.id,
        world: q.world,
        levelId: q.levelId,
        topic: q.topic,
        correct
      });

      overlay.querySelectorAll('[data-base-opt]').forEach((b, i) => {
        b.disabled = true;
        if (i === q.ans) {
          b.className = 'btn-game btn-mint w-full text-left px-4 py-3.5 rounded-2xl text-sm font-bold';
        } else if (i === idx && !correct) {
          b.className = 'btn-game btn-slate w-full text-left px-4 py-3.5 rounded-2xl text-sm font-medium border border-amber-400/50 opacity-75';
        }
      });

      const fb = overlay.querySelector('#baseFeedback');
      if (fb) {
        fb.classList.remove('hidden');
        if (correct) {
          SFX.correct();
          fb.className =
            'p-3.5 rounded-2xl text-xs leading-relaxed bg-mintPop/15 border border-mintPop/40 text-emerald-100 flex items-start gap-2 animate-spring';
          fb.innerHTML = `
            <i data-lucide="check-circle-2" class="w-4 h-4 text-mintPop shrink-0 mt-0.5"></i>
            <span><strong class="text-white">Already on your radar!</strong> ${formatMathHtml(q.tip)}</span>
          `;
        } else {
          SFX.tap();
          fb.className =
            'p-3.5 rounded-2xl text-xs leading-relaxed bg-skyPop/15 border border-skyPop/35 text-sky-100 flex items-start gap-2 animate-fade-in';
          fb.innerHTML = `
            <i data-lucide="lightbulb" class="w-4 h-4 text-skyPop shrink-0 mt-0.5"></i>
            <span><strong class="text-white">Great discovery to chart!</strong> ${formatMathHtml(q.tip)}</span>
          `;
        }
        refreshIcons(fb);
      }

      const nextWrap = overlay.querySelector('#baseNextWrap');
      if (nextWrap) nextWrap.classList.remove('hidden');
    });
  });

  const nextBtn = overlay.querySelector('#baseNextBtn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      SFX.tap();
      if (!baselineRun) return;
      baselineRun.idx += 1;
      renderBaselineQuestion();
    });
  }
}

export function startBaselineTest(onComplete) {
  const mod = getActiveModule();
  if (!mod || !Array.isArray(mod.baseline) || mod.baseline.length === 0) {
    if (typeof onComplete === 'function') onComplete();
    return;
  }

  baselineOnComplete = typeof onComplete === 'function' ? onComplete : null;
  baselineRun = {
    mod,
    questions: mod.baseline,
    idx: 0,
    answers: [],
    answeredCurrent: false
  };

  const ov = document.getElementById('baselineOverlay');
  if (!ov) return;
  ov.classList.remove('hidden');
  ov.classList.add('flex');

  renderBaselineQuestion();
}
