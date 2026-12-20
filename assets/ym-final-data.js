// Türkçe final notlarından konu özetleri, kitap sayfaları ve alıştırmalar.
// Soru çiftleri [soru, yanıt], terimler [EN, TR]. Testte ans sıfırdan başlar.
window.YM_FINAL = [
  {
    no: 8,
    tr: "Sistem Modelleri",
    en: "System models",
    pages: "169–191",
    desc: "ATM’nin sınırını çiz, para çekme verisini izle ve mikrodalganın hangi olayla durum değiştirdiğini bul.",
    intro: "Evini tarif ederken haritaya her ağacı çizmezsin. Model de soruyla ilgili ayrıntıları seçer. Aynı ATM için çevreyi, veriyi ve olayları ayrı ayrı çizebilirsin.",
    summary: "Çevre için bağlam, dönüşüm için DFD, olay için durum makinesi seç. UML’de üçgen üst sınıfı, elmas bütünü gösterir. Sıra diyagramında zamanı aşağı doğru oku.",
    topics: [
      {
        page: "169–171",
        title: "Hangi soruya hangi model?",
        must: "Maç özeti ayrıntıları eler. Başka dildeki tam yayın ise bilgiyi korumaya çalışır.",
        paragraphs: [
          "Doğal dil kullanıcıya ulaşır. Grafik modeller karmaşık sistem gereksinimlerini tartışmayı kolaylaştırır ve analizden tasarıma geçiş sağlar. Mevcut sistemle önerilen sistemi aynı bakıştan karşılaştırabilirsin.",
          "Dış bakış çevreyi, davranışsal bakış tepkileri, yapısal bakış mimariyi ve veri düzenini anlatır. Nesne modelleri birden fazla bakışı birleştirir. UML, bu modelleri çizmek için ortak bir gösterim sunar."
        ],
        terms: [
          ["System model","Sistem modeli"],
          ["Abstraction","Soyutlama"],
          ["Representation","Gösterim"],
          ["External / behavioural / structural perspective","Dış / davranışsal / yapısal bakış"],
          ["UML (Unified Modeling Language)","Birleşik Modelleme Dili"]
        ]
      },
      {
        page: "171–173",
        title: "8.1 · Sistem sınırı ve bağlam",
        fig: "atm",
        must: "Sınırı erken belirle. Dışarıda kalan hizmetleri ve bağlantılarını da göster.",
        paragraphs: [
          "LIBSYS kataloğunu dışarıdan kullanmakla yeniden yapmak farklı süre ve maliyet gerektirir. Sorumluluk dağılımı, bütçe ve hangi birimle çalışılacağı da sınırı etkiler.",
          "Şekil 8.1’de ATM yazdırma ve yedeklemeyi şube gişesine bırakır. Bloklar bağlantıyı gösterir. Hangi işin ne zaman yapıldığını görmek için ekipman satın alma örneğindeki gibi süreç modeli, aktarılan veriyi görmek için DFD ekle."
        ],
        terms: [
          ["Context model","Bağlam modeli"],
          ["System boundary","Sistem sınırı"],
          ["Process model","Süreç modeli"]
        ]
      },
      {
        page: "173–175",
        title: "8.2 · Veriyi izlemek",
        fig: "dfd",
        must: "DFD’de işleme fiil, depoya ve akış okuna veri adı yaz. Ok işin zamanını belirtmez.",
        paragraphs: [
          "Sipariş gibi veri ağırlıklı işlerde girdinin hangi dönüşümlerden geçip çıktıya ulaştığını izle. DeMarco’nun gösteriminde yuvarlatılmış kutu işlemi, dik köşeli kutu depoyu temsil eder. Basit çizimi kullanıcı da denetleyebilir.",
          "Üst düzey işlemden başlayıp alt adımları aç. Pratikte ayrıntılardan bütüne dönmek de gerekir. İnsülin pompasında ölçümün doza dönüşümünü DFD ile, dış olaylara tepkiyi durum modeliyle gösterebilirsin."
        ],
        terms: [
          ["Behavioural model","Davranış modeli"],
          ["Data-flow diagram (DFD)","Veri akış diyagramı"],
          ["Data store","Veri deposu"],
          ["Data-driven system","Veri güdümlü sistem"]
        ]
      },
      {
        page: "175–179",
        title: "Olaylar ve mikrodalga fırın",
        fig: "oven",
        must: "Mevcut durum + olay → yeni durum. Durum sayısı büyürse ilişkili durumları bir üst durumda topla.",
        paragraphs: [
          "Harel’in Statecharts gösterimi UML durum diyagramlarına temel olur. Durum içindeki “do” o sırada yapılan işi, “exit” çıkış eylemini anlatır. Süre girerken her rakam aynı duruma geri döner.",
          "Şekil 8.5–8.7’de kapı açılırsa çalışma engellenir. Operation üst durumunu ayrı açınca kontrol, pişirme, bitiş ve alarm görünür. Böylece bir bakışta bütün alt durumlarla uğraşmazsın."
        ],
        terms: [
          ["State machine model","Durum makinesi modeli"],
          ["State / stimulus","Durum / uyarı"],
          ["Event-driven system","Olay güdümlü sistem"],
          ["Superstate","Üst durum"],
          ["Statecharts","Durum çizelgeleri"]
        ]
      },
      {
        page: "177–181",
        title: "8.3 · LIBSYS verisi ve sözlüğü",
        fig: "er",
        must: "ER’de varlığı, özelliklerini, ilişkiyi ve iki uçtaki sayıları belirle. Sözlük hem adları tutarlı kılar hem kurum bilgisini saklar.",
        paragraphs: [
          "Chen’in ERA modelinde Makale bir varlık, başlık bir öznitelik, bir kaynakta yayımlanma bir ilişkidir. Kardinalite bire bir, bire çok ya da çoka çok olabilir. Şekil 8.8’de alıcı sipariş verir, kaynak ve telif ajansı ülkeye bağlıdır.",
          "Veritabanı şemasını kurarken UML’de varlıkları işlemsiz sınıflar gibi çizebilirsin. Grafik dışında kalan tanım, tür ve tarihleri alfabetik sözlükte tut. CASE aracı aynı adın farklı anlamlarda kullanıldığını işaretleyebilir."
        ],
        terms: [
          ["Semantic data model","Anlamsal veri modeli"],
          ["Entity / Attribute / Relation (ERA)","Varlık / öznitelik / ilişki"],
          ["Cardinality","Kardinalite"],
          ["Data dictionary","Veri sözlüğü"]
        ]
      },
      {
        page: "181–186",
        title: "8.4 · Sınıf, kalıtım ve toplama",
        fig: "classes",
        must: "“Bir türüdür” için üçgen üst sınıfa bakar. “Parçasıdır” için elması bütünün ucuna koy.",
        paragraphs: [
          "Sınıf kalıp, nesne o kalıptan üretilen örnektir. UML kutusunu ad, öznitelikler ve işlemler olarak üçe ayır. Analizde somut kitap ve soyut ödünç işlemi gibi alan kavramlarını seç. Tasarımda yazılımın ihtiyaçlarına göre ayrıntı ekle.",
          "Kütüphane öğelerini ortak özelliklere göre sınıflandırmak bir taksonomi verir. Sesli kitap iki üst sınıftan özellik alırsa gereksiz alanlar, ad çakışması ve hiyerarşiyi değiştirme güçlüğü doğabilir. Ders paketindeki slayt ve ödev ise bütünün parçalarıdır."
        ],
        terms: [
          ["Object class / object","Nesne sınıfı / nesne"],
          ["Taxonomy","Taksonomi"],
          ["Inheritance / generalisation","Kalıtım / genelleme"],
          ["Multiple inheritance","Çoklu kalıtım"],
          ["Aggregation","Toplama"]
        ]
      },
      {
        page: "186–187",
        title: "Mesajların sırası",
        must: "Katılımcıları üste yerleştir. Zaman aşağı ilerler, ok bir mesaj taşır.",
        paragraphs: [
          "Şekil 8.14’te kullanıcı elektronik öğeyi arar, sonuçları görür ve ödünç ister. Lisansı kabul ettikten sonra sistem öğeyi sıkıştırıp teslim eder. Sıra diyagramı zaman sırasını, işbirliği diyagramı katılımcıların bağlantılarını öne çıkarır."
        ],
        terms: [
          ["Sequence diagram","Sıra diyagramı"],
          ["Collaboration diagram","İşbirliği diyagramı"],
          ["Lifeline","Yaşam çizgisi"]
        ]
      },
      {
        page: "187–191",
        title: "8.5 · Yapılandırılmış yöntemler ve CASE",
        must: "Dört zayıflığı F-A-B-A ile hatırla. Fonksiyonel olmayan gereksinimler, ayrım gözetmeme, belge yükü ve aşırı ayrıntı.",
        paragraphs: [
          "Ortak süreç, kurallar ve belge biçimleri iş tekrarını azaltır. Her projeye aynı yöntemi uygulamak gereksiz belge üretebilir. Performans gibi nitelikler gözden kaçabilir ve kullanıcı ayrıntılı çizimleri okuyamayabilir.",
          "Şekil 8.15’te merkezi depoya diyagram editörü, analiz ve kontrol, sorgu dili, veri sözlüğü, rapor, form, içe ve dışa aktarma ile kod üretimi bağlanır. Sipariş sınıfı indirimHesapla() imzasını verir. İndirim oranı modelde yoksa programcı gövdeyi tamamlar."
        ],
        terms: [
          ["Structured method","Yapılandırılmış yöntem"],
          ["CASE tools","Bilgisayar destekli yazılım mühendisliği araçları"],
          ["Code generator","Kod üreteci"]
        ]
      }
    ],
    qa: [
      ["Model hangi bilgiyi korur? Üç bakışı örnekle.","Model amacına göre ayrıntı eler. ATM’nin çevresi dış bakışı, kart takılınca verdiği tepki davranışı, hesap kayıtlarının düzeni yapıyı gösterir."],
      ["LIBSYS kataloğunun sınır içinde kalması neyi değiştirir?","Katalog geliştirme ve bakım işi ekibe geçer. Maliyet, analiz süresi ve birimler arası yetki dağılımı değişir. Dışarıda kalırsa bağlantı tanımlanır."],
      ["8.1 · Hastane bilgi sisteminin bağlamını çiz.","Ortaya hasta bilgi sistemini yerleştir. Hasta kabul, randevu, röntgen deposu, laboratuvar, eczane ve faturalama sistemlerini ayrı kutularla merkeze bağla. Kabul kayıt, laboratuvar sonuç iletir."],
      ["8.2 · ATM’den para çekme için DFD kur.","Kart ve PIN → kartı doğrula → doğrulanmış kart. Tutar ve hesap bakiyesi → bakiyeyi kontrol et → onaylı tutar → hesaptan düş. Yeni bakiyeyi depoya yaz, ödeme talimatıyla parayı ver ve işlemi kaydet."],
      ["Maaş sistemi, alarm ve ATM için hangi davranış modelini seçersin?","Maaş girdiden bordroya dönüşür, DFD uygundur. Alarm olaya tepki verir, durum makinesi uygundur. ATM’de kullanıcı olaylarını ve para hareketlerini iki ayrı model anlatır."],
      ["8.4 · Çamaşır makinesinin durumlarını ve kapı koşulunu göster.","Bekleme → program seçimi → kapı kapalıyken başlat → su alma → yıkama → durulama → sıkma → bitiş. Su seviyesi ve aşama sonları geçişleri tetikler. Kapı açma veya iptal çalışmayı durdurur."],
      ["Durum patlaması nasıl önlenir?","Ortak geçişleri olan alt durumları Operation gibi tek bir üst durumda göster. Kontrol ve pişirme ayrıntılarını ikinci çizime taşı."],
      ["Makale örneğinde veri modeli ile sözlük nasıl tamamlanır?","Makale ve Kaynak varlıklarını yayımlanma ilişkisiyle bağla. Başlık ve ücret gibi alanların tanım ve türünü sözlüğe yaz. Aynı adın çelişkili kullanımını önleyip bilgiyi paylaş."],
      ["Sesli kitap ile ders paketi neden farklı ilişkiler gerektirir?","Sesli kitap hem kitap hem ses kaydı olarak modellenebilir. Çoklu kalıtımda adlar çakışabilir. Ders paketi slaytlardan oluşur, toplama elması paket ucundadır."],
      ["8.8 · Bilgisayar için kalıtım ve toplama örneği ver.","HDD ve SSD’den Depolama Birimi’ne boş üçgen çiz. İşlemci, bellek ve depolamayı bilgisayara bağla, elması bilgisayar ucuna yerleştir."],
      ["Elektronik ödünç alma sırasını nasıl çizersin?","Kullanıcı ile sistemin yaşam çizgilerini çiz. Arama isteği, liste dönüşü, ödünç isteği, lisans, kabul, sıkıştırma ve teslimi yukarıdan aşağıya sırala."],
      ["Yapılandırılmış yöntem hangi maliyeti azaltır? Kod üreteci nerede durur?","Ortak kurallar ve CASE deposu kontrol ve belge işini azaltır. Aynı süreci her projeye dayatmak belge yükü yaratır. Modelde bulunmayan indirim kuralını üreteç çıkaramaz."]
    ],
    quiz: [
      {"q":"Sistem modelinin en önemli özelliği hangisidir?","opts":["Sistemin bütün bilgisini korur","Ayrıntıyı bilerek dışarıda bırakır","Sadece kodlamada kullanılır","Sadece müşteri için çizilir"],"ans":1,"why":"Soyutlama, hedefe katkısı olmayan ayrıntıları haritadaki gereksiz nesneler gibi eler."},
      {"q":"Sistemin sınırını ve çevresindeki sistemleri gösteren model hangisidir?","opts":["Bağlam modeli","Durum makinesi","Kalıtım modeli","Sıra diyagramı"],"ans":0,"why":"Bağlam modelindeki komşu kutular dışarıdan alınan hizmetleri görünür kılar."},
      {"q":"Gerçek zamanlı, olay güdümlü bir alarm sisteminin davranışını göstermek için en uygun model hangisidir?","opts":["Veri akış diyagramı","ER modeli","Durum makinesi modeli","Toplama modeli"],"ans":2,"why":"Alarmın tepkisi önceki duruma ve gelen uyarıya bağlıdır."},
      {"q":"DFD'de köşeleri yuvarlatılmış dikdörtgen neyi gösterir?","opts":["Veri deposu","İşlem (fonksiyonel dönüşüm)","Dış varlık","Veri akışı"],"ans":1,"why":"Yuvarlatılmış kutu veriyi dönüştürür. Düz dikdörtgen veriyi saklar."},
      {"q":"Durum makinelerinde durum sayısının hızla artması sorununa çözüm hangisidir?","opts":["Veri sözlüğü","Çoklu kalıtım","Üst durum (superstate)","Kardinalite"],"ans":2,"why":"Üst durum alt adımları bir araya getirerek ana çizimi sadeleştirir."},
      {"q":"ERA modelini ilk öneren kimdir?","opts":["DeMarco","Harel","Chen","Booch"],"ans":2,"why":"Chen varlık, öznitelik ve ilişkiyle veri modellemeyi önerdi. Harel ise durum çizelgeleriyle anılır."},
      {"q":"Veri sözlüğünün iki temel faydası hangisidir?","opts":["Kod üretimi ve test","Ad yönetimi ve örgütsel bilgi deposu","Risk analizi ve planlama","Performans ve güvenlik"],"ans":1,"why":"Alfabetik tanımlar çakışmaları önler ve ekipler için ortak bellek sağlar."},
      {"q":"\"Öğrenci, bir tür kütüphane kullanıcısıdır\" ilişkisi UML'de nasıl gösterilir?","opts":["Bütün tarafında elmas","Öğrenci'den Kütüphane kullanıcısı'na içi boş üçgen ok","Kütüphane kullanıcısı'ndan Öğrenci'ye düz ok","Kesikli çizgi"],"ans":1,"why":"Öğrenci özel sınıftır. Genelleme oku daha genel kullanıcı sınıfına yönelir."},
      {"q":"\"Ders paketi; ödev, slayt ve ders notlarından oluşur\" hangi ilişkidir?","opts":["Kalıtım","Toplama","Çoklu kalıtım","Genelleme"],"ans":1,"why":"Slayt paketin bir parçasıdır. Parça ve bütün arasındaki bağı toplama gösterir."},
      {"q":"Aşağıdakilerden hangisi yapılandırılmış yöntemlerin zayıflıklarından biri DEĞİLDİR?","opts":["Fonksiyonel olmayan gereksinimleri desteklemezler","Çok fazla belge üretirler","Standart gösterim kullanırlar","Modeller kullanıcılar için çok ayrıntılıdır"],"ans":2,"why":"Ortak gösterim ekiplerin aynı modeli okumasını kolaylaştırır, dolayısıyla avantajdır."},
      {"q":"CASE kod üreteçleri neden genellikle sistemin tamamını üretemez?","opts":["Sadece C dilini destekledikleri için","Modeller düşük düzeyli ayrıntıları içermediği için","Veri sözlüğü olmadığı için","Lisans gerektirdiği için"],"ans":1,"why":"Sınıf adı ve işlem imzasından işlem içindeki bütün kurallar çıkarılamaz."},
      {"q":"UML'i birleştirerek oluşturan üç isim hangisidir?","opts":["Chen, Codd, DeMarco","Booch, Rumbaugh, Jacobson","Ward, Mellor, Harel","Yourdon, Gane, Sarson"],"ans":1,"why":"UML, bu üç araştırmacının nesne modelleme yaklaşımlarını ortak bir gösterimde birleştirir."}
    ]
  },
  {
    no: 14,
    tr: "Nesne Yönelimli Tasarım",
    en: "Object-oriented design",
    pages: "313–338",
    desc: "Hava istasyonunda görevleri nesnelere dağıt. Sınıfları, arayüzleri ve rapor isteğinin izlediği yolu incele.",
    intro: "Garson siparişi aşçıya iletir, tarifin ayrıntılarını bilmesi gerekmez. Nesneler de kendi bilgilerini yönetir ve birbirlerinden hizmet ister.",
    summary: "Bağlam ve kullanım → mimari → nesneler → modeller → arayüzler. Sınıf yapıyı, sıra mesajları, durum çizelgesi olaylara tepkiyi anlatır. Arayüz iç gösterimi saklar.",
    topics: [
      {
        page: "313–316",
        title: "14.1 · Problemden çalışan nesnelere",
        must: "Analizde problem alanını tanı, tasarımda çözüm nesnelerini ekle, programlamada sınıfları gerçekleştir.",
        paragraphs: [
          "Employee kalıp, 1024 sicil numaralı Ayşe kendi durumu olan bir örnektir. İşlem sunulan hizmeti tanımlar, metot onu gerçekleştirir. Diğer nesneler özel duruma işlemler üzerinden ulaşır. Bu bağımsızlık bakımı, anlamayı ve yeniden kullanımı kolaylaştırır.",
          "Aynı kavramlar aşamalar arasında taşınır, ayrıntı kararları ertelenebilir. MDA platformdan bağımsız modeli hedef platforma uyarlar. Küçük iş uygulamalarında ayrıntılı modelleme pahalı olabilir. Büyük veya kritik sistemlerde ortak tasarım belgesi daha değerlidir."
        ],
        terms: [
          ["Object-oriented analysis / design / programming","Nesne yönelimli analiz / tasarım / programlama"],
          ["Object class / object","Nesne sınıfı / nesne"],
          ["State / attribute","Durum / öznitelik"],
          ["Operation / method","İşlem / metot"],
          ["Encapsulation / information hiding","Kapsülleme / bilgi gizleme"],
          ["Loosely coupled","Gevşek bağlı"],
          ["Seamless transition","Kesintisiz geçiş"],
          ["MDA (Model Driven Architecture)","Model güdümlü mimari"]
        ]
      },
      {
        page: "317–321",
        title: "Mesaj, ilişki ve eşzamanlılık",
        must: "Senkron çağrı yanıtı bekler. Sunucu istekle çalışır, aktif nesne kendi işini sürdürür.",
        paragraphs: [
          "Genellemede alt sınıf üst sınıfın yerine geçebilir. Tersi her zaman geçerli olmaz. “Çalışır” gibi etiketli düz çizgi iki sınıf arasındaki ilişkiyi anlatır.",
          "Dağıtık yazdırma hizmeti istek geldiğinde çalışıp sonra bekler. Gerçek zamanlı transponder kendi iş parçacığında ölçümlerini günceller. Asenkron çağrıyı gönderen, yanıt gelmeden başka işe geçebilir."
        ],
        terms: [
          ["Synchronous / asynchronous","Senkron / asenkron"],
          ["Generalisation","Genelleme"],
          ["Association","İlişki"],
          ["Concurrent object","Eşzamanlı nesne"],
          ["Server (passive) object","Sunucu (pasif) nesne"],
          ["Active object","Aktif nesne"],
          ["Thread","İş parçacığı"]
        ]
      },
      {
        page: "320–327",
        title: "14.2 · İstasyonun sınırı ve mimarisi",
        fig: "layers",
        must: "Beş adım birbirini besler. Bağlam ve kullanım, mimari, nesne belirleme, tasarım modelleri, arayüz tanımı.",
        paragraphs: [
          "Statik bağlam haritalama sistemindeki komşuları gösterir. Dinamik kullanım modelinde dış sistem başlatma, kapatma, raporlama, kalibrasyon ve test ister. Report senaryosunda modem bağlantısı isteği tetikler, yanıt özet ölçümlerdir. Rapor sıklığı değişebilir.",
          "İstasyonu arayüz, veri toplama ve cihaz katmanlarına ayır. Tek çizimde yaklaşık yedi ana varlığı aşmamak okunabilirlik için bir öneridir. Yeni sınıflar buldukça mimariyi yeniden ele al."
        ],
        terms: [
          ["System context / model of use","Sistem bağlamı / kullanım modeli"],
          ["Use case","Kullanım durumu"],
          ["UML package / «subsystem»","UML paketi / alt sistem"]
        ]
      },
      {
        page: "325–330",
        title: "Nesne adaylarını bulmak",
        must: "İsim ve fiilleri tara, somut varlıkları ara, davranışı incele, senaryoyu CRC kartlarıyla canlandır.",
        paragraphs: [
          "Abbott’ın yaklaşımında isimler sınıf ya da öznitelik, fiiller işlem adayıdır. Rol, olay, yer ve birimleri de incele. Davranıştan geriye giderek işi kimin yaptığını sor. CRC kartında sınıfı, sorumluluğunu ve birlikte çalıştığı sınıfları eşleştir.",
          "İlk beş aday WeatherStation, WeatherData, toprak termometresi, anemometre ve barometredir. Uzak istasyonları ayırmak için kimlik, arızaları bildirmek için cihaz durumu gerekir. Ölçüm sıklığını tek noktadan değiştirebilmek için cihazları kendi başlarına örnek alan aktif nesneler yapma."
        ],
        terms: [
          ["CRC cards","Sınıf, sorumluluk ve işbirliği kartları"],
          ["Grammatical analysis","Dilbilgisi analizi"],
          ["Scenario-based analysis","Senaryo tabanlı analiz"]
        ]
      },
      {
        page: "328–332",
        title: "Yapı ve raporlama sırası",
        fig: "sequence",
        must: "Yaşam çizgisindeki dar kutu kontrol süresini, yarım ok beklemeden gönderimi, dolu ok beklemeyi, kesikli ok dönüşü gösterir.",
        paragraphs: [
          "Şekil 14.12’de paketler nesneleri mantıksal alt sistemlerde gruplar. Sınıf, kullanma, genelleme ve bileşim statik yapıdır. Bölümde anılan 12 UML modelinin hepsini çizmek gerekmez.",
          "Önemli her kullanım durumu için mesaj sırasını çiz. Şekil 14.13’te haberleşme denetleyicisi isteği istasyona devreder. İstasyon özet hazır olana dek bekler. Oklar nesneler arasındaki çağrıları gösterir."
        ],
        terms: [
          ["Static / dynamic model","Statik / dinamik model"],
          ["Subsystem model","Alt sistem modeli"],
          ["Sequence model","Sıra modeli"],
          ["Activation","Etkinlik süresi"]
        ]
      },
      {
        page: "331–334",
        title: "Bir istasyon ne zaman veri toplar?",
        fig: "station",
        must: "Durum modeli, olayın sonucu nesnenin o anki durumuna bağlıysa değerlidir.",
        paragraphs: [
          "Şekil 14.14’te startup() istasyonu Shutdown’dan Waiting’e geçirir. Saat sinyali Collecting’i başlatır. Veri alındığında istasyon beklemeye döner. Rapor isteği özetleme ve iletimi tetikler.",
          "Kalibrasyon sonrası test yapılır ve sonuç iletilir. Doğrudan test isteğinde kalibrasyon atlanır. shutdown() istasyonu kapatır. Basit, tepkisi değişmeyen nesneler için ayrı çizim gerekmeyebilir."
        ],
        terms: [
          ["Statechart","Durum çizelgesi"],
          ["Collecting","Veri toplama"],
          ["Summarising / transmitting","Özetleme / iletme"]
        ]
      },
      {
        page: "333–338",
        title: "14.3 · Arayüz ve değişiklik",
        must: "İmza üzerinde anlaşan ekipler paralel çalışabilir. Yığının dizi veya liste ile saklanması içeride kalır.",
        paragraphs: [
          "UML’de «interface» kutusunda hizmetleri göster, öznitelik bölmesini çıkar. Java arayüzü imzaları derleyiciye kontrol ettirir. Bir nesne birden fazla arayüz sunabilir, bir grup nesne tek arayüz arkasında çalışabilir.",
          "Şekil 14.16’da WeatherData yanına Air quality ve yeni ölçüm paketi eklenir. Mevcut sınıflardan yalnızca WeatherStation yeni reportAirQuality işlemi ve koordinasyon için değişir."
        ],
        terms: [
          ["Interface / «interface»","Arayüz"],
          ["Operation signature","İşlem imzası"],
          ["Design evolution","Tasarımın evrimi"]
        ]
      }
    ],
    qa: [
      ["Tasarım adımlarını istasyona uygula. Neden geri dönüş gerekir?","Dış rapor isteğini tanımla, üç katmanı kur, WeatherData gibi sınıfları seç, sıra ve durum modellerini çiz, işlem imzalarını tanımla. Bir cihaz arızası senaryosu yeni sınıf ve mimari değişiklik gerektirebilir."],
      ["14.2 · Sınıf ile nesneyi bir çalışan üzerinden ayır.","Employee sicil ve ad alanlarını tanımlar. Ayşe’nin kendi sicil değeri vardır. Aynı şablondan farklı çalışanlar üretilir."],
      ["14.1 · Gevşek bağlılık bakım maliyetini nasıl etkiler?","Yığının işlemleri aynı kalırsa dizi yerine liste kullanmak istemci kodunu değiştirmez. Hava kalitesi örneğinde de yeni sorumluluklar yeni nesnelere ayrılır."],
      ["14.3 · Yazdırma ve transponder için hangi eşzamanlı nesneler uygundur?","Yazıcı sunucusu isteği karşılayıp bekler. Transponder düzenli güncelleme yaptığı için aktif nesne uygundur."],
      ["Bir akaryakıt istasyonunda nesne ve işlemleri nasıl çıkarırsın?","Metindeki sürücü, kart, okuyucu ve pompayı aday seç. kartıOku(), doğrula(), limitBelirle(), yakıtVer() ve kartıİadeEt() işlemlerini sorumlulara dağıt. Somut varlık, davranış ve senaryo incelemesiyle sınamayı tamamla."],
      ["Aynı istasyonu statik ve dinamik olarak nasıl gösterirsin?","Statik çizimde Arayüz → Veri toplama → Cihazlar paket bağımlılıklarını göster. Dinamik çizimde denetleyici → istasyon → veri nesnesi çağrılarını zamana göre sırala."],
      ["Rapor isteğinden yanıtın onayına kadar hangi mesajlar geçer?","request(report) → acknowledge() → report() → summarise() → özet dönüşü → send(report) → reply(report) → acknowledge(). İstasyon summarise() sonucunu bekler."],
      ["WeatherStation durum çizelgesinde saat ve kalibrasyon yollarını çiz.","Shutdown → Waiting. Saatle Waiting → Collecting → Waiting. Kalibrasyonla Waiting → Calibrating → Testing → Transmitting → Waiting. Rapor için Summarising → Transmitting, kapatma için Shutdown yolunu ekle."],
      ["14.4 · Banka hesabı ve telefon için sınıf kutuları tasarla.","BankaHesabı üstte, hesapNo, sahip, bakiye ortada, yatır(), çek(), havaleYap() altta yer alır. Telefon için numara, rehber, sesSeviyesi ve ara(), cevapla(), kapat() kullan."],
      ["Arayüzde hangi ayrıntılar paylaşılır?","Hizmet adını, parametrelerini ve dönüş tipini yayımla. Veri gösterimini gizle. Böylece istemci ekibi gerçekleştirmeyi beklemeden çalışabilir."]
    ],
    quiz: [
      {"q":"Nesne yönelimli bir sistemde nesnenin durumu için hangisi doğrudur?","opts":["Diğer nesneler doğrudan değiştirebilir","Özeldir, sadece nesnenin işlemleriyle erişilir","Sadece veritabanında tutulur","Tasarımda gösterilmez"],"ans":1,"why":"Kapsülleme, özniteliklerin denetimli işlemlerle değişmesini sağlar."},
      {"q":"Tasarımcının yeni nesneler ekleyip problem nesnelerini dönüştürdüğü aşama hangisidir?","opts":["Nesne yönelimli analiz","Nesne yönelimli tasarım","Nesne yönelimli programlama","Test"],"ans":1,"why":"Tasarım, alanda bulunan nesnelere çözüm için gereken yardımcı nesneleri ekler."},
      {"q":"Sürekli çalışıp kendi durumunu güncelleyen ve hiç askıya alınmayan nesne türü hangisidir?","opts":["Sunucu nesne","Pasif nesne","Aktif nesne","Arayüz nesnesi"],"ans":2,"why":"Transponder gibi aktif nesneler dış istek gelmeden de iş yapar."},
      {"q":"Nesne yönelimli tasarım sürecinin ilk aşaması hangisidir?","opts":["Nesne arayüzlerini tanımla","Sistem bağlamını ve kullanım biçimlerini anla","Tasarım modellerini geliştir","Kod yaz"],"ans":1,"why":"İşlevleri dağıtmadan önce sistemin kimlerle hangi amaçla konuştuğunu bilmek gerekir."},
      {"q":"Dilbilgisi analizinde işlemler (hizmetler) neye karşılık gelir?","opts":["İsimlere","Sıfatlara","Fiillere","Sayılara"],"ans":2,"why":"Fiiller yapılacak işi, isimler nesneyi ya da özniteliği işaret eder."},
      {"q":"CRC kartları hangi nesne belirleme yaklaşımını destekler?","opts":["Dilbilgisi analizi","Senaryo tabanlı analiz","Somut varlıklar","Matematiksel yöntem"],"ans":1,"why":"CRC kartlarıyla senaryoyu adım adım oynayıp sorumlulukları sınıflara dağıtırsın."},
      {"q":"Aşağıdakilerden hangisi dinamik bir modeldir?","opts":["Alt sistem modeli","Genelleme modeli","Sıra modeli","Sınıf modeli"],"ans":2,"why":"Mesajların zaman içindeki sırası çalışan nesnelerin davranışını anlatır."},
      {"q":"Sıra diyagramında nesne yaşam çizgisi üzerindeki ince dikdörtgen neyi gösterir?","opts":["Veri deposunu","Nesnenin kontrolü elinde tuttuğu zamanı","Nesnenin silindiğini","Bir hatayı"],"ans":1,"why":"Dar kutu nesnenin etkileşimde kontrolü aldığı aralığı işaretler."},
      {"q":"Hava durumu istasyonunda cihaz nesnelerinin aktif nesne yapılmamasının nedeni nedir?","opts":["Aktif nesneler Java'da yazılamaz","Veri toplama stratejisi değişince cihaz nesnelerine dokunmadan değişiklik yapılabilmesi","Cihazlar çok pahalı","Aktif nesneler test edilemez"],"ans":1,"why":"Sıklık kararı merkezde kalırsa her sensörü ayrı ayrı güncellemek gerekmez."},
      {"q":"Arayüz tasarımında hangisinden kaçınılmalıdır?","opts":["İşlem imzalarını tanımlamaktan","Veri gösteriminin ayrıntılarını içermekten","Parametre belirtmekten","Java kullanmaktan"],"ans":1,"why":"Depolamayı dışarı açmak istemcileri iç yapıya bağımlı kılar."},
      {"q":"UML'de bir arayüz sınıf diyagramından nasıl ayrılır?","opts":["Elmas sembolüyle","Öznitelik bölmesi yoktur ve «interface» stereotipi eklenir","Kesikli çizgiyle çizilir","Daire içinde gösterilir"],"ans":1,"why":"Bu UML gösteriminde yalnız sunulan hizmetlerin imzaları yer alır."},
      {"q":"Kirlilik izleme eklendiğinde orijinal nesnelerden hangisi değiştirildi?","opts":["WeatherData","Termometre","Sadece en üst düzeydeki WeatherStation","Hepsi"],"ans":2,"why":"Yeni ölçümler ayrı sınıflara verildi. Mevcut istasyon sınıfı bunları koordine eder."}
    ]
  },
  {
    no: 17,
    tr: "Hızlı Yazılım Geliştirme",
    en: "Rapid software development",
    pages: "391–414",
    desc: "XP sürüm döngüsünü izle. RAD, hazır bileşenler ve prototiplerle hangi işlerin hızlandığını karşılaştır.",
    intro: "Düğün menüsü aylar önceden planlanabilir. Esnaf lokantasında ise sabah çıkan yemeklere gelen yorumlar akşam menüsünü değiştirir. Teslim yöntemini seçerken gereksinimlerin ne kadar kararlı olduğunu sor.",
    summary: "XP’de hikâyeyi görevlere böl, önce testi yaz, küçük sürümler çıkar. Artımlı üründe en iyi bilinen, atılacak prototipte en belirsiz işlevle başla.",
    topics: [
      {
        page: "391–394",
        title: "Hızlı teslim ve artımlar",
        must: "Hızlı süreçte tanımlama, tasarım ve kodlama örtüşür. Kullanıcı artımları değerlendirir, etkileşimli araçlar arayüzü hızlandırır.",
        paragraphs: [
          "İş fırsatları değişirken başta hazırlanan ayrıntılı şartname teslimde eskimiş olabilir. Yinelemede çözümü gözden geçirirsin. Artımda kullanılabilir yeni bir parça eklersin. Kullanıcı erken yarar görür ve ürünü sahiplenir.",
          "Dört sorun Y-S-G-B ile hatırlanır. Belge azlığı yönetimi, değişen kapsam sözleşmeyi, kısa teslim aralığı bağımsız geçerlemeyi zorlaştırır. Hızla eklenen yamalar bakım yükünü artırır."
        ],
        terms: [
          ["Rapid software development","Hızlı yazılım geliştirme"],
          ["Iterative / incremental development","Yinelemeli / artımlı geliştirme"],
          ["Increment","Artım"],
          ["Plan-based development","Plan temelli geliştirme"]
        ]
      },
      {
        page: "395–398",
        title: "17.1 · Çevik yaklaşımın sınırları",
        must: "Beş ilkeyi M-A-İ-D-S ile hatırla. Müşteri, artımlı teslim, insanlar, değişim ve sadelik.",
        paragraphs: [
          "Müşteri öncelik verir, ekip çalışma düzenini seçer. Küçük teslimler geri bildirimi hızlandırır. Yeni bilgiyle yön değiştir, gereksiz işi çıkar. Müşterinin vakti, ekibin uyumu ve sadeleştirme çabası bu düzeni sınırlar.",
          "Dağıtık büyük ekiplerde koordinasyon, donanıma bağlı ürünlerde erken arayüz kararları, emniyet açısından kritik sistemlerde kapsamlı ön analiz gerekir. Uzun bakım ömrü ve sabit kapsamlı sözleşme de daha fazla belge gerektirebilir."
        ],
        terms: [
          ["Agile methods","Çevik yöntemler"],
          ["Customer involvement","Müşteri katılımı"],
          ["People not process","İnsanlara öncelik"],
          ["Embrace change","Değişimi benimseme"],
          ["Maintain simplicity","Sadeliği koruma"],
          ["Function creep","İşlevlerin kontrolsüz artışı"],
          ["Scrum / Crystal / DSDM / ASD / FDD","Çevik yöntem örnekleri"]
        ]
      },
      {
        page: "399–401",
        title: "17.2 · XP’de hikâyeden sürüme",
        fig: "xp",
        must: "XP’nin on uygulamasını sürüm planı, tasarım, test ve ekip alışkanlıklarıyla birlikte öğren.",
        paragraphs: [
          "Yerinde müşteri hikâyeleri önceliklendirir. Artımlı planlamada ekip bunları süresi tahmin edilebilir görevlere böler. Küçük sürüm en erken faydayı sağlar. Basit tasarım bugünün ihtiyacını karşılar. Yeni istek yeni kart olabilir.",
          "Önce test, yeniden düzenleme ve sürekli entegrasyon değişiklikleri denetlenebilir kılar. Eşli programlama, ortak kod sahipliği ve sürdürülebilir tempo bilgiyi ekipte tutar. Böylece Şekil 17.5’teki on uygulama birbirini destekler."
        ],
        terms: [
          ["Extreme Programming (XP)","Ekstrem programlama"],
          ["User story / story card","Kullanıcı hikâyesi / hikâye kartı"],
          ["Task card","Görev kartı"],
          ["Small releases","Küçük sürümler"],
          ["Simple design","Basit tasarım"],
          ["On-site customer","Yerinde müşteri"]
        ]
      },
      {
        page: "401–405",
        title: "Önce test ve eşli çalışma",
        must: "Senaryodan test çıkar, müşteriyle kabul ölçütünü belirle, testi koddan önce yaz ve entegrasyonda yeniden çalıştır.",
        paragraphs: [
          "Kredi kartı işlemini yazmadan geçersiz kartın sonucunu belirlemek belirsizliği açığa çıkarır. Otomatik test düzeneği eski testleri de çalıştırır. Ekran davranışı ve istisnalar kolay atlanır. Testlerin geçmesi kapsamın eksiksiz olduğunu göstermez.",
          "İki kişi aynı kodu incelerken yanlış başlangıçlar azalır. Ortak sahiplik başkasının kodunu da iyileştirmeyi kolaylaştırır. Refactoring görünür davranışı koruyup iç yapıyı düzeltir. XP gelecekte gerekebilir diye bugünden fazladan yapı kurmayı önermiyor."
        ],
        terms: [
          ["Test-first development","Önce test geliştirme"],
          ["Test harness","Test düzeneği"],
          ["Test-lag","Testlerin geriden gelmesi"],
          ["Refactoring","Yeniden düzenleme"],
          ["Pair programming","Eşli programlama"],
          ["Collective ownership / egoless programming","Ortak sahiplik / egosuz programlama"],
          ["Continuous integration","Sürekli entegrasyon"],
          ["Sustainable pace","Sürdürülebilir tempo"]
        ]
      },
      {
        page: "405–409",
        title: "17.3 · RAD araçları ve COTS",
        fig: "rad",
        must: "RAD veritabanı çevresinde dört araç toplar. SQL, arayüz üreteci, ofis bağlantıları ve rapor üreteci.",
        paragraphs: [
          "Veri yoğun iş yazılımında 4GL kökenli araçlarla formu çizip bileşenleri görsel olarak bağlayabilirsin. Betiklerle olayları işlersin. Çok sayıda yerel bağlantı kurarken genel mimariyi gözden kaçırmak bakım sorununa dönüşür.",
          "Word, Excel ve veritabanını birleştirmek hazır işlevleri kullanarak maliyeti ve süreyi azaltır. Bileşik belge farklı uygulamaların öğelerini barındırır. Ürünlerin ayrıntılarını öğrenmek zaman alır, aralarındaki aktarım performansı etkileyebilir."
        ],
        terms: [
          ["RAD (Rapid Application Development)","Hızlı uygulama geliştirme"],
          ["Fourth-generation language (4GL)","Dördüncü nesil dil"],
          ["Interface / report generator","Arayüz / rapor üreteci"],
          ["Visual programming","Görsel programlama"],
          ["Scripting language","Betik dili"],
          ["COTS (Commercial Off-The-Shelf)","Hazır ticari yazılım"],
          ["Compound document","Bileşik belge"]
        ]
      },
      {
        page: "395–398, 409–413",
        title: "17.4 · Ürün mü, deneme mi?",
        fig: "prototype",
        must: "Artımlı geliştirmede iyi anlaşılan işlevlerle kalıcı ürün kurulur. Atılacak prototip en belirsiz gereksinimleri aydınlatır.",
        paragraphs: [
          "Şekil 17.2’de aynı taslak gereksinimlerden iki yol çıkar. İlkinde her sürümün bakımı ve kalitesi önemlidir. İkincisinde denemenin çıktısı sonraki sistemin tanımını besler.",
          "Prototip gereksinimleri ortaya çıkarır, arayüz seçeneklerini karşılaştırır ve testte ikinci bir sonuç kaynağı sunar. Arka arkaya testte aynı veriyi iki uygulamaya ver, çıktıları karşılaştır, farkları araştır. Aynı sonucu vermeleri kesin doğruluk sağlamaz."
        ],
        terms: [
          ["Prototype","Prototip"],
          ["Throw-away prototyping","Atılacak prototipleme"],
          ["Evolutionary prototyping","Evrimsel prototipleme"],
          ["Back-to-back testing","Arka arkaya test"]
        ]
      },
      {
        page: "409–414",
        title: "Prototipin değerlendirilmesi",
        must: "Hedef → işlev seçimi → geliştirme → değerlendirme. Sırasıyla plan, taslak tanım, çalışan prototip ve rapor üret.",
        paragraphs: [
          "Kâğıt ekranlarla akışı sınayabilir veya çalışan arayüzün arkasında bir insanın yanıt verdiği Wizard of Oz düzenini kullanabilirsin. Kullanıcıya denemeyi öğret ve deneme ortamıyla gerçek kullanımın farkını hesaba kat.",
          "Atılacak prototipte hata yönetimi sınırlı kalabilir. Performans ve güvenilirlik hedefleri, belgeler, iç yapı ve kalite denetimi üretim için yetersizse beğenilen ekranları gerçek sistemin tanımına taşı."
        ],
        terms: [
          ["Paper prototype","Kâğıt prototip"],
          ["Wizard of Oz","Perde arkasında insanın yanıt verdiği prototip"],
          ["Evaluation report","Değerlendirme raporu"]
        ]
      }
    ],
    qa: [
      ["17.1 · Bir işletme neden eksik işlevlerle erken teslimi seçer?","Fırsat rakipten önce değerlendirilebilir. Kullanım gerçek ihtiyacı gösterir ve ikinci artımın önceliğini belirler."],
      ["Büyük kurumlarda artımlı geliştirmenin getirisi ve maliyeti nedir?","Kullanıcı hızla değer görür ve karar verir. İlerlemeyi belgelemek, fiyatı sabitlemek, bağımsız test yapmak ve sürekli değişen yapıyı korumak zorlaşır."],
      ["17.2 · Beş çevik ilke süreyi nasıl kısaltır?","Müşteri soruyu yerinde yanıtlar. Artımlar teslimi erkene çeker. Ekip işleyişi uyarlar. Değişim bir sonraki plana girer. Sadelik gereksiz işi azaltır."],
      ["17.3 · Hangi projelerde daha çok ön planlama gerekir?","Uzak ekiplerde ortak belgeler, gömülü sistemlerde donanım uyumu, kritik sistemlerde erken emniyet analizi ve sabit sözleşmede kapsam netliği gerekir."],
      ["XP uygulamalarını çevik ilkelerle eşleştir.","Artımlı plan ve küçük sürüm teslimi, yerinde müşteri katılımı destekler. Eşli çalışma, ortak sahiplik ve sürdürülebilir tempo ekibi güçlendirir. Önce test ve entegrasyon değişimi, basit tasarım ve refactoring sadeliği destekler."],
      ["17.4 · Hikâye kartı şartname yerine ne kadar geçebilir?","Kullanıcı kendi diliyle yazar, önceliği değiştirir ve ekip görev çıkarır. Kartlar tüm istisnaları, performansı veya sistemin bütününü kapsamayabilir. Sözleşme için ek ayrıntı gerekir."],
      ["17.5 · Kredi kartı örneğinde testi önce yazmanın faydası nedir?","Geçerli ve geçersiz kart girdileriyle beklenen sonucu başta tanımlarsın. İstisna, ekran ve kabul koşulları için müşteri katılımı gerekebilir."],
      ["17.6 · İki kişinin tek makinede çalışması süreyi nasıl telafi eder?","İlk yaklaşım tartışılır, kusur yazılırken görülür, bilgi paylaşılır ve sürekli düzenlenen kod daha kolay değişir."],
      ["Artımlı ürün ile atılacak prototipin amaç ve kalite farkı nedir?","Taslak → iyi bilinen işlev → bakımı yapılabilir ürün. Taslak → belirsiz işlev → deneme → düzeltilmiş gereksinimler. Kısa ömürlü denemede bazı kalite hedefleri ertelenir."],
      ["Prototip testte nasıl kullanılır?","Aynı girdi → prototip ve gerçek sistem → iki çıktı → karşılaştırıcı → fark raporu. Farkın hangi uygulamadan kaynaklandığını ayrıca incele."],
      ["Şekil 17.13’ün aşama ve çıktılarını eşleştir.","Hedefi planla, denenecek işlevleri taslakta sınırla, çalışan örneği geliştir, eğitilmiş kullanıcıların gözlemlerinden değerlendirme raporu çıkar."],
      ["17.10 · Müşteri prototipi satın almak istiyor. Ne önerirsin?","Eksik kalite kontrollerini, yetersiz belgeyi, yapısal bozulmayı ve performans riskini açıkla. Onaylanan davranışları ürün için gereksinim kabul edip kalıcı sürümü geliştir."]
    ],
    quiz: [
      {"q":"Aşağıdakilerden hangisi çevik yöntemlerin ilkelerinden biri DEĞİLDİR?","opts":["Müşteri katılımı","Değişimi kucakla","Ayrıntılı belgeleme","Sadeliği koru"],"ans":2,"why":"Çevik ilkeler erken geri bildirime ve sadeliğe öncelik verir. Belge miktarı ihtiyaca bağlıdır."},
      {"q":"XP'de gereksinimler nasıl ifade edilir?","opts":["Biçimsel matematiksel tanımlarla","Kullanıcı hikâyeleri (hikâye kartları) ile","Veri akış diyagramlarıyla","Uzun gereksinim belgesiyle"],"ans":1,"why":"Müşteri kartlardaki hikâyeleri sıralar, ekip bunlardan görev çıkarır."},
      {"q":"\"Kod yazılmadan önce o işlevin otomatik testi yazılır\" hangi XP uygulamasıdır?","opts":["Sürekli entegrasyon","Refactoring","Önce test geliştirme","Küçük sürümler"],"ans":2,"why":"Beklentiyi çalışan test olarak önce yazmak işlevin sınırlarını netleştirir."},
      {"q":"XP, öngörülmemiş değişikliklerin yazılım yapısını bozmasını neyle önler?","opts":["Değişim için tasarım","Sürekli yeniden düzenleme (refactoring)","Ayrıntılı belgeleme","Bağımsız V&V ekibi"],"ans":1,"why":"Refactoring davranışı koruyarak değişimle bozulan iç düzeni iyileştirir."},
      {"q":"Aşağıdakilerden hangisi eşli programlamanın avantajlarından biri DEĞİLDİR?","opts":["Ortak sahiplik","Gayriresmî gözden geçirme","Refactoring'i destekleme","Kod miktarının iki katına çıkması"],"ans":3,"why":"İki kişi aynı iş üzerinde inceleme yapar. Kazanç hatayı erken bulmak ve bilgiyi paylaşmaktır."},
      {"q":"Artımlı geliştirmede bağımsız bir test ekibinin çalışmasının zorlaşması hangi soruna örnektir?","opts":["Yönetim","Sözleşme","Geçerleme","Bakım"],"ans":2,"why":"Kısa artımlar ve değişen tanım, bağımsız ekibin ürünü gereksinimlerle karşılaştırmasını zorlaştırır."},
      {"q":"RAD ortamları esas olarak hangi tür uygulamalar için uygundur?","opts":["Gerçek zamanlı gömülü sistemler","Veri yoğun iş uygulamaları","İşletim sistemleri","Emniyet-kritik sistemler"],"ans":1,"why":"RAD araçları veri girişi, sorgu ve raporlamayı veritabanı çevresinde birleştirir."},
      {"q":"COTS kısaltmasının anlamı nedir?","opts":["Commercial Off-The-Shelf","Component Oriented Testing System","Common Object Transfer Standard","Customer Owned Technical Software"],"ans":0,"why":"Off-the-shelf ifadesi piyasadan hazır alınabilen ticari ürünü anlatır."},
      {"q":"Atılacak prototip geliştirirken hangi gereksinimlerle başlanır?","opts":["En iyi anlaşılan","En az anlaşılan","En ucuz","İşlevsel olmayan"],"ans":1,"why":"Atılacak örnek bilinmeyenleri öğrenmek için yapılır, bu yüzden belirsizlikten başlanır."},
      {"q":"Aynı test verisinin prototipe ve gerçek sisteme verilip sonuçların karşılaştırılmasına ne denir?","opts":["Kabul testi","Arka arkaya (back-to-back) test","Birim testi","Regresyon testi"],"ans":1,"why":"İki uygulamaya aynı girdiyi vererek sonuç farklarını ararsın."},
      {"q":"Arayüzün çalıştığı ama arkada isteklere bir insanın cevap verdiği prototip hangisidir?","opts":["Kâğıt prototip","Evrimsel prototip","Wizard of Oz prototipi","Yatay prototip"],"ans":2,"why":"Kullanıcı çalışan bir arayüz görürken arka planda bir insan hizmeti taklit eder."},
      {"q":"Atılacak prototipin son sistem olarak teslim edilmemesinin nedenlerinden biri hangisidir?","opts":["Prototip çok pahalıdır","Prototip belgesizdir ve yapısı bozulmuştur","Prototip çok hızlı çalışır","Prototipte kullanıcı arayüzü yoktur"],"ans":1,"why":"Hızlı deneme sırasında belgeler ve iç yapı ihmal edilmiş olabilir. Bu durum bakımı zorlaştırır."}
    ]
  },
  {
    no: 22,
    tr: "Doğrulama ve Geçerleme",
    en: "Verification and validation",
    pages: "515–536",
    desc: "Şartname ile kullanıcı ihtiyacını ayır. V-modelinde testleri eşleştir, denetim ve Cleanroom adımlarını öğren.",
    intro: "Bir şef malzeme listesini ve işlem sırasını inceleyebilir, sonra yemeğin tadına bakabilir. Statik inceleme ve çalıştırarak test de farklı kusurları yakalar.",
    summary: "Doğrulama şartnameye, geçerleme gerçek ihtiyaca bakar. Denetim kusuru kaydeder, yazar düzeltir. Düzeltmeden sonra eski testleri yeniden çalıştır.",
    topics: [
      {
        page: "515–519",
        title: "İki farklı doğruluk sorusu",
        must: "“Ürünü doğru mu yapıyoruz?” doğrulamayı, “Doğru ürünü mü yapıyoruz?” geçerlemeyi sorar.",
        paragraphs: [
          "Boehm’in ilk sorusunda işlevsel ve işlevsel olmayan şartlar ölçüttür. İkincisinde müşterinin gerçek kullanımına bakılır. Şartnameye uygun parola ekranı, parmak iziyle hızlı giriş bekleyen kullanıcıya yetmeyebilir.",
          "Gereken güveni işlevin kritikliği, kullanıcı beklentisi ve pazar koşulları belirler. Bir prototip ile emniyet açısından kritik bir bileşenin gerektirdiği kanıt düzeyi farklıdır."
        ],
        terms: [
          ["Verification","Doğrulama"],
          ["Validation","Geçerleme"],
          ["V&V","Doğrulama ve geçerleme"],
          ["Fit for purpose","Amaca uygun"],
          ["Emergent properties","Ortaya çıkan özellikler"]
        ]
      },
      {
        page: "515–519",
        title: "Statik inceleme, test ve düzeltme",
        must: "İncelemede çalışma gerekmez. Gerçek performansı ve güvenilirliği görmek için entegre sistemi çalıştır.",
        paragraphs: [
          "Şekil 22.1’de gereksinim, biçimsel tanım, üst ve ayrıntılı tasarım ile kod incelenebilir. Prototip veya program çalışınca beklenen kullanım ve kusur arayan uç durumlar denenebilir. İki teknik birlikte güveni artırır.",
          "V&V bir sorunu ortaya çıkarır. Hata ayıklarken kaynağını bulup onarır, ardından regresyon testleriyle eski davranışı kontrol edersin. Değişiklikle ilişkili gereksinimlerden ilgili testleri seçmek maliyeti azaltabilir."
        ],
        terms: [
          ["Static V&V","Statik doğrulama ve geçerleme"],
          ["Dynamic V&V","Dinamik doğrulama ve geçerleme"],
          ["Validation testing","Geçerleme testi"],
          ["Defect testing","Kusur testi"],
          ["Debugging","Hata ayıklama"],
          ["Regression testing","Regresyon testi"],
          ["Traceability","İzlenebilirlik"]
        ]
      },
      {
        page: "519–521",
        title: "22.1 · V-modeli ve erken planlama",
        fig: "vmodel",
        must: "Gereksinimi kabul testiyle, sistem tanımını sistem entegrasyonuyla, tasarımı alt sistem entegrasyonuyla eşleştir.",
        paragraphs: [
          "Şelale yaklaşımından türeyen V-modelinde test planı sol koldaki belge hazırlanırken başlar. Sağ kolda karşılık gelen ürün sınanır. Kritiklik arttıkça erken statik doğrulamaya daha çok emek ayrılır.",
          "Planın yedi parçası test süreci, gereksinimlerle bağlantı, sınanacak öğeler, takvim, kayıt yöntemi, donanım ve yazılım ihtiyaçları ile kısıtlardır. Takvimde aksamalara yer ayır."
        ],
        terms: [
          ["V-model","V-modeli"],
          ["Acceptance test","Kabul testi"],
          ["System integration test","Sistem entegrasyon testi"],
          ["Sub-system integration test","Alt sistem entegrasyon testi"],
          ["Test plan","Test planı"],
          ["Contingency","Beklenmedik durum payı"]
        ]
      },
      {
        page: "521–527",
        title: "22.2 · Ekip denetimi",
        fig: "inspection",
        must: "Kesin tanım, standartları bilen ekip ve herkese dağıtılmış güncel derlenebilir kod gerekir. Toplantıda kusuru kaydet, çözümü sonraya bırak.",
        paragraphs: [
          "Bir hata diğerini çalışırken gizleyebilir. İnceleme tek oturumda birden fazla kusuru bulabilir, eksik sisteme test düzeneği gerektirmez ve taşınabilirlik, standartlar, bakım gibi nitelikleri de ele alır.",
          "Yazar düzeltir, denetçi arar, okuyucu sunar, yazman kaydeder. Moderatör oturumu, baş moderatör süreç iyileştirmesini yönetir. İki saati aşmayan toplantı kişilerin performansını değerlendirmez.",
          "Notlardaki çalışmalarda gayriresmî incelemede %60’ı, biçimsel incelemede %90’ı aşan kusur bulma oranları bildirilmiş. Bunlar örnek sonuçlar. Yaklaşık 100 satıra bir kişi-gün ayırmak maliyeti öne çeker."
        ],
        terms: [
          ["Software inspection / peer review","Yazılım denetimi / akran incelemesi"],
          ["Author / inspector / reader","Yazar / denetçi / okuyucu"],
          ["Scribe / moderator / chief moderator","Yazman / moderatör / baş moderatör"],
          ["Planning / overview / individual preparation","Planlama / genel bakış / bireysel hazırlık"],
          ["Inspection meeting / rework / follow-up","Denetim toplantısı / yeniden çalışma / izleme"]
        ]
      },
      {
        page: "521–530",
        title: "Kontrol listesi ve otomatik statik analiz",
        must: "Denetim listesindeki altı hata sınıfını statik analizin beş aşamasıyla karıştırma.",
        paragraphs: [
          "Veri için başlangıç değerine, kontrol için döngü sonuna, girdi ve çıktı için geçersiz girdiye, arayüz için parametre sırasına, bellek için sızıntıya, istisna için eksik hata yönetimine bak.",
          "22.3’te araç sırasıyla erişilemeyen dalları, atanmamış değişkenleri, uyumsuz imzaları, çıktının hangi girdilere bağlı olduğunu ve yürütme yollarını inceler. C’de LINT’in bazı uyarılarını Java derleyicisi zaten verir. Ek açıklamalar araçlara bilgi sağlar.",
          "Uyarı inceleme gerektirir. Tipi doğru ama anlamı yanlış argüman ya da yanlış sayısal başlangıç değeri gözden kaçabilir."
        ],
        terms: [
          ["Checklist","Kontrol listesi"],
          ["Automated static analysis","Otomatik statik analiz"],
          ["Anomaly","Anormallik"],
          ["Control flow / data use / interface analysis","Kontrol akışı / veri kullanımı / arayüz analizi"],
          ["Information flow / path analysis","Bilgi akışı / yol analizi"],
          ["Unreachable code","Erişilemeyen kod"],
          ["LINT","C için statik analiz aracı"],
          ["Annotations","Ek açıklamalar"]
        ]
      },
      {
        page: "530–535",
        title: "22.4 · Biçimsel yöntemler",
        must: "Tanım, ispat veya kullanım varsayımı hatalı olabilir. İspatın geçerliliği kabul edilen koşullara bağlıdır.",
        paragraphs: [
          "Matematiksel tanım çelişkileri erken açığa çıkarır. Biçimsel doğrulama programın bu tanıma uyumunu araştırır. Kritik bir arızanın bedeli yüksekse uzmanlık maliyeti karşılanabilir. Büyük ispatların karmaşıklığı ve alan uzmanlarının gösterimi okumakta zorlanması sınırlayıcıdır."
        ],
        terms: [
          ["Formal methods / formal specification","Biçimsel yöntemler / biçimsel tanımlama"],
          ["Theorem prover","Teorem ispatlayıcı"]
        ]
      },
      {
        page: "530–536",
        title: "Cleanroom’da iş bölümü",
        fig: "cleanroom",
        must: "Cleanroom’da geliştirme ekibi bileşeni statik doğrular. Sertifikasyon ekibi gerçek kullanım sıklıklarını örnekleyerek test eder.",
        paragraphs: [
          "Çip fabrikasındaki temiz oda gibi süreç de kusurun baştan girmesini önlemeye çalışır. Tanımlama ekibi biçimsel durum geçişlerini kurar. Geliştirme ekibi artımları yapılandırılmış programlama ve adım adım ayrıntılandırmayla üretir, birim testi yerine denetim yapar.",
          "Bağımsız sertifikasyon ekibi bütünleşen ürüne istatistiksel test uygular. Notlarda aktarılan sonuç bin satırda 2,3 kusurdur. Yaklaşım deneyimli, yönteme bağlı ekip gerektirir."
        ],
        terms: [
          ["Cleanroom","Temiz oda yaklaşımı"],
          ["Stepwise refinement","Adım adım ayrıntılandırma"],
          ["Specification / development / certification team","Tanımlama / geliştirme / sertifikasyon ekibi"],
          ["Statistical testing","İstatistiksel test"],
          ["Operational profile","İşletimsel profil"]
        ]
      }
    ],
    qa: [
      ["22.1 · Şartnameye uyan ürün neden geçerlemede başarısız olabilir?","Şartname kullanıcı ihtiyacını eksik yansıtabilir. Paydaşlar farklı şeyler bekler, beklentiler değişir ve gerçek kullanımda yeni davranışlar ortaya çıkar."],
      ["22.2 · Teslim için ne kadar test yeterlidir?","İşlevin kritikliği, beklenti ve pazar güven hedefini belirler. Gerçek kullanımı temsil eden testler güveni artırır. Denenmeyen durumlar kalır."],
      ["Statik ve dinamik kontrolleri geliştirme ürünlerine bağla.","Gereksinim → tasarım → kod boyunca inceleme yapılır. Çalışan prototip ve entegre programa test uygulanır. Kod incelemesiyle yük altındaki yanıt süresini ölçemezsin."],
      ["V-modelinin iki kolunu nasıl çizersin?","Solda gereksinim, sistem tanımı, sistem tasarımı ve ayrıntılı tasarımdan birime in. Birim, alt sistem entegrasyonu, sistem entegrasyonu ve kabul testleriyle yukarı çık. Karşılıklı düzeyleri erken test planları bağlar."],
      ["22.3 · Paket yazılımın test planını nasıl uyarlarsın?","Süreç, izlenebilirlik, öğeler, takvim, kayıt, ortam ve kısıtları yaz. Ürün özelliklerini izlenebilirlik temeli yap. Beta kullanıcıları, kurulum ve farklı işletim sistemlerini ekle."],
      ["22.4 · Denetim hangi kusurları kolay, hangilerini zor bulur?","Ekip eksik kodu okuyabilir, maskelenen kusurları ve standart ihlallerini birlikte yakalayabilir. Zamanlama, yük altında kaynak tükenmesi ve kullanılabilirlik için çalışan sisteme ihtiyaç vardır."],
      ["Altı aşamalı denetim nasıl yürütülür?","Moderatör planlar. Okuyucu genel görünümü verir. Denetçiler tek tek hazırlanır. Toplantıda yazman bulguları kaydeder. Yazar düzeltir, moderatör izler. Baş moderatör süreci iyileştirir."],
      ["22.6 · Derleyicinin kaçırabileceği altı kontrol öner.","Dizi sınırı doğru mu? Döngü biter mi? Geçersiz girdi eleniyor mu? Aynı tipteki parametreler doğru sırada mı? Bellek serbest bırakılıyor mu? İstisna işleniyor mu?"],
      ["Statik analiz aşamalarının sınırı nedir?","Kontrol akışı, veri kullanımı, arayüz, bilgi akışı ve yollar incelenir. Kullanılmamış değişken bulunabilir. Başlangıçtaki 10 değerinin aslında 100 olması gerektiğini araç kendiliğinden bilemez."],
      ["22.8 · Biçimsel yöntemler ne zaman maliyetini karşılayabilir?","Kritik sistemde erken bulunan şartname hatası ağır arızayı önleyebilir. Uzman ihtiyacı, ölçek ve varsayımlara bağımlılık her bileşende aynı yatırımı zorlaştırır."],
      ["Cleanroom’da üç ekip nasıl çalışır?","Tanımlama → biçimsel durum modeli. Geliştirme → yapılandırılmış artımlar ve statik doğrulama. Sertifikasyon → işletimsel profile göre istatistiksel test."],
      ["22.5 ve 22.9 · Denetim bulgularını personel notuna çevirmek süreci nasıl etkiler?","Rekabet ve suçlanma kaygısı hata saklamayı teşvik eder. Ekip arkadaşını korumak için kusurlar raporlanmayabilir. Bulguları süreç ve ürün iyileştirmesine ayırmak güveni korur."]
    ],
    quiz: [
      {"q":"\"Ürünü doğru mu yapıyoruz?\" sorusu hangi kavramı tanımlar?","opts":["Geçerleme","Doğrulama","Hata ayıklama","Sertifikasyon"],"ans":1,"why":"Doğrulamanın ölçütü tanımlanmış gereksinimlere uygunluktur."},
      {"q":"Aşağıdakilerden hangisi statik bir V&V tekniği DEĞİLDİR?","opts":["Program denetimi","Otomatik statik analiz","Biçimsel doğrulama","Yazılım testi"],"ans":3,"why":"Test girdileri çalışan bir programa uygulanır, bu nedenle dinamik bir tekniktir."},
      {"q":"Performans ve güvenilirlik gibi ortaya çıkan özellikler hangi yolla kontrol edilebilir?","opts":["Sadece denetimle","Sadece statik analizle","Test ile","Biçimsel tanımlamayla"],"ans":2,"why":"Bileşenler birlikte çalıştığında ortaya çıkan nitelikler gerçek yürütmede ölçülür."},
      {"q":"V-modelinde gereksinim tanımlamasından hangi test planı türetilir?","opts":["Birim test planı","Alt sistem entegrasyon testi planı","Sistem entegrasyon testi planı","Kabul testi planı"],"ans":3,"why":"Kabulde kullanıcı gereksinimlerinin karşılanıp karşılanmadığına bakılır."},
      {"q":"Bir hatayı düzelttikten sonra eski testlerin yeniden çalıştırılmasına ne denir?","opts":["Kabul testi","Regresyon testi","İstatistiksel test","Arka arkaya test"],"ans":1,"why":"Eski testleri yinelemek düzeltmenin başka bir özelliği bozup bozmadığını gösterir."},
      {"q":"Aşağıdakilerden hangisi denetimin testten avantajlarından biri DEĞİLDİR?","opts":["Hatalar birbirini gizlemez","Eksik sistem de denetlenebilir","Performans ölçülebilir","Standartlara uygunluk değerlendirilebilir"],"ans":2,"why":"İnceleme bir darboğazı düşündürebilir. Gerçek hızı ölçmek için program çalıştırılır."},
      {"q":"Denetim toplantısı için hangisi doğrudur?","opts":["Bütün gün sürmelidir","Hataların nasıl düzeltileceği tartışılır","En fazla iki saat sürmeli ve kusur tespitine odaklanmalıdır","Yazar katılmaz"],"ans":2,"why":"Kısa ve odaklı toplantı bulguları toplar. Düzeltmeyi yazar daha sonra yapar."},
      {"q":"Denetim toplantısının sonuçlarını kaydeden rol hangisidir?","opts":["Okuyucu","Yazman (kâtip)","Moderatör","Denetçi"],"ans":1,"why":"Okuyucu sunarken yazman bulguları kayıt altına alır."},
      {"q":"\"Her döngünün sonlanacağı kesin mi?\" sorusu kontrol listesinin hangi sınıfındadır?","opts":["Veri hataları","Kontrol hataları","Arayüz hataları","Bellek yönetimi hataları"],"ans":1,"why":"Döngüden çıkış yürütmenin hangi yönde ilerleyeceğini belirler."},
      {"q":"Erişilemeyen kodu bulan statik analiz aşaması hangisidir?","opts":["Kontrol akışı analizi","Bilgi akışı analizi","Arayüz analizi","Veri kullanım analizi"],"ans":0,"why":"Kontrol akışındaki erişilemeyen dal hiçbir çalıştırmada ziyaret edilemez."},
      {"q":"Cleanroom sürecinin özelliği hangisidir?","opts":["Önce test yazılır","Bileşenler için birim testi yapılmaz, denetimle doğrulanır","Belge hiç tutulmaz","Sadece tek ekip çalışır"],"ans":1,"why":"Geliştirme ekibi birimleri statik doğrular, bağımsız ekip entegre ürünü test eder."},
      {"q":"Biçimsel ispatın yazılımın pratikte güvenilir olacağını garanti etmemesinin nedenlerinden biri hangisidir?","opts":["Biçimsel yöntemler çok ucuzdur","Tanımlama kullanıcıların gerçek gereksinimlerini yansıtmayabilir","Derleyici ispatı kontrol eder","İspatlar her zaman kısadır"],"ans":1,"why":"İspat verilen tanıma göre yapılır. Tanım eksikse kullanıcı ihtiyacı yine karşılanmayabilir."}
    ]
  },
  {
    no: 23,
    tr: "Yazılım Testi",
    en: "Software testing",
    pages: "537–565",
    desc: "Test türünü seç, sınır değerleriyle örnek üret ve ikili arama kodunda bağımsız yolları say.",
    intro: "Bir otomobilin frenini ve farını ayrı sınamakla otomobili yolda denemek farklı kusurları açığa çıkarır. Test tasarlarken önce hangi davranışı, hangi düzeyde gözleyeceğini belirle.",
    summary: "Geçerlemede beklenen sonuç, kusur testinde açığa çıkan hata başarıdır. Kara kutu gereksinimden, beyaz kutu koddan hareket eder. İkili aramada üç basit karar dört bağımsız yol verir.",
    topics: [
      {
        page: "537–540",
        title: "Amaç, düzey ve başarı ölçütü",
        fig: "types",
        must: "Dijkstra’nın uyarısını hatırla. Tek karşı örnek kusuru gösterir. Geçen testler denenmeyen bütün girdileri kapsamaz.",
        paragraphs: [
          "Geliştirici kendi bileşenini bilgi ve sezgisiyle sınar. Bağımsız ekip tüm sistemi yazılı gereksinimlere göre değerlendirir. Düzey, kimin neyi test ettiğini anlatır.",
          "Amaç ayrı bir eksendir. Geçerleme testinde beklenen kullanımın doğru sonuç vermesini istersin. Kusur testinde alışılmadık bir girdiyle yanlış davranışı ortaya çıkarmak başarıdır. Tek senaryo ikisine de katkı verebilir."
        ],
        terms: [
          ["Component (unit) testing","Bileşen (birim) testi"],
          ["System testing","Sistem testi"],
          ["Validation testing","Geçerleme testi"],
          ["Defect testing","Kusur testi"],
          ["Exhaustive testing","Kapsamlı test"]
        ]
      },
      {
        page: "537–540",
        title: "Test süreci ve beklenen sonuç",
        fig: "testing",
        must: "Test durumu amacı, girdiyi ve beklenen çıktıyı içerir. Test verisi çalıştırmada kullanılan girdidir.",
        paragraphs: [
          "Bir arama için yalnızca dizi ve anahtar verirsen veriyi tanımlarsın. Anahtarın hangi konumda bulunacağını da belirtince sonucu denetleyebilirsin. Girdi üretimi otomatikleşse de beklenen sonuç için güvenilir bir dayanak gerekir.",
          "Bütün kombinasyonları denemek pratik değildir. Her menü işlevini, önemli birleşimleri, geçerli ve geçersiz girdileri kapsayacak bir politika belirle."
        ],
        terms: [
          ["Test case / test data","Test durumu / test verisi"],
          ["Test policy","Test politikası"],
          ["Test report","Test raporu"]
        ]
      },
      {
        page: "540–547",
        title: "23.1 · Entegrasyon ve sürüm",
        must: "Yukarıdan aşağıda eksik alt parçayı stub taklit eder. Aşağıdan yukarıda üst çağrıyı driver yapar.",
        paragraphs: [
          "İskeletle başlamak mimari kusurları ve kullanıcıya gösterilecek akışı erkenden ortaya çıkarır. Altyapıyla başlamak gerçek verilerle sınamayı kolaylaştırır. Ağ ve veritabanı alttan, işlevler üstten ilerleyebilir.",
          "LIBSYS’te sık kullanılan aramayı önce, indirmeyi sonra ekle. Şekil 23.3’te A+B için T1–T3, C eklenince T1–T4, D ile T1–T5 çalışır. Her adımda eski testler regresyon kontrolüdür. Sürümde dış davranış sınanır, müşteri katıldığında kabul testi yapılır."
        ],
        terms: [
          ["Integration testing","Entegrasyon testi"],
          ["Top-down / bottom-up integration","Yukarıdan aşağı / aşağıdan yukarı entegrasyon"],
          ["Stub / driver","Alt bileşen taklidi / test sürücüsü"],
          ["Incremental integration","Artımlı entegrasyon"],
          ["Regression testing","Regresyon testi"],
          ["Release testing","Sürüm testi"],
          ["Acceptance testing","Kabul testi"]
        ]
      },
      {
        page: "540–547",
        title: "Senaryo, performans ve stres",
        must: "Performans testinde gerçek kullanım oranlarıyla yükü artır. Stres testinde tasarım sınırını aşınca sistemin nasıl davrandığını gözle.",
        paragraphs: [
          "Kullanım durumunu ve sıra diyagramını gerçek bir iş akışına çevir. Her mesaj için önkoşulları, girdiyi ve beklenen yanıtı yaz. İşlemlerin %90’ı aynı türdense performans yükünde bu dağılımı koru.",
          "Stres testi sıradan yükte saklı kusurları araştırır. Dağıtık sistemde koordinasyon trafiği ağı doldurabilir. Hizmet azalırken verinin korunup korunmadığını da gözle."
        ],
        terms: [
          ["Scenario-based testing","Senaryo tabanlı test"],
          ["Operational profile","İşletimsel profil"],
          ["Performance testing","Performans testi"],
          ["Stress testing","Stres testi"],
          ["Fail-soft","Arızada hizmeti kademeli azaltma"]
        ]
      },
      {
        page: "547–551",
        title: "23.2 · Nesne ve arayüz testi",
        must: "Tüm işlemleri dene, öznitelikleri ayarla ve sorgula, durum dizilerini dolaş. Kalıtılan davranışı alt sınıfta yeniden sına.",
        paragraphs: [
          "Bileşen bir fonksiyon, durum tutan sınıf veya arayüz sunan bir bileşen grubu olabilir. WeatherStation için başlat, ölçüm al, raporla ve kapat dizisi birden çok durumu sınar.",
          "Parametre sırasını ters vermek yanlış kullanım, sırasız dizide ikili arama istemek yanlış anlama, üretici ve tüketicinin hız uyuşmazlığı zamanlama hatasıdır. Uç değer, null, zorlanmış başarısızlık, yoğun mesaj trafiği ve değişen çağrı sırası dene."
        ],
        terms: [
          ["Object class testing","Nesne sınıfı testi"],
          ["Interface testing","Arayüz testi"],
          ["Parameter / shared memory interface","Parametre / paylaşılan bellek arayüzü"],
          ["Procedural / message passing interface","Prosedürel / mesaj geçirme arayüzü"],
          ["Interface misuse / misunderstanding / timing errors","Arayüzü yanlış kullanma / yanlış anlama / zamanlama hataları"]
        ]
      },
      {
        page: "551–556",
        title: "23.3 · Gereksinim ve denklik bölümleri",
        must: "Geçerli ve geçersiz sınıfları ayır. Sınırın iki yanını ve sınıfın içinden bir örneği dene.",
        paragraphs: [
          "Önce gereksinimi gözlenebilir sonuca çevir. LIBSYS’te birkaç sipariş ver, onayların her birinde farklı sipariş kimliği olduğunu denetle. Sonra benzer davranılan girdi ve çıktı gruplarını belirle.",
          "4–10 adet için 3, 4, 7, 10 ve 11’i seç. Bir arama rutininde tek elemanı, farklı boyutları, ilk, orta ve son konumu ve bulunmayan değeri dene. Önkoşul çağrıdan önce, sonkoşul dönüşte beklenen özelliktir."
        ],
        terms: [
          ["Requirements-based testing","Gereksinim tabanlı test"],
          ["Partition testing / equivalence partitioning","Bölümleme testi / denklik bölümleme"],
          ["Boundary values","Sınır değerleri"],
          ["Pre-condition / post-condition","Önkoşul / sonkoşul"]
        ]
      },
      {
        page: "540–547, 557–561",
        title: "Kara kutu ve beyaz kutu",
        fig: "boxes",
        must: "Üç tasarım yaklaşımını birlikte kullan. Gereksinimden başla, denklik bölümlerini kur, kodun yapısından eksik denemeleri bul.",
        paragraphs: [
          "Kara kutuda iç yapıyı görmeden çıkışı denetlersin. Whittaker’ın önerileri hata mesajlarını tetiklemek, kapasite sınırlarını yoklamak, işlemi tekrarlamak, geçersiz ve aşırı büyük veya küçük sonuçları aramaktır.",
          "Beyaz kutuda kodu okuyunca ikili aramanın ortadan ayrıldığını görürsün. 17, 18, 21, 23, 29, 33, 38 dizisinde 23’ün hemen iki komşusu 21 ve 29’u da dene."
        ],
        terms: [
          ["Black-box / functional testing","Kara kutu / işlevsel test"],
          ["Ie / Oe","Hata oluşturan girdiler / hatalı çıktılar"],
          ["Structural (white-box) testing","Yapısal (beyaz kutu) test"]
        ]
      },
      {
        page: "557–561",
        title: "İkili arama ve yol testi",
        fig: "paths",
        must: "Tek girişli, bağlı örnekte ikili karar sayısı + 1 bağımsız yol sayısını verir. Bileşik koşulda ayrı sınanan her basit koşulu say.",
        paragraphs: [
          "Sokakları denetleyen görevli her olası rotayı yürümek zorunda kalmaz. Bağımsız yol önceki yolların içermediği en az bir kenar ekler. Akış grafiğinde düğümler işlemi veya kararı, oklar kontrolü gösterir.",
          "İkili aramada aralık kaldı mı, ortadaki eşit mi, ortadaki küçük mü soruları üç karardır. Dört bağımsız yolu sınamak eksik işlevleri, veriye özgü kusurları veya bütün zamanlama birleşimlerini kapsamaz."
        ],
        terms: [
          ["Path testing","Yol testi"],
          ["Flow graph","Akış grafiği"],
          ["Independent path","Bağımsız yol"],
          ["Cyclomatic complexity","Döngüsel karmaşıklık"]
        ]
      },
      {
        page: "561–565",
        title: "23.4 · Test otomasyonu",
        fig: "bench",
        must: "Kâhin beklenen sonucu verir. Karşılaştırıcı farkı bulur. Dinamik analizör çalışma sırasında deyimlerin kaç kez yürütüldüğünü sayar.",
        paragraphs: [
          "JUnit girdi ve beklentiyi kodda saklayarak regresyonu tekrarlanabilir kılar. Şekil 23.17’de yönetici çalışmayı düzenler, üreteç veriyi hazırlar, simülatör ortamı tekrarlar. Kâhin olarak önceki sürüm veya prototip kullanılabilir. Karşılaştırma rapora dönüşür.",
          "Sisteme göre araç seçmek, betikleri ve veri örüntülerini yazmak, gerekirse beklentileri elle hazırlamak ve dosya karşılaştırmasını uyarlamak zaman alır. Notlarda testin toplam maliyetin yarısına ulaşabildiği büyük sistemler örnek verilir."
        ],
        terms: [
          ["Testing workbench","Test çalışma tezgâhı"],
          ["Test manager / test data generator","Test yöneticisi / test verisi üreteci"],
          ["Oracle","Kâhin"],
          ["File comparator / report generator","Dosya karşılaştırıcı / rapor üreteci"],
          ["Dynamic analyser / simulator","Dinamik analizör / simülatör"],
          ["JUnit","Java test çerçevesi"]
        ]
      }
    ],
    qa: [
      ["23.1 · Neden geçen testler hatasızlığı kanıtlamaz?","Girdiler, yollar ve zamanlama birleşimlerinin ancak bir kısmı denenir. Sadece ilk elemanla sınanan arama son elemanda hata verebilir."],
      ["Kusur ve geçerleme testinde başarı nasıl değişir?","Beklenen kullanıcı işinde doğru yanıt geçerlemeyi destekler. Bir uç değerle yanlış yanıt üretmek kusur testinin amacına ulaşır."],
      ["Şekil 23.2’de test verisi ile test durumunun farkını göster.","Durum tasarla → veri hazırla → çalıştır → karşılaştır. Aranacak anahtar ve dizi veridir. Hangi davranışın sınandığı ve beklenen konumla birlikte test durumuna dönüşür."],
      ["23.2 · İki entegrasyon yönünü neden birleştiririz?","Üstten iskelet erken gösterilir fakat gerçekçi alt parça taklitleri gerekir. Alttan gerçek altyapı sürücülerle denenir, bütünün görünmesi gecikir. İki yaklaşımı birleştirmek bu yükleri dengeler."],
      ["23.3 · C bileşeni eklenince A ve B testleri neden tekrarlanır?","A+B için T1–T3 çalışırken C yeni etkileşim yaratır. T4 eklenir ve T1–T4 birlikte çalışır. JUnit eski beklentilerden sapmayı otomatik bildirir."],
      ["Kara ve beyaz kutu farklı hangi girdileri önerir?","Kara kutu belirtimden geçerli ve geçersiz sınıflar, senaryolar ve sınırlar çıkarır. Beyaz kutu kodda görülen dalları, örneğin ikili aramada ortanın iki yanını seçer."],
      ["Stres testinin iki amacı nedir?","Tasarım yükü aşılınca sistemin güvenli biçimde hizmet azaltıp azaltmadığını ve normal yükte görünmeyen kusurları araştırır. Performans testi hedef yükteki davranışı ölçer."],
      ["23.7 · Birimlerden geçen iki parça birlikte nasıl bozulabilir?","Parametre, ortak bellek, prosedür veya mesaj arayüzünde varsayımlar uyuşmayabilir. Sıra hatası yanlış kullanım, sırasız dizi yanlış anlama, eski veriyi okuma zamanlama örneğidir."],
      ["4–10 girdi kabul ediliyor. Her biri 10.000’den büyük, beş haneli bir tam sayı. Hangi değerleri denersin?","Adet için 3 ve 11 reddedilir, 4, 7 ve 10 kabul edilir. Değer için 9.999, 10.000 ve 100.000 reddedilir. 10.001, 50.000 ve 99.999 kabul edilir. Her denemede diğer koşulu geçerli tut."],
      ["23.9 · catWhiteSpace için boşluk dizilerini nasıl sınarsın?","Boş metin ve “abc” değişmez. ␣ bir boşluğu göstersin. “a␣␣b” → “a␣b”, “␣␣a” → “␣a”, “a␣␣” → “a␣”, “␣␣␣” → “␣”. Sekme ve satır sonu için tanımı kontrol et."],
      ["İkili aramanın dört bağımsız yoluna test üret.","Boş dizi doğrudan çıkar. [1, 2, 3] içinde 2 ilk ortada bulunur, 3 alt sınırı artırır, 1 üst sınırı azaltır. Döngü, eşitlik ve küçüklük kararlarıyla karmaşıklık 3 + 1 = 4 olur."],
      ["Test tezgâhındaki yedi araç nasıl bağlanır?","Yönetici üretilen veriyi programa verir. Simülatör ortamı, dinamik analizör yürütmeyi izler. Kâhin beklenen sonucu üretir. Karşılaştırıcı gerçek sonucu onunla kıyaslar, rapor üreteci farkları sunar."]
    ],
    quiz: [
      {"q":"Kusur testinde \"başarılı test\" ne demektir?","opts":["Sistemin doğru çalışması","Sistemin yanlış çalışmasına yol açan bir kusurun açığa çıkması","Testin hızlı bitmesi","Müşterinin memnun kalması"],"ans":1,"why":"Kusur arayan deneme beklenmedik davranışı görünür kıldığında amacına ulaşır."},
      {"q":"Bileşen testinden genellikle kim sorumludur?","opts":["Müşteri","Bağımsız test ekibi","Bileşenin geliştiricisi","Proje yöneticisi"],"ans":2,"why":"Bileşenin iç yapısını bilen geliştirici yerel testleri hazırlar. Sistem düzeyinde bağımsız ekip devreye girer."},
      {"q":"Önce sistemin iskeletinin geliştirilip bileşenlerin ona eklendiği entegrasyon hangisidir?","opts":["Aşağıdan yukarı","Yukarıdan aşağı","Büyük patlama","Arka arkaya"],"ans":1,"why":"Üst düzey iskelet kurulur, eksik alt bileşenler geçici taklitlerle temsil edilir."},
      {"q":"Sürüm testi genellikle hangi tür testtir?","opts":["Beyaz kutu","Kara kutu","Yol testi","Birim testi"],"ans":1,"why":"Sürüm ekibi dışarıdan gözlenen davranışı gereksinimlerle karşılaştırır."},
      {"q":"Sistemi tasarım sınırlarının ötesinde yükleyerek arıza davranışını inceleyen test hangisidir?","opts":["Performans testi","Stres testi","Kabul testi","Arayüz testi"],"ans":1,"why":"Stres testi tasarım yükünü aşarak arıza anındaki davranışı inceler."},
      {"q":"Sırasız bir diziyle ikili arama rutininin çağrılması hangi arayüz hatasına örnektir?","opts":["Arayüzün yanlış kullanımı","Arayüzün yanlış anlaşılması","Zamanlama hatası","Bellek hatası"],"ans":1,"why":"Argüman bir dizidir ancak çağıran sıralı olma önkoşulunu gözden kaçırmıştır."},
      {"q":"Aşağıdakilerden hangisi bir arayüz türü DEĞİLDİR?","opts":["Parametre arayüzü","Paylaşılan bellek arayüzü","Mesaj geçirme arayüzü","Döngüsel arayüz"],"ans":3,"why":"Dört tür parametre, paylaşılan bellek, prosedürel ve mesaj geçirme arayüzleridir."},
      {"q":"Denklik bölümlemede test değerleri seçmek için iyi bir kural hangisidir?","opts":["Sadece rastgele değerler","Bölüm sınırları ve orta noktaya yakın değerler","Sadece geçerli değerler","Sadece en büyük değer"],"ans":1,"why":"Sınırdaki bir birimlik kaymalar sık hata kaynağıdır. Orta değer sınıfın tipik davranışını denetler."},
      {"q":"\"1 ile 20 arası adet\" tanımı için aşağıdakilerden hangisi bir sınır değeri testidir?","opts":["10","21","15","7"],"ans":1,"why":"21 üst sınır 20’nin hemen dışındadır ve geçersiz bölümü sınar."},
      {"q":"Beyaz kutu testinin diğer adı hangisidir?","opts":["İşlevsel test","Yapısal test","Kabul testi","Senaryo testi"],"ans":1,"why":"Test girdileri kodun dallarına ve iç yapısına bakılarak seçilir."},
      {"q":"Altı basit if koşulu ve bir while döngüsü olan bir programın döngüsel karmaşıklığı kaçtır?","opts":["6","7","8","10"],"ans":2,"why":"Altı if ve bir while yedi basit karar verir. Bir ekleyince sekiz bağımsız yol bulunur."},
      {"q":"Test çalışma tezgâhında beklenen test sonuçlarının tahminlerini üreten araç hangisidir?","opts":["Test yöneticisi","Kâhin (oracle)","Dinamik analizör","Simülatör"],"ans":1,"why":"Kâhin beklentiyi sağlar. Dosya karşılaştırıcı ise iki sonuç arasındaki farkı bulur."}
    ]
  },
  {
    no: 5,
    tr: "Proje Yönetimi",
    en: "Project management",
    pages: "92–114",
    desc: "Görev bağımlılıklarından kritik yolu hesapla. Riskleri etkilerine ve kaynaklarına göre ayır, uygun önlemi seç.",
    intro: "Bir düğünde aşçı ve müzisyen işini iyi yapabilir. Yine de salonun ne zaman hazır olacağını, bütçeyi ve yağmur planını biri yönetmelidir. Yazılım projesinde de takvim, insan ve risk birlikte ele alınır.",
    summary: "Kritik yol en uzun bağımlılık zinciridir. Proje, ürün ve iş risklerini etkisine göre ayır. Kaçınma olasılığı düşürür, en aza indirme etkiyi sınırlar, acil durum planı gerçekleşirse ne yapacağını söyler.",
    topics: [
      {
        page: "92–95",
        title: "5.1 · Yönetim neden zor?",
        must: "Üç zorluğu SST ile hatırla. Soyut ürün, standart süreç eksikliği, tek seferlik büyük projeler.",
        paragraphs: [
          "Bir binanın katlarını sayabilirsin. Yazılımda ilerlemeyi görmek için çalışan ara ürün ve inceleme kaydı gerekir. Her projeye uyan tek süreç yoktur. Yenilik, önceki tahminlerin değerini azaltabilir.",
          "Yönetici teklif yazar, plan ve takvim kurar, maliyeti hesaplar, ilerlemeyi inceler, çalışanları seçip değerlendirir, sonuçları raporlayıp sunar. Bütçe, deneyimli kişi azlığı ve yetiştirme hedefi ekip seçimini sınırlar. Notlar en az bir deneyimli çalışanı önerir."
        ],
        terms: [
          ["Project management","Proje yönetimi"],
          ["Intangible","Soyut"],
          ["One-off project","Tek seferlik proje"],
          ["Proposal writing","Teklif yazma"],
          ["Project monitoring / review","Proje izleme / gözden geçirme"]
        ]
      },
      {
        page: "96–99",
        title: "5.2 · Değişen plan",
        must: "Yedi bölüm giriş, organizasyon, risk analizi, kaynaklar, iş dökümü, çizelge, izleme ve raporlamadır.",
        paragraphs: [
          "Giriş hedefi, organizasyon sorumluları, risk analizi tehditleri belirtir. Donanım ve yazılım ihtiyacını belirle, işleri böl, tarihlendir ve ilerlemenin nasıl ölçüleceğini yaz. Kalite, geçerleme, konfigürasyon, bakım ve personel gelişimi için destek planları hazırlanabilir.",
          "Kısıtları, ilk tahminleri ve kilometre taşlarını belirle. İşi başlat, örnekteki gibi iki üç haftada bir gerçekleşeni incele. Sapmada takvimi yenile, hedefleri yeniden görüş ve gerekirse teknik çözümü değiştir."
        ],
        terms: [
          ["Project plan","Proje planı"],
          ["Work breakdown","İş dökümü"],
          ["Contingency","Yedek pay"],
          ["Quality / validation plan","Kalite / geçerleme planı"],
          ["Configuration management plan","Konfigürasyon yönetim planı"],
          ["Maintenance / staff development plan","Bakım / personel geliştirme planı"]
        ]
      },
      {
        page: "96–99",
        title: "İlerleme nasıl kanıtlanır?",
        must: "Müşteriye verilen her teslim edilebilir çıktı bir kilometre taşıdır. İç inceleme de teslim olmadan kilometre taşı olabilir.",
        paragraphs: [
          "“Kodlama %80 bitti” ifadesini bağımsız bir gözlemci denetleyemez. Gereksinim incelemesinin tamamlanması kayıtla doğrulanır. Müşteriye verilen onaylı gereksinim belgesi ayrıca teslim edilebilir bir çıktıdır."
        ],
        terms: [
          ["Milestone","Kilometre taşı"],
          ["Deliverable","Teslim edilebilir çıktı"]
        ]
      },
      {
        page: "99–104",
        title: "5.3 · Süre, bağımlılık ve kaynak",
        fig: "network",
        must: "Etkinlikleri belirle, bağımlılıkları çıkar, kaynakları tahmin et, kişileri ata ve çizelgeyi çiz.",
        paragraphs: [
          "İzlenebilir görevler oluştur. Notlarda bir hafta ile sekiz ila on hafta arası önerilir. Takvim süresiyle kişi emeğini ayrı hesapla. Birbirini beklemeyen işleri ancak kaynaklar elveriyorsa paralelleştir.",
          "Önce sorunsuz süreyi tahmin et. Yazar öngörülen sorunlar için %30, beklenmeyenler için ayrıca %20 pay örneği verir. Proje türüne ve ekibe göre pay değişir."
        ],
        terms: [
          ["Project scheduling","Proje çizelgeleme"],
          ["Activity network / activity chart","Etkinlik ağı / etkinlik grafiği"],
          ["Staff allocation chart","Personel atama grafiği"]
        ]
      },
      {
        page: "99–104",
        title: "Kritik yol ve Gantt grafiği",
        fig: "gantt",
        must: "En erken başlangıç öncüllerin en geç bitişidir. Bitiş = başlangıç + süre. Kritik zincirde bolluk sıfırdır.",
        paragraphs: [
          "Şekil 5.5–5.8’de etkinlik ağı hangi işin hangisini beklediğini, Gantt zaman aralığını, personel grafiği kimin ne zaman çalışacağını gösterir. En uzun bağımlılık zinciri, kaynak kısıtları ayrıca eklenmeden proje süresini verir.",
          "T3, T1 bittikten sonra 8. günde başlar ve 23’te biter. T6 ise 20’de biter. İkisini bekleyen T9 bu yüzden 23’te başlar. T1 → T3 → T9 → T11 → T12 toplam 8 + 15 + 15 + 7 + 10 = 55 iş günüdür. T8’in 20 gün payı vardır."
        ],
        terms: [
          ["Bar chart / Gantt chart","Çubuk grafik / Gantt grafiği"],
          ["Critical path","Kritik yol"],
          ["Slack / float","Bolluk / esneklik"]
        ]
      },
      {
        page: "104–107",
        title: "5.4 · Riskin etkisi ve kaynağı",
        must: "PÜİ neyin etkilendiğini, TİÖ-AGT sorunun nereden doğduğunu anlatır. Aynı risk birden fazla sonuç doğurabilir.",
        paragraphs: [
          "Proje riski takvimi veya kaynakları, ürün riski kalite ya da performansı, iş riski kurumu etkiler. Uzman ayrılırsa teslim gecikebilir, hata artabilir ve şirket sonraki teklifte uzmanlığı kullanamayabilir.",
          "Altı kaynağa sırasıyla veritabanı kapasitesi, hastalık, yeniden yapılanma, uyumsuz CASE araçları, değişen yönetmelik ve düşük süre tahmini örnek verilebilir. Riskleri ekip deneyimi, beyin fırtınası ve kontrol listeleriyle belirle."
        ],
        terms: [
          ["Risk","Risk"],
          ["Project / product / business risk","Proje / ürün / iş riski"],
          ["Technology / people / organisational risks","Teknoloji / insan / örgütsel riskler"],
          ["Tools / requirements / estimation risks","Araç / gereksinim / tahmin riskleri"]
        ]
      },
      {
        page: "104–111",
        title: "Riskleri önceliklendirmek",
        fig: "risk",
        must: "TAPİ süreci tanımlama, analiz, planlama ve izlemeden oluşur. Riskler değiştikçe listeyi yeniden sırala.",
        paragraphs: [
          "Notlarda olasılık bantları çok düşük (%10 altı), düşük (%10–25), orta (%25–50), yüksek (%50–75) ve çok yüksek (%75 üstü) olarak verilir. Etkiyi ayrıca değerlendir.",
          "Felaket etkili riskleri her olasılıkta, ciddi riskleri özellikle orta düzeyin üstündeki olasılıklarda ele al. Boehm’in ilk on önerisini yönetilebilir liste örneği olarak düşün. İzlenecek sayı projeye bağlıdır."
        ],
        terms: [
          ["Risk identification / analysis / planning / monitoring","Risk tanımlama / analiz / planlama / izleme"],
          ["Risk management plan","Risk yönetim planı"],
          ["Probability / effects","Olasılık / etki"],
          ["Catastrophic / serious / tolerable / insignificant","Felaket / ciddi / katlanılabilir / önemsiz"]
        ]
      },
      {
        page: "108–114",
        title: "Önlem ve izleme",
        must: "Önce olasılığı düşürmeyi dene. Sonra etkiyi sınırla ve risk gerçekleşirse uygulanacak planı hazırla.",
        paragraphs: [
          "Kapasitesi yeterli veritabanı seçmek yavaşlama olasılığını azaltır. İş bilgisini paylaşmak hastalığın etkisini azaltır. Bütçe kesilirse yönetime sunulacak katkı raporu acil durum hazırlığıdır.",
          "Moral düşüşü, yeniden yapılanma söylentisi, değişiklik talepleri ve kaçırılan tarihler erken işarettir. Her ilerleme toplantısında önemli riskleri ayrı ayrı gözden geçir. Olasılığı, etkiyi ve planın işe yarayıp yaramadığını güncelle."
        ],
        terms: [
          ["Avoidance strategy","Kaçınma stratejisi"],
          ["Minimisation strategy","En aza indirme stratejisi"],
          ["Contingency plan","Acil durum planı"],
          ["Risk indicators","Risk göstergeleri"]
        ]
      }
    ],
    qa: [
      ["Bir yazılım projesinin risklerini iki farklı ölçütle sınıflandır.","Etkisine göre takvim gecikmesi proje, yavaş bileşen ürün, rakibin erken çıkması iş riskidir. Kaynakları teknoloji, insan, örgüt, araç, gereksinim ve tahmindir. Bir uzmanın ayrılması üçünü de etkileyebilir."],
      ["Risk yönetim sürecinin her aşamasında ne üretilir?","Tanımlama → olası risk listesi. Analiz → olasılık ve etkiye göre sıralanmış liste. Planlama → önlem ve acil durum planları. İzleme → güncellenmiş değerlendirme."],
      ["Üç risk stratejisini örnekle.","Daha güçlü veritabanı seçerek kapasite sorunundan kaçın. İşleri örtüştürerek hastalığın etkisini azalt. Bütçe kesilirse uygulanacak öncelik ve savunma planını önceden hazırla."],
      ["Altı kişilik öğrenci bilgi sistemi ekibinde altı riski değerlendir.","Örnek olasılık ve etkiler şöyle olabilir. Kayıt yükü yüksek/ciddi → kapasite testi. Uzman kaybı orta/ciddi → eşli çalışma. Yönetim değişimi düşük/felaket → katkı raporu. Verimsiz araç orta/önemsiz → düşük öncelik. Yönetmelik değişimi orta/ciddi → esnek tasarım. Entegrasyon gecikmesi yüksek/ciddi → yedek süre."],
      ["5.1 · Yazılımda ilerlemeyi ölçmek neden güçtür?","Soyut ürünü gözle sayamazsın. Kontrol edilebilir ara çıktı gerekir. Ortak standart sürecin yokluğu ve büyük projelerin benzersizliği karşılaştırmayı zorlaştırır."],
      ["5.2 · İyi programcı neden her zaman iyi yönetici olmaz?","Teknik becerinin yanında teklif için ikna, plan ve maliyet için tahmin, izleme ve ekip seçimi için iletişim, rapor için sunum becerisi gerekir."],
      ["5.3 · Plan neden yinelenir?","İlk tahminler belirsizdir. İş hedefi, gereksinim ve kaynak değiştikçe gerçekleşeni gözden geçirip takvimi, gerekirse kapsamı yeniden görüşürsün."],
      ["5.4 ve 5.5 · Proje planını özetle. Hangi çıktılar müşteriye gider?","Giriş, organizasyon, risk, kaynaklar, iş dökümü, çizelge ve izleme planı hedefi ölçülebilir kılar. Teslim edilebilir çıktılar müşteriye gider. İç değerlendirme kilometre taşı olarak kalabilir."],
      ["Şekil 5.5’te proje kaç gün sürer? T8 iki hafta gecikirse ne olur?","T1 → T3 → T9 → T11 → T12 bitişleri 8, 23, 38, 45 ve 55’tir. T8’in 20 günlük bolluğu iki haftalık gecikmeyi karşılar. Proje 55 iş gününde biter."],
      ["5.6 · Şekil 5.15’teki 16 görev için etkinlik ağı ve Gantt grafiğinden süreyi bul.","Her görevi en son biten öncülünden sonra başlat. T14 için max(90, 65) = 90, T15 için max(90, 100) = 100. T1 → T2 → T3 → T7 → T8 → T14 → T15 → T16 zinciri 130 gündür. Konu anlatımındaki çizelgede 16 görevli örneği seçebilirsin."],
      ["5.7 · Şekil 5.5’te T5 on gün yerine kırk gün sürerse ne olur?","T5 15’te başlar ve 55’te biter. T10, T7’nin 28’de ve T5’in 55’te bitmesini bekler. Yeni kritik yol T2 → T5 → T10, süre 15 + 40 + 15 = 70 gündür."],
      ["5.10 · Sabit fiyatlı sözleşme ürün riskini nasıl artırır?","Maliyet artışını üstlenen yüklenici test, inceleme, deneyimli personel ve belgelerden kısabilir. Bunun sonucu düşük güvenilirlik veya performans olabilir."]
    ],
    quiz: [
      {"q":"Aşağıdakilerden hangisi yazılım yönetimini diğer mühendislik yönetimlerinden ayıran farklardan biri DEĞİLDİR?","opts":["Ürünün soyut olması","Standart süreçlerin olmaması","Büyük projelerin tek seferlik olması","Yazılımın her zaman ucuz olması"],"ans":3,"why":"Soyutluk, standart süreç eksikliği ve tek seferlik projeler güçlük yaratır. Maliyet projeye göre değişir."},
      {"q":"Müşteriye teslim edilen proje sonucuna ne denir?","opts":["Kilometre taşı","Teslim edilebilir","Etkinlik","Kritik yol"],"ans":1,"why":"Teslim edilebilir çıktı müşteriye gider. Kilometre taşı kurum içinde kalabilir."},
      {"q":"\"Kodlama %80 tamamlandı\" neden kötü bir kilometre taşıdır?","opts":["Çok uzun sürer","Gerçekleşip gerçekleşmediği kontrol edilemez","Müşteriye teslim edilir","Çok pahalıdır"],"ans":1,"why":"Tamamlanma yüzdesi gözle doğrulanabilen bir sonuç tanımlamıyor."},
      {"q":"Kitaba göre bir proje etkinliği en fazla yaklaşık ne kadar sürmelidir?","opts":["1 gün","1 hafta","8–10 hafta","1 yıl"],"ans":2,"why":"Uzun etkinlikleri daha küçük parçalara bölmek ilerlemenin denetlenmesini kolaylaştırır."},
      {"q":"Etkinlik ağındaki en uzun yola ne denir?","opts":["Bağımsız yol","Kritik yol","Gantt yolu","Kilometre yolu"],"ans":1,"why":"En uzun bağımlılık zincirinin tamamlanması projenin en erken bitişini belirler."},
      {"q":"Gantt grafiğinde kritik yol üzerindeki etkinlikler nasıl tanınır?","opts":["Kırmızı renkte gösterilirler","Gölgeli (bolluk) çubukları yoktur","En kısa çubuklardır","Elmas şeklindedir"],"ans":1,"why":"Notlardaki gölge bolluğu gösterir. Kritik görev gecikme payına sahip değildir."},
      {"q":"\"Rakip firmanın sistemimiz bitmeden benzer bir ürün çıkarması\" hangi risk kategorisindedir?","opts":["Proje riski","Ürün riski","İş riski","Araç riski"],"ans":2,"why":"Rakibin erken çıkışı kurumun pazar fırsatını etkiler."},
      {"q":"\"Satın alınan bileşenin beklendiği gibi çalışmaması\" hangi risk kategorisindedir?","opts":["Proje riski","Ürün riski","İş riski","Örgütsel risk"],"ans":1,"why":"Bileşenin davranışı ürünün işlevini veya kalitesini etkiler."},
      {"q":"\"Kurumun yeniden yapılanması ve projenin farklı bir yönetime bağlanması\" kaynağına göre hangi risk türüdür?","opts":["Teknoloji","İnsan","Örgütsel","Tahmin"],"ans":2,"why":"Yönetim yapısındaki değişim örgüt içinden kaynaklanır."},
      {"q":"Risk yönetim sürecinin doğru sırası hangisidir?","opts":["Analiz → tanımlama → izleme → planlama","Tanımlama → analiz → planlama → izleme","Planlama → tanımlama → analiz → izleme","İzleme → planlama → analiz → tanımlama"],"ans":1,"why":"Önce riski tanır, önemini ölçer, önlem seçer ve değişimini izlersin."},
      {"q":"Riskin ortaya çıkma OLASILIĞINI azaltan strateji hangisidir?","opts":["Kaçınma stratejisi","En aza indirme stratejisi","Acil durum planı","İzleme"],"ans":0,"why":"Kaçınma sorun oluşmadan önce ortaya çıkma ihtimalini düşürür."},
      {"q":"\"Personel hastalığına karşı ekibin işleri örtüşecek şekilde düzenlenmesi\" hangi stratejiye örnektir?","opts":["Kaçınma","En aza indirme","Acil durum planı","Tanımlama"],"ans":1,"why":"Bilgi paylaşımı hastalanma olasılığını değiştirmez. İşin aksamasını sınırlar."}
    ]
  }
];
