/* ==========================================================================
   Vücudumu Keşfediyorum (Sürüm 1) – Etkileşimli Çok Katmanlı Vektör SVG Modeli
   İlk Sürüm: Saf Vektör SVG İnsan Silüeti, Organ Şekilleri ve Temel Yakınlaştırma
   ========================================================================== */

window.VK = window.VK || {};

(function () {
  function getOrganById(id) {
    return window.VK.ORGANS.find(function (o) { return o.id === id; }) || window.VK.ORGANS[0];
  }

  function getSystemById(id) {
    return window.VK.SYSTEMS.find(function (s) { return s.id === id; });
  }

  function buildBodySvgMarkup(options) {
    const selectedId = options.selectedId || 'kalp';
    const activeFilter = options.filterSystem || 'all';
    const hideLabels = !!options.quizMode;

    function organAttrs(organId) {
      const o = getOrganById(organId);
      const matchesFilter = activeFilter === 'all' || o.systemId === activeFilter || (organId === 'pankreas' && activeFilter === 'sindirim');
      const isSelected = !hideLabels && selectedId === organId;
      const cls = 'organ-group' + (isSelected ? ' is-selected' : '') + (!matchesFilter ? ' is-dimmed' : '');
      const label = hideLabels
        ? ('Anatomik bölge numara ' + o.pin + ' — seçmek için tıkla veya Enter tuşuna bas')
        : (o.pin + '. ' + o.name + ' (' + o.systemName + ') — ayrıntıları aç');
      return 'class="' + cls + '" data-organ-id="' + organId + '" tabindex="0" role="button" aria-label="' + label + '" aria-pressed="' + String(isSelected) + '"';
    }

    function pinMarkup(organId) {
      const o = getOrganById(organId);
      const isSelected = !hideLabels && selectedId === organId;
      const fill = isSelected ? '#195BB5' : '#2878E5';
      return '<g class="organ-pin" aria-hidden="true">' +
        '<circle cx="' + o.pinX + '" cy="' + o.pinY + '" r="11" fill="' + fill + '" stroke="#FFFFFF" stroke-width="2.2"/>' +
        '<text x="' + o.pinX + '" y="' + (o.pinY + 3.8) + '" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="800">' + o.pin + '</text>' +
        '</g>';
    }

    return '<svg class="anatomy-svg" viewBox="0 0 420 560" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="Etkileşimli insan vücudu anatomi modeli (Sürüm 1)">' +
      '<defs>' +
        '<linearGradient id="bodySilhouette" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#E6EEF9"/>' +
          '<stop offset="100%" stop-color="#D5E3F5"/>' +
        '</linearGradient>' +
        '<linearGradient id="lungGrad" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#5CE1D8"/>' +
          '<stop offset="100%" stop-color="#21B8B0"/>' +
        '</linearGradient>' +
        '<linearGradient id="heartGrad" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#F43F5E"/>' +
          '<stop offset="100%" stop-color="#9F1239"/>' +
        '</linearGradient>' +
        '<linearGradient id="liverGrad" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#D97757"/>' +
          '<stop offset="100%" stop-color="#A84A2C"/>' +
        '</linearGradient>' +
        '<linearGradient id="stomachGrad" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#FFC266"/>' +
          '<stop offset="100%" stop-color="#EB8A1F"/>' +
        '</linearGradient>' +
      '</defs>' +

      '<g aria-hidden="true">' +
        '<ellipse cx="210" cy="64" rx="44" ry="50" fill="url(#bodySilhouette)" stroke="#9BB4D6" stroke-width="2.2"/>' +
        '<rect x="190" y="108" width="40" height="32" rx="10" fill="url(#bodySilhouette)" stroke="#9BB4D6" stroke-width="2"/>' +
        '<path d="M126 144C144 134 176 132 210 132C244 132 276 134 294 144C312 154 322 174 324 202L338 340C339 354 326 364 314 360L298 354L290 236L284 420C284 446 270 462 252 468L258 544C258 552 246 556 234 556H222C216 556 213 548 213 538L210 464L207 538C207 548 204 556 198 556H186C174 556 162 552 162 544L168 468C150 462 136 446 136 420L130 236L122 354L106 360C94 364 81 354 82 340L96 202C98 174 108 154 126 144Z" fill="url(#bodySilhouette)" stroke="#9BB4D6" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M150 176C168 170 190 170 210 172C230 170 252 170 270 176M148 198C168 192 190 192 210 194C230 192 252 192 272 198M152 220C170 215 190 215 210 217C230 215 250 215 268 220" stroke="#B6CBE6" stroke-width="2" stroke-linecap="round" fill="none"/>' +
      '</g>' +

      '<g ' + organAttrs('iskelet-kemik') + '>' +
        '<path class="organ-shape" d="M116 176L106 250L100 326" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round"/>' +
        '<path class="organ-shape" d="M116 176L106 250L100 326" stroke="#2878E5" stroke-width="2.2" stroke-dasharray="6 4" stroke-linecap="round"/>' +
        '<circle class="organ-shape" cx="106" cy="250" r="8" fill="#FFFFFF" stroke="#2878E5" stroke-width="2"/>' +
        '<path class="organ-shape" d="M180 468L178 538" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>' +
        '<path class="organ-shape" d="M180 468L178 538" stroke="#2878E5" stroke-width="2" stroke-linecap="round"/>' +
        pinMarkup('iskelet-kemik') +
      '</g>' +

      '<g ' + organAttrs('kaslar') + '>' +
        '<path class="organ-shape" d="M300 178C316 196 322 232 316 266C312 286 300 296 296 276C292 248 290 208 300 178Z" fill="#EF6C6C" stroke="#A52222" stroke-width="1.8"/>' +
        '<path d="M303 196C308 218 308 244 304 266" stroke="#FEE2E2" stroke-width="2" stroke-linecap="round" aria-hidden="true"/>' +
        '<path class="organ-shape" d="M242 468C252 490 252 520 242 540C234 522 234 490 242 468Z" fill="#EF6C6C" stroke="#A52222" stroke-width="1.6"/>' +
        pinMarkup('kaslar') +
      '</g>' +

      '<g ' + organAttrs('beyin') + '>' +
        '<path class="organ-shape" d="M178 50C178 30 192 20 210 20C228 20 242 30 242 50C242 62 232 68 220 68H200C188 68 178 62 178 50Z" fill="#4A90E2" stroke="#1752A3" stroke-width="2"/>' +
        '<path d="M190 40C196 34 204 38 206 46M214 38C222 34 230 40 228 48M210 24V64" stroke="#EBF3FE" stroke-width="2" stroke-linecap="round" fill="none" aria-hidden="true"/>' +
        pinMarkup('beyin') +
      '</g>' +

      '<g ' + organAttrs('goz-duyu') + '>' +
        '<ellipse class="organ-shape" cx="195" cy="74" rx="8" ry="5" fill="#FFFFFF" stroke="#117570" stroke-width="1.8"/>' +
        '<circle cx="195" cy="74" r="3" fill="#21B8B0" aria-hidden="true"/>' +
        '<ellipse class="organ-shape" cx="225" cy="74" rx="8" ry="5" fill="#FFFFFF" stroke="#117570" stroke-width="1.8"/>' +
        '<circle cx="225" cy="74" r="3" fill="#21B8B0" aria-hidden="true"/>' +
        '<path class="organ-shape" d="M210 78V88M204 96C208 99 212 99 216 96" stroke="#117570" stroke-width="2" stroke-linecap="round" fill="none"/>' +
        pinMarkup('goz-duyu') +
      '</g>' +

      '<g ' + organAttrs('soluk-borusu') + '>' +
        '<rect class="organ-shape" x="203" y="128" width="14" height="46" rx="6" fill="#A5F3FC" stroke="#117570" stroke-width="1.8"/>' +
        '<path d="M204 138H216M204 146H216M204 154H216M204 162H216" stroke="#117570" stroke-width="1.6" aria-hidden="true"/>' +
        pinMarkup('soluk-borusu') +
      '</g>' +

      '<g ' + organAttrs('tiroit') + '>' +
        '<path class="organ-shape" d="M196 116C191 117 190 126 194 131C198 135 204 132 210 130C216 132 222 135 226 131C230 126 229 117 224 116C219 115 215 121 210 121C205 121 201 115 196 116Z" fill="#8965D8" stroke="#5C3CA8" stroke-width="1.8"/>' +
        pinMarkup('tiroit') +
      '</g>' +

      '<g ' + organAttrs('akcigerler') + '>' +
        '<path class="organ-shape" d="M198 164C174 166 152 186 150 220C149 238 162 246 180 242C194 239 200 226 200 210V170C200 166 199 164 198 164Z" fill="url(#lungGrad)" stroke="#117570" stroke-width="2"/>' +
        '<path class="organ-shape" d="M222 164C246 166 268 186 270 220C271 238 258 246 240 242C226 239 220 226 220 210V170C220 166 221 164 222 164Z" fill="url(#lungGrad)" stroke="#117570" stroke-width="2"/>' +
        pinMarkup('akcigerler') +
      '</g>' +

      '<g ' + organAttrs('kalp') + '>' +
        '<path class="organ-shape" d="M214 234C214 234 192 218 192 200C192 189 200 184 207 184C212 184 215 187 217 190C219 187 222 184 227 184C234 184 242 189 242 200C242 218 214 234 214 234Z" fill="url(#heartGrad)" stroke="#7F1D1D" stroke-width="2"/>' +
        pinMarkup('kalp') +
      '</g>' +

      '<g ' + organAttrs('karaciger') + '>' +
        '<path class="organ-shape" d="M156 254C166 244 202 244 216 254C220 264 204 278 186 284C168 290 152 280 156 254Z" fill="url(#liverGrad)" stroke="#7C2D12" stroke-width="2"/>' +
        pinMarkup('karaciger') +
      '</g>' +

      '<g ' + organAttrs('mide') + '>' +
        '<path class="organ-shape" d="M218 252C236 248 258 258 260 276C262 294 246 306 228 302C216 300 210 290 214 278C218 266 210 256 218 252Z" fill="url(#stomachGrad)" stroke="#A65800" stroke-width="2"/>' +
        pinMarkup('mide') +
      '</g>' +

      '<g ' + organAttrs('pankreas') + '>' +
        '<path class="organ-shape" d="M196 300C210 294 236 296 248 304C244 312 222 316 204 312C194 310 190 304 196 300Z" fill="#C4B5FD" stroke="#5C3CA8" stroke-width="1.8"/>' +
        pinMarkup('pankreas') +
      '</g>' +

      '<g ' + organAttrs('bobrekler') + '>' +
        '<path class="organ-shape" d="M174 304C162 304 156 314 156 326C156 338 162 346 172 346C178 346 180 340 178 332C176 326 179 322 179 314C179 308 177 304 174 304Z" fill="#35B879" stroke="#1A7A4B" stroke-width="2"/>' +
        '<path class="organ-shape" d="M246 304C258 304 264 314 264 326C264 338 258 346 248 346C242 346 240 340 242 332C244 326 241 322 241 314C241 308 243 304 246 304Z" fill="#35B879" stroke="#1A7A4B" stroke-width="2"/>' +
        '<path d="M176 334C186 352 194 378 200 398M244 334C234 352 226 378 220 398" stroke="#1A7A4B" stroke-width="2.2" stroke-dasharray="3 2" fill="none" aria-hidden="true"/>' +
        pinMarkup('bobrekler') +
      '</g>' +

      '<g ' + organAttrs('kalin-bagirsak') + '>' +
        '<path class="organ-shape" d="M168 384V334C168 324 176 320 186 320H234C244 320 252 324 252 334V384" fill="none" stroke="#E08E5A" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M168 384V334C168 324 176 320 186 320H234C244 320 252 324 252 334V384" fill="none" stroke="#9A4E1F" stroke-width="1.8" stroke-dasharray="8 6" aria-hidden="true"/>' +
        pinMarkup('kalin-bagirsak') +
      '</g>' +

      '<g ' + organAttrs('ince-bagirsak') + '>' +
        '<path class="organ-shape" d="M184 338H236C240 338 240 348 232 348H188C180 348 180 358 188 358H232C240 358 240 368 232 368H188C180 368 180 378 190 378H228" fill="none" stroke="#FBBF77" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M184 338H236C240 338 240 348 232 348H188C180 348 180 358 188 358H232C240 358 240 368 232 368H188C180 368 180 378 190 378H228" fill="none" stroke="#B45309" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"/>' +
        pinMarkup('ince-bagirsak') +
      '</g>' +

      '<g ' + organAttrs('idrar-kesesi') + '>' +
        '<ellipse class="organ-shape" cx="210" cy="404" rx="22" ry="15" fill="#6EE7B7" stroke="#1A7A4B" stroke-width="2"/>' +
        pinMarkup('idrar-kesesi') +
      '</g>' +

      '<g ' + organAttrs('ureme-yapilari') + '>' +
        '<rect class="organ-shape" x="184" y="426" width="52" height="24" rx="12" fill="#E9F9F1" stroke="#1A7A4B" stroke-width="1.8" stroke-dasharray="4 2"/>' +
        pinMarkup('ureme-yapilari') +
      '</g>' +
      '</svg>';
  }

  function renderExplorer(container, initialOrganId, initialSystemFilter) {
    let selectedOrganId = initialOrganId || 'mide';
    let filterSystem = initialSystemFilter || 'all';
    let zoomPercent = 100;

    function render() {
      const organ = getOrganById(selectedOrganId);
      const sys = getSystemById(organ.systemId);
      const prefs = window.VK.Storage.getPrefs();
      const progress = window.VK.Storage.getProgress();

      const filterButtonsHtml = '<button type="button" class="filter-pill' + (filterSystem === 'all' ? ' is-active' : '') + '" data-anat-filter="all" aria-pressed="' + String(filterSystem === 'all') + '">Tümü (16)</button>' +
        window.VK.SYSTEMS.map(function (s) {
          const active = filterSystem === s.id;
          return '<button type="button" class="filter-pill' + (active ? ' is-active' : '') + '" data-anat-filter="' + s.id + '" aria-pressed="' + String(active) + '">' +
            '<span class="system-code-tag">' + s.code + '</span> ' + s.name.replace(' Sistemi', '').replace(' (İç Salgı Bezleri)', '') +
            '</button>';
        }).join('');

      const visibleOrgans = window.VK.ORGANS.filter(function (o) {
        return filterSystem === 'all' || o.systemId === filterSystem || (o.id === 'pankreas' && filterSystem === 'sindirim');
      });

      const organChipsHtml = visibleOrgans.map(function (o) {
        const isSel = o.id === selectedOrganId;
        const explored = progress.exploredOrgans.includes(o.id);
        return '<button type="button" class="organ-chip' + (isSel ? ' is-selected' : '') + '" data-chip-organ="' + o.id + '" aria-pressed="' + String(isSel) + '">' +
          '<span class="pin-num-badge">' + o.pin + '</span> ' + o.name + (explored ? ' ✓' : '') +
          '</button>';
      }).join('');

      container.innerHTML =
        '<div class="section-header">' +
          '<div>' +
            '<span class="badge badge-blue">Sürüm 1 • Vektör SVG Anatomi Modeli</span>' +
            '<h1 class="section-title" style="margin-top:8px;">Vücudumu Keşfet</h1>' +
            '<p class="section-desc">İnsan vücudu vektör modelindeki organlara veya numaralı noktalara tıkla; konumunu, görevini, günlük yaşam örneğini incele ve sesli dinle.</p>' +
          '</div>' +
          '<div class="badge badge-teal">Keşfedilen Organ: ' + progress.exploredOrgans.length + ' / ' + window.VK.ORGANS.length + '</div>' +
        '</div>' +

        '<div class="instruction-banner' + (!prefs.showInstructions ? ' is-hidden' : '') + '" role="region" aria-label="Kullanım yönergesi">' +
          '<div><strong>Nasıl kullanılır?</strong> Model üzerindeki organlara fareyle tıklayabilir, klavyede <strong>Tab</strong> ve <strong>Enter</strong> tuşlarını kullanabilir ya da alttaki numaralı organ listesini seçebilirsin.</div>' +
          '<button type="button" class="listen-btn" id="anatomy-guide-listen">' + window.VK.Icons.speaker(16) + ' Yönergeyi Dinle</button>' +
        '</div>' +

        '<div class="anatomy-layout">' +
          '<div class="card anatomy-viewport-card">' +
            '<div class="anatomy-toolbar">' +
              '<div class="filter-pills" role="group" aria-label="Sistem katmanı filtresi">' + filterButtonsHtml + '</div>' +
            '</div>' +

            '<div class="anatomy-canvas-stage" id="anatomy-stage" style="height:auto;min-height:560px;overflow:auto;">' +
              '<div class="anatomy-tooltip" id="anatomy-tooltip" role="status" aria-live="polite" hidden></div>' +
              '<div class="anatomy-svg-container" id="anatomy-svg-wrap" style="height:auto;width:100%;max-width:440px;aspect-ratio:auto;transform-origin:center top;transform:scale(' + (zoomPercent / 100) + ');">' +
                buildBodySvgMarkup({ selectedId: selectedOrganId, filterSystem: filterSystem }) +
              '</div>' +
            '</div>' +

            '<div class="anatomy-zoom-bar" role="group" aria-label="Görsel yakınlaştırma kontrolleri">' +
              '<div class="zoom-pill">' +
                '<button type="button" class="btn btn-secondary btn-icon" id="zoom-out-btn" aria-label="Modeli uzaklaştır">−</button>' +
                '<span class="zoom-value" id="zoom-value-label" aria-live="polite">' + zoomPercent + '%</span>' +
                '<button type="button" class="btn btn-secondary btn-icon" id="zoom-in-btn" aria-label="Modeli yakınlaştır">+</button>' +
                '<button type="button" class="btn btn-soft btn-sm" id="zoom-reset-btn">Sıfırla</button>' +
              '</div>' +
            '</div>' +

            '<div style="margin-top:16px;">' +
              '<h2 style="font-size:0.94rem;margin:0 0 8px;color:var(--text-secondary);">Hızlı ve Klavye Dostu Organ Listesi</h2>' +
              '<div class="organ-chip-list" role="group" aria-label="Organ seçici listesi">' + organChipsHtml + '</div>' +
            '</div>' +
          '</div>' +

          '<aside class="card organ-detail-panel" id="organ-detail-panel" aria-live="polite" aria-label="Seçili organ bilgileri">' +
            '<div class="flex-between">' +
              '<span class="badge badge-' + (sys ? sys.colorToken : 'blue') + ' cb-badge">' +
                '<span class="system-code-tag">' + (sys ? sys.code : 'OR') + '</span> ' + organ.systemName +
              '</span>' +
              '<span class="badge badge-neutral">No: ' + organ.pin + '</span>' +
            '</div>' +

            '<div class="flex-between" style="align-items:flex-start;">' +
              '<h2 style="margin:0;font-size:1.45rem;font-weight:800;">' + organ.name + '</h2>' +
              '<button type="button" class="listen-btn" id="organ-listen-btn" aria-label="' + organ.name + ' açıklamasını sesli dinle">' +
                window.VK.Icons.speaker(16) + ' Dinle' +
              '</button>' +
            '</div>' +

            '<div class="magnified-organ-box">' +
              window.VK.Icons.magnifiedOrganSvg(organ.id, organ.altText) +
            '</div>' +

            '<div class="info-kv-list">' +
              '<div class="info-kv-item">' +
                '<div class="info-kv-label">Vücuttaki Konumu</div>' +
                '<p class="info-kv-value">' + organ.location + '</p>' +
              '</div>' +
              '<div class="info-kv-item">' +
                '<div class="info-kv-label">Temel Görevi</div>' +
                '<p class="info-kv-value">' + organ.primaryFunction + '</p>' +
              '</div>' +
              '<div class="info-kv-item">' +
                '<div class="info-kv-label">Günlük Hayattan Örnek</div>' +
                '<p class="info-kv-value">' + organ.dailyLifeExample + '</p>' +
              '</div>' +
            '</div>' +

            '<div class="flex-row" style="margin-top:4px;">' +
              '<button type="button" class="btn btn-primary" style="flex:1;" id="organ-goto-system">' +
                'Sistemi İncele ' + window.VK.Icons.arrowRight(16) +
              '</button>' +
              '<button type="button" class="btn btn-secondary" id="organ-goto-activity">Etkinlik Yap</button>' +
            '</div>' +
          '</aside>' +
        '</div>';

      bindEvents();
    }

    function selectOrgan(id) {
      selectedOrganId = id;
      window.VK.Storage.markOrganExplored(id);
      render();
    }

    function bindEvents() {
      const tooltip = document.getElementById('anatomy-tooltip');
      container.querySelectorAll('.organ-group').forEach(function (g) {
        const oid = g.getAttribute('data-organ-id');
        const o = getOrganById(oid);
        function showTip() {
          if (!tooltip) return;
          tooltip.hidden = false;
          tooltip.innerHTML = '<strong>' + o.pin + '. ' + o.name + '</strong><span>' + o.systemName + ' — incelemek için tıkla</span>';
        }
        function hideTip() { if (tooltip) tooltip.hidden = true; }
        g.addEventListener('click', function () { selectOrgan(oid); });
        g.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectOrgan(oid); }
        });
        g.addEventListener('mouseenter', showTip);
        g.addEventListener('mouseleave', hideTip);
        g.addEventListener('focus', showTip);
        g.addEventListener('blur', hideTip);
      });

      container.querySelectorAll('[data-chip-organ]').forEach(function (btn) {
        btn.addEventListener('click', function () { selectOrgan(btn.getAttribute('data-chip-organ')); });
      });

      container.querySelectorAll('[data-anat-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          filterSystem = btn.getAttribute('data-anat-filter');
          if (filterSystem !== 'all') {
            const firstMatch = window.VK.ORGANS.find(function (o) {
              return o.systemId === filterSystem || (o.id === 'pankreas' && filterSystem === 'sindirim');
            });
            if (firstMatch) selectedOrganId = firstMatch.id;
          }
          render();
        });
      });

      const zIn = document.getElementById('zoom-in-btn');
      const zOut = document.getElementById('zoom-out-btn');
      const zReset = document.getElementById('zoom-reset-btn');
      const zWrap = document.getElementById('anatomy-svg-wrap');
      const zLbl = document.getElementById('zoom-value-label');
      function updateZoom(val) {
        zoomPercent = Math.max(75, Math.min(200, val));
        if (zWrap) zWrap.style.transform = 'scale(' + (zoomPercent / 100) + ')';
        if (zLbl) zLbl.textContent = zoomPercent + '%';
      }
      if (zIn) zIn.addEventListener('click', function () { updateZoom(zoomPercent + 25); });
      if (zOut) zOut.addEventListener('click', function () { updateZoom(zoomPercent - 25); });
      if (zReset) zReset.addEventListener('click', function () { updateZoom(100); });

      const listenBtn = document.getElementById('organ-listen-btn');
      if (listenBtn) {
        listenBtn.addEventListener('click', function () {
          const o = getOrganById(selectedOrganId);
          window.VK.Speech.speak(o.name + '. ' + o.spokenSummary + ' Günlük hayattan örnek: ' + o.dailyLifeExample, o.name, listenBtn);
        });
      }

      const guideBtn = document.getElementById('anatomy-guide-listen');
      if (guideBtn) {
        guideBtn.addEventListener('click', function () {
          window.VK.Speech.speak(
            'Vücudumu Keşfet ekranındasın. İnsan vücudu modelindeki organlara veya numaralı noktalara tıklayarak o organın konumunu, görevini ve günlük yaşam örneğini öğrenebilirsin.',
            'Anatomi Keşif Yönergesi',
            guideBtn
          );
        });
      }

      const gotoSys = document.getElementById('organ-goto-system');
      if (gotoSys) gotoSys.addEventListener('click', function () { window.VK.Router.navigate('sistem/' + getOrganById(selectedOrganId).systemId); });

      const gotoAct = document.getElementById('organ-goto-activity');
      if (gotoAct) gotoAct.addEventListener('click', function () { window.VK.Router.navigate('etkinlikler/' + getOrganById(selectedOrganId).systemId); });
    }

    window.VK.Storage.markOrganExplored(selectedOrganId);
    render();
  }

  window.VK.Anatomy = {
    buildBodySvgMarkup: buildBodySvgMarkup,
    renderExplorer: renderExplorer
  };
})();
