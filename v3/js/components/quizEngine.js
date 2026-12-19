/* ==========================================================================
   Vücudumu Keşfediyorum – Bilgi Testi Motoru (6. Sınıf Fen Bilimleri)
   - Soru numarası, ilerleme çubuğu, Önceki/Sonraki soru, Cevap kontrolü
   - Soru ve şıklar için ayrı sesli dinleme desteği
   - Yapıcı açıklamalı geri bildirim ve yanlış cevapta konu tekrarına yönlendirme
   ========================================================================== */

window.VK = window.VK || {};

(function () {
  function renderQuizPage(container) {
    let phase = 'setup'; // setup | active | results
    let questions = [];
    let currentIndex = 0;
    let selectedMap = {};
    let checkedMap = {};
    let hintShownMap = {};
    let selectedMode = 'quick'; // quick (8) | full (15)

    function startQuiz(mode) {
      selectedMode = mode;
      const all = window.VK.QUIZ_QUESTIONS.slice();
      questions = mode === 'quick' ? all.slice(0, 8) : all;
      currentIndex = 0;
      selectedMap = {};
      checkedMap = {};
      hintShownMap = {};
      window.VK.Storage.markQuizStarted();
      window.VK.Storage.setLastVisited('test', 'Bilgi Testi (' + questions.length + ' Soru)');
      phase = 'active';
      render();
    }

    function finishQuiz() {
      let score = 0;
      const perSystem = {};
      questions.forEach(function (q, idx) {
        const picked = selectedMap[idx];
        const ok = picked === q.correctIndex;
        if (ok) score++;
        if (!perSystem[q.systemId]) perSystem[q.systemId] = { right: 0, wrong: 0 };
        if (ok) perSystem[q.systemId].right++;
        else perSystem[q.systemId].wrong++;
      });

      window.VK.Storage.recordQuizAttempt(score, questions.length, perSystem);
      phase = 'results';
      render();
      window.VK.Speech.speakFeedback(
        'Bilgi testini tamamladın! ' + questions.length + ' sorudan ' + score + ' doğru cevap verdin. Sonuç özetinden tekrar etmek istediğin konulara ulaşabilirsin.',
        'Test Tamamlandı'
      );
    }

    function render() {
      const prefs = window.VK.Storage.getPrefs();
      const letters = ['A', 'B', 'C', 'D'];

      if (phase === 'setup') {
        const history = window.VK.Storage.getProgress().quizHistory;
        const lastAttempt = history[0];
        container.innerHTML =
          '<div class="section-header">' +
            '<div>' +
              '<span class="badge badge-purple">6. Sınıf Fen Bilimleri Değerlendirme</span>' +
              '<h1 class="section-title" style="margin-top:8px;">Bilgi Testi</h1>' +
              '<p class="section-desc">Farklı vücut sistemlerinden sorularla öğrendiklerini değerlendir. Her soruyu ve şıkkı sesli dinleyebilir, cevaplarını açıklamalarıyla kontrol edebilirsin.</p>' +
            '</div>' +
          '</div>' +

          '<div class="instruction-banner' + (!prefs.showInstructions ? ' is-hidden' : '') + '">' +
            '<div><strong>Süre baskısı yok!</strong> Kendi hızında ilerleyebilir, önceki sorulara dönebilir ve eksik hissettiğin konularda tek tıkla konu anlatımına gidebilirsin.</div>' +
            '<button type="button" class="listen-btn" id="quiz-setup-listen">' + window.VK.Icons.speaker(16) + ' Yönergeyi Dinle</button>' +
          '</div>' +

          '<div class="report-details-grid">' +
            '<article class="card card-interactive" style="border-top:4px solid var(--color-blue);">' +
              '<span class="badge badge-blue">Hızlı Kontrol • ~5 Dakika</span>' +
              '<h2 style="margin:12px 0 8px;">Kısa Karma Bilgi Testi (8 Soru)</h2>' +
              '<p class="text-secondary">Temel 6. sınıf sistemlerinden seçilmiş 8 soruluk hızlı değerlendirme.</p>' +
              '<button type="button" class="btn btn-primary mt-16" id="start-quick-quiz">8 Soruluk Teste Başla →</button>' +
            '</article>' +

            '<article class="card card-interactive" style="border-top:4px solid var(--color-purple);">' +
              '<span class="badge badge-purple">Kapsamlı Değerlendirme • ~10 Dakika</span>' +
              '<h2 style="margin:12px 0 8px;">Tüm Sistemler Bilgi Testi (15 Soru)</h2>' +
              '<p class="text-secondary">9 sistemin tamamını kapsayan, açıklamalı geri bildirimli tam değerlendirme.</p>' +
              '<button type="button" class="btn btn-dark mt-16" id="start-full-quiz">15 Soruluk Teste Başla →</button>' +
            '</article>' +
          '</div>' +

          (lastAttempt ? '<div class="card mt-24"><div class="flex-between"><div><strong>Son Test Başarın:</strong> ' + lastAttempt.score + ' / ' + lastAttempt.total + ' (%' + lastAttempt.percent + ')</div><button type="button" class="btn btn-soft btn-sm" id="quiz-goto-report">Öğrenme Raporumu Gör →</button></div></div>' : '');

        document.getElementById('start-quick-quiz').addEventListener('click', function () { startQuiz('quick'); });
        document.getElementById('start-full-quiz').addEventListener('click', function () { startQuiz('full'); });
        const setupListen = document.getElementById('quiz-setup-listen');
        if (setupListen) {
          setupListen.addEventListener('click', function () {
            window.VK.Speech.speak(
              'Bilgi testi ekranındasın. 8 soruluk kısa testi veya 15 soruluk kapsamlı testi seçebilirsin. Testte zaman sınırı yoktur; her soruyu ve her şıkkı ayrı ayrı sesli dinleyebilirsin.',
              'Bilgi Testi Yönergesi',
              setupListen
            );
          });
        }
        const goRep = document.getElementById('quiz-goto-report');
        if (goRep) goRep.addEventListener('click', function () { window.VK.Router.navigate('rapor'); });
        return;
      }

      if (phase === 'active') {
        const q = questions[currentIndex];
        const sys = window.VK.SYSTEMS.find(function (s) { return s.id === q.systemId; });
        const picked = selectedMap[currentIndex];
        const isChecked = !!checkedMap[currentIndex];
        const isCorrect = isChecked && picked === q.correctIndex;
        const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);
        const answeredCount = Object.keys(selectedMap).length;
        const hintVisible = !!hintShownMap[currentIndex];
        const qMapHtml = questions.map(function (_item, idx) {
          let st = 'todo';
          if (idx === currentIndex) st = 'in_progress';
          else if (selectedMap[idx] !== undefined) st = 'done';
          const m = window.VK.Tracker.statusMeta(st);
          return '<button type="button" class="quiz-map-box ' + m.cls + '" data-quiz-jump="' + idx + '" aria-label="Soru ' + (idx + 1) + ' (' + m.label + ')" aria-current="' + String(idx === currentIndex) + '">' +
            '<span aria-hidden="true">' + m.icon + '</span> ' + (idx + 1) +
          '</button>';
        }).join('');

        container.innerHTML =
          '<div class="card" style="max-width:860px;margin:0 auto;">' +
            '<div class="flex-between" style="margin-bottom:12px;">' +
              '<div class="flex-row">' +
                '<span class="card-status-tile status-box-progress">▶ Soru ' + (currentIndex + 1) + ' / ' + questions.length + '</span>' +
                '<span class="badge badge-' + (sys ? sys.colorToken : 'teal') + ' cb-badge">' + (sys ? sys.name : '') + '</span>' +
              '</div>' +
              '<button type="button" class="btn btn-secondary btn-sm" id="quiz-exit-btn">Test Seçimine Dön</button>' +
            '</div>' +

            '<div class="progress-bar-track" role="progressbar" aria-valuenow="' + progressPct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Test ilerlemesi yüzde ' + progressPct + '">' +
              '<div class="progress-bar-fill" style="width:' + progressPct + '%;"></div>' +
            '</div>' +

            '<div class="quiz-map-grid" role="group" aria-label="Soru haritası kutucukları">' + qMapHtml + '</div>' +

            '<div style="margin-top:20px;">' +
              '<div class="flex-between" style="align-items:flex-start;gap:12px;">' +
                '<h1 style="margin:0;font-size:1.25rem;font-weight:800;line-height:1.4;">' + q.question + '</h1>' +
                '<button type="button" class="listen-btn" id="quiz-q-listen" aria-label="Soruyu sesli dinle">' + window.VK.Icons.speaker(16) + ' Soruyu Dinle</button>' +
              '</div>' +

              '<div class="option-list" role="radiogroup" aria-label="Soru seçenekleri">' +
                q.options.map(function (opt, idx) {
                  let cls = 'option-btn';
                  if (picked === idx && !isChecked) cls += ' is-selected';
                  if (isChecked && idx === q.correctIndex) cls += ' is-correct-choice';
                  else if (isChecked && picked === idx && idx !== q.correctIndex) cls += ' is-wrong-choice';

                  return '<div class="option-row">' +
                    '<button type="button" class="' + cls + '" data-q-opt="' + idx + '" aria-pressed="' + String(picked === idx) + '">' +
                      '<span class="option-letter">' + letters[idx] + '</span>' +
                      '<span>' + opt + '</span>' +
                    '</button>' +
                    '<button type="button" class="btn btn-secondary btn-icon" data-q-opt-listen="' + idx + '" aria-label="' + letters[idx] + ' şıkkını dinle" title="' + letters[idx] + ' şıkkını dinle">' +
                      window.VK.Icons.speaker(15) +
                    '</button>' +
                  '</div>';
                }).join('') +
              '</div>' +

              '<div class="flex-between mt-16">' +
                '<div class="flex-row">' +
                  '<button type="button" class="btn btn-primary" id="quiz-check-btn"' + (picked === undefined || isChecked ? ' disabled' : '') + '>Cevabı Kontrol Et</button>' +
                  '<button type="button" class="btn btn-soft" id="quiz-hint-btn">💡 ' + (hintVisible ? 'İpucunu Gizle' : 'İpucu Göster') + '</button>' +
                '</div>' +
                '<span class="text-sm text-secondary">İşaretlenen: ' + answeredCount + ' / ' + questions.length + '</span>' +
              '</div>' +

              (hintVisible ? '<div class="hint-reveal-box" role="note">' + window.VK.Levels.getQuizHint(q) + '</div>' : '') +

              (isChecked ? '<div class="feedback-box ' + (isCorrect ? 'is-correct' : 'is-incorrect') + '" role="status" aria-live="polite">' +
                '<strong>' + (isCorrect ? '✓ Harika, doğru cevap!' : '💡 Öğrenme İpucu:') + '</strong> ' + q.explanation +
                (!isCorrect ? '<div class="mt-12"><button type="button" class="btn btn-secondary btn-sm" id="quiz-review-sys-btn">' + (sys ? sys.name : 'Konu') + ' Konusunu Tekrar İncele →</button></div>' : '') +
              '</div>' : '') +

              '<div class="flex-between mt-24" style="padding-top:16px;border-top:1px solid var(--border-subtle);">' +
                '<button type="button" class="btn btn-secondary" id="quiz-prev-btn"' + (currentIndex === 0 ? ' disabled' : '') + '>← Önceki Soru</button>' +
                (currentIndex < questions.length - 1
                  ? '<button type="button" class="btn btn-primary" id="quiz-next-btn">Sonraki Soru →</button>'
                  : '<button type="button" class="btn btn-success" id="quiz-finish-btn">Testi Bitir ve Sonucu Gör ✓</button>') +
              '</div>' +
            '</div>' +
          '</div>';

        document.getElementById('quiz-exit-btn').addEventListener('click', function () { phase = 'setup'; render(); });
        container.querySelectorAll('[data-quiz-jump]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            currentIndex = Number(btn.getAttribute('data-quiz-jump'));
            render();
          });
        });
        const qHintBtn = document.getElementById('quiz-hint-btn');
        if (qHintBtn) {
          qHintBtn.addEventListener('click', function () {
            hintShownMap[currentIndex] = !hintShownMap[currentIndex];
            render();
          });
        }
        document.getElementById('quiz-q-listen').addEventListener('click', function (e) {
          window.VK.Speech.speak('Soru ' + (currentIndex + 1) + '. ' + q.question, 'Soru ' + (currentIndex + 1), e.currentTarget);
        });

        container.querySelectorAll('[data-q-opt]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            if (isChecked) return;
            selectedMap[currentIndex] = Number(btn.getAttribute('data-q-opt'));
            render();
          });
        });

        container.querySelectorAll('[data-q-opt-listen]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const idx = Number(btn.getAttribute('data-q-opt-listen'));
            window.VK.Speech.speak(letters[idx] + ' şıkkı: ' + q.options[idx], letters[idx] + ' Şıkkı', btn);
          });
        });

        document.getElementById('quiz-check-btn').addEventListener('click', function () {
          checkedMap[currentIndex] = true;
          const ok = selectedMap[currentIndex] === q.correctIndex;
          window.VK.Speech.speakFeedback(
            (ok ? 'Doğru cevap! ' : 'Bu soru için küçük bir ipucu: ') + q.explanation,
            ok ? 'Doğru' : 'Açıklama'
          );
          render();
        });

        const revBtn = document.getElementById('quiz-review-sys-btn');
        if (revBtn) revBtn.addEventListener('click', function () { window.VK.Router.navigate('sistem/' + q.systemId); });

        const prevBtn = document.getElementById('quiz-prev-btn');
        if (prevBtn) prevBtn.addEventListener('click', function () { if (currentIndex > 0) { currentIndex--; render(); } });

        const nextBtn = document.getElementById('quiz-next-btn');
        if (nextBtn) nextBtn.addEventListener('click', function () { if (currentIndex < questions.length - 1) { currentIndex++; render(); } });

        const finBtn = document.getElementById('quiz-finish-btn');
        if (finBtn) finBtn.addEventListener('click', finishQuiz);
        return;
      }

      // RESULTS PHASE
      let score = 0;
      const missedSystems = [];
      questions.forEach(function (q, idx) {
        if (selectedMap[idx] === q.correctIndex) score++;
        else if (!missedSystems.includes(q.systemId)) missedSystems.push(q.systemId);
      });
      const pct = Math.round((score / questions.length) * 100);
      const encouragement = pct >= 85
        ? 'Muhteşem bir performans! İnsan vücudunun sistemlerini çok iyi kavramışsın.'
        : (pct >= 60
          ? 'Çok güzel bir ilerleme! Birkaç konuyu kısaca tekrar ederek bilgilerini daha da sağlamlaştırabilirsin.'
          : 'Harika bir başlangıç! Hatalar öğrenmenin en değerli parçasıdır; aşağıdaki önerilen konuları inceleyip tekrar deneyebilirsin.');

      container.innerHTML =
        '<div class="card" style="max-width:860px;margin:0 auto;">' +
          '<div class="flex-between">' +
            '<div>' +
              '<span class="badge badge-green">Test Tamamlandı</span>' +
              '<h1 class="section-title" style="margin-top:8px;">Test Sonucun: ' + score + ' / ' + questions.length + ' (%' + pct + ')</h1>' +
              '<p class="section-desc">' + encouragement + '</p>' +
            '</div>' +
            '<div class="progress-ring-wrap">' +
              '<svg class="progress-ring-svg" viewBox="0 0 82 82" aria-hidden="true">' +
                '<circle class="progress-ring-track" cx="41" cy="41" r="34"></circle>' +
                '<circle class="progress-ring-fill" cx="41" cy="41" r="34" stroke-dasharray="213.6" stroke-dashoffset="' + (213.6 * (1 - pct / 100)) + '"></circle>' +
              '</svg>' +
              '<span class="progress-ring-label">%' + pct + '</span>' +
            '</div>' +
          '</div>' +

          (missedSystems.length ? '<div class="mt-24">' +
            '<h2 style="font-size:1.1rem;margin:0 0 10px;">Tekrar Etmen Önerilen Konular</h2>' +
            '<div class="flex-row">' +
              missedSystems.map(function (sysId) {
                const sys = window.VK.SYSTEMS.find(function (s) { return s.id === sysId; });
                return '<button type="button" class="btn btn-soft btn-sm" data-res-sys="' + sysId + '">' + (sys ? sys.name : sysId) + ' Konusunu Tekrar İncele →</button>';
              }).join('') +
            '</div>' +
          '</div>' : '<div class="feedback-box is-correct mt-16">Tüm soruları doğru yanıtladın! Tebrikler!</div>') +

          '<div class="mt-24">' +
            '<h2 style="font-size:1.05rem;margin:0 0 10px;">Soru Bazlı Değerlendirme</h2>' +
            '<div class="info-kv-list">' +
              questions.map(function (q, idx) {
                const picked = selectedMap[idx];
                const ok = picked === q.correctIndex;
                return '<div class="info-kv-item" style="border-left:4px solid ' + (ok ? 'var(--color-green)' : 'var(--color-orange)') + ';">' +
                  '<strong>' + (idx + 1) + '. ' + q.question + '</strong>' +
                  '<p class="text-sm" style="margin:6px 0 0;color:var(--text-secondary);">' +
                    (ok ? '✓ Doğru yanıtladın. ' : 'Doğru cevap: <strong>' + q.options[q.correctIndex] + '</strong>. ') + q.explanation +
                  '</p>' +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="flex-row mt-24">' +
            '<button type="button" class="btn btn-primary" id="quiz-retry-btn">Yeni Test Çöz</button>' +
            '<button type="button" class="btn btn-secondary" id="quiz-to-report-btn">Öğrenme Raporuma Git</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-res-sys]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          window.VK.Router.navigate('sistem/' + btn.getAttribute('data-res-sys'));
        });
      });
      document.getElementById('quiz-retry-btn').addEventListener('click', function () { phase = 'setup'; render(); });
      document.getElementById('quiz-to-report-btn').addEventListener('click', function () { window.VK.Router.navigate('rapor'); });
    }

    render();
  }

  window.VK.QuizEngine = {
    render: renderQuizPage
  };
})();
