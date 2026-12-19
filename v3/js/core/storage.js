/* ==========================================================================
   Vücudumu Keşfediyorum (Sürüm 3) – 3 Durumlu İlerleme ve Tercih Yönetimi
   Durumlar:
   - 'done'        : Tamamlandı (Yeşil Kutucuk)
   - 'in_progress' : Devam Ediyor (Turuncu Kutucuk)
   - 'todo'        : Henüz Yapılmadı (Beyaz Kutucuk)
   Kişisel veri toplamaz; yalnızca cihazda yerel olarak saklanır.
   ========================================================================== */

window.VK = window.VK || {};

(function () {
  const STORAGE_KEY = 'vk_learning_state_v3';

  const DEFAULT_PREFS = {
    learningLevel: 'basic',  // basic | standard | deep (başlangıçta zorlamayan sade düzey)
    focusMode: false,        // dikkat dağıtıcıları azalt
    fontSize: 'md',          // sm | md | lg | xl
    contrast: 'normal',      // normal | high
    colorblind: false,       // boolean
    speechEnabled: true,     // boolean
    speechRate: 1,           // 0.75 | 1 | 1.25 | 1.5
    speechVoiceURI: '',      // string
    reducedMotion: false,    // boolean
    lineSpacing: 'normal',   // normal | relaxed | loose
    readableFont: false,     // boolean
    showInstructions: true,  // boolean
    audioGuideHints: false   // boolean
  };

  const DEFAULT_PROGRESS = {
    exploredOrgans: [],       // organ IDs (done)
    activeOrganId: '',        // currently viewed organ (in_progress)
    completedSystems: [],     // system IDs (done)
    startedSystems: [],       // system IDs entered at least once (in_progress)
    systemStepsRead: {},      // { systemId: [0, 1, ...] }
    completedActivities: [],  // activity IDs (done)
    startedActivities: [],    // activity IDs opened at least once (in_progress)
    quizHistory: [],          // { timestamp, score, total, percent, perSystem }
    quizStarted: false,       // true if user opened a quiz
    systemStats: {},          // { systemId: { right, wrong } }
    lastVisited: null         // { route, title, subtitle, timestamp }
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
      // Safe memory fallback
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
      // Safe fallback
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
    setLastVisited: function (route, title, subtitle) {
      if (!route || route === 'ana-sayfa' || route === 'rapor') return;
      const p = loadState().progress;
      p.lastVisited = {
        route: route,
        title: title,
        subtitle: subtitle || '',
        timestamp: Date.now()
      };
      saveState();
    },
    getSystemStatus: function (systemId) {
      const p = loadState().progress;
      if (p.completedSystems.includes(systemId)) return 'done';
      if (p.startedSystems.includes(systemId)) return 'in_progress';
      return 'todo';
    },
    markSystemStarted: function (systemId) {
      const p = loadState().progress;
      if (!p.startedSystems.includes(systemId)) {
        p.startedSystems.push(systemId);
        saveState();
      }
    },
    markSystemStepRead: function (systemId, stepIdx) {
      const p = loadState().progress;
      if (!p.startedSystems.includes(systemId)) p.startedSystems.push(systemId);
      if (!p.systemStepsRead[systemId]) p.systemStepsRead[systemId] = [];
      if (!p.systemStepsRead[systemId].includes(stepIdx)) {
        p.systemStepsRead[systemId].push(stepIdx);
        saveState();
      }
    },
    toggleSystemCompleted: function (systemId, forceTrue) {
      const p = loadState().progress;
      if (!p.startedSystems.includes(systemId)) p.startedSystems.push(systemId);
      const idx = p.completedSystems.indexOf(systemId);
      if (idx === -1) {
        p.completedSystems.push(systemId);
      } else if (!forceTrue) {
        p.completedSystems.splice(idx, 1);
      }
      saveState();
      return p.completedSystems.includes(systemId);
    },
    getActivityStatus: function (activityId) {
      const p = loadState().progress;
      if (p.completedActivities.includes(activityId)) return 'done';
      if (p.startedActivities.includes(activityId)) return 'in_progress';
      return 'todo';
    },
    markActivityStarted: function (activityId) {
      const p = loadState().progress;
      if (!p.startedActivities.includes(activityId)) {
        p.startedActivities.push(activityId);
        saveState();
      }
    },
    markActivityCompleted: function (activityId, systemId, isCorrect) {
      const p = loadState().progress;
      if (!p.startedActivities.includes(activityId)) p.startedActivities.push(activityId);
      if (!p.completedActivities.includes(activityId)) p.completedActivities.push(activityId);
      if (systemId) {
        if (!p.systemStats[systemId]) p.systemStats[systemId] = { right: 0, wrong: 0 };
        if (isCorrect) p.systemStats[systemId].right += 1;
        else p.systemStats[systemId].wrong += 1;
      }
      saveState();
    },
    getOrganStatus: function (organId, currentActiveId) {
      const p = loadState().progress;
      if (currentActiveId && organId === currentActiveId) return 'in_progress';
      if (p.exploredOrgans.includes(organId)) return 'done';
      return 'todo';
    },
    markOrganExplored: function (organId) {
      const p = loadState().progress;
      p.activeOrganId = organId;
      if (!p.exploredOrgans.includes(organId)) {
        p.exploredOrgans.push(organId);
      }
      saveState();
    },
    markQuizStarted: function () {
      const p = loadState().progress;
      if (!p.quizStarted) {
        p.quizStarted = true;
        saveState();
      }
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
      p.quizStarted = true;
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
    getJourneyStepStatuses: function () {
      const p = loadState().progress;
      const totalSystems = (window.VK.SYSTEMS || []).length || 9;
      const totalOrgans = (window.VK.ORGANS || []).length || 16;
      const totalActivities = (window.VK.ACTIVITIES || []).length || 18;

      const s1 = p.exploredOrgans.length >= 4 ? 'done' : (p.exploredOrgans.length > 0 ? 'in_progress' : 'todo');
      const s2 = p.completedSystems.length >= totalSystems ? 'done' : ((p.completedSystems.length > 0 || p.startedSystems.length > 0) ? 'in_progress' : 'todo');
      const s3 = p.completedActivities.length >= 6 ? 'done' : ((p.completedActivities.length > 0 || p.startedActivities.length > 0) ? 'in_progress' : 'todo');
      const s4 = p.quizHistory.length > 0 ? 'done' : (p.quizStarted ? 'in_progress' : 'todo');

      return [
        { key: 'kesfet', label: '1. Organları Tanı', detail: p.exploredOrgans.length + '/' + totalOrgans, status: s1 },
        { key: 'sistemler', label: '2. Sistemleri Öğren', detail: p.completedSystems.length + '/' + totalSystems, status: s2 },
        { key: 'etkinlikler', label: '3. Etkinlik Yap', detail: p.completedActivities.length + '/' + totalActivities, status: s3 },
        { key: 'test', label: '4. Bilgi Testi', detail: p.quizHistory.length > 0 ? ('%' + p.quizHistory[0].percent) : 'Hazır', status: s4 }
      ];
    },
    getNextRecommendedAction: function () {
      const p = loadState().progress;
      const systems = window.VK.SYSTEMS || [];
      // 1. Continue an in-progress system first
      const inProgSys = systems.find(function (s) {
        return p.startedSystems.includes(s.id) && !p.completedSystems.includes(s.id);
      });
      if (inProgSys) {
        return { route: 'sistem/' + inProgSys.id, label: 'Devam Et: ' + inProgSys.name, status: 'in_progress' };
      }
      // 2. Continue an in-progress activity
      const inProgAct = (window.VK.ACTIVITIES || []).find(function (a) {
        return p.startedActivities.includes(a.id) && !p.completedActivities.includes(a.id);
      });
      if (inProgAct) {
        return { route: 'etkinlikler/' + inProgAct.systemId, label: 'Devam Et: ' + inProgAct.title, status: 'in_progress' };
      }
      // 3. First unstarted system
      const nextSys = systems.find(function (s) { return !p.completedSystems.includes(s.id); });
      if (nextSys) {
        return { route: 'sistem/' + nextSys.id, label: 'Sıradaki Konu: ' + nextSys.name, status: 'todo' };
      }
      // 4. Quiz
      return { route: 'test', label: 'Bilgi Testini Çöz', status: p.quizHistory.length ? 'done' : 'todo' };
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
