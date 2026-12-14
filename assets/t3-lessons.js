// Başlangıç listesindeki her madde, aynı sıradaki ders kutusuna açılır.
(function (D) {
  'use strict';
  const catalog = 
[
['iha-mevzuat','Havacılık ve İHA','İHA mevzuatı ve uçuş güvenliği','SHGM: güncel sınıflar, kayıt, izinler, saha ve uçuş öncesi kontrol.'],
['goruntuleme-radyo','Havacılık ve İHA','Havadan görüntüleme ve radyo/haberleşme','SoleilSky Aralık 2024 sertifikaları, kamera, bağlantı, anten ve parazit.'],
['uavet','Havacılık ve İHA','UAVET / Erasmus+ ve koordinatörlük','AB projesi, Aralık 2025 bakım-onarım kursu, Mart 2026 çalıştay belgesi.'],
['simulasyon','Havacılık ve İHA','Simülasyon merkezi','ÇOMÜ koordinatörlüğü, donanım/yazılım kurulumu ve işletimi.'],
['ble-wifi','Gömülü sistemler','BLE ve Wi-Fi','GATT, roller, bağlantı güvenliği, HTTP ve MQTT.'],
['3d-baski','Gömülü sistemler','3D baskı','CAD, tolerans, slicer, malzeme, prototip ve kalite kontrol.'],
['mavlink-ros2','Gömülü sistemler','MAVLink ve ROS 2','Telemetri mesajı, topic/service, simülasyon ve görev katmanları.'],
['yapay-zeka','Yapay zekâ ve yazılım','ML, YOLO, RAG ve LLM ajanları','Binary Health eğitim süreci, Call.ai, IEEE Tıpta Yapay Zekâ 2025, Udemy ML.'],
['goruntu-isleme','Yapay zekâ ve yazılım','Görüntü işleme: Crossline ve YOLOX','Tespit, takip, çizgi geçişi, sayım ve değerlendirme.'],
['blockchain','Yapay zekâ ve yazılım','Blockchain ve akıllı sözleşme','Stellar/Soroban, Solana, Monad, Sui, Solidity, Rust, Move, Stellar Ambassador Türkiye, Rise In x Stellar (Haziran 2026).'],
['web','Yapay zekâ ve yazılım','Web geliştirme','Next.js, React, Node.js, Python, TypeScript, Supabase ve ilion7.web.'],
['sql','Yapay zekâ ve yazılım','SQL','AURA.AI otomasyonu, ilişkiler, JOIN, transaction, Udemy SQL.'],
['csharp','Yapay zekâ ve yazılım','C#','Dental Clinic System: nesneler, arayüz ve veri erişimi.'],
['ag-siber','Yapay zekâ ve yazılım','Ağ ve siber güvenlik','Cisco CyberOps Associate, CCNA ITN, Introduction to Cybersecurity, Akbank Siber Güvenlik.'],
['git-linux','Yapay zekâ ve yazılım','Git ve Linux','Sürüm kontrolü, terminal, izinler, Cisco Linux Unhatched.'],
['t3-vakfi','Deneyim ve mülakat','T3 Vakfı ve burs','Millî Teknoloji Hamlesi, Deneyap, TEKNOFEST ve atölyede mentörlük.']
];
  function add(id, lessons, columns, rows, lang, text, say, quiz, sources) {
    const [, group, title, desc] = catalog.find(row => row[0] === id);
    D.modules.push({ id, group, title, desc, status: 'ready',
      needs: lessons.map(step => step[0]), lessons, table: {h: columns, r: rows},
      code: {lang, text}, say, tool: id, quiz, sources });
  }
  const js = 'JavaScript · Tarayıcı konsolu veya Node.js';

  add('iha-mevzuat', [
    ['Sınıf ve kullanım amacı', 'Aracın azami kalkış ağırlığını, kullanım amacını, yeri ve zamanı yaz. SHGM sınıfı ile sportif, amatör veya ticari kullanım koşulları bu değerlendirmeye girer. İHA-0 ve İHA-1 sınıf adlarıdır. Eşikleri ezberden aktarma. SHGM’nin güncel mevzuatına bak ve yürürlükteki SHT-İHA metnini esas al.'],
    ['Araç, pilot ve uçuş izni', 'Üç ayrı soru sor. Araç için gerekli kayıt tamam mı? Pilotun belgesi, kaydı ve araca atanması uygun mu? Bu uçuş için izin veya koordinasyon gerekiyor mu? SoleilSky’da asistanlık sırasında aldığın İHA-0/1 pilot belgesi ilk ve son soruları tek başına yanıtlamaz.'],
    ['Harita ve geçici kısıtlamalar', 'Sahayı SHGM sisteminde konum, tarih ve faaliyet amacıyla incele. Hava sahasına dair süreli duyuruya NOTAM denir. İzin koşullarını, güncel duyuruları ve yerel kısıtları birlikte değerlendir. Özellikle havaalanı çevresinde varsayımla hareket etme. Başvuru makbuzu onay yerine geçmez.'],
    ['Saha brifingi ve mahremiyet', 'Önce alanı yaya olarak gözden geçir. İnsanların girebileceği yönleri, engelleri ve güvenli bekleme noktasını belirle. Hava koşullarını, görüşü ve ekip rollerini değerlendir. Sorumlu kişiyi ve dur işaretini herkes kendi cümlesiyle tekrarlasın. Çekimde gereksiz kişi ve plaka görüntülerini önle.'],
    ['Devam mı, erteleme mi?', 'İzin durumu belirsizse veya saha koşulları değiştiyse uygulamayı ertele. Sorumlu eğitmene bildir ve aynı hedefi simülatörde çalış. Örneğin bir katılımcı belirlenen alanı geçtiğinde neden ara verildiğini öğrenciden açıklamasını iste. Olayı ve alınan önlemi kaydet.']
  ], ['Kontrol', 'Aranacak bilgi', 'Eksikse'], [
    ['Araç ve pilot','Kayıt, sınıf, uygun belge','SHGM kaydını incele'],
    ['Yer ve zaman','Harita, duyuru, gerekli izin','Sorumluya bildir ve bekle'],
    ['Saha','Sınır, görüş, hava ve katılımcılar','Uygulamayı ertele']
  ], js, `const kontrol = { kayıt: true, izinDurumu: false, saha: true };
const eksik = Object.keys(kontrol).filter(k => !kontrol[k]);
console.log(eksik.length ? "Ertele → " + eksik.join(", ")
  : "Son kararı yetkili sorumlu verir");`,
  'SoleilSky’da İHA-0/1 eğitimlerinde teoriye, uygulamalı uçuşa ve güvenlik brifingine destek verdim. Pilotu, aracı ve o günkü saha koşullarını ayrı kontrol ederim. Belirsizlikte dersi simülatöre taşırım.', [
    ['Pilot belgesi tek başına neyi gösterir?', ['Her yerde uçulabileceğini','İlgili pilot yeterliğini','Saha rezervasyonunu'],1,'Konum, amaç ve izin gereklilikleri ayrıca incelenir.'],
    ['Başvuru alındı mesajı geldi. Ne yaparsın?', ['İzin sonucunu beklerim','Kalkış yaparım','Kayıtları silerim'],0,'Başvurunun alınması gerekli onayın çıktığını göstermez.'],
    ['NOTAM neye yardımcı olur?', ['Kamera seçimine','Pil ölçümüne','Hava sahasındaki güncel değişiklikleri görmeye'],2,'Yer ve zamanla ilişkili havacılık duyurularını kontrol edersin.'],
    ['Seyirci alana girdi. İlk tepki?', ['Çekimi hızlandır','Uygulamayı durdur ve sorumluyu haberdar et','Ders sonunda uyar'],1,'Değişen saha koşulu yeniden değerlendirme gerektirir.']
  ], [['SHGM · Güncel mevzuata bak','https://ihatakip.shgm.gov.tr/public/sht-iha-talimat'],['SHGM · Bireysel işlemler','https://iha.shgm.gov.tr/public/bireysel-islemler']]);

  add('goruntuleme-radyo', [
    ['Pozlamayı üç ayarla oku', 'Enstantane sensörün ışık aldığı süredir. 1/500 saniye, 1/100’e göre beşte bir süreyle hareket izini azaltır ama aynı diyaframda daha az ışık toplar. Diyafram açıklığı ışığı ve alan derinliğini etkiler. ISO ayarı görüntünün parlaklığını etkiler, yüksek ayarda gürültü daha görünür olabilir. Bazı kameralarda diyafram sabittir.'],
    ['Kare hızı, titreşim ve gimbal', 'FPS bir saniyedeki kare sayısıdır. 30 FPS’de kareler yaklaşık 33 ms arayla başlar. Her kare bunun yalnızca bir kısmında pozlanabilir. Gimbal kameranın yönünü dengeler. Hareket bulanıklığı devam ederse tek kareleri incele. Satırları sırayla okuyan sensörlerde titreşim dalgalı bir görüntü oluşturabilir.'],
    ['GSD ile yerdeki ayrıntıyı tahmin et', 'GSD bir pikselin yerde karşılık geldiği uzunluktur. Düz zemine dik bakan kamerada görüntü genişliği yaklaşık yerden yükseklik × sensör genişliği / gerçek odak uzaklığıdır. Bunu yatay piksel sayısına böl. 40 m × 12 mm / 8 mm = 60 m. 4000 pikselde 1,5 cm/piksel çıkar. Bu, konum doğruluğu veya tespit garantisi vermez.'],
    ['Kumanda, telemetri ve video', 'Kumanda pilotun girdisini taşır. Telemetri pil durumu gibi ölçümleri geri bildirir. Video çok daha fazla veri taşıyabilir. Aynı fiziksel bağlantıyı paylaşabilirler. Donan görüntü tek başına hangi veri akışının koptuğunu göstermez. Gecikme, olay ile ekrandaki görüntü arasındaki süredir.'],
    ['Anten, parazit ve sinyal kalitesi', 'Engeller, yansıma, anten yönü ve diğer vericiler alımı etkiler. RSSI alınan sinyal düzeyini, SNR sinyalin gürültüye oranını ifade eder. −60 dBm, −80 dBm’den daha güçlüdür. Kalite için paket kaybı ve gecikmeyi de incele. Bağlantı sorunu varsa saha prosedürünü ve yetkili eğitmenin talimatını izle.']
  ], ['Belirti','Olası etken','Karşılaştırma'],[
    ['Tek karede iz','Uzun pozlama','Aynı ışıkta iki enstantane'],
    ['Dalgalı kenarlar','Titreşim ve satır okuma','Sabit kamerayla örnek'],
    ['Akışta takılma','Kayıp, gecikme veya kodlama','Yerel kayıt ve canlı görüntü']
  ], js, `function gsdCm(yukseklikM, sensorMm, odakMm, piksel) {
  return 100 * yukseklikM * sensorMm / (odakMm * piksel);
}
console.log(gsdCm(40, 12, 8, 4000)); // 1.5 cm/piksel`,
  'Aralık 2024’te SoleilSky’da Havadan Görüntüleme Teknikleri ile Radyo ve Haberleşme eğitimlerini aldım. Bir öğrenci görüntünün bozuk olduğunu söylerse önce kaydedilen kareyle canlı yayını karşılaştırırım. Böylece kamerayla bağlantıyı ayrı inceleyebiliriz.', [
    ['1/100’den 1/500’e geçince poz süresi ne olur?', ['Beşte bire iner','Beş katına çıkar','FPS ile sabit kalır'],0,'1/500 saniye 2 ms, 1/100 saniye 10 ms sürer.'],
    ['Diğer değerler sabitken yükseklik iki katına çıkarsa GSD?', ['Yarıya iner','İki katına çıkar','Değişmez'],1,'Aynı sayıda piksel iki kat geniş alanı örnekler.'],
    ['Pil yüzdesi hangi akışa örnektir?', ['Video','Kamera sabitleme','Telemetri'],2,'Telemetri ölçümleri iletir.'],
    ['Yüksek RSSI neden yeterli olmayabilir?', ['Gürültü de yüksek olabilir','RSSI kare sayısıdır','Gecikme mutlaka sıfırdır'],0,'Sinyal gücü tek başına sinyalin gürültüden ne kadar ayırt edilebildiğini söylemez.']
  ], [['PIX4D · GSD hesabı','https://support.pix4d.com/hc/en-us/articles/202557469'],['Nikon · Pozlama süresi','https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/understanding-shutter-speed']]);

  add('uavet', [
    ['Mesleki eğitimde ortaklık', 'Erasmus+ Avrupa Birliği’nin eğitim, gençlik ve spor programıdır. KA220-VET mesleki eğitimde iş birliği ortaklıklarını ifade eder. UAVET, elektromekanik teknisyenlerinin İHA bakım ve onarım becerilerini geliştirmeye odaklanır. Bir ihtiyaçtan eğitim içeriğine, deneme kursuna ve geri bildirime uzanan süreci düşün.'],
    ['Kurum ve kişisel görev', 'ÇOMÜ’nün duyurusunda koordinatör kurum Balıkesir Üniversitesi, ortaklardan biri Çanakkale Onsekiz Mart Üniversitesidir. Kendi proje koordinatörlüğünü anlatırken hangi ekiple çalıştığını ve neyin takibini yaptığını söyle. Kurumsal bütçe ve imza yetkileri hakkında görev unvanından çıkarım yapma.'],
    ['Çıktıyı tanımla ve işi böl', 'Örnek hedef, öğrencinin örnek bir bakım formunda eksik kayıtları bulması olsun. Eğitimci örnek formu hazırlar, ekip bir oturum planlar, katılımcı formu uygular. Her işin bir sorumlusu, son tarihi ve kabul ölçütü bulunur. Örneğin eksik üç alanı işaretlenmiş form teslim edildiğinde uygulama tamamlanır.'],
    ['Gecikmeyi ve bağımlılığı yönet', 'Form ulaşmadan uygulama başlayamıyorsa iki iş bağımlıdır. Teslimi beklerken salon ve katılım listesini hazırlamak mümkündür. Gecikme olursa önce engeli öğren, alternatif zamanı sorumluyla belirle ve etkilenenlere güncel planı tek kanaldan ilet. Kararı kısa bir toplantı kaydıyla sakla.'],
    ['Pilot kurs, çalıştay ve değerlendirme', 'Pilot kurs burada bir eğitim programının denemesidir. Aralık 2025 İHA Bakım ve Onarım pilot kursu sertifikan ile Mart 2026 çalıştay teşekkür belgen farklı katkıları gösterir. Eğitimde etkiyi ölçmek için ön ve son uygulamadaki doğru form sayısını karşılaştır. Kursa katılım ve kazanım için ayrı göstergeler kullan.']
  ],['Örnek iş','Teslim kanıtı','Sorumlu rol'],[
    ['İçerik hazırlığı','Sürüm numaralı form','Eğitimci'],['Oturum planı','Saat ve katılımcı teyidi','Koordinasyon'],['Değerlendirme','Anonim kazanım özeti','Ölçme ekibi']
  ],js,`const isler = [
  {ad: "Örnek form", bitti: true},
  {ad: "Pilot uygulama", bitti: false},
  {ad: "Geri bildirim", bitti: false}
];
console.log(isler.find(is => !is.bitti)?.ad ?? "Tamamlandı");`,
  'UAVET’te proje koordinatörlüğü yaptım ve İHA Bakım ve Onarım pilot kursunu tamamladım. Eğitim planlarken önce katılımcının sonunda ne yapabilmesini istediğimizi sorarım. Görevleri ve teslimleri bu hedefe göre takip ederim.', [
    ['UAVET hangi ihtiyaca odaklanıyor?', ['Ticari uçuş iznine','İHA bakım ve onarım becerilerine','Yolcu taşımacılığına'],1,'Mesleki hedef elektromekanik teknisyenlerinin becerilerini geliştirmektir.'],
    ['Koordinatör kurum hangisi?', ['Balıkesir Üniversitesi','SoleilSky','ÇOMÜ Havacılık Kulübü'],0,'ÇOMÜ projede ortak olarak yer alır.'],
    ['Mart 2026 belgesi neyle ilgili?', ['Pilot lisansı','Kurs sınavı','Çalıştay katkısı'],2,'Pilot kurs sertifikası Aralık 2025, çalıştay teşekkürü Mart 2026 tarihli.'],
    ['Kazanım için en güçlü ölçüm hangisi?', ['Davet sayısı','Aynı beceride ön ve son uygulama','Toplantı süresi'],1,'Benzer ölçütlerle iki performansı karşılaştırmak öğrenme hakkında bilgi verir.']
  ],[['ÇOMÜ · UAVET eğitim programı','https://comu.edu.tr/haber-23997.html']]);

  add('simulasyon', [
    ['Eğitim hedefinden istasyona', 'Bir simülatör fiziksel bir sistemin davranışını yazılımla taklit eder. Örnek hedef, öğrencinin sanal araçta yatış ve yön dönüşünü ayırt etmesi olsun. Kumanda girdi üretir, simülasyon motoru modeli hesaplar, ekran ve göstergeler sonucu öğrenciye gösterir. Bu zincir sorun arama sıranı da belirler.'],
    ['Donanımı tanıt ve kalibre et', 'Güç, ekran, bağlantılar ve denetleyicinin işletim sisteminde göründüğünü kontrol et. Cihazın giriş ekranında her ekseni ayrı hareket ettir. Merkezi ve uçları kaydet, doğru işleve ata, yönünü kontrol et. Küçük merkez titreşimleri için ölü bölge kullanılır. Çok geniş ölü bölge ince hareketleri kaybettirir.'],
    ['Yazılım ve senaryo kurulumu', 'Uyumlu sürücü ve simülatör sürümünü, örnek araç modelini ve giriş profilini seç. Bilinen bir sahneyi açıp tüm eksenleri kontrol et. Örnek profili yedekle. Tek istasyonda doğrulanan ayarı diğerlerine uygula. Bu genel akışı anlatırken kullandığın gerçek kurulumdan örnek ver.'],
    ['SITL ve HITL ayrımı', 'SITL’de kontrol yazılımı bilgisayarda, sanal sensör ve araç modeliyle çalışır. HITL’de gerçek kontrol donanımı simüle edilen çevrimde yer alır. Öğrenciye önce sanal ortamda aynı koşulları yeniden üretmenin yararını göster. Gerçek sahadaki gecikme ve çevre etkileri modelde eksik kalabilir.'],
    ['Performansı ölç ve dersi kapat', '60 FPS’de bir karenin ortalama süresi yaklaşık 16,7 ms, 30 FPS’de 33,3 ms’dir. Uçtan uca gecikmeye giriş, hesaplama ve ekran da eklenir. Takılma varsa aynı sahnede tek grafik ayarını değiştirip süreleri karşılaştır. Oturum sonunda profili geri yükle ve öğrenciden ilk denemeyle son denemeyi karşılaştırmasını iste.']
  ],['Belirti','Önce bak','Sonraki kontrol'],[
    ['Girdi yok','İşletim sistemi cihaz listesi','Sürücü ve profil'],['Merkez kayıyor','Ham eksen değeri','Kalibrasyon ve ölü bölge'],['Görüntü takılıyor','Kare süresi','Grafik yükü ve arka plan']
  ],js,`function eksen(ham, merkez, aralik, oluBolge) {
  const x = Math.max(-1, Math.min(1, (ham - merkez) / aralik));
  return Math.abs(x) <= oluBolge ? 0 :
    Math.sign(x) * (Math.abs(x) - oluBolge) / (1 - oluBolge);
}
console.log(eksen(510, 500, 500, 0.05)); // 0`,
  'ÇOMÜ Simülasyon Merkezi’nde koordinatör olarak eğitimlerde donanım ve yazılımın kurulumuyla ve işletimiyle ilgilendim. Bir öğrenci kumanda çalışmıyor dediğinde önce ham girdiyi, ardından profil eşlemesini ve sanal aracın tepkisini incelerim.',[
    ['Cihaz işletim sisteminde görünmüyor. İlk katman?', ['Grafik kalitesi','Bağlantı ve sürücü','Hava modeli'],1,'Eksen atayabilmek için giriş cihazının tanınması gerekir.'],
    ['Gereğinden büyük ölü bölgenin etkisi?', ['Küçük hareketleri gizler','Ekranı hızlandırır','Gecikmeyi yok eder'],0,'Merkez çevresindeki daha çok girdi sıfıra çevrilir.'],
    ['Gerçek kontrol kartı hangi çevrimde yer alır?', ['SITL','Video kaydı','HITL'],2,'HITL donanımı modelle aynı çevrime alır.'],
    ['50 FPS’de ortalama kare süresi?', ['50 ms','20 ms','5 ms'],1,'1000 ms / 50 = 20 ms. Bu değer toplam gecikmenin sadece bir parçasıdır.']
  ],[['PX4 · Simülasyon türleri','https://docs.px4.io/main/en/simulation/'],['ÇOMÜ · UAVET simülasyon laboratuvarı','https://www.comu.edu.tr/duyuru-22782.html']]);

  add('ble-wifi', [
    ['Bağlantı kuran ve veri sunan cihaz', 'BLE, kısa ve seyrek veri aktarımlarında güç tüketimini azaltmaya uygundur. Örneğin bir ESP32 çevre birimi (peripheral) olarak varlığını duyurur, telefon merkez (central) olarak tarar ve bağlantıyı başlatır. Bunlar bağlantı rolleridir. Veri sunan GATT sunucusu ve hizmeti kullanan istemci rolleri ayrıca belirlenir.'],
    ['GATT ağacını oku', 'Cihazın servisleri vardır. Her servis değer taşıyan karakteristikleri gruplar. UUID, servis ya da karakteristik türünü tanımlar. Örneğin Battery Service 0x180F altında Battery Level 0x2A19 bulunur. 83 değeri yüzde 83 olarak yorumlanır. Tanımlayıcılar özellik ve yapılandırma bilgisi taşır.'],
    ['Read, write ve notify', 'Read ile istemci mevcut değeri ister. Write ile yazma izni olan alana değer gönderir. Notify destekleniyorsa istemci bildirimleri açabilir, sunucu değişiklikleri yollar. Indicate ayrıca protokol düzeyinde onay alır. Bağlantı yenilendiğinde abonelik durumunu kontrol et.'],
    ['Wi-Fi, HTTP ve MQTT', 'Station modunda kart bir erişim noktasına katılır. SoftAP modunda kendi ağını sunar. HTTP’de istemci bir kaynak ister ve yanıt alır. MQTT’de yayıncı bir konuya veri gönderir, aracı sunucu bunu abonelere dağıtır. Örneğin çok sayıda ekranın sensör verisini izlemesi için yayın ve abonelik pratiktir.'],
    ['InterKey için karar ve güvenlik', 'Kısa mesafeden telefona durum bilgisi vermek için BLE, yerel ağda yüksek hacimli aktarım için Wi-Fi düşünülebilir. Kart varyantının desteğini kontrol et. Eşleştirme anahtar oluşturabilir, bonding anahtarları saklar. Hassas yazmalarda cihaz kimliği ve yetki kontrolü yap. Ağda TLS kullan, kopuşta eski değeri güncel gibi gösterme.']
  ],['İhtiyaç','Yöntem','Sınır'],[
    ['Bir kez pil oku','GATT Read','Sadece o anki değer'],['Değişince bildir','GATT Notify','Abonelik gerekir'],['Tek HTTP yanıtı','GET /durum','Bağlantı ve yetki gerekir'],['Birden çok alıcı','MQTT konu aboneliği','Aracıya erişim gerekir']
  ],js,`const pil = { servis: "180F", uuid: "2A19", deger: 83 };
const aboneler = new Set();
aboneler.add(yuzde => console.log("Telefon", yuzde + "%"));
function guncelle(yeni) {
  if (yeni === pil.deger) return;
  pil.deger = yeni;
  aboneler.forEach(bildir => bildir(yeni));
}
guncelle(83);
guncelle(82); // Abonelik benzetimi, donanım gerekmez`,
  'InterKey’in kurucusu ve proje lideriyim. ESP32 tabanlı gidon örneğinde telefona kısa durum bilgisi ileteceksem BLE bildirimlerini değerlendiririm. Seçimi veri miktarı, enerji ve bağlantı kesildiğinde beklenen davranışa göre yaparım.',[
    ['Bağlantıyı hangi GAP rolü başlatır?',['Peripheral','Central','Karakteristik'],1,'Çevre birimi duyuru yapar, merkez bağlantıyı başlatır.'],
    ['Pil yüzdesi nerede tutulur?',['Karakteristik değerinde','Servis UUID’sinde','Wi-Fi adında'],0,'UUID türü tanımlar. Durumu taşıyan alan değerdir.'],
    ['Abonelerin değişimi alması için hangisi uygun?',['Sürekli tarama','SoftAP','Notify'],2,'İzin ve abonelik varsa sunucu güncel değeri iletir.'],
    ['MQTT aracısı ne yapar?',['ADC ölçer','Yayınları ilgili abonelere dağıtır','Pili kalibre eder'],1,'Yayıncı ile aboneleri konular üzerinden bağlar.']
  ],[['Espressif · BLE veri alışverişi','https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-guides/ble/get-started/ble-data-exchange.html']]);

  add('3d-baski', [
    ['İhtiyacı CAD ölçüsüne çevir', 'Bir sensör kutusu için kartın enini, boyunu, yüksekliğini ve bağlantı girişlerini ölç. Kapağın hangi yönde açılacağını çiz. CAD yazılımında ölçüleri parametre yap. Bir kabloyu çıkarmak için gerekli hareket alanını da katı modelde boş bırak. İlk denemede yalnızca kritik köşeyi basarak malzeme ve zaman kazan.'],
    ['FDM ve malzeme', 'FDM/FFF yazıcı, termoplastik filamenti ısıtıp çizgiler halinde katman katman bırakır. PLA kolay bir ilk prototip malzemesidir ancak sıcakta biçim değiştirebilir. PETG çoğu uygulamada daha tok davranır. Üretici profilini ve havalandırma talimatlarını izle. Sıcak uç ve hareketli parçalara dokunma.'],
    ['Dilimleme ve baskı yönü', 'STL üçgen yüzey taşır, içe aktarırken ölçeği kontrol et. 3MF birim ve ek proje bilgisi taşıyabilir. Dilimleyici modeli katmanlara ve yazıcı komutlarına (G-code) çevirir. Katman yüksekliği yüzey ayrıntısını ve süreyi, duvarlar ve dolgu dayanımı etkiler. Katmanlar arası ayrılmayı ve boşta kalan çıkıntılar için destek ihtiyacını düşünerek yön seç.'],
    ['Geçme boşluğu ve tolerans', '10 mm çaplı pime her yanda 0,15 mm tasarım boşluğu verirsen delik 10,30 mm olur. Tolerans, üretilen ölçüde kabul edilen sapmadır. Delik 0,10 mm dar ve pim 0,10 mm geniş çıkarsa çapta 0,10 mm boşluk kalır. Sabit bir payı her yazıcıya uygulamak yerine farklı delikler içeren numune basıp ölç.'],
    ['İlk katmandan ölçü kontrolüne', 'İlk katman tutunmuyorsa temizliği, tabla ayarını ve nozul mesafesini üretici kılavuzuna göre incele. Köşe kalkmasında soğuma farklarını, ipliklenmede nem ve geri çekme ayarını değerlendir. Aynı anda tek değişkeni değiştir. Soğuyan parçayı kumpasla birkaç yönden ölç ve CAD ölçüsüyle karşılaştır.']
  ],['Belirti','Olası etken','Küçük deney'],[
    ['Kapak girmiyor','Ölçü sapması','Boşluk numunesi bas'],['Katman ayrılıyor','Baskı yönü veya zayıf bağ','Yönü değiştirip karşılaştır'],['Köşe kalkıyor','Düzensiz soğuma','İlk katmanı gözle']
  ],js,`const pim = 10, yanPay = 0.15, sapma = 0.10;
const delik = pim + 2 * yanPay;
const enDar = (delik - sapma) - (pim + sapma);
console.log(delik.toFixed(2), enDar.toFixed(2)); // mm`,
  'InterKey gibi bir projede kart muhafazasını anlatırken önce konektör ve kapak ölçülerini çizerim. Tüm gövdeyi basmadan geçme numunesiyle boşluğu denerim. Güvenlik açısından kritik bir kullanım için ayrıca mühendislik testi gerekir.',[
    ['Dilimleyici hangi işi yapar?',['Filamenti ölçer','Modeli katman ve hareket komutlarına dönüştürür','Parçayı tarar'],1,'Yazıcıya uygun araç yolunu ve komutları hesaplar.'],
    ['8 mm pim, her yanda 0,2 mm boşluk. Delik çapı?', ['8,4 mm','8,2 mm','7,6 mm'],0,'Çapa iki yandaki boşluk eklenir.'],
    ['Tolerans hangi büyüklüktür?',['Baskı süresi','Nozul sıcaklığı','Kabul edilebilir ölçü sapması'],2,'Tasarım boşluğu ve üretim sapması ayrı hesaplanır.'],
    ['Baskı yönü neden önemlidir?',['Rengi değiştirir','Katman bağları yük yönünden etkilenir','Ölçüm gereğini kaldırır'],1,'Parça katmanlar arasından daha kolay ayrılabilir.']
  ],[['Prusa · Baskıya uygun modelleme','https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135']]);

  add('mavlink-ros2', [
    ['İki iletişim katmanı', 'MAVLink, araç bileşenleri ve yer istasyonu arasında kullanılan bir mesaj protokolüdür. Seri hat veya UDP üzerinden taşınabilir. ROS 2 robot yazılımlarının birbirine veri ve görev aktarmasına yarayan araçlar sunar. Bir köprü, örneğin simülatörün MAVLink verisini ROS 2 mesajına dönüştürebilir.'],
    ['Bir paketi anlamlandır', 'Sistem ve bileşen kimlikleri göndereni, mesaj kimliği yükün nasıl çözüleceğini belirtir. Sıra numarası kayıp incelemesine, sağlama toplamı iletim hatalarını fark etmeye yardım eder. HEARTBEAT bileşenin varlığını ve bazı durum bilgilerini duyurur. Her sensörün sağlıklı olduğunu kanıtlamaz.'],
    ['Düğüm ve topic', 'ROS 2’de düğüm bir işi üstlenen yazılım birimidir. Yayıncı isimli bir konuda (topic) belirli türde mesaj üretir. Abone uygun tür ve uyumlu hizmet kalitesi (QoS) ile bu akışı alır. Kamera gibi hızlı akışlarda yeni veriye öncelik verilebilir. Eski örnekleri tarih damgasıyla ayırt et.'],
    ['Service ve action', 'Tek seferlik, kısa bir istek ve yanıt için service seç. Örneğin etkin simülasyon profilinin adını sor. Uzun süren ve ilerlemesi izlenip iptal edilebilen bir iş için action uygundur. Kayıtlı bir senaryonun yeniden oynatılmasında tamamlanma yüzdesini geri bildirim olarak gösterebilirsin.'],
    ['Köprüde birim ve zaman', 'Sanal kayıttaki GLOBAL_POSITION_INT.relative_alt alanı milimetre cinsindedir. Eve göre 12500 mm, 12,5 m eder. Bu değeri deniz seviyesine göre yükseklik gibi etiketleme. Koordinat çerçevesi, birim, referans ve son örneğin yaşını birlikte kontrol et. Simülasyonda eksik paket ve gecikme durumlarını da dene.']
  ],['Örnek','Tercih','Neden'],[
    ['Bileşen duyurusu','MAVLink HEARTBEAT','Düzenli durum bilgisi'],['Ölçüm akışı','ROS 2 topic','Çok aboneli yayın'],['Profil sorgusu','Service','Tek yanıt'],['Kayıt oynatma','Action','İlerleme ve iptal']
  ],'Python 3 · Çevrimdışı mesaj dönüşümü',`paket = {"relative_alt": 12500, "zaman_ms": 2100}
simdi_ms = 2250
mesaj = {"eve_gore_m": paket["relative_alt"] / 1000,
         "yas_ms": simdi_ms - paket["zaman_ms"]}
print(mesaj)  # 12.5 m, 150 ms`,
  'NeuralAir gibi bir ağ fikrini açıklarken önce örnek bir sanal araçtan gelen ölçümü ele alırım. MAVLink mesajını okuyup birimini dönüştürür, ROS 2 tarafında ölçümü dinleyecek düğümlere bir konu üzerinden dağıtmayı örneklerim.',[
    ['HEARTBEAT neyi bildirir?', ['Bileşenin varlığını ve durumunu','Her algılayıcının kusursuzluğunu','Görüntü çözünürlüğünü'],0,'Düzenli kalp atışı bileşeni keşfetmeye ve bağlantıyı izlemeye yarar.'],
    ['Kesintisiz sıcaklık yayını için?', ['Service','Topic','Action'],1,'Bir ölçüm akışını birden fazla abone dinleyebilir.'],
    ['İptal ve ilerleme istenen uzun görev?', ['UUID','Service','Action'],2,'Action hedef, geri bildirim ve sonuç içerir.'],
    ['3500 mm kaç metre?', ['35','3,5','0,35'],1,'Milimetreden metreye geçerken 1000’e böl.']
  ],[['MAVLink · HEARTBEAT','https://mavlink.io/en/services/heartbeat.html'],['MAVLink · Mesaj alanları','https://mavlink.io/en/messages/common.html#GLOBAL_POSITION_INT'],['ROS 2 · İletişim türleri','https://docs.ros.org/en/jazzy/Concepts/Basic/About-Interfaces.html']]);

  add('yapay-zeka', [
    ['Örnek, özellik, etiket ve model', 'Makine öğrenmesinde bir model, örnek girdilerden bir çıktı tahmin etmeyi öğrenir. Bir fotoğraf girdi, fotoğraftaki nesne türü etiket olabilir. Sınıflandırma bir kategori, regresyon sürekli bir sayı üretir. YOLO ailesi gibi nesne algılayıcılar aynı görüntüde birden fazla konum ve sınıf tahmin edebilir.'],
    ['Veriyi önce böl', 'Eğitim kümesi ağırlıkları öğrenmek, doğrulama kümesi ayarları seçmek, bağımsız test kümesi son değerlendirme içindir. Aynı kişiye ait kayıtlar kümelere dağılırsa model kişiyi tanıyabilir. Kişi bazında ayır. Ölçekleme gibi veriden öğrenilen dönüşümleri eğitimde uydur ve diğer kümelere aynı şekilde uygula. Veri artırmayı ayırdıktan sonra eğitim tarafında yap.'],
    ['Bir eğitim adımını izle', 'Bir mini yığın (batch) örneği modele ver. Tahmin ile etiket arasındaki farkı kayıp fonksiyonuyla ölç. Geri yayılım ağırlıkların kaybı nasıl etkilediğini hesaplar. Optimizasyon algoritması öğrenme oranıyla adım atar. Eğitim kümesini bir kere dolaşmak bir epoch eder. Eğitim kaybı düşerken doğrulama kaybı yükseliyorsa aşırı öğrenme ihtimalini incele.'],
    ['Hata türüne göre metrik seç', 'Gerçek pozitifi yakalarsan TP, negatife pozitif dersen FP, pozitifi kaçırırsan FN elde edersin. Precision = TP / (TP + FP), recall = TP / (TP + FN). F1 = 2TP / (2TP + FP + FN). 100 kayıtta yalnız 5 pozitif varsa hep negatif diyen modelin doğruluğu %95, recall değeri sıfırdır. Eşiği doğrulama kümesinde seç.'],
    ['Binary Health’i anlat', '“Takımın modelini ben eğittim. TEKNOFEST 2026 Sağlıkta Yapay Zekâ finalinde 16. olduk.” Takip sorusuna girdi ve hedefle başla, sonra veri ayrımını, eğitim döngüsünü ve bir hata örneğini açıkla. Aşağıdaki sayılar ders örneğidir. Yarışma sırası ile model metriği farklı şeyler ölçer. IEEE Tıpta Yapay Zekâ 2025 katılımını ve Udemy Data Science/ML eğitimini öğrenme geçmişine ekle.'],
    ['LLM ve RAG', 'Büyük dil modeli, bağlamdan sonraki metin birimlerinin olasılıklarını tahmin eder. RAG’de belgeleri parçalara ayırır, içerikleri vektörlerle temsil edip ilgili parçaları arar ve modele soruyla birlikte verirsin. Bir ders sorusunda önce ilgili sayfayı bul, üretilen cevabı o sayfayla karşılaştır. Yanlış belge getirilirse model akıcı ama hatalı yanıt verebilir.'],
    ['Ajan ve sesli asistan', 'Bir ajan, hedef için araç seçip sonucuna göre sonraki adımı belirleyebilir. Call.ai gibi bir sesli asistanı düşün. Ses metne çevrilir, istek yorumlanır, gerekirse izinli bir kaynaktan bilgi okunur, yanıt seslendirilir. Belirsizlikte soru sor, etkili işlemlerde kullanıcı onayı al ve araç çağrısı sayısını sınırla.']
  ],['Gözlem','Olası neden','İlk deney'],[
    ['Eğitim iyi, doğrulama zayıf','Aşırı öğrenme','Erken durdurmayı dene'],['Yüksek doğruluk, düşük recall','Dengesiz sınıflar','Hata matrisini incele'],['RAG kaynağı ilgisiz','Arama hatası','Getirilen ilk parçaları kontrol et']
  ],'Python 3 · Örnek hata matrisi',`tp, fp, fn = 8, 2, 4
def oran(a, b):
    return round(a/b, 3) if b else None
print("Precision", oran(tp, tp+fp))
print("Recall", oran(tp, tp+fn))
print("F1", oran(2*tp, 2*tp+fp+fn))`,
  'Binary Health’te takımın modelini ben eğittim. Finalde 16. olduk. Modeli değerlendirirken iki soruyu ayırırım. Pozitif dediğim örneklerin kaçı doğru ve gerçek pozitiflerin kaçını yakaladım? Bu iki soru farklı hataları görmemi sağlar.',[
    ['Aynı kişinin iki kaydını ayırırken ne yaparsın?',['Kişiyi tek kümede tutarım','Birini teste diğerini eğitime koyarım','İkisini her kümeye kopyalarım'],0,'Bağımlı örneklerin paylaşılması test sonucunu yapay olarak yükseltebilir.'],
    ['8 TP ve 2 FP için precision?', ['%20','%80','%100'],1,'Pozitif tahminlerin 8 / 10 kadarı doğru.'],
    ['Öğrenme oranını hangi kümeyle seçersin?',['Son test','Canlı kullanıcılar','Doğrulama'],2,'Testi ayar seçiminde kullanırsan bağımsız ölçüm niteliğini zayıflatırsın.'],
    ['RAG’de cevap üretilmeden önce ne yapılır?', ['İlgili metinler getirilir','Ağırlıklar her soruda sıfırlanır','Mikrofon açılır'],0,'Belge araması modele soruyla ilgili bağlam sağlar.'],
    ['Ajanın bir kayıt değiştirmesi isteniyor. Öncelik?', ['Her aracı açık tutmak','Yetkiyi ve kullanıcı onayını kontrol etmek','Yanıtı uzatmak'],1,'Modelin önerisi tek başına işlem yetkisi sağlamaz.']
  ],[['scikit-learn · Veri sızıntısı','https://scikit-learn.org/stable/common_pitfalls.html'],['Precision, recall ve F1','https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_recall_fscore_support.html'],['Lewis ve ark. · RAG','https://arxiv.org/abs/2005.11401']]);

  add('goruntu-isleme', [
    ['Videodan modele', 'Video zaman sırasındaki karelerden oluşur. Her kare yükseklik, genişlik ve renk kanallarına sahip bir sayı dizisidir. Modelin beklediği renk sırasını ve giriş boyutunu kontrol et. Oranı koruyarak küçültüp kenarlara dolgu eklediysen tahmin kutularını kaynak görüntüye taşırken önce dolguyu, sonra ölçek farkını geri al.'],
    ['YOLOX ve kutu seçimi', 'YOLOX önceden tanımlı çapa kutularına ihtiyaç duymayan bir nesne algılayıcıdır. Tespit sonucunda kutu, sınıf ve güven puanı elde edersin. Güven eşiği çok yüksekse uzaktaki araçlar elenebilir. Aynı sınıftaki tekrarlı kutular için NMS, daha yüksek puanlı kutuyu tutup onunla fazla örtüşenleri bastırabilir.'],
    ['IoU ile örtüşme', 'İki kutunun kesişim alanını birleşim alanına böl. İkisinin de alanı 100 ve ortak alan 50 ise birleşim 100 + 100 − 50 = 150, IoU yaklaşık 0,33 olur. IoU eşleştirmede bir ipucudur. Yan yana araçlar birbirini örttüğünde yalnızca örtüşmeye bakmak kimlik değişimine yol açabilir.'],
    ['Takip kimliği ve yönlü geçiş', 'Takipçi ardışık karelerdeki tespitleri hareket ve konum bilgisiyle eşleyip geçici bir ID verir. Tek yönlü sayım örneğinde kutunun alt orta noktasını izle. Son bilinen taraf soldaysa ve yeni nokta sağdaysa ID’yi sayılmış kümeye ekle. Tam çizgideyken son tarafı koru. Titreşim için çizgi etrafında küçük bir tampon kullanabilirsin.'],
    ['Crossline’da sonucu denetle', 'Bir oyun turu için kamera, zaman aralığı ve yönü sabitle. Manuel sayım ile otomatik sayımı aynı kesitte karşılaştır. Kopan yayın, kapanan görüş veya değişen ID varsa sonucu işaretle. Solana’ya bir sonuç kaydetmek kamera ölçümünün doğru olduğunu tek başına göstermez. Görüntüden çıkan sayının güvenilirliği ayrıca sınanır.']
  ],['Kare','Takip 7 için x','Çizgi 50, soldan sağa'],[
    ['1','45','Sol tarafı kaydet'],['2','50','Bekle'],['3','54','Bir kez say'],['4','61','Tekrar sayma']
  ],'Python 3 · Tek turda benzersiz araçlar',`son, sayilan = {}, set()
for kimlik, x in [(7,45),(7,50),(7,54),(7,61),(8,64)]:
    if x == 50:
        continue
    if son.get(kimlik) == "sol" and x > 50:
        sayilan.add(kimlik)
    son[kimlik] = "sol" if x < 50 else "sağ"
print(len(sayilan))  # 1`,
  'Crossline’da trafik kamerasındaki araç sayısı canlı tahmin oyununa girdi oluyor. YOLOX ile bir karedeki araçları bulmayı, takip ve çizgi geçişiyle bir turdaki araçları saymayı ayrı anlatırım. Aynı aracın tekrar sayılıp sayılmadığını kısa bir kaydı elle sayarak sınarım.',[
    ['Kesişim 50, birleşim 150 ise IoU?', ['0,5','Yaklaşık 0,33','3'],1,'Kesişim alanı birleşim alanına bölünür.'],
    ['NMS neyi azaltır?',['Aynı karedeki yinelenen kutuları','Kamera gecikmesini','Video süresini'],0,'Örtüşen aday kutular arasında seçim yapar. Kareler arası kimlik için takip gerekir.'],
    ['Dört karede aynı ID çizgiyi bir kez geçti. Kaç sayılır?',['4','0','1'],2,'Bu örnekte yalnızca ilk uygun yönlü geçiş sayılır.'],
    ['Kamera kesintisi neden önemli?', ['Tüm araçlar görünür olur','Gözlenmeyen süre sıfır trafik sanılabilir','IoU artar'],1,'Eksik gözlem bir ölçüm belirsizliğidir. Tur kuralı bunu açıkça ele almalı.']
  ],[['YOLOX · Proje ve makale','https://github.com/Megvii-BaseDetection/YOLOX']]);

  add('blockchain', [
    ['Ortak kayıt ve uzlaşma', 'Farklı taraflar aynı kayıt sırasını denetlemek istiyorsa dağıtık bir defter yararlı olabilir. İşlem bir durum değişikliği önerir. Düğümler kuralları kontrol eder ve ağın uzlaşma mekanizması geçerli geçmiş üzerinde anlaşmalarını sağlar. Tek kurumun iç raporunda ise ilişkisel veritabanı daha sade olabilir.'],
    ['Özet, imza ve cüzdan', 'Hash, veriden sabit uzunlukta özet üretir. Önceki bloğun özeti sonraki bloğa girerse geçmişteki değişiklik bağlantıda görünür. Dijital imzada özel anahtar imzalar, açık anahtar doğrular. Cüzdan anahtar kullanımını yönetir. Kurtarma ifadesini kimseyle paylaşma. İmzalamadan önce hangi işleme onay verdiğini oku.'],
    ['Akıllı sözleşmede durum', 'Sözleşme, ağın çalıştırdığı kurallardır. Örnek bir katılım kaydında çağıran yetkili mi, etkinlik açık mı, aynı kimlik daha önce kaydoldu mu diye kontrol et. Ardından durumu değiştir. Başarı, yetkisiz kullanıcı ve tekrarlı istek için ayrı test yaz. Dış dünyadaki bir sonucu sözleşmeye getiren veri kaynağı ek güven varsayımı taşır.'],
    ['Stellar ve Solana', 'Stellar’da yerleşik işlemlerin yanında Soroban akıllı sözleşmeleri bulunur. Rust SDK ile yazılan sözleşmeler WebAssembly’ye derlenebilir. Solana’da program kodu ile değiştirilebilir veri hesapları ayrılır. Bir talimat ilgili programı, hesapları ve girdi verisini belirtir. İmzacı ve hesap sahipliğini kontrol etmek önemlidir.'],
    ['Monad ve Sui', 'Monad EVM uyumludur. Solidity’de bir contract durum değişkenleri ve fonksiyonlarla tanımlanır. Rust’ta sahiplik ve ödünç alma bellek erişimini düzenler. Sui Move’da varlıkları nesneler olarak düşünürsün. Tür yetenekleri bir değerin kopyalanma ve atılma kurallarını sınırlar. Dili anlatırken hangi verinin nerede durduğunu göster.'],
    ['Deneyimi bir örneğe bağla', 'Constella ile IBW26 Stellar Hackathon İstanbul’da 2. oldunuz. Haziran 2026’dan beri Rise In × Stellar kapsamında Stellar Ambassador Türkiye rolün var. Bir öğrenciye zincir bağlantısını anlatırken önce aşağıdaki örnekte tek kayıt değiştir. Sonraki bağlantının neden bozulduğunu ondan dinle.']
  ],['Ağ','Yaygın dil','Kavram'],[
    ['Stellar / Soroban','Rust','Wasm sözleşmesi'],['Solana','Rust','Program ve veri hesapları'],['Monad','Solidity','EVM'],['Sui','Move','Nesneler ve sahiplik']
  ],'JavaScript · Node.js 18+ ile SHA-256',`const { createHash } = require("node:crypto");
const hash = s => createHash("sha256").update(s).digest("hex");
let ilk = "Kayıt A";
const ikinci = { onceki: hash(ilk), veri: "Kayıt B" };
console.log(ikinci.onceki === hash(ilk)); // true
ilk = "Kayıt C";
console.log(ikinci.onceki === hash(ilk)); /* false */`,
  'Constella ile İstanbul’daki Stellar hackathonunda ikinci olduk. Stellar Ambassador Türkiye olarak bir öğrenciye önce ortak kaydı kimin neden denetlemesi gerektiğini sorarım. Sonra özet ile imza arasındaki farkı küçük bir örnekle gösteririm.',[
    ['Hash tek başına neyi kanıtlamaz?',['Girdiden özet üretilebildiğini','Gönderenin kimliğini','İki özetin farklılığını'],1,'İmza doğrulaması için açık anahtar ve imzalı veri gerekir.'],
    ['Soroban örneği hangi eşleşmede?', ['Stellar ve Rust','Sui ve Solidity','Monad ve Move'],0,'Stellar sözleşmeleri için Rust SDK kullanılabilir.'],
    ['Solana’da değiştirilebilir uygulama verisi nerede tutulur?',['Özel anahtarda','Yalnızca program kodunda','Veri hesaplarında'],2,'Program talimatta verilen hesapları kurallarına göre işler.'],
    ['Aynı katılım isteği tekrarlandı. Ne kontrol edilir?', ['Ekran rengi','Mevcut kayıt ve yetki','Cüzdan logosu'],1,'Tekrar isteği ikinci kez durum değişikliğine yol açmamalı.']
  ],[['Stellar · Soroban','https://developers.stellar.org/docs/build/smart-contracts/overview'],['Solana · Programlar','https://solana.com/docs/core/programs'],['Monad · EVM','https://docs.monad.xyz/'],['Sui · Nesneler','https://docs.sui.io/concepts/object-model']]);

  add('web',[
    ['Tarayıcıdan sunucuya', 'Bir işletme sitesini açtığında DNS alan adını ağ adresine çözer. HTTPS bağlantısı üzerinden tarayıcı bir istek gönderir. Sunucu durum kodu, başlıklar ve gövdeyle yanıt verir. HTML yapıyı, CSS görünümü, JavaScript davranışı tanımlar. Bir iletişim formunda tarayıcının ağ sekmesinden istek ve yanıtı ayrı incele.'],
    ['React bileşeni, props ve state', 'React’te hizmet kartını tekrar kullanılabilir bir bileşen yapabilirsin. Üst bileşenin verdiği hizmet adı props, kullanıcı kartı açınca değişen açıklama görünürlüğü state olabilir. Durum güncellendiğinde React yeni görünümü hesaplar. Liste öğelerinde kalıcı kimliği key olarak kullan.'],
    ['Next.js ile sınırı seç', 'App Router’da klasörler URL yapısını belirler, page dosyası sayfayı oluşturur. Sunucu bileşeni veriye kaynağın yakınında erişebilir. Tıklama, yerel durum ve tarayıcı API’leri gereken bölümde istemci bileşeni kullan. Örneğin hizmet listesi sunucuda hazırlanırken filtre düğmesi istemcide çalışabilir.'],
    ['Node.js, Python ve TypeScript', 'Node.js JavaScript’i tarayıcı dışında çalıştırır. Bir API gelen JSON’u doğrular, yetkiyi denetler, veriyi işler ve yanıt döner. Python da aynı HTTP sözleşmesini uygulayabilir. TypeScript geliştirme sırasında tür uyuşmazlıklarını yakalar ama dışarıdan gelen JSON’u çalışırken kendiliğinden doğrulamaz.'],
    ['Supabase ve erişim', 'Supabase PostgreSQL veritabanı ve kullanıcı oturumu gibi servisler sağlar. Kimlik doğrulama kullanıcıyı tanır. Yetkilendirme erişebileceği kayıtları belirler. Row Level Security (RLS) politikasıyla bir kullanıcının yalnız kendi taleplerini okuyabilmesini sağla. Ayrıcalıklı anahtarları sunucu tarafında tut ve iki farklı hesapla erişim kuralını sına.'],
    ['Teslimi kullanıcı göreviyle sına', 'ilion7.web için Cem Doğan Kuaför örneğini düşün. Bir ziyaretçinin telefonda hizmeti bulup iletişim kurabilmesini dene. Başlık sırası, form etiketi, klavye odağı, küçük ekranda kayma ve yavaş bağlantıda geri bildirimi kontrol et. Kulüp sitesinde ayrıca içeriği kimlerin güncelleyebileceğini belirle.']
  ],['İstek','Örnek','Yorum'],[
    ['GET','200 OK','Liste geldi'],['POST','201 Created','Yeni kayıt oluştu'],['POST','400 Bad Request','Girdiyi incele'],['GET','403 Forbidden','Erişim reddedildi']
  ],'TypeScript · Node.js 24 ile form.ts',`type Talep = { hizmet: string };
function kabul(veri: unknown): veri is Talep {
  return typeof veri === "object" && veri !== null &&
    "hizmet" in veri && typeof veri.hizmet === "string" &&
    veri.hizmet.trim().length > 0;
}
for (const veri of [{ hizmet: "Kesim" }, { hizmet: 7 }]) {
  console.log(kabul(veri) ? veri.hizmet : "Geçersiz istek");
}`,
  'ilion7.web’i kurdum ve yerel işletmeler için web siteleri yapıyorum. Cem Doğan Kuaför örneğinde ziyaretçinin telefondan hangi bilgiye ulaşmaya çalıştığını sorarak başlarım. ÇOMÜ Havacılık Kulübü’nün resmî sitesinde ise içerik güncelliğini de önemserim.',[
    ['Bir kartı açıp kapatan yerel değer?', ['State','DNS','HTTP başlığı'],0,'Arayüzün zamanla değişen bilgisini state tutabilir.'],
    ['Dış JSON için TypeScript neden tek başına yetmez?', ['SQL çalıştırır','Türler çalışma anında otomatik kontrol yapmaz','Sunucuya erişemez'],1,'Uygulama gelen değerin yapısını kendisi denetler.'],
    ['Kullanıcıya göre satır erişimi hangi mekanizmayla kısıtlanabilir?',['CSS','DNS','RLS'],2,'PostgreSQL politikaları satır düzeyinde erişimi sınırlar.'],
    ['Başarıyla yeni kaynak oluşturan isteğe uygun yanıt?', ['201','403','500'],0,'201 kaynağın oluşturulduğunu belirtir.']
  ],[['Next.js · Bileşenler','https://nextjs.org/docs/app/getting-started/server-and-client-components'],['Supabase · RLS','https://supabase.com/docs/guides/database/postgres/row-level-security']]);

  add('sql',[
    ['Satırlar ve anahtarlar', 'Bir otomasyonun görevleri ve her görevin çalıştırma kayıtları olsun. Görev tablosunda id birincil anahtardır ve her satırı benzersiz tanımlar. Çalıştırma tablosundaki gorev_id yabancı anahtarla göreve bağlanır. Bir görevin birçok çalıştırması olabilir. Adı her çalıştırmaya yazmak yerine kimlikle bağlamak güncellemeyi kolaylaştırır.'],
    ['SELECT ve filtreleme', 'FROM hangi satırlarla çalışacağını, WHERE hangi satırların kalacağını, SELECT hangi değerlerin görüneceğini belirler. ORDER BY sonuçları sıralar. NULL bilinmeyen veya eksik değeri temsil eder. Bitiş zamanı olmayan işler için bitis IS NULL kullan. Kullanıcı girdisini SQL metnine eklemek yerine sürücünün parametre bağlama desteğini kullan.'],
    ['INNER JOIN ile LEFT JOIN', 'INNER JOIN iki tarafta eşleşen satırları döndürür. LEFT JOIN sol taraftaki tüm görevleri tutar. Kayıt yoksa sağ alanlar NULL olur. Sadece başarılı çalıştırmaları sayıp hiç başarısı olmayan görevleri de göstermek için başarı koşulunu ON bölümünde kullan. WHERE ile sağ satıra başarı şartı koyarsan eşleşmeyenler elenir.'],
    ['Gruplama ve sıfır kayıt', 'GROUP BY ile görev başına bir sonuç üret. COUNT(*) birleşimin tüm satırlarını, COUNT(c.id) yalnız dolu çalıştırma kimliklerini sayar. Bir görevin hiç çalıştırması yoksa LEFT JOIN sonrasında ilki 1, ikincisi 0 verir. HAVING gruplama sonrası örneğin en az iki çalışma içeren grupları seçer.'],
    ['Transaction, indeks ve tekrar', 'Bir çalıştırma kaydı ekleyip görev durumunu güncelliyorsan iki değişikliği transaction içinde tut. Başarıda COMMIT, hatada ROLLBACK ile geri dönüş uygula. Aynı olay iki kez gelirse benzersiz olay kimliği çift kayıt riskini azaltır. Sık sorgulanan sütun için indeks okumayı hızlandırabilir ama yazma ve depolama maliyeti getirir.']
  ],['Örnek görev','Çalıştırmalar','Başarı sayısı'],[
    ['Bildirim','Başarılı, hatalı','1'],['Rapor','Başarılı','1'],['Arşiv','Henüz yok','0']
  ],'SQL · PostgreSQL veya SQLite, geçici örnek veri',`WITH gorev(id, ad) AS (
  VALUES (1,'Bildirim'), (2,'Rapor'), (3,'Arşiv')
), calisma(id, gorev_id, durum) AS (
  VALUES (11,1,'ok'), (12,1,'hata'), (13,2,'ok')
)
SELECT g.ad, COUNT(c.id) AS basari
FROM gorev g LEFT JOIN calisma c
  ON c.gorev_id = g.id AND c.durum = 'ok'
GROUP BY g.id, g.ad
ORDER BY g.id;`,
  'BTK Akademi Ankara AI Hackathonu’nda AURA.AI’nin otomasyon ve SQL tarafını üstlendim. İlişkiyi bir görev ve ona bağlı çalıştırmalar üzerinden anlatabilirim. Raporda hiç çalışmamış görevleri de görmek istersem LEFT JOIN ve COUNT ile sıfırları korurum.',[
    ['Çalıştırmanın hangi göreve ait olduğunu ne gösterir?',['ORDER BY','Yabancı anahtar','COUNT'],1,'gorev_id görev kaydını işaret eder.'],
    ['Hiç çalışmamış görevleri de getiren birleşim?', ['Görevden LEFT JOIN','INNER JOIN','CROSS JOIN'],0,'Sol tablonun eşleşmeyen satırları korunur.'],
    ['Eşleşmeyen satırda COUNT(c.id) kaç?', ['1','NULL','0'],2,'COUNT(ifade) NULL değerleri saymaz.'],
    ['İki değişikliğin birlikte geri alınmasını ne sağlar?',['İndeks','Transaction','ORDER BY'],1,'Aynı işlem sınırı içindeki değişiklikler ROLLBACK ile birlikte geri alınabilir.']
  ],[['PostgreSQL · JOIN','https://www.postgresql.org/docs/current/tutorial-join.html'],['OWASP · Parametreli sorgular','https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html']]);

  add('csharp',[
    ['C#, .NET ve türler', 'C# bir programlama dili, .NET çalışma ortamı ve kütüphaneler sunan platformdur. int tam sayı, bool doğru veya yanlış, string metin taşır. DateTime? soru işaretiyle tarih bilgisinin boş olabilmesini sağlar. Bir randevunun iptal tarihi başlangıçta boş olabilir.'],
    ['Sınıf ve nesne', 'Sınıf, veri ve davranış için tanım sunar. new ile belirli bir nesne oluşturursun. Bir Randevu sınıfının hekim kimliği ve saati özellik, IptalEt ise metot olabilir. Kurucu ilk değerleri alır. private set ile durum değişimini sınıf içinde tutup ikinci iptal talebini denetleyebilirsin.'],
    ['Koleksiyon ve LINQ', 'List<Randevu> birden fazla kaydı tutar. Any bir koşulu sağlayan en az bir öğe olup olmadığını sorar. Where eşleşen kayıtları seçer. Örneğin sabit ve eşit zaman dilimlerinde aynı hekim ve aynı saatte etkin kayıt ararsın. Değişken süreli görüşmelerde başlangıç ve bitişlerin örtüşmesini kontrol et.'],
    ['Arayüzden veriye', 'Kaydet düğmesinin olay işleyicisi girdiyi okur. Servis kuralları uygular. IRandevuDeposu gibi bir interface veri kaynağının sunduğu metotları tarif eder. Böylece testte bellekteki bir listeyi kullanabilirsin. Gerçek veritabanında iki kullanıcı aynı anda kayıt açabileceğinden işlemi uygun kısıtla da koru.'],
    ['Asenkron işlem ve hata', 'Veri erişimi beklenirken await kullanarak arayüzün yanıt vermesine imkân tanı. Çift tıklamayı önlemek için işlem sırasında düğmeyi devre dışı bırak, finally içinde yeniden aç. Hataları kullanıcıya anlaşılır ilet. Kişisel verileri hata mesajına veya örnek kayda koyma.']
  ],['Katman','Soru','Örnek'],[
    ['Arayüz','Girdi seçildi mi?','Tarih alanı'],['Servis','İş kuralı geçiyor mu?','Çakışma kontrolü'],['Depo','Nasıl saklanır?','Parametreli kayıt']
  ],'C# · .NET konsol projesi, Program.cs',`using System;
using System.Collections.Generic;
using System.Linq;

var kayitlar = new List<Randevu> { new Randevu(2, 9, 11) };
bool Dolu(int hekim, int bas, int son) =>
    kayitlar.Any(r => r.Hekim == hekim &&
        bas < r.Son && r.Bas < son);
Console.WriteLine(Dolu(2, 10, 12)); // True
Console.WriteLine(Dolu(2, 11, 12)); // False

record Randevu(int Hekim, int Bas, int Son);`,
  'Dental Clinic System üzerinde C# ile çalıştım. Nesne ve iş kuralını bir randevu örneğiyle anlatırım. Aynı hekim için bitişi yeni randevunun başlangıcına denk gelen bir kaydı, saatleri gerçekten çakışan bir kayıttan ayrı test ederim.',[
    ['Bir nesnenin başlangıç değerlerini kim alabilir?',['Kurucu','finally','using'],0,'Kurucu nesne oluşturulurken çağrılır.'],
    ['En az bir eşleşmeyi arayan LINQ metodu?', ['OrderBy','Any','Select'],1,'Any koşulu karşılayan kayıt bulduğunda true döner.'],
    ['09–11 aralığı ile hangisi çakışır? Bitiş hariç.', ['08–09','11–12','10–12'],2,'10 ile 11 arasında iki randevu da devam eder.'],
    ['Arayüz denetimine ek olarak veritabanında kısıt neden gerekir?',['Eşzamanlı istekler için','Renkleri saklamak için','Metotları gizlemek için'],0,'İki istek de kayıt eklenmeden önce boşluk görmüş olabilir.']
  ],[['Microsoft · C# sınıfları','https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/classes']]);

  add('ag-siber',[
    ['Yerel ağdan internete', 'Aynı Ethernet ağında çerçeveler MAC adresleriyle taşınır. Switch yerel çerçeveleri iletir. IP adresi ağlar arası yönlendirmede kullanılır. Router paketleri farklı ağlar arasında iletir. 192.168.1.20/24 için ilk 24 bit ağ önekidir. 192.168.1.30 aynı alt ağdayken 192.168.2.30 için yönlendirici gerekir.'],
    ['DHCP, DNS ve bağlantı', 'DHCP cihazın IP adresi, ağ geçidi ve DNS sunucusu gibi ayarları edinmesine yardımcı olur. DNS bir adı ilgili kayıtlarına çözer. TCP sıralı, güvenilir bir bayt akışı sunar. UDP datagram taşır, teslim ve sıralama garantisini kendi başına vermez. Portlar aynı cihazdaki farklı servisleri ayırt etmeye yardım eder.'],
    ['Web isteğini katmanlarla anlat', 'Örnek bir HTTPS isteğinde uygulama verisi HTTP, koruma TLS, taşıma TCP, adresleme IP ve yerel erişim Wi-Fi olabilir. HTTP/3 ise QUIC üzerinden UDP kullanır. Sertifika uyarısını geçiştirme. Sağlıklı bir bağlantı için önce cihazın ağ ayarlarını, sonra ad çözümlemesini ve son olarak uygulama yanıtını incele.'],
    ['Gizlilik, bütünlük, erişilebilirlik', 'Kulüp üye listesinde yalnız yetkililerin okuyabilmesi gizlilik, izinsiz değişikliklerin önlenmesi bütünlük, gerektiğinde listeye ulaşılabilmesi erişilebilirliktir. Asgari yetki, çok faktörlü kimlik doğrulama, güncelleme ve geri yüklemesi denenmiş yedekler farklı riskleri azaltır.'],
    ['CyberOps bakışıyla olay kaydı', 'Örnek olayda kullanıcı beklemediği bir giriş bildirimi alsın. İsteği onaylama. Saat, hesap ve cihaz bilgisini koru, kurumun güvenlik kanalına bildir ve yetkili ekiple oturumları incele. Tek bir uyarıdan kesin sonuç çıkarma. Cisco CCNA Introduction to Networks, Introduction to Cybersecurity, CyberOps Associate ve Akbank Siber Güvenlik eğitimlerini bu katmanlarla ilişkilendir.']
  ],['Belirti','İlk inceleme','Olası katman'],[
    ['Adres alınamıyor','Bağlantı ve yapılandırma','DHCP'],['Alan adı çözülemiyor','DNS ayarları','Uygulama'],['403 yanıtı var','Oturum ve izinler','HTTP'],['Beklenmeyen giriş','Zaman ve kullanıcı olayları','Hesap güvenliği']
  ],'Python 3 · Yalnızca örnek adreslerle alt ağ karşılaştırması',`from ipaddress import ip_address, ip_interface
cihaz = ip_interface("192.168.1.20/24")
for adres in ["192.168.1.30", "192.168.2.30"]:
    print(adres, ip_address(adres) in cihaz.network)`,
  'Cisco ve Akbank eğitimlerimden bir kavramı kulüp sitesi üzerinden anlatırım. Sayfa açılmadığında ad çözümleme hatası ile sunucudan gelen erişim reddini ayırırım. Beklenmeyen bir girişte kaydı koruyup yetkili ekibe bildiririm.',[
    ['Alan adını çözümleyen hizmet?',['DHCP','DNS','Ethernet'],1,'DNS adları kaynak kayıtlarına eşler.'],
    ['192.168.1.20/24 ile aynı alt ağda hangisi var?', ['192.168.1.90','192.168.2.20','192.168.10.20'],0,'İlk üç sekizli bu örnekte ağ önekidir.'],
    ['Üye listesinin izinsiz değişmesi hangi özelliği zedeler?', ['Gecikme','Erişilebilirlik','Bütünlük'],2,'Bütünlük verinin istenmeyen değişikliklere karşı korunmasını kapsar.'],
    ['Beklenmeyen oturum onayı geldi. İlk adım?', ['Onayla','Reddet ve bildir','Kaydı sil'],1,'Kendin başlatmadığın girişe izin verme ve inceleme için kayıtları koru.']
  ],[['CISA · Kimlik doğrulama ve hesap güvenliği','https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf']]);

  add('git-linux',[
    ['Terminalde bir yol bul', 'Terminalde kabuk komutları yorumlar. pwd konumunu, ls -la gizli öğeler dahil içeriği gösterir. / ile başlayan yol kökten, göreli yol bulunduğun klasörden çözülür. cd .. üst klasöre geçer. Boşluklu yolları tırnak içine al. Örneğin bir proje dizininde önce README dosyasını ve git durumunu incele.'],
    ['İzin ve süreç', 'ls -l çıktısında ilk karakter türü, sonraki üçlüler sahip, grup ve diğerlerinin izinlerini gösterir. r okuma, w yazma, x dosyada çalıştırma ve dizinde geçiş iznidir. 640 sahibi için 4+2, grup için 4, diğerleri için 0 demektir. Bir hizmet sorununda kullanıcıyı ve süreç durumunu incelemeden izinleri genişletme.'],
    ['Standart çıktı ve boru', 'Bir komutun standart çıktısını | ile diğerinin girdisine aktarabilirsin. grep belirli bir deseni içeren satırları seçer, wc -l satır sonlarını sayar. Böylece uzun bir uygulama günlüğünü değiştirmeden hata sayısını özetlersin. Gizli bilgi içeren satırları paylaşmadan önce ayıkla.'],
    ['Çalışma alanı, indeks ve geçmiş', 'Git’te düzenlediğin dosya çalışma alanındadır. git add seçilen içeriğin o andaki hâlini indekse alır. Commit indeksin anlık görüntüsünü yerel geçmişe kaydeder. git diff çalışma alanını indeksle, git diff --staged indeksi son kayıtla karşılaştırır. Aynı dosyanın hem hazırlanmış hem yeni değişiklikleri olabilir.'],
    ['Dal ve ekip çalışması', 'Dal bir commit’e işaret eden hareketli addır. Yeni bir özellik için dalda çalışıp değişiklikleri gözden geçirirsin. fetch uzak referansları günceller. Merge geçmişleri birleştirir, push yerel değişiklikleri uzak depoya iletebilir. Çakışmada iki tarafın amacını oku, doğru içeriği birleştir ve testi tekrarla. Gizli anahtarları depoya koyma.']
  ],['Soru','Komut','Bakılan bilgi'],[
    ['Neredeyim?','pwd','Çalışma dizini'],['Neler değişti?','git status --short','Dosya durumları'],['Hazırlanan fark ne?','git diff --staged','İndeks'],['Son kayıtlar ne?','git log -3 --oneline','Kısa geçmiş']
  ],'Bash · Linux veya Git Bash, dosya değiştirmez',`printf '%s\\n' 'OK giriş' 'HATA süre' 'HATA bağlantı' |
  grep '^HATA' | wc -l
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  git status --short
  git diff --stat
  git diff --staged --stat
fi`,
  'Linux Unhatched eğitimimdeki izin mantığını bir proje günlüğüyle anlatırım. Kim okuyabilir, kim değiştirebilir diye bakarım. Ekip çalışmasında da dosyada yaptığım son değişiklikle kayda hazırlanmış sürümü ayrı incelerim.',[
    ['640 izinlerinde grup ne yapabilir?', ['Okur','Yazar','Çalıştırır'],0,'Ortadaki 4 yalnız okuma iznidir.'],
    ['Hazırlanmış değişiklikleri hangi komut gösterir?', ['pwd','git diff --staged','git log'],1,'İndeks ile son kayıt arasındaki fark gösterilir.'],
    ['git add sonrasında dosyayı yeniden düzenledin. Son düzenleme nerede?', ['Uzak depoda','Önceki kayıtta','Çalışma alanında'],2,'İndeks son hazırlanan sürümü saklar.'],
    ['Boru işareti ne yapar?', ['Çıktıyı sonraki komuta iletir','Yeni dal açar','Dosyayı çalıştırır'],0,'Standart çıktıyı sonraki komutun standart girdisine bağlar.']
  ],[['Pro Git · Değişiklikleri kaydetme','https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository']]);

  add('t3-vakfi',[
    ['Vakfın amacını kendi sözlerinle anlat', 'T3, Türkiye Teknoloji Takımı Vakfı’nın kısa adıdır. Millî Teknoloji Hamlesi doğrultusunda gençlerin teknoloji geliştirmeye katılmasını destekler. Bunu bir ders örneğine çevir. Öğrenciye hazır sensör değerini göstermekle başla, sonra neyi ölçeceğine ve sonucunu nasıl sınayacağına kendisi karar versin.'],
    ['Deneyap’ta öğrenciye alan aç', 'Deneyap Teknoloji Atölyelerinde öğrenciler teknoloji alanlarında uygulama ve proje çalışmaları yapar. Öğrenci devresini çalıştıramadığında hemen elinden alma. “Ne bekliyordun, ne gözledin, önce hangi varsayımı deneyelim?” diye sor. Güvenli koşullarda değişikliği kendisi yapsın ve sonucunu arkadaşına açıklasın.'],
    ['TEKNOFEST bağını kur', 'TEKNOFEST havacılık, uzay ve teknoloji festivali olarak yarışmaları ve teknoloji etkinliklerini buluşturur. Bir ekibin problem belirlemesi, prototip üretmesi ve sonucunu savunması bir öğrenme fırsatıdır. 2024 Teknoloji Yarışmaları ile 2026 Güneydoğu katılımlarını ayrı anlat. Yarışma sonucunu “Binary Health ile Sağlıkta Yapay Zekâ finalinde 16. olduk” diye özetle.'],
    ['Eğitmen-Mentör Bursu', 'Özdemir Bayraktar Millî Teknoloji Burs Programı içindeki Eğitmen-Mentör programı, Deneyap öğrencilerine bilgi aktarma ve rehberlik etme fırsatı sunar. Eğitmen olarak hedef ve uygulamayı planlarsın. Mentör olarak öğrencinin kendi kararını vermesine yardım edersin. Döneme özgü uygunluk, takvim ve yükümlülükler için güncel program metnini ve kendi davetini esas al.'],
    ['Bir atölye öner ve ölç', 'Öneri olarak 20 dakikalık bir ders tasarla. İlk 3 dakikada simülasyondaki LED’in neden farklı parlaklıklarda göründüğünü sor. 5 dakikada PWM’i göster. 8 dakika boyunca ikili ekipler önce tahmin etsin sonra ayarı değiştirsin. Son 4 dakikada her öğrenci bir sonucu açıklasın. Bir sonraki oturumu açıklamalarda en çok karışan noktaya göre planla.']
  ],['Mülakat sorusu','Deneyim','Katkı önerisi'],[
    ['Neden T3?','SoleilSky asistanlığı','Uygulamalı öğretim'],['Takımı nasıl desteklersin?','İki dönem başkanlık','Dönüşümlü sorumluluk'],['Kazanımı nasıl görürsün?','Model eğitimi deneyimi','Önce tahmin, sonra ölçüm']
  ],js,`const ders = { giris: 3, gosterim: 5, uygulama: 8, cikis: 4 };
const toplam = Object.values(ders).reduce((a,b) => a+b, 0);
console.log(toplam, "dakika");
console.log("Uygulama yüzdesi", 100 * ders.uygulama / toplam);`,
  'SoleilSky’da yaklaşık 250 kişinin eğitimine katkı verdim. Deneyap’ta bu deneyimi küçük ekiplerle uygulamalı derslere taşımak istiyorum. Öğrenciye önce tahminini sorar, denemesine fırsat verir ve sonunda sonucu kendi cümleleriyle anlatmasını isterim.',[
    ['Vakfın amacıyla hangi etkinlik örtüşür?', ['Yalnız slayt ezberi','Öğrencinin kendi prototipini sınaması','Eğitmenin projeyi tek başına yazması'],1,'Öğrencinin üretim sürecinde sorumluluk alması amaçla uyumludur.'],
    ['Burs programındaki rehberlik hangi ortamla ilişkili?', ['Deneyap Teknoloji Atölyeleri','Pilot lisans sınavı','Ücretli yazılım satışı'],0,'Program Deneyap öğrencileriyle eğitim ve mentörlük ilişkisi kurar.'],
    ['Bir öğrencinin öğrendiğini ne gösterir?', ['Sessiz beklemesi','Sunumun bitmesi','Yeni ayarın etkisini açıklaması'],2,'Yeni durumda neden sonuç ilişkisi kurmak gözlenebilir bir kazanımdır.'],
    ['Dönemin görev koşulları nereden okunmalı?', ['Geçmiş bir duyumdan','Güncel resmî metin ve davetten','Takım arkadaşının tahmininden'],1,'Döneme ve programa bağlı ayrıntılar değişebilir.']
  ],[['T3 Vakfı · Burs programları','https://bursiyer.t3vakfi.org/programlar'],['T3 Vakfı · Millî Teknoloji Burs Programı','https://www.t3vakfi.org/tr/projelerimiz/ozdemir-bayraktar-milli-teknoloji-burs-programi'],['TEKNOFEST · Hakkımızda','https://www.teknofest.org/tr/kurumsal/hakkimizda/']]);
})(window.T3);
