/* ==========================================================================
   Vücudumu Keşfediyorum – Etkileşimli Anatomi Modeli Organ Veri Bankası
   Koordinatlar gerçek 413x740 insan anatomisi görseline (assets/human-anatomy.png)
   birebir hizalanmıştır.
   ========================================================================== */

window.VK = window.VK || {};

window.VK.ANATOMY_IMAGE = {
  src: '../assets/human-anatomy.png',
  width: 413,
  height: 740
};

// Bölge numarasına (1..16) özel detay görselleri (sıfır 404, anında yükleme)
window.VK.CUSTOM_ORGAN_IMAGES = {
  1: '../assets/organs/1.jpg',
  2: '../assets/organs/2.jpg',
  3: '../assets/organs/3.jpg',
  4: '../assets/organs/4.jpg',
  5: '../assets/organs/5.jpg',
  6: '../assets/organs/6.jpg',
  7: '../assets/organs/7.png',
  8: '../assets/organs/8.jpg',
  9: '../assets/organs/9.jpg',
  10: '../assets/organs/10.jpg',
  11: '../assets/organs/11.jpg',
  12: '../assets/organs/12.jpg',
  13: '../assets/organs/13.jpg',
  14: '../assets/organs/14.jpg',
  15: '../assets/organs/15.jpg',
  16: '../assets/organs/16.jpg'
};

