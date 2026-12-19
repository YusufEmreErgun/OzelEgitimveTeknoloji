/* ==========================================================================
   Vücudumu Keşfediyorum – Animasyonlu Kamera Yakınlaştırmalı İnsan Anatomisi
   - Organa tıklandığında soldaki tam vücut görseli animasyonla o organa yaklaşır!
   - Organa özel görsel (assets/organs/1.png .. 16.png veya kök dizinde 1.png .. 16.png)
     mevcutsa yakınlaşma ardından yumuşak geçişle detay görseli sahneye gelir.
   - Hem sağ panelde hem sahnede "Tam Vücuda Dön" ve "Detay Görseli / Vücut Konumu"
     geçişleri + hareket azaltma (reduced-motion) uyumu vardır.
   ========================================================================== */

window.VK = window.VK || {};

(function () {
  const IMG_W = 413;
  const IMG_H = 740;

  // Cache for probed custom organ images: { [pin]: resolvedUrl | null }
  const customImageCache = {};

  const SYSTEM_FLOWS = {
    sindirim: {
      color: '#D97706',
      paths: ['M206 105 L206 238 Q222 258 225 279 Q214 312 206 340 Q236 346 245 325']
    },
    solunum: {
      color: '#0D9488',
      paths: ['M206 88 L207 182 L175 208', 'M207 182 L238 208']
    },
    dolasim: {
      color: '#7C3AED',
      paths: ['M216 217 Q190 198 175 208', 'M216 217 Q232 198 238 208', 'M216 217 L207 166 M216 217 L206 385']
    },
    bosaltim: {
      color: '#15803D',
      paths: ['M168 304 Q182 346 200 385', 'M244 304 Q230 346 212 385']
    },
    sinir: {
      color: '#1D4ED8',
      paths: ['M206 48 L206 365']
    },
    'destek-hareket': {
      color: '#2563EB',
      paths: ['M164 245 L174 565', 'M289 246 L240 465']
    }
  };

  function getOrganById(id) {
    return window.VK.ORGANS.find(function (o) { return o.id === id; }) || window.VK.ORGANS[0];
  }

  function getSystemById(id) {
    return window.VK.SYSTEMS.find(function (s) { return s.id === id; });
  }

  function organMatchesFilter(organ, filterSystem) {
    if (!filterSystem || filterSystem === 'all') return true;
    if (organ.systemId === filterSystem) return true;
    if (organ.id === 'pankreas' && filterSystem === 'sindirim') return true;
    return false;
  }

  // Custom organ image resolver (checks explicit manifest first for zero 404s)
  function resolveCustomOrganImage(pin, callback) {
    const explicit = window.VK.CUSTOM_ORGAN_IMAGES && window.VK.CUSTOM_ORGAN_IMAGES[pin];
    if (explicit) {
      if (customImageCache[pin] === explicit) {
        callback(explicit);
        return;
      }
      const img = new Image();
      img.onload = function () {
        customImageCache[pin] = explicit;
        callback(explicit);
      };
      img.onerror = function () {
        customImageCache[pin] = null;
        callback(null);
      };
      img.src = explicit;
      return;
    }
    if (Object.prototype.hasOwnProperty.call(customImageCache, pin)) {
      callback(customImageCache[pin]);
      return;
    }

    const candidates = [
      '../assets/organs/' + pin + '.png',
      '../assets/organs/' + pin + '.webp',
      '../assets/organs/' + pin + '.jpg',
      '../assets/organs/' + pin + '.avif'
    ];

    let idx = 0;
    function tryNext() {
      if (idx >= candidates.length) {
        customImageCache[pin] = null;
        callback(null);
        return;
      }
      const url = candidates[idx++];
      const img = new Image();
      img.onload = function () {
        customImageCache[pin] = url;
        callback(url);
      };
      img.onerror = tryNext;
      img.src = url;
    }
    tryNext();
  }

  function renderMagnifiedLens(organ, customImgUrl) {
    if (customImgUrl) {
      return '<div class="magnified-lens-frame" role="img" aria-label="Özel detay görseli: ' + organ.altText + '">' +
        '<img class="magnified-custom-img" src="' + customImgUrl + '" alt="' + organ.altText + '">' +
      '</div>' +
      '<div class="magnified-lens-caption">' +
        '<span class="badge badge-teal" style="align-self:flex-start;">✨ Bölgeye Özel Detay Görseli</span>' +
        '<strong>' + organ.pin + '. ' + organ.name + '</strong>' +
        '<span>Yüksek çözünürlüklü organ görseli ile ayrıntılı inceleme.</span>' +
      '</div>';
    }

    const z = organ.zoomFocus || { xPct: 50, yPct: 35, scale: 2.8 };
    const frame = 152;
    const imgW = frame * z.scale;
    const imgH = imgW * (IMG_H / IMG_W);
    const rawLeft = (frame / 2) - (z.xPct / 100) * imgW;
    const rawTop = (frame / 2) - (z.yPct / 100) * imgH;
    const left = Math.min(0, Math.max(frame - imgW, rawLeft));
    const top = Math.min(0, Math.max(frame - imgH, rawTop));
    const dotX = Math.max(18, Math.min(frame - 18, left + (z.xPct / 100) * imgW));
    const dotY = Math.max(18, Math.min(frame - 18, top + (z.yPct / 100) * imgH));
    const imgSrc = (window.VK.ANATOMY_IMAGE && window.VK.ANATOMY_IMAGE.src) || '../assets/human-anatomy.png';

    return '<div class="magnified-lens-frame" role="img" aria-label="Büyütülmüş görünüm: ' + organ.altText + '">' +
      '<img class="magnified-lens-img" src="' + imgSrc + '" alt="" style="width:' + imgW.toFixed(1) + 'px;left:' + left.toFixed(1) + 'px;top:' + top.toFixed(1) + 'px;">' +
      '<span class="magnified-lens-dot" style="left:' + dotX.toFixed(1) + 'px;top:' + dotY.toFixed(1) + 'px;margin:-8px 0 0 -8px;" aria-hidden="true"></span>' +
      '<span class="magnified-lens-crosshair" aria-hidden="true"></span>' +
    '</div>' +
    '<div class="magnified-lens-caption">' +
      '<span class="badge badge-blue" style="align-self:flex-start;">🔍 ' + z.scale.toFixed(1) + 'x Yakın İnceleme</span>' +
      '<strong>' + organ.name + '</strong>' +
      '<span>Gerçek anatomi modeli üzerinden büyütülmüş odak bölgesi.</span>' +
    '</div>';
  }

  function buildBodySvgMarkup(options) {
    const opts = options || {};
    const selectedId = opts.selectedId || '';
    const activeFilter = opts.filterSystem || 'all';
    const hideLabels = !!opts.quizMode;
    const showNameTags = !!opts.showNameTags && !hideLabels;
    const compact = !!opts.compact;
    const imgSrc = (window.VK.ANATOMY_IMAGE && window.VK.ANATOMY_IMAGE.src) || '../assets/human-anatomy.png';

    let flowMarkup = '';
    if (activeFilter !== 'all' && SYSTEM_FLOWS[activeFilter] && !hideLabels) {
      const flow = SYSTEM_FLOWS[activeFilter];
      flowMarkup = '<g class="system-flow-layer" aria-hidden="true">' +
        flow.paths.map(function (d) {
          return '<path class="system-flow-path" d="' + d + '" stroke="' + flow.color + '"/>';
        }).join('') +
      '</g>';
    }

    const organsMarkup = window.VK.ORGANS.map(function (o) {
      const matches = organMatchesFilter(o, activeFilter);
      const isSelected = !hideLabels && selectedId === o.id;
      const cls = 'organ-group' +
        (isSelected ? ' is-selected' : '') +
        (activeFilter !== 'all' && matches && !isSelected ? ' is-system-match' : '') +
        (!matches ? ' is-dimmed' : '');

      const ariaLabel = hideLabels
        ? ('Anatomik bölge numara ' + o.pin + ' — seçmek için tıkla veya Enter tuşuna bas')
        : (o.pin + '. ' + o.name + ' (' + o.systemName + ') — yakınlaştır ve ayrıntıları aç');

      const sys = getSystemById(o.systemId);
      const pinColor = isSelected ? '#195BB5' : (sys ? sys.accentHex : '#2878E5');
      const pinRadius = compact ? 13 : 12;

      const zonesSvg = (o.zones || []).map(function (z) {
        const dash = z.dashed ? ' stroke-dasharray="5 3"' : '';
        return '<ellipse class="organ-zone" cx="' + z.cx + '" cy="' + z.cy + '" rx="' + z.rx + '" ry="' + z.ry + '"' + dash + '/>';
      }).join('');

      const leaderLine = (o.targetX && o.targetY)
        ? '<line x1="' + o.pinX + '" y1="' + o.pinY + '" x2="' + o.targetX + '" y2="' + o.targetY + '" stroke="#195BB5" stroke-width="1.8" stroke-dasharray="3 2" aria-hidden="true"/>'
        : '';

      const shortName = o.name.split(' (')[0];
      const onRight = o.pinX >= 206;
      const tagW = Math.max(76, shortName.length * 6.3 + 14);
      const tagX = onRight ? Math.min(IMG_W - tagW - 4, o.pinX + 16) : Math.max(4, o.pinX - tagW - 16);
      const tagY = o.pinY - 10;
      const nameTagSvg = !hideLabels ? '<g class="organ-name-tag" style="display:' + (showNameTags && matches ? 'inline' : 'none') + ';" aria-hidden="true">' +
        '<rect x="' + tagX + '" y="' + tagY + '" width="' + tagW + '" height="20" rx="10" fill="rgba(255,255,255,0.94)" stroke="#195BB5" stroke-width="1.2"/>' +
        '<text x="' + (tagX + tagW / 2) + '" y="' + (tagY + 13.5) + '" text-anchor="middle" font-size="9.5" font-weight="800" fill="#24324A">' + shortName + '</text>' +
      '</g>' : '';

      return '<g class="' + cls + '" data-organ-id="' + o.id + '" tabindex="0" role="button" aria-label="' + ariaLabel + '" aria-pressed="' + String(isSelected) + '">' +
        zonesSvg +
        leaderLine +
        '<g class="organ-pin" aria-hidden="true">' +
          '<circle class="organ-pin-ring" cx="' + o.pinX + '" cy="' + o.pinY + '" r="' + (pinRadius + 3) + '"/>' +
          '<circle class="organ-pin-circle" cx="' + o.pinX + '" cy="' + o.pinY + '" r="' + pinRadius + '" fill="' + pinColor + '" stroke="#FFFFFF" stroke-width="2.4"/>' +
          '<text x="' + o.pinX + '" y="' + (o.pinY + 4) + '" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">' + o.pin + '</text>' +
        '</g>' +
        nameTagSvg +
      '</g>';
    }).join('');

    return '<svg class="anatomy-svg" id="main-anatomy-svg" viewBox="0 0 ' + IMG_W + ' ' + IMG_H + '" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="İskelet, kas ve iç organ sistemlerini gösteren etkileşimli insan anatomisi modeli">' +
      '<image href="' + imgSrc + '" x="0" y="0" width="' + IMG_W + '" height="' + IMG_H + '" preserveAspectRatio="xMidYMid meet"/>' +
      '<g id="anatomy-flow-slot">' + flowMarkup + '</g>' +
      organsMarkup +
    '</svg>';
  }

  function renderExplorer(container, initialOrganId, initialSystemFilter) {
    const startWithAutoFocus = !!initialOrganId;
    let selectedOrganId = initialOrganId || 'beyin';
    let filterSystem = initialSystemFilter || 'all';
    let isFocusedCamera = false;
    let autoFocusEnabled = true;
    let zoomScale = 1;
    let showNameTags = false;
    let showCustomSpotlight = false;
    let activeCustomImgUrl = null;
    let spotlightTimer = null;

    function clearSpotlightTimer() {
      if (spotlightTimer) {
        clearTimeout(spotlightTimer);
        spotlightTimer = null;
      }
    }

    // Build full layout ONCE so the SVG element stays mounted and CSS transform animates smoothly!
    function mountShell() {
      const prefs = window.VK.Storage.getPrefs();
      const progress = window.VK.Storage.getProgress();

      const filterButtonsHtml = '<button type="button" class="filter-pill is-active" data-anat-filter="all" aria-pressed="true">Tümü (16)</button>' +
        window.VK.SYSTEMS.map(function (s) {
          return '<button type="button" class="filter-pill" data-anat-filter="' + s.id + '" aria-pressed="false">' +
            '<span class="system-code-tag">' + s.code + '</span> ' + s.name.replace(' Sistemi', '').replace(' (İç Salgı Bezleri)', '') +
          '</button>';
        }).join('');

      container.innerHTML =
        '<div class="section-header">' +
          '<div>' +
            '<span class="badge badge-blue">Etkileşimli Gerçek İnsan Anatomisi Laboratuvarı</span>' +
            '<h1 class="section-title" style="margin-top:8px;">Vücudumu Keşfet</h1>' +
            '<p class="section-desc">Bir organa veya numaralı noktaya tıkla: kamera animasyonla o bölgeye yaklaşsın, varsa bölgeye özel detay görseli açılsın ve görevlerini sesli dinle.</p>' +
          '</div>' +
          '<div class="badge badge-teal" id="explored-counter-badge">Keşfedilen Organ: ' + progress.exploredOrgans.length + ' / ' + window.VK.ORGANS.length + '</div>' +
        '</div>' +

        '<div class="instruction-banner' + (!prefs.showInstructions ? ' is-hidden' : '') + '" role="region" aria-label="Kullanım yönergesi">' +
          '<div><strong>Animasyonlu Yakınlaştırma:</strong> Herhangi bir organa tıkladığında model o bölgeye odaklanır. <strong>Tam Vücuda Dön</strong> butonuyla veya <strong>Esc</strong> tuşuyla uzaklaşabilirsin.</div>' +
          '<button type="button" class="listen-btn" id="anatomy-guide-listen">' + window.VK.Icons.speaker(16) + ' Yönergeyi Dinle</button>' +
        '</div>' +

        '<div class="anatomy-layout">' +
          /* Left: Persistent Interactive Camera Viewport */
          '<div class="card anatomy-viewport-card">' +
            '<div class="anatomy-toolbar">' +
              '<div class="filter-pills" id="anat-filter-pills" role="group" aria-label="Sistem katmanı filtresi">' + filterButtonsHtml + '</div>' +
              '<div class="flex-row">' +
                '<button type="button" class="btn btn-sm btn-primary" id="toggle-autofocus-btn" aria-pressed="true">🔍 Otomatik Yakınlaştır</button>' +
                '<button type="button" class="btn btn-sm btn-secondary" id="toggle-labels-btn" aria-pressed="false">Organ İsimlerini Göster</button>' +
              '</div>' +
            '</div>' +

            '<div class="anatomy-canvas-stage" id="anatomy-stage">' +
              /* Top-left Camera Controls (shown when zoomed in) */
              '<div class="anatomy-camera-bar is-hidden" id="anatomy-camera-bar">' +
                '<button type="button" class="btn btn-dark btn-sm" id="camera-reset-btn">← Tam Vücuda Dön</button>' +
                '<button type="button" class="btn btn-soft btn-sm" id="toggle-spotlight-btn" hidden>Detay Görselini Aç</button>' +
              '</div>' +

              /* Hover / Keyboard Focus Tooltip */
              '<div class="anatomy-tooltip" id="anatomy-tooltip" role="status" aria-live="polite" hidden></div>' +

              /* Floating Organ Summary Card */
              '<div class="anatomy-callout-card" id="anatomy-callout-card" aria-label="Seçili organ özeti"></div>' +

              /* Persistent Camera-Animated Anatomy SVG Container */
              '<div class="anatomy-svg-container" id="anatomy-svg-wrap">' +
                buildBodySvgMarkup({ selectedId: selectedOrganId, filterSystem: filterSystem, showNameTags: showNameTags }) +
              '</div>' +

              /* Custom Organ Image Animated Overlay (1.png .. 16.png) */
              '<div class="organ-spotlight-overlay" id="organ-spotlight-overlay" aria-hidden="true">' +
                '<div class="organ-spotlight-frame">' +
                  '<img id="organ-spotlight-img" class="organ-spotlight-img" src="" alt="">' +
                '</div>' +
                '<div class="organ-spotlight-caption" id="organ-spotlight-caption"></div>' +
              '</div>' +

              /* Bottom-left Focus Status Pill */
              '<div class="anatomy-focus-badge is-hidden" id="anatomy-focus-badge"></div>' +
            '</div>' +

            '<div class="anatomy-zoom-bar" role="group" aria-label="Görsel yakınlaştırma kontrolleri">' +
              '<div class="zoom-pill">' +
                '<button type="button" class="btn btn-secondary btn-icon" id="zoom-out-btn" aria-label="Modeli uzaklaştır">−</button>' +
                '<span class="zoom-value" id="zoom-value-label" aria-live="polite">100%</span>' +
                '<button type="button" class="btn btn-secondary btn-icon" id="zoom-in-btn" aria-label="Modeli yakınlaştır">+</button>' +
                '<button type="button" class="btn btn-soft btn-sm" id="zoom-reset-btn">Tam Vücut (100%)</button>' +
              '</div>' +
            '</div>' +

            '<div style="margin-top:16px;">' +
              '<h2 style="font-size:0.94rem;margin:0 0 8px;color:var(--text-secondary);">Hızlı ve Klavye Dostu Organ Listesi</h2>' +
              '<div class="organ-chip-list" id="organ-chip-list" role="group" aria-label="Organ seçici listesi"></div>' +
            '</div>' +
          '</div>' +

          /* Right: Dynamic Organ Detail Panel */
          '<aside class="card organ-detail-panel" id="organ-detail-panel" aria-live="polite" aria-label="Seçili organ bilgileri"></aside>' +
        '</div>';

      bindShellEvents();
    }

    function applyCameraTransform() {
      const wrap = document.getElementById('anatomy-svg-wrap');
      const camBar = document.getElementById('anatomy-camera-bar');
      const zLbl = document.getElementById('zoom-value-label');
      const focusBadge = document.getElementById('anatomy-focus-badge');
      const spotlightEl = document.getElementById('organ-spotlight-overlay');
      const toggleSpotBtn = document.getElementById('toggle-spotlight-btn');
      if (!wrap) return;

      const organ = getOrganById(selectedOrganId);

      if (isFocusedCamera) {
        const z = organ.zoomFocus || { xPct: 50, yPct: 35, scale: 2.6 };
        const targetScale = Math.max(1.5, Math.min(3.2, zoomScale > 1.05 ? zoomScale : Math.min(2.65, z.scale * 0.88)));
        zoomScale = targetScale;
        const xPct = (organ.pinX / IMG_W) * 100;
        const yPct = (organ.pinY / IMG_H) * 100;
        const dx = 50 - xPct;
        const dy = 50 - yPct;
        wrap.style.transform = 'scale(' + targetScale.toFixed(2) + ') translate(' + dx.toFixed(2) + '%, ' + dy.toFixed(2) + '%)';

        if (camBar) camBar.classList.remove('is-hidden');
        if (focusBadge) {
          focusBadge.classList.remove('is-hidden');
          focusBadge.textContent = 'Odak: ' + organ.pin + '. ' + organ.name + ' (' + Math.round(targetScale * 100) + '%)';
        }
      } else {
        wrap.style.transform = 'scale(' + zoomScale.toFixed(2) + ') translate(0%, 0%)';
        if (camBar) camBar.classList.toggle('is-hidden', zoomScale <= 1.01);
        if (focusBadge) focusBadge.classList.add('is-hidden');
      }

      if (zLbl) zLbl.textContent = Math.round(zoomScale * 100) + '%';

      // Custom organ image overlay state
      const shouldShowOverlay = isFocusedCamera && showCustomSpotlight && !!activeCustomImgUrl;
      if (spotlightEl) {
        spotlightEl.classList.toggle('is-visible', shouldShowOverlay);
        spotlightEl.setAttribute('aria-hidden', String(!shouldShowOverlay));
      }
      wrap.classList.toggle('is-blurred-behind', shouldShowOverlay);

      if (toggleSpotBtn) {
        if (activeCustomImgUrl && isFocusedCamera) {
          toggleSpotBtn.hidden = false;
          toggleSpotBtn.textContent = showCustomSpotlight ? 'Vücut Konumunu Gör' : 'Detay Görselini Aç';
        } else {
          toggleSpotBtn.hidden = true;
        }
      }
    }

    function syncSvgStates() {
      const flowSlot = document.getElementById('anatomy-flow-slot');
      if (flowSlot) {
        if (filterSystem !== 'all' && SYSTEM_FLOWS[filterSystem]) {
          const flow = SYSTEM_FLOWS[filterSystem];
          flowSlot.innerHTML = '<g class="system-flow-layer" aria-hidden="true">' +
            flow.paths.map(function (d) {
              return '<path class="system-flow-path" d="' + d + '" stroke="' + flow.color + '"/>';
            }).join('') +
          '</g>';
        } else {
          flowSlot.innerHTML = '';
        }
      }

      container.querySelectorAll('#main-anatomy-svg .organ-group').forEach(function (g) {
        const oid = g.getAttribute('data-organ-id');
        const o = getOrganById(oid);
        const matches = organMatchesFilter(o, filterSystem);
        const isSel = oid === selectedOrganId;
        g.classList.toggle('is-selected', isSel);
        g.classList.toggle('is-system-match', filterSystem !== 'all' && matches && !isSel);
        g.classList.toggle('is-dimmed', !matches);
        g.setAttribute('aria-pressed', String(isSel));

        const sys = getSystemById(o.systemId);
        const circle = g.querySelector('.organ-pin-circle');
        if (circle) {
          circle.setAttribute('fill', isSel ? '#195BB5' : (sys ? sys.accentHex : '#2878E5'));
        }
        const tag = g.querySelector('.organ-name-tag');
        if (tag) {
          tag.style.display = (showNameTags && matches) ? 'inline' : 'none';
        }
      });

      // Filter buttons active state
      container.querySelectorAll('[data-anat-filter]').forEach(function (btn) {
        const active = btn.getAttribute('data-anat-filter') === filterSystem;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      const lblBtn = document.getElementById('toggle-labels-btn');
      if (lblBtn) {
        lblBtn.classList.toggle('btn-primary', showNameTags);
        lblBtn.classList.toggle('btn-secondary', !showNameTags);
        lblBtn.setAttribute('aria-pressed', String(showNameTags));
        lblBtn.textContent = showNameTags ? '✓ Organ İsimleri Açık' : 'Organ İsimlerini Göster';
      }

      const afBtn = document.getElementById('toggle-autofocus-btn');
      if (afBtn) {
        afBtn.classList.toggle('btn-primary', autoFocusEnabled);
        afBtn.classList.toggle('btn-secondary', !autoFocusEnabled);
        afBtn.setAttribute('aria-pressed', String(autoFocusEnabled));
        afBtn.textContent = autoFocusEnabled ? '🔍 Otomatik Yakınlaştır' : 'Otomatik Yakınlaştır (Kapalı)';
      }
    }

    function syncChipsAndPanels() {
      const organ = getOrganById(selectedOrganId);
      const sys = getSystemById(organ.systemId);
      const progress = window.VK.Storage.getProgress();
      const organText = window.VK.Levels ? window.VK.Levels.getOrganText(organ) : { primaryFunction: organ.primaryFunction, spokenSummary: organ.spokenSummary };
      const levelMeta = window.VK.Levels ? window.VK.Levels.getMeta() : { label: 'Standart', badgeClass: 'badge-blue' };

      const badge = document.getElementById('explored-counter-badge');
      if (badge) badge.textContent = 'Keşfedilen Organ: ' + progress.exploredOrgans.length + ' / ' + window.VK.ORGANS.length;

      // Floating callout card
      const callout = document.getElementById('anatomy-callout-card');
      if (callout) {
        callout.innerHTML =
          '<div class="anatomy-callout-head">' +
            '<span class="pin-num-badge" style="background:var(--box-prog-border);color:#FFFFFF;">' + organ.pin + '</span>' +
            '<strong style="font-size:0.9rem;">' + organ.name + '</strong>' +
          '</div>' +
          '<p>' + organText.primaryFunction.slice(0, 118) + (organText.primaryFunction.length > 118 ? '…' : '') + '</p>';
      }

      // Quick organ chips with Green (Done) / Orange (Current) / White (Todo) status boxes
      const chipList = document.getElementById('organ-chip-list');
      if (chipList) {
        const visibleOrgans = window.VK.ORGANS.filter(function (o) { return organMatchesFilter(o, filterSystem); });
        chipList.innerHTML = visibleOrgans.map(function (o) {
          const st = window.VK.Storage.getOrganStatus(o.id, selectedOrganId);
          const m = window.VK.Tracker.statusMeta(st);
          return '<button type="button" class="organ-chip ' + m.cls + '" data-chip-organ="' + o.id + '" aria-pressed="' + String(o.id === selectedOrganId) + '" title="' + o.name + ' (' + m.label + ')">' +
            '<span aria-hidden="true">' + m.icon + '</span> ' + o.pin + '. ' + o.name +
          '</button>';
        }).join('');

        chipList.querySelectorAll('[data-chip-organ]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            focusOrgan(btn.getAttribute('data-chip-organ'), autoFocusEnabled);
          });
        });
      }

      // Right Detail Panel (Level-adapted)
      const panel = document.getElementById('organ-detail-panel');
      if (panel) {
        panel.innerHTML =
          '<div class="flex-between">' +
            '<span class="badge badge-' + (sys ? sys.colorToken : 'blue') + ' cb-badge">' +
              '<span class="system-code-tag">' + (sys ? sys.code : 'OR') + '</span> ' + organ.systemName +
            '</span>' +
            '<span class="badge ' + levelMeta.badgeClass + '">' + levelMeta.label + '</span>' +
          '</div>' +

          '<div class="flex-between" style="align-items:flex-start;">' +
            '<h2 style="margin:0;font-size:1.45rem;font-weight:800;">' + organ.pin + '. ' + organ.name + '</h2>' +
            '<button type="button" class="listen-btn" id="organ-listen-btn" aria-label="' + organ.name + ' açıklamasını sesli dinle">' +
              window.VK.Icons.speaker(16) + ' Dinle' +
            '</button>' +
          '</div>' +

          '<div class="magnified-organ-box" id="organ-magnified-slot">' +
            renderMagnifiedLens(organ, activeCustomImgUrl) +
          '</div>' +

          '<div class="info-kv-list">' +
            '<div class="info-kv-item">' +
              '<div class="info-kv-label">Vücuttaki Konumu</div>' +
              '<p class="info-kv-value">' + organ.location + '</p>' +
            '</div>' +
            '<div class="info-kv-item">' +
              '<div class="info-kv-label">Temel Görevi (' + levelMeta.label + ')</div>' +
              '<p class="info-kv-value">' + organText.primaryFunction + '</p>' +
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
          '</div>';

        const listenBtn = document.getElementById('organ-listen-btn');
        if (listenBtn) {
          listenBtn.addEventListener('click', function () {
            window.VK.Speech.speak(
              organ.name + '. ' + organText.spokenSummary + ' Günlük hayattan örnek: ' + organ.dailyLifeExample,
              organ.name,
              listenBtn
            );
          });
        }
        const gotoSys = document.getElementById('organ-goto-system');
        if (gotoSys) gotoSys.addEventListener('click', function () { window.VK.Router.navigate('sistem/' + organ.systemId); });
        const gotoAct = document.getElementById('organ-goto-activity');
        if (gotoAct) gotoAct.addEventListener('click', function () { window.VK.Router.navigate('etkinlikler/' + organ.systemId); });
      }
    }

    function focusOrgan(organId, shouldZoom) {
      clearSpotlightTimer();
      selectedOrganId = organId;
      window.VK.Storage.markOrganExplored(organId);
      const organ = getOrganById(organId);
      window.VK.Storage.setLastVisited('kesfet/' + organ.id, 'Anatomi Keşfi: ' + organ.name);
      showCustomSpotlight = false;
      activeCustomImgUrl = null;

      if (shouldZoom) {
        isFocusedCamera = true;
        const z = organ.zoomFocus || { scale: 2.6 };
        zoomScale = Math.min(2.65, z.scale * 0.88);
      }

      syncSvgStates();
      syncChipsAndPanels();
      applyCameraTransform();

      // Check if a custom organ image (e.g. assets/organs/1.png or 1.png) exists for this organ
      resolveCustomOrganImage(organ.pin, function (resolvedUrl) {
        if (selectedOrganId !== organId) return; // User clicked another organ while loading
        activeCustomImgUrl = resolvedUrl;

        // Update right-side panel magnified lens with custom image if available
        const magSlot = document.getElementById('organ-magnified-slot');
        if (magSlot && resolvedUrl) {
          magSlot.innerHTML = renderMagnifiedLens(organ, resolvedUrl);
        }

        // If zoomed in and custom image exists, smoothly reveal it after camera glide!
        if (resolvedUrl && isFocusedCamera) {
          const spotImg = document.getElementById('organ-spotlight-img');
          const spotCap = document.getElementById('organ-spotlight-caption');
          if (spotImg) {
            spotImg.src = resolvedUrl;
            spotImg.alt = organ.altText;
          }
          if (spotCap) {
            spotCap.textContent = organ.pin + '. ' + organ.name + ' — Ayrıntılı Anatomi Görünümü';
          }
          const delay = window.VK.Storage.getPrefs().reducedMotion ? 0 : 440;
          spotlightTimer = setTimeout(function () {
            if (selectedOrganId !== organId || !isFocusedCamera) return;
            showCustomSpotlight = true;
            applyCameraTransform();
          }, delay);
        } else {
          applyCameraTransform();
        }
      });
    }

    function resetCameraToFullBody() {
      clearSpotlightTimer();
      isFocusedCamera = false;
      showCustomSpotlight = false;
      zoomScale = 1;
      applyCameraTransform();
    }

    function bindShellEvents() {
      const tooltip = document.getElementById('anatomy-tooltip');

      container.querySelectorAll('#main-anatomy-svg .organ-group').forEach(function (g) {
        const oid = g.getAttribute('data-organ-id');
        const o = getOrganById(oid);

        function showTip() {
          if (!tooltip) return;
          tooltip.hidden = false;
          tooltip.innerHTML = '<strong>' + o.pin + '. ' + o.name + '</strong><span>' + o.systemName + ' — yaklaşmak için tıkla</span>';
        }
        function hideTip() {
          if (tooltip) tooltip.hidden = true;
        }

        g.addEventListener('click', function () {
          focusOrgan(oid, autoFocusEnabled);
        });
        g.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            focusOrgan(oid, autoFocusEnabled);
          }
        });
        g.addEventListener('mouseenter', showTip);
        g.addEventListener('mouseleave', hideTip);
        g.addEventListener('focus', showTip);
        g.addEventListener('blur', hideTip);
      });

      container.querySelectorAll('[data-anat-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          filterSystem = btn.getAttribute('data-anat-filter');
          if (filterSystem === 'all') {
            resetCameraToFullBody();
            syncSvgStates();
            syncChipsAndPanels();
          } else {
            const firstMatch = window.VK.ORGANS.find(function (o) { return organMatchesFilter(o, filterSystem); });
            if (firstMatch) {
              focusOrgan(firstMatch.id, false);
              resetCameraToFullBody();
            } else {
              syncSvgStates();
              syncChipsAndPanels();
            }
          }
        });
      });

      const afBtn = document.getElementById('toggle-autofocus-btn');
      if (afBtn) {
        afBtn.addEventListener('click', function () {
          autoFocusEnabled = !autoFocusEnabled;
          if (!autoFocusEnabled) resetCameraToFullBody();
          syncSvgStates();
        });
      }

      const lblBtn = document.getElementById('toggle-labels-btn');
      if (lblBtn) {
        lblBtn.addEventListener('click', function () {
          showNameTags = !showNameTags;
          syncSvgStates();
        });
      }

      const camReset = document.getElementById('camera-reset-btn');
      if (camReset) camReset.addEventListener('click', resetCameraToFullBody);

      const toggleSpot = document.getElementById('toggle-spotlight-btn');
      if (toggleSpot) {
        toggleSpot.addEventListener('click', function () {
          showCustomSpotlight = !showCustomSpotlight;
          applyCameraTransform();
        });
      }

      const zIn = document.getElementById('zoom-in-btn');
      const zOut = document.getElementById('zoom-out-btn');
      const zReset = document.getElementById('zoom-reset-btn');

      if (zIn) {
        zIn.addEventListener('click', function () {
          showCustomSpotlight = false;
          zoomScale = Math.min(3.2, Number((zoomScale + 0.35).toFixed(2)));
          if (zoomScale > 1.05 && autoFocusEnabled) isFocusedCamera = true;
          applyCameraTransform();
        });
      }
      if (zOut) {
        zOut.addEventListener('click', function () {
          showCustomSpotlight = false;
          zoomScale = Math.max(0.85, Number((zoomScale - 0.35).toFixed(2)));
          if (zoomScale <= 1.05) isFocusedCamera = false;
          applyCameraTransform();
        });
      }
      if (zReset) zReset.addEventListener('click', resetCameraToFullBody);

      const guideBtn = document.getElementById('anatomy-guide-listen');
      if (guideBtn) {
        guideBtn.addEventListener('click', function () {
          window.VK.Speech.speak(
            'Vücudumu Keşfet ekranındasın. İnsan anatomisi modelindeki herhangi bir organa tıkladığında kamera yumuşak bir animasyonla o organa yaklaşır. Tam Vücuda Dön butonuyla yeniden tüm vücudu görebilirsin.',
            'Anatomi Keşif Yönergesi',
            guideBtn
          );
        });
      }

      function onEscZoomOut(e) {
        if (!document.getElementById('anatomy-svg-wrap')) {
          document.removeEventListener('keydown', onEscZoomOut);
          return;
        }
        if (e.key === 'Escape' && (isFocusedCamera || zoomScale > 1.05)) {
          resetCameraToFullBody();
        }
      }
      document.addEventListener('keydown', onEscZoomOut);
    }

    mountShell();
    focusOrgan(selectedOrganId, false);
    if (startWithAutoFocus && autoFocusEnabled) {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          focusOrgan(selectedOrganId, true);
        });
      });
    }
  }

  window.VK.Anatomy = {
    buildBodySvgMarkup: buildBodySvgMarkup,
    renderMagnifiedLens: renderMagnifiedLens,
    renderExplorer: renderExplorer
  };
})();
