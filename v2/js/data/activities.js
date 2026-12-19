/* ==========================================================================
   Vücudumu Keşfediyorum – Öğrenme Etkinlikleri Veri Bankası
   9 Sistem x 6 Farklı Etkileşimli Etkinlik Türü (UDL 3.0 Uyumlu)
   ========================================================================== */

window.VK = window.VK || {};

window.VK.ACTIVITY_TYPES = {
  matching: { label: 'Eşleştirme', shortDesc: 'Organ veya yapı ile doğru görevini eşleştir.' },
  ordering: { label: 'Sıralama', shortDesc: 'Adımları doğru sıraya yerleştir (sürükle veya ok tuşlarıyla taşı).' },
  mcq: { label: 'Çoktan Seçmeli', shortDesc: 'Soruyu oku veya dinle, en doğru seçeneği işaretle.' },
  truefalse: { label: 'Doğru / Yanlış', shortDesc: 'Bilimsel ifadelerin doğru mu yanlış mı olduğunu değerlendir.' },
  'find-organ': { label: 'Organı Bul', shortDesc: 'Verilen ipucuna göre anatomi modelinde doğru organa tıkla.' },
  scenario: { label: 'Günlük Yaşam Senaryosu', shortDesc: 'Günlük hayattan bir durumu incele ve bilimsel açıklamasını seç.' }
};

