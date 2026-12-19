/* ==========================================================================
   Vücudumu Keşfediyorum – 9 İnsan Vücudu Sistemi Veri Bankası
   MEB 6. Sınıf Fen Bilimleri Kazanımları ile Uyumlu (Üreme: Ek Keşif / 7. Sınıf)
   ========================================================================== */

window.VK = window.VK || {};

window.VK.REFERENCES = [
  {
    title: 'T.C. Millî Eğitim Bakanlığı (MEB) – Fen Bilimleri Dersi Öğretim Programı (6. ve 7. Sınıf)',
    detail: 'Vücudumuzdaki Sistemler, Denetleyici ve Düzenleyici Sistemler, Duyu Organları ve Sistemlerin Sağlığı kazanımları.'
  },
  {
    title: 'MEB 6. Sınıf Fen Bilimleri Ders Kitabı',
    detail: 'Destek ve hareket, sindirim, dolaşım, solunum, boşaltım, sinir, endokrin sistemler ve duyu organları temel konu anlatımları.'
  },
  {
    title: 'MEB 7. Sınıf Fen Bilimleri Ders Kitabı (Ek Keşif Referansı)',
    detail: 'İnsanda üreme, büyüme ve gelişme konusunun yaş düzeyine uygun temel bilimsel kavramları.'
  },
  {
    title: 'CAST – Universal Design for Learning (UDL) Guidelines 3.0 & W3C WCAG 2.2 AA',
    detail: 'Kapsayıcı dijital öğrenme tasarımı, çoklu temsil, katılım, ifade ve erişilebilirlik standartları.'
  }
];

