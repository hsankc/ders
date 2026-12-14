// Başlık, anlatım ve hızlı kontrol birlikte tutulur. Eski iki dersin ilk altı
// adımı ve mevcut quiz soruları aynı sırada kalarak kayıtlı ilerlemeyi korur.
(function (D, checks) {
  'use strict';
  const copter = 'https://ardupilot.org/copter/docs/';
  const bf = 'https://betaflight.com/docs/wiki/';
  const oscar = 'https://oscarliang.com/';
  const lipo = ['Gens ace / Tattu · LiPo etiketi ve güvenlik', 'https://gensace.de/pages/lipo-battery-guide'];
  const battery = ['Oscar Liang · Yük altında gerilim, şarj ve depolama', oscar+'lipo-battery-guide/'];
  const build = ['Oscar Liang · Montaj fotoğrafları ve ilk güç kontrolü', oscar+'how-to-build-fpv-drone-analog/'];
  const motors = ['Betaflight · Motor sırası, dönüş ve ESC protokolleri', bf+'app/motors-tab'];
  const preflight = ['ArduPilot · Uçuş öncesi kontrol', copter+'checklist.html'];
  const setup = ['Betaflight · İlk kurulum', bf+'getting-started/setup-guide'];
  function course({steps, example, ...m}) {
    checks[m.id] = steps.map(s=>s[2]);
    D.modules.push({
      ...m, group:'Havacılık ve İHA', status:'ready',
      needs:steps.map(s=>s[0]), lessons:steps.map(s=>s.slice(0,2)),
      code:{lang:'JavaScript · Tarayıcı konsolu veya Node.js', text:example}
    });
  }

  course({
    id:'drone-temel', title:'Drone nasıl uçar?',
    desc:'Parçaları ayır, motorun içine bak ve dört pervanenin aracı nasıl dengede tuttuğunu hesapla.',
    tool:'flight', toolLabel:'İtki ve süre', toolsAt:{6:'flight'},
    steps:[
      ['Bir quad’ın içinde ne var?',
       'Dört motorlu bir multirotora quad denir. Pervaneler havayı aşağı hızlandırır, hava da aracı yukarı iter. Sabit kanat ileri hareketle kanat üzerinde kaldırma üretir. Hibrit VTOL iki yöntemi bir arada kullanabilir.\nBataryadan çıkan enerji güç dağıtım kartı (PDB) veya dağıtımı üstlenen ESC kartı üzerinden motorlara ulaşır. Elektronik hız kontrolcüsü (ESC), her motorun sargılarına sırayla akım verir.\nPilotun komutu kumandadan alıcıya gelir. Uçuş kontrolcüsü (FC) bu isteği sensör ölçümleriyle karşılaştırır ve her ESC’ye ayrı komut gönderir. Çizimde bir parçaya dokunup iki zincirdeki yerini bul.',
       ['Dört motorlu multirotorun adı?','Quad','Sabit kanat']],
      ['İtki, ağırlık ve dört kumanda ekseni',
       'Düz ve sabit asılı uçuşta toplam itki ağırlığı dengeler. 1,6 kg kütlenin ağırlığı W = m × g ≈ 15,7 N olur. Yük ortadaysa dört motorun her biri yaklaşık 400 gram-itki (gf) sağlar. Yükselmek için önce yukarı ivme gerekir.\nGaz (throttle) isteği toplam itkiyi etkiler. Sağ ve sol tarafın itki farkı yana yatış (roll), ön ve arkanın farkı öne veya arkaya yatış (pitch) oluşturur. Aynı yönde dönen çapraz motor çiftlerinin tepki torkları değişince burun sağa veya sola döner (yaw).\nÖne eğilince itkinin bir kısmı yatay harekete gider. Hava direncini ihmal edersek irtifayı korumak için T × cos(açı) = W gerekir. 30° eğimde T ≈ 1,15 × W olur. Grafikte W ağırlığı gösterir.',
       ['İvmesiz asılı uçuşta dikey itki?','Ağırlığa eşit','Ağırlığın iki katı']],
      ['2207 motor ve 5×4.3×3 pervane',
       'Tipik dıştan dönen fırçasız motorda 2207, yaklaşık 22 mm çap ve 7 mm yüksekliğe sahip sabit stator paketini anlatır. Bakır sargılar stator dişlerini sarar. ESC’nin sırayla uyardığı fazlar dönen bir manyetik alan oluşturur. Mıknatıslı dış çan, rulmanların taşıdığı mille birlikte döner.\nKV, yüksüz devir/volt katsayısıdır. 1000 KV × 12 V ≈ 12.000 dev/dak verir. Pervane yüküyle devir düşer. Aynı KV değerli iki motorun kaldıracağı yükü anlamak için akım ve itki ölçümlerine bak.\n5×4.3×3 yazısında 5 inç uçtan uca çapı, 4,3 inç kaymasız bir turdaki kuramsal ilerlemeyi (adım), 3 ise pal sayısını verir. Gerçek hava akışında kayma vardır. Daha büyük çap, adım veya pal sayısı çoğu kez motor yükünü artırır.',
       ['KV katsayısı neyi ifade eder?','Yüksüz devir/volt','Motor gücü']],
      ['LiPo, seri hücre ve uçuş süresi',
       'S seri bağlı hücre sayısıdır. Standart LiPo hücresi nominal 3,7 V, doluyken 4,2 V verir. 4S pakette bu iki değer 14,8 ve 16,8 V, 6S pakette 22,2 ve 25,2 V olur. LiHV gibi farklı kimyalarda etiketi izle.\nSeri bağlantıda gerilimler toplanır, eş hücrelerin Ah kapasitesi aynı kalır. 5000 mAh = 5 Ah eder. Nominal enerji 4S için 14,8 × 5 = 74 Wh olur. Daha büyük paket kütleyi ve dolayısıyla akımı da artırabilir.\nSüreyi tahmin ederken kullanılabilir Ah değerini bütün aracın ortalama akımına böl, 60 ile çarp. %80 varsayımıyla 5 × 0,8 / 20 × 60 = 12 dakika. Rüzgâr, sıcaklık, pil sağlığı ve dönüş payı gerçek süreyi değiştirir.',
       ['Standart 4S LiPo’nun nominal gerilimi?','14,8 V','16,8 V']],
      ['FC hangi sensöre ne sorar?',
       'F4, F7 ve H7, birçok FC’de kullanılan STM32 işlemci aileleridir. Kart seçerken hedef yazılım desteğine, seri port (UART) sayısına, kayıt belleğine, sensörlere ve besleme çıkışlarının kapasitesine bak. Aynı işlemcili kartlarda donanım değişebilir.\nIMU içindeki jiroskop açısal hızı, ivmeölçer özgül kuvveti ölçer. Araç sakinken yerçekimi doğrultusundan eğimi bulabiliriz. Manevrada ivme de ölçüme karışır. Kontrolcü bu iki ölçümü zaman içinde birleştirerek tutumu, yani gövdenin yönelimini kestirir.\nBarometre hava basıncından göreli irtifa, GNSS alıcısı (örneğin GPS) konum ve hız, pusula manyetik alan yönü sağlar. Araç yerinde dönerken tek antenli GPS’in hareket doğrultusu burun yönünü güvenilir biçimde vermez. GPS olmadan denge kurulabilir.',
       ['Açısal hızı hangi sensör ölçer?','Jiroskop','Barometre']],
      ['PID döngüsü ve pilot desteği',
       'Pilot sağa yatış istediğinde kontrolcü hedef ve ölçüm arasındaki hatayı tekrar tekrar hesaplar. P anlık hataya tepki verir. I uzun süren küçük sapmaları toplar. D hızlı değişimi sönümlemeye yardım eder, sensör gürültüsüne de duyarlıdır.\nBir rüzgâr darbesinde P hızlı düzeltir, D hedefin ötesine taşmayı azaltabilir. Ağırlık merkezi kaymışsa sürekli düzeltmeyi I karşılayabilir. Karıştırıcı (mixer) düzeltmeleri motorlara dağıtır. Motor sınırına ulaşınca düzeltme payı azalır.\nMod seçimi pilot kolunun açı mı, açısal hız mı isteyeceğini belirler. Bağlantı kesilirse önceden yapılandırılan failsafe devreye girer. Eve dönüş için geçerli konum ve dönüş noktası gerekir. Yazılım dersinde iki durumu da dene.',
       ['Birikmiş hatayla hangi terim ilgilenir?','I','D']],
      ['Motor, ESC ve itki payını eşleştir',
       'Önce gövdeye sığan pervaneyi ve tam dolu paket gerilimini bul. Üreticinin aynı motor, pervane ve gerilimle ölçtüğü satırdan maksimum itkiyi, akımı ve test süresini birlikte oku. Askı noktasındaki akımı ayrıca incele. Yalnız tam gaz verisinden ortalama tüketimi bulamazsın.\nÖrnek ölçümde motor başına 800 gf ve 18 A görürsen dört motor 3200 gf ve aynı anda bu yükte yaklaşık 72 A ister. Elektronik yükünü ayrıca ekle. Her ESC kanalı kendi motorunun sürekli akımını soğutma ve sıcaklık payıyla taşımalı. Paket, konnektör ve ana hat toplam akımı karşılamalı.\n1600 g kalkış kütlesiyle 3200 / 1600 = 2 çıkar. Yaklaşık 2∶1 veya üzeri genel bir başlangıç hedefidir. Çevik FPV araçlarında daha yüksek pay aranabilir. Oran, gaz kolunun yarısında asılı kalacağın anlamına gelmez. Hesapta kütleyi artırıp payı gözle.',
       ['Dört motorun tepe akımıyla neyi denetlersin?','Toplam besleme hattının sınırını','Tek bir ESC kanalının sınırını']]
    ],
    table:{h:['Parça','Girdi','Çıktı'],r:[
      ['Alıcı','Kumandadan radyo sinyali','Kanal değerleri ve bağlantı bilgisi'],
      ['FC','Kanal, hedef, sensör','Motor başına komut'],
      ['ESC','Komut ve doğru akım beslemesi','Üç fazlı motor sürüşü'],
      ['Motor','Faz akımları','Mil torku ve dönüş'],
      ['Pervane','Mil gücü','Havada momentum değişimi ve itki']
    ]},
    example:`function ucusDakikasi(mAh, oran, ortalamaA) {
  if (![mAh, oran, ortalamaA].every(x => Number.isFinite(x) && x > 0)
      || oran > 1) throw new Error("Girdileri kontrol et");
  return (mAh / 1000) * oran / ortalamaA * 60;
}
console.log(ucusDakikasi(5000, 0.8, 20)); // 12 dakika`,
    say:'SoleilSky’da yaklaşık 250 kişinin eğitimine asistan olarak katkı verdim. Bir öğrenciye önce “Drone öne yatınca neden biraz daha itki gerekir?” diye sorarım. Eliyle itki yönünü göstermesini isterim. Sonra simülasyonda eğimi değiştirip dikey bileşenin nasıl azaldığını birlikte inceleriz.',
    quiz:[
      ['Düz ve ivmesiz asılı uçuşta hangisi doğrudur?',['Toplam dikey itki ağırlığa eşittir','İtki sıfırdır','GPS itki üretir'],0,'Dikey net kuvvet sıfırdır.'],
      ['1000 KV ne ifade eder?',['1000 watt','Yüksüz yaklaşık devir/volt','Batarya kapasitesi'],1,'Gerilimle çarpımı yüksüz devir kestirimidir.'],
      ['GPS kaybolursa her koşulda eve dönüş güvenli midir?',['Evet','Hayır'],1,'Konum kestirimi bozulabilir. Failsafe koşullara göre planlanır.'],
      ['5000 mAh, %80 kullanılabilir oran ve 20 A ortalama tüketim?',['12 dakika','15 saat','1,2 dakika'],0,'5 × 0,8 / 20 × 60 = 12 dakika.'],
      ['2207’deki 07 hangi ölçüdür?',['Mil çapı','Mıknatıs sayısı','Stator paketinin yüksekliği'],2,'Yaygın adlandırmada 22 mm çapı, 07 ise 7 mm yüksekliği belirtir.'],
      ['5×4.3×3 pervanede 4,3 neyi verir?',['İnç cinsinden adımı','Yarıçapı','Pal sayısını'],0,'Adım bir turdaki ideal ilerlemedir.'],
      ['6S uyumunu hangi paket geriliminde de kontrol edersin?',['14,8 V','22,2 V','25,2 V'],2,'Standart LiPo doluyken 6 × 4,2 V verir.'],
      ['Dört adet 750 gf motor ve 1500 g araç için en yüksek statik oran kaçtır?',['0,5∶1','2∶1','4∶1'],1,'Toplam 3000 gf değeri 1500 g kütlenin ağırlığının iki katıdır.']
    ],
    sources:[
      ['ArduPilot · Multirotor nasıl çalışır?',copter+'what-is-a-multicopter-and-how-does-it-work.html'],
      ['Oscar Liang · Motor kesiti ve test tablosu',oscar+'motors/'],
      ['Oscar Liang · Pervane geometrisi',oscar+'propellers/'], lipo, battery, motors
    ]
  });

  course({
    id:'drone-montaj', title:'Drone montajı adım adım',
    desc:'Kolları ve motorları yerleştir, lehimi incele, UART hatlarını izle. Son adımda doğru pervaneleri seç.',
    tool:'props', toolLabel:'Pervane oyunu', toolsAt:{7:'props'},
    steps:[
      ['Gövdeyi seç ve kolları oturt',
       'Önce masadan bataryayı ve pervaneleri kaldır. Parçaları kitin patlatılmış çizimine göre ayır. X gövdede kollar merkezden çapraz açılır. H düzende uzun gövde ekipmana alan bırakır. Deadcat tasarımda ön kollar kamera görüşünü açacak şekilde yayılır.\n5″ ve 7″ yaygın pervane çapı sınıflarıdır. Dingil mesafesi karşı çaprazdaki motor merkezleri arasında ölçülür. Örneğin 5″ GEPRC MK5X O3’te bu mesafe 225 mm, karbon kol 5 mm’dir. 7″ AOS 7 V5’te 313 mm ve 8 mm’dir. DJI F450 adındaki 450 ise mm cinsinden dingil mesafesidir.\nAlt plakada ön yönü bul. Değişebilir kolları yuvalarına tam oturt, kilit veya baskı plakasını kit çizimine göre ekle. Vidaları önce gevşek tuttur, hizayı ve boşlukları kontrol et, çapraz sırayla belirtilen torka getir. Kol kökünde oynama, karbon katmanlarında ayrılma kalmasın.',
       ['5 inç sınıfı hangi ölçüyü anlatır?','Pervane çapını','Kol kalınlığını']],
      ['Vida, ara dikme ve motor ayağı',
       'M2 ve M3 sırasıyla 2 ve 3 mm anma diş çapını belirtir. ISO 4762 silindirik içten altıgen başta yaygın Allen (hex) ölçüleri sırasıyla 1,5 ve 2,5 mm’dir. Bombe veya havşa başta yuva değişebilir. Tam oturan uç kullan.\nAra dikme (stand-off) iki plaka arasında mesafe bırakır. Naylon somun hafif ve yalıtkandır. Yük taşıyan noktada kitin metal bağlantısını kullan. Nyloc (nylock) somunun naylon halkası dişi kavrar. Kilitleme direncini kaybetmişse değiştir.\nMotor tabanını kolun deliklerine hizala, üç faz kablosunu içeri yönelt. Silindirik başlı vidanın baş altı boyundan kol, pul ve koruyucu kalınlığını çıkar. Kalan boy hem yeterli diş tutmalı hem üreticinin izin verdiği derinliği aşmamalı. Uzun vida sargı yalıtımını delebilir.\nVidaları elle başlat, çapraz sık. Torku motor ve gövde kılavuzundan al. İzin verilmişse temiz metal dişlerde az miktarda uygun orta mukavemetli vida sabitleyici kullan. Plastik, karbon yüzey, rulman ve sargıya taşırma. Kür süresini bekle. Enerji yokken çanı elle çevirip sürtme ve boşluk ara.',
       ['5 mm kol ve 1 mm puldan geçen 8 mm baş altı boyun ne kadarı tabana girer?','2 mm','3 mm']],
      ['ESC, PDB ve güç hattı',
       'Tekil ESC genellikle kola yerleşir ve ayrı değiştirilebilir. Dördü bir arada (4-in-1) ESC merkezde dört motoru sürer. PDB beslemeyi kollara dağıtır. Dağıtım ESC kartına entegreyse ayrı PDB gerekmeyebilir. BEC ise gerilimi bağlı donanıma uygun seviyeye regüle eder.\nKartı iletken karbondan ayır, lehim pedlerinin gövdeye değmediğini kontrol et. Motorun üç fazını aynı kanala götür. Sürekli kanal akımı ile kısa süreli tepe akımını ve izin verilen S aralığını ayır. XT30 daha kompakt, XT60 daha büyük bir konnektör ailesidir. Kablo ve konnektör sınırlarını ürün verisinden doğrula.\nBLHeli_S ve uyumlu donanımlar için Bluejay, bazı 32 bit kartlarda BLHeli_32 veya AM32 birer ESC yazılımıdır. Hedefleri birbirinin yerine yükleme. PWM ve daha kısa darbeli OneShot komutu darbe süresiyle, DShot ise sayısal paketle taşır. İki tarafın da aynı protokolü desteklemesi gerekir.',
       ['DShot hangi katmanda çalışır?','FC ile ESC arasındaki komut hattında','Batarya ile şarj cihazı arasında']],
      ['Lehim, kutuplar ve kapasitör',
       'Bataryayı ve USB’yi ayır. Kartı sabitle, gözlük ve duman emişi kullan. Alıştırmayı hurda bir kartta yap. Makaronu önceden kabloya geçir. Pedi ve soyulmuş teli ayrı ayrı uygun elektronik akısıyla ince kalayla kapla.\nHavya ucunu iki yüzeye değdir, lehim her ikisine yayıldığında çek. Soğuyana kadar teli oynatma. Topak, köprü, açık tel veya yüzeyden ayrılan kenar ara. Kurşunsuz lehim mat görünebilir. Tek başına parlaklık kaliteyi göstermez.\nAna güç kablosunda artıyı BAT+, eksiyi BAT− ile doğrula. Üreticinin önerdiği düşük ESR’li elektrolitik kapasitör ani gerilim sıçramalarını azaltır. Doğru gerilim sınıfını ve kutbu kontrol et. Gövdesindeki eksi şeridi işaretli uç BAT− tarafına gelir. Bacakları yalıt, bağlantıyı mekanik olarak destekle.',
       ['Lehim tel üzerinde topak, ped kenarı açık. İlk şüphen?','Yetersiz ıslanma','Doğru birleşme']],
      ['FC katmanı ve titreşim yalıtımı',
       'ESC ve FC’nin üst üste takıldığı gruba stack denir. Deliklerin merkezden merkeze aralığını ölç. Örneğin 30,5 × 30,5 mm ve 20 × 20 mm iki yaygın düzendir. Vida çapını ve ara parça yüksekliğini ayrıca kontrol et.\nAlt kartı sabitle, ayırıcıları yerleştir, FC’yi üreticinin lastik sönümleyicilerine oturt. Lastiği ezme, kartı da serbest bırakma. Sert bir kablo lastiği köprülerse motor titreşimi IMU’ya taşınır.\nOk mümkünse burna baksın. Farklı montajda yazılımda gerçek kart dönüşünü tanımlayıp ekrandaki modeli gövdeyle karşılaştır. ESC–FC fişi yerine otursa bile iki kartın GND, besleme, akım, telemetri ve motor sinyallerini pin pin doğrula.',
       ['ESC–FC soketleri fiziksel olarak uydu. Sırada ne var?','İki pin şemasını karşılaştırmak','Doğrudan pil takmak']],
      ['Alıcı, GPS, telemetri ve görüntü',
       'ELRS (ExpressLRS), Crossfire ve FrSky kumanda bağlantısında karşılaşacağın sistemlerdir. Seri ELRS ve Crossfire alıcıları FC’ye sıklıkla CRSF ile bağlanır. Bazı FrSky alıcılarında SBUS çıkışı bulunur. SBUS için terslenmiş sinyal desteğini ve uygun giriş pedini doğrula.\nİki yönlü UART’ta alıcının TX çıkışı FC’nin aynı porttaki RX girişine gider. Diğer hat FC TX → alıcı RX olur. GND ortaktır. Besleme ve lojik seviyelerini ayrı kontrol et. GPS verisi başka bir UART’a, ayrı I²C pusula SDA ve SCL hatlarına gidebilir. Pusulayı akım kablolarından uzağa yerleştir.\nTelemetri radyosu araç ve yer istasyonu arasında örneğin MAVLink verisi taşır. FPV kamera pilotun gördüğü görüntüyü üretir, video vericisi (VTX) bunu anten üzerinden yollar. Analog düzende video FC’nin ekran yazısı (OSD) devresinden geçebilir. Dijital ünitede uyumlu kamera, gözlük ve veri arayüzünü kontrol et.\nBağlantı planında her porta bir görev ver. Antenleri karbonun gölgesinden ve pervanelerden uzak tut. VTX’i uygun anten bağlanmadan çalıştırma. Masada hava akışı sınırlı olduğu için aşırı ısınmayı önle.',
       ['Alıcı TX hattı nereye gider?','FC RX girişine','FC TX çıkışına']],
      ['Kablo düzeni ve ilk güç',
       'Faz kablolarını kola sabitle. Kablo bağları izolasyonu kesmesin. Ekleri ısıl daralan makaronla yalıt, keskin karbon kenarlarına koruma koy. Kablo ve antenlerin pervane diskine girmediğini kontrol et. Batarya kayışını üst plakadan geçir, kaymaz ped ekle. Pili henüz bağlama.\nPervanelerin tamamı sökülüyken kutupları iki kez izle. Devre enerjisiz ve kapasitör boşken uygun ölçü aletiyle ana hatlarda kısa devre ara. Kapasitör dolarken anlık ötüş olabilir. Kalıcı düşük dirençte veya belirsizlikte enerji verme.\nİlk açılışta uygun akım sınırlayıcıyı (smoke stopper) pil ile araç arasına bağla. Kesme, koku veya olağan dışı ısınmada gücü güvenle ayır ve sebebi bul. Sınırlayıcı bütün hataları yakalayamaz. Bu aşamada motor sürme. Gücü ayırdıktan sonra yazılım ve pervanesiz motor kontrollerine geç.',
       ['İlk enerjilendirmede masada ne bulunmalı?','Uygun akım sınırlayıcı','Motora takılmış pervane']],
      ['En son pervaneler ve somunlar',
       'Önce yazılım dersindeki kurulum ve bütün pervanesiz testler tamamlanır. Ardından gücü ayır. Üstten bakınca saat yönü CW, tersi CCW’dir. Yazılımdaki oklarla gerçek dönüşü ve pervane tipini tek tek eşleştir. Çapraz motorlar aynı yönde döner. Ön çift içe de dışa da dönebilir.\nNormal üstten itişli düzende üreticinin üst yüz işaretini doğrula. Kalın, yuvarlak ve yüksek hücum kenarı dönüş yönünde önde gitmeli, hava aşağı akmalı. Yanlış tipi ters çevirerek düzeltmeye çalışma. Göbeği mile düzgün oturt.\nSomunun sıkma yönünü milin dişi belirler. Mil ucundan bakarken sağ diş saat yönünde, sol diş tersine sıkılır. Bazı setlerde tüm miller sağ dişlidir. Motor okundan somun yönü çıkarma. Uygun kilitli somunu elle başlat, çanı sabitleyerek üretici torkuyla sık. Boşluğu ve açıklığı tekrar kontrol et.',
       ['Somunun sıkma yönünü ne belirler?','Milin diş yönü','Yalnız motorun dönüşü']]
    ],
    table:{h:['Kontrol noktası','Neyi doğrularım?','Ne zaman dururum?'],r:[
      ['Kol ve motor','Tam oturma, vida derinliği, tork','Sürtme, çatlak veya diş sıyırma'],
      ['Ana güç','Kutup, yalıtım, kapasitör','Şüpheli direnç veya lehim köprüsü'],
      ['Kartlar','Pin dizilimi, ok, sönümleyici','Kablo karta baskı yapıyorsa'],
      ['Radyo ve video','Anten, besleme, port','Anten gevşek veya besleme belirsizse'],
      ['Pervane','Enerji ayrıldı, masa testleri bitti','Dönüş oku, pal ve somun uyumsuzsa']
    ]},
    example:`// Yalnız geometri örneği. İzin verilen diş derinliği motora bağlı.
function girisMm(basAlti, kol, pul = 0) {
  return basAlti - kol - pul;
}
console.log(girisMm(8, 5, 1)); // 2 mm`,
    say:'Öğrencilere önce enerjisiz bir kol ve motor veririm. Biri vida boyunu ölçer, diğeri kalan uzunluğu motor çizimiyle karşılaştırır. Rolleri değiştirip uzun vidanın sargıya ne yapabileceğini anlattırırım. Pervaneleri ayrı tutarım. İlk güç kontrolünü eğitmen gözetiminde yaparız.',
    quiz:[
      ['F450’deki 450 hangi ölçüdür?',['Pervane çapı','Motorlar arası çapraz mesafe, mm','Kol boyu, cm'],1,'Ölçüm karşılıklı iki motorun merkezinden alınır.'],
      ['M3 yazısı neyi belirler?',['3 mm anma diş çapını','Her başta 3 mm Allen gerektiğini','3 mm vida boyunu'],0,'Anahtar baş biçimine, boy ise montaj kalınlığına da bağlıdır.'],
      ['Montajdan sonra çan sürtüyor. İlk kontrol?',['Motoru hızlandır','DShot hızını değiştir','Enerjisizken vida girişini ve çanı incele'],2,'Fazla uzun vida sargıya zarar verebilir.'],
      ['FC lastiğini taş gibi sıkmak neye yol açabilir?',['Daha iyi uydu alımına','IMU’ya titreşim taşınmasına','Daha düşük KV’ye'],1,'Sönümleyicinin hareket payı kaybolur.'],
      ['Seri ELRS alıcının TX ucu RX2’de. Dönüş hattı?',['FC TX2 → alıcı RX','FC RX1 → alıcı RX','FC TX3 → alıcı TX'],0,'Aynı UART’ın gönderme ve alma hatlarını eşleştir.'],
      ['Kapasitörün eksi şeridi hangi hatta bağlanır?',['Motor fazına','BAT+','BAT−'],2,'Elektrolitik kapasitör kutupludur. İşaretleri güç vermeden doğrula.'],
      ['Smoke stopper kesiyor. Ne yaparsın?',['Doğrudan pil takarım','Gücü ayırıp devreyi incelerim','Pervane takıp tekrar denerim'],1,'Önce kesme sebebini bul.'],
      ['Sağ dişli mil CCW dönüyor. Somun nasıl sıkılır?',['Mil ucundan bakınca saat yönünde','Her zaman CCW','Motor dönerken'],0,'Sıkma yönünü milin dişi verir. İşlem enerjisiz yapılır.']
    ],
    sources:[
      ['GEPRC · 5″ MK5X O3 gövde','https://geprc.com/product/gep-mk5x-o3-frame/'],
      ['iFlight · AOS 7 V5 gövde','https://shop.iflight.com/index.php?product_id=2311&route=product%2Fproduct'],
      ['DJI · Flame Wheel ölçüleri','https://www-v1.dji.com/flame-wheel-arf/spec.html'],
      ['MLC · ISO 4762 baş ve anahtar ölçüleri','https://mlc.org.uk/guides/hex-key-sizes-chart'],
      ['Henkel · Metal dişlerde orta mukavemetli sabitleyici','https://next.henkel-adhesives.com/us/en/products/industrial-adhesives/central-pdp.html/loctite-243/BP000000316211.html'],
      ['Adafruit · Lehim kusurlarını tanıma','https://learn.adafruit.com/adafruit-guide-excellent-soldering/common-problems'],
      ['ExpressLRS · Alıcı bağlantısı','https://www.expresslrs.org/quick-start/receivers/wiring-up/'],
      ['Oscar Liang · Mil dişi ve somun yönü',oscar+'propeller-shaft-adapter-nuts-cw-ccw/'],
      ['Oscar Liang · ESC türleri ve seçimi',oscar+'esc/'],build,motors
    ]
  });

  course({
    id:'drone-yazilim', title:'Drone yazılımı ve kurulum',
    desc:'Betaflight kurulumunu simüle et. Uçuş modlarını karşılaştır, sinyal kaybında dönüş koşullarını incele.',
    tool:'setup', toolLabel:'Kurulum sihirbazı', toolsAt:{3:'setup'},
    steps:[
      ['Uçuş yazılımı ve yer istasyonu',
       'Firmware, FC üzerinde çalışan uçuş yazılımıdır. Pilotun bilgisayarda açtığı uygulama ise onu yapılandırır. FPV ve yarışta Betaflight ile Betaflight App, GPS destekli konum ve rota işlerinde INAV ile INAV Configurator sık görülür.\nArduPilot’un multirotor yazılımı ArduCopter için Mission Planner yaygındır. QGroundControl, PX4 ile ve desteklediği işlevler ölçüsünde ArduPilot ile çalışır. PX4 de ayrı bir uçuş yazılımıdır. Araç türüne, kart desteğine, sensörlere ve görev ihtiyacına göre seç.\nÖrneğin pilotun çevik dönüş çalıştığı bir simülasyonda açısal hız tepkisini, bir haritalama provasındaysa rota, dönüş ve kayıt desteğini öne alırım. Aynı mod adı iki sistemde farklı önkoşullar taşıyabilir.',
       ['Mission Planner’ın temel görevi nedir?','Yer istasyonu ve yapılandırma','ESC fazlarını sürmek']],
      ['Yedek, firmware ve kart yönü',
       'Tüm pervaneleri sök. Yüklü sürümü, tam kart adını, donanım revizyonunu ve ayarları kaydet. Betaflight’ta mevcut hedefi ve yapılandırma yedeğini sakla. Sırf güncellemek için çalışan kurulumu değiştirme.\nGerekiyorsa veri taşıyan USB ile bağlan. Desteklenen STM32 kartta DFU, USB üzerinden yazılım yükleme kipidir. Firmware Flasher’da hedefi kart üreticisiyle doğrula. Uyumlu kararlı sürümü ve gereken özellikleri seç. Kartın belgelenmiş boot yöntemini izle, yazma ve doğrulama bitene kadar bağlantıyı kesme.\nYeni sürümle tekrar bağlan. Eski ayarları sürüm uyumunu inceleyerek taşı. Gövde tipini ve karıştırıcıyı seç. Örneğin Quad X çiziminde burnu belirle. Gövdeyi sağa yatırınca ekrandaki model de sağa yatmalı. Hata varsa önce kart yönünü düzelt.',
       ['DFU yüklemesinde hedefi neyle doğrularsın?','Tam kart modeli ve revizyonuyla','Yalnız F7 yazısıyla']],
      ['IMU, pusula ve radyo kalibrasyonu',
       'Başlangıçtaki jiroskop sıfırlanırken aracı hareketsiz tut. Betaflight ivmeölçer ayarında araç düz ve sabit durur. ArduPilot gibi sistemler birden çok yüzü sırayla göstermenizi isteyebilir. Yönergeleri karıştırma. Sonunda sanal ufku incele.\nPusula bulunan sistemde sensör yönünü kontrol et. Araç, metal masa, mıknatıs ve yüksek akım kaynaklarından uzakta yazılımın istediği yönlere çevrilir. Sonucu bilinen yönlerle karşılaştır. Bozuk yönü tekrar tekrar kalibre etmeden önce parazit kaynağını araştır.\nKumandada Mod 2’de sol çubuk gaz ve yaw, sağ çubuk pitch ve roll kontrol eder. Mod 1’de gaz sağa, pitch sola geçer. Alıcıyı eşleştir. Seri alıcı için doğru UART’ta Serial RX ve uygun protokolü seç.\nKolları tek tek oynat. AETR sırasıyla roll, pitch, gaz ve yaw kanallarını ifade eder. Gerekirse kanal sırasını düzelt. Radyo kalibrasyonunda yazılımın istediği uçları ve merkezleri göster. Betaflight Receiver ekranında yönleri, gazın en alt değerini ve mod anahtarlarını doğrula.',
       ['Gerçek gövde sağa, ekran sola yatıyor. Önce neye bakarsın?','Kart yönüne','Pervane adımına']],
      ['Motor numarası, yön ve arming',
       'Pervaneler fiziksel olarak çıkarılmış olmalı. Aracı sabitle, çevresini boşalt. FC ve ESC’nin ortak protokolünü seç. Bazı PWM sistemlerinde gaz uç noktası kalibrasyonu gerekir. DShot’ta klasik gaz aralığı kalibrasyonu yapılmaz. Çift yönlü DShot ile uyumlu ESC’den devir bilgisi alınabilir.\nMotor testinde yazılımın gösterdiği her numarayı kısa ve düşük komutla ayrı doğrula. Hangi köşenin döndüğünü ve dönüş yönünü gözle veya temassız kayıtla incele. Hareketli parçaya dokunma. Yanlış köşede çıkış eşlemesini, yanlış dönüşte desteklenen ESC yön ayarını incele.\nEkrandaki içe veya dışa dönüş seçimi beklenen düzeni bildirir. Fiziksel dönüşü tekrar gözlemle. Arm, kontrolcünün motorları çalıştırmaya hazır duruma geçmesidir. Anahtarı, düşük gazı, alıcıyı ve arming engellerini denetle. Bir engel varsa uyarıyı çözmeden ilerleme.',
       ['Doğru köşedeki motor ters dönüyor. Hangi kontrol gerekir?','ESC dönüş yönü ve yeniden test','Sadece numaraları değiştirmek']],
      ['Açı, hız, irtifa ve konum',
       'Betaflight Angle modunda çubuk yatış açısı ister. Ortada araç düzlenir. Horizon merkezde düzlenmeye yardım eder, uçlarda hızlı dönüşlere izin verir. Acro’da çubuk açısal hız ister. Ortalamak dönüşü durdurur, var olan eğim kalabilir.\nArduCopter Stabilize yatışı düzler, yüksekliği pilot yönetir. AltHold irtifayı tutmaya yardım eder ama yatayda sürüklenebilir. Loiter geçerli konum kestirimiyle konumu ve irtifayı tutar. Araç rüzgâra karşı yatabilir.\nRTL tanımlı dönüş noktasına gider. Auto önceden yüklenen görevi yürütür. Betaflight GPS Rescue ayrı bir kurtarma davranışıdır. Kullandığın sürümdeki gereksinimlerini ve son aşamadaki davranışını incele.',
       ['Rüzgârda yatay sürüklenmeyi tek başına hangi mod önlemez?','AltHold','Geçerli konumla Loiter']],
      ['Failsafe, rota ve sanal sınır',
       'Kumanda sinyalinin kesilmesi, yer istasyonu telemetrisinin kopması, düşük batarya ve konum kaybı farklı olaylardır. Her biri için algılama koşulunu ve yapılacak işlemi incele. Alıcı son komutu tutarsa FC kaybı fark edemeyebilir. Uçuş yerine simülatörde kayıp ve geri gelme senaryolarını dene.\nÖrnekte radyo kaybına RTL atanmıştır. Geçerli home, yeterli konum, engelleri ve izinleri gözeten dönüş yüksekliği ile yeterli enerji gerekir. Konum geçersizse dönüşe güvenme. Desteklenen yedek davranışı önceden yapılandır ve sına.\nGörev planında waypoint bir rota noktasıdır. Haritada sırayı, yüksekliğin hangi referansa göre verildiğini, araziyi, son komutu ve dönüş yolunu oku. Geofence yazılımla tanımlanan alan veya yükseklik sınırıdır. İhlal tepkisini ayrıca seç. Yüklenen planı geri okuyup simülasyonda tüm bacakları kontrol et. Sanal sınır uçuş izni sağlamaz.',
       ['Home hatalı kaydedilmişse RTL’ye güvenilir mi?','Hayır','Evet, uydu sayısı yeterliyse']],
      ['OSD, Blackbox ve PID ayarı',
       'OSD, görüntünün üzerine uçuş verisi bindirir. Batarya gerilimi, tüketilen mAh, bağlantı kalitesi, süre, mod ve uyarıları okunabilir yerleştir. Ölçümün doğruluğunu kontrol et. Hatalı akım ölçeği tüketim hesabını da bozar.\nBlackbox, komut ve sensör verilerini zamanla kaydeder. Örneğin roll hedefi durduğunda jiroskop izi birkaç kez hedefi aşıyorsa salınımı incele. Motor çıkışları sınıra dayanmış mı, pil gerilimi çökmüş mü, mekanik titreşim var mı diye aynı zaman aralığına bak.\nÖnce pervane, gövde ve filtre sorunlarını ele. Başlangıç ayarını sakla. Uygun simülasyon veya yetkili test ortamında tek değişkeni küçük adımla değiştir, aynı manevrayı karşılaştır. Aşırı ısınma veya artan salınımda dur. Başka aracın PID değerlerini aynen aktarma.',
       ['Pilot hedefiyle gerçek dönüşü nerede karşılaştırırsın?','Blackbox kaydında','Yalnız batarya etiketinde']]
    ],
    table:{h:['Pilot isteği','Örnek mod','Kolu ortalayınca'],r:[
      ['Yatış açısı','Angle / Stabilize','Düzlenir, yatay hız sürebilir'],
      ['Açısal hız','Acro','Dönüş hızı sıfıra yaklaşır'],
      ['Dikey hız','AltHold','Gaz ölü bandında irtifayı korur'],
      ['Konum','Loiter','Frenleyip yerini tutmaya çalışır'],
      ['Görev / dönüş','Auto / RTL','Plan ve yapılandırma belirleyicidir']
    ]},
    example:`// Simülasyonda dönüş koşullarından eksik olanları bul.
const kosullar = { home: true, konum: false, enerji: true, rota: true };
const eksik = Object.keys(kosullar).filter(k => !kosullar[k]);
console.log(eksik); // ["konum"]`,
    say:'Kurulumda her ayarı gözlenebilir bir sonuçla eşleştiririm. Gövdeyi yatırınca ekrandaki model aynı hareketi yapmalı. Pervaneler sökülüyken seçtiğim motor doğru köşede ve yönde dönmeli. Öğrenciye bağlantı kesilirse ne beklediğini sorar, tahminini simülatörde sınatırım.',
    quiz:[
      ['Betaflight’ta ivmeölçer ayarı için araç nasıl durur?',['Düz ve sabit','Bir motor dönerken','Sürekli hareketli'],0,'Yatay referansın doğru olması gerekir.'],
      ['Mod 2’de sol çubuğu yukarı itmek hangi kanalı değiştirir?',['Pitch','Gaz','Roll'],1,'Mod 2’de sol çubuk gaz ve yaw kontrol eder.'],
      ['DShot için hangi işlem gereksizdir?',['Motor sırasını kontrol etmek','Yönü gözlemek','Klasik gaz aralığı kalibrasyonu'],2,'Komut dijital olarak kodlanır.'],
      ['Acro ile yatışta çubuğu ortalarsan ne istersin?',['Sıfıra yakın açısal hız','Mutlaka düz gövde','Konumu tutma'],0,'Açı sabit kalabilir.'],
      ['İrtifa sabit, araç yana sürükleniyor. Hangi modda bu beklenebilir?',['Loiter','AltHold','RTL'],1,'AltHold yatay konumu denetlemez.'],
      ['Sinyal kaybında dönüşün temel koşulu hangisi?',['Yalnız video bağlantısı','Yüksek KV','Geçerli konum ve doğru home'],2,'Enerji ve güvenli dönüş rotası da gerekir.'],
      ['Geofence neyi tanımlar?',['Sanal alan veya yükseklik sınırını','Kumanda kanalını','Bir PID katsayısını'],0,'İhlal tepkisini ayrıca yapılandır.'],
      ['Blackbox’ta istenen ve ölçülen roll ayrışıyor. İlk yorum?',['Kesinlikle I düşük','Motor sınırı, titreşim ve koşulları incele','Logu sil'],1,'Tek bir eğri kök nedeni kanıtlamaz.']
    ],
    sources:[
      setup,motors,['Betaflight · Firmware ve hedef seçimi',bf+'app/firmware-flasher-tab'],
      ['Betaflight · Modlar',bf+'guides/current/Modes'],
      ['Betaflight · Blackbox kayıtları',bf+'guides/current/Black-Box-logging-and-usage'],
      ['INAV · Desteklenen özellikler','https://github.com/iNavFlight/inav'],
      ['ArduPilot · İlk ayarlar',copter+'configuring-hardware.html'],
      ['ArduPilot · ESC kalibrasyonu',copter+'esc-calibration.html'],
      ['ArduPilot · Uçuş modları',copter+'flight-modes.html'],
      ['ArduPilot · Radyo kaybı',copter+'radio-failsafe.html'],
      ['PX4 · Failsafe ve geofence','https://docs.px4.io/main/en/config/safety.html'],
      ['QGroundControl · Görev planı','https://docs.qgroundcontrol.com/master/en/qgc-user-guide/plan_view/plan_view.html']
    ]
  });

  // Aynı vaka, oyunda ölçüm ipucuyla, tekrar tablosunda çözümüyle görünür.
  D.droneFaults = [
    ['Titreşim','Hasarlı veya dengesiz pervane, gevşek kol','Enerjiyi ayır. Pervaneyi ve kol kökünü incele, hasarlı parçayı değiştir. Montajı ve titreşim kaydını tekrar kontrol et.','Sert inişten sonra bir palin ucunda çentik var.'],
    ['Tek motor ısınıyor','Uzun vida, rulman veya çan sürtmesi','Durdur ve soğumasını bekle. Güç ayrıyken vida girişini, sargıyı ve rulmanı kontrol et. Hasar şüphesinde motoru kullanma.','Kol değişti. Enerjisizken yalnız bu motorun çanı sürtüyor.'],
    ['Konum tutarken daire çiziyor (toilet-bowl)','Pusula yönü hatalı veya manyetik parazit var','Uçuşu güvenle sonlandır. Pusula yönünü, akım hatlarına mesafeyi ve kayıtları kontrol et. Paraziti giderip uygun ortamda kalibre et.','Gökyüzü açık, konum sabit. Kaydedilen burun yönü gazla birlikte sapıyor.'],
    ['GPS fix yok','Gökyüzü kapalı, anten görüşü zayıf veya parazit var','Konum gerektiren uçuşu ertele. Açık alanda anten görüşünü ve veri kalitesini denetle. Veri hiç gelmiyorsa bağlantı, port, besleme ve protokolü kontrol et.','Alıcıdan mesaj geliyor ama kapalı atölyede güvenilir konum oluşmuyor.'],
    ['Arm olmuyor','Alıcı sinyali veya kanal koşulları geçersiz','Arming engelini oku. RXLOSS için alıcı beslemesi, eşleşme, UART ve protokolü incele. Engel kalkmadan uçma.','Ekranda RXLOSS yazıyor, kumanda çubuklarına karşılık gelmiyor.'],
    ['Bir motor dönmüyor','Faz bağlantısı, ESC kanalı veya motor arızalı','Gücü ayır. Sürtme, faz lehimleri ve ESC sinyal hattını incele. Arıza giderilince pervanesiz tek kanal testiyle doğrula.','Diğer üç motor cevap veriyor. Bu motorun faz teli pedden ayrılmış.'],
    ['Analog VTX görüntüsü karıncalı','Video hattı, anten veya besleme paraziti','Enerjisizken anteni, video kablosunu ve ortak toprağı incele. Kanalı, regüle beslemeyi ve filtrelemeyi kontrol et. Antensiz güç verme.','Kumanda bağlantısı iyi. Kayıtta gaz arttıkça görüntüde çizgiler beliriyor.'],
    ['LiPo şişmiş','Hücre hasarı veya bozulma','Kullanma, şarj etme, delme. Isı veya duman varsa yaklaşma. Alanı boşalt, acil yardım iste. Hasarlı pil için üretici ve yetkili atık biriminin talimatını izle.','Paket soğuduktan sonra bile gövdesi kabarık.'],
    ['Kalkışta ters dönüyor','Motor sırası, yönü, pervane veya FC yönü uyumsuz','Denemeyi kes. Gücü ayırıp pervaneleri çıkar. Sanal ufku, motorları ve pervane eşleşmesini şemayla yeniden karşılaştır.','Pervanesiz kontrolde ön sol komutuna arka sağ motor yanıt veriyor.']
  ];
  course({
    id:'drone-yapim', title:'Drone yapımı, bakım ve arıza',
    desc:'Saha kontrolünü prova et, LiPo etiketini hesapla ve dokuz belirtiyi ölçüm ipuçlarıyla teşhis et.',
    tool:'battery', toolLabel:'C hesabı', toolsAt:{2:'preflight',3:'battery',4:'diagnosis'},
    extraLinks:{preflight:'Uçuş öncesi',diagnosis:'Arıza oyunu'},
    steps:[
      ['Parça listesinden kabul kontrolüne',
       'Bir eğitim quad’ı için görev, yük, hedef süre ve ortamı yaz. Pil, kayış, kamera ve bağlantı parçaları dâhil kalkış kütlesini ölç. Kamerayı değiştirince hem kütle hem ağırlık merkezi değişebilir. İtki payını ve tahmini süreyi tekrar hesapla.\nPervane açıklığını, motor deliklerini, stack ölçüsünü ve dolu pil gerilimini listeyle karşılaştır. Kutudan çıkan her yeni parçanın modelini ve revizyonunu kaydet. Örneğin aynı soketli iki ESC’nin pin sırası farklı olabilir.\nİlk referans olarak sağlam durumdaki araçtan fotoğraf, ayar yedeği, pil kimliği, uçuş süresi ve titreşim kaydı sakla. Sonraki bakımda “fazla titriyor” gözlemini bu kayıtla karşılaştırabilirsin.',
       ['Seçimde yük değişirse neyi tekrar hesaplarsın?','Toplam kütle ve itkiyi','Yalnız yazılım sürümünü']],
      ['Uçuştan sonra ve darbe aldığında',
       'Motorları durdur, sistemi güvenle devre dışı bırak ve bataryayı ayır. Sıcak parçaların soğumasını bekle. Pilde şişme veya darbe, pervane kökünde çatlak, karbon kolda katman ayrılması, konnektörde kararma ve anten tabanında gevşeme ara.\nMasa çalışmasından önce bütün pervaneleri sök. Çanı enerji yokken elle çevir. Düzenli manyetik kademeler hissedilebilir. Tek noktada kazıma, takılma veya yanal boşluk varsa rulman, yabancı cisim ve vida derinliğini incele.\nDarbe sonrası aracı değerlendirme tamamlanana kadar kullanımdan ayır. Çatlak pervaneyi yapıştırma. Hasarlı parçayı uygun yenisiyle değiştir. Temizlikte sensör deliklerini koru. Periyodik kontrolleri üretici bakım aralıklarına ve uçuş kaydına göre planla.',
       ['Masa üstü motor testinde pervaneler?','Hepsi çıkarılır','Bir tanesi takılır']],
      ['Kurulumdan sahaya son kontrol',
       'Masa başında doğru gövde tipi, FC yönü, IMU, varsa pusula, radyo kanalları ve pil ölçümünü doğrula. ESC protokolüne uygun işlemi seç. DShot için klasik gaz aralığı kalibrasyonu gerekmez. Motor sırasını pervanesiz test et. Failsafe’i güvenli simülasyonda sına.\nSahada pilot, gözlemci ve eğitmenin rollerini netleştir. Güncel izinleri, hava durumunu, çevreyi, kalkış ve alternatif iniş alanını incele. Önce mekanik kontrolleri enerjisiz tamamla. Sonra üreticinin saha açılış sırasıyla uyarıları kontrol et. Şüpheli maddede dur.\nListeyi iki kişiyle sesli oku. Biri maddeyi söyler, diğeri hangi bulguyla doğruladığını açıklar. Uçuş kararı sorumlu pilotundur.',
       ['Klasik gaz kalibrasyonu her protokolde gerekir mi?','Hayır','Evet']],
      ['LiPo şarjı, C ve depolama',
       'Sürekli deşarj etiket akımı = Ah × sürekli C. 5000 mAh ve 25C için 5 × 25 = 125 A çıkar. Kısa süreli burst değeri sürekli kullanılamaz. Gerçek akımda hücre düşümü, ısı, kablo ve konnektör sınırları da etkilidir. Şarj C değeri ayrıdır. Üretici 1C şarja izin veriyorsa 5 Ah için bu 5 A eder.\nYalnız sağlam ve soğumuş paketi, yanıcı maddelerden uzak, yanmaz yüzeyde gözetim altında şarj et. Uygun balanslı cihazda doğru kimyayı, hücre sayısını, ana ve balans uçlarını ve izin verilen akımı doğrula. Hücre farklarını izle. Anormal ısı veya şişmede güvenli biçimde işlemi durdur.\nStandart LiPo’da yük altında hücre başına yaklaşık 3,5 V bazı FPV kurulumlarında iniş uyarısı için kullanılan bir örnektir. Sıcaklık, yük ve hücre farkı sonucu değiştirir. Üreticinin sınırını ve yeterli dönüş payını gözet. Tek bir değeri evrensel alt sınır sayma.\nSağlam paketi uzun süre bekleteceksen şarj cihazının uygun depolama modunu kullan. Tipik hedef hücre başına yaklaşık 3,8 V’tur. Uçları kısa devreden koru. Şişmiş, delinmiş veya aşırı ısınmış pili şarj ya da depolama döngüsüne sokma.',
       ['5 Ah ve sürekli 25C etiketi kaç amper verir?','125 A','25 A']],
      ['Belirtiyi kanıtla eşleştir',
       'Önce güvenliği sağla. Belirtinin başladığı anı ve son değişikliği yaz. Arm olmuyorsa pre-arm mesajını aynen oku. Örneğin RXLOSS alıcı sinyalini incelemeye yöneltir. Başka bir uyarıda aynı çözümü tekrarlama. Güvenlik denetimlerini kapatma.\nGPS verisinin hiç gelmemesiyle mesaj geldiği hâlde konumun kesinleşmemesi (fix yok) farklıdır. İlkinde bağlantı ve UART, ikincisinde anten görüşü ve alım kalitesi öne çıkar. Loiter’da büyüyen daireler varsa pusula yönü ve manyetik etkiyi de incele.\nOyunda ipucuyla en uyumlu nedeni seç. Aynı belirti başka koşullarda farklı bir arızadan kaynaklanabilir. Tabloda her vaka için güvenli ilk adımı bulabilirsin.',
       ['Arm edilmiyorsa ilk bilgi kaynağın?','Pre-arm mesajı','Kamera görüntüsü']],
      ['Bakım kaydı ve yeniden doğrulama',
       'Kayıtta tarih, araç ve pil kimliği, belirti, koşul, ölçüm, yapılan işlem, sorumlu ve doğrulama sonucu olsun. “Tamir edildi” yerine “Sol ön kolda çatlak görüldü, kol değişti, vida girişi ve motor yönü yeniden kontrol edildi” yaz.\nBir denemede tek değişkeni değiştir. Önce enerjisiz muayene, sonra uygun pervanesiz masa testi yap. Aynı koşulu ve ölçümü önceki kayıtla karşılaştır. Sorun sürüyorsa aracı kullanıma açma.\nUçuşla arıza arama. Gerekli doğrulamalar tamamlandıktan sonra yetkili sorumluyla kontrollü test ve kayıt incelemesi planla. Sonucu ve açık kalan işleri bir sonraki ekibe aktar.',
       ['Nedeni ayırmak için bir denemede kaç değişkeni değiştirirsin?','Bir','Hepsini']]
    ],
    table:{h:['Belirti','Olası neden','İlk kontrol ve çözüm'],r:D.droneFaults.map(row=>row.slice(0,3))},
    example:`const kayit = {
  arac: "Eğitim quad 01", belirti: "Titreşim",
  kosul: "Sert iniş sonrası", bulgu: "Pal ucunda çentik",
  islem: "Pervane değişimi", durum: "Kontrol bekliyor"
};
console.table(kayit);`,
    say:'İHA Bakım Onarım sertifikam var. Bir öğrenci “Motor çok ısınıyor” dediğinde önce denemeyi durdurur ve sistemi güvenli hâle getiririm. Pervaneleri söküp son değişikliği sorarım. Kol yenilendiyse vida derinliğini ve sürtmeyi kontrol ederim. Bulgu, işlem ve doğrulamayı ayrı ayrı kaydederim.',
    quiz:[
      ['Motor yönü testi nasıl yapılır?',['Pervaneler çıkarılarak','Elde tutup tam gazla','Güvenlik kilidini iptal ederek'],0,'Pervaneleri fiziksel olarak çıkar.'],
      ['5 Ah × 25C ne verir?',['125 A teorik etiket değeri','125 V','Kesin güvenli uçuş süresi'],0,'Gerçek sınırları ayrıca doğrula.'],
      ['Arm olmuyorsa ilk adım?',['Pre-arm hata mesajını okumak','Bütün kontrolleri kapatmak','Daha büyük pervane takmak'],0,'Hata mesajı teşhise yön verir.'],
      ['Konum tutarken daireler büyüyor ve yön gazla sapıyor. İlk şüphe?',['OSD yazı tipi','Manyetik parazit','Batarya kayışı'],1,'Pusulanın yönünü ve akım hatlarına yakınlığını incele.'],
      ['Şişmiş LiPo için hangi işlem uygundur?',['Depolama döngüsü','Düşük akımla şarj','Kullanımdan ayırıp yetkili atık birimine danışmak'],2,'Şişme hücre hasarına işaret edebilir.'],
      ['Sağlam standart 4S LiPo için yaklaşık depolama gerilimi?',['16,8 V','15,2 V','12 V'],1,'4 × 3,8 = 15,2 V. Hücreleri ayrıca izle.'],
      ['Sert inişten sonra titreşim başladı. Önce ne yaparsın?',['PID artırırım','Tekrar uçururum','Pervane ve gövdeyi enerjisiz incelerim'],2,'Darbe kaynaklı mekanik hasarı önce ele.'],
      ['GPS mesajı var fakat fix yok. Önce hangi bilgi yararlı?',['Antenin gökyüzü görüşü','Pervane adımı','Motor KV değeri'],0,'Alım koşulları yetersiz olabilir.']
    ],
    sources:[
      preflight,lipo,battery,
      ['Horizon Hobby · LiPo güvenlik talimatları (PDF)','https://www.horizonhobby.com/on/demandware.static/-/Sites-horizon-master/default/Manuals/TRI_LiPo_Battery_Safety_Sheet.pdf'],
      ['ArduPilot · Pusula ve dairesel sürüklenme',copter+'common-compass-setup-advanced.html'],
      ['ArduPilot · Kalkış öncesi uyarılar',copter+'common-prearm-safety-checks.html'],
      ['Betaflight · Arming engelleri',bf+'guides/current/Arming-Sequence-And-Safety'],
      ['Oscar Liang · Analog görüntü paraziti',oscar+'connect-vtx-fpv-camera/'],
      ['SHGM · İHA kayıt ve izin bilgileri','https://iha.shgm.gov.tr/']
    ]
  });
})(window.T3, window.T3Checks);
