const SAVE_KEY = 'kinetic_quest_v2';
const API_KEY_STORAGE = 'kinetic_gemini_key';

function detectPlatform() {
  if (typeof window === 'undefined') return 'web';
  if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.kineticSave) {
    return 'macos';
  }
  if (window.KineticAndroidBridge) {
    return 'android';
  }
  return 'web';
}

let _paused = false;
let _ecoMode = typeof window !== 'undefined' && Boolean(window.__KINETIC_ECO_MODE__);
let _forceSafe3D = typeof window !== 'undefined' && Boolean(window.__KINETIC_FORCE_SAFE_3D__);
let _backHandler = null;

const _pauseListeners = new Set();
const _renderListeners = new Set();

function notifyPause() {
  _pauseListeners.forEach((cb) => {
    try {
      cb(_paused);
    } catch (_) {}
  });
}

function notifyRenderSettings() {
  const snapshot = { ecoMode: _ecoMode, forceSafe3D: _forceSafe3D };
  _renderListeners.forEach((cb) => {
    try {
      cb(snapshot);
    } catch (_) {}
  });
}

function syncNativeRenderSettings() {
  if (
    typeof window !== 'undefined' &&
    window.webkit &&
    window.webkit.messageHandlers &&
    window.webkit.messageHandlers.kineticSyncSettings &&
    typeof window.webkit.messageHandlers.kineticSyncSettings.postMessage === 'function'
  ) {
    try {
      window.webkit.messageHandlers.kineticSyncSettings.postMessage({
        ecoMode: _ecoMode,
        forceSafe3D: _forceSafe3D
      });
    } catch (_) {}
  }
}

const HAPTIC_PATTERNS = {
  tap: 10,
  tick: 6,
  error: [24, 38, 24],
  success: [14, 26, 22],
  star: [14, 22, 16, 22, 30],
  unlock: [18, 30, 18, 30, 42]
};

