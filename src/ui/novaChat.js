import { getActiveModule } from '../modules/registry.js';
import { getGradeBand } from '../engine/gradeBands.js';
import { formatMathHtml } from '../engine/mathFormat.js';
import {
  state,
  saveState,
  getModuleState,
  currentPlayableLevelId
} from '../engine/state.js';
import { PlatformBridge } from '../engine/platformBridge.js';
import { SFX } from '../engine/sfx.js';
import { refreshIcons } from './icons.js';
import { showToast } from './toast.js';

let drawerOpen = false;
let drawerContext = null;
let drawerMessages = [];
let drawerBackdropWired = false;
let busyTab = false;
let busyDrawer = false;
let tabGen = 0;
let drawerGen = 0;

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function formatNovaText(text) {
  return formatMathHtml(text)
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-night font-mono text-[12px] text-skyPop">$1</code>');
}

function getLevelFromActiveModule(levelId) {
  const mod = getActiveModule();
  if (!mod || !Array.isArray(mod.levels)) return null;
  return mod.levels.find((x) => x.id === Number(levelId)) || null;
}

function buildSystemInstruction(context = {}) {
  const mod = getActiveModule();
  const grade = getGradeBand(state.gradeLevel);
  const lv = context.levelId ? getLevelFromActiveModule(context.levelId) : null;

  const parts = [
    (mod && mod.novaSystemPrompt) ||
      'You are Coach Nova, a warm, upbeat learning mentor inside Nova Quest. Teach intuition first in 2 short paragraphs max.',
    `Student Grade Level Band: ${grade.label} (${grade.grades}). Coaching style: ${grade.novaStyle}`
  ];

  if (lv) {
    parts.push(
      `Active lesson: ${mod ? mod.moonLabel : 'Moon'} ${lv.id} — ${lv.title} (${lv.worldName}). Key takeaway: ${lv.formula ? lv.formula.eq : ''}.`
    );
  }
  if (context.stage === 2) {
    parts.push('The student is currently exploring the interactive 3D simulation.');
  } else if (context.stage === 3) {
    parts.push('The student is answering a Check-In question. Give a clear intuition nudge WITHOUT bluntly revealing the option letter.');
  }
  if (context.labState) {
    parts.push(`Live 3D Scene telemetry: ${context.labState}.`);
  }
  if (context.quizQuestion) {
    parts.push(`Active question: "${context.quizQuestion}".`);
  }
  return parts.join(' ');
}

async function fetchGeminiModel(model, apiKey, prompt, sysInstruction) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), 12000) : null;

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller ? controller.signal : undefined,
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        systemInstruction: { parts: [{ text: sysInstruction }] }
      })
    });
    if (timer) clearTimeout(timer);
    if (!res.ok) {
      return { ok: false, status: res.status };
    }
    const data = await res.json();
    const text =
      data &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      data.candidates[0].content.parts &&
      data.candidates[0].content.parts[0] &&
      data.candidates[0].content.parts[0].text;
    if (typeof text === 'string' && text.trim()) {
      return { ok: true, text: text.trim() };
    }
    return { ok: false, status: 500 };
  } catch (_) {
    if (timer) clearTimeout(timer);
    return { ok: false, status: 0 };
  }
}

