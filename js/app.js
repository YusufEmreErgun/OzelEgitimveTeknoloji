/* ==========================================================================
   Vücudumu Keşfediyorum – Ana Uygulama, Yönlendirici ve Ana Sayfa Merkezi
   ========================================================================== */

window.VK = window.VK || {};

(function () {
  function renderHomePage(container) {
    const progress = window.VK.Storage.getProgress();
    const overallPct = window.VK.Storage.getOverallCompletionPercent();
    const totalSystems = window.VK.SYSTEMS.length;
    const totalActivities = window.VK.ACTIVITIES.length;

    const systemCardsHtml = window.VK.SYSTEMS.map(function (sys) {
      const done = progress.completedSystems.includes(sys.id);
      return '<article class="card card-interactive system-card" style="--sys-accent:' + sys.accentHex + ';--sys-soft:' + sys.softHex + ';">' +
        '<div class="system-card-top">' +
          '<div class="system-visual-thumb" aria-hidden="true">' + window.VK.Icons.systemSvg(sys.iconType, 44) + '</div>' +
          '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">' +
            '<span class="badge ' + (sys.mebStatus === 'advanced' ? 'badge-orange' : 'badge-green') + ' cb-badge">' +
              (sys.mebStatus === 'advanced' ? '★ Ek Keşif' : '6. Sınıf MEB') +
            '</span>' +
            '<span class="system-code-tag">' + sys.code + '</span>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<h3>' + sys.name + '</h3>' +
          '<p style="margin-top:6px;">' + sys.shortDesc + '</p>' +
        '</div>' +
        '<div class="system-card-footer">' +
          '<span class="badge ' + (done ? 'badge-teal status-pill' : 'badge-neutral') + '">' +
            (done ? '✓ Tamamlandı' : 'Keşfetmeye Hazır') +
          '</span>' +
          '<button type="button" class="btn btn-primary btn-sm" data-open-system="' + sys.id + '">Keşfet →</button>' +
        '</div>' +
      '</article>';
    }).join('');

    const quickExploreOrgans = ['kalp', 'mide', 'akcigerler', 'beyin'];

    container.innerHTML =
      /* 1. HERO BENTO SECTION (Airy modern edtech layout inspired by reference image) */
      '<section class="hero-bento" aria-labelledby="hero-heading">' +
        '<div class="hero-main-card">' +
          '<div>' +
            '<span class="badge badge-blue">6. Sınıf Fen Bilimleri • UDL 3.0 Kapsayıcı Platform</span>' +
            '<h1 id="hero-heading" class="hero-title">Vücudumu Keşfetmeye Hazır mısın?</h1>' +
            '<p class="hero-lead">İnsan vücudunun gizemli dünyasına yolculuk yap. Organları tanı, sistemleri keşfet ve öğrendiklerini eğlenceli etkinliklerle pekiştir!</p>' +
            '<div class="hero-cta-row">' +
              '<button type="button" class="btn btn-primary" id="hero-start-btn">Keşfetmeye Başla ' + window.VK.Icons.arrowRight(17) + '</button>' +
              '<button type="button" class="listen-btn" id="hero-listen-btn">' + window.VK.Icons.speaker(16) + ' Tanıtımı Dinle</button>' +
            '</div>' +
            '<div class="flex-row mt-16">' +
              '<span class="badge badge-neutral">🔊 Sesli Anlatım</span>' +
              '<span class="badge badge-neutral">⌨️ Tam Klavye Desteği</span>' +
              '<span class="badge badge-neutral">👁️ Yüksek Kontrast</span>' +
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

        /* Right Side Bento Stack (Quiz CTA + Circular Progress + Quick Systems) */
        '<div class="hero-side-stack">' +
          '<div class="hero-quick-quiz">' +
            '<div>' +
              '<span class="badge" style="background:rgba(255,255,255,0.2);color:#FFFFFF;">Bilgi Değerlendirmesi</span>' +
              '<h2 style="margin-top:10px;">6. Sınıf Sistemler Bilgi Testi</h2>' +
              '<p>Sesli soru desteği ve açıklamalı ipuçlarıyla kendini dene.</p>' +
            '</div>' +
            '<div>' +
              '<button type="button" class="btn btn-dark" id="hero-quiz-btn">Bilgi Testine Başla →</button>' +
            '</div>' +
          '</div>' +

          '<div class="card hero-progress-card">' +
            '<div>' +
              '<span class="badge badge-teal">Öğrenme İlerlemen</span>' +
              '<h2 style="margin:8px 0 4px;font-size:1.12rem;">Keşif Durumun</h2>' +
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

          '<div class="card" style="padding:18px 20px;">' +
            '<div class="flex-between">' +
              '<h2 style="margin:0;font-size:1rem;font-weight:800;">Hızlı Etkinlik Kısayolları</h2>' +
              '<button type="button" class="btn btn-soft btn-sm" id="hero-all-act-btn">Tümü</button>' +
            '</div>' +
            '<div class="quick-list">' +
              '<button type="button" class="quick-list-item" data-quick-route="etkinlikler/sindirim">' +
                '<div style="display:flex;align-items:center;gap:10px;"><div class="quick-list-icon" style="background:var(--color-orange-soft);">' + window.VK.Icons.systemSvg('stomach', 24) + '</div><div><strong>Sindirim Sıralaması</strong><br><span class="text-sm text-secondary">Sürükle veya ok tuşlarıyla sırala</span></div></div>' +
                '<span aria-hidden="true">›</span>' +
              '</button>' +
              '<button type="button" class="quick-list-item" data-quick-route="etkinlikler/bosaltim">' +
                '<div style="display:flex;align-items:center;gap:10px;"><div class="quick-list-icon" style="background:var(--color-green-soft);">' + window.VK.Icons.systemSvg('kidneys', 24) + '</div><div><strong>Organı Modelde Bul</strong><br><span class="text-sm text-secondary">İpucunu oku, anatomide işaretle</span></div></div>' +
                '<span aria-hidden="true">›</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 2. SECOND SECTION: "Bugün Neler Keşfedeceğiz?" (All 9 Body Systems) */
      '<section class="section-block" aria-labelledby="discover-heading">' +
        '<div class="section-header">' +
          '<div>' +
            '<h2 id="discover-heading" class="section-title">Bugün Neler Keşfedeceğiz?</h2>' +
            '<p class="section-desc">İnsan vücudunun 9 temel sistemini görsel, sesli ve adım adım anlatımlarla keşfet. 6. sınıf MEB müfredat konuları ve ileri düzey ek keşif alanları açıkça işaretlenmiştir.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-secondary" id="home-to-anatomy">Etkileşimli Anatomi Modeli →</button>' +
        '</div>' +
        '<div class="systems-grid">' + systemCardsHtml + '</div>' +
      '</section>' +

      /* 3. THIRD SECTION: "Öğrenme Yolculuğun" */
      '<section class="section-block" aria-labelledby="journey-heading">' +
        '<div class="section-header">' +
          '<div>' +
            '<h2 id="journey-heading" class="section-title">Öğrenme Yolculuğun</h2>' +
            '<p class="section-desc">10–20 dakikalık kendi hızında planlanmış keşif adımlarıyla ilerlemeni takip et.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-soft" id="journey-report-btn">Ayrıntılı Öğrenme Raporu →</button>' +
        '</div>' +
        '<div class="journey-grid">' +
          '<div class="card">' +
            '<span class="badge badge-blue">1. Adım: Görerek Keşfet</span>' +
            '<h3 style="margin:10px 0 6px;font-size:1.06rem;">Keşfedilen Organlar</h3>' +
            '<p class="text-sm text-secondary">' + progress.exploredOrgans.length + ' / ' + window.VK.ORGANS.length + ' organ anatomi modelinde incelendi.</p>' +
            '<div class="progress-bar-track"><div class="progress-bar-fill" style="width:' + Math.round((progress.exploredOrgans.length / window.VK.ORGANS.length) * 100) + '%;"></div></div>' +
          '</div>' +
          '<div class="card">' +
            '<span class="badge badge-teal">2. Adım: Sistemleri Öğren</span>' +
            '<h3 style="margin:10px 0 6px;font-size:1.06rem;">Tamamlanan Sistemler</h3>' +
            '<p class="text-sm text-secondary">' + progress.completedSystems.length + ' / ' + totalSystems + ' vücut sistemi tamamlandı.</p>' +
            '<div class="progress-bar-track"><div class="progress-bar-fill" style="width:' + Math.round((progress.completedSystems.length / totalSystems) * 100) + '%;"></div></div>' +
          '</div>' +
          '<div class="card">' +
            '<span class="badge badge-green">3. Adım: Uygulayarak Pekiştir</span>' +
            '<h3 style="margin:10px 0 6px;font-size:1.06rem;">Etkinlik ve Bilgi Testi</h3>' +
            '<p class="text-sm text-secondary">' + progress.completedActivities.length + ' / ' + totalActivities + ' etkinlik • ' + progress.quizHistory.length + ' test tamamlandı.</p>' +
            '<div class="progress-bar-track"><div class="progress-bar-fill" style="width:' + Math.round((progress.completedActivities.length / totalActivities) * 100) + '%;"></div></div>' +
          '</div>' +
        '</div>' +
      '</section>';

    // Bind Home Page events
    document.getElementById('hero-start-btn').addEventListener('click', function () { window.VK.Router.navigate('kesfet'); });
    document.getElementById('hero-quiz-btn').addEventListener('click', function () { window.VK.Router.navigate('test'); });
    document.getElementById('hero-report-btn').addEventListener('click', function () { window.VK.Router.navigate('rapor'); });
    document.getElementById('hero-all-act-btn').addEventListener('click', function () { window.VK.Router.navigate('etkinlikler'); });
    document.getElementById('home-to-anatomy').addEventListener('click', function () { window.VK.Router.navigate('kesfet'); });
    document.getElementById('journey-report-btn').addEventListener('click', function () { window.VK.Router.navigate('rapor'); });

    document.getElementById('hero-listen-btn').addEventListener('click', function (e) {
      window.VK.Speech.speak(
        'Vücudumu Keşfediyorum platformuna hoş geldin! Vücudunu keşfetmeye hazır mısın? İnsan vücudunun gizemli dünyasına yolculuk yap. Organları tanı, dokuz temel sistemi keşfet ve öğrendiklerini eğlenceli etkinliklerle pekiştir!',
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
      el.addEventListener('click', function () {
        window.VK.Router.navigate('kesfet/' + oid);
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          window.VK.Router.navigate('kesfet/' + oid);
        }
      });
    });

    container.querySelectorAll('[data-quick-route]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.VK.Router.navigate(btn.getAttribute('data-quick-route'));
      });
    });
  }

  // Router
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
    const outlet = document.getElementById('app-view');
    if (!outlet) return;

    // Close mobile menu on navigation
    const nav = document.getElementById('primary-nav');
    const mobBtn = document.getElementById('mobile-menu-btn');
    if (nav) nav.classList.remove('is-open');
    if (mobBtn) mobBtn.setAttribute('aria-expanded', 'false');

    updateActiveNav(route.page);

    if (route.page === 'kesfet') {
      document.title = 'Vücudumu Keşfet – Vücudumu Keşfediyorum';
      window.VK.Anatomy.renderExplorer(outlet, route.sub || '', route.params.get('sistem') || 'all');
    } else if (route.page === 'sistem') {
      const sys = window.VK.SYSTEMS.find(function (s) { return s.id === route.sub; });
      document.title = (sys ? sys.name : 'Sistem') + ' – Vücudumu Keşfediyorum';
      window.VK.SystemDetail.render(outlet, route.sub);
    } else if (route.page === 'etkinlikler') {
      document.title = 'Öğrenme Etkinlikleri – Vücudumu Keşfediyorum';
      window.VK.ActivitiesEngine.render(outlet, route.sub || 'all');
    } else if (route.page === 'test') {
      document.title = 'Bilgi Testi – Vücudumu Keşfediyorum';
      window.VK.QuizEngine.render(outlet);
    } else if (route.page === 'rapor') {
      document.title = 'Öğrenme Raporum – Vücudumu Keşfediyorum';
      window.VK.ReportView.render(outlet);
    } else {
      document.title = 'Vücudumu Keşfediyorum – Kapsayıcı Fen Bilimleri Platformu';
      renderHomePage(outlet);
    }

    // Apply active accessibility DOM flags (e.g. instruction visibility)
    window.VK.Accessibility.applyPreferencesToDOM();

    // Smoothly reset scroll to top and focus main landmark for screen readers
    window.scrollTo({ top: 0, behavior: window.VK.Storage.getPrefs().reducedMotion ? 'auto' : 'smooth' });
  }

  function navigate(targetHash) {
    const clean = targetHash.replace(/^#/, '');
    if (window.location.hash === '#' + clean) {
      renderRoute();
    } else {
      window.location.hash = '#' + clean;
    }
  }

  window.VK.Router = {
    navigate: navigate,
    renderRoute: renderRoute
  };

  // Bootstrap application
  document.addEventListener('DOMContentLoaded', function () {
    const logoContainer = document.getElementById('brand-logo-slot');
    if (logoContainer) logoContainer.innerHTML = window.VK.Icons.brandLogo();

    // Nav button handlers
    document.querySelectorAll('[data-route]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        navigate(el.getAttribute('data-route'));
      });
    });

    // Mobile nav toggle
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

    window.addEventListener('hashchange', renderRoute);
    renderRoute();
  });
})();
