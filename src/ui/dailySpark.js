import { getActiveModule } from '../modules/registry.js';
import { formatMathHtml } from '../engine/mathFormat.js';
import {
  state,
  getModuleState,
  isLevelUnlocked,
  recordDailySparkComplete,
  recordQuizMistake,
  clearMissedQuestion
} from '../engine/state.js';
import { PlatformBridge } from '../engine/platformBridge.js';
import { SFX } from '../engine/sfx.js';
import { spawnFloatingReward, burstAt } from '../engine/gameFeel.js';
import { refreshIcons } from './icons.js';
import { showToast } from './toast.js';

let sparkRun = null;
let sparkTimerId = null;
let sparkOnClose = null;

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function buildAdaptiveSparkQuestions(mod) {
  const modState = getModuleState(mod.id);
  const levels = mod.levels || [];
  const eligibleLevels = levels.filter(
    (lv) => (Number(modState.stars[lv.id]) || 0) >= 1 || (state.sandboxAll && isLevelUnlocked(lv.id, mod.id))
  );
  const poolLevels = eligibleLevels.length > 0 ? eligibleLevels : levels.slice(0, 1);

  const picked = [];
  const usedKeys = new Set();

  function addItem(lv, q, qIdx, reason) {
    const qId = q.id || `l${lv.id}q${qIdx + 1}`;
    const key = `${lv.id}:${qId}`;
    if (usedKeys.has(key)) return;
    usedKeys.add(key);
    picked.push({ level: lv, question: q, qId, reason });
  }

  if (Array.isArray(modState.missedQuestions)) {
    modState.missedQuestions.forEach((m) => {
      if (picked.length >= 3) return;
      const lvId = Number(m && m.levelId);
      if (!lvId || !isLevelUnlocked(lvId, mod.id)) return;
      const lv = levels.find((l) => l.id === lvId);
      if (!lv || !Array.isArray(lv.quiz)) return;
      const qIdx = lv.quiz.findIndex((q, idx) => (q.id || `l${lv.id}q${idx + 1}`) === m.questionId);
      if (qIdx >= 0) {
        addItem(lv, lv.quiz[qIdx], qIdx, 'Targeted Review');
      }
    });
  }

  const underThree = shuffle(
    poolLevels.filter((lv) => {
      const s = Number(modState.stars[lv.id]) || 0;
      return s >= 1 && s < 3;
    })
  );
  underThree.forEach((lv) => {
    if (picked.length >= 3 || !Array.isArray(lv.quiz)) return;
    const shuffledQ = shuffle(lv.quiz.map((q, idx) => ({ q, idx })));
    if (shuffledQ[0]) {
      addItem(lv, shuffledQ[0].q, shuffledQ[0].idx, 'Mastery Boost');
    }
  });

  const allCandidates = [];
  poolLevels.forEach((lv) => {
    if (!Array.isArray(lv.quiz)) return;
    lv.quiz.forEach((q, idx) => allCandidates.push({ lv, q, idx }));
  });

  shuffle(allCandidates).forEach(({ lv, q, idx }) => {
    if (picked.length >= 3) return;
    addItem(lv, q, idx, 'Spaced Recall');
  });

  return picked.slice(0, 3);
}

function stopTimer() {
  if (sparkTimerId !== null) {
    clearInterval(sparkTimerId);
    sparkTimerId = null;
  }
}

function updateTimerUi() {
  if (!sparkRun) return;
  const label = document.getElementById('sparkTimerLabel');
  const bar = document.getElementById('sparkTimerBar');
  if (label) {
    label.textContent = sparkRun.secondsLeft > 0 ? `${sparkRun.secondsLeft}s` : 'Untimed';
  }
  if (bar) {
    const pct = Math.max(0, Math.min(100, (sparkRun.secondsLeft / 60) * 100));
    bar.style.width = `${pct}%`;
  }
}

function startCountdown() {
  stopTimer();
  sparkTimerId = setInterval(() => {
    if (!sparkRun || sparkRun.finished) {
      stopTimer();
      return;
    }
    if (PlatformBridge.isPaused()) return;
    if (sparkRun.secondsLeft > 0) {
      sparkRun.secondsLeft -= 1;
      updateTimerUi();
      if (sparkRun.secondsLeft === 0) {
        const note = document.getElementById('sparkGentleNote');
        if (note) {
          note.classList.remove('hidden');
        }
      }
    }
  }, 1000);
}

