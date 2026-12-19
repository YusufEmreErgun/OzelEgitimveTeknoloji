/* ==========================================================================
   Vücudumu Keşfediyorum (Sürüm 3) – Ana Uygulama, Yönlendirici ve Ana Sayfa
   - Öğrenme Düzeyi Seçici (Temel / Orta 6. Sınıf / İleri Derinleştirme)
   - "Kaldığın Yerden Devam Et" Turuncu Rehber Kartı
   - Yeşil (Tamamlandı) / Turuncu (Devam Ediyor) / Beyaz (Yapılmadı) Kutucuklar
   ========================================================================== */

window.VK = window.VK || {};

(function () {
  let currentRouteCache = { page: 'ana-sayfa', sub: '' };

  function renderHomePage(container) {
    const progress = window.VK.Storage.getProgress();
    const overallPct = window.VK.Storage.getOverallCompletionPercent();
    const currentLevel = window.VK.Levels.getLevel();
    const levelMeta = window.VK.Levels.getMeta(currentLevel);
    const totalSystems = window.VK.SYSTEMS.length;
    const totalActivities = window.VK.ACTIVITIES.length;
    const journeySteps = window.VK.Storage.getJourneyStepStatuses();
    const nextAction = window.VK.Storage.getNextRecommendedAction();

    // Level selector cards
    const levelCardsHtml = window.VK.Levels.ALL.map(function (lv) {
      const selected = lv.id === currentLevel;
      return '<button type="button" class="level-choice-card" data-home-level="' + lv.id + '" aria-pressed="' + String(selected) + '">' +
        '<div class="flex-between">' +
          '<span class="badge ' + lv.badgeClass + '">' + lv.label + '</span>' +
          (selected ? '<span class="badge badge-blue">✓ Seçili</span>' : '') +
        '</div>' +
        '<strong style="font-size:0.98rem;margin-top:4px;">' + lv.fullLabel + '</strong>' +
        '<span class="text-sm text-secondary">' + lv.shortDesc + '</span>' +
      '</button>';
    }).join('');

    // Resume card if student has an active / last visited topic
    const resumeHtml = progress.lastVisited
      ? '<section class="resume-banner" aria-label="Kaldığın yerden devam et">' +
          '<div>' +
            '<span class="card-status-tile status-box-progress" style="margin-bottom:6px;">▶ Devam Ediyor</span>' +
            '<div><strong>Kaldığın Yer: ' + progress.lastVisited.title + '</strong></div>' +
            '<div class="text-sm" style="color:var(--box-prog-text);">Nerede kaldığını senin için hatırladık; tek tıkla devam edebilirsin.</div>' +
          '</div>' +
          '<button type="button" class="btn btn-dark" id="home-resume-btn">Kaldığım Yerden Devam Et →</button>' +
        '</section>'
      : '';

    // 9 System Cards with Green / Orange / White Status Box & Level-Adapted Text
    const systemCardsHtml = window.VK.SYSTEMS.map(function (sys, idx) {
      const status = window.VK.Storage.getSystemStatus(sys.id);
      const stMeta = window.VK.Tracker.statusMeta(status);
      const adapted = window.VK.Levels.getSystemText(sys, currentLevel);
      const cardDesc = currentLevel === 'basic' ? adapted.overview : sys.shortDesc;

      const cardBorderStyle = status === 'done'
        ? 'border:2px solid var(--box-done-border);background:linear-gradient(180deg, #F6FDF9 0%, #FFFFFF 36%);'
        : (status === 'in_progress'
          ? 'border:2px solid var(--box-prog-border);background:linear-gradient(180deg, #FFF9F0 0%, #FFFFFF 36%);'
          : 'border:2px solid var(--box-todo-border);background:#FFFFFF;');

      return '<article class="card card-interactive system-card" style="' + cardBorderStyle + '--sys-soft:' + sys.softHex + ';">' +
        '<div class="system-card-top">' +
          '<div class="system-visual-thumb" aria-hidden="true">' + window.VK.Icons.systemSvg(sys.iconType, 44) + '</div>' +
          '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">' +
            '<span class="card-status-tile ' + stMeta.cls + '">' + stMeta.icon + ' ' + stMeta.label + '</span>' +
            '<span class="badge ' + (sys.mebStatus === 'advanced' ? 'badge-orange' : 'badge-neutral') + ' focus-hide">' +
              (sys.mebStatus === 'advanced' ? '★ Ek Keşif' : '6. Sınıf MEB') +
            '</span>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<h3>' + (idx + 1) + '. ' + sys.name + '</h3>' +
          '<p style="margin-top:6px;">' + cardDesc + '</p>' +
        '</div>' +
        '<div class="system-card-footer">' +
          '<span class="text-sm text-secondary">' +
            (status === 'done' ? 'Tekrar inceleyebilirsin' : (status === 'in_progress' ? 'Yarıda kaldı, devam et' : 'Yeni keşif')) +
          '</span>' +
          '<button type="button" class="btn ' + (status === 'in_progress' ? 'btn-dark' : 'btn-primary') + ' btn-sm" data-open-system="' + sys.id + '">' +
            (status === 'done' ? 'Tekrar Gör' : (status === 'in_progress' ? 'Devam Et →' : 'Başla →')) +
          '</button>' +
        '</div>' +
      '</article>';
    }).join('');

    const journeyBoxesHtml = journeySteps.map(function (js) {
      const m = window.VK.Tracker.statusMeta(js.status);
      const routeTarget = js.key === 'sistemler' ? 'sistem/' + window.VK.SYSTEMS[0].id : js.key;
      return '<button type="button" class="card card-interactive ' + m.cls + '" style="text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:8px;padding:18px;" data-journey-route="' + routeTarget + '">' +
        '<div class="flex-between">' +
          '<span style="font-weight:800;font-size:0.95rem;">' + m.icon + ' ' + js.label + '</span>' +
          '<span style="font-weight:800;font-size:0.84rem;">' + js.detail + '</span>' +
        '</div>' +
        '<span style="font-size:0.84rem;font-weight:700;">Durum: ' + m.label + '</span>' +
      '</button>';
    }).join('');

    const quickExploreOrgans = ['beyin', 'kalp', 'akcigerler', 'mide'];

    container.innerHTML =
      resumeHtml +

      /* 1. HERO BENTO */
      '<section class="hero-bento" aria-labelledby="hero-heading">' +
        '<div class="hero-main-card">' +
          '<div>' +
            '<span class="badge ' + levelMeta.badgeClass + '">Sürüm 3 • ' + levelMeta.fullLabel + '</span>' +
            '<h1 id="hero-heading" class="hero-title">Vücudumu Keşfetmeye Hazır mısın?</h1>' +
            '<p class="hero-lead">' +
              (currentLevel === 'basic'
                ? 'Adım adım ve kolay anlatımla organlarımızı tanı! Bitirdiğin yerler yeşil, devam ettiklerin turuncu, yapmadıkların beyaz kutucuk olarak görünür.'
                : 'İnsan vücudunun gizemli dünyasına yolculuk yap. Organları tanı, sistemleri kendi öğrenme düzeyinde keşfet ve renkli kutucuklarla ilerlemeni hiç kaybetmeden takip et!') +
            '</p>' +
            '<div class="hero-cta-row">' +
              '<button type="button" class="btn btn-primary" id="hero-start-btn">' + nextAction.label + ' ' + window.VK.Icons.arrowRight(17) + '</button>' +
              '<button type="button" class="listen-btn" id="hero-listen-btn">' + window.VK.Icons.speaker(16) + ' Dinle</button>' +
            '</div>' +
            '<div class="legend-strip mt-16" aria-label="Renk kodları açıklaması">' +
              '<span class="legend-item"><span class="legend-swatch status-box-done">✓</span> Yeşil: Tamamlandı</span>' +
              '<span class="legend-item"><span class="legend-swatch status-box-progress">▶</span> Turuncu: Devam Ediyor</span>' +
              '<span class="legend-item"><span class="legend-swatch status-box-todo">○</span> Beyaz: Yapılmadı</span>' +
            '</div>' +
          '</div>' +

          '<div class="hero-visual-box" aria-label="Etkileşimli insan vücudu önizlemesi">' +
            '<div style="width:100%;max-width:215px;">' +
              window.VK.Anatomy.buildBodySvgMarkup({ selectedId: 'kalp', filterSystem: 'all', compact: true }) +
            '</div>' +
            '<div class="flex-row" style="justify-content:center;margin-top:8px;">' +
              quickExploreOrgans.map(function (oid) {
                const o = window.VK.ORGANS.find(function (x) { return x.id === oid; });
                return '<button type="button" class="organ-chip" style="font-size:0.76rem;padding:4px 9px;" data-hero-organ="' + oid + '">' +
                  '<span class="pin-num-badge">' + o.pin + '</span> ' + o.name.split(' ')[0] +
                '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="hero-side-stack">' +
          '<div class="hero-quick-quiz">' +
            '<div>' +
              '<span class="badge" style="background:rgba(255,255,255,0.2);color:#FFFFFF;">İpucu Destekli Değerlendirme</span>' +
              '<h2 style="margin-top:10px;">Bilgi Testi ve Soru Haritası</h2>' +
              '<p>Yeşil, turuncu ve beyaz soru kutucuklarıyla kaybolmadan kendini dene.</p>' +
            '</div>' +
            '<div>' +
              '<button type="button" class="btn btn-dark" id="hero-quiz-btn">Bilgi Testine Başla →</button>' +
            '</div>' +
          '</div>' +

          '<div class="card hero-progress-card">' +
            '<div>' +
              '<span class="badge badge-teal">Öğrenme İlerlemen</span>' +
              '<h2 style="margin:8px 0 4px;font-size:1.12rem;">Genel Durumun</h2>' +
              '<p class="text-sm text-secondary mb-0">' + progress.completedSystems.length + '/' + totalSystems + ' sistem • ' + progress.completedActivities.length + '/' + totalActivities + ' etkinlik</p>' +
              '<button type="button" class="btn btn-soft btn-sm mt-12" id="hero-report-btn">Raporumu Gör</button>' +
            '</div>' +
            '<div class="progress-ring-wrap" aria-label="Genel ilerleme yüzde ' + overallPct + '">' +
              '<svg class="progress-ring-svg" viewBox="0 0 82 82" aria-hidden="true">' +
                '<circle class="progress-ring-track" cx="41" cy="41" r="34"></circle>' +
                '<circle class="progress-ring-fill" cx="41" cy="41" r="34" stroke-dasharray="213.6" stroke-dashoffset="' + (213.6 * (1 - overallPct / 100)) + '"></circle>' +
              '</svg>' +
              '<span class="progress-ring-label">%' + overallPct + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 2. LEARNING LEVEL CHOOSER */
      '<section class="section-block" aria-labelledby="level-heading">' +
        '<div class="section-header" style="margin-bottom:14px;">' +
          '<div>' +
            '<h2 id="level-heading" class="section-title" style="font-size:1.35rem;">Öğrenme Düzeyini Seç</h2>' +
            '<p class="section-desc">Bilgiler seni zorlamadan düzeyine göre anında sadeleşir veya derinleşir. İstediğin zaman değiştirebilirsin.</p>' +
          '</div>' +
        '</div>' +
        '<div class="level-cards-grid" role="group" aria-label="Öğrenme düzeyi kartları">' + levelCardsHtml + '</div>' +
      '</section>' +

      /* 3. 4-STEP JOURNEY COLOR BOXES */
      '<section class="section-block" aria-labelledby="journey-heading">' +
        '<div class="section-header" style="margin-bottom:14px;">' +
          '<div>' +
            '<h2 id="journey-heading" class="section-title" style="font-size:1.35rem;">Öğrenme Yolculuğun (4 Adım)</h2>' +
            '<p class="section-desc">Hangi adımda olduğunu renkli kutucuklardan kolayca takip et.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-soft btn-sm" id="journey-report-btn">Ayrıntılı Rapor →</button>' +
        '</div>' +
        '<div class="report-stats-grid" style="margin-bottom:0;">' + journeyBoxesHtml + '</div>' +
      '</section>' +

      /* 4. ALL 9 BODY SYSTEMS WITH GREEN/ORANGE/WHITE STATUS */
      '<section class="section-block" aria-labelledby="discover-heading">' +
        '<div class="section-header">' +
          '<div>' +
            '<h2 id="discover-heading" class="section-title">Bugün Neler Keşfedeceğiz?</h2>' +
            '<p class="section-desc">Bitirdiğin sistemler <strong>yeşil</strong>, devam ettiklerin <strong>turuncu</strong>, henüz başlamadıkların <strong>beyaz</strong> kutuyla işaretlenir.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-secondary" id="home-to-anatomy">Etkileşimli Anatomi Modeli →</button>' +
        '</div>' +
        '<div class="systems-grid">' + systemCardsHtml + '</div>' +
      '</section>';

    // Bind Home Page events
    const resumeBtn = document.getElementById('home-resume-btn');
    if (resumeBtn && progress.lastVisited) {
      resumeBtn.addEventListener('click', function () { window.VK.Router.navigate(progress.lastVisited.route); });
    }

    container.querySelectorAll('[data-home-level]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.VK.Storage.updatePrefs({ learningLevel: btn.getAttribute('data-home-level') });
        renderRoute();
      });
    });

    container.querySelectorAll('[data-journey-route]').forEach(function (btn) {
      btn.addEventListener('click', function () { window.VK.Router.navigate(btn.getAttribute('data-journey-route')); });
    });

    document.getElementById('hero-start-btn').addEventListener('click', function () { window.VK.Router.navigate(nextAction.route); });
    document.getElementById('hero-quiz-btn').addEventListener('click', function () { window.VK.Router.navigate('test'); });
    document.getElementById('hero-report-btn').addEventListener('click', function () { window.VK.Router.navigate('rapor'); });
    document.getElementById('home-to-anatomy').addEventListener('click', function () { window.VK.Router.navigate('kesfet'); });
    document.getElementById('journey-report-btn').addEventListener('click', function () { window.VK.Router.navigate('rapor'); });

    document.getElementById('hero-listen-btn').addEventListener('click', function (e) {
      window.VK.Speech.speak(
        'Vücudumu Keşfediyorum Sürüm 3 platformuna hoş geldin! Burada kendi öğrenme düzeyini seçebilirsin. Tamamladığın konular yeşil, devam ettiklerin turuncu, henüz yapmadıkların beyaz kutucuk olarak görünür; böylece nerede olduğunu hiç unutmazsın.',
        'Hoş Geldin – Vücudumu Keşfediyorum',
        e.currentTarget
      );
    });

    container.querySelectorAll('[data-open-system]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.VK.Router.navigate('sistem/' + btn.getAttribute('data-open-system'));
      });
    });

    container.querySelectorAll('[data-hero-organ], .hero-visual-box .organ-group').forEach(function (el) {
      const oid = el.getAttribute('data-hero-organ') || el.getAttribute('data-organ-id');
      el.addEventListener('click', function () { window.VK.Router.navigate('kesfet/' + oid); });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.VK.Router.navigate('kesfet/' + oid); }
      });
    });
  }

  function parseHash() {
    const raw = (window.location.hash || '#ana-sayfa').replace(/^#\/?/, '');
    const qParts = raw.split('?');
    const pathParts = qParts[0].split('/').filter(Boolean);
    const params = new URLSearchParams(qParts[1] || '');
    return {
      page: pathParts[0] || 'ana-sayfa',
      sub: pathParts[1] || '',
      params: params
    };
  }

  function updateActiveNav(page) {
    const navKey = page === 'sistem' ? 'ana-sayfa' : page;
    document.querySelectorAll('.nav-btn[data-route]').forEach(function (btn) {
      const isCurrent = btn.getAttribute('data-route') === navKey;
      if (isCurrent) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
  }

  function renderRoute() {
    if (window.VK.SystemDetail) window.VK.SystemDetail.cleanup();
    const route = parseHash();
    currentRouteCache = route;
    const outlet = document.getElementById('app-view');
    if (!outlet) return;

    const nav = document.getElementById('primary-nav');
    const mobBtn = document.getElementById('mobile-menu-btn');
    if (nav) nav.classList.remove('is-open');
    if (mobBtn) mobBtn.setAttribute('aria-expanded', 'false');

    updateActiveNav(route.page);

    if (route.page === 'kesfet') {
      document.title = 'Vücudumu Keşfet (Sürüm 3) – Vücudumu Keşfediyorum';
      window.VK.Anatomy.renderExplorer(outlet, route.sub || '', route.params.get('sistem') || 'all');
    } else if (route.page === 'sistem') {
      const sys = window.VK.SYSTEMS.find(function (s) { return s.id === route.sub; });
      document.title = (sys ? sys.name : 'Sistem') + ' (Sürüm 3) – Vücudumu Keşfediyorum';
      window.VK.SystemDetail.render(outlet, route.sub);
    } else if (route.page === 'etkinlikler') {
      document.title = 'Öğrenme Etkinlikleri (Sürüm 3) – Vücudumu Keşfediyorum';
      window.VK.ActivitiesEngine.render(outlet, route.sub || 'all');
    } else if (route.page === 'test') {
      document.title = 'Bilgi Testi (Sürüm 3) – Vücudumu Keşfediyorum';
      window.VK.QuizEngine.render(outlet);
    } else if (route.page === 'rapor') {
      document.title = 'Öğrenme Raporum (Sürüm 3) – Vücudumu Keşfediyorum';
      window.VK.ReportView.render(outlet);
    } else {
      document.title = 'Vücudumu Keşfediyorum (Sürüm 3) – Düzeye Uygun Kapsayıcı Öğrenme';
      renderHomePage(outlet);
    }

    if (window.VK.Tracker) window.VK.Tracker.renderBar(route);
    window.VK.Accessibility.applyPreferencesToDOM();
    window.scrollTo({ top: 0, behavior: window.VK.Storage.getPrefs().reducedMotion ? 'auto' : 'smooth' });
  }

  function navigate(targetHash) {
    const clean = targetHash.replace(/^#/, '');
    if (window.location.hash === '#' + clean) renderRoute();
    else window.location.hash = '#' + clean;
  }

  window.VK.Router = {
    navigate: navigate,
    renderRoute: renderRoute
  };

  document.addEventListener('DOMContentLoaded', function () {
    const logoContainer = document.getElementById('brand-logo-slot');
    if (logoContainer) logoContainer.innerHTML = window.VK.Icons.brandLogo();

    document.querySelectorAll('[data-route]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        navigate(el.getAttribute('data-route'));
      });
    });

    const mobBtn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('primary-nav');
    if (mobBtn && nav) {
      mobBtn.addEventListener('click', function () {
        const open = nav.classList.toggle('is-open');
        mobBtn.setAttribute('aria-expanded', String(open));
      });
    }

    window.VK.Speech.bindDockControls();
    window.VK.Accessibility.init();

    // Keep persistent Orientation & Color-Box Strip always fresh whenever progress changes
    window.addEventListener('vk:state-changed', function () {
      if (window.VK.Tracker) window.VK.Tracker.renderBar(currentRouteCache);
    });

    window.addEventListener('hashchange', renderRoute);
    renderRoute();
  });
})();