window.VK.ACTIVITIES = [
  // 1. DESTEK VE HAREKET SİSTEMİ
  {
    id: 'act-dh-match',
    systemId: 'destek-hareket',
    type: 'matching',
    duration: 'short',
    title: 'Kas ve Eklem Türlerini Eşleştir',
    instruction: 'Soldaki destek ve hareket yapısına tıkla, ardından sağdaki doğru görevle eşleştir.',
    pairs: [
      { id: 'p1', left: 'Çizgili Kas', right: 'İsteğimizle hızlı çalışır, kol ve bacaklarda bulunur.' },
      { id: 'p2', left: 'Düz Kas', right: 'İstemsiz ve yavaş çalışır, mide ve bağırsaklarda bulunur.' },
      { id: 'p3', left: 'Kalp Kası', right: 'İstemsiz ama güçlü ve ömür boyu yorulmadan çalışır.' },
      { id: 'p4', left: 'Kıkırdak', right: 'Kemik uçlarında sürtünmeyi azaltır ve esneklik sağlar.' }
    ],
    successMsg: 'Harika! Kas türleri ve kıkırdağın görevlerini başarıyla eşleştirdin.'
  },
  {
    id: 'act-dh-tf',
    systemId: 'destek-hareket',
    type: 'truefalse',
    duration: 'long',
    title: 'İskelet ve Kaslar: Doğru mu, Yanlış mı?',
    instruction: 'Her ifadeyi dikkatlice incele ve Doğru ya da Yanlış seçeneğini belirle.',
    statements: [
      {
        text: 'Kafatası kemikleri arasında hareket etmeyen oynamaz eklemler bulunur.',
        answer: true,
        explanation: 'Doğru! Kafatası kemikleri beyni güvenle korumak için oynamaz eklemlerle birbirine sıkıca kenetlenmiştir.'
      },
      {
        text: 'Düz kaslar kollarımızda bulunur ve isteğimizle çok hızlı kasılır.',
        answer: false,
        explanation: 'İpucu: Kollarımızda isteğimizle çalışan kaslar çizgili kaslardır. Düz kaslar mide ve bağırsak gibi iç organlarda istemsiz çalışır.'
      },
      {
        text: 'Göğüs kafesi kemikleri kalp ve akciğerlerimizi dış darbelerden korur.',
        answer: true,
        explanation: 'Doğru! Yassı kemiklerden oluşan göğüs kafesi hayati iç organlarımız için koruyucu bir kalkan görevi görür.'
      }
    ]
  },

  // 2. SİNDİRİM SİSTEMİ
  {
    id: 'act-sn-order',
    systemId: 'sindirim',
    type: 'ordering',
    duration: 'short',
    title: 'Besinlerin Sindirim Yolculuğunu Sırala',
    instruction: 'Bir lokmanın ağzımızdan başlayarak izlediği yolu yukarıdan aşağıya doğru sıraya koy. Sürükleyebilir ya da Yukarı/Aşağı butonlarını kullanabilirsin.',
    items: [
      { id: 'o1', text: 'Ağız (Çiğneme ve tükürükle başlangıç)' },
      { id: 'o2', text: 'Yutak ve Yemek Borusu (Besinin mideye iletilmesi)' },
      { id: 'o3', text: 'Mide (Karıştırma ve protein sindiriminin başlaması)' },
      { id: 'o4', text: 'İnce Bağırsak (Sindirimin tamamlanması ve kana emilim)' },
      { id: 'o5', text: 'Kalın Bağırsak (Su ve minerallerin geri emilmesi)' }
    ],
    correctOrder: ['o1', 'o2', 'o3', 'o4', 'o5'],
    successMsg: 'Tebrikler! Besinlerin sindirim kanalındaki yolculuğunu eksiksiz sıraladın.',
    hintMsg: 'Bazı adımlar yer değiştirmiş görünüyor. İpucu: Sindirim ağızda başlar, yemek borusuyla mideye iner, ince bağırsakta tamamlanır ve kalın bağırsakta su emilir.'
  },
  {
    id: 'act-sn-find',
    systemId: 'sindirim',
    type: 'find-organ',
    duration: 'long',
    title: 'Anatomide Sindirim Organını Bul',
    instruction: 'Aşağıdaki ipucunu oku veya dinle, sonra insan vücudu modelinde doğru organa tıkla ya da alttaki listeden seç.',
    clue: 'Karın boşluğunun sol üst kısmında yer alırım. Kas hareketlerim ve özel sıvımla proteinlerin kimyasal sindirimini başlatırım. Ben hangi organım?',
    targetOrganId: 'mide',
    filterSystemId: 'sindirim',
    successMsg: 'Doğru buldun! Mide, besinleri çalkalayarak karıştırır ve mide öz suyu ile proteinlerin kimyasal sindirimini başlatır.',
    wrongHint: 'Bu organ başka bir göreve sahip. İpucu: Yemek borusunun hemen devamında, karın sol üst bölümündeki J şeklindeki keseyi (8 numara) ara.'
  },

  // 3. DOLAŞIM SİSTEMİ
  {
    id: 'act-dl-scenario',
    systemId: 'dolasim',
    type: 'scenario',
    duration: 'short',
    title: 'Senaryo: Koşu Sonrası Neden Nabzımız Hızlanır?',
    instruction: 'Günlük yaşamdan verilen olayı oku ve bilimsel olarak en doğru açıklamayı seç.',
    scenarioText: 'Zeynep beden eğitimi dersinde 5 dakika koştuktan sonra elini bileğine koyduğunda nabzının dinlenme hâline göre çok daha hızlı attığını fark etti. Bu durumun temel bilimsel sebebi nedir?',
    options: [
      'Kasların artan oksijen ve besin ihtiyacını karşılamak için kalbin daha hızlı kan pompalaması',
      'Koşarken kan damarlarının tamamen kapanması ve kanın durması',
      'Alyuvarların görevini bırakıp sadece dinlenmeye geçmesi',
      'Sindirim sisteminin koşu sırasında nabzı doğrudan durdurması'
    ],
    correctIndex: 0,
    correctFeedback: 'Harika çıkarım! Hareket hâlindeki kaslar daha fazla enerji üretmek için daha çok oksijen ve besine ihtiyaç duyar; bu yüzden kalp daha hızlı atar.',
    wrongFeedback: 'Tekrar düşünelim: Kaslarımız koşarken daha çok enerji harcar. Enerji için gereken oksijeni ve besini kaslara hızlıca ulaştırmak kalbin görevidir.'
  },
  {
    id: 'act-dl-match',
    systemId: 'dolasim',
    type: 'matching',
    duration: 'long',
    title: 'Kan Hücreleri ve Damarlar Eşleştirmesi',
    instruction: 'Soldaki dolaşım kavramını sağdaki doğru görevle eşleştir.',
    pairs: [
      { id: 'd1', left: 'Alyuvar', right: 'Kana kırmızı rengini verir ve oksijen taşır.' },
      { id: 'd2', left: 'Akyuvar', right: 'Vücuda giren mikroplara karşı savunma yapar.' },
      { id: 'd3', left: 'Kan Pulcukları', right: 'Yaralanmalarda kanın pıhtılaşmasını sağlar.' },
      { id: 'd4', left: 'Atardamar', right: 'Kanı kalpten vücuda ve akciğerlere taşır.' }
    ],
    successMsg: 'Süpersin! Kan hücrelerinin ve damarların görevlerini çok iyi kavramışsın.'
  },

  // 4. SOLUNUM SİSTEMİ
  {
    id: 'act-sl-order',
    systemId: 'solunum',
    type: 'ordering',
    duration: 'short',
    title: 'Aldığımız Havanın Yolculuğunu Sırala',
    instruction: 'Soluk alırken dışarıdaki havanın akciğerlerdeki alveollere ulaşana kadar izlediği yolu sırala.',
    items: [
      { id: 's1', text: 'Burun (Havanın temizlenmesi, nemlenmesi ve ısınması)' },
      { id: 's2', text: 'Yutak ve Gırtlak (Havanın soluk borusuna yönlendirilmesi)' },
      { id: 's3', text: 'Soluk Borusu (Kıkırdak halkalı ana hava kanalı)' },
      { id: 's4', text: 'Bronşlar ve Bronşçuklar (Akciğer içindeki dallanmalar)' },
      { id: 's5', text: 'Alveoller (Oksijen ve karbondioksit alışverişi)' }
    ],
    correctOrder: ['s1', 's2', 's3', 's4', 's5'],
    successMsg: 'Mükemmel! Soluk alırken havanın izlediği tüm aşamaları doğru sıraya yerleştirdin.',
    hintMsg: 'Sıralamayı bir kez daha kontrol edelim. Hava burundan girer, yutak-gırtlaktan geçip soluk borusuna iner, bronşlarla akciğerlere dağılır ve en son alveollere ulaşır.'
  },
  {
    id: 'act-sl-find',
    systemId: 'solunum',
    type: 'find-organ',
    duration: 'long',
    title: 'Anatomide Solunum Organını Bul',
    instruction: 'İpucuna göre göğüs kafesi içinde gaz alışverişini gerçekleştiren organı model üzerinde seç.',
    clue: 'Göğüs kafesinin içinde sağ ve sol olmak üzere iki parçadan oluşurum. İçimdeki milyonlarca alveol sayesinde oksijeni kana geçiririm. Beni bulabilir misin?',
    targetOrganId: 'akcigerler',
    filterSystemId: 'solunum',
    successMsg: 'Tebrikler! Akciğerler süngerimsi yapısıyla solunumun ve gaz değişiminin merkezidir.',
    wrongHint: 'Yaklaştın ama farklı bir organ seçtin. İpucu: Göğüs kafesinin içinde kalbin iki yanında yer alan büyük süngerimsi organı (5 numara) incele.'
  },

  // 5. BOŞALTIM SİSTEMİ
  {
    id: 'act-bs-find',
    systemId: 'bosaltim',
    type: 'find-organ',
    duration: 'short',
    title: 'Kanı Süzen Organı Modelde Bul',
    instruction: 'Verilen açıklamaya uygun boşaltım organını anatomi modelinden seç.',
    clue: 'Bel hizasında, omurganın iki yanında fasulyeye benzer şeklimle yer alırım. Kanı süzerek üreyi ve fazla suyu idrar hâlinde ayırırım. Ben hangi organım?',
    targetOrganId: 'bobrekler',
    filterSystemId: 'bosaltim',
    successMsg: 'Harika! Böbrekler kanı süzerek zararlı atıkları uzaklaştırır ve vücudun su dengesini korur.',
    wrongHint: 'Bu organ idrarı süzen ana organ değil. İpucu: Bel hizasında bulunan fasulye biçimli çift organa (10 numara) odaklan.'
  },
  {
    id: 'act-bs-mcq',
    systemId: 'bosaltim',
    type: 'mcq',
    duration: 'long',
    title: 'Boşaltım Yolu ve Yardımcı Organlar',
    instruction: 'Soruyu dikkatlice oku veya dinle, doğru cevabı işaretle.',
    question: 'Aşağıdaki organlardan hangisi böbreklerde oluşan idrarı idrar kesesine taşımakla görevlidir?',
    options: [
      'Üreter (İdrar borusu)',
      'Soluk borusu',
      'Yemek borusu',
      'Atardamar'
    ],
    correctIndex: 0,
    correctFeedback: 'Doğru cevap! Üreter (idrar borusu), böbreklerde oluşan idrarı idrar kesesine taşır.',
    wrongFeedback: 'İpucu: Böbrekler ile idrar kesesi arasında bağlantı kuran ince kanalın adı üreter (idrar borusu) olarak adlandırılır.'
  },

  // 6. SİNİR SİSTEMİ
  {
    id: 'act-sr-scenario',
    systemId: 'sinir',
    type: 'scenario',
    duration: 'short',
    title: 'Senaryo: Sıcak Çaydanlıktan Eli Hızla Çekmek',
    instruction: 'Günlük yaşam olayını oku ve bu ani koruyucu tepkiyi yöneten merkezi seç.',
    scenarioText: 'Kerem mutfakta fark etmeden sıcak bir çaydanlığa dokundu ve hiç düşünmeden elini anında geri çekti. Vücudumuzu tehlikelerden koruyan bu hızlı refleks tepkisini öncelikli olarak hangi yapı yönetir?',
    options: [
      'Omurilik',
      'Mide',
      'Akciğer',
      'Tiroit bezi'
    ],
    correctIndex: 0,
    correctFeedback: 'Çok doğru! Omurilik, ani tehlikelere karşı çok hızlı verilen refleks hareketlerini yöneterek vücudumuzu korur.',
    wrongFeedback: 'Tekrar düşünelim: Düşünmeye vakit kalmadan gerçekleşen hızlı refleks tepkileri merkezi sinir sistemindeki omurilik tarafından yönetilir.'
  },
  {
    id: 'act-sr-match',
    systemId: 'sinir',
    type: 'matching',
    duration: 'long',
    title: 'Merkezi Sinir Sistemi Bölümlerini Eşleştir',
    instruction: 'Merkezi sinir sisteminin her bir bölümünü doğru göreviyle eşleştir.',
    pairs: [
      { id: 'n1', left: 'Beyin', right: 'Öğrenme, hafıza, düşünme ve istemli hareketleri yönetir.' },
      { id: 'n2', left: 'Beyincik', right: 'Kas uyumu ve vücut dengesini sağlar.' },
      { id: 'n3', left: 'Omurilik Soğanı', right: 'Solunum, kalp atışı ve yutma gibi hayati olayları yönetir.' },
      { id: 'n4', left: 'Omurilik', right: 'Refleksleri yönetir ve beyinle vücut arasında iletim sağlar.' }
    ],
    successMsg: 'Harika iş! Merkezi sinir sisteminin dört ana bölümünü eksiksiz ayırabiliyorsun.'
  },

  // 7. DUYU ORGANLARI
  {
    id: 'act-dy-scenario',
    systemId: 'duyu',
    type: 'scenario',
    duration: 'short',
    title: 'Senaryo: Nezle Olunca Neden Yemeklerin Tadı Azalır?',
    instruction: 'Aşağıdaki günlük durumun bilimsel açıklamasını seç.',
    scenarioText: 'Elif grip olup burnu tıkandığında en sevdiği çorbanın tadını her zamanki kadar iyi alamadığını fark etti. Bu durum duyu organlarıyla ilgili hangi gerçeği gösterir?',
    options: [
      'Koku alma (burun) ve tat alma (dil) duyuları birbiriyle yakından ilişkili çalışır.',
      'Nezle olduğumuzda dilimizdeki tüm tat tomurcukları tamamen yok olur.',
      'Tat alma duyusu yalnızca kulaklarımız tarafından yönetilir.',
      'Gözlerimiz kapalıyken hiçbir şeyin tadını hissedemeyiz.'
    ],
    correctIndex: 0,
    correctFeedback: 'Aferin! Yiyeceklerin kokusunu alamadığımızda tat alma deneyimimiz de zayıflar; çünkü koku ve tat alma duyuları birlikte çalışır.',
    wrongFeedback: 'İpucu: Dilimizdeki tat tomurcukları çalışmaya devam eder; ancak burnumuz tıkandığında yiyeceğin kokusu sarı bölgeye ulaşamadığı için tadı eksik algılarız.'
  },
  {
    id: 'act-dy-tf',
    systemId: 'duyu',
    type: 'truefalse',
    duration: 'long',
    title: 'Duyu Organları: Doğru mu, Yanlış mı?',
    instruction: 'Beş duyu organımız hakkındaki bilgileri kontrol et.',
    statements: [
      {
        text: 'Deri yalnızca dokunma duyusu organı değil, aynı zamanda vücudumuzun en büyük organıdır.',
        answer: true,
        explanation: 'Doğru! Deri sıcaklığı, basıncı ve ağrıyı algılar; ayrıca vücudu korur ve terleme ile boşaltıma destek olur.'
      },
      {
        text: 'İç kulakta bulunan yarım daire kanalları sadece tat almamıza yardımcı olur.',
        answer: false,
        explanation: 'İpucu: İç kulaktaki yarım daire kanalları beyincikle birlikte vücudumuzun dengesini sağlamaya yardım eder.'
      },
      {
        text: 'Gözde görüntünün oluştuğu bölge ağ tabakadaki sarı lekedir.',
        answer: true,
        explanation: 'Doğru! Işık mercekten geçip sarı leke üzerine düşer, görme sinirleri görüntüyü beyne taşır.'
      }
    ]
  },

  // 8. ENDOKRİN SİSTEM
  {
    id: 'act-en-mcq',
    systemId: 'endokrin',
    type: 'mcq',
    duration: 'short',
    title: 'Kan Şekerini Düzenleyen İç Salgı Bezi',
    instruction: 'Endokrin sistemle ilgili soruyu oku veya dinle, doğru seçeneği işaretle.',
    question: 'İnsülin ve glukagon hormonlarını salgılayarak kan şekerini dengede tutan iç salgı bezi hangisidir?',
    options: [
      'Pankreas',
      'Tiroit bezi',
      'Böbrek üstü bezi',
      'Hipofiz bezi'
    ],
    correctIndex: 0,
    correctFeedback: 'Tebrikler! Pankreas, yüksek kan şekerini insülin ile düşürür, düşük kan şekerini glukagon ile dengeler.',
    wrongFeedback: 'Küçük bir ipucu: Tiroit metabolizmayı, böbrek üstü bezi adrenalini, hipofiz büyüme hormonunu salgılar. Kan şekerini düzenleyen bez pankreastır.'
  },
  {
    id: 'act-en-match',
    systemId: 'endokrin',
    type: 'matching',
    duration: 'long',
    title: 'İç Salgı Bezleri ve Hormonları Eşleştir',
    instruction: 'Her iç salgı bezini salgıladığı hormon veya temel göreviyle eşleştir.',
    pairs: [
      { id: 'e1', left: 'Hipofiz Bezi', right: 'Büyüme hormonunu salgılar, diğer bezleri denetler.' },
      { id: 'e2', left: 'Tiroit Bezi', right: 'Tiroksin hormonu ile metabolizma hızını düzenler.' },
      { id: 'e3', left: 'Böbrek Üstü Bezi', right: 'Korku ve heyecan anında adrenalin salgılar.' },
      { id: 'e4', left: 'Pankreas', right: 'İnsülin ve glukagon ile kan şekerini dengeler.' }
    ],
    successMsg: 'Harika! Endokrin sistemin temel bezlerini ve hormonlarını doğru eşleştirdin.'
  },

  // 9. ÜREME SİSTEMİ (İLERİ DÜZEY EK KEŞİF)
  {
    id: 'act-ur-order',
    systemId: 'ureme',
    type: 'ordering',
    duration: 'short',
    title: 'Ek Keşif: İnsanda Büyüme ve Gelişme Aşamaları',
    instruction: 'İleri düzey ek keşif etkinliği: Döllenmeden doğuma kadar gelişim basamaklarını doğru sıraya koy.',
    items: [
      { id: 'u1', text: 'Döllenme (Yumurta ve sperm çekirdeklerinin birleşmesi)' },
      { id: 'u2', text: 'Zigot (Oluşan ilk tek hücre)' },
      { id: 'u3', text: 'Embriyo (İlk iki aylık hızlı gelişim dönemi)' },
      { id: 'u4', text: 'Fetüs (İkinci aydan doğuma kadar organların belirginleşmesi)' },
      { id: 'u5', text: 'Bebek (Gelişimini tamamlayarak dünyaya gelmesi)' }
    ],
    correctOrder: ['u1', 'u2', 'u3', 'u4', 'u5'],
    successMsg: 'Harika! Büyüme ve gelişmenin bilimsel sıralamasını başarıyla tamamladın.',
    hintMsg: 'Sıralamayı tekrar gözden geçirelim: Önce döllenme ile zigot oluşur, ardından sırasıyla embriyo, fetüs ve bebek aşamaları gelir.'
  },
  {
    id: 'act-ur-tf',
    systemId: 'ureme',
    type: 'truefalse',
    duration: 'long',
    title: 'Ek Keşif: Büyüme, Gelişme ve Ergenlik',
    instruction: 'Üreme sistemi ve sağlıklı gelişimle ilgili ifadeleri değerlendir.',
    statements: [
      {
        text: 'Döllenme sonucunda oluşan yeni canlının ilk hücresine zigot adı verilir.',
        answer: true,
        explanation: 'Doğru! Yumurta ve sperm hücresinin birleşmesiyle oluşan ilk tek hücreye zigot denir.'
      },
      {
        text: 'Embriyonun gelişip büyüdüğü koruyucu yapı döl yatağıdır (rahim).',
        answer: true,
        explanation: 'Doğru! Döl yatağı, embriyo ve fetüsün doğum gerçekleşene kadar güvenle geliştiği organdır.'
      },
      {
        text: 'Ergenlik dönemi yalnızca birkaç günde tamamlanan olağandışı bir durumdur.',
        answer: false,
        explanation: 'İpucu: Ergenlik, çocukluktan yetişkinliğe geçişte yıllar içinde gerçekleşen tamamen doğal ve sağlıklı bir büyüme dönemidir.'
      }
    ]
  }
];
