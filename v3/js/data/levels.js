/* ==========================================================================
   Vücudumu Keşfediyorum (Sürüm 3) – Öğrenme Düzeyine Göre Uyarlanabilir İçerik
   3 Düzey:
   - basic    : Temel Keşif (Çok sade, kısa cümleler, kolay anlaşılır dil)
   - standard : 6. Sınıf Standart (MEB 6. sınıf dengeli konu anlatımı)
   - deep     : Derinleştirme (Ek bilimsel ayrıntı ve meraklı kaşif notları)
   ========================================================================== */

window.VK = window.VK || {};

(function () {
  const LEVEL_META = {
    basic: {
      id: 'basic',
      label: 'Temel (Kolay)',
      fullLabel: 'Temel Keşif Düzeyi (Sade ve Adım Adım)',
      badgeClass: 'badge-green',
      shortDesc: 'Kısa, sade cümleler, günlük örnekler ve bol ipucu ile adım adım öğren.'
    },
    standard: {
      id: 'standard',
      label: 'Orta (6. Sınıf)',
      fullLabel: 'Orta Düzey (6. Sınıf MEB Müfredatı)',
      badgeClass: 'badge-blue',
      shortDesc: '6. sınıf Fen Bilimleri kazanımlarına tam uyumlu dengeli anlatım.'
    },
    deep: {
      id: 'deep',
      label: 'İleri (Derin)',
      fullLabel: 'Derinleştirme Düzeyi (Meraklı Kaşif)',
      badgeClass: 'badge-purple',
      shortDesc: 'Bilimsel terimler, sistem bağlantıları ve ek keşif bilgileriyle derinleş.'
    }
  };

  // Very gentle, crystal-clear Turkish summaries for basic level + extra science notes for deep level
  const SYSTEM_LEVEL_CONTENT = {
    'destek-hareket': {
      basicOverview: 'Kemiklerimiz vücudumuzu dik tutan sağlam bir çatı gibidir. Kaslarımız ise kemikleri çekerek yürümemizi, koşmamızı ve ellerimizi oynatmamızı sağlar.',
      basicTip: 'Özet: Kemik = Koruma ve Dik Duruş • Eklem = Bükülme Yeri • Kas = Hareket Gücü.',
      deepNote: 'Yetişkin bir insan iskeletinde yaklaşık 206 kemik bulunur. Kırmızı kemik iliği kan hücrelerinin üretilmesinde görev alır; kalsiyum ve fosfor mineralleri kemiklerde depolanır.'
    },
    sindirim: {
      basicOverview: 'Yediğimiz yemekler vücudumuzda küçük parçalara ayrılır ki kana geçip bize güç verebilsin. Bu yolculuk ağızda başlar, midede karışır ve ince bağırsakta tamamlanır.',
      basicTip: 'Sırayı hatırla: Ağız → Yemek Borusu → Mide → İnce Bağırsak → Kalın Bağırsak.',
      deepNote: 'İnce bağırsağın iç yüzeyindeki milyonlarca villus, emilim yüzeyini yüzlerce metrekareye çıkararak besin yapı taşlarının (glikoz, amino asit, yağ asidi) kana geçişini hızlandırır.'
    },
    dolasim: {
      basicOverview: 'Kalp durmadan çalışan bir pompa gibidir. Kanı damarlar içinden tüm vücuda gönderir. Kan, hücrelerimize oksijen ve besin taşır.',
      basicTip: 'Özet: Kalp = Pompa • Damarlar = Yollar • Kan = Taşıyıcı Sıvı.',
      deepNote: 'İnsan kalbi günde ortalama 100.000 kez atar. Küçük kan dolaşımı kanı akciğerlerde temizlerken, büyük kan dolaşımı aort üzerinden tüm organlara oksijen ulaştırır.'
    },
    solunum: {
      basicOverview: 'Nefes aldığımızda temiz hava burnumuzdan girip akciğerlerimize gider. Akciğerlerimiz havadaki oksijeni kana verir, kirli havayı (karbondioksit) dışarı atar.',
      basicTip: 'İpucu: Burnundan nefes almak havayı temizler ve ısıtır.',
      deepNote: 'Akciğerlerdeki yaklaşık 300 milyon alveolün etrafı ince kılcal damar ağıyla sarılıdır; gaz değişimi difüzyon yoluyla saniyeler içinde gerçekleşir.'
    },
    bosaltim: {
      basicOverview: 'Vücudumuzda kullanılmayan atık maddeler birikir. Böbreklerimiz kanı bir süzgeç gibi temizler ve zararlı atıkları idrar olarak dışarı atar.',
      basicTip: 'Özet: Böbrek kanı süzer → İdrar kesesi biriktirir → Dışarı atılır.',
      deepNote: 'Böbreklerdeki nefron adı verilen milyonlarca süzme birimi, günde yaklaşık 180 litre sıvıyı süzerek yararlı maddeleri geri emer ve yalnızca 1,5–2 litre idrar oluşturur.'
    },
    sinir: {
      basicOverview: 'Beynimiz vücudumuzun yönetim merkezidir. Düşünmemizi, öğrenmemizi ve hareket etmemizi sağlar. Omurilik ise elimizi sıcaktan hızla çekmek gibi ani koruma hareketlerini yönetir.',
      basicTip: 'Özet: Beyin = Düşünme • Beyincik = Denge • Omurilik = Hızlı Refleks.',
      deepNote: 'Sinir hücreleri (nöronlar) uyarıları elektrokimyasal sinyallerle saniyede 100 metreyi aşan hızlarda iletebilir; omurilik soğanı hayati istemsiz döngüleri kesintisiz yönetir.'
    },
    duyu: {
      basicOverview: 'Beş duyu organımız çevremizi tanımamıza yardım eder: Gözle görür, kulakla duyar, burunla koklar, dille tadar, derimizle sıcaklığı ve dokunmayı hissederiz.',
      basicTip: 'İpucu: Koku ve tat duyusu birlikte çalışır; burnumuz tıkalıysa yemeklerin tadı azalır.',
      deepNote: 'Her duyu organında yalnızca belirli bir uyarı türüne duyarlı özelleşmiş reseptörler (almaçlar) bulunur; görüntüler gözdeki sarı lekede ters oluşur, beyinde düz algılanır.'
    },
    endokrin: {
      basicOverview: 'Vücudumuzda hormon adı verilen özel haberciler üreten bezler vardır. Bu haberciler büyümemize, kan şekerimizin dengede kalmasına ve heyecanlandığımızda kalbimizin hızlanmasına yardım eder.',
      basicTip: 'Özet: Hipofiz = Büyüme • Pankreas = Kan Şekeri • Böbrek Üstü = Adrenalin.',
      deepNote: 'Sinir sistemi hızlı ve kısa süreli tepkiler verirken, endokrin sistem hormonları kan yoluyla taşıyarak daha yavaş ama uzun süreli iç denge (homeostazi) düzenlemesi yapar.'
    },
    ureme: {
      basicOverview: 'Bu bölüm ileri ek keşif konusudur. Canlıların nesillerini devam ettirmesini ve yeni bir bebeğin anne karnında 9 ay boyunca güvenle büyüyüp gelişmesini anlatır.',
      basicTip: 'Sırayı hatırla: Döllenme → Zigot → Embriyo → Fetüs → Bebek.',
      deepNote: 'MEB 7. sınıf Fen Bilimleri ünitesiyle bağlantılıdır: Döllenme yumurta kanalında gerçekleşir, embriyo döl yatağına yerleşerek plasenta aracılığıyla anneden besin ve oksijen alır.'
    }
  };

  // Very clear, simplified organ descriptions for Basic level
  const ORGAN_BASIC_TEXT = {
    beyin: 'Başımızın içinde bulunur. Düşünmemizi, öğrenmemizi, konuşmamızı ve dengede durmamızı sağlar.',
    'goz-duyu': 'Göz, kulak, burun, dil ve deri çevremizdeki ışığı, sesi, kokuyu, tadı ve sıcaklığı anlamamızı sağlar.',
    tiroit: 'Boynumuzun ön kısmında bulunur. Büyümemizi ve vücudumuzun enerji kullanma hızını düzenler.',
    'soluk-borusu': 'Burnumuzdan aldığımız havayı akciğerlerimize götüren açık borudur.',
    akcigerler: 'Göğsümüzün içinde iki tanedir. Nefes aldığımız havadaki oksijeni kana geçirir.',
    kalp: 'Göğsümüzün ortasında, hafifçe soldadır. Kanı durmadan tüm vücudumuza pompalar.',
    karaciger: 'Karnımızın sağ üstündedir. Yağların daha kolay parçalanmasına yardım eden safra sıvısını üretir.',
    mide: 'Yediğimiz besinleri kaslarıyla karıştırıp yumuşatır ve sindirime devam eder.',
    pankreas: 'Midenin hemen altındadır. Hem kan şekerimizi dengeler hem de sindirime yardım eder.',
    bobrekler: 'Belimizin iki yanında fasulyeye benzer. Kanı süzer ve atıklardan idrar oluşturur.',
    'ince-bagirsak': 'Yiyeceklerin en küçük parçalara ayrıldığı ve yararlı besinlerin kana geçtiği yerdir.',
    'kalin-bagirsak': 'Kalan suyu geri emer ve atıkların vücuttan atılmasına hazırlanmasını sağlar.',
    'idrar-kesesi': 'Böbreklerden gelen idrarı tuvalete gidene kadar biriktiren esnek kesedir.',
    'iskelet-kemik': 'Vücudumuzu dik tutar, kalp ve akciğer gibi iç organlarımızı korur.',
    kaslar: 'Kemiklerimize bağlıdır. Kasılıp gevşeyerek kol ve bacaklarımızı hareket ettirir.',
    'ureme-yapilari': 'Ek keşif konusudur. Yeni bir bebeğin oluşmasını ve anne karnında güvenle büyümesini sağlar.'
  };

  const QUIZ_HINTS = {
    q1: 'İpucu: Kafatasımız beynimizi korumak için kaya gibi sabit ve hareketsiz olmalıdır.',
    q2: 'İpucu: Mide ve bağırsaklarımız biz düşünmeden kendiliğinden ve yavaşça çalışır.',
    q3: 'İpucu: Besinlerin kana emildiği, kıvrımlı uzun organı düşün.',
    q4: 'İpucu: Karaciğerin ürettiği safra, yağ damlalarını küçük parçalara ayırır.',
    q5: 'İpucu: Mikroplarla savaşan beyaz (ak) kan hücrelerini hatırla.',
    q6: 'İpucu: Küçük dolaşım sadece kalp ile akciğerler arasında kanı temizlemek içindir.',
    q7: 'İpucu: Nefes alırken göğsümüz şişer; bunu sağlayan diyafram kasılıp düzleşir.',
    q8: 'İpucu: Akciğerlerdeki minik hava keseciklerinin adı A harfi ile başlar.',
    q9: 'İpucu: Bel hizasında iki adet bulunan fasulye biçimli süzgeç organı düşün.',
    q10: 'İpucu: Sıcak havalarda veya koşunca terlediğimiz organ hangisidir?',
    q11: 'İpucu: Denge denince aklımıza beyin kelimesine benzeyen küçük yapı gelmeli.',
    q12: 'İpucu: Nefes alma ve kalp atışı gibi hayati işleri yöneten merkezin adında "soğanı" geçer.',
    q13: 'İpucu: İç kulakta kabuklu bir hayvana benzeyen kıvrımlı yapı sesleri algılar.',
    q14: 'İpucu: Heyecanlanınca salgılanan adrenalin, böbreklerin hemen üstündeki bezlerden gelir.',
    q15: 'İpucu: Döllenme sonucu oluşan ilk tek hücrenin adı Z harfi ile başlar.'
  };

  function getLevel() {
    if (!window.VK.Storage) return 'basic';
    return window.VK.Storage.getPrefs().learningLevel || 'basic';
  }

  function getMeta(level) {
    return LEVEL_META[level || getLevel()] || LEVEL_META.basic;
  }

  function getSystemText(sys, level) {
    const lv = level || getLevel();
    const extra = SYSTEM_LEVEL_CONTENT[sys.id] || {};
    if (lv === 'basic') {
      return {
        overview: extra.basicOverview || sys.shortDesc,
        highlightBox: extra.basicTip || sys.shortDesc,
        highlightTitle: 'Kolay Özet Kartı',
        showDeepNote: false,
        deepNote: ''
      };
    }
    if (lv === 'deep') {
      return {
        overview: sys.overview,
        highlightBox: extra.deepNote || sys.dailyLife,
        highlightTitle: 'Derinleştirme • Bilim Notu',
        showDeepNote: true,
        deepNote: extra.deepNote || ''
      };
    }
    return {
      overview: sys.overview,
      highlightBox: extra.basicTip || '',
      highlightTitle: 'Hızlı Hatırlatma',
      showDeepNote: false,
      deepNote: ''
    };
  }

  function getOrganText(organ, level) {
    const lv = level || getLevel();
    if (lv === 'basic') {
      return {
        primaryFunction: ORGAN_BASIC_TEXT[organ.id] || organ.primaryFunction,
        spokenSummary: organ.name + '. ' + (ORGAN_BASIC_TEXT[organ.id] || organ.spokenSummary)
      };
    }
    return {
      primaryFunction: organ.primaryFunction,
      spokenSummary: organ.spokenSummary
    };
  }

  function getQuizHint(q) {
    return QUIZ_HINTS[q.id] || 'İpucu: Sorudaki anahtar kelimeyi inceleyip ilgili organın görevini hatırla.';
  }

  window.VK.Levels = {
    ALL: [LEVEL_META.basic, LEVEL_META.standard, LEVEL_META.deep],
    getLevel: getLevel,
    getMeta: getMeta,
    getSystemText: getSystemText,
    getOrganText: getOrganText,
    getQuizHint: getQuizHint
  };
})();
