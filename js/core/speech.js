/* ==========================================================================
   Vücudumu Keşfediyorum – Web Speech API Sesli Anlatım ve Kontrol Sistemi
   - Varsayılan dil: Türkçe (tr-TR)
   - Hiçbir zaman otomatik başlamaz; tamamen öğrenci kontrolündedir.
   - Mikrofon izni istemez.
   - Desteklenmeyen cihazlarda metin gösterilmeye devam eder ve durum açıklanır.
   ========================================================================== */

window.VK = window.VK || {};

(function () {
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

  let currentText = '';
  let currentTitle = '';
  let currentTriggerEl = null;
  let status = 'idle'; // idle | playing | paused
  let availableVoices = [];

  function loadVoices() {
    if (!isSupported) return [];
    const list = window.speechSynthesis.getVoices() || [];
    // Prioritize Turkish voices, then others
    const trVoices = list.filter(function (v) { return /^tr/i.test(v.lang); });
    const otherVoices = list.filter(function (v) { return !/^tr/i.test(v.lang); });
    availableVoices = trVoices.concat(otherVoices);
    window.dispatchEvent(new CustomEvent('vk:voices-updated', { detail: availableVoices }));
    return availableVoices;
  }

  if (isSupported) {
    loadVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  function getSelectedVoice() {
    const prefs = window.VK.Storage.getPrefs();
    if (!availableVoices.length) loadVoices();
    if (prefs.speechVoiceURI) {
      const exact = availableVoices.find(function (v) { return v.voiceURI === prefs.speechVoiceURI; });
      if (exact) return exact;
    }
    const tr = availableVoices.find(function (v) { return /^tr/i.test(v.lang); });
    return tr || availableVoices[0] || null;
  }

  function updateDockUI() {
    const dock = document.getElementById('audio-dock');
    const titleEl = document.getElementById('audio-dock-title');
    const stateEl = document.getElementById('audio-dock-state');
    const dotEl = document.getElementById('audio-pulse-dot');
    const pauseBtn = document.getElementById('audio-pause-btn');
    const resumeBtn = document.getElementById('audio-resume-btn');
    const rateSelect = document.getElementById('audio-dock-rate');
    if (!dock) return;

    const prefs = window.VK.Storage.getPrefs();
    if (rateSelect) rateSelect.value = String(prefs.speechRate || 1);

    if (!isSupported) {
      dock.classList.remove('is-hidden');
      if (titleEl) titleEl.textContent = 'Sesli anlatım bu tarayıcıda desteklenmiyor';
      if (stateEl) stateEl.textContent = 'Tüm konu anlatımları ve yönergeler yazılı olarak erişilebilir durumdadır.';
      if (dotEl) dotEl.classList.remove('is-playing');
      return;
    }

    if (status === 'idle' && !currentText) {
      dock.classList.add('is-hidden');
    } else {
      dock.classList.remove('is-hidden');
    }

    if (titleEl) titleEl.textContent = currentTitle || 'Sesli Anlatım';
    if (stateEl) {
      if (!prefs.speechEnabled) stateEl.textContent = 'Sesli anlatım kapalı (açmak için Erişilebilirlik ayarını kullan)';
      else if (status === 'playing') stateEl.textContent = 'Seslendiriliyor... (' + (prefs.speechRate || 1) + 'x)';
      else if (status === 'paused') stateEl.textContent = 'Duraklatıldı';
      else stateEl.textContent = 'Tekrar dinlemeye hazır';
    }

    if (dotEl) dotEl.classList.toggle('is-playing', status === 'playing');
    if (pauseBtn) pauseBtn.hidden = status !== 'playing';
    if (resumeBtn) resumeBtn.hidden = status !== 'paused';

    document.querySelectorAll('.listen-btn.is-speaking').forEach(function (el) {
      el.classList.remove('is-speaking');
    });
    if (status === 'playing' && currentTriggerEl && document.body.contains(currentTriggerEl)) {
      currentTriggerEl.classList.add('is-speaking');
    }
  }

  function speak(text, title, triggerEl) {
    if (!text) return;
    currentText = text;
    currentTitle = title || 'Sesli Anlatım';
    currentTriggerEl = triggerEl || null;

    if (!isSupported) {
      updateDockUI();
      announceStatus('Bu cihazda konuşma sentezi desteklenmiyor. Metin ekranda gösterilmeye devam ediyor.');
      return;
    }

    const prefs = window.VK.Storage.getPrefs();
    if (!prefs.speechEnabled) {
      status = 'idle';
      updateDockUI();
      announceStatus('Sesli anlatım şu anda kapalı. Ses açma butonunu veya Erişilebilirlik panelini kullanarak açabilirsin.');
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'tr-TR';
      utterance.rate = Number(prefs.speechRate) || 1;
      utterance.pitch = 1;
      const voice = getSelectedVoice();
      if (voice) utterance.voice = voice;

      utterance.onstart = function () {
        status = 'playing';
        updateDockUI();
      };
      utterance.onpause = function () {
        status = 'paused';
        updateDockUI();
      };
      utterance.onresume = function () {
        status = 'playing';
        updateDockUI();
      };
      utterance.onend = function () {
        status = 'idle';
        updateDockUI();
      };
      utterance.onerror = function () {
        status = 'idle';
        updateDockUI();
      };

      status = 'playing';
      updateDockUI();
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      status = 'idle';
      updateDockUI();
    }
  }

  function pause() {
    if (!isSupported) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      status = 'paused';
      updateDockUI();
    }
  }

  function resume() {
    if (!isSupported) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      status = 'playing';
      updateDockUI();
    } else if (currentText && status !== 'playing') {
      speak(currentText, currentTitle, currentTriggerEl);
    }
  }

  function stop() {
    if (isSupported) {
      window.speechSynthesis.cancel();
    }
    status = 'idle';
    updateDockUI();
  }

  function restart() {
    if (currentText) {
      speak(currentText, currentTitle, currentTriggerEl);
    }
  }

  function closeDock() {
    stop();
    currentText = '';
    currentTitle = '';
    updateDockUI();
  }

  function speakFeedback(text, title) {
    const prefs = window.VK.Storage.getPrefs();
    if (!prefs.speechEnabled || !isSupported) return;
    speak(text, title || 'Sesli Geri Bildirim', null);
  }

  function announceStatus(message) {
    const live = document.getElementById('sr-live-region');
    if (live) {
      live.textContent = '';
      setTimeout(function () {
        live.textContent = message;
      }, 30);
    }
  }

  function bindDockControls() {
    const pauseBtn = document.getElementById('audio-pause-btn');
    const resumeBtn = document.getElementById('audio-resume-btn');
    const restartBtn = document.getElementById('audio-restart-btn');
    const stopBtn = document.getElementById('audio-stop-btn');
    const closeBtn = document.getElementById('audio-close-btn');
    const rateSelect = document.getElementById('audio-dock-rate');

    if (pauseBtn) pauseBtn.addEventListener('click', pause);
    if (resumeBtn) resumeBtn.addEventListener('click', resume);
    if (restartBtn) restartBtn.addEventListener('click', restart);
    if (stopBtn) stopBtn.addEventListener('click', stop);
    if (closeBtn) closeBtn.addEventListener('click', closeDock);
    if (rateSelect) {
      rateSelect.addEventListener('change', function () {
        window.VK.Storage.updatePrefs({ speechRate: parseFloat(rateSelect.value) || 1 });
        if (status === 'playing' && currentText) {
          restart();
        } else {
          updateDockUI();
        }
      });
    }
    updateDockUI();
  }

  window.VK.Speech = {
    isSupported: isSupported,
    getVoices: function () { return availableVoices.length ? availableVoices : loadVoices(); },
    getStatus: function () { return status; },
    speak: speak,
    pause: pause,
    resume: resume,
    stop: stop,
    restart: restart,
    speakFeedback: speakFeedback,
    announceStatus: announceStatus,
    bindDockControls: bindDockControls,
    updateDockUI: updateDockUI
  };
})();