export async function askNovaApi(prompt, context = {}) {
  const mod = getActiveModule();
  const modId = (context && context.moduleId) || (mod && mod.id) || state.activeModuleId;
  const modState = getModuleState(modId);

  const fullContext = {
    moduleId: modId,
    levelId: context.levelId || currentPlayableLevelId(modId),
    stage: context.stage,
    labState: context.labState,
    quizQuestion: context.quizQuestion,
    gradeLevel: state.gradeLevel,
    goal: state.goal,
    stars: modState.stars
  };

  const apiKey = PlatformBridge.getApiKey();
  if (apiKey) {
    const sys = buildSystemInstruction(fullContext);
    let result = await fetchGeminiModel('gemini-2.5-flash', apiKey, prompt, sys);
    if (!result.ok && (result.status === 404 || result.status === 400)) {
      result = await fetchGeminiModel('gemini-2.0-flash', apiKey, prompt, sys);
    }
    if (result.ok && result.text) {
      return { text: result.text, mode: 'live' };
    }
  }

  const offlineReply =
    mod && typeof mod.getOfflineNovaReply === 'function'
      ? mod.getOfflineNovaReply(prompt, fullContext)
      : '';
  return {
    text:
      offlineReply ||
      'Great curiosity! Try picturing what caused the shift or testing one extreme — breaking big ideas into cause-and-effect unlocks true intuition.',
    mode: 'offline'
  };
}

function renderStatusBadgeHtml() {
  const hasKey = Boolean(PlatformBridge.getApiKey());
  if (hasKey) {
    return `
      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-mintPop/15 border border-mintPop/35 text-mintPop text-[11px] font-mono font-bold shrink-0">
        <span class="w-1.5 h-1.5 rounded-full bg-mintPop"></span>
        <span>Live AI</span>
      </span>
    `;
  }
  return `
    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-skyPop/15 border border-skyPop/30 text-skyPop text-[11px] font-mono font-bold shrink-0">
      <i data-lucide="cpu" class="w-3 h-3"></i>
      <span>Offline Tutor</span>
    </span>
  `;
}

function getTabStarterChips(mod) {
  const chips = [];
  const lv = getLevelFromActiveModule(currentPlayableLevelId(mod.id));
  if (lv) {
    chips.push(`Give me a clear analogy for ${lv.title}`);
  }
  if (Array.isArray(mod.novaStarterChips)) {
    mod.novaStarterChips.forEach((c) => chips.push(c));
  }
  return chips.slice(0, 4);
}

function getDrawerStarterChips(context, mod) {
  if (context && context.stage === 3 && context.quizQuestion) {
    return [
      'Give me a gentle intuition hint for this question',
      'What common trap should I watch out for here?',
      'Explain this with an everyday analogy'
    ];
  }
  const lv = context && context.levelId ? getLevelFromActiveModule(context.levelId) : null;
  return [
    lv ? `How do I finish the ${lv.title} 3D mission?` : 'Give me a hint for this 3D scene',
    'What is happening in the 3D scene right now?',
    `Explain ${mod ? mod.decoderLabel.toLowerCase() : 'this idea'} simply`
  ];
}

function renderMessagesInto(feedEl, messages) {
  if (!feedEl) return;
  feedEl.innerHTML = messages
    .map((m) => {
      if (m.role === 'user') {
        return `
          <div class="flex justify-end">
            <div class="bg-skyPop text-night font-semibold rounded-2xl rounded-tr-sm px-3.5 py-2.5 max-w-[85%] leading-relaxed">
              ${escapeHtml(m.text)}
            </div>
          </div>
        `;
      }
      return `
        <div class="flex gap-2.5 items-start">
          <div class="w-7 h-7 rounded-xl bg-violetPop/20 text-violetPop flex items-center justify-center shrink-0 mt-0.5">
            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
          </div>
          <div class="bg-surface border border-white/10 rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-slate-200 max-w-[86%] leading-relaxed whitespace-pre-wrap">
            ${m.pending ? '<span class="text-slate-300 italic">Thinking of a clear explanation...</span>' : formatNovaText(m.text)}
          </div>
        </div>
      `;
    })
    .join('');

  refreshIcons(feedEl);
  feedEl.scrollTop = feedEl.scrollHeight;
}

function stripPendingMessages(modState) {
  if (!modState || !Array.isArray(modState.chatHistory)) return;
  const cleaned = modState.chatHistory.filter((m) => m && !m.pending);
  if (cleaned.length !== modState.chatHistory.length) {
    modState.chatHistory = cleaned;
  }
}

