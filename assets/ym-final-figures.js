// Şekiller kaynak notlarındaki örneklerin sadeleştirilmiş çizimleridir.
window.YMFigures = (function(){
  'use strict';
  const label = (x,y,s) => `<text x="${x}" y="${y}">${s}</text>`;
  function node(x,y,w,name,r=8){
    const lines = name.split('|'), h = lines.length * 20 + 20;
    return `<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${r}"/>` +
      lines.map((s,i) => label(x,y+(i-(lines.length-1)/2)*20,s)).join('');
  }
  const edge = (d,kind='arrow') => `<path d="${d}" class="${kind}"/>`;
  const group = (i,body) => `<g data-phase="${i}">${body}</g>`;
  const svg = (height,body,width=600) =>
    `<svg viewBox="0 0 ${width} ${height}" width="${width}" aria-hidden="true">${body}</svg>`;
  function hub(center, names){
    const places = [[110,40],[490,40],[110,145],[490,145],[110,250],[490,250]];
    return svg(names.length===4 ? 196 : 290, names.map((name,i) => {
      const [x,y] = places[i];
      return group(i+1, edge(`M300 145 L${x} ${y}`,'line')+node(x,y,184,name,2));
    }).join('') + group(0,node(300,145,154,center,2)));
  }
  // İki sütunlu süreç, üst satırdan başlayıp zikzak ilerler.
  function flow(names,loop=false){
    const rows = Math.ceil(names.length/2);
    const body = names.map((name,i) => {
      const row = Math.floor(i/2), right = (row + i) % 2;
      const x = right ? 437 : 163, y = 44+row*100;
      const link = i%2 ? (right ? 'M276 '+y+' h46' : 'M324 '+y+' h-46') :
        'M'+x+' '+(y-70)+' v38';
      return group(i,(i ? edge(link) : '')+node(x,y,222,(i+1)+'. '+name));
    }).join('');
    const lastY = 44+(rows-1)*100;
    const back = names.length%4===0 ? `M52 ${lastY} H18 V44 H49` :
      `M548 ${lastY} H580 V${lastY+46} H18 V44 H49`;
    return svg(rows*100,body+(loop ? edge(back,'return') : ''));
  }

  function sequence(){
    const actors = ['Dış sistem','CommsController','WeatherStation','WeatherData'];
    const x = i => 87 + 178*i;
    const lifelines = actors.map((s,i) => edge(`M${x(i)} 53 V435`,'dashed')+node(x(i),32,164,s)).join('');
    const calls = [[0,1,'request(report)'],[1,0,'acknowledge()'],[1,2,'report()'],
      [2,3,'summarise()','arrow'],[3,2,'özet','return'],[2,1,'send(report)'],
      [1,0,'reply(report)'],[0,1,'acknowledge()']];
    const active = [[1,97,92],[2,189,138],[3,235,46],[1,327,92]].map(([a,y,h]) =>
      `<rect x="${x(a)-6}" y="${y}" width="12" height="${h}" class="activation"/>`).join('');
    return svg(450,lifelines+active+calls.map(([a,b,name,kind],i) => {
      const y = 97+46*i, dir = a<b ? 1 : -1;
      return group(i,edge(`M${x(a)+dir*6} ${y} H${x(b)-dir*8}`,kind||'async')+
        label((x(a)+x(b))/2,y-14,name));
    }).join(''),710);
  }

  const diagrams = {
    er: ['8.3 · Müşteri ve sipariş arasındaki ilişki',
      svg(168,
        group(0,node(110,72,182,'Müşteri|ad · telefon',0)+edge('M19 70 H201','line'))+
        group(1,node(490,72,182,'Sipariş|sipariş no · tutar',0)+edge('M399 70 H581','line'))+
        group(2,edge('M201 72 H399','line')+label(218,54,'1')+label(382,54,'n')+label(300,54,'verir')+
          label(300,135,'Ayşe → 101 ve 102 numaralı siparişler'))),
      ['Ayşe’nin telefonu müşteri kaydında bir kez saklanır.','Her siparişin kendi numarası ve tutarı vardır.',
       'Bire çok ilişkide iki sipariş aynı müşteriye bağlanır. Telefon değişince tek kaydı güncellemek yeterlidir.']],
    station: ['Şekil 14.14 · WeatherStation durumları',
      svg(370,
        group(0,node(97,44,158,'Shutdown',18)+edge('M176 33 H291')+label(234,17,'startup()')+
          edge('M294 54 H179')+label(230,74,'shutdown()')+node(376,44,164,'Waiting',18))+
        group(1,edge('M458 44 H511 V128')+label(542,92,'clock')+
          node(511,151,128,'Collecting',18)+edge('M511 171 V205 H434 V67')+label(473,225,'Veri alındı'))+
        group(2,edge('M358 64 V129')+label(390,97,'Rapor')+node(350,151,146,'Summarising',18)+
          edge('M350 171 V302')+node(350,325,158,'Transmitting',18)+edge('M429 325 H592 V10 H388 V21'))+
        group(3,edge('M306 64 V110 H114 V128')+label(158,93,'calibrate()')+
          node(114,151,158,'Calibrating',18)+edge('M114 171 V303')+
          edge('M330 64 V84 H253 V238 H151 V302')+label(218,222,'test()')+
          node(114,325,158,'Testing',18)+edge('M193 325 H269'))),
      ['Başlatma beklemeye geçirir. Kapatma istasyonu Shutdown durumuna döndürür.',
       'Saat sinyaliyle veri toplanır, ardından beklemeye dönülür.',
       'Rapor isteğinde özet oluşturulur, iletilir ve istasyon yeniden bekler.',
       'Kalibrasyon testi tetikler. Doğrudan test de istenebilir. Sonuç iletilir.']],
    prototype: ['Şekil 17.12 · Arka arkaya test',
      svg(238,group(0,node(93,115,156,'Aynı veri'))+
        group(1,edge('M171 115 H197 V48 H225')+node(308,48,160,'Prototip')+
          edge('M197 115 V182 H225')+node(308,182,160,'Gerçek sistem'))+
        group(2,edge('M388 48 H497 V91')+edge('M388 182 H497 V139')+
          node(497,115,184,'Karşılaştırıcı')+label(497,218,'Fark raporu')+edge('M553 135 V197'))),
      ['İki çalıştırmada aynı girdiyi kullan.','Prototip ve ürün kendi sonuçlarını üretir.',
       'Farklı sonuçları raporla. Doğru yanıtı belirlemek için gereksinime dön.']],
    cleanroom: ['Şekil 22.10 · Cleanroom süreci',
      svg(324,
        group(0,node(103,40,186,'Biçimsel tanım')+edge('M196 40 H220')+node(308,40,170,'Artımları seç'))+
        group(1,node(103,151,186,'İşletimsel profil')+edge('M103 171 V243')+node(103,266,186,'İstatistiksel testler'))+
        group(2,edge('M393 40 H415')+node(508,40,180,'Programı oluştur')+
          edge('M508 60 V129')+node(508,151,180,'Statik doğrula'))+
        group(3,edge('M508 171 V243')+node(508,266,180,'Artımı ekle')+
          edge('M418 266 H395')+edge('M196 266 H220')+node(308,266,170,'Sistemi test et'))+
        group(4,edge('M308 246 V94 H458 V63','return')+label(361,119,'Kusur varsa'))),
      ['Sistem davranışını tanımla, müşteriyle artımları seç.','Paralelde kullanım sıklıklarından testleri hazırla.',
       'Programı yapılandırılmış biçimde oluştur ve çalıştırmadan denetle.','Artımı birleştir ve istatistiksel testleri uygula.',
       'Kusur bulunduğunda programı gözden geçir, doğrula ve yeniden sına.']],
    bench: ['Şekil 23.17 · Test çalışma tezgâhı',
      svg(328,group(0,node(112,42,202,'Test yöneticisi')+edge('M213 42 H278')+
          node(385,42,210,'Test verisi üreteci'))+
        group(1,edge('M385 62 V91 H114 V123')+node(114,146,178,'Kâhin')+
          edge('M385 91 V123')+node(385,146,174,'Program'))+
        group(2,node(385,222,158,'Dinamik analizör')+edge('M385 166 V199')+
          node(534,222,108,'Simülatör')+edge('M534 202 V146 H475'))+
        group(3,edge('M114 166 V266')+label(163,200,'Beklenen')+
          edge('M298 146 H260 V288 H215')+label(258,126,'Gerçek')+
          node(114,288,196,'Dosya karşılaştırıcı')+edge('M114 308 V318 H385 V311')+node(385,288,174,'Rapor üreteci'))),
      ['Yönetici çalıştırmayı düzenler, üreteç veriyi hazırlar.','Aynı veriyle kâhin beklenen, program gerçek çıktıyı üretir.',
       'Analizör yürütmeyi kaydeder, simülatör ortamı canlandırır.','Gerçek ve beklenen sonuçlar karşılaştırılır. Farklar rapora girer.']],
    network: ['Şekil 5.6 · İlk planın etkinlik ağı',
      svg(350,
        group(0,node(56,42,88,'T1 · 8')+node(56,214,88,'T2 · 15')+node(56,308,88,'T4 · 10'))+
        group(1,edge('M100 42 H155')+node(202,42,88,'T3 · 15')+edge('M100 42 H128 V126 H155')+
          node(202,126,88,'T7 · 20')+edge('M128 126 V201 H155')+edge('M100 214 H155')+
          node(202,206,88,'T6 · 5')+edge('M100 214 H128 V272 H155')+edge('M100 308 H140 V284 H155')+
          node(202,280,88,'T5 · 10')+edge('M100 308 H112 V334 H300 V307 H313')+node(360,307,88,'T8 · 25'))+
        group(2,edge('M246 42 H313')+edge('M246 206 H270 V54 H313')+node(360,42,88,'T9 · 15')+
          edge('M246 126 H290 V194 H313')+edge('M246 280 H290 V218 H313')+node(360,206,88,'T10 · 15'))+
        group(3,edge('M404 42 H467')+node(519,42,98,'T11 · 7')+edge('M519 62 V103')+
          node(519,126,98,'T12 · 10')+edge('M519 146 V183')+edge('M404 206 H467')+
          edge('M404 307 H519 V229')+node(519,206,98,'Bitiş',20))),
      ['Kutuda görev ve iş günü sayısı var. T1, T2 ve T4 öncül beklemez.',
       'T6 hem T1 hem T2’ye, T5 hem T2 hem T4’e bağlıdır. T8 yalnız T4’ü bekler.',
       'T9 için T3 ile T6, T10 için T7 ile T5 tamamlanmalı.',
       'T9 → T11 → T12 zinciri 55. günde biter. T10 ve T8 daha önce bittiği için proje süresini T12 belirler.']],
    atm: ['Şekil 8.1 · ATM’nin bağlamı',
      hub('ATM sistemi',['Güvenlik','Şube muhasebesi','Hesap veritabanı','Şube gişesi','Kullanım veritabanı','Bakım sistemi']),
      ['Merkezde sınırını belirlediğimiz ATM var. Çizgiler bağlantıları gösterir.',
       'Güvenlik sistemi ATM’nin dışındadır.','Şube muhasebesi ayrı bir hizmettir.',
       'Hesap bilgisi için veritabanıyla bağlantı gerekir.','Gişenin sunduğu yazdırma ve yedekleme hizmetleri dışarıda kalır.',
       'Kullanım veritabanı ağın kullanımını izler.','Bakım sistemi de çevredeki altı komşudan biridir.']],
    dfd: ['Alıştırma 8.2 · ATM’den para çekme',
      svg(464,
        group(0,label(160,18,'Kart + PIN')+edge('M160 33 V58')+node(160,80,186,'Kartı doğrula',20)+
          edge('M253 80 H358')+label(305,62,'Kart bilgisi')+node(467,80,214,'Hesap veritabanı',0))+
        group(1,edge('M160 100 V168')+label(240,134,'Doğrulanmış kart')+
          edge('M467 100 V190 H270')+label(380,172,'Bakiye')+node(160,190,214,'Bakiyeyi kontrol et',20)+
          label(29,161,'Tutar')+edge('M10 190 H50'))+
        group(2,edge('M160 210 V278')+label(238,244,'Onaylı tutar')+node(160,300,186,'Hesaptan düş',20)+
          edge('M253 300 H552 V103')+label(400,282,'Yeni bakiye'))+
        group(3,edge('M160 320 V383')+label(245,350,'Ödeme talimatı')+node(160,405,186,'Parayı ver',20)+
          edge('M253 405 H396')+label(324,387,'İşlem kaydı')+node(491,405,184,'İşlem kayıtları',0)+
          edge('M160 425 V445')+label(248,449,'Para + makbuz'))),
      ['Kart bilgisi hesap veritabanında doğrulanır.','Doğrulanmış kart, tutar ve bakiye aynı işleme girer.',
       'Onaylı tutar hesaptan düşülür. Yeni bakiye depoya yazılır.','Ödeme talimatı para ve makbuza dönüşür. Kayıt ayrı depoya gider.']],
    oven: ['Şekil 8.5–8.7 · Çorbayı yarım güçte ısıtma',
      svg(416,
        group(0,node(300,32,158,'Bekliyor',20))+
        group(1,edge('M221 32 H120 V99')+label(113,16,'Yarım güç')+node(120,121,164,'300 W',20))+
        edge('M379 32 H480 V99')+label(485,16,'Tam güç')+node(480,121,164,'600 W',20)+
        edge('M480 141 V171 H300 V195')+
        group(2,edge('M120 141 V171 H300 V195')+label(205,154,'Zamanlayıcı')+node(300,218,164,'Süre ayarla',20)+
          edge('M382 218 h62 v-31 h-87 v8')+label(485,207,'Rakam'))+
        group(3,edge('M267 238 V270 H133 V306')+label(119,252,'Kapı kapalı')+node(133,328,146,'Hazır',20))+
        group(4,edge('M133 348 V385 H225')+label(84,383,'Başlat')+node(300,385,146,'Çalışıyor',20))+
        group(5,edge('M333 238 V270 H467 V306')+label(489,252,'Kapı açık')+node(467,328,164,'Devre dışı',20)+
          edge('M373 385 H467 V351')+label(520,385,'Kapı açık'))+
        group(6,edge('M385 328 H209')+label(297,310,'Kapı kapalı'))),
      ['Beklerken saat görünür. Bir güç seçimi beklenir.','Yarım güç 300 W, tam güç 600 W seçer.',
       'Zamanlayıcı süre ayarına geçirir. Rakam girdikçe aynı durumda kalırsın.',
       'Kapı kapalıysa fırın hazırdır. Açıkken başlatılamaz.','Başlat olayı Operation üst durumuna geçirir.',
       'Pişirme sırasında kapıyı açınca fırın devre dışı kalır.','Kapıyı kapatınca Hazır durumuna dönülür. Yeniden başlatmak gerekir.']],
    classes: ['Şekil 8.10–8.13 · Tür ve parça ilişkileri',
      svg(272,
        group(0,node(145,61,230,'Kütüphane öğesi|başlık|ödünçVer()',0)+edge('M30 50 H260 M30 72 H260','line'))+
        group(1,edge('M145 175 V104','triangle')+node(145,195,190,'Basılı öğe',0)+
          label(145,244,'Bir türüdür'))+
        group(2,node(450,61,212,'Ders paketi',0)+edge('M450 146 V84','diamond')+
          edge('M370 177 V146 H530 V177','line')+node(370,197,118,'Slayt',0)+node(530,197,118,'Ödev',0)+label(450,244,'Parçasıdır'))),
      ['Ad, öznitelik ve işlem ayrı bölmelerdedir.','Basılı öğe bir kütüphane öğesidir. Boş üçgen üst sınıfa bakar.',
       'Ders paketi slayt ve ödevi içerir. Boş elmas bütüne değer.']],
    layers: ['Şekil 14.10 ve 14.12 · İstasyon katmanları',
      svg(278,['Arayüz|CommsController · WeatherStation','Veri toplama|WeatherData · Cihaz durumu',
        'Cihazlar|Termometre · Anemometre · Barometre'].map((n,i) =>
        group(i,(i ? edge('M300 '+(i*92-19)+' v30') : '')+node(300,44+i*92,462,n,3))).join('')),
      ['Arayüz dış isteği alır ve istasyonun hizmetlerini sunar.','Veri katmanı ölçümleri toplar ve özetler.',
       'Cihazlar sıcaklık, rüzgâr ve basınç ölçümlerini sağlar.']],
    sequence: ['Şekil 14.13 · Hava raporu için mesaj sırası',sequence(),
      ['Dış sistem rapor ister.','Denetleyici beklemeden alındı mesajı yollar.','İstek istasyona devredilir.',
       'İstasyon özet ister ve bekler.','Kesikli ok özetin dönüşüdür.','İstasyon veriyi iletmesi için denetleyiciye verir.',
       'Denetleyici raporu dış sisteme gönderir.','Dış sistem alındığını bildirir.']],
    xp: ['Şekil 17.4 · XP sürüm döngüsü',flow(['Hikâye seç','Görevlere böl','Sürümü planla','Geliştir ve birleştir|Test et','Yayımla','Değerlendir'],true),
      ['Müşteri en değerli hikâyeleri seçer.','Ekip küçük işlerin süresini tahmin eder.',
       'Öncelik ve zamana göre sürüm kapsamı belirlenir.','Önce test yazılır. Kod eklenip bütün testler çalıştırılır.',
       'Kullanılabilir küçük sürüm teslim edilir.','Geri bildirim bir sonraki hikâye seçimini değiştirir.']],
    rad: ['17.3 · RAD ortamı',hub('VTYS',['SQL','Arayüz üreteci','Ofis bağlantıları','Rapor üreteci']),
      ['Merkezde veritabanı yönetim sistemi bulunur.','SQL veriyi tanımlama ve sorgulamada kullanılır.',
       'Formlar görsel araçlarla oluşturulur.','Ofis bağlantısı veriyi başka uygulamalara taşır.','Rapor üreteci seçilen kayıtları sunar.']],
    vmodel: ['Şekil 22.3 · Geliştirme ve test planları',
      svg(352,edge('M90 35 L300 316 L510 35','line')+
        [['Gereksinimler','Kabul testi'],['Sistem tanımı','Sistem entegrasyonu'],['Sistem tasarımı','Alt sistem|entegrasyonu'],['Ayrıntılı tasarım','Birim testi']].map(([l,r],i)=>{
          const x=95+i*36,y=35+i*72;
          return group(i,edge(`M${x+86} ${y} H${600-x-94}`,'return')+node(x,y,172,l)+node(600-x,y,180,r));
        }).join('')+node(300,317,144,'Kodlama')),
      ['Kullanıcı gereksinimleri kabul planını belirler.','Sistem tanımından sistem entegrasyon testleri çıkar.',
       'Tasarım alt sistemlerin birlikte çalışmasına ölçüt verir.','Ayrıntılı tasarımı birim testine bağla. Kodlamadan sonra sağ koldan yukarı ilerle.']],
    inspection: ['Şekil 22.6 · Program denetimi',flow(['Planlama','Genel bakış','Bireysel hazırlık','Denetim toplantısı','Yeniden çalışma','İzleme']),
      ['Moderatör ekibi ve takvimi belirler.','Ekibe ürünün amacı anlatılır.','Her denetçi kontrol listesiyle bağımsız okur.',
       'Okuyucu sunar, yazman kusurları kaydeder. Süre en çok iki saattir.','Yazar kusurları düzeltir.','Moderatör düzeltmeleri kontrol eder.']],
    types: ['Şekil 23.1 · Test düzeyleri ve sistem testi türleri',
      svg(232,group(0,node(126,44,216,'Bileşen testi|Geliştirici'))+
        group(1,edge('M234 44 H363')+node(474,44,216,'Sistem testi|Bağımsız ekip'))+
        group(2,edge('M474 74 V110 H136 V155')+node(136,187,242,'Entegrasyon|Etkileşim kusurları'))+
        group(3,edge('M474 110 V155')+node(474,187,242,'Sürüm|Gereksinimlere uyum'))),
      ['Parçaların yerel davranışını kontrol et.','Birleştirilmiş bütünü yazılı gereksinimlerle karşılaştır.',
       'Parçalar arasında ortaya çıkan hataları ara.','Yayımlanacak sürümü dışarıdan dene. Müşteriyle kabul testi yapılabilir.']],
    testing: ['Şekil 23.2 · Test adımları ve çıktıları',
      flow(['Tasarla|Test durumları','Hazırla|Test verisi','Çalıştır|Gerçek sonuçlar','Karşılaştır|Test raporları']),
      ['Amaç ve beklentiyi yaz. Örneğin 21 üçüncü sırada bulunmalı.','Diziyi ve aranacak 21 değerini hazırla.',
       'Aramayı çalıştır ve dönen konumu kaydet.','Gerçek ve beklenen konumu aynı numaralandırmayla karşılaştır. Farkı raporla.']],
    boxes: ['Şekil 23.4 ve 23.12 · İki test bakışı',
      svg(232,group(0,label(300,18,'Kara kutu · Dış davranış')+node(300,65,224,'Arama işlemi')+
        label(86,65,'Dizi ve anahtar')+edge('M157 65 H185')+edge('M412 65 H457')+label(522,65,'Konum'))+
        group(1,label(300,123,'Beyaz kutu · İç yapı')+node(90,181,140,'Ortayı bul')+
          edge('M160 181 H200')+node(275,181,144,'Karşılaştır')+
          edge('M347 181 H390 V153 H425')+edge('M390 181 V207 H425')+
          node(504,153,150,'Sol bölüm')+node(504,207,150,'Sağ bölüm'))),
      ['Gereksinimden girdi ve beklenen konum çıkar. Arama kodunu bilmen gerekmez.',
       'Eşitlik yoksa hangi yarıya gidildiğini incele. İki dalı da çalıştıracak anahtarlar seç.']],
    paths: ['Şekil 23.16 · İkili aramanın kontrol akışı',
      svg(348,group(0,node(300,38,184,'Aralık var mı?',20)+edge('M392 38 H452')+label(422,21,'Hayır')+node(522,38,134,'Bulunamadı'))+
        group(1,edge('M300 58 V118')+label(329,88,'Evet')+node(300,140,186,'Orta = aranan?',20)+
          edge('M393 140 H452')+label(422,123,'Evet')+node(522,140,134,'Bulundu'))+
        edge('M300 160 V210')+label(335,183,'Hayır')+node(300,232,190,'Orta &lt; aranan?',20)+
        group(2,edge('M395 232 H474 V287')+label(436,215,'Evet')+node(474,309,202,'Alt sınırı artır')+
          edge('M575 309 H592 V92 H382 V61'))+
        group(3,edge('M205 232 H126 V287')+label(163,215,'Hayır')+node(126,309,202,'Üst sınırı azalt')+
          edge('M25 309 H9 V38 H205'))),
      ['Boş diziyle aralık koşulu hemen yanlış çıkar.','[1, 2, 3] içinde 2 ilk karşılaştırmada bulunur.',
       '3 için orta değer küçük kalır. Alt sınırı artırıp döngüye dön.','1 için üst sınırı azalt. Üç karar ve dört bağımsız yol var.']],
    risk: ['Şekil 5.10 · Risk yönetim döngüsü',
      flow(['Tanımlama|Olası riskler','Analiz|Öncelikli liste','Planlama|Önlemler ve B planı','İzleme|Güncel değerlendirme'],true),
      ['Tek veritabanı uzmanının ayrılabileceğini kaydet.','Olasılık ve etkiyle diğer risklere göre sırala.',
       'Bilgiyi eşli çalışmayla paylaşarak kaybın etkisini azalt.','İlerleme toplantısında sinyalleri incele, gerekirse listeye geri dön.']]
  };

  // Her satır görev süresini ve varsa öncül görev numaralarını içerir.
  const shortPlan = [[8],[15],[15,1],[10],[10,2,4],[5,1,2],[20,1],[25,4],[15,3,6],[15,5,7],[7,9],[10,11]];
  const longPlan = [[10],[15,1],[10,1,2],[20],[10],[15,3,4],[20,3],[35,7],[15,6],[5,5,9],[10,9],[20,10],[35,3,4],[10,8,9],[20,12,14],[10,15]];
  function schedule(rows){
    const tasks = [];
    rows.forEach(([days,...deps],i) => {
      const start = Math.max(0,...deps.map(n => tasks[n-1].end));
      tasks.push({name:'T'+(i+1), days, deps, start, end:start+days});
    });
    const total = Math.max(...tasks.map(t => t.end));
    // Geri geçişte ardılların en geç başlama zamanından bolluk bulunur.
    for(let i=tasks.length-1;i>=0;i--){
      const next = tasks.filter(t => t.deps.includes(i+1));
      const latestEnd = Math.min(total,...next.map(t => t.latest));
      tasks[i].latest = latestEnd - tasks[i].days;
      tasks[i].slack = latestEnd - tasks[i].end;
    }
    const critical = tasks.filter(t => !t.slack).map(t => t.name).join(' → ');
    const unit = 340/total;
    const body = tasks.map((t,i) => {
      const y = 55 + i*26;
      return `<g class="${t.slack ? 'normal' : 'critical'}">`+
        label(28,y,t.name)+label(98,y,t.deps.map(n=>'T'+n).join(', ')||'–')+
        label(185,y,t.days)+
        `<rect x="${225+t.start*unit}" y="${y-7}" width="${t.days*unit}" height="14" rx="3"/>
         <rect class="slack" x="${225+t.end*unit}" y="${y-6}" width="${t.slack*unit}" height="12"/>`+
        label(616,y,t.start+'–'+t.end)+label(693,y,t.slack)+'</g>';
    }).join('');
    return svg(72+26*tasks.length,label(28,21,'İş')+label(98,21,'Öncül')+label(185,21,'Süre')+
      label(225,21,'0')+label(395,21,'İş günü')+label(560,21,total)+label(616,21,'Aralık')+label(693,21,'Pay')+body,724)+
      `<p><b>${total} gün</b> · ${critical}</p>`;
  }
  function gantt(host){
    host.innerHTML = `<figcaption>Şekil 5.5 ve 5.15 · Gantt ve kritik yol</figcaption>
      <select aria-label="Görev tablosu">
        <option>12 görev · İlk plan</option><option>12 görev · T5 artık 40 gün</option><option>16 görev · Alıştırma 5.6</option>
      </select>
      <p class="muted">Koyu mavi görevler kritik yolu, gri uzantılar gecikme payını gösterir.</p>
      <div class="ym-draw" tabindex="0" role="region" aria-label="Görev süreleri ve bağımlılıklar"></div>
      <div role="status" class="anim-note"></div>`;
    const select = host.querySelector('select');
    function draw(){
      const i = select.selectedIndex;
      const plan = i===2 ? longPlan : shortPlan.map((row,j) => i===1 && j===4 ? [40,2,4] : row);
      const drawing = host.querySelector('.ym-draw');
      drawing.innerHTML = schedule(plan);
      drawing.querySelector('svg').removeAttribute('aria-hidden');
      host.querySelector('[role=status]').replaceChildren(drawing.querySelector('p'));
    }
    select.addEventListener('change',draw);
    draw();
  }

  let playing;
  function pause(){
    if(!playing) return;
    clearInterval(playing.timer);
    playing.button.textContent = 'Oynat';
    playing = null;
  }
  document.addEventListener('visibilitychange', () => { if(document.hidden) pause(); });

  function mount(host){
    const key = host.dataset.fig;
    if(key === 'gantt') return gantt(host);
    const [title,drawing,notes] = diagrams[key];
    host.innerHTML = `<figcaption>${title}</figcaption>
      <div class="ym-draw" role="region" tabindex="0" aria-label="${title}">${drawing}</div>
      <div class="ym-controls">
        <button type="button" class="btn" data-prev>← Geri</button>
        <button type="button" class="btn primary" data-play>Oynat</button>
        <button type="button" class="btn" data-next>İleri →</button>
        <span class="anim-step"></span>
      </div>
      <div role="status" class="anim-note"></div>`;
    const graph = host.querySelector('svg');
    const shapes = {arrow:'M0 0 L10 5 L0 10 Z',async:'M0 0 L10 5',triangle:'M0 0 L10 5 L0 10 Z',diamond:'M0 5 L5 0 L10 5 L5 10 Z'};
    graph.insertAdjacentHTML('afterbegin','<defs>'+Object.entries(shapes).map(([type,path]) =>
      `<marker id="${key}-${type}" markerWidth="13" markerHeight="13" refX="10" refY="5" viewBox="-1 -1 12 12" markerUnits="userSpaceOnUse" orient="auto"><path d="${path}" class="head ${type}"/></marker>`
    ).join('')+'</defs>');
    graph.querySelectorAll('path:not(.head):not(.line):not(.dashed)').forEach(path => {
      const type = path.getAttribute('class');
      path.setAttribute('marker-end',`url(#${key}-${type==='return'?'arrow':type})`);
    });
    const prev = host.querySelector('[data-prev]'), next = host.querySelector('[data-next]');
    const play = host.querySelector('[data-play]'), end = notes.length-1;
    let step = 0;
    function show(n){
      step = n;
      graph.querySelectorAll('[data-phase]').forEach(g => g.classList.toggle('active',+g.dataset.phase===step));
      host.querySelector('.anim-step').textContent = (step+1)+' / '+notes.length;
      host.querySelector('[role=status]').textContent = notes[step];
      const frame = graph.parentElement;
      if(frame.scrollWidth > frame.clientWidth){
        const active = graph.querySelector('.active');
        const target = (active.querySelector('rect') || active).getBoundingClientRect();
        const bounds = frame.getBoundingClientRect();
        if(target.left < bounds.left || target.right > bounds.right){
          frame.scrollLeft += (target.left + target.right - bounds.left - bounds.right)/2;
        }
      }
      prev.disabled = step===0;
      next.textContent = step===end ? 'Başa dön' : 'İleri →';
      if(step===end) pause();
    }
    prev.onclick = () => { pause(); show(step-1); };
    next.onclick = () => { pause(); show(step===end ? 0 : step+1); };
    play.onclick = () => {
      const stop = playing && playing.button===play;
      pause();
      if(stop) return;
      if(step===end) show(0);
      play.textContent = 'Duraklat';
      playing = {button:play,timer:setInterval(() => show(step+1),3000)};
    };
    show(0);
  }
  return {mount,pause};
})();
