/* ==========================================================================
   Vücudumu Keşfediyorum – Öğrenme Raporum ve Bilimsel Kaynakça Ekranı
   - Motive edici, yerel takip (kişisel veri toplamaz)
   - Tamamlanan sistemler, etkinlikler, test başarısı, güçlü ve tekrar konuları
   ========================================================================== */

window.VK = window.VK || {};

(function () {
  function renderReportPage(container) {
    let confirmReset = false;

    function render() {
      const progress = window.VK.Storage.getProgress();
      const overallPct = window.VK.Storage.getOverallCompletionPercent();
      const totalSystems = window.VK.SYSTEMS.length;
      const totalActivities = window.VK.ACTIVITIES.length;
      const totalOrgans = window.VK.ORGANS.length;

      const avgQuiz = progress.quizHistory.length
        ? Math.round(progress.quizHistory.reduce(function (acc, h) { return acc + h.percent; }, 0) / progress.quizHistory.length)
        : null;

      // Classify strong vs suggested review systems
      const strongSystems = [];
      const reviewSystems = [];

      window.VK.SYSTEMS.forEach(function (sys) {
        const stat = progress.systemStats[sys.id] || { right: 0, wrong: 0 };
        const completed = progress.completedSystems.includes(sys.id);
        const totalTries = stat.right + stat.wrong;
        const rate = totalTries > 0 ? Math.round((stat.right / totalTries) * 100) : null;

        if ((rate !== null && rate >= 75) || (completed && (rate === null || rate >= 60))) {
          strongSystems.push({ sys: sys, rate: rate, completed: completed });
        } else if (stat.wrong > 0 || !completed) {
          reviewSystems.push({ sys: sys, rate: rate, wrong: stat.wrong, completed: completed });
        }
      });

      const reportSpeech = 'Öğrenme raporundasın. Genel ilerlemen yüzde ' + overallPct + '. ' +
        totalSystems + ' sistemden ' + progress.completedSystems.length + ' tanesini tamamladın, ' +
        progress.completedActivities.length + ' etkinlik bitirdin ve ' + progress.exploredOrgans.length + ' organ keşfettin.' +
        (avgQuiz !== null ? ' Bilgi testi başarı ortalaman yüzde ' + avgQuiz + '.' : ' Henüz bilgi testi çözmedin, istediğin zaman başlayabilirsin.');

      container.innerHTML =
        '<div class="section-header">' +
          '<div>' +
            '<span class="badge badge-green">Kişisel Öğrenme Takibi (Yalnızca Bu Cihazda)</span>' +
            '<h1 class="section-title" style="margin-top:8px;">Öğrenme Raporum</h1>' +
            '<p class="section-desc">Kendi hızında kaydettiğin ilerlemeyi incele. Her adım seni insan vücudunu daha yakından tanımaya yaklaştırır!</p>' +
          '</div>' +
          '<button type="button" class="listen-btn" id="report-listen-btn">' + window.VK.Icons.speaker(16) + ' Raporu Dinle</button>' +
        '</div>' +

        /* Top 4 Motivational KPI Cards */
        '<div class="report-stats-grid">' +
          '<div class="card stat-card" style="border-top:4px solid var(--color-blue);">' +
            '<span class="stat-label">Genel İlerleme</span>' +
            '<span class="stat-value">%' + overallPct + '</span>' +
            '<div class="progress-bar-track"><div class="progress-bar-fill" style="width:' + overallPct + '%;"></div></div>' +
          '</div>' +
          '<div class="card stat-card" style="border-top:4px solid var(--color-teal);">' +
            '<span class="stat-label">Tamamlanan Sistemler</span>' +
            '<span class="stat-value">' + progress.completedSystems.length + ' / ' + totalSystems + '</span>' +
            '<span class="text-sm text-secondary">Konu anlatımı incelendi</span>' +
          '</div>' +
          '<div class="card stat-card" style="border-top:4px solid var(--color-green);">' +
            '<span class="stat-label">Tamamlanan Etkinlikler</span>' +
            '<span class="stat-value">' + progress.completedActivities.length + ' / ' + totalActivities + '</span>' +
            '<span class="text-sm text-secondary">' + progress.exploredOrgans.length + ' / ' + totalOrgans + ' organ keşfedildi</span>' +
          '</div>' +
          '<div class="card stat-card" style="border-top:4px solid var(--color-purple);">' +
            '<span class="stat-label">Test Başarı Oranı</span>' +
            '<span class="stat-value">' + (avgQuiz !== null ? ('%' + avgQuiz) : '—') + '</span>' +
            '<span class="text-sm text-secondary">' + (progress.quizHistory.length ? (progress.quizHistory.length + ' test denemesi') : 'İlk testini çözmeye hazırsın') + '</span>' +
          '</div>' +
        '</div>' +

        /* Strong & Review Topics */
        '<div class="report-details-grid">' +
          '<section class="card">' +
            '<span class="badge badge-green">Öne Çıkan Başarıların</span>' +
            '<h2 style="margin:10px 0 8px;font-size:1.18rem;">Güçlü Olduğun Konular</h2>' +
            (strongSystems.length
              ? '<div class="quick-list">' + strongSystems.map(function (item) {
                  return '<button type="button" class="quick-list-item" data-rep-sys="' + item.sys.id + '">' +
                    '<div style="display:flex;align-items:center;gap:12px;">' +
                      '<div class="quick-list-icon" style="background:' + item.sys.softHex + ';">' + window.VK.Icons.systemSvg(item.sys.iconType, 26) + '</div>' +
                      '<div><strong>' + item.sys.name + '</strong><br><span class="text-sm text-secondary">' +
                        (item.completed ? 'Konu tamamlandı' : 'Etkinlikte yüksek başarı') + (item.rate !== null ? ' • %' + item.rate + ' doğruluk' : '') +
                      '</span></div>' +
                    '</div>' +
                    '<span class="badge badge-green">Harika</span>' +
                  '</button>';
                }).join('') + '</div>'
              : '<p class="text-secondary">Sistemleri tamamladıkça ve etkinlik çözdükçe güçlü olduğun konular burada otomatik olarak görünecek!</p>') +
          '</section>' +

          '<section class="card">' +
            '<span class="badge badge-orange">Önerilen Adımlar</span>' +
            '<h2 style="margin:10px 0 8px;font-size:1.18rem;">Keşfetmen veya Tekrar Etmen Önerilenler</h2>' +
            (reviewSystems.length
              ? '<div class="quick-list">' + reviewSystems.slice(0, 5).map(function (item) {
                  return '<button type="button" class="quick-list-item" data-rep-sys="' + item.sys.id + '">' +
                    '<div style="display:flex;align-items:center;gap:12px;">' +
                      '<div class="quick-list-icon" style="background:' + item.sys.softHex + ';">' + window.VK.Icons.systemSvg(item.sys.iconType, 26) + '</div>' +
                      '<div><strong>' + item.sys.name + '</strong><br><span class="text-sm text-secondary">' +
                        (item.wrong > 0 ? 'Kısa bir tekrar ile bilgilerini pekiştirebilirsin' : 'Henüz keşfedilmeyi bekliyor') +
                      '</span></div>' +
                    '</div>' +
                    '<span class="badge badge-blue">İncele →</span>' +
                  '</button>';
                }).join('') + '</div>'
              : '<p class="text-secondary">Tebrikler! Tüm sistemleri harika bir başarıyla tamamlamış görünüyorsun.</p>') +
          '</section>' +
        '</div>' +

        /* All 9 Systems Status Overview */
        '<section class="card mt-24">' +
          '<div class="flex-between" style="margin-bottom:14px;">' +
            '<h2 style="margin:0;font-size:1.15rem;">Tüm Sistemler İlerleme Tablosu</h2>' +
            '<button type="button" class="btn btn-primary btn-sm" id="rep-goto-quiz">Bilgi Testi Çöz →</button>' +
          '</div>' +
          '<div class="systems-grid">' +
            window.VK.SYSTEMS.map(function (sys) {
              const st = window.VK.Storage.getSystemStatus(sys.id);
              const m = window.VK.Tracker.statusMeta(st);
              const actsOfSys = window.VK.ACTIVITIES.filter(function (a) { return a.systemId === sys.id; });
              const doneActs = actsOfSys.filter(function (a) { return progress.completedActivities.includes(a.id); }).length;
              return '<div class="info-kv-item ' + m.cls + '" style="display:flex;flex-direction:column;gap:8px;">' +
                '<div class="flex-between">' +
                  '<strong>' + sys.name.replace(' (İç Salgı Bezleri)', '') + '</strong>' +
                  '<span style="font-weight:800;font-size:0.8rem;">' + m.icon + ' ' + m.label + '</span>' +
                '</div>' +
                '<span class="text-sm">Etkinlik: ' + doneActs + ' / ' + actsOfSys.length + '</span>' +
                '<button type="button" class="btn btn-secondary btn-sm" data-rep-sys="' + sys.id + '">' + (st === 'in_progress' ? 'Devam Et →' : 'Konuya Git') + '</button>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</section>' +

        /* References & Privacy / Local Reset */
        '<section class="card mt-24" id="kaynakca-section">' +
          '<h2 style="margin:0 0 10px;font-size:1.15rem;">Bilimsel Kaynakça ve Müfredat Uyumu</h2>' +
          '<ul class="footer-list" style="margin-bottom:16px;">' +
            window.VK.REFERENCES.map(function (r) {
              return '<li><strong>' + r.title + ':</strong> ' + r.detail + '</li>';
            }).join('') +
          '</ul>' +
          '<div class="flex-between" style="padding-top:14px;border-top:1px solid var(--border-subtle);">' +
            '<p class="text-sm text-secondary mb-0"><strong>Gizlilik Güvencesi:</strong> Üyelik gerekmez; hiçbir kişisel veri toplanmaz veya sunucuya gönderilmez. İlerleme bilgilerin yalnızca bu tarayıcıda tutulur.</p>' +
            (!confirmReset
              ? '<button type="button" class="btn btn-secondary btn-sm" id="rep-reset-ask">İlerlemeyi Sıfırla</button>'
              : '<div class="flex-row"><span class="text-sm"><strong>Emin misin?</strong></span><button type="button" class="btn btn-dark btn-sm" id="rep-reset-confirm">Evet, Sıfırla</button><button type="button" class="btn btn-secondary btn-sm" id="rep-reset-cancel">Vazgeç</button></div>') +
          '</div>' +
        '</section>';

      document.getElementById('report-listen-btn').addEventListener('click', function (e) {
        window.VK.Speech.speak(reportSpeech, 'Öğrenme Raporum', e.currentTarget);
      });
      document.getElementById('rep-goto-quiz').addEventListener('click', function () {
        window.VK.Router.navigate('test');
      });
      container.querySelectorAll('[data-rep-sys]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          window.VK.Router.navigate('sistem/' + btn.getAttribute('data-rep-sys'));
        });
      });

      const askBtn = document.getElementById('rep-reset-ask');
      if (askBtn) askBtn.addEventListener('click', function () { confirmReset = true; render(); });
      const cancelBtn = document.getElementById('rep-reset-cancel');
      if (cancelBtn) cancelBtn.addEventListener('click', function () { confirmReset = false; render(); });
      const okBtn = document.getElementById('rep-reset-confirm');
      if (okBtn) {
        okBtn.addEventListener('click', function () {
          window.VK.Storage.resetProgress();
          confirmReset = false;
          window.VK.Speech.announceStatus('Öğrenme ilerlemesi sıfırlandı.');
          render();
        });
      }
    }

    render();
  }

  window.VK.ReportView = {
    render: renderReportPage
  };
})();