export function cancelPendingNova() {
  tabGen += 1;
  drawerGen += 1;
  busyTab = false;
  busyDrawer = false;
  stripPendingMessages(getModuleState());
  if (state.modules && typeof state.modules === 'object') {
    Object.values(state.modules).forEach((ms) => stripPendingMessages(ms));
  }
}

export function renderNovaTab(container) {
  if (!container) return;
  const mod = getActiveModule();
  if (!mod) return;

  tabGen += 1;
  busyTab = false;

  const modState = getModuleState(mod.id);
  stripPendingMessages(modState);
  const grade = getGradeBand(state.gradeLevel);
  if (!Array.isArray(modState.chatHistory) || modState.chatHistory.length === 0) {
    modState.chatHistory = [{ role: 'model', text: mod.novaWelcome || "Hey! I'm Coach Nova." }];
  }

  const chips = getTabStarterChips(mod);
  container.innerHTML = `
    <div class="h-full flex flex-col">
      <div class="px-4 py-3 bg-surface/85 border-b border-white/10 flex items-center justify-between gap-2.5">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-9 h-9 rounded-2xl bg-gradient-to-br from-skyPop to-violetPop flex items-center justify-center text-white shrink-0">
            <i data-lucide="sparkles" class="w-4 h-4"></i>
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-1.5">
              <h2 class="font-display font-bold text-sm text-white truncate">Coach Nova</h2>
              <span class="px-1.5 py-0.5 rounded font-mono text-[10px] font-bold" style="background:${grade.accent}22; color:${grade.accent};">${escapeHtml(grade.label)}</span>
            </div>
            <p class="text-xs text-slate-300 truncate">${escapeHtml(mod.novaSubtitle || mod.name)}</p>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <div id="novaStatusPill">${renderStatusBadgeHtml()}</div>
          <button id="novaClearBtn" type="button" aria-label="Clear chat history" title="Clear Chat" class="w-8 h-8 rounded-xl bg-night border border-white/10 text-slate-300 hover:text-white flex items-center justify-center transition">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>

      <div id="novaFeed" class="flex-1 overflow-y-auto p-4 space-y-3 text-sm select-text"></div>

      <div class="px-4 py-2.5 flex gap-2 overflow-x-auto border-t border-white/5" id="novaChipsRow">
        ${chips.map((chip, idx) => `
          <button type="button" data-chip-idx="${idx}" class="shrink-0 px-3 py-1.5 rounded-full bg-surface hover:bg-card border border-white/10 text-xs text-skyPop font-medium transition">
            ${escapeHtml(chip)}
          </button>
        `).join('')}
      </div>

      <form id="novaForm" class="p-3 bg-surface border-t border-white/10 flex gap-2">
        <input
          id="novaInput"
          type="text"
          placeholder="Ask Coach Nova about ${escapeHtml(mod.name)}..."
          autocomplete="off"
          class="flex-1 bg-night border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-skyPop"
        />
        <button id="novaSendBtn" type="submit" aria-label="Send message" class="btn-game btn-cyan px-4 rounded-xl flex items-center justify-center">
          <i data-lucide="send" class="w-4 h-4"></i>
        </button>
      </form>
    </div>
  `;

  refreshIcons(container);
  renderMessagesInto(container.querySelector('#novaFeed'), modState.chatHistory);

  async function submitPrompt(prompt) {
    const clean = String(prompt || '').trim();
    if (!clean || busyTab) return;
    const reqGen = tabGen;
    busyTab = true;
    SFX.tap();

    modState.chatHistory.push({ role: 'user', text: clean });
    modState.chatHistory.push({ role: 'model', text: '', pending: true });
    renderMessagesInto(container.querySelector('#novaFeed'), modState.chatHistory);

    try {
      const { text } = await askNovaApi(clean, {
        moduleId: mod.id,
        levelId: currentPlayableLevelId(mod.id)
      });
      if (reqGen !== tabGen) {
        stripPendingMessages(modState);
        return;
      }
      const pendingIdx = modState.chatHistory.findIndex((m) => m && m.pending);
      if (pendingIdx >= 0) {
        modState.chatHistory[pendingIdx] = { role: 'model', text };
      } else {
        modState.chatHistory.push({ role: 'model', text });
      }
      modState.chatHistory = modState.chatHistory.slice(-40);
      saveState();
      renderMessagesInto(container.querySelector('#novaFeed'), modState.chatHistory);
    } catch (_) {
      if (reqGen !== tabGen) {
        stripPendingMessages(modState);
        return;
      }
      const pendingIdx = modState.chatHistory.findIndex((m) => m && m.pending);
      const errMsg = {
        role: 'model',
        text: 'I hit a quick snag replying. Try asking again — I work offline too!'
      };
      if (pendingIdx >= 0) {
        modState.chatHistory[pendingIdx] = errMsg;
      } else {
        modState.chatHistory.push(errMsg);
      }
      renderMessagesInto(container.querySelector('#novaFeed'), modState.chatHistory);
    } finally {
      if (reqGen === tabGen) {
        busyTab = false;
      }
    }
  }

  const form = container.querySelector('#novaForm');
  const input = container.querySelector('#novaInput');
  if (form && input) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      submitPrompt(val);
    });
  }

  container.querySelectorAll('[data-chip-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-chip-idx'));
      if (chips[idx]) submitPrompt(chips[idx]);
    });
  });

  const clearBtn = container.querySelector('#novaClearBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      SFX.tap();
      tabGen += 1;
      busyTab = false;
      modState.chatHistory = [
        {
          role: 'model',
          text: mod.novaWelcome || 'Fresh slate! Ask me for a clear analogy or hint anytime.'
        }
      ];
      saveState();
      renderMessagesInto(container.querySelector('#novaFeed'), modState.chatHistory);
      showToast('Chat cleared', 'info');
    });
  }
}

