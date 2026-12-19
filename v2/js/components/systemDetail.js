/* ==========================================================================
   Vücudumu Keşfediyorum – Organ Sistemi Ayrıntılı İçerik Ekranı
   9 Sistemin Her Biri İçin Çoklu Temsil (Metin + Görsel + Ses + Adım Adım)
   ========================================================================== */

window.VK = window.VK || {};

(function () {
  let stepInterval = null;

  function clearStepAutoplay() {
    if (stepInterval) {
      clearInterval(stepInterval);
      stepInterval = null;
    }
  }

  function renderSystemDetail(container, systemId) {
    clearStepAutoplay();
    const systems = window.VK.SYSTEMS;
    const sysIndex = systems.findIndex(function (s) { return s.id === systemId; });
    const sys = systems[sysIndex >= 0 ? sysIndex : 0];
    let activeStep = 0;
    let isAutoStepping = false;

    function getFullSpokenText() {
      const organSentences = sys.organs.map(function (o) { return o.name + ': ' + o.role; }).join(' ');
      return sys.name + '. ' + sys.overview + ' Temel organlar ve görevleri: ' + organSentences + ' Günlük yaşam bağlantısı: ' + sys.dailyLife;
    }

    function render() {
      const progress = window.VK.Storage.getProgress();
      const prefs = window.VK.Storage.getPrefs();
      const isCompleted = progress.completedSystems.includes(sys.id);
      const relatedOrgans = window.VK.ORGANS.filter(function (o) { return o.systemId === sys.id; });
      const prevSys = sysIndex > 0 ? systems[sysIndex - 1] : null;
      const nextSys = sysIndex < systems.length - 1 ? systems[sysIndex + 1] : null;

      const organsHtml = sys.organs.map(function (org, idx) {
        return '<div class="info-kv-item" style="background:var(--bg-surface);">' +
          '<div class="flex-between">' +
            '<strong style="font-size:1rem;color:var(--text-primary);">' + (idx + 1) + '. ' + org.name + '</strong>' +
            '<button type="button" class="listen-btn" style="padding:5px 11px;font-size:0.78rem;min-height:32px;" data-speak-organ="' + idx + '" aria-label="' + org.name + ' görevini dinle">' +
              window.VK.Icons.speaker(14) + ' Dinle' +
            '</button>' +
          '</div>' +
          '<p style="margin:6px 0 0;font-size:0.93rem;color:var(--text-secondary);">' + org.role + '</p>' +
        '</div>';
      }).join('');

      const stepsDotsHtml = sys.steps.map(function (st, idx) {
        return '<button type="button" class="step-dot-btn' + (idx === activeStep ? ' is-active' : '') + '" data-step-idx="' + idx + '" aria-pressed="' + String(idx === activeStep) + '">' +
          'Adım ' + (idx + 1) + '<br><span style="font-weight:600;opacity:0.9;">' + st.title.replace(/^\d+\.\s*/, '') + '</span>' +
        '</button>';
      }).join('');

      const curStep = sys.steps[activeStep];

      const connectionsHtml = sys.connections.map(function (conn) {
        const target = systems.find(function (s) { return s.id === conn.systemId; });
        return '<div class="connection-node-card">' +
          '<div class="flex-between" style="margin-bottom:6px;">' +
            '<span class="badge badge-' + (target ? target.colorToken : 'blue') + ' cb-badge">' + (target ? target.name : conn.systemId) + '</span>' +
            (target ? '<button type="button" class="btn btn-soft btn-sm" data-goto-sys="' + target.id + '">İncele</button>' : '') +
          '</div>' +
          '<p style="margin:0;font-size:0.9rem;color:var(--text-secondary);">' + conn.text + '</p>' +
        '</div>';
      }).join('');

      const glossaryHtml = sys.glossary.map(function (g) {
        return '<div class="glossary-card"><dt>' + g.term + '</dt><dd>' + g.def + '</dd></div>';
      }).join('');

      const modelLinksHtml = relatedOrgans.map(function (o) {
        return '<button type="button" class="organ-chip" data-open-organ="' + o.id + '">' +
          '<span class="pin-num-badge">' + o.pin + '</span> ' + o.name + ' (Modelde Gör)' +
        '</button>';
      }).join('');

      container.innerHTML =
        '<div class="flex-between" style="margin-bottom:18px;">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="sys-back-home">← Ana Sayfaya Dön</button>' +
          '<div class="flex-row">' +
            (prevSys ? '<button type="button" class="btn btn-secondary btn-sm" data-goto-sys="' + prevSys.id + '">← ' + prevSys.name.replace(' Sistemi', '') + '</button>' : '') +
            (nextSys ? '<button type="button" class="btn btn-secondary btn-sm" data-goto-sys="' + nextSys.id + '">' + nextSys.name.replace(' Sistemi', '') + ' →</button>' : '') +
          '</div>' +
        '</div>' +

        /* System Hero Header Card */
        '<section class="card" style="border-top:5px solid ' + sys.accentHex + ';margin-bottom:22px;">' +
          '<div class="flex-between" style="align-items:flex-start;gap:20px;">' +
            '<div style="display:flex;gap:18px;align-items:flex-start;flex:1;min-width:260px;">' +
              '<div class="system-visual-thumb" style="width:76px;height:76px;background:' + sys.softHex + ';">' +
                window.VK.Icons.systemSvg(sys.iconType, 52) +
              '</div>' +
              '<div>' +
                '<div class="system-card-meta" style="margin-bottom:8px;">' +
                  '<span class="badge badge-' + sys.colorToken + ' cb-badge"><span class="system-code-tag">' + sys.code + '</span> ' + sys.unitLabel + '</span>' +
                  '<span class="badge ' + (sys.mebStatus === 'advanced' ? 'badge-orange' : 'badge-green') + '">' +
                    (sys.mebStatus === 'advanced' ? '★ ' : '✓ ') + sys.mebLabel +
                  '</span>' +
                  (isCompleted ? '<span class="badge badge-teal status-pill">✓ Tamamlandı</span>' : '') +
                '</div>' +
                '<h1 class="section-title">' + sys.name + '</h1>' +
                '<p class="section-desc" style="margin-top:8px;">' + sys.overview + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="flex-row">' +
              '<button type="button" class="listen-btn" id="sys-listen-all">' + window.VK.Icons.speaker(16) + ' Konuyu Dinle</button>' +
              '<button type="button" class="btn ' + (isCompleted ? 'btn-success' : 'btn-primary') + '" id="sys-toggle-complete">' +
                (isCompleted ? '✓ Tamamlandı (Geri Al)' : 'Bu Sistemi Tamamladım') +
              '</button>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<div class="lesson-grid">' +
          /* Left Column: Stepper + Organs + Connections */
          '<div style="display:flex;flex-direction:column;gap:22px;">' +
            /* Step-by-step interactive walkthrough */
            '<section class="card" aria-labelledby="stepper-heading">' +
              '<div class="flex-between" style="margin-bottom:14px;">' +
                '<div>' +
                  '<h2 id="stepper-heading" style="margin:0;font-size:1.2rem;font-weight:800;">Sistem Nasıl Çalışır? (Adım Adım Keşif)</h2>' +
                  '<p class="text-secondary text-sm" style="margin:4px 0 0;">Her adımı tek tek inceleyebilir veya sesli dinleyebilirsin.</p>' +
                '</div>' +
                '<div class="flex-row">' +
                  '<button type="button" class="btn btn-soft btn-sm" id="step-autoplay-btn"' + (prefs.reducedMotion ? ' title="Hareket azaltma açıkken adımları manuel ilerletebilirsin"' : '') + '>' +
                    (isAutoStepping ? 'Durdur' : 'Otomatik İlerlet') +
                  '</button>' +
                  '<button type="button" class="listen-btn" style="padding:6px 12px;font-size:0.8rem;min-height:34px;" id="step-listen-btn">' + window.VK.Icons.speaker(14) + ' Adımı Dinle</button>' +
                '</div>' +
              '</div>' +
              '<div class="stepper-box">' +
                '<div class="stepper-track" role="group" aria-label="Çalışma adımları">' + stepsDotsHtml + '</div>' +
                '<div class="step-stage" aria-live="polite">' +
                  '<span class="badge badge-' + sys.colorToken + '">Adım ' + (activeStep + 1) + ' / ' + sys.steps.length + '</span>' +
                  '<h3 style="margin:4px 0 0;font-size:1.1rem;">' + curStep.title + '</h3>' +
                  '<p style="margin:0;color:var(--text-secondary);">' + curStep.text + '</p>' +
                  '<div class="flex-between" style="margin-top:8px;">' +
                    '<button type="button" class="btn btn-secondary btn-sm" id="step-prev-btn"' + (activeStep === 0 ? ' disabled' : '') + '>← Önceki Adım</button>' +
                    '<button type="button" class="btn btn-primary btn-sm" id="step-next-btn"' + (activeStep === sys.steps.length - 1 ? ' disabled' : '') + '>Sonraki Adım →</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</section>' +

            /* Organs and Functions */
            '<section class="card" aria-labelledby="organs-heading">' +
              '<h2 id="organs-heading" style="margin:0 0 14px;font-size:1.2rem;font-weight:800;">Temel Organlar ve Görevleri</h2>' +
              '<div class="info-kv-list">' + organsHtml + '</div>' +
              (modelLinksHtml ? '<div style="margin-top:16px;"><div class="info-kv-label">Anatomi Modelinde İncele</div><div class="organ-chip-list">' + modelLinksHtml + '</div></div>' : '') +
            '</section>' +

            /* Inter-system connections */
            '<section class="card" aria-labelledby="conn-heading">' +
              '<h2 id="conn-heading" style="margin:0 0 6px;font-size:1.2rem;font-weight:800;">Diğer Sistemlerle İş Birliği</h2>' +
              '<p class="text-secondary text-sm" style="margin:0 0 14px;">İnsan vücudundaki hiçbir sistem tek başına çalışmaz. ' + sys.name + ' şu sistemlerle doğrudan bağlantılıdır:</p>' +
              '<div class="connection-nodes">' + connectionsHtml + '</div>' +
            '</section>' +
          '</div>' +

          /* Right Column: Live Body Map + Daily life + Glossary + Activity CTA */
          '<aside style="display:flex;flex-direction:column;gap:20px;">' +
            '<section class="card" aria-label="' + sys.name + ' vücut üzerindeki konumu">' +
              '<div class="flex-between" style="margin-bottom:10px;">' +
                '<h2 style="margin:0;font-size:1.05rem;font-weight:800;">Vücut Üzerindeki Konumu</h2>' +
                '<span class="badge badge-' + sys.colorToken + '">Etkileşimli Harita</span>' +
              '</div>' +
              '<div class="hero-visual-box" style="padding:10px;">' +
                '<div style="width:100%;max-width:215px;">' +
                  window.VK.Anatomy.buildBodySvgMarkup({ selectedId: relatedOrgans[0] ? relatedOrgans[0].id : '', filterSystem: sys.id, compact: true }) +
                '</div>' +
                '<p class="text-sm text-secondary" style="margin:8px 0 0;text-align:center;">Vurgulanan organa tıklayarak tam anatomi laboratuvarında büyütüp incele.</p>' +
              '</div>' +
            '</section>' +

            '<section class="card" style="background:var(--color-green-soft);border-color:rgba(53,184,121,0.35);">' +
              '<div class="flex-between" style="margin-bottom:8px;">' +
                '<span class="badge badge-green">Günlük Yaşam ve Sağlık</span>' +
                '<button type="button" class="listen-btn" style="padding:5px 10px;font-size:0.78rem;min-height:32px;" id="sys-daily-listen">' + window.VK.Icons.speaker(14) + ' Dinle</button>' +
              '</div>' +
              '<p style="margin:0;color:var(--text-primary);font-size:0.94rem;">' + sys.dailyLife + '</p>' +
            '</section>' +

            '<section class="card">' +
              '<h2 style="margin:0 0 10px;font-size:1.08rem;font-weight:800;">Kavram Sözlüğü</h2>' +
              '<p class="text-secondary text-sm" style="margin:0 0 12px;">Bu konudaki bilimsel terimlerin sade açıklamaları:</p>' +
              '<dl class="glossary-grid" style="margin:0;">' + glossaryHtml + '</dl>' +
            '</section>' +

            '<section class="hero-quick-quiz">' +
              '<div>' +
                '<span class="badge" style="background:rgba(255,255,255,0.2);color:#FFFFFF;">Pekiştirme Zamanı</span>' +
                '<h2 style="margin-top:10px;">Öğrendiklerini Uygulamaya Hazır mısın?</h2>' +
                '<p>' + sys.name + ' için hazırlanan etkileşimli etkinlikleri çözerek bilgilerini kalıcı hâle getir.</p>' +
              '</div>' +
              '<div class="flex-row">' +
                '<button type="button" class="btn btn-dark" id="sys-goto-activities">Etkinliklere Başla →</button>' +
                '<button type="button" class="btn btn-secondary" id="sys-goto-anatomy">Anatomide Gör</button>' +
              '</div>' +
            '</section>' +
          '</aside>' +
        '</div>';

      bindEvents();
    }

    function bindEvents() {
      const backBtn = document.getElementById('sys-back-home');
      if (backBtn) backBtn.addEventListener('click', function () { clearStepAutoplay(); window.VK.Router.navigate('ana-sayfa'); });

      container.querySelectorAll('[data-goto-sys]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          clearStepAutoplay();
          window.VK.Router.navigate('sistem/' + btn.getAttribute('data-goto-sys'));
        });
      });

      container.querySelectorAll('[data-open-organ], .hero-visual-box .organ-group').forEach(function (el) {
        const oid = el.getAttribute('data-open-organ') || el.getAttribute('data-organ-id');
        el.addEventListener('click', function () {
          clearStepAutoplay();
          window.VK.Router.navigate('kesfet/' + oid);
        });
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            clearStepAutoplay();
            window.VK.Router.navigate('kesfet/' + oid);
          }
        });
      });

      const listenAll = document.getElementById('sys-listen-all');
      if (listenAll) {
        listenAll.addEventListener('click', function () {
          window.VK.Speech.speak(getFullSpokenText(), sys.name, listenAll);
        });
      }

      const dailyListen = document.getElementById('sys-daily-listen');
      if (dailyListen) {
        dailyListen.addEventListener('click', function () {
          window.VK.Speech.speak(sys.dailyLife, sys.name + ' – Günlük Yaşam', dailyListen);
        });
      }

      container.querySelectorAll('[data-speak-organ]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const org = sys.organs[Number(btn.getAttribute('data-speak-organ'))];
          if (org) window.VK.Speech.speak(org.name + '. ' + org.role, org.name, btn);
        });
      });

      const completeBtn = document.getElementById('sys-toggle-complete');
      if (completeBtn) {
        completeBtn.addEventListener('click', function () {
          const nowCompleted = window.VK.Storage.toggleSystemCompleted(sys.id);
          if (nowCompleted) {
            window.VK.Speech.speakFeedback('Tebrikler! ' + sys.name + ' konusunu tamamladın.', 'Sistem Tamamlandı');
          }
          render();
        });
      }

      container.querySelectorAll('[data-step-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          clearStepAutoplay();
          isAutoStepping = false;
          activeStep = Number(btn.getAttribute('data-step-idx'));
          render();
        });
      });

      const prevStep = document.getElementById('step-prev-btn');
      const nextStep = document.getElementById('step-next-btn');
      if (prevStep) prevStep.addEventListener('click', function () { if (activeStep > 0) { activeStep--; render(); } });
      if (nextStep) nextStep.addEventListener('click', function () { if (activeStep < sys.steps.length - 1) { activeStep++; render(); } });

      const stepListen = document.getElementById('step-listen-btn');
      if (stepListen) {
        stepListen.addEventListener('click', function () {
          const st = sys.steps[activeStep];
          window.VK.Speech.speak(st.title + '. ' + st.text, sys.name + ' – Adım ' + (activeStep + 1), stepListen);
        });
      }

      const autoBtn = document.getElementById('step-autoplay-btn');
      if (autoBtn) {
        autoBtn.addEventListener('click', function () {
          if (isAutoStepping) {
            clearStepAutoplay();
            isAutoStepping = false;
            render();
            return;
          }
          isAutoStepping = true;
          render();
          stepInterval = setInterval(function () {
            if (!document.getElementById('step-autoplay-btn')) {
              clearStepAutoplay();
              return;
            }
            activeStep = (activeStep + 1) % sys.steps.length;
            render();
          }, 3200);
        });
      }

      const gotoAct = document.getElementById('sys-goto-activities');
      if (gotoAct) gotoAct.addEventListener('click', function () { clearStepAutoplay(); window.VK.Router.navigate('etkinlikler/' + sys.id); });

      const gotoAnat = document.getElementById('sys-goto-anatomy');
      if (gotoAnat) gotoAnat.addEventListener('click', function () { clearStepAutoplay(); window.VK.Router.navigate('kesfet?sistem=' + sys.id); });
    }

    render();
  }

  window.VK.SystemDetail = {
    render: renderSystemDetail,
    cleanup: clearStepAutoplay
  };
})();
