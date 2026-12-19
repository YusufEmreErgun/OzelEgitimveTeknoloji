/* ==========================================================================
   Vücudumu Keşfediyorum – 6 Türlü Etkileşimli Öğrenme Etkinlikleri Motoru
   1. Eşleştirme  2. Sıralama (Sürükle + Klavye Yukarı/Aşağı)
   3. Çoktan Seçmeli  4. Doğru/Yanlış  5. Organı Bul (SVG Model)  6. Senaryo
   ========================================================================== */

window.VK = window.VK || {};

(function () {
  function shuffleCopy(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function renderActivitiesPage(container, initialSystemFilter) {
    let filterSystem = initialSystemFilter || 'all';
    let durationFilter = 'all'; // all | short | long (UDL Engagement choice)
    let activeActivityId = null;

    // Auto-select first matching activity if system is passed
    if (filterSystem !== 'all') {
      const first = window.VK.ACTIVITIES.find(function (a) { return a.systemId === filterSystem; });
      if (first) activeActivityId = first.id;
    }

    function getFilteredActivities() {
      return window.VK.ACTIVITIES.filter(function (a) {
        const matchSys = filterSystem === 'all' || a.systemId === filterSystem;
        const matchDur = durationFilter === 'all' || a.duration === durationFilter;
        return matchSys && matchDur;
      });
    }

    function renderHub() {
      const list = getFilteredActivities();
      const progress = window.VK.Storage.getProgress();
      const prefs = window.VK.Storage.getPrefs();

      const sysPills = '<button type="button" class="filter-pill' + (filterSystem === 'all' ? ' is-active' : '') + '" data-act-sys="all" aria-pressed="' + String(filterSystem === 'all') + '">Tüm Sistemler</button>' +
        window.VK.SYSTEMS.map(function (s) {
          const act = filterSystem === s.id;
          return '<button type="button" class="filter-pill' + (act ? ' is-active' : '') + '" data-act-sys="' + s.id + '" aria-pressed="' + String(act) + '">' +
            '<span class="system-code-tag">' + s.code + '</span> ' + s.name.replace(' Sistemi', '').replace(' (İç Salgı Bezleri)', '') +
          '</button>';
        }).join('');

      const cardsHtml = list.map(function (act) {
        const sys = window.VK.SYSTEMS.find(function (s) { return s.id === act.systemId; });
        const typeInfo = window.VK.ACTIVITY_TYPES[act.type];
        const st = window.VK.Storage.getActivityStatus(act.id);
        const stMeta = window.VK.Tracker.statusMeta(st);
        const cardStyle = st === 'done'
          ? 'border:2px solid var(--box-done-border);background:linear-gradient(180deg, #F6FDF9 0%, #FFFFFF 36%);'
          : (st === 'in_progress'
            ? 'border:2px solid var(--box-prog-border);background:linear-gradient(180deg, #FFF9F0 0%, #FFFFFF 36%);'
            : 'border:2px solid var(--box-todo-border);background:#FFFFFF;');
        return '<article class="card card-interactive" style="display:flex;flex-direction:column;gap:12px;' + cardStyle + '">' +
          '<div class="flex-between">' +
            '<span class="card-status-tile ' + stMeta.cls + '">' + stMeta.icon + ' ' + stMeta.label + '</span>' +
            '<span class="badge badge-neutral">' + (act.duration === 'short' ? 'Kısa Etkinlik' : 'Kapsamlı') + '</span>' +
          '</div>' +
          '<h2 style="margin:0;font-size:1.08rem;font-weight:800;">' + act.title + '</h2>' +
          '<p style="margin:0;font-size:0.88rem;color:var(--text-secondary);flex:1;"><strong>' + (sys ? sys.name.replace(' (İç Salgı Bezleri)', '') : '') + ' • ' + typeInfo.label + ':</strong> ' + typeInfo.shortDesc + '</p>' +
          '<div class="flex-between" style="padding-top:10px;border-top:1px solid var(--border-subtle);">' +
            '<span class="text-sm text-secondary">' + (st === 'in_progress' ? 'Yarıda kaldı, devam et' : (st === 'done' ? 'Tekrar pekiştirebilirsin' : 'Başlamaya hazır')) + '</span>' +
            '<button type="button" class="btn ' + (st === 'in_progress' ? 'btn-dark' : 'btn-primary') + ' btn-sm" data-launch-act="' + act.id + '">' + (st === 'done' ? 'Tekrar Yap' : (st === 'in_progress' ? 'Devam Et' : 'Başla')) + ' →</button>' +
          '</div>' +
        '</article>';
      }).join('');

      container.innerHTML =
        '<div class="section-header">' +
          '<div>' +
            '<span class="badge badge-teal">UDL 3.0 Çoklu Eylem ve İfade</span>' +
            '<h1 class="section-title" style="margin-top:8px;">Öğrenme Etkinlikleri</h1>' +
            '<p class="section-desc">Eşleştirme, sıralama, çoktan seçmeli, doğru/yanlış, organı bul ve günlük yaşam senaryolarıyla bilgilerini pekiştir.</p>' +
          '</div>' +
          '<div class="badge badge-green">Tamamlanan Etkinlik: ' + progress.completedActivities.length + ' / ' + window.VK.ACTIVITIES.length + '</div>' +
        '</div>' +

        '<div class="instruction-banner' + (!prefs.showInstructions ? ' is-hidden' : '') + '">' +
          '<div><strong>Kendi hızında seç:</strong> Kısa pekiştirme veya kapsamlı etkinlikler arasından istediğini seçebilir, tüm etkinlikleri hem fare hem klavyeyle tamamlayabilirsin.</div>' +
          '<button type="button" class="listen-btn" id="act-hub-listen">' + window.VK.Icons.speaker(16) + ' Yönergeyi Dinle</button>' +
        '</div>' +

        '<div class="card" style="margin-bottom:22px;padding:18px;">' +
          '<div class="flex-between" style="gap:14px;">' +
            '<div class="filter-pills" role="group" aria-label="Sisteme göre etkinlik filtresi">' + sysPills + '</div>' +
            '<div class="filter-pills" role="group" aria-label="Etkinlik süresi seçimi">' +
              '<button type="button" class="filter-pill' + (durationFilter === 'all' ? ' is-active' : '') + '" data-act-dur="all" aria-pressed="' + String(durationFilter === 'all') + '">Tüm Süreler</button>' +
              '<button type="button" class="filter-pill' + (durationFilter === 'short' ? ' is-active' : '') + '" data-act-dur="short" aria-pressed="' + String(durationFilter === 'short') + '">Kısa</button>' +
              '<button type="button" class="filter-pill' + (durationFilter === 'long' ? ' is-active' : '') + '" data-act-dur="long" aria-pressed="' + String(durationFilter === 'long') + '">Kapsamlı</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="systems-grid">' + cardsHtml + '</div>';

      container.querySelectorAll('[data-act-sys]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          filterSystem = btn.getAttribute('data-act-sys');
          renderHub();
        });
      });

      container.querySelectorAll('[data-act-dur]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          durationFilter = btn.getAttribute('data-act-dur');
          renderHub();
        });
      });

      container.querySelectorAll('[data-launch-act]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeActivityId = btn.getAttribute('data-launch-act');
          renderRunner(activeActivityId);
        });
      });

      const hubListen = document.getElementById('act-hub-listen');
      if (hubListen) {
        hubListen.addEventListener('click', function () {
          window.VK.Speech.speak(
            'Öğrenme etkinlikleri ekranındasın. İstediğin sistemi ve etkinlik süresini seçerek eşleştirme, sıralama, organı bul, doğru yanlış veya senaryo etkinliklerinden birine başlayabilirsin.',
            'Etkinlikler Yönergesi',
            hubListen
          );
        });
      }
    }

    function renderRunner(actId) {
      const act = window.VK.ACTIVITIES.find(function (a) { return a.id === actId; });
      if (!act) { renderHub(); return; }
      window.VK.Storage.markActivityStarted(act.id);
      window.VK.Storage.setLastVisited('etkinlikler/' + act.systemId, 'Etkinlik: ' + act.title);
      const sys = window.VK.SYSTEMS.find(function (s) { return s.id === act.systemId; });
      const typeInfo = window.VK.ACTIVITY_TYPES[act.type];
      const st = window.VK.Storage.getActivityStatus(act.id);
      const stMeta = window.VK.Tracker.statusMeta(st);

      container.innerHTML =
        '<div class="flex-between" style="margin-bottom:18px;">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="runner-back-btn">← Tüm Etkinliklere Dön</button>' +
          '<button type="button" class="btn btn-soft btn-sm" id="runner-goto-sys">' + (sys ? sys.name : 'Sistemi İncele') + ' Konusuna Git</button>' +
        '</div>' +

        '<div class="card" style="max-width:920px;margin:0 auto;border-top:5px solid ' + (sys ? sys.accentHex : '#2878E5') + ';">' +
          '<div class="flex-between" style="margin-bottom:10px;">' +
            '<div class="flex-row">' +
              '<span class="card-status-tile ' + stMeta.cls + '">' + stMeta.icon + ' ' + stMeta.label + '</span>' +
              '<span class="badge badge-' + (sys ? sys.colorToken : 'blue') + ' cb-badge">' + (sys ? sys.name : '') + '</span>' +
              '<span class="badge badge-neutral">' + typeInfo.label + '</span>' +
            '</div>' +
            '<button type="button" class="listen-btn" id="runner-instruction-listen">' + window.VK.Icons.speaker(16) + ' Yönergeyi Dinle</button>' +
          '</div>' +
          '<h1 class="section-title" style="font-size:1.45rem;">' + act.title + '</h1>' +
          '<p style="margin:8px 0 18px;color:var(--text-secondary);">' + act.instruction + '</p>' +
          '<div id="activity-workspace"></div>' +
        '</div>';

      document.getElementById('runner-back-btn').addEventListener('click', function () {
        activeActivityId = null;
        renderHub();
      });

      document.getElementById('runner-goto-sys').addEventListener('click', function () {
        window.VK.Router.navigate('sistem/' + act.systemId);
      });

      const listenInst = document.getElementById('runner-instruction-listen');
      listenInst.addEventListener('click', function () {
        window.VK.Speech.speak(act.title + '. ' + act.instruction, 'Etkinlik Yönergesi', listenInst);
      });

      const ws = document.getElementById('activity-workspace');
      if (act.type === 'matching') mountMatching(ws, act);
      else if (act.type === 'ordering') mountOrdering(ws, act);
      else if (act.type === 'mcq' || act.type === 'scenario') mountChoice(ws, act);
      else if (act.type === 'truefalse') mountTrueFalse(ws, act);
      else if (act.type === 'find-organ') mountFindOrgan(ws, act);
    }

    // 1. MATCHING ENGINE
    function mountMatching(ws, act) {
      let selectedLeft = null;
      const matchedIds = [];
      const rightShuffled = shuffleCopy(act.pairs);
      let feedback = null;

      function draw() {
        const allDone = matchedIds.length === act.pairs.length;
        ws.innerHTML =
          '<div class="matching-grid">' +
            '<div class="match-col" role="group" aria-label="Yapı ve organlar">' +
              '<div class="info-kv-label">1. Sütun: Kavram / Organ</div>' +
              act.pairs.map(function (p) {
                const isMatched = matchedIds.includes(p.id);
                const isAct = selectedLeft === p.id;
                return '<button type="button" class="match-item-btn' + (isAct ? ' is-active' : '') + (isMatched ? ' is-matched' : '') + '" data-m-left="' + p.id + '" ' + (isMatched ? 'disabled' : '') + '>' +
                  '<span>' + p.left + '</span>' +
                  '<span>' + (isMatched ? '✓ Eşleşti' : (isAct ? 'Seçildi' : 'Seç')) + '</span>' +
                '</button>';
              }).join('') +
            '</div>' +
            '<div class="match-col" role="group" aria-label="Görev açıklamaları">' +
              '<div class="info-kv-label">2. Sütun: Görev Açıklaması</div>' +
              rightShuffled.map(function (p) {
                const isMatched = matchedIds.includes(p.id);
                return '<button type="button" class="match-item-btn' + (isMatched ? ' is-matched' : '') + '" data-m-right="' + p.id + '" ' + (isMatched ? 'disabled' : '') + '>' +
                  '<span>' + p.right + '</span>' +
                  (isMatched ? '<span>✓</span>' : '') +
                '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          (feedback ? '<div class="feedback-box ' + (feedback.ok ? 'is-correct' : 'is-incorrect') + '" role="status" aria-live="polite">' + feedback.text + '</div>' : '') +
          (allDone ? '<div class="flex-row mt-16"><button type="button" class="btn btn-primary" id="match-replay">Tekrar Oyna</button></div>' : '');

        ws.querySelectorAll('[data-m-left]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            selectedLeft = btn.getAttribute('data-m-left');
            feedback = null;
            draw();
          });
        });

        ws.querySelectorAll('[data-m-right]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const rightId = btn.getAttribute('data-m-right');
            if (!selectedLeft) {
              feedback = { ok: false, text: 'Önce soldaki sütundan bir kavram seç, sonra sağdaki görevine tıkla.' };
              draw();
              return;
            }
            if (selectedLeft === rightId) {
              matchedIds.push(rightId);
              selectedLeft = null;
              window.VK.Storage.recordSystemAnswer(act.systemId, true);
              if (matchedIds.length === act.pairs.length) {
                window.VK.Storage.markActivityCompleted(act.id, act.systemId, true);
                feedback = { ok: true, text: '🎉 ' + act.successMsg };
                window.VK.Speech.speakFeedback(act.successMsg, 'Etkinlik Tamamlandı');
              } else {
                feedback = { ok: true, text: 'Harika eşleştirme! Kalan kavramlarla devam edebilirsin.' };
                window.VK.Speech.speakFeedback('Doğru eşleştirme! Devam edebilirsin.', 'Doğru');
              }
            } else {
              window.VK.Storage.recordSystemAnswer(act.systemId, false);
              const leftObj = act.pairs.find(function (p) { return p.id === selectedLeft; });
              feedback = { ok: false, text: 'Bu görev ' + (leftObj ? leftObj.left : 'seçtiğin kavram') + ' ile tam eşleşmedi. Görev açıklamalarını tekrar okuyup yeniden dene!' };
              window.VK.Speech.speakFeedback('Bu eşleştirme tam olmadı, açıklamaları tekrar okuyup yeniden deneyebilirsin.', 'İpucu');
            }
            draw();
          });
        });

        const replay = document.getElementById('match-replay');
        if (replay) replay.addEventListener('click', function () { mountMatching(ws, act); });
      }
      draw();
    }

    // 2. ORDERING ENGINE (Drag & Drop + Keyboard Up/Down Buttons!)
    function mountOrdering(ws, act) {
      let currentItems = shuffleCopy(act.items);
      // Ensure not already in exact solved order on start
      if (currentItems.map(function (i) { return i.id; }).join(',') === act.correctOrder.join(',')) {
        const first = currentItems.shift();
        currentItems.push(first);
      }
      let dragIndex = null;
      let feedback = null;

      function moveItem(fromIdx, toIdx) {
        if (toIdx < 0 || toIdx >= currentItems.length) return;
        const moved = currentItems.splice(fromIdx, 1)[0];
        currentItems.splice(toIdx, 0, moved);
        feedback = null;
        draw();
      }

      function draw() {
        ws.innerHTML =
          '<p class="text-sm text-secondary" style="margin:0 0 8px;">İpucu: Kartları fareyle sürükleyebilir ya da klavye dostu <strong>Yukarı / Aşağı</strong> butonlarıyla sırayı değiştirebilirsin.</p>' +
          '<ol class="order-list" style="list-style:none;padding:0;margin:0;" aria-label="Sıralanacak adımlar">' +
            currentItems.map(function (item, idx) {
              return '<li class="order-item" draggable="true" data-ord-idx="' + idx + '">' +
                '<div style="display:flex;align-items:center;gap:12px;">' +
                  '<span class="option-letter">' + (idx + 1) + '</span>' +
                  '<span style="font-weight:600;">' + item.text + '</span>' +
                '</div>' +
                '<div class="order-controls">' +
                  '<button type="button" class="btn btn-secondary btn-sm" data-move-up="' + idx + '" aria-label="' + item.text + ' adımını yukarı taşı"' + (idx === 0 ? ' disabled' : '') + '>↑ Yukarı</button>' +
                  '<button type="button" class="btn btn-secondary btn-sm" data-move-down="' + idx + '" aria-label="' + item.text + ' adımını aşağı taşı"' + (idx === currentItems.length - 1 ? ' disabled' : '') + '>↓ Aşağı</button>' +
                '</div>' +
              '</li>';
            }).join('') +
          '</ol>' +
          '<div class="flex-row mt-16">' +
            '<button type="button" class="btn btn-primary" id="order-check-btn">Sırayı Kontrol Et</button>' +
            '<button type="button" class="btn btn-secondary" id="order-shuffle-btn">Yeniden Karıştır</button>' +
          '</div>' +
          (feedback ? '<div class="feedback-box ' + (feedback.ok ? 'is-correct' : 'is-incorrect') + '" role="status" aria-live="polite">' + feedback.text + '</div>' : '');

        ws.querySelectorAll('[data-move-up]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const idx = Number(btn.getAttribute('data-move-up'));
            moveItem(idx, idx - 1);
          });
        });
        ws.querySelectorAll('[data-move-down]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const idx = Number(btn.getAttribute('data-move-down'));
            moveItem(idx, idx + 1);
          });
        });

        ws.querySelectorAll('.order-item').forEach(function (li) {
          li.addEventListener('dragstart', function () {
            dragIndex = Number(li.getAttribute('data-ord-idx'));
            li.classList.add('is-dragging');
          });
          li.addEventListener('dragend', function () {
            li.classList.remove('is-dragging');
          });
          li.addEventListener('dragover', function (e) { e.preventDefault(); });
          li.addEventListener('drop', function (e) {
            e.preventDefault();
            const targetIdx = Number(li.getAttribute('data-ord-idx'));
            if (dragIndex !== null && dragIndex !== targetIdx) {
              moveItem(dragIndex, targetIdx);
            }
            dragIndex = null;
          });
        });

        document.getElementById('order-check-btn').addEventListener('click', function () {
          const isCorrect = currentItems.every(function (it, idx) { return it.id === act.correctOrder[idx]; });
          if (isCorrect) {
            window.VK.Storage.markActivityCompleted(act.id, act.systemId, true);
            feedback = { ok: true, text: '🎉 ' + act.successMsg };
            window.VK.Speech.speakFeedback(act.successMsg, 'Doğru Sıralama');
          } else {
            window.VK.Storage.recordSystemAnswer(act.systemId, false);
            feedback = { ok: false, text: act.hintMsg };
            window.VK.Speech.speakFeedback(act.hintMsg, 'İpucu');
          }
          draw();
        });

        document.getElementById('order-shuffle-btn').addEventListener('click', function () { mountOrdering(ws, act); });
      }
      draw();
    }

    // 3 & 6. MULTIPLE CHOICE & SCENARIO ENGINE (with Friendly Hint button)
    function mountChoice(ws, act) {
      let selectedIdx = null;
      let checked = false;
      let showHint = false;
      const letters = ['A', 'B', 'C', 'D'];
      const promptText = act.type === 'scenario' ? act.scenarioText : act.question;

      function draw() {
        const isCorrect = checked && selectedIdx === act.correctIndex;
        ws.innerHTML =
          '<div class="info-kv-item" style="background:var(--bg-main);padding:16px 18px;">' +
            '<div class="flex-between" style="margin-bottom:6px;">' +
              '<span class="info-kv-label">' + (act.type === 'scenario' ? 'Günlük Yaşam Durumu' : 'Soru') + '</span>' +
              '<button type="button" class="listen-btn" style="padding:5px 11px;font-size:0.8rem;min-height:32px;" id="choice-prompt-listen">' + window.VK.Icons.speaker(14) + ' Soruyu Dinle</button>' +
            '</div>' +
            '<p style="margin:0;font-size:1.02rem;font-weight:700;color:var(--text-primary);">' + promptText + '</p>' +
          '</div>' +

          '<div class="option-list" role="radiogroup" aria-label="Cevap seçenekleri">' +
            act.options.map(function (opt, idx) {
              let cls = 'option-btn';
              if (selectedIdx === idx && !checked) cls += ' is-selected';
              if (checked && idx === act.correctIndex) cls += ' is-correct-choice';
              else if (checked && selectedIdx === idx && idx !== act.correctIndex) cls += ' is-wrong-choice';

              return '<div class="option-row">' +
                '<button type="button" class="' + cls + '" data-opt-idx="' + idx + '" aria-pressed="' + String(selectedIdx === idx) + '">' +
                  '<span class="option-letter">' + letters[idx] + '</span>' +
                  '<span>' + opt + '</span>' +
                '</button>' +
                '<button type="button" class="btn btn-secondary btn-icon" data-opt-listen="' + idx + '" aria-label="' + letters[idx] + ' şıkkını dinle" title="' + letters[idx] + ' şıkkını dinle">' +
                  window.VK.Icons.speaker(15) +
                '</button>' +
              '</div>';
            }).join('') +
          '</div>' +

          '<div class="flex-row mt-16">' +
            '<button type="button" class="btn btn-primary" id="choice-check-btn"' + (selectedIdx === null ? ' disabled' : '') + '>Cevabı Kontrol Et</button>' +
            '<button type="button" class="btn btn-soft" id="choice-hint-btn">💡 ' + (showHint ? 'İpucunu Gizle' : 'İpucu Göster') + '</button>' +
            (checked ? '<button type="button" class="btn btn-secondary" id="choice-retry-btn">Tekrar Dene</button>' : '') +
          '</div>' +

          (showHint ? '<div class="hint-reveal-box" role="note">💡 ' + act.wrongFeedback + '</div>' : '') +

          (checked ? '<div class="feedback-box ' + (isCorrect ? 'is-correct' : 'is-incorrect') + '" role="status" aria-live="polite">' +
            (isCorrect ? '🎉 ' + act.correctFeedback : '💡 ' + act.wrongFeedback) +
          '</div>' : '');

        document.getElementById('choice-prompt-listen').addEventListener('click', function (e) {
          window.VK.Speech.speak(promptText, act.title, e.currentTarget);
        });

        ws.querySelectorAll('[data-opt-idx]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            selectedIdx = Number(btn.getAttribute('data-opt-idx'));
            checked = false;
            draw();
          });
        });

        ws.querySelectorAll('[data-opt-listen]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const idx = Number(btn.getAttribute('data-opt-listen'));
            window.VK.Speech.speak(letters[idx] + ' şıkkı: ' + act.options[idx], letters[idx] + ' Şıkkı', btn);
          });
        });

        document.getElementById('choice-check-btn').addEventListener('click', function () {
          checked = true;
          const ok = selectedIdx === act.correctIndex;
          if (ok) {
            window.VK.Storage.markActivityCompleted(act.id, act.systemId, true);
            window.VK.Speech.speakFeedback(act.correctFeedback, 'Doğru Cevap');
          } else {
            window.VK.Storage.recordSystemAnswer(act.systemId, false);
            window.VK.Speech.speakFeedback(act.wrongFeedback, 'Yönlendirici İpucu');
          }
          draw();
        });

        const hintBtn = document.getElementById('choice-hint-btn');
        if (hintBtn) hintBtn.addEventListener('click', function () { showHint = !showHint; draw(); });

        const retry = document.getElementById('choice-retry-btn');
        if (retry) retry.addEventListener('click', function () { selectedIdx = null; checked = false; draw(); });
      }
      draw();
    }

    // 4. TRUE / FALSE ENGINE
    function mountTrueFalse(ws, act) {
      const answers = act.statements.map(function () { return null; });

      function draw() {
        const allAnswered = answers.every(function (a) { return a !== null; });
        const allCorrect = allAnswered && act.statements.every(function (st, idx) { return answers[idx] === st.answer; });

        ws.innerHTML =
          '<div class="info-kv-list">' +
            act.statements.map(function (st, idx) {
              const userVal = answers[idx];
              const answered = userVal !== null;
              const ok = answered && userVal === st.answer;
              return '<div class="card" style="padding:16px;background:var(--bg-main);">' +
                '<div class="flex-between" style="margin-bottom:10px;">' +
                  '<strong style="font-size:0.98rem;">' + (idx + 1) + '. ' + st.text + '</strong>' +
                  '<button type="button" class="btn btn-secondary btn-icon" data-tf-listen="' + idx + '" aria-label="İfade ' + (idx + 1) + ' sesli dinle">' + window.VK.Icons.speaker(14) + '</button>' +
                '</div>' +
                '<div class="flex-row">' +
                  '<button type="button" class="btn btn-sm ' + (userVal === true ? (ok ? 'btn-success' : 'btn-primary') : 'btn-secondary') + '" data-tf-pick="' + idx + ':true">✓ Doğru</button>' +
                  '<button type="button" class="btn btn-sm ' + (userVal === false ? (ok ? 'btn-success' : 'btn-primary') : 'btn-secondary') + '" data-tf-pick="' + idx + ':false">✕ Yanlış</button>' +
                '</div>' +
                (answered ? '<div class="feedback-box ' + (ok ? 'is-correct' : 'is-incorrect') + '" style="margin-top:10px;padding:10px 14px;" role="status">' + st.explanation + '</div>' : '') +
              '</div>';
            }).join('') +
          '</div>' +
          (allCorrect ? '<div class="feedback-box is-correct mt-16" role="status">🎉 Harika! Tüm ifadeleri doğru değerlendirerek etkinliği tamamladın.</div>' : '');

        ws.querySelectorAll('[data-tf-pick]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const parts = btn.getAttribute('data-tf-pick').split(':');
            const idx = Number(parts[0]);
            const val = parts[1] === 'true';
            answers[idx] = val;
            const ok = val === act.statements[idx].answer;
            window.VK.Storage.recordSystemAnswer(act.systemId, ok);
            window.VK.Speech.speakFeedback(act.statements[idx].explanation, ok ? 'Doğru' : 'Açıklama');

            if (act.statements.every(function (st, i) { return answers[i] === st.answer; })) {
              window.VK.Storage.markActivityCompleted(act.id, act.systemId, true);
            }
            draw();
          });
        });

        ws.querySelectorAll('[data-tf-listen]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const idx = Number(btn.getAttribute('data-tf-listen'));
            window.VK.Speech.speak(act.statements[idx].text, 'Doğru Yanlış İfadesi', btn);
          });
        });
      }
      draw();
    }

    // 5. FIND ORGAN ON LIVE SVG ANATOMY MODEL
    function mountFindOrgan(ws, act) {
      let feedback = null;
      let solved = false;

      function handlePick(organId) {
        if (organId === act.targetOrganId) {
          solved = true;
          window.VK.Storage.markActivityCompleted(act.id, act.systemId, true);
          feedback = { ok: true, text: '🎉 ' + act.successMsg };
          window.VK.Speech.speakFeedback(act.successMsg, 'Organı Buldun');
        } else {
          window.VK.Storage.recordSystemAnswer(act.systemId, false);
          const picked = window.VK.ORGANS.find(function (o) { return o.id === organId; });
          feedback = { ok: false, text: 'Seçtiğin organ: ' + (picked ? picked.name : 'farklı bir bölge') + '. ' + act.wrongHint };
          window.VK.Speech.speakFeedback(act.wrongHint, 'İpucu');
        }
        draw();
      }

      function draw() {
        const candidateOrgans = window.VK.ORGANS.filter(function (o) {
          return o.systemId === act.filterSystemId || o.id === act.targetOrganId || ['kalp', 'mide', 'akcigerler', 'bobrekler', 'beyin'].includes(o.id);
        });

        ws.innerHTML =
          '<div class="info-kv-item" style="background:var(--color-blue-soft);border-color:rgba(40,120,229,0.3);margin-bottom:16px;">' +
            '<div class="flex-between">' +
              '<span class="info-kv-label" style="color:var(--color-blue-dark);">İpucu</span>' +
              '<button type="button" class="listen-btn" style="padding:5px 10px;font-size:0.8rem;min-height:32px;" id="find-clue-listen">' + window.VK.Icons.speaker(14) + ' İpucunu Dinle</button>' +
            '</div>' +
            '<p style="margin:6px 0 0;font-weight:700;font-size:1rem;">' + act.clue + '</p>' +
          '</div>' +

          '<div class="anatomy-layout" style="grid-template-columns:minmax(0,1fr) minmax(240px,0.85fr);">' +
            '<div class="anatomy-canvas-stage" style="min-height:420px;">' +
              '<div class="anatomy-svg-container" style="max-width:340px;">' +
                window.VK.Anatomy.buildBodySvgMarkup({ selectedId: solved ? act.targetOrganId : '', filterSystem: 'all', quizMode: !solved }) +
              '</div>' +
            '</div>' +
            '<div>' +
              '<div class="info-kv-label" style="margin-bottom:8px;">Klavye / Liste ile Seçim Alternatifi</div>' +
              '<div class="organ-chip-list">' +
                candidateOrgans.map(function (o) {
                  return '<button type="button" class="organ-chip" data-find-chip="' + o.id + '">' +
                    '<span class="pin-num-badge">' + o.pin + '</span> ' + o.name +
                  '</button>';
                }).join('') +
              '</div>' +
              (feedback ? '<div class="feedback-box ' + (feedback.ok ? 'is-correct' : 'is-incorrect') + '" role="status" aria-live="polite">' + feedback.text + '</div>' : '') +
              (solved ? '<div class="mt-16"><button type="button" class="btn btn-primary" id="find-reset-btn">Tekrar Dene</button></div>' : '') +
            '</div>' +
          '</div>';

        document.getElementById('find-clue-listen').addEventListener('click', function (e) {
          window.VK.Speech.speak(act.clue, 'Organı Bul İpucu', e.currentTarget);
        });

        ws.querySelectorAll('.organ-group').forEach(function (g) {
          const oid = g.getAttribute('data-organ-id');
          g.addEventListener('click', function () { handlePick(oid); });
          g.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handlePick(oid);
            }
          });
        });

        ws.querySelectorAll('[data-find-chip]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            handlePick(btn.getAttribute('data-find-chip'));
          });
        });

        const resetBtn = document.getElementById('find-reset-btn');
        if (resetBtn) resetBtn.addEventListener('click', function () { solved = false; feedback = null; draw(); });
      }
      draw();
    }

    if (activeActivityId) renderRunner(activeActivityId);
    else renderHub();
  }

  window.VK.ActivitiesEngine = {
    render: renderActivitiesPage
  };
})();