window.VK.ORGANS = [
  {
    id: 'beyin',
    pin: 1,
    name: 'Beyin ve Beyincik',
    systemId: 'sinir',
    systemName: 'Sinir Sistemi',
    location: 'Kafatası kemiklerinin içinde, başın üst ve arka kısmında yer alır.',
    primaryFunction: 'Beyin; düşünme, öğrenme, hafıza ve istemli hareketleri yönetir. Beyincik ise kas uyumu ve vücut dengesini sağlar.',
    dailyLifeExample: 'Matematik problemi çözerken beynin, bisiklet sürerken dengeni korumanı sağlayan ise beyinciğin aktif çalışır.',
    pinX: 206,
    pinY: 46,
    zones: [{ type: 'ellipse', cx: 206, cy: 48, rx: 32, ry: 22 }],
    zoomFocus: { xPct: 50, yPct: 6.5, scale: 3.1 },
    altText: 'Gerçek insan anatomisi görselinde kafatası içindeki kıvrımlı beyin bölgesi.',
    spokenSummary: 'Beyin ve beyincik, sinir sisteminin merkezidir. Kafatası içinde korunur. Beyin düşünme, öğrenme, hafıza ve duyu bilgilerini değerlendirme görevini yapar. Beyincik ise vücudumuzun dengesini sağlar.'
  },
  {
    id: 'goz-duyu',
    pin: 2,
    name: 'Göz ve Duyu Organları',
    systemId: 'duyu',
    systemName: 'Duyu Organları',
    location: 'Gözler, kulaklar, burun ve dil baş bölgesinde; deri ise tüm vücut yüzeyinde bulunur.',
    primaryFunction: 'Çevredeki ışık, ses, koku, tat ve dokunma uyarılarını özel almaçlarla algılayıp beyne iletir.',
    dailyLifeExample: 'Trafikte yeşil ışığı gözünle görür, yaklaşan aracın sesini kulağınla duyar ve güvenli biçimde karşıya geçersin.',
    pinX: 230,
    pinY: 77,
    zones: [{ type: 'ellipse', cx: 207, cy: 78, rx: 28, ry: 14 }],
    zoomFocus: { xPct: 50, yPct: 10.5, scale: 3.4 },
    altText: 'İnsan anatomisi görselinde gözler, burun ve kulakların yer aldığı yüz ve baş bölgesi.',
    spokenSummary: 'Göz, kulak, burun, dil ve deri beş duyu organımızdır. Çevremizdeki ışık, ses, koku, tat ve sıcaklık gibi uyarıları algılayarak değerlendirilmek üzere beyne iletirler.'
  },
  {
    id: 'tiroit',
    pin: 3,
    name: 'Tiroit ve İç Salgı Bezleri',
    systemId: 'endokrin',
    systemName: 'Endokrin Sistem',
    location: 'Tiroit bezi boynun ön kısmında, soluk borusunun hemen önünde yer alır; hipofiz ise beynin tabanındadır.',
    primaryFunction: 'Kana hormon salgılayarak büyüme, gelişme, enerji hızı (metabolizma) ve iç dengeyi düzenler.',
    dailyLifeExample: 'Büyüme çağında boyunun uzaması ve vücudunun enerjiyi dengeli kullanması iç salgı bezlerinin ürettiği hormonlarla desteklenir.',
    pinX: 184,
    pinY: 140,
    targetX: 206,
    targetY: 144,
    zones: [{ type: 'ellipse', cx: 206, cy: 144, rx: 18, ry: 12 }],
    zoomFocus: { xPct: 50, yPct: 19.5, scale: 3.4 },
    altText: 'İnsan anatomisi görselinde boyun ön bölgesindeki tiroit bezi konumu.',
    spokenSummary: 'Tiroit bezi, boynun ön kısmında bulunan kelebek şeklindeki iç salgı bezidir. Tiroksin hormonu üreterek büyüme, gelişme ve vücudumuzdaki enerji kullanım hızını düzenler.'
  },
  {
    id: 'soluk-borusu',
    pin: 4,
    name: 'Soluk Borusu',
    systemId: 'solunum',
    systemName: 'Solunum Sistemi',
    location: 'Boyun bölgesinden göğüs boşluğuna uzanır ve iki kola (bronşlara) ayrılarak akciğerlere bağlanır.',
    primaryFunction: 'Burun, yutak ve gırtlaktan gelen havayı kıkırdak halkalı açık yapısı sayesinde akciğerlere iletir.',
    dailyLifeExample: 'Derin bir nefes aldığında havanın akciğerlerine rahatça ulaşmasını soluk borusunun kapanmayan kıkırdak halkaları sağlar.',
    pinX: 207,
    pinY: 168,
    zones: [{ type: 'ellipse', cx: 207, cy: 166, rx: 14, ry: 22 }],
    zoomFocus: { xPct: 50, yPct: 22.5, scale: 3.2 },
    altText: 'İnsan anatomisi görselinde boyundan göğüs boşluğuna inen soluk borusu ve ana bronşlar.',
    spokenSummary: 'Soluk borusu, solunum sisteminin hava taşıyan kanalıdır. Kıkırdak halkaları sayesinde sürekli açık kalır ve havayı bronşlar aracılığıyla akciğerlere ulaştırır.'
  },
  {
    id: 'akcigerler',
    pin: 5,
    name: 'Akciğerler',
    systemId: 'solunum',
    systemName: 'Solunum Sistemi',
    location: 'Göğüs boşluğunda, kalbin sağında ve solunda göğüs kafesi tarafından korunur.',
    primaryFunction: 'İçindeki milyonlarca alveol sayesinde solunan havadaki oksijeni kana geçirir ve kandaki karbondioksiti dışarı verir.',
    dailyLifeExample: 'Koşup oynadıktan sonra hızlı nefes alıp vermen, akciğerlerinin kaslarına daha fazla oksijen sağlamak için çalışmasındandır.',
    pinX: 173,
    pinY: 204,
    zones: [
      { type: 'ellipse', cx: 175, cy: 208, rx: 24, ry: 34 },
      { type: 'ellipse', cx: 238, cy: 208, rx: 22, ry: 32 }
    ],
    zoomFocus: { xPct: 50, yPct: 28, scale: 2.5 },
    altText: 'İnsan anatomisi görselinde göğüs kafesi içindeki sağ ve sol akciğerler.',
    spokenSummary: 'Akciğerler, göğüs kafesinin içinde yer alan temel solunum organlarımızdır. İçindeki alveol adı verilen hava keseciklerinde oksijen kana geçer, karbondioksit dışarı atılır.'
  },
  {
    id: 'kalp',
    pin: 6,
    name: 'Kalp',
    systemId: 'dolasim',
    systemName: 'Dolaşım Sistemi',
    location: 'Göğüs kafesinin içinde, iki akciğerin arasında ve hafifçe sol tarafa yatık konumda bulunur.',
    primaryFunction: 'Dört odacıklı güçlü kas yapısıyla kanı tüm vücuda ve akciğerlere kesintisiz olarak pompalar.',
    dailyLifeExample: 'Elini göğsünün sol tarafına koyduğunda hissettiğin düzenli atış, kalbinin her dakika milyarlarca hücreye kan göndermesidir.',
    pinX: 218,
    pinY: 218,
    zones: [{ type: 'ellipse', cx: 216, cy: 217, rx: 21, ry: 25 }],
    zoomFocus: { xPct: 52, yPct: 29.2, scale: 3.2 },
    altText: 'İnsan anatomisi görselinde iki akciğer arasında yer alan kalp ve ana damarlar.',
    spokenSummary: 'Kalp, dolaşım sisteminin merkezindeki kaslı pompadır. Göğüs kafesinin ortasında, hafifçe sola yatık durur. Oksijen ve besin taşıyan kanı damarlar yoluyla tüm vücuda pompalar.'
  },
  {
    id: 'karaciger',
    pin: 7,
    name: 'Karaciğer',
    systemId: 'sindirim',
    systemName: 'Sindirim Sistemi',
    location: 'Karın boşluğunun sağ üst kısmında, diyaframın hemen altında yer alır.',
    primaryFunction: 'Sindirime yardımcı bir organdır; safra sıvısını üreterek yağların fiziksel sindirimini kolaylaştırır.',
    dailyLifeExample: 'Zeytinyağlı bir salata yediğinde karaciğerin ürettiği safra, yağları küçük damlacıklara ayırarak sindirimi hızlandırır.',
    pinX: 186,
    pinY: 267,
    zones: [{ type: 'ellipse', cx: 190, cy: 268, rx: 28, ry: 19 }],
    zoomFocus: { xPct: 46, yPct: 36, scale: 3.1 },
    altText: 'İnsan anatomisi görselinde karın sağ üst bölümünde bulunan karaciğer.',
    spokenSummary: 'Karaciğer, sindirime yardımcı önemli bir organdır. Karın boşluğunun sağ üst kısmında bulunur. Ürettiği safra sıvısı ile yağların fiziksel sindirimine yardımcı olur.'
  },
  {
    id: 'mide',
    pin: 8,
    name: 'Mide',
    systemId: 'sindirim',
    systemName: 'Sindirim Sistemi',
    location: 'Karın boşluğunun sol üst kısmında, yemek borusunun devamında yer alır.',
    primaryFunction: 'Mide, sindirim sisteminin bir parçasıdır. Besinleri kas hareketleri (fiziksel sindirim) ve mide öz suyu (kimyasal sindirim) yardımıyla karıştırarak proteinlerin kimyasal sindirimini başlatır.',
    dailyLifeExample: 'Yemekten sonra midenin besinleri bulamaç hâline getirip ince bağırsağa hazırlaması birkaç saat boyunca sessizce devam eder.',
    pinX: 226,
    pinY: 279,
    zones: [{ type: 'ellipse', cx: 223, cy: 278, rx: 21, ry: 18 }],
    zoomFocus: { xPct: 54, yPct: 37.5, scale: 3.2 },
    altText: 'İnsan anatomisi görselinde karın sol üst kısmında yer alan kaslı mide.',
    spokenSummary: 'Mide, sindirim sisteminin bir parçasıdır. Besinleri kas hareketleri ve mide sıvıları yardımıyla karıştırarak sindirime devam eder ve proteinlerin kimyasal sindirimini başlatır.'
  },
  {
    id: 'pankreas',
    pin: 9,
    name: 'Pankreas',
    systemId: 'endokrin',
    systemName: 'Endokrin ve Sindirim Sistemi',
    location: 'Midenin hemen altında ve arka kısmında yatay olarak konumlanır.',
    primaryFunction: 'Hem insülin-glukagon hormonlarıyla kan şekerini düzenler hem de pankreas öz suyu ile ince bağırsakta kimyasal sindirime yardım eder.',
    dailyLifeExample: 'Meyve veya öğün tükettikten sonra kan şekerinin sağlıklı aralıkta kalmasını pankreasın salgıladığı insülin sağlar.',
    pinX: 205,
    pinY: 300,
    zones: [{ type: 'ellipse', cx: 205, cy: 300, rx: 20, ry: 9 }],
    zoomFocus: { xPct: 50, yPct: 40.5, scale: 3.4 },
    altText: 'İnsan anatomisi görselinde midenin hemen altında uzanan sarımsı pankreas.',
    spokenSummary: 'Pankreas, hem endokrin hem de sindirim sisteminde görev yapan karma bir bezdir. İnsülin ve glukagon hormonlarıyla kan şekerini düzenler, ayrıca sindirim enzimleri üretir.'
  },
  {
    id: 'bobrekler',
    pin: 10,
    name: 'Böbrekler',
    systemId: 'bosaltim',
    systemName: 'Boşaltım Sistemi',
    location: 'Karın boşluğunun arka duvarında, bel hizasında omurganın iki yanında bulunur (bu önden görünümde bağırsakların arkasında yer alır).',
    primaryFunction: 'Kanı süzerek üre, fazla su ve madensel tuzları ayırır; idrarı oluşturarak vücudun su dengesini korur.',
    dailyLifeExample: 'Gün boyunca düzenli su içtiğinde böbreklerin kanı çok daha kolay süzer ve zararlı atıkları vücuttan uzaklaştırır.',
    pinX: 158,
    pinY: 302,
    zones: [
      { type: 'ellipse', cx: 168, cy: 304, rx: 14, ry: 20, dashed: true },
      { type: 'ellipse', cx: 244, cy: 304, rx: 14, ry: 20, dashed: true }
    ],
    zoomFocus: { xPct: 50, yPct: 41.5, scale: 2.5 },
    altText: 'Bel hizasında, karın arka duvarında omurganın iki yanındaki böbrek konumları.',
    spokenSummary: 'Böbrekler, boşaltım sisteminin temel organlarıdır. Bel hizasında, karın arka duvarında iki adet bulunur. Kanı süzerek üre ve fazla suyu idrar hâlinde ayırırlar.'
  },
  {
    id: 'ince-bagirsak',
    pin: 11,
    name: 'İnce Bağırsak',
    systemId: 'sindirim',
    systemName: 'Sindirim Sistemi',
    location: 'Karın boşluğunun orta ve alt kısmında kıvrımlı bir yapı hâlinde yer alır.',
    primaryFunction: 'Karbonhidrat, protein ve yağların kimyasal sindiriminin tamamlandığı ve besinlerin villuslar aracılığıyla kana emildiği organdır.',
    dailyLifeExample: 'Kahvaltıda yediğin peynir, ekmek ve zeytindeki besin maddeleri ince bağırsaktan kana geçerek gün boyu enerji verir.',
    pinX: 206,
    pinY: 340,
    zones: [{ type: 'ellipse', cx: 206, cy: 340, rx: 32, ry: 26 }],
    zoomFocus: { xPct: 50, yPct: 45.8, scale: 2.8 },
    altText: 'İnsan anatomisi görselinde karın ortasında kıvrımlı biçimde uzanan ince bağırsak.',
    spokenSummary: 'İnce bağırsak, tüm besinlerin kimyasal sindiriminin tamamlandığı organdır. İç yüzeyindeki villus yapıları sayesinde sindirilen besinler kana emilir.'
  },
  {
    id: 'kalin-bagirsak',
    pin: 12,
    name: 'Kalın Bağırsak',
    systemId: 'sindirim',
    systemName: 'Sindirim Sistemi',
    location: 'Karın boşluğunda ince bağırsağın etrafını bir çerçeve gibi sarar.',
    primaryFunction: 'Besin posalarında kalan su, mineral ve bazı vitaminleri geri emer; atıkları anüse iletir. Burada kimyasal sindirim yapılmaz.',
    dailyLifeExample: 'Lifli sebze ve meyveler tüketmek kalın bağırsağın düzenli çalışmasını ve vücudun su dengesini korumasını destekler.',
    pinX: 247,
    pinY: 328,
    zones: [
      { type: 'ellipse', cx: 242, cy: 332, rx: 14, ry: 32 },
      { type: 'ellipse', cx: 171, cy: 332, rx: 14, ry: 32 }
    ],
    zoomFocus: { xPct: 50, yPct: 44.5, scale: 2.6 },
    altText: 'İnsan anatomisi görselinde ince bağırsağı çerçeve gibi saran kalın bağırsak.',
    spokenSummary: 'Kalın bağırsak, ince bağırsağı çevreler. Burada sindirim yapılmaz; su, mineral ve bazı vitaminlerin geri emilimi tamamlanır.'
  },
  {
    id: 'idrar-kesesi',
    pin: 13,
    name: 'İdrar Kesesi (Mesane)',
    systemId: 'bosaltim',
    systemName: 'Boşaltım Sistemi',
    location: 'Karın boşluğunun en alt kısmında, leğen kemiklerinin içinde bulunur.',
    primaryFunction: 'Üreterlerle böbreklerden gelen idrarı esnek kas duvarı içinde geçici olarak depolar ve üretra ile atılımına hazırlar.',
    dailyLifeExample: 'İdrar kesesi dolduğunda sinir sistemi tuvalete gitme ihtiyacını haber verir; bu ihtiyacı ertelememek boşaltım sağlığını korur.',
    pinX: 206,
    pinY: 387,
    zones: [{ type: 'ellipse', cx: 206, cy: 387, rx: 18, ry: 13 }],
    zoomFocus: { xPct: 50, yPct: 52.3, scale: 3.3 },
    altText: 'İnsan anatomisi görselinde leğen kemiği içinde bulunan idrar kesesi.',
    spokenSummary: 'İdrar kesesi, yani mesane, böbreklerden üreter ile gelen idrarı dışarı atılıncaya kadar geçici olarak depolayan esnek organdır.'
  },
  {
    id: 'iskelet-kemik',
    pin: 14,
    name: 'İskelet ve Kemikler',
    systemId: 'destek-hareket',
    systemName: 'Destek ve Hareket Sistemi',
    location: 'Kafatası, göğüs kafesi (kaburgalar), omurga, kol ve bacaklar boyunca tüm vücudun iç çatısını oluşturur.',
    primaryFunction: 'Vücuda dik duruş ve şekil kazandırır, iç organları korur, mineral depolar ve eklemlerle birlikte hareket etmemizi sağlar.',
    dailyLifeExample: 'Göğüs kafesi kemiklerin kalbini ve akciğerlerini korurken, diz eklemin ve bacak kemiklerin koşup zıplamanı sağlar.',
    pinX: 173,
    pinY: 562,
    zones: [
      { type: 'ellipse', cx: 174, cy: 565, rx: 18, ry: 44 },
      { type: 'ellipse', cx: 164, cy: 245, rx: 22, ry: 24 }
    ],
    zoomFocus: { xPct: 43, yPct: 75.5, scale: 2.8 },
    altText: 'İnsan anatomisi görselinde kaburga kemikleri, diz eklemi ve kaval kemiği.',
    spokenSummary: 'İskelet ve kemikler, destek ve hareket sistemimizin temel çatısıdır. Vücudumuza şekil verir, iç organlarımızı korur ve eklemlerle hareket etmemizi sağlar.'
  },
  {
    id: 'kaslar',
    pin: 15,
    name: 'Çizgili Kaslar',
    systemId: 'destek-hareket',
    systemName: 'Destek ve Hareket Sistemi',
    location: 'Kol, omuz, gövde ve uyluk kemiklerinin etrafını sarar.',
    primaryFunction: 'İsteğimizle hızlı kasılıp gevşeyerek kemikleri hareket ettirir. Çiftler hâlinde zıt çalışırlar.',
    dailyLifeExample: 'Kolunu büktüğünde ön kol kasın kasılırken arka kol kasın gevşer; bu sayede okul çantanı kaldırabilirsin.',
    pinX: 289,
    pinY: 246,
    zones: [
      { type: 'ellipse', cx: 289, cy: 248, rx: 19, ry: 46 },
      { type: 'ellipse', cx: 240, cy: 465, rx: 24, ry: 52 }
    ],
    zoomFocus: { xPct: 70, yPct: 33.5, scale: 2.8 },
    altText: 'İnsan anatomisi görselinde kol ve bacak kemiklerine tutunan çizgili kas lifleri.',
    spokenSummary: 'Çizgili kaslar, kemiklere bağlı olan ve isteğimizle çalışan kaslardır. Biri kasılırken diğeri gevşeyerek yürüme, koşma ve yazı yazma gibi hareketleri yapmamızı sağlar.'
  },
  {
    id: 'ureme-yapilari',
    pin: 16,
    name: 'Üreme Yapıları (Ek Keşif)',
    systemId: 'ureme',
    systemName: 'Üreme Sistemi (Ek Keşif)',
    location: 'Karın alt bölgesinde, leğen kemiklerinin koruduğu alanda bulunur.',
    primaryFunction: 'Üreme hücrelerinin oluşmasını ve yeni bir insan bireyinin sağlıklı biçimde büyüyüp gelişmesini sağlar (7. sınıf ek keşif konusu).',
    dailyLifeExample: 'Canlıların nesillerini sürdürmesi ve anne karnındaki bebeğin 9 ay boyunca güvenle büyümesi bu sistemin bilimsel görevidir.',
    pinX: 206,
    pinY: 420,
    zones: [{ type: 'ellipse', cx: 206, cy: 418, rx: 22, ry: 16, dashed: true }],
    zoomFocus: { xPct: 50, yPct: 56, scale: 2.6 },
    altText: 'Üreme, büyüme ve gelişme sürecini temsil eden anatomik alt gövde bölgesi.',
    spokenSummary: 'Üreme sistemi, ileri düzey ek keşif konusudur. Üreme hücrelerinin oluşmasını, döllenmeyi ve anne karnında yeni bir bireyin güvenle büyüyüp gelişmesini sağlar.'
  }
];
