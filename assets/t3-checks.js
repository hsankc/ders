// Her ders için [soru, doğru cevap, çeldirici]. Seçenek sırası görünümde belirlenir.
window.T3Checks = {
  'drone-temel': [
    ["Dört motorlu multirotorun adı?","Quad","Sabit kanat"],
    ["İvmesiz asılı uçuşta dikey itki?","Ağırlığa eşit","Ağırlığın iki katı"],
    ["KV katsayısı neyi ifade eder?","Yüksüz devir/volt","Motor gücü"],
    ["Standart 4S LiPo’nun nominal gerilimi?","14,8 V","16,8 V"],
    ["Açısal hızı hangi sensör ölçer?","Jiroskop","Barometre"],
    ["Birikmiş hatayla hangi terim ilgilenir?","I","D"]
  ],
  'drone-yapim': [
    ["Seçimde yük değişirse neyi tekrar hesaplarsın?","Toplam kütle ve itkiyi","Yalnız yazılım sürümünü"],
    ["Masa üstü motor testinde pervaneler?","Hepsi çıkarılır","Bir tanesi takılır"],
    ["Klasik gaz kalibrasyonu her protokolde gerekir mi?","Hayır","Evet"],
    ["5 Ah ve sürekli 25C etiketi kaç amper verir?","125 A","25 A"],
    ["Arm edilmiyorsa ilk bilgi kaynağın?","Pre-arm mesajı","Kamera görüntüsü"],
    ["Nedeni ayırmak için bir denemede kaç değişkeni değiştirirsin?","Bir","Hepsini"]
  ],
  'esp32-gomulu': [
    ["Program kalıcı olarak nerede saklanır?","Flash","RAM"],
    ["Klasik ESP32 GPIO lojik düzeyi?","3,3 V","5 V"],
    ["uint8_t en çok kaç tutar?","255","256"],
    ["Pull-up ile GND’ye basılan buton ne okutur?","LOW","HIGH"],
    ["Analog gerilimi sayıya çeviren hangisi?","ADC","PWM"],
    ["volatile tek başına atomiklik sağlar mı?","Hayır","Evet"],
    ["SDA ve SCL hangi veri yolunda?","I2C","UART"]
  ],
  'projelerim': [
    ["Proje anlatımına neyle başlarsın?","Kullanıcının ihtiyacı","Tüm kütüphaneler"],
    ["Bir demo saha kullanımını kanıtlar mı?","Hayır","Evet"],
    ["Aynı kişinin örnekleri neden tek kümede tutulur?","Veri sızıntısını azaltmak","Dosya boyutunu azaltmak"],
    ["Crossline’da tekrar sayımı ne azaltır?","Takip ve geçiş","Yalnızca daha çok kare"],
    ["Kaç hackathona katıldın?","10+","Sadece finale kaldıklarım"],
    ["FormulAZ Kampüs sonucu?","Üçüncülük","Birincilik"]
  ],
  'liderlik-mentor': [
    ["Mentör neyi destekler?","Öğrencinin karar vermesini","Ödevi mentörün bitirmesini"],
    ["Öğrenmeyi neyle görürsün?","Öğrencinin uygulaması","Sunumdaki sayfa sayısı"],
    ["Ders başlamadan ne belirlenir?","Güvenlik sınırı","Kazanan öğrenci"],
    ["Tehlikeli davranışta ilk tepki?","Uygulamayı durdur","Ders sonunda konuş"],
    ["1000+ hangi sayıyı anlatır?","Kulüp üyeleri","Her etkinliğin katılımı"],
    ["iWOAW’daki kişisel görev?","Proje koordinatörlüğü","Jüri başkanlığı"]
  ],
  'mulakat': [
    ["Tanıtımda eğitim deneyimini nasıl söylersin?","Yaklaşık 250 kişiye katkı","250 ayrı kurs yönettim"],
    ["Önerdiğin atölyenin etkisini nasıl ölçersin?","Öğrenci uygulamasıyla","Slayt sayısıyla"],
    ["STAR’da R neyi anlatır?","Sonucu","Ekip unvanını"],
    ["Başarısızlık anlatımında hangisini eklersin?","Öğrendiğim ve yeni denemem","Kanıtsız bir gerekçe"],
    ["Hatırlamadığın soruda nasıl ilerlersin?","Sınırımı ve kontrol yolumu söylerim","Kesin bir rakam tahmin ederim"],
    ["Görüşme hangi platformda?","Google Meet","Teams"]
  ],
  'iha-mevzuat': [
    ["Sınıf eşiklerinin dayanağı?","Güncel SHT-İHA","Eski bir blog"],
    ["Pilot yeterliği uçuş onayını kapsar mı?","Her uçuş ayrıca incelenir","Tüm alanları kapsar"],
    ["Geçici kısıt için neyi kontrol edersin?","NOTAM","ISO"],
    ["Brifingin anlaşıldığını nasıl görürsün?","Katılımcıya tekrar ettiririm","Sadece imza alırım"],
    ["İzin belirsizse nasıl devam edersin?","Simülatöre geçerim","Kısa uçuş yaparım"]
  ],
  'goruntuleme-radyo': [
    ["Daha kısa pozlama hangisi?","1/500 s","1/100 s"],
    ["Kamera yönünü ne dengeler?","Gimbal","GPS"],
    ["60 m genişlik ve 4000 pikselde GSD?","1,5 cm/piksel","15 cm/piksel"],
    ["Pil durumu hangi veri türüdür?","Telemetri","Video"],
    ["SNR hangi oranı ifade eder?","Sinyal / gürültü","Kare / saniye"]
  ],
  'uavet': [
    ["UAVET hangi alanda?","Mesleki eğitim","Turizm"],
    ["ÇOMÜ’nün kurumsal rolü?","Proje ortağı","Tek koordinatör"],
    ["İşin ne zaman bittiğini ne belirler?","Kabul ölçütü","Toplantı sayısı"],
    ["Form gecikirse hangi iş paralel ilerleyebilir?","Salon hazırlığı","Formsuz form uygulaması"],
    ["Pilot kurs sertifikasının tarihi?","Aralık 2025","Mart 2026"]
  ],
  'simulasyon': [
    ["Kumanda zincirde ne sağlar?","Girdi","Grafik işleme"],
    ["Ölü bölge neyi bastırır?","Küçük merkez titreşimlerini","Tüm ağ trafiğini"],
    ["Kurulumu yaymadan önce neyi denersin?","Bilinen bir sahneyi","Tüm ayarları aynı anda değiştirmeyi"],
    ["Yazılım ve araç modeli bilgisayarda, kart yok. Hangisi?","SITL","HITL"],
    ["60 FPS’de yaklaşık kare süresi?","16,7 ms","60 ms"]
  ],
  'ble-wifi': [
    ["BLE’de duyuru yapan tipik rol?","Peripheral","Central"],
    ["Battery Level hangi tür alandır?","Karakteristik","Ağ geçidi"],
    ["Notify için istemci neyi açmalı?","Aboneliği","GPS’i"],
    ["ESP32 mevcut erişim noktasına hangi modda bağlanır?","Station","SoftAP"],
    ["Bonding neyi saklar?","Eşleştirme anahtarlarını","Wi-Fi kanalını"]
  ],
  '3d-baski': [
    ["İlk küçük baskıda neyi sınarsın?","Kritik geçmeyi","Kutu rengini"],
    ["FDM yazıcı neyi katman katman bırakır?","Erimiş filament","Mürekkep"],
    ["G-code’u hangi yazılım hazırlar?","Dilimleyici","Fotoğraf editörü"],
    ["10 mm pime iki tarafta 0,15 mm pay verilirse delik?","10,30 mm","10,15 mm"],
    ["İlk katman tutmuyorsa neyi kontrol edersin?","Tabla ve nozul mesafesini","Son katmanın rengini"]
  ],
  'mavlink-ros2': [
    ["MAVLink neyi tanımlar?","Mesaj protokolünü","Fiziksel kabloyu"],
    ["Bileşenin varlığını hangi mesaj duyurur?","HEARTBEAT","SELECT"],
    ["Aynı akışı birden çok düğüm nasıl alır?","Topic aboneliği","Tek bir yerel değişken"],
    ["Kısa istek ve yanıt için?","Service","Action"],
    ["12500 mm kaç metredir?","12,5","125"]
  ],
  'yapay-zeka': [
    ["Sürekli bir sayı tahmini hangi görevdir?","Regresyon","Sınıflandırma"],
    ["Ayarları hangi kümede seçersin?","Doğrulama","Son test"],
    ["Eğitim verisini bir kez dolaşmak?","Epoch","Tek örnek"],
    ["Kaçırılan pozitifler artarken TP sabit. Hangisi azalır?","Recall","Precision"],
    ["Binary Health’te neyi üstlendin?","Model eğitimi","Yarışmanın jüri yönetimi"],
    ["RAG önce ne getirir?","İlgili belgeleri","Yeni model ağırlıklarını"],
    ["Etkili bir işlemden önce ajan ne istemeli?","Onay","Daha uzun metin"]
  ],
  'goruntu-isleme': [
    ["Kutuyu kaynak görüntüye taşırken ilk adım?","Dolguyu geri al","İkinci kez dolgu ekle"],
    ["Aynı karede tekrarlı kutuları ne bastırır?","NMS","GPS"],
    ["Tam örtüşen eş kutuların IoU değeri?","1","0"],
    ["Nokta tam çizgide. Ne yaparsın?","Son tarafı koru","Hemen yeniden say"],
    ["Yayın kesintisi ne anlama gelir?","Ölçüm eksik","Kesin sıfır araç"]
  ],
  'blockchain': [
    ["Ağdaki geçerli geçmiş üzerinde anlaşmaya ne denir?","Uzlaşma","Sıkıştırma"],
    ["İmza hangi anahtarla oluşturulur?","Özel","Açık"],
    ["Aynı isteğin ikinci kaydını ne engeller?","Mevcut kaydı kontrol etmek","Rengi değiştirmek"],
    ["Soroban hangi ağdadır?","Stellar","Solana"],
    ["Sui sözleşmelerinde hangi dil kullanılır?","Move","Solidity"],
    ["Constella ile hangi sonuç alındı?","İkincilik","Üçüncülük"]
  ],
  'web': [
    ["Sayfanın yapısını hangi dil tarif eder?","HTML","CSS"],
    ["Üst bileşenden gelen hizmet adı?","Props","Yerel state"],
    ["Tıklama işleyicisi hangi bileşende çalışır?","İstemci","Yalnız sunucu"],
    ["JSON türünü çalışırken denetlemek gerekir mi?","Evet","Hayır"],
    ["Satır erişimini hangi özellik sınırlar?","RLS","JSX"],
    ["Mobil teslimi neyle denersin?","Ziyaretçi görevi","Yalnız masaüstü resmi"]
  ],
  'sql': [
    ["Satırı benzersiz belirleyen anahtar?","Birincil","Yabancı"],
    ["Eksik bitiş zamanını nasıl seçersin?","bitis IS NULL","bitis = NULL"],
    ["Eşleşmeyen sol kayıtlar için?","LEFT JOIN","INNER JOIN"],
    ["Gruplamadan sonra koşul hangi ifadeyle yazılır?","HAVING","ORDER BY"],
    ["Hatalı işlem grubunu nasıl geri alırsın?","ROLLBACK","COMMIT"]
  ],
  'csharp': [
    ["DateTime? neye izin verir?","Boş değere","Yalnız tarihsiz metne"],
    ["Nesne oluşturmak için hangi ifade kullanılır?","new","finally"],
    ["Koşula uyan kayıtları hangisi seçer?","Where","Any"],
    ["Depo arayüzü neyi tanımlar?","Metot sözleşmesini","Düğme rengini"],
    ["Düğme hatada da yeniden açılsın. Hangi blok?","finally","Yalnız try başı"]
  ],
  'ag-siber': [
    ["Farklı ağlara paket ileten cihaz?","Router","Yerel switch"],
    ["Otomatik IP ayarı hangi hizmetten alınabilir?","DHCP","DNS"],
    ["HTTP/3 hangi taşıma üzerinde çalışır?","QUIC / UDP","Yalnız TCP"],
    ["İzinsiz okumayı hangi ilke ele alır?","Gizlilik","Erişilebilirlik"],
    ["Şüpheli bildirimde kaydı ne yaparsın?","Koru ve bildir","Sil"]
  ],
  'git-linux': [
    ["Çalışma dizinini hangi komut gösterir?","pwd","cd .."],
    ["640 için diğer kullanıcıların izni?","Yok","Okuma"],
    ["Satır sonlarını hangi komut sayar?","wc -l","ls -a"],
    ["İndeksteki farkı hangi komut gösterir?","git diff --staged","git log"],
    ["Uzak referansları hangi işlem günceller?","fetch","status"]
  ],
  't3-vakfi': [
    ["Vakıf gençleri neye teşvik eder?","Teknoloji üretimine","Yalnız hazır ürün tüketimine"],
    ["Öğrenci takıldığında ilk soru?","Ne bekliyordun?","Projeyi senin yerine bitireyim mi?"],
    ["Sağlıkta Yapay Zekâ final sonucu?","16. olduk","Birinci olduk"],
    ["Mentör hangi beceriyi destekler?","Bağımsız karar vermeyi","Yalnız ezberi"],
    ["Örnek atölyede ikili uygulamaya kaç dakika ayrıldı?","8","3"]
  ]
};
