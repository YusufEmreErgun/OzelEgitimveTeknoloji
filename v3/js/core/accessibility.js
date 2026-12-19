/* ==========================================================================
   Vücudumu Keşfediyorum – Erişilebilirlik Ayarları Paneli ve Yardım Yönetimi
   WCAG 2.2 AA & UDL 3.0 İlkeleri Doğrultusunda Sayfalar Arası Tutarlı Çalışır
   ========================================================================== */

window.VK = window.VK || {};

(function () {
  function applyPreferencesToDOM() {
    const prefs = window.VK.Storage.getPrefs();
    const root = document.documentElement;

    root.setAttribute('data-font-size', prefs.fontSize || 'md');
    root.setAttribute('data-contrast', prefs.contrast || 'normal');
    root.setAttribute('data-colorblind', prefs.colorblind ? 'true' : 'false');
    root.setAttribute('data-reduced-motion', prefs.reducedMotion ? 'true' : 'false');
    root.setAttribute('data-line-spacing', prefs.lineSpacing || 'normal');
    root.setAttribute('data-readable-font', prefs.readableFont ? 'true' : 'false');
    root.setAttribute('data-audio-hints', prefs.audioGuideHints ? 'true' : 'false');
    root.setAttribute('data-focus-mode', prefs.focusMode ? 'true' : 'false');

    document.querySelectorAll('.instruction-banner').forEach(function (el) {
      el.classList.toggle('is-hidden', !prefs.showInstructions);
    });

    syncDrawerInputs();
    if (window.VK.Speech) window.VK.Speech.updateDockUI();
  }

  function syncDrawerInputs() {
    const prefs = window.VK.Storage.getPrefs();

    document.querySelectorAll('[data-a11y-fontsize]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-a11y-fontsize') === prefs.fontSize));
    });

    document.querySelectorAll('[data-a11y-linespacing]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-a11y-linespacing') === prefs.lineSpacing));
    });

    document.querySelectorAll('[data-a11y-rate]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(Number(btn.getAttribute('data-a11y-rate')) === Number(prefs.speechRate)));
    });

    document.querySelectorAll('[data-a11y-level]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-a11y-level') === (prefs.learningLevel || 'basic')));
    });

    const toggleMap = {
      'a11y-high-contrast': prefs.contrast === 'high',
      'a11y-colorblind': !!prefs.colorblind,
      'a11y-speech-enabled': !!prefs.speechEnabled,
      'a11y-reduced-motion': !!prefs.reducedMotion,
      'a11y-readable-font': !!prefs.readableFont,
      'a11y-show-instructions': !!prefs.showInstructions,
      'a11y-audio-hints': !!prefs.audioGuideHints,
      'a11y-focus-mode': !!prefs.focusMode
    };

    Object.keys(toggleMap).forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.setAttribute('aria-checked', String(toggleMap[id]));
    });

    populateVoiceSelect();
  }

  function populateVoiceSelect() {
    const select = document.getElementById('a11y-voice-select');
    const notice = document.getElementById('a11y-speech-support-note');
    if (!select) return;

    if (!window.VK.Speech || !window.VK.Speech.isSupported) {
      select.innerHTML = '<option value="">Bu cihazda ses sentezi desteklenmiyor</option>';
      select.disabled = true;
      if (notice) notice.hidden = false;
      return;
    }

    if (notice) notice.hidden = true;
    const voices = window.VK.Speech.getVoices();
    const prefs = window.VK.Storage.getPrefs();
    select.disabled = false;

    if (!voices.length) {
      select.innerHTML = '<option value="">Varsayılan Türkçe Sistem Sesi</option>';
      return;
    }

    const trVoices = voices.filter(function (v) { return /^tr/i.test(v.lang); });
    const listToShow = trVoices.length ? trVoices : voices.slice(0, 8);

    select.innerHTML = '<option value="">Otomatik (En Uygun Türkçe Ses)</option>' +
      listToShow.map(function (v) {
        const selected = v.voiceURI === prefs.speechVoiceURI ? ' selected' : '';
        return '<option value="' + escapeAttr(v.voiceURI) + '"' + selected + '>' + escapeHtml(v.name + ' (' + v.lang + ')') + '</option>';
      }).join('');
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/"/g, '&quot;');
  }

  function openDrawer() {
    const drawer = document.getElementById('a11y-drawer');
    const backdrop = document.getElementById('a11y-backdrop');
    const trigger = document.getElementById('a11y-open-btn');
    if (!drawer || !backdrop) return;

    drawer.classList.remove('is-hidden');
    backdrop.classList.remove('is-hidden');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    syncDrawerInputs();

    const closeBtn = document.getElementById('a11y-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    const drawer = document.getElementById('a11y-drawer');
    const backdrop = document.getElementById('a11y-backdrop');
    const trigger = document.getElementById('a11y-open-btn');
    if (!drawer || !backdrop) return;

    drawer.classList.add('is-hidden');
    backdrop.classList.add('is-hidden');
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
      trigger.focus();
    }
  }

  function openHelpModal() {
    const modal = document.getElementById('help-modal');
    if (!modal) return;
    modal.classList.remove('is-hidden');
    const closeBtn = document.getElementById('help-modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeHelpModal() {
    const modal = document.getElementById('help-modal');
    if (!modal) return;
    modal.classList.add('is-hidden');
  }

  function init() {
    applyPreferencesToDOM();

    const openBtn = document.getElementById('a11y-open-btn');
    const closeBtn = document.getElementById('a11y-close-btn');
    const backdrop = document.getElementById('a11y-backdrop');
    const resetBtn = document.getElementById('a11y-reset-btn');
    const helpBtn = document.getElementById('a11y-help-open-btn');
    const helpCloseBtn = document.getElementById('help-modal-close');
    const helpModal = document.getElementById('help-modal');
    const helpListenBtn = document.getElementById('help-modal-listen');

    if (openBtn) {
      openBtn.addEventListener('click', function () {
        const drawer = document.getElementById('a11y-drawer');
        if (drawer && !drawer.classList.contains('is-hidden')) closeDrawer();
        else openDrawer();
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        window.VK.Storage.resetPrefs();
        applyPreferencesToDOM();
        window.VK.Speech.announceStatus('Tüm erişilebilirlik ayarları varsayılan değerlere sıfırlandı.');
      });
    }

    if (helpBtn) {
      helpBtn.addEventListener('click', function () {
        closeDrawer();
        openHelpModal();
      });
    }
    if (helpCloseBtn) helpCloseBtn.addEventListener('click', closeHelpModal);
    if (helpModal) {
      helpModal.addEventListener('click', function (e) {
        if (e.target === helpModal) closeHelpModal();
      });
    }
    if (helpListenBtn) {
      helpListenBtn.addEventListener('click', function () {
        window.VK.Speech.speak(
          'Vücudumu Keşfediyorum kullanım kılavuzu: Üst menüden Ana Sayfa, Vücudumu Keşfet, Öğrenme Etkinlikleri, Bilgi Testi ve Öğrenme Raporum bölümlerine geçebilirsin. Tab tuşu ile tüm butonlara ve organlara klavyeyle ulaşabilir, Enter veya Boşluk tuşu ile seçim yapabilirsin. Dinle butonlarıyla metinleri istediğin hızda sesli dinleyebilirsin.',
          'Yardım ve Kullanım Kılavuzu',
          helpListenBtn
        );
      });
    }

    // Learning level buttons inside drawer
    document.querySelectorAll('[data-a11y-level]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.VK.Storage.updatePrefs({ learningLevel: btn.getAttribute('data-a11y-level') });
        applyPreferencesToDOM();
        if (window.VK.Router) window.VK.Router.renderRoute();
      });
    });

    // Font size buttons
    document.querySelectorAll('[data-a11y-fontsize]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.VK.Storage.updatePrefs({ fontSize: btn.getAttribute('data-a11y-fontsize') });
        applyPreferencesToDOM();
      });
    });

    // Line spacing buttons
    document.querySelectorAll('[data-a11y-linespacing]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.VK.Storage.updatePrefs({ lineSpacing: btn.getAttribute('data-a11y-linespacing') });
        applyPreferencesToDOM();
      });
    });

    // Speech rate buttons
    document.querySelectorAll('[data-a11y-rate]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.VK.Storage.updatePrefs({ speechRate: parseFloat(btn.getAttribute('data-a11y-rate')) || 1 });
        applyPreferencesToDOM();
        if (window.VK.Speech.getStatus() === 'playing') window.VK.Speech.restart();
      });
    });

    // Voice selector
    const voiceSelect = document.getElementById('a11y-voice-select');
    if (voiceSelect) {
      voiceSelect.addEventListener('change', function () {
        window.VK.Storage.updatePrefs({ speechVoiceURI: voiceSelect.value });
        if (window.VK.Speech.getStatus() === 'playing') window.VK.Speech.restart();
      });
    }

    // Toggle switches
    function bindToggle(id, handler) {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('click', function () {
        const nextVal = el.getAttribute('aria-checked') !== 'true';
        handler(nextVal);
        applyPreferencesToDOM();
      });
    }

    bindToggle('a11y-high-contrast', function (v) { window.VK.Storage.updatePrefs({ contrast: v ? 'high' : 'normal' }); });
    bindToggle('a11y-colorblind', function (v) { window.VK.Storage.updatePrefs({ colorblind: v }); });
    bindToggle('a11y-speech-enabled', function (v) {
      window.VK.Storage.updatePrefs({ speechEnabled: v });
      if (!v && window.VK.Speech) window.VK.Speech.stop();
    });
    bindToggle('a11y-reduced-motion', function (v) { window.VK.Storage.updatePrefs({ reducedMotion: v }); });
    bindToggle('a11y-readable-font', function (v) { window.VK.Storage.updatePrefs({ readableFont: v }); });
    bindToggle('a11y-show-instructions', function (v) { window.VK.Storage.updatePrefs({ showInstructions: v }); });
    bindToggle('a11y-audio-hints', function (v) { window.VK.Storage.updatePrefs({ audioGuideHints: v }); });
    bindToggle('a11y-focus-mode', function (v) { window.VK.Storage.updatePrefs({ focusMode: v }); });

    // Escape closes drawer or modal
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        const drawer = document.getElementById('a11y-drawer');
        if (drawer && !drawer.classList.contains('is-hidden')) closeDrawer();
        const modal = document.getElementById('help-modal');
        if (modal && !modal.classList.contains('is-hidden')) closeHelpModal();
      }
    });

    window.addEventListener('vk:voices-updated', populateVoiceSelect);
  }

  window.VK.Accessibility = {
    init: init,
    applyPreferencesToDOM: applyPreferencesToDOM,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    openHelpModal: openHelpModal
  };
})();
