/* ==========================================================================
   Vücudumu Keşfediyorum – Yerel İlerleme ve Tercih Yönetimi
   Kişisel veri toplamaz; yalnızca cihazda öğrenme ilerlemesi ve erişilebilirlik
   tercihlerini güvenli biçimde saklar.
   ========================================================================== */

window.VK = window.VK || {};

(function () {
  const STORAGE_KEY = 'vk_learning_state_v2';

  const DEFAULT_PREFS = {
    fontSize: 'md',          // sm | md | lg | xl
    contrast: 'normal',      // normal | high
    colorblind: false,       // boolean
    speechEnabled: true,     // boolean (never auto-plays; enables Listen buttons & spoken feedback)
    speechRate: 1,           // 0.75 | 1 | 1.25 | 1.5
    speechVoiceURI: '',      // string
    reducedMotion: false,    // boolean
    lineSpacing: 'normal',   // normal | relaxed | loose
    readableFont: false,     // boolean
    showInstructions: true,  // boolean
    audioGuideHints: false   // boolean
  };

  const DEFAULT_PROGRESS = {
    exploredOrgans: [],      // organ IDs
    completedSystems: [],    // system IDs
    completedActivities: [], // activity IDs
    quizHistory: [],         // { date, score, total, perSystem: { id: { right, wrong } } }
    systemStats: {}          // { systemId: { right: number, wrong: number } }
  };

  let memoryState = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    if (memoryState) return memoryState;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        memoryState = {
          prefs: Object.assign(clone(DEFAULT_PREFS), parsed.prefs || {}),
          progress: Object.assign(clone(DEFAULT_PROGRESS), parsed.progress || {})
        };
        return memoryState;
      }
    } catch (e) {
      // Fallback to in-memory session state if storage is restricted
    }
    memoryState = {
      prefs: clone(DEFAULT_PREFS),
      progress: clone(DEFAULT_PROGRESS)
    };
    return memoryState;
  }

  function saveState() {
    if (!memoryState) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState));
    } catch (e) {
      // Safe silent fallback
    }
    window.dispatchEvent(new CustomEvent('vk:state-changed', { detail: memoryState }));
  }

  window.VK.Storage = {
    getPrefs: function () {
      return loadState().prefs;
    },
    updatePrefs: function (partial) {
      const state = loadState();
      state.prefs = Object.assign({}, state.prefs, partial);
      saveState();
      return state.prefs;
    },
    resetPrefs: function () {
      const state = loadState();
      state.prefs = clone(DEFAULT_PREFS);
      saveState();
      return state.prefs;
    },
    getProgress: function () {
      return loadState().progress;
    },
    markOrganExplored: function (organId) {
      const p = loadState().progress;
      if (!p.exploredOrgans.includes(organId)) {
        p.exploredOrgans.push(organId);
        saveState();
      }
    },
    toggleSystemCompleted: function (systemId, forceTrue) {
      const p = loadState().progress;
      const idx = p.completedSystems.indexOf(systemId);
      if (idx === -1) {
        p.completedSystems.push(systemId);
      } else if (!forceTrue) {
        p.completedSystems.splice(idx, 1);
      }
      saveState();
      return p.completedSystems.includes(systemId);
    },
    markActivityCompleted: function (activityId, systemId, isCorrect) {
      const p = loadState().progress;
      if (!p.completedActivities.includes(activityId)) {
        p.completedActivities.push(activityId);
      }
      if (systemId) {
        if (!p.systemStats[systemId]) p.systemStats[systemId] = { right: 0, wrong: 0 };
        if (isCorrect) p.systemStats[systemId].right += 1;
        else p.systemStats[systemId].wrong += 1;
      }
      saveState();
    },
    recordSystemAnswer: function (systemId, isCorrect) {
      const p = loadState().progress;
      if (!p.systemStats[systemId]) p.systemStats[systemId] = { right: 0, wrong: 0 };
      if (isCorrect) p.systemStats[systemId].right += 1;
      else p.systemStats[systemId].wrong += 1;
      saveState();
    },
    recordQuizAttempt: function (score, total, perSystem) {
      const p = loadState().progress;
      p.quizHistory.unshift({
        timestamp: Date.now(),
        score: score,
        total: total,
        percent: total > 0 ? Math.round((score / total) * 100) : 0,
        perSystem: perSystem
      });
      if (p.quizHistory.length > 10) p.quizHistory = p.quizHistory.slice(0, 10);
      Object.keys(perSystem).forEach(function (sysId) {
        if (!p.systemStats[sysId]) p.systemStats[sysId] = { right: 0, wrong: 0 };
        p.systemStats[sysId].right += perSystem[sysId].right;
        p.systemStats[sysId].wrong += perSystem[sysId].wrong;
      });
      saveState();
    },
    resetProgress: function () {
      const state = loadState();
      state.progress = clone(DEFAULT_PROGRESS);
      saveState();
    },
    getOverallCompletionPercent: function () {
      const p = loadState().progress;
      const totalSystems = (window.VK.SYSTEMS || []).length || 9;
      const totalActivities = (window.VK.ACTIVITIES || []).length || 18;
      const sysScore = Math.min(1, p.completedSystems.length / totalSystems) * 50;
      const actScore = Math.min(1, p.completedActivities.length / totalActivities) * 35;
      const orgScore = Math.min(1, p.exploredOrgans.length / 8) * 15;
      return Math.round(sysScore + actScore + orgScore);
    }
  };
})();