function renderSparkView() {
  const overlay = document.getElementById('dailySparkOverlay');
  if (!overlay || !sparkRun) return;
  const mod = sparkRun.mod;

  if (sparkRun.finished) {
    stopTimer();
    const result = recordDailySparkComplete(
      sparkRun.firstTryCorrect,
      sparkRun.items.length,
      mod.id
    );
    SFX.victory();

    if (result.shieldConsumed) {
      setTimeout(() => showToast('Orbital Streak Shield protected your daily streak!', 'info'), 400);
    }

    if (Array.isArray(result.newSecrets) && result.newSecrets.length > 0) {
      setTimeout(() => {
        SFX.unlock();
        showToast(
          `Secret Unlocked: ${result.newSecrets[0].title} (+${result.newSecrets[0].reward} Stardust)`,
          'unlock'
        );
      }, result.shieldConsumed ? 2400 : 350);
    }

    overlay.innerHTML = `
      <div class="shrink-0 px-4 flex items-center justify-between border-b border-white/10 bg-night/95 safe-header">
        <div class="flex items-center gap-2 text-amber-300 font-display font-bold text-base">
          <i data-lucide="flame" class="w-4 h-4 fill-amber-400"></i>
          <span>Daily Spark Complete</span>
        </div>
        <button id="sparkTopClose" type="button" aria-label="Close Daily Spark" class="w-9 h-9 rounded-xl bg-surface border border-white/10 text-slate-300 hover:text-white flex items-center justify-center">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
      </div>

      <div class="flex-1 overflow-y-auto flex flex-col justify-between p-6 text-center safe-pad-bottom animate-slide-up">
        <div class="my-auto space-y-5">
          <div class="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-300 to-amber-500 text-amber-950 flex items-center justify-center mx-auto shadow-xl animate-spring">
            <i data-lucide="flame" class="w-10 h-10 fill-current"></i>
          </div>

          <div class="space-y-1.5">
            <h2 class="font-display text-3xl font-bold text-white">Intuition Sharpened!</h2>
            <p class="text-sm text-slate-300">
              ${escapeHtml(mod.name)} first-try accuracy: <strong class="text-white tabular-nums">${sparkRun.firstTryCorrect} / ${sparkRun.items.length}</strong>
            </p>
          </div>

          <div class="grid grid-cols-3 gap-2.5 text-left">
            <div class="p-3.5 rounded-2xl bg-surface border border-white/10">
              <p class="text-[11px] text-slate-300">XP</p>
              <p class="font-mono text-lg font-bold text-mintPop tabular-nums mt-0.5">+${result.xpEarned}</p>
            </div>
            <div class="p-3.5 rounded-2xl bg-surface border border-white/10">
              <p class="text-[11px] text-slate-300">Stardust</p>
              <p class="font-mono text-lg font-bold text-violetPop tabular-nums mt-0.5 inline-flex items-center gap-1" id="sparkDustSummary">
                <i data-lucide="gem" class="w-3.5 h-3.5"></i>
                <span>+${result.stardustGain}</span>
              </p>
            </div>
            <div class="p-3.5 rounded-2xl bg-surface border border-white/10">
              <p class="text-[11px] text-slate-300">Streak</p>
              <p class="font-mono text-lg font-bold text-amber-400 tabular-nums mt-0.5">${result.streak}d</p>
            </div>
          </div>

          ${Array.isArray(result.newSecrets) && result.newSecrets.length > 0 ? `
            <div class="p-3.5 rounded-2xl bg-violetPop/15 border border-violetPop/45 flex items-center gap-3 text-left animate-spring">
              <div class="w-9 h-9 rounded-xl bg-violetPop/25 text-violetPop flex items-center justify-center shrink-0">
                <i data-lucide="${escapeHtml(result.newSecrets[0].icon)}" class="w-4 h-4"></i>
              </div>
              <div class="min-w-0 flex-1">
                <p class="font-mono text-[10px] font-bold text-violet-200 uppercase">Hidden Secret Unlocked! (+${result.newSecrets[0].reward} ✦)</p>
                <p class="font-display font-bold text-sm text-white truncate">${escapeHtml(result.newSecrets[0].title)}</p>
              </div>
            </div>
          ` : ''}
        </div>

        <button id="sparkDoneBtn" type="button" class="btn-game btn-cyan w-full py-4 rounded-2xl font-display font-bold text-base mt-6">
          Back to Star Chart
        </button>
      </div>
    `;

    refreshIcons(overlay);
    const dustEl = overlay.querySelector('#sparkDustSummary');
    if (result.stardustGain > 0 && dustEl) {
      burstAt(dustEl, { count: 16, distance: 66, colors: ['#FDE68A', '#34D399', '#A78BFA'] });
      spawnFloatingReward(`+${result.stardustGain} ✦ SPARK`, { anchorEl: dustEl, color: '#FDE68A' });
    }
    const done = () => {
      SFX.tap();
      closeDailySpark();
    };
    const topClose = overlay.querySelector('#sparkTopClose');
    const doneBtn = overlay.querySelector('#sparkDoneBtn');
    if (topClose) topClose.addEventListener('click', done);
    if (doneBtn) doneBtn.addEventListener('click', done);
    return;
  }

  const item = sparkRun.items[sparkRun.idx];
  const q = item.question;
  sparkRun.answered = false;
  sparkRun.missedCurrent = false;

  overlay.innerHTML = `
    <div class="shrink-0 px-4 flex items-center gap-3 border-b border-white/10 bg-night/95 safe-header">
      <button id="sparkExitBtn" type="button" aria-label="Exit Daily Spark" class="w-9 h-9 rounded-xl bg-surface hover:bg-card border border-white/10 flex items-center justify-center text-slate-300 transition">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
      <div class="flex-1 flex flex-col gap-1 min-w-0">
        <div class="flex justify-between items-center text-xs">
          <span class="font-display font-bold text-amber-300 flex items-center gap-1.5">
            <i data-lucide="flame" class="w-3.5 h-3.5 fill-amber-400"></i>
            <span>Daily Spark · ${sparkRun.idx + 1} / ${sparkRun.items.length}</span>
          </span>
          <span id="sparkTimerLabel" class="font-mono font-bold text-white tabular-nums">${sparkRun.secondsLeft > 0 ? `${sparkRun.secondsLeft}s` : 'Untimed'}</span>
        </div>
        <div class="h-2 rounded-full bg-surface overflow-hidden">
          <div id="sparkTimerBar" class="h-full bg-gradient-to-r from-amber-400 to-mintPop transition-all duration-300 rounded-full" style="width:${Math.max(0, (sparkRun.secondsLeft / 60) * 100)}%;"></div>
        </div>
      </div>
    </div>

    <div class="flex-1 overflow-y-auto flex flex-col justify-between p-5 gap-4 safe-pad-bottom animate-slide-up">
      <div class="space-y-4">
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface border border-white/10 text-slate-200 font-medium truncate">
            <i data-lucide="${escapeHtml(item.level.icon)}" class="w-3.5 h-3.5 text-skyPop shrink-0"></i>
            <span class="truncate">${escapeHtml(mod.moonLabel)} ${item.level.id} · ${escapeHtml(item.level.title)}</span>
          </span>
          <span class="px-2.5 py-1 rounded-full bg-amber-400/15 text-amber-300 font-mono text-[10px] font-bold shrink-0">
            ${escapeHtml(item.reason)}
          </span>
        </div>

        <div id="sparkGentleNote" class="${sparkRun.secondsLeft === 0 ? '' : 'hidden'} px-3.5 py-2.5 rounded-2xl bg-skyPop/15 border border-skyPop/30 text-xs text-sky-100">
          Time is up — zero stress! Take your time and finish strong.
        </div>

        <div class="p-5 rounded-3xl bg-surface border border-white/10 space-y-4">
          <h3 class="font-display text-xl font-bold text-white leading-snug">${formatMathHtml(String(q.q || '').replace(/^INTUITION BOSS:\s*/i, ''))}</h3>
          <div class="space-y-2.5" id="sparkOptsList">
            ${q.opts.map((opt, idx) => `
              <button
                type="button"
                data-spark-opt="${idx}"
                class="btn-game btn-slate w-full text-left px-4 py-3.5 rounded-2xl text-sm font-medium border border-white/10"
              >
                ${formatMathHtml(opt)}
              </button>
            `).join('')}
          </div>
          <div id="sparkFeedback" class="hidden p-3.5 rounded-2xl text-xs leading-relaxed"></div>
        </div>
      </div>

      <div id="sparkNextWrap" class="hidden pt-1">
        <button id="sparkNextBtn" type="button" class="btn-game btn-mint w-full py-4 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2">
          <span>${sparkRun.idx < sparkRun.items.length - 1 ? 'Next Question' : 'Claim Daily Spark Rewards'}</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </div>
    </div>
  `;

  refreshIcons(overlay);

  const exitBtn = overlay.querySelector('#sparkExitBtn');
  if (exitBtn) {
    exitBtn.addEventListener('click', () => {
      SFX.tap();
      closeDailySpark();
    });
  }

  overlay.querySelectorAll('[data-spark-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!sparkRun || sparkRun.answered) return;
      const optIdx = Number(btn.getAttribute('data-spark-opt'));
      const fb = overlay.querySelector('#sparkFeedback');
      if (!fb) return;

      fb.classList.remove('hidden');

      if (optIdx === q.ans) {
        sparkRun.answered = true;
        if (!sparkRun.missedCurrent) {
          sparkRun.firstTryCorrect += 1;
          clearMissedQuestion(item.qId, mod.id);
        }
        SFX.correct();
        btn.className = 'btn-game btn-mint w-full text-left px-4 py-3.5 rounded-2xl text-sm font-bold';
        fb.className = 'p-3.5 rounded-2xl text-xs leading-relaxed bg-mintPop/15 border border-mintPop/40 text-emerald-100 flex items-start gap-2 animate-spring';
        fb.innerHTML = `
          <i data-lucide="check-circle-2" class="w-4 h-4 text-mintPop shrink-0 mt-0.5"></i>
          <span><strong class="text-white">Spot on!</strong> ${formatMathHtml(q.exp)}</span>
        `;
        refreshIcons(fb);

        const nextWrap = overlay.querySelector('#sparkNextWrap');
        if (nextWrap) nextWrap.classList.remove('hidden');
      } else {
        sparkRun.missedCurrent = true;
        recordQuizMistake(item.level.id, item.qId, mod.id);
        SFX.locked();
        btn.disabled = true;
        btn.classList.add('animate-shake');
        fb.className = 'p-3.5 rounded-2xl text-xs leading-relaxed bg-goldStar/15 border border-goldStar/40 text-amber-100 flex items-start gap-2';
        fb.innerHTML = `
          <i data-lucide="lightbulb" class="w-4 h-4 text-goldStar shrink-0 mt-0.5"></i>
          <span><strong class="text-white">Hint:</strong> ${formatMathHtml(q.hint)} Try another option.</span>
        `;
        refreshIcons(fb);
      }
    });
  });

  const nextBtn = overlay.querySelector('#sparkNextBtn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      SFX.tap();
      if (!sparkRun) return;
      if (sparkRun.idx < sparkRun.items.length - 1) {
        sparkRun.idx += 1;
      } else {
        sparkRun.finished = true;
      }
      renderSparkView();
    });
  }
}

export function isDailySparkActive() {
  return Boolean(sparkRun);
}

export function closeDailySpark(opts = {}) {
  stopTimer();
  sparkRun = null;
  const overlay = document.getElementById('dailySparkOverlay');
  if (overlay) {
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
    overlay.innerHTML = '';
  }
  const cb = sparkOnClose;
  sparkOnClose = null;
  if (!opts.silent && typeof cb === 'function') {
    cb();
  }
}

export function startDailySpark(onClose) {
  const mod = getActiveModule();
  if (!mod) return;
  const items = buildAdaptiveSparkQuestions(mod);
  if (!items.length) return;

  sparkOnClose = typeof onClose === 'function' ? onClose : null;
  sparkRun = {
    mod,
    items,
    idx: 0,
    secondsLeft: 60,
    firstTryCorrect: 0,
    answered: false,
    missedCurrent: false,
    finished: false
  };

  const overlay = document.getElementById('dailySparkOverlay');
  if (!overlay) return;
  overlay.classList.remove('hidden');
  overlay.classList.add('flex');

  renderSparkView();
  startCountdown();
}