export const PlatformBridge = {
  get platform() {
    return detectPlatform();
  },

  loadSavedJson() {
    // 1. Check macOS Swift pre-injected state
    if (typeof window !== 'undefined' && window.__KINETIC_INITIAL_STATE__) {
      const injected = window.__KINETIC_INITIAL_STATE__;
      if (typeof injected === 'string' && injected.trim().length > 2) {
        try {
          localStorage.setItem(SAVE_KEY, injected);
        } catch (_) {}
        return injected;
      }
      if (typeof injected === 'object') {
        try {
          const str = JSON.stringify(injected);
          localStorage.setItem(SAVE_KEY, str);
          return str;
        } catch (_) {}
      }
    }

    // 2. Check Android Java bridge persistent store
    if (
      typeof window !== 'undefined' &&
      window.KineticAndroidBridge &&
      typeof window.KineticAndroidBridge.loadProgress === 'function'
    ) {
      try {
        const androidRaw = window.KineticAndroidBridge.loadProgress();
        if (typeof androidRaw === 'string' && androidRaw.trim().length > 2) {
          try {
            localStorage.setItem(SAVE_KEY, androidRaw);
          } catch (_) {}
          return androidRaw;
        }
      } catch (_) {}
    }

    // 3. Fallback to standard localStorage
    try {
      return localStorage.getItem(SAVE_KEY);
    } catch (_) {
      return null;
    }
  },

  saveJson(jsonStr) {
    if (typeof jsonStr !== 'string') return;
    try {
      localStorage.setItem(SAVE_KEY, jsonStr);
    } catch (_) {}

    if (typeof window === 'undefined') return;

    // Forward to macOS WKWebView Swift bridge
    if (
      window.webkit &&
      window.webkit.messageHandlers &&
      window.webkit.messageHandlers.kineticSave &&
      typeof window.webkit.messageHandlers.kineticSave.postMessage === 'function'
    ) {
      try {
        window.webkit.messageHandlers.kineticSave.postMessage(jsonStr);
      } catch (_) {}
    }

    // Forward to Android WebView Java bridge
    if (
      window.KineticAndroidBridge &&
      typeof window.KineticAndroidBridge.saveProgress === 'function'
    ) {
      try {
        window.KineticAndroidBridge.saveProgress(jsonStr);
      } catch (_) {}
    }
  },

  getApiKey() {
    if (typeof window !== 'undefined') {
      if (typeof window.__KINETIC_API_KEY__ === 'string' && window.__KINETIC_API_KEY__.trim()) {
        return window.__KINETIC_API_KEY__.trim();
      }
      if (
        window.KineticAndroidBridge &&
        typeof window.KineticAndroidBridge.loadApiKey === 'function'
      ) {
        try {
          const nativeKey = window.KineticAndroidBridge.loadApiKey();
          if (typeof nativeKey === 'string' && nativeKey.trim()) {
            return nativeKey.trim();
          }
        } catch (_) {}
      }
    }
    try {
      return (localStorage.getItem(API_KEY_STORAGE) || '').trim();
    } catch (_) {
      return '';
    }
  },

  setApiKey(key) {
    const clean = typeof key === 'string' ? key.trim() : '';
    if (typeof window !== 'undefined') {
      window.__KINETIC_API_KEY__ = clean;
    }
    try {
      if (clean) {
        localStorage.setItem(API_KEY_STORAGE, clean);
      } else {
        localStorage.removeItem(API_KEY_STORAGE);
      }
    } catch (_) {}

    if (typeof window === 'undefined') return;

    if (
      window.KineticAndroidBridge &&
      typeof window.KineticAndroidBridge.saveApiKey === 'function'
    ) {
      try {
        window.KineticAndroidBridge.saveApiKey(clean);
      } catch (_) {}
    }

    if (
      window.webkit &&
      window.webkit.messageHandlers &&
      window.webkit.messageHandlers.kineticSaveApiKey &&
      typeof window.webkit.messageHandlers.kineticSaveApiKey.postMessage === 'function'
    ) {
      try {
        window.webkit.messageHandlers.kineticSaveApiKey.postMessage(clean);
      } catch (_) {}
    }
  },

  haptic(type = 'tap') {
    if (typeof window === 'undefined') return;
    if (
      window.KineticAndroidBridge &&
      typeof window.KineticAndroidBridge.haptic === 'function'
    ) {
      try {
        window.KineticAndroidBridge.haptic(type);
        return;
      } catch (_) {}
    }
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(HAPTIC_PATTERNS[type] || 10);
      } catch (_) {}
    }
  },

  isPaused() {
    return _paused;
  },

  setPaused(val) {
    const next = Boolean(val);
    if (_paused === next) return;
    _paused = next;
    notifyPause();
  },

  onPauseChange(cb) {
    if (typeof cb !== 'function') return () => {};
    _pauseListeners.add(cb);
    return () => _pauseListeners.delete(cb);
  },

  registerBackHandler(cb) {
    _backHandler = typeof cb === 'function' ? cb : null;
  },

  isSafe3DForced() {
    return _forceSafe3D;
  },

  setSafe3DForced(val) {
    const next = Boolean(val);
    if (typeof window !== 'undefined') {
      window.__KINETIC_FORCE_SAFE_3D__ = next;
    }
    if (_forceSafe3D === next) return;
    _forceSafe3D = next;
    syncNativeRenderSettings();
    notifyRenderSettings();
  },

  isEcoMode() {
    return _ecoMode;
  },

  setEcoMode(val) {
    const next = Boolean(val);
    if (typeof window !== 'undefined') {
      window.__KINETIC_ECO_MODE__ = next;
    }
    if (_ecoMode === next) return;
    _ecoMode = next;
    syncNativeRenderSettings();
    notifyRenderSettings();
  },

  onRenderSettingsChange(cb) {
    if (typeof cb !== 'function') return () => {};
    _renderListeners.add(cb);
    return () => _renderListeners.delete(cb);
  },

  initGlobalHooks(handlers = {}) {
    if (typeof window === 'undefined') return;

    window.switchNav = (id) => {
      if (typeof handlers.switchNav === 'function') handlers.switchNav(id);
    };

    window.switchModule = (moduleId) => {
      if (typeof handlers.switchModule === 'function') handlers.switchModule(moduleId);
    };

    window.startLevel = (id) => {
      if (typeof handlers.startLevel === 'function') handlers.startLevel(Number(id));
    };

    window.toggleSound = () => {
      if (typeof handlers.toggleSound === 'function') handlers.toggleSound();
    };

    window.openSettings = () => {
      if (typeof handlers.openSettings === 'function') handlers.openSettings();
    };

    window.setEcoMode = (val) => {
      this.setEcoMode(Boolean(val));
      if (typeof handlers.setEcoMode === 'function') handlers.setEcoMode(Boolean(val));
    };

    window.setForceSafe3D = (val) => {
      this.setSafe3DForced(Boolean(val));
      if (typeof handlers.setForceSafe3D === 'function') handlers.setForceSafe3D(Boolean(val));
    };

    window.__kineticSetPaused = (val) => {
      this.setPaused(Boolean(val));
    };

    window.__kineticSetEcoMode = (val) => {
      this.setEcoMode(Boolean(val));
      if (typeof handlers.setEcoMode === 'function') handlers.setEcoMode(Boolean(val));
    };

    window.__kineticSetForceSafe3D = (val) => {
      this.setSafe3DForced(Boolean(val));
      if (typeof handlers.setForceSafe3D === 'function') handlers.setForceSafe3D(Boolean(val));
    };

    window.__kineticOnAndroidBack = () => {
      if (typeof _backHandler !== 'function') return 'exit';
      try {
        return _backHandler() ? 'handled' : 'exit';
      } catch (_) {
        return 'exit';
      }
    };

    window.__kineticApplyApiKey = (key) => {
      this.setApiKey(key);
      if (typeof handlers.onApiKeyChange === 'function') handlers.onApiKeyChange(key);
    };

    window.__kineticSetSafeInsets = (topPx, bottomPx) => {
      if (typeof document === 'undefined' || !document.documentElement) return;
      const top = Math.max(0, Number(topPx) || 0);
      const bottom = Math.max(0, Number(bottomPx) || 0);
      document.documentElement.style.setProperty('--safe-top', `${top}px`);
      document.documentElement.style.setProperty('--safe-bottom', `${bottom}px`);
    };

    // Pause cleanly on browser tab visibility changes as well
    if (typeof document !== 'undefined' && !window.__kineticVisWired) {
      window.__kineticVisWired = true;
      document.addEventListener('visibilitychange', () => {
        this.setPaused(document.hidden);
      });
    }
  }
};