window.VK.SYSTEMS = [
  {
    id: 'destek-hareket',
    code: 'DH-01',
    name: 'Destek ve Hareket Sistemi',
    shortDesc: 'Vücudumuza şekil verir, iç organlarımızı korur ve hareket etmemizi sağlar.',
    colorToken: 'blue',
    accentHex: '#2878E5',
    softHex: '#EBF3FE',
    mebStatus: 'meb6',
    mebLabel: '6. Sınıf MEB Müfredatı',
    unitLabel: 'Vücudumuzdaki Sistemler',
    iconType: 'skeleton',
    overview: 'Destek ve hareket sistemi; kemikler, kıkırdak, eklemler ve kaslardan oluşur. İskeletimiz vücudumuzu dik tutar, beyin ve kalp gibi hayati organları dış darbelerden korur. Kaslar kasılıp gevşeyerek kemiklerle birlikte hareket etmemizi sağlar.',
    organs: [
      {
        name: 'Kemikler (Uzun, Kısa, Yassı)',
        role: 'Vücuda destek ve şekil verir, mineral depolar ve kan hücresi üretiminde rol alır. Kol ve bacaklarda uzun, el-ayak bileklerinde kısa, kafatası ve göğüs kafesinde yassı kemikler bulunur.'
      },
      {
        name: 'Kıkırdak',
        role: 'Kemik uçlarında sürtünmeyi azaltır, uzun kemiklerin boyca uzamasına yardımcı olur. Burun ucu, kulak kepçesi ve soluk borusunda esneklik sağlar.'
      },
      {
        name: 'Eklemler (Oynar, Yarı Oynar, Oynamaz)',
        role: 'Kemiklerin birleştiği yerlerdir. Diz ve dirsekte oynar, omurgada yarı oynar, kafatasında oynamaz eklemler bulunur.'
      },
      {
        name: 'Kaslar (Çizgili, Düz, Kalp Kası)',
        role: 'Çizgili kaslar isteğimizle hızlı çalışır (kol-bacak), düz kaslar istemsiz ve yavaş çalışır (mide-bağırsak), kalp kası ise istemsiz ama güçlü ve ritmik çalışır.'
      }
    ],
    steps: [
      {
        title: '1. Hareket Kararı',
        text: 'Bir kalemi kaldırmak veya yürümek istediğimizde beyin, çizgili kaslara sinirler aracılığıyla uyarı gönderir.'
      },
      {
        title: '2. Kasların Kasılması ve Gevşemesi',
        text: 'Kol kasları gibi çizgili kaslar çiftler hâlinde zıt çalışır: biri kasılırken diğeri gevşer.'
      },
      {
        title: '3. Eklemlerde Hareket',
        text: 'Kasılan kas, bağlı olduğu kemiği oynar eklem çevresinde çekerek kol veya bacağın bükülmesini sağlar.'
      },
      {
        title: '4. Koruma ve Denge',
        text: 'Hareket ederken omurga ve kıkırdak dokular sarsıntıyı azaltır, göğüs kafesi ise kalp ve akciğerleri korur.'
      }
    ],
    dailyLife: 'Okul çantanı iki omzuna dengeli takmak, sırtını dik tutarak oturmak, düzenli egzersiz yapmak ve kalsiyum ile D vitamini açısından dengeli beslenmek kemik ve kas sağlığını güçlendirir.',
    connections: [
      { systemId: 'sinir', text: 'Sinir sistemi, çizgili kaslara ne zaman kasılıp gevşeyeceğini iletir.' },
      { systemId: 'dolasim', text: 'Dolaşım sistemi kaslara çalışmak için gereken oksijen ve besini taşır.' }
    ],
    glossary: [
      { term: 'İskelet', def: 'Vücudumuzdaki tüm kemiklerin ve kıkırdakların birleşerek oluşturduğu destek çatısı.' },
      { term: 'Oynar Eklem', def: 'Kol, bacak, diz ve dirsek gibi bölgelerde geniş hareket sağlayan eklem türü.' },
      { term: 'Çizgili Kas', def: 'İsteğimizle çalışan, kemiklere bağlı ve hızlı kasılıp çabuk yorulan kas türü.' }
    ]
  },
  {
    id: 'sindirim',
    code: 'SN-02',
    name: 'Sindirim Sistemi',
    shortDesc: 'Besinleri kana geçebilecek kadar küçük parçalara ayırarak vücudumuza enerji hazırlar.',
    colorToken: 'orange',
    accentHex: '#FFAA42',
    softHex: '#FFF4E6',
    mebStatus: 'meb6',
    mebLabel: '6. Sınıf MEB Müfredatı',
    unitLabel: 'Vücudumuzdaki Sistemler',
    iconType: 'stomach',
    overview: 'Yediğimiz besinler büyük yapılıdır ve hücrelerimize doğrudan geçemez. Sindirim sistemi, besinleri önce çiğneme ve kas hareketleriyle (fiziksel sindirim), ardından enzim adı verilen özel salgılarla (kimyasal sindirim) en küçük yapı taşlarına ayırır.',
    organs: [
      {
        name: 'Ağız',
        role: 'Sindirimin başladığı yerdir. Dişler fiziksel sindirim yapar; tükürük sıvısı ise karbonhidratların kimyasal sindirimini başlatır.'
      },
      {
        name: 'Yutak ve Yemek Borusu',
        role: 'Çiğnenmiş besinleri ağızdan mideye iletir. Bu iki organda kimyasal sindirim gerçekleşmez.'
      },
      {
        name: 'Mide',
        role: 'Kaslı yapısıyla besinleri çalkalar (fiziksel sindirim) ve mide öz suyu ile proteinlerin kimyasal sindirimini başlatır.'
      },
      {
        name: 'İnce Bağırsak',
        role: 'Karbonhidrat, protein ve yağların kimyasal sindiriminin tamamlandığı yerdir. Sindirilmiş besinler villus adı verilen yapılarla kana emilir.'
      },
      {
        name: 'Kalın Bağırsak ve Anüs',
        role: 'Kalın bağırsakta sindirim olmaz; su, mineral ve bazı vitaminlerin emilimi tamamlanır. Atıklar anüsten dışarı atılır.'
      },
      {
        name: 'Karaciğer ve Pankreas (Yardımcı Organlar)',
        role: 'Karaciğer safra üreterek yağların fiziksel sindirimini sağlar. Pankreas ise karbonhidrat, protein ve yağları sindiren pankreas öz suyunu ince bağırsağa gönderir.'
      }
    ],
    steps: [
      {
        title: '1. Ağızda Başlangıç',
        text: 'Dişler besinleri ezer; tükürük karbonhidratların kimyasal sindirimini başlatır.'
      },
      {
        title: '2. Yutak ve Yemek Borusundan Geçiş',
        text: 'Yutulan lokma, yemek borusunun dalga benzeri kas hareketleriyle mideye iner.'
      },
      {
        title: '3. Midede Karıştırma',
        text: 'Mide kasları besinleri bulamaç hâline getirir; mide öz suyu proteinlerin kimyasal sindirimini başlatır.'
      },
      {
        title: '4. İnce Bağırsakta Tamamlanma ve Emilim',
        text: 'Safra ve pankreas öz suyu yardımıyla tüm besinlerin sindirimi biter ve besinler kana geçer.'
      },
      {
        title: '5. Kalın Bağırsak ve Atılım',
        text: 'Kalan su ve mineraller geri emilir; sindirilemeyen posalar anüs yoluyla vücuttan uzaklaştırılır.'
      }
    ],
    dailyLife: 'Yemekleri acele etmeden iyice çiğnemek, mide ve bağırsakların işini kolaylaştırır. Bol su içmek ve lifli sebze-meyve tüketmek sindirim sisteminin düzenli çalışmasına yardımcı olur.',
    connections: [
      { systemId: 'dolasim', text: 'İnce bağırsaktan kana emilen besinler dolaşım sistemiyle tüm hücrelere taşınır.' },
      { systemId: 'bosaltim', text: 'Kalın bağırsak sindirim atıklarını uzaklaştırarak boşaltıma yardımcı olur.' }
    ],
    glossary: [
      { term: 'Fiziksel Sindirim', def: 'Besinlerin enzim kullanılmadan çiğneme, çalkalama veya safra ile küçük parçalara ayrılması.' },
      { term: 'Kimyasal Sindirim', def: 'Besinlerin tükürük, mide öz suyu ve pankreas öz suyundaki enzimlerle yapı taşlarına parçalanması.' },
      { term: 'Villus', def: 'İnce bağırsağın iç yüzeyinde bulunan ve besinlerin kana geçişini artıran parmaksı çıkıntılar.' }
    ]
  },
  {
    id: 'dolasim',
    code: 'DL-03',
    name: 'Dolaşım Sistemi',
    shortDesc: 'Kalp, kan ve damarlar aracılığıyla oksijen ve besinleri vücudumuzun her noktasına taşır.',
    colorToken: 'purple',
    accentHex: '#8965D8',
    softHex: '#F2EEFC',
    mebStatus: 'meb6',
    mebLabel: '6. Sınıf MEB Müfredatı',
    unitLabel: 'Vücudumuzdaki Sistemler',
    iconType: 'heart',
    overview: 'Dolaşım sistemi vücudumuzun kesintisiz çalışan taşıma ağıdır. Kalp kanı pompalar; atardamar, toplardamar ve kılcal damarlar kanı hücrelere ulaştırır. Kan; oksijen, besin ve hormonları taşırken atık maddeleri de ilgili organlara götürür.',
    organs: [
      {
        name: 'Kalp',
        role: 'Göğüs boşluğunda, hafifçe sola yatık bulunan dört odacıklı (iki kulakçık, iki karıncık) kaslı bir pompadır. Yaşam boyu ritmik olarak çalışır.'
      },
      {
        name: 'Atardamarlar',
        role: 'Kanı kalpten vücuda ve akciğerlere taşıyan kalın ve esnek duvarlı damarlardır.'
      },
      {
        name: 'Toplardamarlar',
        role: 'Kanı vücuttan ve akciğerlerden tekrar kalbe geri getiren damarlardır.'
      },
      {
        name: 'Kılcal Damarlar',
        role: 'Atardamar ile toplardamar arasında bulunur. Çok ince duvarları sayesinde kan ile hücreler arasında besin ve gaz alışverişi yapar.'
      },
      {
        name: 'Kan (Plazma ve Kan Hücreleri)',
        role: 'Alyuvarlar oksijen taşır, akyuvarlar mikroplara karşı vücudu savunur, kan pulcukları yaralanmalarda kanın pıhtılaşmasını sağlar.'
      }
    ],
    steps: [
      {
        title: '1. Küçük Kan Dolaşımı Başlar',
        text: 'Kalbin sağ karıncığındaki oksijence fakir kan, akciğer atardamarı ile akciğerlere gönderilir.'
      },
      {
        title: '2. Akciğerlerde Temizlenme',
        text: 'Kan, akciğerlerde karbondioksiti bırakıp oksijenle zenginleşir ve kalbin sol kulakçığına döner.'
      },
      {
        title: '3. Büyük Kan Dolaşımı',
        text: 'Sol karıncıktan aort atardamarı ile pompalanan temiz kan, tüm vücut organlarına oksijen ve besin taşır.'
      },
      {
        title: '4. Kalbe Dönüş',
        text: 'Hücrelerde kirlenen kan toplardamarlarla kalbin sağ kulakçığına geri dönerek döngüyü sürdürür.'
      }
    ],
    dailyLife: 'Koşarken veya merdiven çıkarken bileğindeki nabzın hızlandığını fark edersin; çünkü kasların daha fazla oksijene ihtiyaç duyar ve kalbin daha hızlı kan pompalar. Düzenli yürüyüş kalbi güçlendirir.',
    connections: [
      { systemId: 'solunum', text: 'Akciğerlerden alınan oksijen kana geçer, kandaki karbondioksit akciğerlere verilir.' },
      { systemId: 'bosaltim', text: 'Kan, taşıdığı zararlı atıkların süzülmesi için böbreklere uğrar.' }
    ],
    glossary: [
      { term: 'Nabız', def: 'Kalbin her atışında kanın atardamar duvarına yaptığı ritmik vuruş.' },
      { term: 'Alyuvar', def: 'Kana kırmızı rengini veren ve oksijen taşımakla görevli kan hücresi.' },
      { term: 'Akyuvar', def: 'Vücuda giren mikroplara karşı savunma yapan beyaz kan hücresi.' }
    ]
  },
  {
    id: 'solunum',
    code: 'SL-04',
    name: 'Solunum Sistemi',
    shortDesc: 'Havadan aldığımız oksijeni kana ulaştırır, karbondioksiti vücuttan uzaklaştırır.',
    colorToken: 'teal',
    accentHex: '#21B8B0',
    softHex: '#E6F8F7',
    mebStatus: 'meb6',
    mebLabel: '6. Sınıf MEB Müfredatı',
    unitLabel: 'Vücudumuzdaki Sistemler',
    iconType: 'lungs',
    overview: 'Hücrelerimizin besinlerden enerji üretebilmesi için oksijene ihtiyacı vardır. Solunum sistemi, dış ortamdan aldığımız havayı temizleyip ısıtarak akciğerlere taşır ve alveollerde gaz alışverişini gerçekleştirir.',
    organs: [
      {
        name: 'Burun',
        role: 'Havanın vücuda girdiği en sağlıklı yoldur. İçindeki kıllar ve mukus havayı süzer, nemlendirir ve ısıtır.'
      },
      {
        name: 'Yutak ve Gırtlak',
        role: 'Yutak havayı gırtlağa yönlendirir. Gırtlakta ses telleri bulunur ve soluk borusunu korur.'
      },
      {
        name: 'Soluk Borusu ve Bronşlar',
        role: 'Kıkırdak halkalardan oluşan soluk borusu iki kola (bronşlara) ayrılarak havayı sağ ve sol akciğere taşır.'
      },
      {
        name: 'Akciğerler ve Alveoller',
        role: 'Süngerimsi yapıdaki akciğerlerde bronşçukların ucunda milyonlarca hava keseciği (alveol) bulunur. Oksijen ve karbondioksit değişimi burada yapılır.'
      },
      {
        name: 'Diyafram',
        role: 'Göğüs ve karın boşluğunu ayıran güçlü kastır. Soluk alırken kasılıp düzleşir, soluk verirken gevşeyip kubbeleşir.'
      }
    ],
    steps: [
      {
        title: '1. Soluk Alma (Diyafram Kasılır)',
        text: 'Diyafram kasılıp düzleşir, kaburgalar arası kaslar kasılır ve göğüs boşluğu genişler.'
      },
      {
        title: '2. Havanın Yolculuğu',
        text: 'Hava sırasıyla burun, yutak, gırtlak, soluk borusu, bronşlar ve bronşçuklardan geçerek alveollere ulaşır.'
      },
      {
        title: '3. Alveollerde Gaz Değişimi',
        text: 'Alveollerdeki oksijen kılcal damarlardaki kana geçerken, kandaki karbondioksit alveollere verilir.'
      },
      {
        title: '4. Soluk Verme (Diyafram Gevşer)',
        text: 'Diyafram gevşeyip kubbeleşir, göğüs hacmi daralır ve karbondioksitçe zengin hava dışarı verilir.'
      }
    ],
    dailyLife: 'Soğuk havalarda ağız yerine burundan nefes almak, havanın akciğerlere ulaşmadan önce ısınmasını ve temizlenmesini sağlar. Temiz havada yürümek ve sınıfı havalandırmak solunum sağlığını korur.',
    connections: [
      { systemId: 'dolasim', text: 'Alveollerdeki oksijeni tüm vücuda dolaşım sistemi taşır.' },
      { systemId: 'destek-hareket', text: 'Göğüs kafesi kemikleri akciğerleri darbelere karşı korur.' }
    ],
    glossary: [
      { term: 'Alveol', def: 'Akciğerlerin içinde gaz alışverişinin gerçekleştiği etrafı kılcal damarlarla sarılı küçük hava kesecikleri.' },
      { term: 'Diyafram', def: 'Soluk alıp vermede göğüs boşluğunun hacmini değiştiren kasılabilen kas yapısı.' },
      { term: 'Bronş', def: 'Soluk borusunun akciğerlere girerken ayrıldığı iki ana hava yolu.' }
    ]
  },
  {
    id: 'bosaltim',
    code: 'BS-05',
    name: 'Boşaltım Sistemi',
    shortDesc: 'Kanı zararlı atık maddelerden süzerek vücudumuzun iç dengesini korur.',
    colorToken: 'green',
    accentHex: '#35B879',
    softHex: '#E9F9F1',
    mebStatus: 'meb6',
    mebLabel: '6. Sınıf MEB Müfredatı',
    unitLabel: 'Vücudumuzdaki Sistemler',
    iconType: 'kidneys',
    overview: 'Hücrelerimiz yaşamsal faaliyetlerini sürdürürken üre, fazla su ve madensel tuzlar gibi atık maddeler oluşur. Boşaltım sistemi, kanı süzerek bu atıkları idrar hâlinde vücuttan uzaklaştırır ve su dengesini korur.',
    organs: [
      {
        name: 'Böbrekler',
        role: 'Bel bölgesinin iki yanında fasulyeye benzeyen iki organdır. Kanı süzerek üre ve fazla suyu ayırır, idrarı oluşturur.'
      },
      {
        name: 'Üreter (İdrar Borusu)',
        role: 'Böbreklerde oluşan idrarı idrar kesesine taşıyan iki ince borudur.'
      },
      {
        name: 'İdrar Kesesi (Mesane)',
        role: 'Esnek ve kaslı yapısıyla idrarı vücuttan atılıncaya kadar geçici olarak depolar.'
      },
      {
        name: 'Üretra (İdrar Kanalı)',
        role: 'İdrar kesesinde biriken idrarın vücut dışına atılmasını sağlar.'
      },
      {
        name: 'Boşaltıma Yardımcı Organlar',
        role: 'Akciğerler karbondioksit ve su buharını, deri terleme ile fazla su ve tuzu, kalın bağırsak ise sindirim atıklarını uzaklaştırır.'
      }
    ],
    steps: [
      {
        title: '1. Kanın Böbreklere Gelişi',
        text: 'Atık madde içeren kan, böbrek atardamarları ile böbreklere taşınır.'
      },
      {
        title: '2. Böbreklerde Süzülme',
        text: 'Böbrekler yararlı maddeleri korur; üre, fazla su ve tuzu süzerek idrar oluşturur.'
      },
      {
        title: '3. Üreter ile Taşınma',
        text: 'Oluşan idrar, üreter adı verilen kanallardan geçerek idrar kesesine iner.'
      },
      {
        title: '4. Depolanma ve Atılım',
        text: 'İdrar kesesi dolduğunda sinir sistemi uyarılır ve idrar üretra yoluyla dışarı atılır.'
      }
    ],
    dailyLife: 'Gün içinde yeterli miktarda su içmek böbreklerin kanı daha rahat süzmesini sağlar. Aşırı tuzlu yiyeceklerden kaçınmak ve idrarı uzun süre tutmamak böbrek sağlığı için çok önemlidir.',
    connections: [
      { systemId: 'dolasim', text: 'Süzülecek kan böbreklere dolaşım sistemiyle gelir ve temizlenerek dolaşıma geri döner.' },
      { systemId: 'solunum', text: 'Akciğerler karbondioksiti atarak boşaltım sürecine destek olur.' }
    ],
    glossary: [
      { term: 'Üre', def: 'Vücutta proteinlerin kullanılması sonucu oluşan ve böbrekler tarafından süzülen atık madde.' },
      { term: 'Üreter', def: 'Böbreklerden idrar kesesine idrar taşıyan borucuk.' },
      { term: 'Üretra', def: 'İdrarın idrar kesesinden dışarı atıldığı kanal.' }
    ]
  },
  {
    id: 'sinir',
    code: 'SR-06',
    name: 'Sinir Sistemi',
    shortDesc: 'Vücudumuzdaki tüm sistemleri yönetir; düşünme, öğrenme, denge ve refleksleri sağlar.',
    colorToken: 'blue',
    accentHex: '#2878E5',
    softHex: '#EBF3FE',
    mebStatus: 'meb6',
    mebLabel: '6. Sınıf MEB Müfredatı',
    unitLabel: 'Denetleyici ve Düzenleyici Sistemler',
    iconType: 'brain',
    overview: 'Sinir sistemi vücudumuzun yönetim ve iletişim merkezidir. Çevremizden ve iç organlarımızdan gelen bilgileri çok hızlı bir şekilde değerlendirir, organlarımızın birbiriyle uyum içinde çalışmasını sağlar.',
    organs: [
      {
        name: 'Beyin',
        role: 'Öğrenme, hafıza, düşünme, hayal kurma, konuşma ve duyu organlarından gelen bilgileri değerlendirme merkezidir. İstemli hareketleri yönetir.'
      },
      {
        name: 'Beyincik',
        role: 'Kasların uyumlu çalışmasını ve vücut dengesini sağlar. Bisiklet sürerken düşmeden ilerlememize yardım eder.'
      },
      {
        name: 'Omurilik Soğanı',
        role: 'Solunum, kalp atışı, yutma, öksürme ve hapşırma gibi hayati istemsiz olayları yönetir.'
      },
      {
        name: 'Omurilik',
        role: 'Omurga içinde yer alır. Beyin ile vücut arasında bilgi iletimi yapar ve ani tepkiler olan refleksleri yönetir.'
      },
      {
        name: 'Çevresel Sinirler',
        role: 'Merkezi sinir sistemini tüm organlara, kaslara ve duyu organlarına bağlayan milyonlarca sinir hücresinden oluşan ağdır.'
      }
    ],
    steps: [
      {
        title: '1. Uyarının Alınması',
        text: 'Duyu organları (örneğin sıcak bir cisme dokunan deri) çevredeki değişikliği algılar.'
      },
      {
        title: '2. Mesajın İletilmesi',
        text: 'Çevresel sinirler bu uyarıyı elektrik sinyallerine benzer mesajlarla çok hızlı biçimde omurilik ve beyne iletir.'
      },
      {
        title: '3. Değerlendirme ve Karar',
        text: 'Ani bir tehlikede (sıcak yüzey) omurilik anında refleks cevabı verir; bilinçli kararlarda ise beyin değerlendirme yapar.'
      },
      {
        title: '4. Tepkinin Gerçekleşmesi',
        text: 'Sinirler kaslara emir taşır ve elimizi hızla çekerek kendimizi koruruz.'
      }
    ],
    dailyLife: 'Sıcak bir tencereye yanlışlıkla dokunduğunda düşünmeden elini hemen çekmen omuriliğin yönettiği bir doğuştan reflekstir. Yeterli uyku almak ve bisiklet sürerken kask takmak beyni korur.',
    connections: [
      { systemId: 'duyu', text: 'Duyu organlarından gelen tüm ışık, ses, koku, tat ve dokunma uyarıları beyinde anlam kazanır.' },
      { systemId: 'endokrin', text: 'Sinir sistemi ve endokrin sistem birlikte denetleyici ve düzenleyici sistemi oluşturur.' }
    ],
    glossary: [
      { term: 'Refleks', def: 'Vücudun dışarıdan gelen ani uyarılara karşı istemsiz ve çok hızlı verdiği koruyucu tepki.' },
      { term: 'Merkezi Sinir Sistemi', def: 'Beyin, beyincik, omurilik soğanı ve omurilikten oluşan ana yönetim bölümü.' },
      { term: 'Nöron', def: 'Sinir sisteminde bilgi ve uyarı iletimini sağlayan özel sinir hücresi.' }
    ]
  },
  {
    id: 'duyu',
    code: 'DY-07',
    name: 'Duyu Organları',
    shortDesc: 'Göz, kulak, burun, dil ve deri ile çevremizdeki dünyayı algılamamızı sağlar.',
    colorToken: 'teal',
    accentHex: '#21B8B0',
    softHex: '#E6F8F7',
    mebStatus: 'meb6',
    mebLabel: '6. Sınıf MEB Müfredatı',
    unitLabel: 'Denetleyici ve Düzenleyici Sistemler',
    iconType: 'senses',
    overview: 'Beş duyu organımız (göz, kulak, burun, dil ve deri) çevremizdeki ışık, ses, koku, tat, sıcaklık ve basınç gibi uyarıları almaçlar yardımıyla algılar ve değerlendirilmek üzere beyne gönderir.',
    organs: [
      {
        name: 'Göz (Görme)',
        role: 'Işığı kornea ve göz merceğinden geçirerek ağ tabakadaki (retina) sarı lekeye odaklar; görme sinirleri görüntüyü beyne iletir.'
      },
      {
        name: 'Kulak (İşitme ve Denge)',
        role: 'Ses dalgalarını kulak zarı ve çekiç-örs-üzengi kemiklerinden salyangoza ileterek işitmeyi sağlar. Yarım daire kanalları beyincikle birlikte dengeye yardım eder.'
      },
      {
        name: 'Burun (Koku Alma)',
        role: 'Havada çözünmüş koku taneciklerini sarı bölgedeki almaçlarla algılar. Koku alma, tat alma duyumuzla yakından ilişkilidir.'
      },
      {
        name: 'Dil (Tat Alma)',
        role: 'Üzerindeki tat tomurcukları sayesinde tükürükte çözünen tatlı, tuzlu, ekşi ve acı tatları algılar; konuşma ve yutmaya da yardım eder.'
      },
      {
        name: 'Deri (Dokunma)',
        role: 'Vücudumuzun en büyük organıdır. Sıcaklık, soğukluk, basınç, sertlik ve ağrıyı algılar; vücudu mikroplardan korur ve terlemeyle boşaltıma yardım eder.'
      }
    ],
    steps: [
      {
        title: '1. Çevresel Uyarı',
        text: 'Bir müzik sesi, taze meyve kokusu veya parlak ışık duyu organına ulaşır.'
      },
      {
        title: '2. Almaçlarda Algılama',
        text: 'Her duyu organındaki özel duyu almaçları (örneğin gözde sarı leke, burunda sarı bölge) uyarıyı yakalar.'
      },
      {
        title: '3. Duyu Sinirleriyle İletim',
        text: 'Algılanan uyarılar sinir mesajlarına dönüştürülerek beyindeki ilgili merkeze taşınır.'
      },
      {
        title: '4. Beyinde Yorumlama',
        text: 'Beyin gelen sinyali işler; böylece müziği duyar, rengi görür veya tadı ayırt ederiz.'
      }
    ],
    dailyLife: 'Nezle olduğunda burnun tıkandığı için yemeklerin tadını eskisi kadar iyi alamadığını fark etmişsindir; çünkü koku ve tat alma duyuları birlikte çalışır. Kulaklığı çok yüksek seste kullanmamak ve ekranlara ara vererek gözleri dinlendirmek duyu sağlığını korur.',
    connections: [
      { systemId: 'sinir', text: 'Duyu organları algıladığı uyarıları sinir sistemi aracılığıyla beyne iletir.' },
      { systemId: 'solunum', text: 'Burun hem koku alma organı hem de solunum sisteminin başlangıç noktasıdır.' }
    ],
    glossary: [
      { term: 'Duyu Almacı', def: 'Duyu organlarında ışık, ses, koku, tat veya basıncı algılayan özelleşmiş hücreler.' },
      { term: 'Sarı Leke', def: 'Gözün ağ tabakasında görüntünün ters olarak oluştuğu ışığa duyarlı bölge.' },
      { term: 'Salyangoz', def: 'İç kulakta işitme almaçlarını bulunduran ve ses titreşimlerini sinirlere aktaran yapı.' }
    ]
  },
  {
    id: 'endokrin',
    code: 'EN-08',
    name: 'Endokrin Sistem (İç Salgı Bezleri)',
    shortDesc: 'Hormon adı verilen özel salgılar üreterek büyüme, gelişme ve iç dengeyi düzenler.',
    colorToken: 'purple',
    accentHex: '#8965D8',
    softHex: '#F2EEFC',
    mebStatus: 'meb6',
    mebLabel: '6. Sınıf MEB Müfredatı',
    unitLabel: 'Denetleyici ve Düzenleyici Sistemler',
    iconType: 'endocrine',
    overview: 'Endokrin sistem (iç salgı bezleri), sinir sistemiyle iş birliği içinde çalışarak vücudumuzun büyümesini, gelişmesini, enerji kullanımını ve stres tepkilerini düzenler. Sinir sistemine göre daha yavaş ama daha uzun süreli etki gösterir.',
    organs: [
      {
        name: 'Hipofiz Bezi',
        role: 'Beynin tabanında nohut büyüklüğünde bir bezdir. Büyüme hormonunu salgılar ve diğer iç salgı bezlerinin çalışmasını denetler.'
      },
      {
        name: 'Tiroit Bezi',
        role: 'Boynun ön kısmında bulunur. Tiroksin hormonu salgılayarak büyüme, gelişme ve vücuttaki kimyasal olayların hızını (metabolizma) düzenler.'
      },
      {
        name: 'Pankreas',
        role: 'İnsülin ve glukagon hormonlarını salgılayarak kan şekerini dengede tutar (insülin düşürür, glukagon yükseltir).'
      },
      {
        name: 'Böbrek Üstü Bezleri',
        role: 'Korku, heyecan ve sevinç anlarında adrenalin hormonu salgılayarak kalp atışını ve solunumu hızlandırır.'
      },
      {
        name: 'Eşeysel Bezler',
        role: 'Ergenlik döneminde vücudun gelişmesini ve üreme hücrelerinin oluşmasını sağlayan hormonları salgılar.'
      }
    ],
    steps: [
      {
        title: '1. İhtiyacın Algılanması',
        text: 'Örneğin yemekten sonra kan şekeri yükseldiğinde veya heyecanlandığımızda vücut bu değişikliği fark eder.'
      },
      {
        title: '2. Hormon Salgılanması',
        text: 'İlgili iç salgı bezi (örneğin pankreas insülin, böbrek üstü bezi adrenalin) kana hormon salgılar.'
      },
      {
        title: '3. Kan Yoluyla Taşınma',
        text: 'Hormonlar kan dolaşımı aracılığıyla yalnızca ilgili hedef organlara ulaşır.'
      },
      {
        title: '4. Dengenin Sağlanması',
        text: 'Hedef organlar harekete geçer ve kan şekeri ya da enerji kullanımı sağlıklı düzeyde dengelenir.'
      }
    ],
    dailyLife: 'Bir yarışma öncesinde kalbinin hızlı çarpmasının sebebi böbrek üstü bezlerinden salgılanan adrenalin hormonudur. Düzenli uyku ise özellikle hipofiz bezinin büyüme hormonunu sağlıklı salgılamasını destekler.',
    connections: [
      { systemId: 'dolasim', text: 'İç salgı bezlerinin ürettiği hormonlar hedef organlara kan yoluyla taşınır.' },
      { systemId: 'sinir', text: 'Hipofiz bezi sinir sistemi ile endokrin sistem arasında köprü kurar.' }
    ],
    glossary: [
      { term: 'Hormon', def: 'İç salgı bezleri tarafından üretilip kana verilen ve hedef organların çalışmasını düzenleyen kimyasal mesajcı.' },
      { term: 'Adrenalin', def: 'Heyecan, korku veya acil durumlarda vücudu harekete hazırlayan hormon.' },
      { term: 'İnsülin', def: 'Pankreas tarafından salgılanan ve yüksek kan şekerini normal düzeye indiren hormon.' }
    ]
  },
  {
    id: 'ureme',
    code: 'UR-09',
    name: 'Üreme Sistemi',
    shortDesc: 'Canlıların neslini sürdürmesini, insan yaşamının başlangıcını, büyüme ve gelişmeyi açıklar.',
    colorToken: 'green',
    accentHex: '#35B879',
    softHex: '#E9F9F1',
    mebStatus: 'advanced',
    mebLabel: 'İleri Düzey Ek Keşif (7. Sınıf Bağlantısı)',
    unitLabel: 'Ek Keşif: İnsanda Üreme, Büyüme ve Gelişme',
    iconType: 'reproductive',
    overview: 'Not: Bu konu 6. sınıf zorunlu Fen Bilimleri ünitelerinden ziyade 7. sınıf "İnsanda Üreme, Büyüme ve Gelişme" kazanımlarına hazırlık niteliğinde bir ileri düzey ek keşif alanıdır. Üreme sistemi, sağlıklı üreme hücrelerinin oluşmasını ve yeni bir insan bireyinin anne karnında güvenle gelişmesini sağlar.',
    organs: [
      {
        name: 'Dişi Üreme Yapıları (Yumurtalık, Yumurta Kanalı, Döl Yatağı)',
        role: 'Yumurtalıklar yumurta hücresini üretir. Yumurta kanalı yumurtayı döl yatağına taşır (döllenme burada gerçekleşir). Döl yatağı (rahim), embriyo ve fetüsün geliştiği koruyucu organdır.'
      },
      {
        name: 'Erkek Üreme Yapıları (Testisler ve Kanallar)',
        role: 'Testisler sperm hücrelerini üretir ve yardımcı salgı bezleriyle birlikte bu hücrelerin sağlıklı biçimde taşınmasını destekler.'
      },
      {
        name: 'Büyüme ve Gelişme Aşamaları',
        role: 'Yumurta ve spermin birleşmesiyle (döllenme) zigot oluşur. Zigot gelişerek sırasıyla embriyo, fetüs ve doğumla birlikte bebek hâline gelir.'
      }
    ],
    steps: [
      {
        title: '1. Üreme Hücrelerinin Oluşumu',
        text: 'Dişide yumurta, erkekte sperm hücreleri özelleşmiş üreme organlarında üretilir.'
      },
      {
        title: '2. Döllenme ve Zigot',
        text: 'Yumurta kanalında yumurta ve sperm çekirdeklerinin birleşmesiyle döllenme gerçekleşir ve zigot oluşur.'
      },
      {
        title: '3. Embriyo ve Fetüs Dönemi',
        text: 'Zigot döl yatağına yerleşerek büyür; ilk iki ayda embriyo, sonrasında organları belirginleştikçe fetüs adını alır.'
      },
      {
        title: '4. Sağlıklı Gelişim ve Doğum',
        text: 'Yaklaşık 9 ay boyunca anne karnında korunup beslenen fetüs, gelişimini tamamlayarak bebek olarak dünyaya gelir.'
      }
    ],
    dailyLife: 'Ergenlik dönemi, çocukluktan yetişkinliğe geçişte bedensel ve duygusal değişikliklerin yaşandığı doğal ve sağlıklı bir büyüme sürecidir. Kişisel hijyene özen göstermek, dengeli beslenmek ve merak edilen bilimsel konuları öğretmen veya aile ile paylaşmak sağlıklı gelişimi destekler.',
    connections: [
      { systemId: 'endokrin', text: 'Eşeysel bezler ve hipofiz bezi, ergenlik ve üreme sisteminin düzenlenmesinde rol oynar.' },
      { systemId: 'dolasim', text: 'Anne karnındaki bebeğe besin ve oksijen dolaşım bağlantısı (plasenta ve göbek bağı) aracılığıyla ulaşır.' }
    ],
    glossary: [
      { term: 'Döllenme', def: 'Yumurta hücresi ile sperm hücresinin çekirdeklerinin birleşmesi olayı.' },
      { term: 'Zigot', def: 'Döllenme sonucunda oluşan, yeni canlının ilk tek hücresi.' },
      { term: 'Embriyo ve Fetüs', def: 'Zigotun gelişerek oluşturduğu evreler; ikinci aydan doğuma kadar olan evreye fetüs denir.' }
    ]
  }
];
