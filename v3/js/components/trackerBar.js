/* ==========================================================================
   Vücudumu Keşfediyorum (Sürüm 3) – Sürekli Görünür Konum & Durum Kutucuğu Şeridi
   Yeşil (✓ Tamamlandı) • Turuncu (▶ Devam Ediyor) • Beyaz (○ Yapılmadı)
   ========================================================================== */

window.VK = window.VK || {};

(function () {
  function statusMeta(status) {
    if (status === 'done') return { cls: 'status-box-done', icon: '✓', label: 'Tamamlandı' };
    if (status === 'in_progress') return { cls: 'status-box-progress', icon: '▶', label: 'Devam Ediyor' };
    return { cls: 'status-box-todo', icon: '○', label: 'Yapılmadı' };
  }

  function renderTrackerBar(routeInfo) {
    const slot = document.getElementById('orientation-strip-slot');
    if (!slot) return;

    const currentLevel = window.VK.Levels.getLevel();
    const route = routeInfo || { page: 'ana-sayfa', sub: '' };

    // Build clear "Şu an buradasın" breadcrumb
    let crumbs = ['Ana Sayfa'];
    if (route.page === 'kesfet') {
      crumbs.push('Vücudumu Keşfet');
      if (route.sub) {
        const org = window.VK.ORGANS.find(function (o) { return o.id === route.sub; });
        if (org) crumbs.push(org.pin + '. ' + org.name);
      }
    } else if (route.page === 'sistem') {
      const sys = window.VK.SYSTEMS.find(function (s) { return s.id === route.sub; });
      crumbs.push('Sistemler');
      if (sys) crumbs.push(sys.name);
    } else if (route.page === 'etkinlikler') {
      crumbs.push('Öğrenme Etkinlikleri');
      if (route.sub) {
        const sys = window.VK.SYSTEMS.find(function (s) { return s.id === route.sub; });
        if (sys) crumbs.push(sys.name);
      }
    } else if (route.page === 'test') {
      crumbs.push('Bilgi Testi');
    } else if (route.page === 'rapor') {
      crumbs.push('Öğrenme Raporum');
    }

    const breadcrumbHtml = crumbs.map(function (c, i) {
      return (i > 0 ? '<span class="where-am-i-sep" aria-hidden="true">›</span>' : '') + '<span>' + c + '</span>';
    }).join('');

    const levelButtonsHtml = window.VK.Levels.ALL.map(function (lv) {
      const active = lv.id === currentLevel;
      return '<button type="button" class="level-pill-btn" data-set-level="' + lv.id + '" aria-pressed="' + String(active) + '">' + lv.label + '</button>';
    }).join('');

    // 9 System Color-Coded Boxes (Yeşil / Turuncu / Beyaz)
    const sysBoxesHtml = window.VK.SYSTEMS.map(function (sys, idx) {
      let status = window.VK.Storage.getSystemStatus(sys.id);
      const isHere = route.page === 'sistem' && route.sub === sys.id;
      if (isHere && status !== 'done') status = 'in_progress';
      const meta = statusMeta(status);
      const shortTitle = sys.name.replace(' Sistemi', '').replace(' (İç Salgı Bezleri)', '');
      return '<button type="button" class="mini-status-box ' + meta.cls + (isHere ? ' is-current-route' : '') + '" data-strip-sys="' + sys.id + '" title="' + sys.name + ' — ' + meta.label + '" aria-label="' + (idx + 1) + '. ' + sys.name + ' (' + meta.label + ')">' +
        '<span aria-hidden="true">' + meta.icon + '</span>' +
        '<span>' + (idx + 1) + '. ' + shortTitle.split(' ')[0] + '</span>' +
      '</button>';
    }).join('');

    const nextAct = window.VK.Storage.getNextRecommendedAction();

    slot.innerHTML =
      '<div class="orientation-inner">' +
        '<div class="orientation-top-row">' +
          '<div class="where-am-i" role="navigation" aria-label="Bulunduğun konum">' +
            '<span aria-hidden="true">📍</span>' +
            '<span>Şu an buradasın:</span> ' + breadcrumbHtml +
          '</div>' +

          '<div class="level-switcher" role="group" aria-label="Öğrenme düzeyi seçimi">' +
            '<span class="level-switcher-label">Öğrenme Düzeyi:</span>' +
            levelButtonsHtml +
          '</div>' +
        '</div>' +

        '<div class="orientation-map-row">' +
          '<div class="sys-box-strip" role="group" aria-label="9 sistem durum kutucukları">' +
            sysBoxesHtml +
          '</div>' +

          '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">' +
            '<div class="legend-strip focus-hide" aria-label="Kutucuk renk açıklamaları">' +
              '<span class="legend-item"><span class="legend-swatch status-box-done" aria-hidden="true">✓</span> Tamamlandı</span>' +
              '<span class="legend-item"><span class="legend-swatch status-box-progress" aria-hidden="true">▶</span> Devam Ediyor</span>' +
              '<span class="legend-item"><span class="legend-swatch status-box-todo" aria-hidden="true">○</span> Yapılmadı</span>' +
            '</div>' +
            '<button type="button" class="btn btn-primary btn-sm" id="strip-next-btn">' + nextAct.label + ' →</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    slot.querySelectorAll('[data-set-level]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const nextLevel = btn.getAttribute('data-set-level');
        window.VK.Storage.updatePrefs({ learningLevel: nextLevel });
        window.VK.Speech.announceStatus('Öğrenme düzeyi ' + window.VK.Levels.getMeta(nextLevel).label + ' olarak güncellendi.');
        window.VK.Router.renderRoute();
      });
    });

    slot.querySelectorAll('[data-strip-sys]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.VK.Router.navigate('sistem/' + btn.getAttribute('data-strip-sys'));
      });
    });

    const nextBtn = document.getElementById('strip-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        window.VK.Router.navigate(nextAct.route);
      });
    }
  }

  window.VK.Tracker = {
    statusMeta: statusMeta,
    renderBar: renderTrackerBar
  };
})();
