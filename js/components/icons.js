/* ==========================================================================
   Vücudumu Keşfediyorum – Özgün Marka Logosu, Sistem İkonları ve
   Büyütülmüş Organ Görselleri (Erişilebilir SVG)
   ========================================================================== */

window.VK = window.VK || {};

window.VK.Icons = {
  // Custom Brand Logo: Stylized human discovery silhouette + heart pulse ring
  brandLogo: function () {
    return '<svg width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true">' +
      '<circle cx="18" cy="18" r="15" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<circle cx="18" cy="10" r="3.6" fill="#FFFFFF"/>' +
      '<path d="M11.5 17.5C13.5 15.8 22.5 15.8 24.5 17.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M18 16.5V27.5M14.5 27.5L18 22.5L21.5 27.5" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M15.4 19.6C15.4 18.6 16.7 18.2 17.4 19.1L18 19.9L18.6 19.1C19.3 18.2 20.6 18.6 20.6 19.6C20.6 21 18 22.4 18 22.4C18 22.4 15.4 21 15.4 19.6Z" fill="#FFDD72"/>' +
      '</svg>';
  },

  speaker: function (size) {
    const s = size || 16;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
      '<path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>' +
      '<path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>' +
      '</svg>';
  },

  check: function (size) {
    const s = size || 16;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polyline points="20 6 9 17 4 12"></polyline></svg>';
  },

  arrowRight: function (size) {
    const s = size || 16;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';
  },

  // System Card & Header SVG Illustrations
  systemSvg: function (type, size) {
    const s = size || 44;
    const map = {
      skeleton: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<rect x="27" y="12" width="10" height="40" rx="5" fill="#2878E5" opacity="0.2"/>' +
        '<path d="M24 14C24 10.5 29 10 32 13C35 10 40 10.5 40 14C40 17.5 36.5 19 36 22V42C36.5 45 40 46.5 40 50C40 53.5 35 54 32 51C29 54 24 53.5 24 50C24 46.5 27.5 45 28 42V22C27.5 19 24 17.5 24 14Z" fill="#2878E5" stroke="#1752A3" stroke-width="2"/>' +
        '<circle cx="32" cy="32" r="3" fill="#FFFFFF"/></svg>',

      stomach: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<path d="M26 10V20C26 23 20 25 18 32C16 40 22 50 32 51C42 52 48 44 47 35C46 27 40 24 35 24C32 24 32 20 32 16V10" fill="#FFAA42" stroke="#A65800" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M25 36C27 41 34 43 39 39" stroke="#FFF4E6" stroke-width="2.5" stroke-linecap="round"/></svg>',

      heart: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<path d="M32 53C32 53 12 41 12 25C12 17.5 18 13 24.5 13C28.5 13 31 15.5 32 18C33 15.5 35.5 13 39.5 13C46 13 52 17.5 52 25C52 41 32 53 32 53Z" fill="#8965D8" stroke="#5C3CA8" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M18 30H25L28 24L33 36L36 30H46" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',

      lungs: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<path d="M32 10V27M32 24L22 31M32 24L42 31" stroke="#117570" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M27 21C18 22 11 31 11 43C11 49 15 52 21 51C26 50 28 46 28 40V23C28 21.8 27.6 21 27 21Z" fill="#21B8B0" stroke="#117570" stroke-width="2"/>' +
        '<path d="M37 21C46 22 53 31 53 43C53 49 49 52 43 51C38 50 36 46 36 40V23C36 21.8 36.4 21 37 21Z" fill="#21B8B0" stroke="#117570" stroke-width="2"/></svg>',

      kidneys: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<path d="M24 16C16 16 12 23 12 31C12 39 16 45 23 45C27 45 29 41 28 36C27.5 34 25 33 25 30C25 27 28 26 28 22C28 18 26.5 16 24 16Z" fill="#35B879" stroke="#1A7A4B" stroke-width="2"/>' +
        '<path d="M40 16C48 16 52 23 52 31C52 39 48 45 41 45C37 45 35 41 36 36C36.5 34 39 33 39 30C39 27 36 26 36 22C36 18 37.5 16 40 16Z" fill="#35B879" stroke="#1A7A4B" stroke-width="2"/>' +
        '<path d="M26 31C29 35 29 45 30 54M38 31C35 35 35 45 34 54" stroke="#1A7A4B" stroke-width="2.4" stroke-linecap="round"/></svg>',

      brain: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<path d="M31 14C22 14 15 20 15 29C15 35 18 40 23 42C24 46 27 49 31 49V14Z" fill="#2878E5" stroke="#1752A3" stroke-width="2"/>' +
        '<path d="M33 14C42 14 49 20 49 29C49 35 46 40 41 42C40 46 37 49 33 49V14Z" fill="#5A9BF0" stroke="#1752A3" stroke-width="2"/>' +
        '<path d="M21 25C24 23 27 26 26 29M43 25C40 23 37 26 38 29M22 35C25 34 27 37 26 39M42 35C39 34 37 37 38 39" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></svg>',

      senses: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<path d="M10 32C15 21 23 16 32 16C41 16 49 21 54 32C49 43 41 48 32 48C23 48 15 43 10 32Z" fill="#E6F8F7" stroke="#117570" stroke-width="2.5"/>' +
        '<circle cx="32" cy="32" r="10" fill="#21B8B0"/>' +
        '<circle cx="32" cy="32" r="4.5" fill="#24324A"/>' +
        '<circle cx="35" cy="29" r="2" fill="#FFFFFF"/></svg>',

      endocrine: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<path d="M22 18C14 19 11 28 13 38C15 46 22 49 27 45C30 43 30 37 32 37C34 37 34 43 37 45C42 49 49 46 51 38C53 28 50 19 42 18C37 17 35 23 32 23C29 23 27 17 22 18Z" fill="#8965D8" stroke="#5C3CA8" stroke-width="2.2"/>' +
        '<circle cx="32" cy="14" r="3.5" fill="#FFAA42"/><circle cx="16" cy="52" r="3" fill="#21B8B0"/><circle cx="48" cy="52" r="3" fill="#2878E5"/></svg>',

      reproductive: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<circle cx="32" cy="32" r="20" fill="#E9F9F1" stroke="#1A7A4B" stroke-width="2.2" stroke-dasharray="4 3"/>' +
        '<circle cx="26" cy="32" r="8" fill="#35B879" opacity="0.85"/>' +
        '<circle cx="38" cy="32" r="8" fill="#21B8B0" opacity="0.85"/>' +
        '<circle cx="32" cy="32" r="3.5" fill="#FFFFFF"/></svg>'
    };
    return map[type] || map.heart;
  },

  // Magnified Organ Detail Visual for Anatomy Info Panel
  magnifiedOrganSvg: function (organId, altText) {
    const label = altText || 'Büyütülmüş organ çizimi';
    const svgs = {
      beyin: '<svg width="160" height="120" viewBox="0 0 160 120" role="img" aria-label="' + label + '">' +
        '<defs><linearGradient id="gBrain" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#60A5FA"/><stop offset="100%" stop-color="#2878E5"/></linearGradient></defs>' +
        '<path d="M40 62C35 38 52 18 80 18C108 18 126 36 122 60C120 76 108 86 92 86H64C48 86 42 75 40 62Z" fill="url(#gBrain)" stroke="#1752A3" stroke-width="2.5"/>' +
        '<path d="M54 42C62 34 74 42 76 52M82 34C94 30 106 42 102 54M58 64C70 58 84 68 96 62M76 22V80" stroke="#EBF3FE" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
        '<ellipse cx="96" cy="92" rx="18" ry="12" fill="#8965D8" stroke="#5C3CA8" stroke-width="2"/>' +
        '<path d="M74 86V110" stroke="#5C3CA8" stroke-width="8" stroke-linecap="round"/>' +
        '<text x="80" y="116" text-anchor="middle" font-size="10" fill="#52637A" font-weight="700">Beyin • Beyincik • Omurilik Soğanı</text></svg>',

      kalp: '<svg width="160" height="120" viewBox="0 0 160 120" role="img" aria-label="' + label + '">' +
        '<defs><linearGradient id="gHeart" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F472B6"/><stop offset="50%" stop-color="#E11D48"/><stop offset="100%" stop-color="#8965D8"/></linearGradient></defs>' +
        '<path d="M68 32V14C68 10 86 10 86 24V34" stroke="#E11D48" stroke-width="9" stroke-linecap="round" fill="none"/>' +
        '<path d="M96 34V18" stroke="#2878E5" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M80 100C80 100 42 78 42 50C42 35 54 27 65 27C73 27 78 32 80 37C82 32 87 27 95 27C106 27 118 35 118 50C118 78 80 100 80 100Z" fill="url(#gHeart)" stroke="#5C3CA8" stroke-width="2.5"/>' +
        '<path d="M56 58H68L73 46L82 70L87 58H104" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
        '<text x="80" y="115" text-anchor="middle" font-size="10" fill="#52637A" font-weight="700">4 Odacıklı Kalp ve Ana Damarlar</text></svg>',

      akcigerler: '<svg width="160" height="120" viewBox="0 0 160 120" role="img" aria-label="' + label + '">' +
        '<path d="M80 10V44M80 38L58 52M80 38L102 52" stroke="#117570" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M68 30C46 32 30 52 30 78C30 92 40 98 54 96C66 94 70 84 70 72V35C70 31 69 30 68 30Z" fill="#21B8B0" stroke="#117570" stroke-width="2.5"/>' +
        '<path d="M92 30C114 32 130 52 130 78C130 92 120 98 106 96C94 94 90 84 90 72V35C90 31 91 30 92 30Z" fill="#21B8B0" stroke="#117570" stroke-width="2.5"/>' +
        '<circle cx="48" cy="68" r="5" fill="#E6F8F7"/><circle cx="58" cy="78" r="4" fill="#E6F8F7"/><circle cx="112" cy="68" r="5" fill="#E6F8F7"/><circle cx="102" cy="78" r="4" fill="#E6F8F7"/>' +
        '<text x="80" y="114" text-anchor="middle" font-size="10" fill="#52637A" font-weight="700">Akciğerler, Bronşlar ve Alveoller</text></svg>',

      mide: '<svg width="160" height="120" viewBox="0 0 160 120" role="img" aria-label="' + label + '">' +
        '<path d="M68 10V28C68 34 50 38 45 55C40 76 56 96 80 98C104 100 120 82 116 62C113 44 98 38 86 38C80 38 80 30 80 22V10" fill="#FFAA42" stroke="#A65800" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M60 66C66 80 86 84 100 74" stroke="#FFF4E6" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
        '<text x="80" y="114" text-anchor="middle" font-size="10" fill="#52637A" font-weight="700">Kaslı Yapılı Mide Kesesi</text></svg>',

      bobrekler: '<svg width="160" height="120" viewBox="0 0 160 120" role="img" aria-label="' + label + '">' +
        '<path d="M60 22C42 22 34 38 34 54C34 72 44 84 58 84C68 84 72 74 68 62C66 56 62 56 62 50C62 44 68 42 68 34C68 26 65 22 60 22Z" fill="#35B879" stroke="#1A7A4B" stroke-width="2.5"/>' +
        '<path d="M100 22C118 22 126 38 126 54C126 72 116 84 102 84C92 84 88 74 92 62C94 56 98 56 98 50C98 44 92 42 92 34C92 26 95 22 100 22Z" fill="#35B879" stroke="#1A7A4B" stroke-width="2.5"/>' +
        '<path d="M64 56C72 64 74 82 74 102M96 56C88 64 86 82 86 102" stroke="#1A7A4B" stroke-width="4" stroke-linecap="round" fill="none"/>' +
        '<text x="80" y="116" text-anchor="middle" font-size="10" fill="#52637A" font-weight="700">Böbrekler ve Üreter Kanalları</text></svg>'
    };

    if (svgs[organId]) return svgs[organId];

    // Fallback to matching system SVG scaled cleanly with accessible role/label
    const organ = (window.VK.ORGANS || []).find(function (o) { return o.id === organId; });
    const sys = organ ? (window.VK.SYSTEMS || []).find(function (s) { return s.id === organ.systemId; }) : null;
    return '<div role="img" aria-label="' + label + '" style="display:flex;flex-direction:column;align-items:center;gap:8px;">' +
      window.VK.Icons.systemSvg(sys ? sys.iconType : 'heart', 84) +
      '<span style="font-size:0.8rem;font-weight:700;color:var(--text-secondary);">' + (organ ? organ.name : 'Organ Görseli') + '</span>' +
      '</div>';
  }
};