function wireDrawerBackdrop() {
  if (drawerBackdropWired) return;
  const ov = document.getElementById('novaHintOverlay');
  if (!ov) return;
  drawerBackdropWired = true;
  ov.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'novaHintOverlay') {
      closeNovaHintDrawer();
    }
  });
}

export function isNovaHintOpen() {
  return drawerOpen;
}

export function closeNovaHintDrawer() {
  drawerOpen = false;
  drawerGen += 1;
  busyDrawer = false;
  const ov = document.getElementById('novaHintOverlay');
  if (!ov) return;
  ov.classList.add('hidden');
  ov.classList.remove('flex');
}

export function openNovaHintDrawer(context = {}) {
  wireDrawerBackdrop();
  const mod = getActiveModule();
  drawerGen += 1;
  busyDrawer = false;
  drawerContext = { ...context, moduleId: (context && context.moduleId) || (mod && mod.id) };
  drawerOpen = true;

  const lv = context.levelId ? getLevelFromActiveModule(context.levelId) : null;
  const contextLabel = lv
    ? `${mod ? mod.moonLabel : 'Moon'} ${lv.id} · ${lv.title}${context.stage === 2 ? ' (3D)' : context.stage === 3 ? ' (Check-In)' : ''}`
    : 'Context-Aware Hint';

  let greeting = `I'm watching **${lv ? lv.title : 'this mission'}** right alongside you!`;
  if (context.stage === 2 && context.labState) {
    greeting += ` Live readout: \`${context.labState}\`. Tap a quick prompt below or ask what's puzzling you.`;
  } else if (context.stage === 3 && context.quizQuestion) {
    greeting += ' Want a gentle intuition nudge on this question without spoiling the answer?';
  } else {
    greeting += ' Tap a quick prompt below or ask anything!';
  }

  drawerMessages = [{ role: 'model', text: greeting }];

  const ov = document.getElementById('novaHintOverlay');
  const card = document.getElementById('novaHintCard');
  if (!ov || !card) return;

  ov.classList.remove('hidden');
  ov.classList.add('flex');

  const chips = getDrawerStarterChips(drawerContext, mod);

  card.innerHTML = `
    <div class="w-10 h-1 rounded-full bg-white/20 mx-auto -mt-1"></div>
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="w-8 h-8 rounded-xl bg-gradient-to-br from-skyPop to-violetPop flex items-center justify-center text-white shrink-0">
          <i data-lucide="sparkles" class="w-4 h-4"></i>
        </div>
        <div class="min-w-0">
          <h3 class="font-display font-bold text-sm text-white truncate">Coach Nova Hint</h3>
          <p class="text-[11px] text-slate-300 truncate">${escapeHtml(contextLabel)}</p>
        </div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        ${renderStatusBadgeHtml()}
        <button id="novaDrawerCloseBtn" type="button" aria-label="Close Coach Nova Drawer" class="w-8 h-8 rounded-xl bg-night border border-white/10 text-slate-300 hover:text-white flex items-center justify-center">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
      </div>
    </div>

    <div id="novaDrawerFeed" class="flex-1 min-h-[140px] max-h-[260px] overflow-y-auto space-y-2.5 text-sm pr-1 select-text"></div>

    <div class="flex gap-1.5 overflow-x-auto pb-0.5">
      ${chips.map((c, i) => `
        <button type="button" data-drawer-chip="${i}" class="shrink-0 px-3 py-1.5 rounded-full bg-night border border-violetPop/35 text-xs text-violet-200 hover:border-violetPop transition">
          ${escapeHtml(c)}
        </button>
      `).join('')}
    </div>

    <form id="novaDrawerForm" class="flex gap-2">
      <input
        id="novaDrawerInput"
        type="text"
        placeholder="Ask about this step..."
        autocomplete="off"
        class="flex-1 bg-night border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-violetPop"
      />
      <button type="submit" aria-label="Send hint question" class="btn-game btn-violet px-4 rounded-xl flex items-center justify-center">
        <i data-lucide="send" class="w-4 h-4"></i>
      </button>
    </form>
  `;

  refreshIcons(card);
  renderMessagesInto(card.querySelector('#novaDrawerFeed'), drawerMessages);

  async function sendDrawerPrompt(prompt) {
    const clean = String(prompt || '').trim();
    if (!clean || busyDrawer) return;
    const reqGen = drawerGen;
    busyDrawer = true;
    SFX.tap();

    drawerMessages.push({ role: 'user', text: clean });
    drawerMessages.push({ role: 'model', text: '', pending: true });
    renderMessagesInto(card.querySelector('#novaDrawerFeed'), drawerMessages);

    try {
      const { text } = await askNovaApi(clean, drawerContext);
      if (reqGen !== drawerGen) return;
      drawerMessages[drawerMessages.length - 1] = { role: 'model', text };
      renderMessagesInto(card.querySelector('#novaDrawerFeed'), drawerMessages);
    } catch (_) {
      if (reqGen !== drawerGen) return;
      drawerMessages[drawerMessages.length - 1] = {
        role: 'model',
        text: 'Quick hiccup — tap again for an intuition hint!'
      };
      renderMessagesInto(card.querySelector('#novaDrawerFeed'), drawerMessages);
    } finally {
      if (reqGen === drawerGen) {
        busyDrawer = false;
      }
    }
  }

  const closeBtn = card.querySelector('#novaDrawerCloseBtn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      SFX.tap();
      closeNovaHintDrawer();
    });
  }

  const form = card.querySelector('#novaDrawerForm');
  const inp = card.querySelector('#novaDrawerInput');
  if (form && inp) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = inp.value.trim();
      if (!v) return;
      inp.value = '';
      sendDrawerPrompt(v);
    });
  }

  card.querySelectorAll('[data-drawer-chip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-drawer-chip'));
      if (chips[idx]) sendDrawerPrompt(chips[idx]);
    });
  });
}
