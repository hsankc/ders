// Drone sistemleri: 7 modül + etkileşimli sahneler. t3-motion.js'ten sonra, t3-app.js'ten önce yüklenir.
(function (D, checks, M) {
  'use strict';
  const ap = 'https://ardupilot.org/copter/docs/';
  const apd = 'https://ardupilot.org/dev/docs/';
  const bf = 'https://betaflight.com/docs/wiki/';
  const px = 'https://docs.px4.io/main/en/';
  const oscar = 'https://oscarliang.com/';
  function course({steps, example, ...m}) {
    checks[m.id] = steps.map(s => s[2]);
    D.modules.push({
      ...m, group: 'Drone sistemleri', status: 'ready', toolsAt: {},
      needs: steps.map(s => s[0]), lessons: steps.map(s => s.slice(0, 2)),
      code: {lang: 'JavaScript · Tarayıcı konsolu veya Node.js', text: example}
    });
  }

  /* ---------------- 1. Aerodinamik ve drone tipleri ---------------- */
  course({
    id: 'drone-aero', title: 'Uçuş fiziği ve drone tipleri',
    desc: 'Yaw nasıl oluşur, pervane havayı nasıl iter, vortex ring neden tehlikeli, multirotor, sabit kanat ve VTOL farkı.',
    steps: [
      ['Dört eksen: gaz, roll, pitch, yaw',
       'Multirotorda hareketli kanat yüzeyi yoktur. Bütün kontrol motor hızlarındaki farklarla yapılır.\nGaz bütün motorları birlikte hızlandırır. Roll sağ ve sol motorlar arasındaki farktır, pitch ön ve arka arasındaki farktır.\nYaw daha incedir. Her pervane döndüğü yönün tersine gövdeye bir tepki torku uygular. Quad’da çapraz çiftler aynı yöne döner (iki CW, iki CCW), böylece torklar birbirini dengeler. CW çifti hızlanıp CCW çifti yavaşlarsa toplam itki aynı kalır ama tork dengesi bozulur ve gövde CW çiftin tersine, yani CCW döner.',
       ['CW dönen çift hızlanırsa gövde hangi yöne döner?', 'CCW, tepki torku yüzünden', 'CW, pervanelerle aynı yöne']],
      ['Pervane havayı nasıl iter? Disk yükü',
       'Pervane bir “aktüatör diski” gibi düşünülür. Diskten geçen havayı aşağı hızlandırır, hava da tepki olarak aracı yukarı iter.\nAskıda kalmak için gereken indüklenmiş hız yaklaşık v = √(T / (2ρA)) ile bulunur. T itki, ρ hava yoğunluğu (deniz seviyesinde ≈ 1,225 kg/m³), A toplam pervane disk alanıdır.\nİdeal güç P = T × v’dir. Disk alanı büyüdükçe aynı itki için gereken hız ve güç düşer. Bu yüzden büyük ve yavaş pervaneler daha verimlidir, küçük ve hızlı pervaneler daha çeviktir. Gerçek güç idealin üstündedir; aradaki farkı “figure of merit” anlatır.',
       ['Aynı ağırlıkta pervane çapı büyürse ideal güç?', 'Düşer', 'Artar']],
      ['Yer etkisi, rüzgâr ve irtifa',
       'Yere yaklaşık bir pervane çapı kadar yakınken aşağı akış yere çarpar ve aynı güçle biraz daha fazla itki elde edilir. Kalkış ve inişte araç “yastık” üstündeymiş gibi davranır, bazen de zıplar.\nRüzgârda araç konumunu korumak için rüzgâra doğru eğilir. Eğim büyüdükçe itkinin dikey bileşeni azalır, motorlar daha çok çalışır ve batarya daha hızlı biter. Rüzgâr dönüşte arkadan değil önden gelebilir, bu yüzden dönüş için pay bırakılır.\nSıcak hava ve yüksek rakım havanın yoğunluğunu düşürür. Aynı itki için daha yüksek devir gerekir.',
       ['Yoğunluk düşünce aynı itki için ne gerekir?', 'Daha yüksek pervane devri', 'Daha düşük devir']],
      ['Vortex ring state (VRS)',
       'Araç kendi aşağı akışının içine hızlı ve dik bir şekilde inerse pervane ucundaki girdaplar halka gibi kapanır. Pervane, kendi itip geri gelen havayı tekrar emer.\nSonuç: gaz verildiği hâlde itki toparlanmaz, araç sallanır ve hızla düşer. Özellikle dikey iniş hızı, askıdaki indüklenmiş hıza yaklaştığında risk artar.\nÇıkış ve önleme: dik ve hızlı alçalma yerine ileri hareketle, çapraz bir açıyla in. Yaşarsan yatay olarak temiz havaya geç. ArduPilot gibi yazılımlar alçalma hızını parametreyle sınırlar.',
       ['VRS’den kaçınmanın en iyi yolu?', 'İleri hareketle açılı alçalmak', 'Tam dik ve hızlı alçalmak']],
      ['Multirotor çeşitleri',
       'Tricopter: üç motor, arka motor bir servo ile eğilerek yaw üretir. Quad: en basit ve yaygın olanı. Hexa ve octo: daha fazla itki ve yedeklilik sağlar. Altı ve daha fazla motorda bir motor düşerse yazılım bazen kontrollü iniş yapabilir.\nKoaksiyel (örneğin X8): her kolda üst üste iki motor vardır. Kompakttır ama alttaki pervane üsttekinin akışında çalıştığı için verim kaybı olur.\nGövde şekilleri: X (simetrik), H (geniş orta alan), deadcat (ön kollar açık, kamerada pervane görünmez).',
       ['Bir motor kaybını tolere etme şansı hangisinde daha yüksek?', 'Hexa veya octo', 'Tricopter']],
      ['Sabit kanat, helikopter ve VTOL',
       'Sabit kanat kaldırmayı ileri hız ve kanat profiliyle üretir. Uzun menzil ve süre sunar ama piste veya fırlatmaya ihtiyaç duyar. Kumanda yüzeyleri aileron, elevatör ve rudder’dır. Havada durmak için tutunma hızının üstünde uçmak zorundadır.\nHelikopter tek büyük rotor ve kolektif/çevrimsel hatve ile verimli asılı kalır ama mekanik olarak karmaşıktır.\nVTOL ikisini birleştirir. Quadplane’de ayrı kaldırma motorları ve itici motor vardır. Tiltrotor’da motorlar döner. Tailsitter kuyruğu üstüne oturur ve uçarken yatar. En kritik an geçiş fazıdır: kanat yeterli hıza ulaşmadan kaldırma motorları kapatılmamalıdır.',
       ['VTOL’da en kritik faz?', 'Asılı uçuştan ileri uçuşa geçiş', 'Batarya takma']]
    ],
    example: `// İndüklenmiş hız ve ideal askı gücü (aktüatör diski modeli)
const kutle = 1.6, g = 9.81, rho = 1.225;     // kg, m/s², kg/m³
const pervaneInc = 10, motor = 4;
const r = pervaneInc * 0.0254 / 2;             // metre
const A = motor * Math.PI * r * r;              // toplam disk alanı
const T = kutle * g;                            // N
const v = Math.sqrt(T / (2 * rho * A));         // m/s
const P = T * v;                                // ideal W
console.log({A: A.toFixed(3), v: v.toFixed(2), idealW: P.toFixed(0),
  gercekciW: (P / 0.65).toFixed(0) + " (FM≈0,65 varsayımı)"});`,
    say: 'Öğrencilere yaw’ı anlatırken önce masada dönen bir pervanenin gövdeyi ters yöne ittirdiğini gösteririm. Sonra “CW çiftini hızlandırırsak ne olur?” diye sorarım. Tahmin ettikten sonra simülasyonda deneriz. Vortex ring’i ise mutlaka uçuş öncesi brifinge koyarım, çünkü dik ve hızlı alçalma yeni pilotların en sık yaptığı hatalardan biridir.',
    quiz: [
      ['Quad’da yaw kontrolü nasıl sağlanır?', ['Kuyruk rotoruyla', 'CW ve CCW çiftlerin hız farkıyla', 'Kanatçıkla'], 1, 'Toplam itki sabit tutulup tork dengesi değiştirilir.'],
      ['Disk alanı iki katına çıkarsa ideal indüklenmiş hız yaklaşık?', ['√2’ye bölünür', 'İki katına çıkar', 'Değişmez'], 0, 'v = √(T/2ρA), A iki katına çıkınca v √2’ye bölünür.'],
      ['Yer etkisi yaklaşık hangi yükseklikte belirgindir?', ['Bir pervane çapı civarı', '50 metre', 'Sadece suyun üstünde'], 0, 'Yüksekliği pervane çapıyla kıyasla.'],
      ['Dik ve hızlı alçalırken gaz verdiğin hâlde araç düşmeye devam ediyorsa olası sebep?', ['VRS', 'GPS kaybı', 'Pusula hatası'], 0, 'Yatay olarak temiz havaya geç.'],
      ['Sabit kanadın multirotora göre en büyük avantajı?', ['Havada durabilmesi', 'Daha uzun menzil ve süre', 'Dar alanda iniş'], 1, 'Kanat kaldırması enerji açısından verimlidir.'],
      ['Koaksiyel düzenin dezavantajı?', ['Alt pervanenin verim kaybı', 'Yaw yapamaması', 'Daha geniş gövde'], 0, 'Alt pervane hızlanmış akış içinde çalışır.']
    ],
    sources: [
      ['ArduPilot · Çerçeve tipleri', ap + 'connect-escs-and-motors.html'],
      ['ArduPilot · QuadPlane (VTOL)', 'https://ardupilot.org/plane/docs/quadplane-overview.html'],
      ['NASA Glenn · Pervane itkisi', 'https://www.grc.nasa.gov/www/k-12/airplane/propth.html'],
      ['FAA · Helicopter Flying Handbook (vortex ring state)', 'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/helicopter_flying_handbook']
    ]
  });

  /* ---------------- 2. Güç sistemi ve tahrik ---------------- */
  course({
    id: 'drone-guc', title: 'Güç sistemi ve fırçasız tahrik',
    desc: 'Batarya kimyaları, akıllı batarya, BEC, kablo kesiti, kapasitör; fırçasız motor nasıl döner ve ESC ne yapar.',
    steps: [
      ['Batarya kimyaları: LiPo, LiHV, Li-ion',
       'LiPo: hücre başına nominal 3,7 V, dolu 4,2 V. Yüksek akım (C) verir, FPV ve çevik uçuşlar için tercih edilir.\nLiHV: dolu gerilimi 4,35 V’tur, biraz daha fazla enerji sağlar. Şarj cihazında mutlaka LiHV modunu seç.\nLi-ion (18650, 21700 gibi): aynı kütlede daha çok enerji ama daha düşük akım. Uzun menzilli, sakin uçuşlarda uçuş süresini artırır. Daha derine deşarj edilebilir, ama üretici alt sınırına uyulmalı.\nHücre sayısı S ile, paralel grup P ile yazılır: 4S2P = dört seri, iki paralel.',
       ['LiHV dolu hücre gerilimi?', '4,35 V', '3,7 V']],
      ['Deşarj eğrisi, iç direnç ve gerilim çökmesi',
       'Gerilim kapasite azaldıkça düşer. Eğri ortada düz, sonda diktir. Bu yüzden son yüzde onlarda gerilim hızla çöker.\nYük altında gerilim, iç direnç × akım kadar ani düşer (sag). Gaz açılınca gerilim düşer, gaz kesilince geri gelir. Bu yüzden düşük batarya uyarısında yüklü gerilime değil, dinlenmiş gerilime veya tüketilen mAh’a bakmak daha güvenilirdir.\nSoğuk havada iç direnç artar; bataryayı uçuştan önce ılık tut. İç direnç zamanla artar, bu da yaşlanmanın işaretidir.',
       ['Gaz açılınca gerilimin anlık düşmesinin nedeni?', 'İç direnç × akım', 'Kapasitenin bitmesi']],
      ['Akıllı batarya, BMS ve hücre dengesi',
       'Seri hücreler aynı gerilimde kalmalıdır. Şarjda denge (balance) kablosu ile her hücre ayrı izlenir ve eşitlenir.\nBMS (batarya yönetim sistemi) hücre gerilimini, sıcaklığı ve akımı izler, aşırı şarj ve aşırı deşarjı keser. DJI gibi akıllı bataryalar ayrıca döngü sayısını kaydeder, kalan süreyi hesaplar ve uzun süre kullanılmazsa kendiliğinden depolama gerilimine iner.\nŞarj: genelde 1C güvenli bir başlangıçtır (5000 mAh için 5 A). Şarj yanmaz zeminde ve gözetim altında yapılır. Depolama: hücre başına yaklaşık 3,8 V.',
       ['5000 mAh bataryada 1C şarj akımı?', '5 A', '50 A']],
      ['Güç dağıtımı: PDB, BEC, akım sensörü, kablo',
       'Bataryadan gelen ana güç PDB veya 4’ü 1 arada ESC ile motorlara dağıtılır. Uçuş kontrolcü ve alıcı 5 V ister, bunu BEC (gerilim düşürücü) sağlar. VTX ve kamera bazen 9–12 V ister.\nGüç modülü veya akım sensörü gerilim ve akımı ölçer. Uçuş kontrolcüsü tüketilen mAh’ı hesaplar. Kalibre değilse batarya uyarıları yanlış gelir.\nKablo kesiti AWG ile verilir: sayı küçüldükçe kablo kalınlaşır. Yüksek akımda ince kablo ısınır ve gerilim düşer.\nESC güç girişine düşük ESR’li bir kapasitör takılır. Motorların yarattığı gerilim sıçramalarını emer, hem ESC’yi hem görüntüyü korur. Kapasitörün gerilim değeri batarya geriliminin rahatça üstünde olmalı.',
       ['AWG sayısı küçülünce kablo?', 'Kalınlaşır', 'İncelir']],
      ['Fırçasız motor nasıl döner?',
       'Fırçasız (BLDC) motorda sargılar sabittir (stator), mıknatıslar dönen çanın içindedir (rotor). Üç faz vardır.\nESC fazlara sırayla akım verir. Her adımda bir faz artı, biri eksi, biri boşta kalır. Altı adımda bir elektriksel tur tamamlanır, buna altı adımlı komütasyon denir.\nSensörsüz ESC rotorun konumunu boşta kalan fazdaki geri EMF’nin sıfırdan geçişinden anlar. Bu yüzden çok düşük devirde rotor konumunu bilemez; kalkış anı açık çevrimle yapılır.\nFOC (alan yönlendirmeli kontrol) fazlara sinüs biçiminde akım verir. Daha sessiz ve pürüzsüzdür; gimbal motorlarında ve bazı ESC’lerde kullanılır.',
       ['Sensörsüz ESC rotor konumunu nasıl anlar?', 'Boştaki fazın geri EMF’sinden', 'GPS’ten']],
      ['ESC protokolleri ve telemetri',
       'Eski protokoller (PWM, OneShot, Multishot) analog darbe genişliğidir, kalibrasyon ister. DShot dijitaldir (DShot300, DShot600 gibi). Kalibrasyon gerekmez ve hata kontrolü vardır.\nÇift yönlü (bidirectional) DShot ile ESC her motorun devrini uçuş kontrolcüsüne geri yollar. Betaflight bu bilgiyle RPM filtresi kurar ve motor gürültüsünü tam frekansında temizler.\nESC firmware’leri: BLHeli_S (eski 8-bit), Bluejay (BLHeli_S donanımı için açık kaynak), BLHeli_32 (artık geliştirilmiyor), AM32 (açık kaynak 32-bit).\nMotor zamanlaması (timing) ve demag ayarları senkron kaybını önlemek içindir. Bilmeden değiştirilmez.',
       ['RPM filtresi için gereken?', 'Çift yönlü DShot', 'PWM']]
    ],
    example: `// LiPo: gerilim çökmesi ve kalan enerji tahmini
const hucre = 4, icDirencMilliOhm = 4;   // hücre başı örnek değer
const akim = 40;                          // A
const dinlenmis = 3.85;                   // V/hücre
const sag = akim * icDirencMilliOhm / 1000;
const yuklu = (dinlenmis - sag) * hucre;
console.log("Yüklü gerilim:", yuklu.toFixed(2), "V");
console.log("Hücre başı çökme:", sag.toFixed(3), "V");
// Dinlenmiş gerilim düşükse veya hücreler arası fark büyükse uçuşu bitir.`,
    say: 'Atölyelerde LiPo güvenliğini ilk ders yaparım. Bataryanın etiketini birlikte okuruz: 4S, 1500 mAh, 100C ne demek. Sonra gaz açıldığında gerilimin neden düştüğünü telemetri ekranında gösteririm. Öğrencilerin uyarıları yüklü gerilime değil, dinlenmiş gerilime ve tüketilen mAh’a göre yorumlamasını isterim.',
    quiz: [
      ['4S LiPo tam dolu gerilimi?', ['14,8 V', '16,8 V', '12,6 V'], 1, '4 × 4,2 = 16,8 V; 14,8 V nominaldir.'],
      ['Li-ion paketin LiPo’ya göre avantajı?', ['Daha yüksek akım', 'Aynı kütlede daha fazla enerji', 'Şarj gerektirmemesi'], 1, 'Uzun süreli sakin uçuşlar için uygundur.'],
      ['BEC’in görevi?', ['Batarya gerilimini düşürüp elektroniği beslemek', 'Motoru döndürmek', 'GPS sinyalini güçlendirmek'], 0, 'Genellikle 5 V, bazen 9–12 V sağlar.'],
      ['ESC girişine kapasitör neden takılır?', ['Gerilim sıçramalarını emmek için', 'Kapasiteyi artırmak için', 'Pusulayı korumak için'], 0, 'Düşük ESR’li elektrolitik kapasitör kullanılır.'],
      ['Altı adımlı komütasyonda her adımda kaç faz aktiftir?', ['İki', 'Üç', 'Bir'], 0, 'Biri artı, biri eksi, üçüncüsü boştadır ve geri EMF ölçülür.'],
      ['DShot’ın PWM’ye üstünlüğü?', ['Dijital ve kalibrasyon gerektirmez', 'Daha yavaş', 'Analog olması'], 0, 'Ayrıca hata kontrolü taşır.']
    ],
    sources: [
      ['Oscar Liang · LiPo rehberi', oscar + 'lipo-battery-guide/'],
      ['Oscar Liang · ESC firmware ve protokoller', oscar + 'esc-firmware-protocols/'],
      ['Betaflight · RPM filtresi', bf + 'guides/current/RPM-Filtering'],
      ['ArduPilot · Güç modülü', ap + 'common-powermodule-landingpage.html'],
      ['Battery University · Li-ion temelleri', 'https://batteryuniversity.com/']
    ]
  });

  /* ---------------- 3. Sensörler ve durum kestirimi ---------------- */
  course({
    id: 'drone-sensor', title: 'Sensörler ve konum kestirimi',
    desc: 'IMU, barometre, pusula, GNSS, RTK, optik akış, lidar; sensör füzyonu ve EKF neden gerekli.',
    steps: [
      ['IMU: jiroskop ve ivmeölçer',
       'Jiroskop açısal hızı (derece/saniye) ölçer. Çok hızlı ve temizdir ama entegre edildiğinde zamanla kayar (drift).\nİvmeölçer yer çekimini ve hareketi birlikte ölçer. Uzun vadede yer çekimi yönünü doğru gösterir ama titreşimden çok etkilenir.\nİkisi birbirinin eksiğini kapatır. Uçuş kontrolcüsü IMU’yu saniyede binlerce kez okur. IMU’nun titreşimden yalıtılması (yumuşak montaj, dengeli pervane) bu yüzden çok önemlidir.',
       ['Jiroskopun zayıf yanı?', 'Entegre edilince zamanla kayar', 'Çok yavaş ölçer']],
      ['Sensör füzyonu: tamamlayıcı filtre ve EKF',
       'En basit füzyon tamamlayıcı filtredir: açı = α × (önceki açı + jiroskop × dt) + (1 − α) × ivmeölçer açısı. α 1’e yakındır, yani kısa vadede jiroskopa, uzun vadede ivmeölçere güvenilir.\nEKF (genişletilmiş Kalman filtresi) bunu bütün sensörler için yapar. Her ölçümün ne kadar gürültülü olduğunu bilir ve ona göre ağırlık verir. Konum, hız, yönelim ve sensör yanlılıklarını birlikte tahmin eder.\nArduPilot EKF3, PX4 EKF2 kullanır. EKF sensörlerin birbiriyle tutarsız olduğunu fark ederse “EKF variance” veya “EKF failsafe” uyarısı verir.',
       ['Tamamlayıcı filtrede α 1’e yakınsa kısa vadede neye güvenilir?', 'Jiroskopa', 'İvmeölçere']],
      ['Barometre ve pusula',
       'Barometre hava basıncından irtifa tahmin eder. Pervane rüzgârı ve güneş basıncı etkiler; bu yüzden üstü genelde köpükle kapatılır. Hava basıncı gün içinde değiştiği için mutlak değil, göreli irtifa verir.\nPusula (manyetometre) Dünya’nın manyetik alanından burun yönünü bulur. Güç kabloları, motorlar ve metal yapılar alanı bozar. Bu yüzden pusula GPS direği üstünde, akım hatlarından uzakta durur.\nKalibrasyon montaj değişince veya uzak bir bölgeye gidildiğinde tekrarlanır. Konum tutarken araç gittikçe büyüyen daireler çiziyorsa (toilet bowl) ilk şüpheli pusuladır.',
       ['Toilet bowl uçuşunun ilk şüphelisi?', 'Pusula hatası veya paraziti', 'Batarya kapasitesi']],
      ['GNSS: uydu sayısı, HDOP ve RTK',
       'GNSS uydu konum sistemlerinin genel adıdır: GPS (ABD), GLONASS (Rusya), Galileo (AB), BeiDou (Çin). Çok sistemli alıcı daha fazla uydu görür.\nKonum hatası sadece uydu sayısına değil, uyduların gökyüzündeki dağılımına da bağlıdır. HDOP bu geometrinin ölçüsüdür: küçük HDOP iyi, büyük HDOP kötüdür. Uydular gökyüzüne yayıldıkça HDOP düşer.\nNormal GNSS metre seviyesinde hata yapar. RTK, sabit bir baz istasyonunun düzeltmeleriyle santimetre seviyesine iner; haritalama ve hassas iniş için kullanılır.\nGNSS sinyali zayıftır: binalar, ağaçlar ve yansımalar (multipath) hatayı artırır. Karıştırma (jamming) ve sahte sinyal (spoofing) de risktir.',
       ['HDOP büyükse?', 'Konum geometrisi zayıf, hata büyük', 'Konum daha hassas']],
      ['Optik akış, mesafe sensörleri, hava hızı',
       'Optik akış sensörü aşağı bakan bir kamerayla zeminin kaymasını izler. GPS olmayan iç mekânda yatay hız tahminine yardım eder; doku ve ışık ister.\nLidar veya sonar mesafe sensörü yere olan gerçek yüksekliği ölçer. Arazi takibi ve hassas iniş için kullanılır. Sonar kısa menzillidir ve gürültüden etkilenir; lidar daha uzun menzillidir.\nSabit kanatta pitot tüpüyle hava hızı ölçülür. Tutunma (stall) yer hızına değil hava hızına bağlıdır; rüzgârda ikisi çok farklı olabilir.\nEngel algılama: stereo kameralar, ToF sensörleri veya lidar ile yapılır. DJI gibi ticari araçlarda çok yönlü olabilir.',
       ['Tutunma hangi hıza bağlıdır?', 'Hava hızına', 'Yer hızına']],
      ['Kalibrasyon ve sensör sağlığı',
       'İvmeölçer kalibrasyonu uçuş kontrolcüsünün “düz” kabul ettiği referansı ayarlar. Pusula kalibrasyonu ofset ve ölçek hatalarını düzeltir. Radyo kalibrasyonu kumanda uçlarını eşler.\nUçuş kontrolcüsü sensörleri karşılaştırır: iki IMU arasında fark, aşırı titreşim (clipping) veya pusula tutarsızlığı varsa arm etmeye izin vermez.\nTitreşimi log’dan okuruz. ArduPilot’ta VIBE mesajında titreşim seviyesi ve ivmeölçerin sınırına dayandığı (clip) sayısı görülür. Yüksekse önce pervane, motor ve montaj kontrol edilir.',
       ['Titreşimi loglarda nereden görürsün?', 'VIBE mesajından', 'Pil etiketinden']]
    ],
    example: `// Tamamlayıcı filtre: jiroskop + ivmeölçer
let aci = 0;                  // derece
const alfa = 0.98, dt = 0.004; // 250 Hz
function guncelle(gyroDps, ivmeAci) {
  aci = alfa * (aci + gyroDps * dt) + (1 - alfa) * ivmeAci;
  return aci;
}
for (let i = 0; i < 5; i++) console.log(guncelle(10, 0.5).toFixed(3));`,
    say: 'Sensör füzyonunu öğrencilere iki tanıkla anlatırım: biri hızlı ama zamanla saçmalıyor (jiroskop), diğeri yavaş ama uzun vadede doğruyu söylüyor (ivmeölçer). EKF bu tanıkları güvenilirliklerine göre dinleyen hâkim gibidir. Sonra gerçek bir log açıp titreşim ve GPS kalitesini birlikte yorumlarız.',
    quiz: [
      ['Tamamlayıcı filtre neyi birleştirir?', ['Jiroskop ve ivmeölçeri', 'GPS ve kamerayı', 'Batarya ve ESC’yi'], 0, 'Kısa vadede jiroskop, uzun vadede ivmeölçer.'],
      ['Barometrenin üstüne neden köpük konur?', ['Pervane rüzgârı ve ışığın basınç etkisini azaltmak için', 'Soğutmak için', 'Su geçirmezlik için'], 0, 'Hava akımı basınç okumasını bozar.'],
      ['Pusula nereye yerleştirilir?', ['Akım hatlarından ve motorlardan uzağa', 'ESC’nin üstüne', 'Bataryanın altına'], 0, 'Manyetik parazit yönü bozar.'],
      ['RTK ne sağlar?', ['Santimetre seviyesinde konum', 'Daha uzun uçuş süresi', 'Daha düşük gecikmeli video'], 0, 'Baz istasyonu düzeltmesiyle çalışır.'],
      ['Optik akış neye ihtiyaç duyar?', ['Dokulu ve aydınlık zemin', 'Güçlü GPS', 'Manyetik alan'], 0, 'Düz, parlak veya karanlık zeminde zorlanır.'],
      ['EKF failsafe genelde ne anlama gelir?', ['Sensörler arası tutarsızlık', 'Kumandanın şarjı bitti', 'Pervane kırık'], 0, 'Konum tahmini güvenilmez hâle gelmiştir.']
    ],
    sources: [
      ['ArduPilot · EKF', apd + 'extended-kalman-filter.html'],
      ['ArduPilot · Titreşim ölçümü', ap + 'common-measuring-vibration.html'],
      ['ArduPilot · Pusula kurulumu', ap + 'common-compass-calibration-in-mission-planner.html'],
      ['PX4 · Sensörler', px + 'sensor/'],
      ['ArduPilot · RTK GPS', ap + 'common-rtk-correction.html']
    ]
  });

  /* ---------------- 4. Kontrol yazılımı ---------------- */
  course({
    id: 'drone-kontrol', title: 'Uçuş kontrol yazılımı içeriden',
    desc: 'Kaskad PID döngüleri, titreşim filtreleri, mixer, durum makinesi ve blackbox log analizi.',
    steps: [
      ['Kontrol döngüsü: ölç, karşılaştır, düzelt',
       'Uçuş kontrolcüsü sürekli bir döngü çalıştırır: sensörleri oku, durumu tahmin et, hedefle karşılaştır, hatayı motor komutlarına çevir.\nBetaflight’ta jiroskop döngüsü birkaç kHz’de çalışır. ArduPilot’ta ana döngü genelde 400 Hz civarındadır. Hızlı döngü titreşim ve hızlı manevrada daha iyi tepki verir ama daha temiz sinyal ister.\nPID: P hataya orantılı tepki verir. I birikmiş hatayı (sürekli rüzgâr, ağırlık merkezi kayması) düzeltir. D hatanın değişim hızına bakarak salınımı söndürür.',
       ['Sürekli kayan ağırlık merkezini hangi terim düzeltir?', 'I', 'D']],
      ['Kaskad döngüler',
       'Tek bir PID yerine iç içe döngüler kullanılır. Dıştaki döngü içtekine hedef verir.\nArduPilot’ta konum hatası → hedef hız → hedef ivme ve açı → açı hatası → hedef açısal hız → hız (rate) PID’i → motor.\nBetaflight Acro modunda sadece rate döngüsü vardır: çubuk doğrudan açısal hız ister. Angle modunda üstüne bir açı döngüsü eklenir.\nİç döngü dıştakinden çok daha hızlı olmalıdır. Ayar her zaman içten dışa yapılır: önce rate, sonra açı, sonra konum.',
       ['Ayar hangi sırayla yapılır?', 'İçten dışa: rate, açı, konum', 'Dıştan içe']],
      ['Filtreler ve titreşim',
       'Motorlar ve pervaneler belirli frekanslarda titreşir. Bu gürültü jiroskopa geçerse D terimi onu büyütür, motorlar ısınır ve görüntü titrer.\nAlçak geçiren filtre yüksek frekansları keser ama gecikme ekler. Notch filtresi sadece dar bir frekansı keser. Dinamik notch titreşimin tepe frekansını canlı bulur.\nRPM filtresi motor devrini çift yönlü DShot’tan alır ve tam o frekansı ve harmoniklerini temizler. ArduPilot’taki karşılığı harmonik notch filtresidir.\nKural: önce mekanik sorunu çöz (pervane, vida, montaj), sonra filtrele. Gereğinden fazla filtre gecikme yaratır.',
       ['Fazla filtrelemenin yan etkisi?', 'Gecikme', 'Batarya ısınması']],
      ['Mixer: dört isteği dört motora dağıtmak',
       'PID’lerin çıktısı roll, pitch, yaw ve gaz istekleridir. Mixer bunları her motor için bir sayıya çevirir.\nQuad X’te örneğin: motor = gaz ± roll ± pitch ± yaw. İşaretler motorun konumuna ve dönüş yönüne göre değişir.\nBir motor %100’e veya %0’a dayanırsa istek karşılanamaz (doyma). Yazılım o zaman önceliği ayarlar; genelde yönelim kontrolü gazın önüne konur. Betaflight’taki Airmode düşük gazda bile kontrolü korumak için gazı otomatik kaydırır.',
       ['Motor %100’e dayanınca ne olur?', 'Doyma; istek tam karşılanamaz', 'Daha fazla itki']],
      ['Durum makinesi ve uçuş modları',
       'Yazılım her an bir durumdadır: disarmed, armed, uçuşta, failsafe, iniş. Güvenlik kontrolleri (pre-arm) geçilmeden armed olunamaz.\nArduPilot modları: Stabilize (pilot açı verir, gaz manuel), AltHold (barometreyle irtifa tutar), Loiter (GPS ile konum tutar), RTL (eve dön), Auto (görev), Land, Guided (dış bilgisayardan komut).\nBetaflight: Acro, Angle, Horizon. Ayrıca GPS Rescue ile acil durumda geri dönüş.\nMod değişimi kumandadaki bir anahtara atanır. Modların ne zaman kullanılacağını bilmek pilot eğitiminin temelidir.',
       ['GPS ile konum tutan ArduPilot modu?', 'Loiter', 'Stabilize']],
      ['Blackbox ve log analizi',
       'Uçuş kontrolcüsü uçuş verisini kaydeder. Betaflight’ta Blackbox, ArduPilot’ta DataFlash (.bin) log’u.\nBakılacak şeyler: hedef ve gerçek açısal hızın örtüşmesi, motor çıkışlarının doymaya gidip gitmediği, titreşim, batarya gerilimi ve akımı, GPS uydu sayısı ve HDOP, hata mesajları.\nAraçlar: Betaflight Blackbox Explorer, PID Toolbox, ArduPilot için Mission Planner log analizi, UAV Log Viewer.\nKaza sonrası “ne oldu?” sorusunun cevabı loglardadır. Bakım kaydına log dosyasının adı da yazılır.',
       ['Kaza sonrası ilk bakılacak kaynak?', 'Uçuş logu', 'Pervanenin rengi']]
    ],
    example: `// Basit PID ve quad X mixer
function pid(k, s, hata, dt) {
  s.i += hata * dt;
  const d = (hata - s.onceki) / dt; s.onceki = hata;
  return k.p * hata + k.i * s.i + k.d * d;
}
function mixer(gaz, roll, pitch, yaw) {
  const m = [gaz - roll + pitch - yaw, gaz - roll - pitch + yaw,
             gaz + roll + pitch + yaw, gaz + roll - pitch - yaw];
  return m.map(v => Math.min(1, Math.max(0, v)).toFixed(2));
}
console.log(mixer(0.5, 0.1, 0, 0.05));`,
    say: 'Bir drone’un kaza yaptığında öğrencilere suçu hemen pilota atmamayı öğretirim. Önce log’u açarız: hedef ve gerçek açısal hız ayrıldı mı, motor doymaya mı gitti, titreşim var mı, GPS ne durumda. Bulguyu kanıtla söylemek hem mühendislik hem eğitmenlik açısından en önemli alışkanlık.',
    quiz: [
      ['PID’de D terimi ne yapar?', ['Salınımı söndürür', 'Sürekli hatayı biriktirir', 'Gazı artırır'], 0, 'Hatanın değişim hızına bakar.'],
      ['Betaflight Acro modunda çubuk neyi ister?', ['Açısal hız', 'Mutlak açı', 'GPS konumu'], 0, 'Bırakınca araç olduğu açıda kalır.'],
      ['RPM filtresi neye dayanır?', ['Motor devri telemetrisine', 'Pusulaya', 'Barometreye'], 0, 'Çift yönlü DShot gerekir.'],
      ['Kaskad döngüde iç döngü?', ['Dış döngüden daha hızlıdır', 'Daha yavaştır', 'Aynı hızdadır'], 0, 'Aksi hâlde kararlılık bozulur.'],
      ['Airmode ne sağlar?', ['Sıfır gaza yakınken de kontrolü korur', 'Otomatik iniş', 'Daha uzun menzil'], 0, 'Mixer gazı kaydırarak kontrol payı açar.'],
      ['ArduPilot’ta barometreyle irtifa tutan mod?', ['AltHold', 'Acro', 'Stabilize'], 0, 'Yatayda pilot kontrol eder.']
    ],
    sources: [
      ['ArduPilot · Uçuş modları', ap + 'flight-modes.html'],
      ['ArduPilot · Kontrol mimarisi', apd + 'apmcopter-programming-attitude-control-2.html'],
      ['ArduPilot · Harmonik notch', ap + 'common-imu-notch-filtering.html'],
      ['Betaflight · PID ayar rehberi', bf + 'guides/current/PID-Tuning-Guide'],
      ['Betaflight Blackbox Explorer', 'https://github.com/betaflight/blackbox-log-viewer']
    ]
  });

  /* ---------------- 5. Haberleşme ---------------- */
  course({
    id: 'drone-haberlesme', title: 'Haberleşme: kumanda, telemetri, video, anten',
    desc: 'ELRS ve Crossfire, MAVLink telemetrisi, analog ve dijital FPV, anten polarizasyonu ve link bütçesi.',
    steps: [
      ['Üç ayrı bağlantı',
       'Bir drone’da genelde üç ayrı radyo bağlantısı vardır: kumanda (RC) bağlantısı, telemetri bağlantısı ve video bağlantısı. Bazı sistemler bunları birleştirir (DJI, ELRS içinde telemetri).\nRC bağlantısı en kritik olanıdır; kopması failsafe’i tetikler. Telemetri yer istasyonuna durum bilgisi taşır. Video pilotun gözüdür.\nFarklı frekanslar birbirini daha az bozar. Aynı frekanstaki vericileri birbirine çok yakın koymak alıcıyı sağırlaştırabilir.',
       ['Kopması failsafe’i tetikleyen bağlantı?', 'Kumanda (RC) bağlantısı', 'Video']],
      ['RC sistemleri: ELRS, Crossfire ve diğerleri',
       'ExpressLRS (ELRS) açık kaynaklıdır, 2,4 GHz ve 900 MHz bantlarında çalışır, LoRa modülasyonuyla düşük gecikme ve uzun menzil sunar. Paket hızı yükseldikçe gecikme düşer, menzil azalır.\nTBS Crossfire 868/915 MHz bandında uzun menzilli bir sistemdir. FrSky, Spektrum, FlySky de yaygındır.\nAlıcı uçuş kontrolcüsüne seri hatla bağlanır: CRSF (ELRS/Crossfire), SBUS (FrSky) gibi. Kumandada genelde EdgeTX veya OpenTX çalışır.\nMod 1/Mod 2 çubuk düzenini belirtir. Mod 2’de gaz ve yaw sol çubuktadır. Bölgeye uygun frekans ve çıkış gücü kullanılmalıdır.',
       ['Mod 2’de gaz hangi çubukta?', 'Sol', 'Sağ']],
      ['Telemetri ve MAVLink',
       'Telemetri radyoları (SiK tabanlı 433/868/915 MHz modemler gibi) uçuş kontrolcüsü ile yer istasyonu arasında MAVLink taşır. Wi-Fi, 4G/LTE veya uydu da kullanılabilir.\nMAVLink mesajları: HEARTBEAT (ben buradayım, modum bu), ATTITUDE, GLOBAL_POSITION_INT, SYS_STATUS (batarya), STATUSTEXT (uyarılar). Görev yükleme ve parametre değiştirme de bu kanaldan yapılır.\nTelemetri kaybı genelde uçuşu durdurmaz ama ayarlanabilir bir failsafe’tir (GCS failsafe). Otonom görevlerde önemlidir.',
       ['Aracın canlı olduğunu bildiren MAVLink mesajı?', 'HEARTBEAT', 'MISSION_ITEM']],
      ['FPV video: analog ve dijital',
       'Analog 5,8 GHz video çok düşük gecikmelidir. Sinyal zayıflayınca görüntü yavaş yavaş karlanır, bu yüzden pilot uyarıyı erken görür. Görüntü kalitesi düşüktür.\nDijital sistemler (DJI O3/O4, HDZero, Walksnail Avatar) HD görüntü verir. Sinyal zayıflayınca görüntü donabilir veya bloklaşabilir. HDZero sabit düşük gecikmesiyle yarış için tercih edilir.\nVTX çıkış gücü mW ile ayarlanır. Yüksek güç ısınır; VTX pervane rüzgârı olmadan uzun süre yüksek güçte çalıştırılmamalıdır. Antensiz VTX’e güç vermek onu bozabilir.\nOSD görüntünün üstüne batarya, irtifa, uydu sayısı gibi bilgileri basar.',
       ['Antensiz VTX’e güç vermek?', 'VTX’e zarar verebilir', 'Menzili artırır']],
      ['Antenler ve polarizasyon',
       'Lineer antenler (dipol, monopol, T anten) alıcı ile verici aynı yönde dururken en iyi çalışır. Biri yatay biri dikey olursa sinyal büyük ölçüde kaybolur.\nDairesel polarizasyonlu antenler (yonca, pagoda, lolipop) FPV videoda kullanılır. Araç yattığında daha az etkilenir ve yansımalara karşı daha iyidir. Verici ve alıcı aynı yönde (RHCP-RHCP veya LHCP-LHCP) olmalıdır. Lineer ile dairesel arasında yaklaşık 3 dB kayıp olur.\nYönlü antenler (patch, helikal) dar açıda daha fazla kazanç verir. Diversity alıcılar iki anteni birlikte kullanır.\nAntenleri karbon fiberin arkasına gizleme, kabloyu bükme, uçları pervaneye yakın koyma.',
       ['FPV videoda neden dairesel polarizasyon?', 'Yatış ve yansımalara karşı daha dayanıklı', 'Daha ucuz olduğu için']],
      ['Menzil ve link bütçesi',
       'Link bütçesi: alınan güç = verici gücü + anten kazançları − yol kaybı − diğer kayıplar. Alınan güç alıcının hassasiyetinin üstünde kalmalıdır, aradaki fark pay (margin) olarak bırakılır.\nBoş alan yol kaybı (dB) ≈ 20·log10(mesafe km) + 20·log10(frekans MHz) + 32,44. Mesafe iki katına çıkınca kayıp 6 dB artar.\nDüşük frekans aynı mesafede daha az kayıp yaşar ve engelleri daha iyi aşar; bu yüzden uzun menzil RC’de 900 MHz bandı tercih edilir.\nFresnel bölgesi: anten hattının etrafındaki elips şeklindeki alan engelsiz olmalıdır. Alçak uçuşta yer ve ağaçlar menzili ciddi düşürür.',
       ['Mesafe iki katına çıkınca boş alan kaybı?', 'Yaklaşık 6 dB artar', '2 dB azalır']]
    ],
    example: `// Basit link bütçesi (boş alan)
function fspl(km, mhz) { return 20*Math.log10(km) + 20*Math.log10(mhz) + 32.44; }
const verici = 20, gTx = 2, gRx = 2;     // dBm, dBi
const hassasiyet = -105;                  // dBm, örnek değer
for (const km of [0.5, 1, 2, 5, 10]) {
  const alinan = verici + gTx + gRx - fspl(km, 2400);
  console.log(km + " km", alinan.toFixed(1) + " dBm", "pay:", (alinan - hassasiyet).toFixed(1) + " dB");
}`,
    say: 'Haberleşmeyi anlatırken üç bağlantıyı ayırmayı öğretirim: kumanda, telemetri, video. Bir öğrencinin görüntüsü karlandığında “menzil bitti” demek yerine anteni, polarizasyonu ve VTX gücünü sırayla kontrol etmesini isterim. Link bütçesini konsolda birlikte hesaplayıp mesafe iki katına çıkınca 6 dB kaybın nereden geldiğini gösteririm.',
    quiz: [
      ['ELRS hangi modülasyonu kullanır?', ['LoRa (ve FLRC)', 'AM', 'Analog FM'], 0, 'Düşük gecikme ve uzun menzil sağlar.'],
      ['Lineer antenlerden biri yatay biri dikeyse?', ['Sinyal büyük ölçüde kaybolur', 'Sinyal güçlenir', 'Fark olmaz'], 0, 'Polarizasyon uyuşmazlığı.'],
      ['RHCP verici ile LHCP alıcı?', ['Uyumsuz, büyük kayıp', 'Mükemmel uyum', '3 dB kazanç'], 0, 'Aynı yön kullanılmalı.'],
      ['Analog videonun avantajı?', ['Çok düşük gecikme ve yumuşak sinyal kaybı', 'HD görüntü', 'Şifreleme'], 0, 'Görüntü kalitesi düşüktür.'],
      ['900 MHz bandının 2,4 GHz’e göre avantajı?', ['Aynı mesafede daha az yol kaybı', 'Daha yüksek veri hızı', 'Daha küçük anten'], 0, 'Engelleri daha iyi aşar.'],
      ['Telemetride batarya bilgisini taşıyan MAVLink mesajı?', ['SYS_STATUS', 'HEARTBEAT', 'COMMAND_LONG'], 0, 'Gerilim, akım ve kalan yüzde.']
    ],
    sources: [
      ['ExpressLRS dokümantasyonu', 'https://www.expresslrs.org/'],
      ['MAVLink mesaj listesi', 'https://mavlink.io/en/messages/common.html'],
      ['ArduPilot · Telemetri radyoları', ap + 'common-telemetry-landingpage.html'],
      ['Oscar Liang · FPV anten rehberi', oscar + 'best-fpv-antenna/'],
      ['Oscar Liang · Dijital FPV sistemleri', oscar + 'digital-fpv-system/']
    ]
  });

  /* ---------------- 6. Faydalı yük, görev ve otonomi ---------------- */
  course({
    id: 'drone-gorev', title: 'Faydalı yük, görev planlama ve otonomi',
    desc: 'Gimbal ve kameralar, ilaçlama ve kargo, waypoint ve geofence, fotogrametri GSD hesabı, companion computer ve sürü.',
    steps: [
      ['Gimbal ve kameralar',
       'Gimbal kamerayı gövdenin hareketinden ayırır. Kendi IMU’su ve fırçasız motorlarıyla 2 veya 3 eksende kamerayı sabit tutar. Gövde yatarken kamera ufka bakmaya devam eder.\nKamera türleri: RGB (normal görüntü), termal (kızılötesi, ısı farkı; arama-kurtarma, güneş paneli ve bina denetimi), multispektral (bitki sağlığı, NDVI), lidar (lazerle 3B nokta bulutu; ağaç altını bile ölçebilir).\nAğır yük ağırlık merkezini kaydırır. Yük değişince denge ve ayarlar tekrar kontrol edilir.',
       ['Gimbal kamerayı nasıl sabit tutar?', 'Kendi IMU’su ve motorlarıyla', 'Sadece lastik takozlarla']],
      ['Görev yükleri: ilaçlama, kargo, arama-kurtarma',
       'Tarım ilaçlamasında tank, pompa, nozul ve akış ölçer vardır. Görev hızı ve şerit genişliği uygulanan miktarı belirler. Tank boşaldıkça kütle değişir, kontrol yazılımı bunu tolere etmelidir.\nKargo bırakma servo veya vinçle yapılır. ArduPilot’ta gripper ve winch desteği vardır.\nArama-kurtarmada termal kamera, hoparlör ve ışıldak kullanılır.\nHer yük için sorulması gereken: kütle ve ağırlık merkezi, güç ihtiyacı, titreşim hassasiyeti, kontrol kanalı ve yasal izin.',
       ['Yük seçerken ilk iki kontrol?', 'Kütle ve ağırlık merkezi', 'Rengi ve markası']],
      ['Waypoint, geofence ve RTL',
       'Görev, sıralı komutlardan oluşur: kalkış, waypoint’ler, kamera tetikleme, bekleme, iniş. Mission Planner veya QGroundControl ile haritada çizilir ve MAVLink ile araca yüklenir.\nGeofence aracın çıkamayacağı sınırdır: maksimum irtifa, maksimum yarıçap veya çokgen. İhlal edilirse ayarlanan eylem çalışır (RTL, Land, Brake).\nRTL (eve dön) önce güvenli bir irtifaya çıkar, eve uçar ve iner. RTL irtifası çevredeki en yüksek engelin üstünde olmalıdır. SmartRTL geldiği yoldan geri döner.\nHassas iniş: IR beacon veya görsel işaret (ArUco/AprilTag) ile metre altı iniş.',
       ['RTL irtifası nasıl seçilir?', 'Çevredeki en yüksek engelin üstünde', 'Mümkün olan en alçak']],
      ['Fotogrametri ve GSD',
       'Fotogrametri, bindirmeli fotoğraflardan harita (ortofoto) ve 3B model üretir.\nGSD (yer örnekleme mesafesi) bir pikselin yerde kaç santimetreye denk geldiğidir: GSD = sensör genişliği × irtifa / (odak uzaklığı × görüntü genişliği piksel). İrtifa artarsa GSD büyür, detay azalır.\nTipik bindirme: ileri yönde yaklaşık %70–80, yan yönde %60–70. Hat aralığı = görüntü genişliği yerde × (1 − yan bindirme).\nYer kontrol noktaları (GCP) veya RTK/PPK ile mutlak doğruluk artırılır. Yazılımlar: Pix4D, Agisoft Metashape, OpenDroneMap (açık kaynak).',
       ['İrtifa artarsa GSD?', 'Büyür (daha az detay)', 'Küçülür']],
      ['Companion computer ve ROS 2',
       'Uçuş kontrolcüsü kararlılıkla ilgilenir. Ağır işler (görüntü işleme, yapay zekâ, yol planlama) ayrı bir bilgisayarda yapılır: Raspberry Pi, NVIDIA Jetson gibi.\nBağlantı seri port veya Ethernet üzerinden MAVLink ile kurulur. MAVROS veya MAVSDK kütüphaneleri kullanılır. PX4, ROS 2 ile uXRCE-DDS köprüsü üzerinden doğrudan konuşabilir.\nCompanion bilgisayar Guided/Offboard modda araca hedef hız veya konum gönderir. Güvenlik kuralı: companion çökerse uçuş kontrolcüsü güvenli bir eyleme geçmelidir.\nÖrnek: kamera YOLO ile bir nesne bulur, companion hedef konumu hesaplar, araca MAVLink ile “oraya git” der.',
       ['Companion çökerse ne olmalı?', 'Uçuş kontrolcüsü güvenli eyleme geçer', 'Araç son komutla sonsuza kadar gider']],
      ['Sürü ve çoklu araç',
       'Sürü uçuşunda her araç kendi konumunu bilir ve diğerleriyle veya bir merkezle paylaşır. Işık şovlarında yüzlerce araç önceden hesaplanmış yolları RTK konumuyla izler.\nZorluklar: çarpışma önleme, iletişim gecikmesi, ortak zaman, tek bir araç arızalanınca diğerlerinin tepkisi.\nYer istasyonu ekranında bakılacaklar: yönelim göstergesi (HUD), irtifa, yer ve hava hızı, batarya gerilimi ve tüketilen mAh, uydu sayısı ve HDOP, uçuş modu, EKF durumu, titreşim, mesajlar.\nMission Planner Windows’ta, QGroundControl Windows, macOS, Linux, Android ve iOS’ta çalışır.',
       ['Işık şovlarında hassas konum için?', 'RTK', 'Barometre']]
    ],
    example: `// GSD ve hat aralığı hesabı
const sensorMm = 13.2, odakMm = 8.8, genislikPx = 5472;
const irtifa = 100;                     // metre
const gsdCm = sensorMm * irtifa * 100 / (odakMm * genislikPx);
const yerGenislik = gsdCm * genislikPx / 100;  // metre
const yanBindirme = 0.7;
const hatAraligi = yerGenislik * (1 - yanBindirme);
console.log({gsdCm: gsdCm.toFixed(2), yerGenislik: yerGenislik.toFixed(1), hatAraligi: hatAraligi.toFixed(1)});`,
    say: 'Haritalama görevlerinde öğrencilere önce “ne kadar detay istiyoruz?” diye sorarım. Detay GSD’yi, GSD irtifayı, irtifa da uçuş süresini belirler. Sonra bindirme oranını değiştirip hat sayısının ve batarya ihtiyacının nasıl arttığını birlikte hesaplarız. RTL irtifasını çevredeki en yüksek engelin üstünde seçmeyi her brifingde tekrarlarım.',
    quiz: [
      ['Bitki sağlığı (NDVI) için hangi kamera?', ['Multispektral', 'Termal', 'Sadece RGB'], 0, 'Yakın kızılötesi bandı kullanır.'],
      ['Geofence ihlalinde ne olur?', ['Ayarlanan eylem (RTL, Land, Brake) çalışır', 'Araç hızlanır', 'Hiçbir şey'], 0, 'Eylem parametreyle seçilir.'],
      ['Yan bindirme %70 ise hat aralığı?', ['Yer genişliğinin %30’u', 'Yer genişliğinin %70’i', 'Sabit 10 m'], 0, 'Aralık = genişlik × (1 − bindirme).'],
      ['Companion computer ile uçuş kontrolcüsü genelde nasıl konuşur?', ['MAVLink', 'HDMI', 'Bluetooth ses'], 0, 'MAVROS veya MAVSDK ile.'],
      ['SmartRTL’in farkı?', ['Geldiği yoldan geri döner', 'Hiç yükselmez', 'Pilotu bekler'], 0, 'Engelli alanda daha güvenlidir.'],
      ['Açık kaynak fotogrametri yazılımı?', ['OpenDroneMap', 'Betaflight', 'EdgeTX'], 0, 'WebODM arayüzüyle kullanılabilir.']
    ],
    sources: [
      ['ArduPilot · Görev planlama', 'https://ardupilot.org/planner/docs/common-planning-a-mission-with-waypoints-and-events.html'],
      ['ArduPilot · Geofence', ap + 'common-ac2_simple_geofence.html'],
      ['ArduPilot · Companion computer', apd + 'companion-computers.html'],
      ['PX4 · ROS 2 ve uXRCE-DDS', px + 'ros2/user_guide.html'],
      ['OpenDroneMap', 'https://www.opendronemap.org/']
    ]
  });

  /* ---------------- 7. Emniyet, failsafe, mevzuat, DJI, bakım ---------------- */
  course({
    id: 'drone-emniyet', title: 'Emniyet, failsafe, DJI ve bakım programı',
    desc: 'Failsafe türleri, risk değerlendirmesi, hava şartları, mevzuat, DJI ekosistemi ile açık sistem farkı ve periyodik bakım.',
    steps: [
      ['Failsafe türleri',
       'Failsafe, bir şey ters gittiğinde aracın kendiliğinden yaptığı güvenli eylemdir. Ayarlanmazsa varsayılan davranış her zaman güvenli olmayabilir.\nRC kaybı: kısa bir bekleme, sonra RTL, Land veya Betaflight’ta GPS Rescue/motorları kesme. Düşük batarya: uyarı, sonra RTL veya Land; iki kademe ayarlanabilir. GPS kaybı veya EKF hatası: konum modundan çıkıp Land veya AltHold. Geofence ihlali: RTL veya Brake. GCS/telemetri kaybı: isteğe bağlı.\nFailsafe’ler masa başında pervanesiz test edilir: kumandayı kapat, ekrandaki modun değiştiğini gör.',
       ['Failsafe nasıl test edilir?', 'Pervanesiz, kumandayı kapatarak', 'Uçarken kumandayı fırlatarak']],
      ['Uçuş öncesi brifing ve risk değerlendirmesi',
       'Her uçuştan önce: görev ne, ekip kim, kim pilot kim gözlemci, acil durumda kim ne yapacak, iniş alanı ve alternatif iniş alanı neresi.\nRisk = olasılık × şiddet. Her tehlike için azaltma önlemi yazılır: insanlardan uzak kalma, alan güvenliği, yedek batarya, geofence.\nAvrupa’da riskli operasyonlar için SORA metodolojisi kullanılır. Temel fikir her yerde aynıdır: yerdeki ve havadaki riski tanımla, önlemle düşür.\nEğitimde öğrencilerin kendisinin brifing vermesi en iyi öğrenme yoludur.',
       ['Risk nasıl ifade edilir?', 'Olasılık × şiddet', 'Hız × kütle']],
      ['Hava şartları ve çevre',
       'Rüzgâr: aracın üretici tarafından belirtilen dayanımına bak, ama yerdeki rüzgârın yükseklikte daha kuvvetli olacağını unutma. Hamle (gust) sabit rüzgârdan daha tehlikelidir.\nSıcaklık: soğukta batarya kapasitesi ve gerilimi düşer. Sıcakta motor ve ESC ısınır.\nYağmur ve nem: çoğu drone su geçirmez değildir. Sis ve düşük görüş görüş hattını (VLOS) bozar.\nBuzlanma, kuş ve diğer hava araçları da tehlikedir. Jeomanyetik fırtınalar (Kp indeksi) GPS ve pusulayı etkileyebilir.',
       ['Hangisi sabit rüzgârdan daha tehlikelidir?', 'Ani hamleler (gust)', 'Hafif esinti']],
      ['Mevzuat ve sorumlu uçuş',
       'Türkiye’de İHA’lar SHGM (Sivil Havacılık Genel Müdürlüğü) düzenlemelerine tabidir. Araç kaydı, pilot lisansı (İHA-0, İHA-1 gibi sınıflar) ve uçuş izinleri sistem üzerinden yürür.\nSınıf ağırlık sınırları, izin süreçleri ve yasak bölgeler zaman zaman değişir. Kesin rakam ezberlemek yerine güncel mevzuata ve resmî SHGM İHA sistemine bakmak gerekir.\nGenel kurallar: havalimanları ve yasak bölgelerden uzak dur, insan topluluklarının üstünden uçma, görüş hattını koru, mahremiyete saygı göster, sigorta ve izinleri hazır tut.',
       ['Kesin sınıf ağırlık sınırları için?', 'Güncel SHGM mevzuatına bakılır', 'Ezberlenen eski bir rakam kullanılır']],
      ['DJI ekosistemi ve açık sistemler',
       'DJI kapalı ve entegre bir sistemdir: kendi uçuş kontrolcüsü, kendi iletim sistemi (OcuSync / O3 / O4), akıllı batarya, engel algılama ve yasak bölge (GEO) veritabanı. Kutudan çıkar çıkmaz güvenilir uçar, ama içine müdahale sınırlıdır. Geliştiriciler için Mobile SDK vardır.\nAçık sistemler (ArduPilot, PX4, Betaflight, INAV) her parametreye erişim verir, istediğin donanımı seçersin. Araştırma, eğitim ve özel görevler için esnektir ama kurulum, ayar ve sorumluluk sende.\nEğitimde ikisi de öğretilir: DJI ile operasyon ve güvenlik, açık sistemle mühendislik ve arıza.',
       ['Açık kaynak sistemlerin avantajı?', 'Her parametreye erişim ve donanım seçimi', 'Hiç ayar gerektirmemesi']],
      ['Periyodik bakım programı',
       'Bakım uçuş sayısı veya uçuş saatine göre planlanır. Her uçuş: görsel kontrol, pervane, vidalar, batarya durumu. Belirli saatlerde: motor rulmanı, kablolar ve konektörler, gövdede çatlak, titreşim log’u. Belirli dönemlerde: firmware güncellemesi (sürüm notlarını oku), kalibrasyonlar.\nBatarya kaydı: kimlik, döngü sayısı, iç direnç, şişme kontrolü. Pervaneler hasar görünce değil, en ufak çentikte değiştirilir.\nKayıt defteri: tarih, araç, pilot, uçuş süresi, gözlem, yapılan işlem, doğrulama. Kayıt sayesinde tekrar eden arızalar görülür ve parça ömrü planlanır.',
       ['Firmware güncellemeden önce?', 'Sürüm notlarını okumak ve ayarları yedeklemek', 'Hiçbir şey']]
    ],
    example: `// Basit risk matrisi
const tehlikeler = [
  ["RC kaybı", 3, 4, "RTL failsafe test edildi"],
  ["Düşük batarya", 3, 3, "İki kademeli batarya failsafe"],
  ["Pervane kırılması", 2, 4, "Uçuş öncesi kontrol"],
];
for (const [ad, olasilik, siddet, onlem] of tehlikeler) {
  const risk = olasilik * siddet;
  console.log(ad.padEnd(18), "risk:", risk, risk >= 12 ? "YÜKSEK" : "kabul edilebilir", "→", onlem);
}`,
    say: 'Eğitmenlikte güvenliği bir kural listesi değil, alışkanlık olarak öğretirim. Her uçuştan önce bir öğrenci brifing verir: görev, roller, iniş alanı, failsafe eylemleri. Failsafe’leri masa başında pervanesiz test ederiz. Bakım kaydını birlikte tutarız; tekrar eden bir arıza kayıtta görünür ve parçayı zamanında değiştiririz.',
    quiz: [
      ['RC kaybında ArduPilot’ta yaygın failsafe eylemi?', ['RTL veya Land', 'Tam gaz', 'Hiçbir şey'], 0, 'Parametreyle seçilir.'],
      ['Düşük batarya failsafe’inin kaç kademesi olabilir?', ['İki (low ve critical)', 'Sadece bir', 'Hiç'], 0, 'İlki RTL, ikincisi Land gibi.'],
      ['Soğuk havada batarya?', ['Kapasite ve gerilim düşer', 'Daha uzun dayanır', 'Etkilenmez'], 0, 'Uçuş öncesi ılık tutulur.'],
      ['DJI GEO veritabanı ne yapar?', ['Yasak ve kısıtlı bölgeleri gösterir veya engeller', 'Batarya şarj eder', 'Video kaydeder'], 0, 'Uçuştan önce izin kontrol edilir.'],
      ['Pervane ne zaman değiştirilir?', ['En ufak çentik veya çatlakta', 'Kırılınca', 'Yılda bir'], 0, 'Hasarlı pervane yük altında kırılabilir.'],
      ['Mevzuattaki sınıf ağırlık sınırları için en doğru yaklaşım?', ['Güncel SHGM kaynağına bakmak', 'Forumlardaki rakamlar', 'Tahmin'], 0, 'Kurallar değişebilir.']
    ],
    sources: [
      ['ArduPilot · Failsafe', ap + 'failsafe-landing-page.html'],
      ['Betaflight · Failsafe', bf + 'guides/current/Failsafe'],
      ['SHGM · İHA sistemi', 'https://iha.shgm.gov.tr/'],
      ['EASA · SORA', 'https://www.easa.europa.eu/en/domains/drones-air-mobility/operating-drone/specific-category-civil-drones/specific-operations-risk-assessment-sora'],
      ['DJI · Fly Safe (GEO bölgeleri)', 'https://fly-safe.dji.com/']
    ]
  });

  /* ================= Sahneler ================= */
  const mint = '#66e6bf', gold = '#ffcf79', white = '#effbf9', dim = '#a4c0cb', ink = '#103340', deep = '#0b252f', blue = '#8fc9ff', red = '#ff907b', steel = '#66959e';
  const clamp = (v, max = 1) => Math.max(0, Math.min(max, v));
  const at = (t, i) => clamp(t - i);
  const range = n => Array.from({length: n}, (_, i) => i);
  const many = (n, fn) => range(n).map(fn).join('');
  const line = (x, y, X, Y, c = dim, w = 2, dash = '') => '<path d="M' + x + ' ' + y + 'L' + X + ' ' + Y + '" stroke="' + c + '" stroke-width="' + w + '" stroke-dasharray="' + dash + '" stroke-linecap="round" fill="none"/>';
  const rect = (x, y, w, h, c = ink, r = 7, edge = 'none') => '<rect x="' + x + '" y="' + y + '" width="' + Math.max(0, w) + '" height="' + Math.max(0, h) + '" rx="' + r + '" fill="' + c + '" stroke="' + edge + '"/>';
  const dot = (x, y, r = 5, c = mint) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
  const ring = (x, y, r, c, w = 1.5, dash = '') => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" stroke="' + c + '" stroke-width="' + w + '" stroke-dasharray="' + dash + '" fill="none"/>';
  const label = (x, y, s, c = white, z = 13, a = 'middle') => '<text x="' + x + '" y="' + y + '" fill="' + c + '" font-size="' + z + '" text-anchor="' + a + '" font-weight="600">' + s + '</text>';
  const arrow = (x, y, X, Y, c = mint, w = 3) => line(x, y, X, Y, c, w) + '<path d="M0 0l-9 -5v10z" transform="translate(' + X + ' ' + Y + ') rotate(' + Math.atan2(Y - y, X - x) * 180 / Math.PI + ')" fill="' + c + '"/>';
  const g = (x, y, s, extra = '') => '<g transform="translate(' + x + ' ' + y + ') ' + extra + '">' + s + '</g>';
  const node = (x, y, s, on, w = 96) => rect(x - w / 2, y - 15, w, 30, on ? mint : ink, 8, on ? mint : '#46717e') + label(x, y + 4, s, on ? deep : white, 11);
  const poly = (pts, c, w = 2) => '<path d="M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round"/>';
  const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',');
  function scene(id, step, title, frames, draw, knob, options) {
    (M.scenes[id] ||= []).push({step, title, frames, draw, knob, ...options});
  }
  function flowScene(id, step, title, names, frames) {
    const n = names.length, gap = 300 / (n - 1);
    scene(id, step, title, frames, (t, k) => {
      let s = '';
      names.forEach((nm, i) => {
        const x = 20 + gap * i, y = i % 2 ? 120 : 60;
        if (i < n - 1) {
          const X = 20 + gap * (i + 1), Y = (i + 1) % 2 ? 120 : 60, f = at(t, i);
          s += line(x, y, X, Y, '#517280', 2, '4 5') + line(x, y, x + (X - x) * f, y + (Y - y) * f, mint, 3);
        }
      });
      names.forEach((nm, i) => { const x = 20 + gap * i, y = i % 2 ? 120 : 60; s += node(Math.min(296, Math.max(44, x)), y, nm, k === i, 84); });
      return s + label(170, 168, (k + 1) + ' / ' + n, gold, 12);
    });
  }

  // Quad üstten görünüm, pervane yönleri
  const quadTop = (ang, speeds, spin) => {
    const pos = [[-46, -46, 1], [46, -46, -1], [46, 46, 1], [-46, 46, -1]]; // 1 = CW
    let s = line(-46, -46, 46, 46, steel, 6) + line(46, -46, -46, 46, steel, 6) + rect(-16, -16, 32, 32, '#146959', 6, steel) + '<path d="M-6 -8L0 -15L6 -8Z" fill="' + white + '"/>';
    pos.forEach(([x, y, d], i) => {
      const sp = speeds[i], r = 22 + sp * 4;
      s += ring(x, y, r, d > 0 ? mint : blue, 1 + sp * 2, '6 5') +
        '<g transform="translate(' + x + ' ' + y + ') rotate(' + (spin * d * (120 + sp * 160)) + ')">' + line(-r + 4, 0, r - 4, 0, d > 0 ? mint : blue, 4) + '</g>' + dot(x, y, 5, white) +
        label(x, y + (y < 0 ? -r - 6 : r + 14), d > 0 ? 'CW' : 'CCW', d > 0 ? mint : blue, 10);
    });
    return g(110, 89, s, 'rotate(' + ang + ')');
  };
  scene('drone-aero', 0, 'Yaw · Tepki torku', [
    'Dört motor eşit hızda. CW ve CCW çiftlerin tepki torkları birbirini götürür, gövde dönmez.',
    'CW çift (yeşil) hızlanıyor, CCW çift (mavi) yavaşlıyor. Toplam itki aynı, ama tork dengesi bozuldu.',
    'Gövde CW pervanelerin tersine, yani saatin tersine (CCW) dönüyor. Burun sola gitti.',
    'Tersini yaparsak gövde saat yönünde döner. Yaw böyle yapılır, ek bir parça gerekmez.'
  ], (t, k) => {
    const sp = [[1, 1, 1, 1], [1.4, .6, 1.4, .6], [1.4, .6, 1.4, .6], [.6, 1.4, .6, 1.4]][k];
    const ang = k < 2 ? 0 : k === 2 ? -35 * clamp(t - 1) : -35 + 70 * clamp(t - 2);
    const tq = k === 0 ? 'Tork dengede' : k === 3 ? 'Net tork: CW ↻' : 'Net tork: CCW ↺';
    return quadTop(ang, sp, t) + rect(222, 30, 108, 120, ink, 10, '#46717e') + label(276, 55, 'Toplam itki', dim, 11) + label(276, 76, 'Sabit', mint, 15) +
      label(276, 106, 'Gövde', dim, 11) + label(276, 128, tq, k ? gold : mint, 11);
  });

  scene('drone-aero', 1, 'Disk alanı · İndüklenmiş hız ve güç', [
    'Sürgüyle pervane çapını değiştir. Araç 1,6 kg, dört pervaneli, deniz seviyesi.',
    'Ok uzunluğu pervaneden aşağı itilen havanın hızını gösteriyor. Büyük disk, yavaş ama çok hava demek.',
    'İdeal güç P = T × v. Gerçek güç, verim kayıpları nedeniyle idealin üstündedir (burada FM ≈ 0,65 varsayıldı).'
  ], (t, k, inch) => {
    const r = inch * .0254 / 2, A = 4 * Math.PI * r * r, T = 1.6 * 9.81, v = Math.sqrt(T / (2 * 1.225 * A)), P = T * v;
    const w = 10 + inch * 7;
    let s = '';
    [70, 190].forEach(x => {
      s += line(x - w / 2, 50, x + w / 2, 50, mint, 5) + dot(x, 50, 5, white);
      for (let i = -1; i <= 1; i++) s += arrow(x + i * w / 4, 58, x + i * w / 4, 58 + Math.min(95, v * 9), blue, 2);
    });
    return s + rect(232, 30, 100, 130, ink, 10, '#46717e') +
      label(282, 52, inch + '" pervane', gold, 13) + label(282, 78, 'Akış hızı', dim, 10) + label(282, 94, fmt(v) + ' m/s', white, 14) +
      label(282, 116, 'İdeal güç', dim, 10) + label(282, 132, fmt(P, 0) + ' W', white, 14) + label(282, 150, '≈ ' + fmt(P / .65, 0) + ' W gerçekçi', mint, 10);
  }, ['Pervane çapı (inç)', 5, 15, 10]);

  scene('drone-aero', 3, 'Vortex ring state', [
    'Asılı uçuşta hava pervaneden aşağı temiz bir şekilde akar.',
    'Sürgüyle dikey alçalma hızını artır. Araç kendi akışına girmeye başlar.',
    'Hızlı ve dik alçalmada uç girdapları halka olur. Pervane kendi havasını tekrar emer, itki toparlanmaz.',
    'Çıkış: yatay olarak temiz havaya geç. Önleme: ileri hareketle açılı alçal.'
  ], (t, k, vd) => {
    const vi = 5.6, ratio = vd / vi, risk = clamp(1 - Math.abs(ratio - .8) / .6);
    const exitX = k === 3 ? 70 * clamp(t - 2) : 0;
    let s = g(110 + exitX, 60, line(-40, 0, 40, 0, mint, 5) + rect(-12, -10, 24, 14, '#146959', 4));
    const swirl = risk * (k >= 2 ? 1 : .6);
    [-1, 1].forEach(sd => {
      const cx = 110 + sd * 44, ph = t * 360;
      s += '<g opacity="' + (k === 3 ? .25 : .2 + swirl * .8).toFixed(2) + '"><ellipse cx="' + cx + '" cy="78" rx="' + (12 + swirl * 10) + '" ry="' + (18 + swirl * 14) + '" stroke="' + (swirl > .6 ? red : blue) + '" stroke-width="3" fill="none" stroke-dasharray="10 6" transform="rotate(' + ph * sd + ' ' + cx + ' 78)"/></g>';
    });
    if (risk < .3 || k === 3) for (let i = -1; i <= 1; i++) s += arrow(110 + exitX + i * 22, 70, 110 + exitX + i * 22, 140, blue, 2);
    const col = risk > .6 ? red : risk > .3 ? gold : mint;
    return s + arrow(30, 40, 30, 40 + Math.min(110, vd * 12), gold, 3) + label(30, 30, 'İniş', gold, 11) +
      rect(232, 36, 100, 112, ink, 10, '#46717e') + label(282, 58, fmt(vd) + ' m/s', white, 15) + label(282, 80, 'alçalma', dim, 10) +
      label(282, 108, 'VRS riski', dim, 10) + label(282, 130, risk > .6 ? 'YÜKSEK' : risk > .3 ? 'ORTA' : 'DÜŞÜK', col, 15);
  }, ['Dikey alçalma (m/s)', 0, 10, 2]);

  scene('drone-aero', 5, 'VTOL · Asılı uçuştan ileri uçuşa geçiş', [
    'Kalkış: dört kaldırma motoru tüm ağırlığı taşıyor. Kanat henüz bir şey yapmıyor.',
    'İtici motor çalıştı, araç hızlanıyor. Hız arttıkça kanat kaldırma üretmeye başlıyor.',
    'Hava hızı tutunma hızının rahatça üstünde. Kanat ağırlığın neredeyse tamamını taşıyor.',
    'Kaldırma motorları kapandı. Araç artık uçak gibi uçuyor, çok daha az enerji harcıyor.'
  ], (t, k) => {
    const sp = clamp(t / 2), wing = Math.min(1, sp * 1.05), motor = k === 3 ? clamp(1 - (t - 2)) * .05 : 1 - wing * .95;
    const x = 40 + t * 40;
    let s = line(0, 150, 340, 150, steel, 1) + g(x, 90,
      rect(-34, -4, 68, 8, steel, 3) + line(-16, -18, -16, -6, dim, 2) + line(16, -18, 16, -6, dim, 2) +
      line(-26, -18, -6, -18, motor > .1 ? mint : '#34525e', 4) + line(6, -18, 26, -18, motor > .1 ? mint : '#34525e', 4) +
      line(-40, -8, -40, 8, k ? gold : '#34525e', 4) + rect(-8, -2, 22, 10, '#146959', 3));
    if (motor > .1) s += arrow(x, 70, x, 70 - 40 * motor, mint, 2);
    if (wing > .05) s += arrow(x + 8, 84, x + 8, 84 - 50 * wing, gold, 3);
    return s + rect(16, 14, 140, 22, ink, 6) + rect(16, 14, 140 * motor, 22, mint, 6) + label(86, 30, 'Motor kaldırması', motor > .5 ? deep : white, 10) +
      rect(184, 14, 140, 22, ink, 6) + rect(184, 14, 140 * wing, 22, gold, 6) + label(254, 30, 'Kanat kaldırması', wing > .5 ? deep : white, 10);
  });

  // Güç
  scene('drone-guc', 1, 'Deşarj eğrisi ve gerilim çökmesi', [
    'Dinlenmiş LiPo hücresi: başta 4,2 V, ortada düz, sonda dik iniş.',
    'Sürgüyle akımı (C) artır. Eğri aşağı kayıyor: iç direnç × akım kadar çökme.',
    'Kırmızı çizgi 3,5 V. Yük altında bu çizgiye erken dayanırsın; kapasite “bitmiş gibi” görünür.'
  ], (t, k, c) => {
    const V = s => 4.2 - .35 * s - .25 * Math.pow(s, 6) - .15 * Math.pow(s, 30);
    const sag = c * .012;
    const X = s => 30 + s * 280, Y = v => 150 - (v - 3.0) * 100;
    const base = range(41).map(i => [X(i / 40), Y(V(i / 40))]);
    const load = range(41).map(i => [X(i / 40), Y(V(i / 40) - sag)]);
    let s = line(30, 20, 30, 150, dim, 1) + line(30, 150, 312, 150, dim, 1) + line(30, Y(3.5), 312, Y(3.5), red, 1.5, '5 4') + label(316, Y(3.5) + 4, '3,5', red, 10, 'start') +
      poly(base, mint, 2.5) + label(40, Y(4.2) - 4, '4,2 V', mint, 10, 'start');
    if (k >= 1) s += poly(load, gold, 2.5);
    const cut = load.findIndex(p => p[1] > Y(3.5));
    if (k >= 2 && cut > 0) s += dot(load[cut][0], load[cut][1], 6, red) + label(load[cut][0], load[cut][1] - 12, '%' + Math.round(cut / 40 * 100), red, 11);
    return s + label(170, 170, 'Kullanılan kapasite →', dim, 10) + label(250, 32, c + 'C · çökme ' + fmt(sag, 2) + ' V', gold, 11);
  }, ['Yük akımı (C)', 1, 40, 15]);

  scene('drone-guc', 3, 'Güç ağacı', [
    'Batarya ana gücü verir. Akım sensörü gerilim ve akımı ölçer.',
    'Ana güç 4’ü 1 arada ESC’ye gider, ESC motorları sürer. Girişte kapasitör var.',
    'BEC gerilimi 5 V’a düşürür: uçuş kontrolcüsü, alıcı ve GPS buradan beslenir.',
    'VTX ve kamera için ayrıca 9–12 V hat olabilir. Her hattın akımı kablo kesitini belirler.'
  ], (t, k) => {
    let s = node(50, 89, 'Batarya', true, 72) + node(140, 89, 'Akım sens.', k >= 0, 74);
    s += arrow(86, 89, 102, 89, gold, 3);
    if (k >= 1) s += arrow(177, 89, 212, 45, gold, 3) + node(260, 40, '4in1 ESC', true, 80) + many(4, i => dot(236 + i * 16, 68, 5, mint)) + label(260, 84, 'motorlar', dim, 9) + '<path d="M196 66h8v10h-8z" fill="' + blue + '"/>' + label(200, 92, 'C', blue, 9);
    if (k >= 2) s += arrow(177, 92, 212, 112, mint, 2) + node(255, 117, 'BEC 5 V', true, 70) + label(255, 146, 'FC · alıcı · GPS', mint, 10);
    if (k >= 3) s += arrow(140, 105, 140, 140, blue, 2) + node(140, 156, '9–12 V VTX', true, 90);
    return s;
  });

  scene('drone-guc', 4, 'Fırçasız motor · Altı adımlı komütasyon', [
    'Adım 1: A artı, B eksi. C boşta; ESC burada geri EMF’yi dinler.',
    'Adım 2: A artı, C eksi. Manyetik alan 60° döndü, rotor onu takip ediyor.',
    'Adım 3: B artı, C eksi.', 'Adım 4: B artı, A eksi.', 'Adım 5: C artı, A eksi.',
    'Adım 6: C artı, B eksi. Bir elektriksel tur tamam. Mıknatıs çifti sayısı kadar elektriksel tur, bir mekanik turu oluşturur.'
  ], (t, k) => {
    const pairs = [['A', 'B'], ['A', 'C'], ['B', 'C'], ['B', 'A'], ['C', 'A'], ['C', 'B']][k];
    const ph = {A: 270, B: 30, C: 150};
    let s = ring(110, 89, 62, steel, 2);
    Object.entries(ph).forEach(([n, a]) => {
      [0, 180].forEach(o => {
        const r = (a + o) * Math.PI / 180, x = 110 + 48 * Math.cos(r), y = 89 + 48 * Math.sin(r);
        const pos = pairs[0] === n ? o === 0 : pairs[1] === n ? o === 180 : null;
        const col = pos === null ? '#34525e' : pos ? red : blue;
        s += '<rect x="' + (x - 9) + '" y="' + (y - 7) + '" width="18" height="14" rx="3" fill="' + col + '" transform="rotate(' + (a + o + 90) + ' ' + x + ' ' + y + ')"/>';
        if (o === 0) s += label(110 + 70 * Math.cos(r), 89 + 70 * Math.sin(r) + 4, n, pairs.includes(n) ? gold : dim, 12);
      });
    });
    const rot = (k + clamp(t - k)) * 60 + 30;
    s += g(110, 89, rect(-30, -6, 30, 12, red, 3) + rect(0, -6, 30, 12, blue, 3) + label(-15, 4, 'N', white, 9) + label(15, 4, 'S', white, 9), 'rotate(' + rot + ')');
    return s + rect(214, 40, 116, 98, ink, 10, '#46717e') + label(272, 62, 'Adım ' + (k + 1) + ' / 6', gold, 13) +
      label(272, 86, pairs[0] + ' +   ' + pairs[1] + ' −', white, 15) + label(272, 110, 'Boşta: ' + ['A', 'B', 'C'].find(x => !pairs.includes(x)), mint, 12) + label(272, 128, 'geri EMF ölçülür', dim, 10);
  });

  // Sensör
  scene('drone-sensor', 1, 'Tamamlayıcı filtre', [
    'Sarı: gerçek açı. Gövde 1. saniyede 20° yatıyor.',
    'Mavi: jiroskopu entegre edince hızlı tepki ama yavaş yavaş kayıyor (drift).',
    'Gri: ivmeölçer açısı uzun vadede doğru ama titreşimden çok gürültülü.',
    'Yeşil: füzyon. Sürgüyle α’yı değiştir: 1’e yaklaştıkça jiroskopa daha çok güvenir, gürültü azalır ama kayma artar.'
  ], (t, k, a100) => {
    const a = a100 / 1000, N = 120, dt = .025;
    const truth = i => i * dt > 1 ? 20 : 0;
    let gy = 0, f = 0;
    const P = {tr: [], gy: [], ac: [], fu: []};
    for (let i = 0; i < N; i++) {
      const rate = (truth(i) - truth(i - 1)) / dt + 6; // 6°/s yanlılık
      gy += rate * dt;
      const ac = truth(i) + 9 * Math.sin(i * 1.7) + 6 * Math.sin(i * 4.3);
      f = a * (f + rate * dt) + (1 - a) * ac;
      const x = 24 + i * 2.5, Y = v => 140 - v * 3;
      P.tr.push([x, Y(truth(i))]); P.gy.push([x, Y(gy)]); P.ac.push([x, Y(ac)]); P.fu.push([x, Y(f)]);
    }
    let s = line(24, 140, 324, 140, dim, 1) + line(24, 20, 24, 160, dim, 1);
    s += poly(P.tr, gold, 2);
    if (k >= 1) s += poly(P.gy, blue, 2);
    if (k >= 2) s += '<g opacity=".6">' + poly(P.ac, dim, 1) + '</g>';
    if (k >= 3) s += poly(P.fu, mint, 3);
    return s + label(320, 30, 'α = ' + fmt(a, 3), mint, 12, 'end');
  }, ['α × 1000', 800, 995, 960]);

  scene('drone-sensor', 3, 'GNSS geometrisi ve HDOP', [
    'Uydular gökyüzünün küçük bir köşesinde toplanmış. Konum çemberleri sığ açıyla kesişiyor; belirsizlik alanı geniş.',
    'Sürgüyle uyduları gökyüzüne yay. Kesişim açısı büyüdükçe belirsizlik alanı küçülür.',
    'HDOP bu geometrinin ölçüsüdür. Aynı uydu sayısında bile dağılım iyiyse konum daha doğrudur. (Değerler temsilidir.)'
  ], (t, k, spread) => {
    const half = spread / 2 * Math.PI / 180;
    const sats = [-1, -.33, .33, 1].map(f => -Math.PI / 2 + f * half);
    let s = '<path d="M30 150A140 140 0 0 1 310 150" stroke="' + steel + '" fill="none" stroke-dasharray="4 5"/>' + line(20, 150, 320, 150, dim, 1);
    const cx = 170, cy = 150;
    sats.forEach(a => {
      const x = cx + 130 * Math.cos(a), y = cy + 130 * Math.sin(a);
      s += line(cx, cy, x, y, '#517280', 1, '3 4') + g(x, y, rect(-8, -4, 16, 8, blue, 2) + line(-14, 0, 14, 0, blue, 2));
    });
    const hdop = Math.max(.7, 1 / Math.sin(Math.max(.12, half)) * .8);
    const w = Math.min(120, 10 + hdop * 14);
    s += '<ellipse cx="' + cx + '" cy="' + (cy - 8) + '" rx="' + w + '" ry="' + Math.min(30, 6 + hdop * 3) + '" fill="' + (hdop > 3 ? red : hdop > 1.6 ? gold : mint) + '" opacity=".35"/>' + dot(cx, cy - 8, 5, white);
    return s + label(36, 26, 'HDOP ≈ ' + fmt(hdop), hdop > 3 ? red : hdop > 1.6 ? gold : mint, 15, 'start') + label(36, 44, hdop > 3 ? 'zayıf' : hdop > 1.6 ? 'orta' : 'iyi', dim, 11, 'start');
  }, ['Uydu dağılımı (°)', 15, 170, 40]);

  flowScene('drone-sensor', 4, 'Hangi sensör neyi ölçer?', ['IMU', 'Barometre', 'Pusula', 'GNSS', 'Optik akış', 'Lidar'], [
    'IMU: açısal hız ve ivme. Yönelimin temel kaynağı, en hızlı sensör.',
    'Barometre: hava basıncından göreli irtifa. Pervane rüzgârından etkilenir.',
    'Pusula: manyetik kuzeye göre burun yönü. Akım hatlarından uzak durmalı.',
    'GNSS: enlem, boylam, irtifa ve hız. Açık gökyüzü ister.',
    'Optik akış: zemine göre yatay kayma. GPS olmadan iç mekânda yardımcı.',
    'Lidar: yere olan gerçek mesafe. Arazi takibi ve hassas iniş.'
  ]);

  // Kontrol
  flowScene('drone-kontrol', 1, 'Kaskad kontrol döngüsü (ArduPilot copter)', ['Konum', 'Hız', 'Açı', 'Açısal hız', 'Mixer', 'Motorlar'], [
    'Konum hatası: hedef nokta ile tahmin edilen konum arasındaki fark, hedef hıza çevrilir.',
    'Hız döngüsü hedef ivmeyi, dolayısıyla gereken eğim açısını hesaplar.',
    'Açı döngüsü (P kontrol) açı hatasını hedef açısal hıza çevirir.',
    'Rate PID: en hızlı, en iç döngü. Jiroskopla birebir karşılaştırılır.',
    'Mixer roll, pitch, yaw ve gaz isteğini her motora dağıtır.',
    'ESC’ler motor devrini ayarlar. Döngü saniyede yüzlerce kez tekrar eder.'
  ]);

  scene('drone-kontrol', 2, 'Notch filtresi · Titreşim tepesini kesmek', [
    'Jiroskop spektrumu: düşük frekansta gerçek hareket, ortada motor kaynaklı titreşim tepesi.',
    'Sürgüyle notch frekansını tepenin üstüne getir. Tam denk gelince tepe kaybolur.',
    'Motor devri değişince tepe kayar. Dinamik notch ve RPM filtresi bu yüzden frekansı canlı takip eder.'
  ], (t, k, fn) => {
    const peak = 230, X = f => 24 + f * .6, Y = a => 150 - a * 110;
    const amp = f => .55 * Math.exp(-f / 40) + .8 * Math.exp(-Math.pow((f - peak) / 14, 2)) + .06;
    const notch = f => k >= 1 ? 1 - .95 * Math.exp(-Math.pow((f - fn) / 18, 2)) : 1;
    const raw = range(84).map(i => [X(i * 6), Y(amp(i * 6))]);
    const out = range(84).map(i => [X(i * 6), Y(amp(i * 6) * notch(i * 6))]);
    const hit = Math.abs(fn - peak) < 15;
    let s = line(24, 150, 324, 150, dim, 1) + label(174, 170, 'Frekans (Hz) →', dim, 10) + '<g opacity=".45">' + poly(raw, red, 2) + '</g>' + poly(out, mint, 2.5);
    if (k >= 1) s += line(X(fn), 24, X(fn), 150, gold, 1.5, '4 4') + label(X(fn), 20, fmt(fn, 0) + ' Hz', gold, 11);
    return s + label(320, 44, hit ? 'Tepe temizlendi' : k >= 1 ? 'Kaçırdın' : '', hit ? mint : red, 12, 'end');
  }, ['Notch frekansı (Hz)', 80, 450, 160]);

  scene('drone-kontrol', 3, 'Mixer ve doyma', [
    'Gaz %50. Sürgüyle roll isteği ver: sağ motorlar yavaşlar, sol motorlar hızlanır.',
    'İstek büyüdükçe bir taraf %100’e, öbürü %0’a yaklaşır.',
    'Kırmızı: doyma. Motor daha fazla veremez; istek tam karşılanamaz. Airmode ve öncelik ayarları bu yüzden vardır.'
  ], (t, k, r) => {
    const roll = r / 100, gaz = .5;
    const m = [gaz + roll * .6, gaz - roll * .6, gaz - roll * .6, gaz + roll * .6];
    const names = ['Sol ön', 'Sağ ön', 'Sağ arka', 'Sol arka'];
    return m.map((v, i) => {
      const c = clamp(v), sat = v > 1 || v < 0, x = 40 + i * 76;
      return rect(x, 30, 44, 110, ink, 6, '#46717e') + rect(x, 140 - c * 110, 44, c * 110, sat ? red : mint, 6) +
        label(x + 22, 158, names[i], dim, 10) + label(x + 22, 24, Math.round(v * 100) + '%', sat ? red : white, 11);
    }).join('');
  }, ['Roll isteği', -100, 100, 30]);

  // Haberleşme
  scene('drone-haberlesme', 4, 'Anten polarizasyonu', [
    'İki lineer anten aynı yönde: kayıp yok.',
    'Sürgüyle alıcı anteni çevir. Kayıp yaklaşık 20·log10(cos θ) dB.',
    '90°’ye yakınken kayıp çok büyür. Dairesel polarizasyon bu yüzden FPV videoda tercih edilir.'
  ], (t, k, deg) => {
    const th = deg * Math.PI / 180, loss = Math.max(-30, 20 * Math.log10(Math.max(1e-3, Math.cos(th))));
    const bar = clamp(1 + loss / 30);
    let s = g(70, 90, line(0, -45, 0, 45, mint, 5) + dot(0, 0, 6, white)) + label(70, 160, 'Verici', dim, 11) +
      g(190, 90, line(0, -45, 0, 45, gold, 5) + dot(0, 0, 6, white), 'rotate(' + deg + ')') + label(190, 160, 'Alıcı ' + deg + '°', dim, 11);
    for (let i = 0; i < 3; i++) s += '<path d="M' + (92 + i * 22) + ' 70q8 20 0 40" stroke="' + blue + '" fill="none" stroke-width="2" opacity="' + (.3 + bar * .7).toFixed(2) + '"/>';
    return s + rect(246, 30, 80, 120, ink, 10, '#46717e') + rect(270, 140 - bar * 100, 32, bar * 100, bar > .7 ? mint : bar > .4 ? gold : red, 4) +
      label(286, 24, fmt(loss) + ' dB', bar > .7 ? mint : bar > .4 ? gold : red, 13);
  }, ['Alıcı anten açısı (°)', 0, 90, 30]);

  scene('drone-haberlesme', 5, 'Link bütçesi · Mesafe ve frekans', [
    'Verici 20 dBm (100 mW), iki anten 2’şer dBi. Sürgüyle mesafeyi değiştir.',
    'Yeşil 900 MHz, mavi 2,4 GHz. Aynı mesafede düşük frekansın yol kaybı daha az.',
    'Kesikli çizgi örnek alıcı hassasiyeti (−105 dBm). Çubuk bu çizgiye yaklaştıkça pay biter. Gerçekte engeller ve Fresnel bölgesi ek kayıp getirir.'
  ], (t, k, d10) => {
    const km = d10 / 10, fs = mhz => 20 * Math.log10(km) + 20 * Math.log10(mhz) + 32.44;
    const rx = mhz => 24 - fs(mhz), sens = -105;
    const Y = v => 30 + (-(v) - 40) * 1.6;
    const bar = (x, v, c, nm) => {
      const y = Y(v);
      return rect(x, Math.min(y, 150), 56, Math.max(0, 150 - y), v > sens ? c : red, 6) + label(x + 28, Math.min(y, 150) - 6, fmt(v, 0) + ' dBm', white, 11) + label(x + 28, 166, nm, dim, 10) +
        label(x + 28, 182 - 4, 'pay ' + fmt(v - sens, 0) + ' dB', v - sens > 10 ? mint : red, 9);
    };
    return line(40, Y(sens), 320, Y(sens), red, 1.5, '5 4') + label(320, Y(sens) - 4, '−105', red, 10, 'end') +
      bar(80, rx(900), mint, '900 MHz') + bar(190, rx(2400), blue, '2,4 GHz') + label(40, 22, fmt(km) + ' km', gold, 15, 'start');
  }, ['Mesafe (×100 m)', 1, 300, 20], {height: 186});

  flowScene('drone-haberlesme', 0, 'Üç bağlantı', ['Kumanda', 'Alıcı', 'Uçuş kont.', 'Telemetri', 'Yer ist.'], [
    'Pilotun kumandası komutları gönderir (ELRS, Crossfire…).',
    'Alıcı komutları CRSF veya SBUS ile uçuş kontrolcüsüne iletir.',
    'Uçuş kontrolcüsü komutu uygular ve durum verisini üretir.',
    'Telemetri radyosu MAVLink paketlerini yere taşır.',
    'Yer istasyonu (Mission Planner, QGC) durumu gösterir, görev yükler. Video ise ayrı bir VTX hattıyla gözlüğe gider.'
  ]);

  // Görev
  scene('drone-gorev', 0, 'Gimbal sabitleme', [
    'Gimbal kapalı: gövde rüzgârda yattıkça kamera da yatar, ufuk sallanır.',
    'Gimbal açık: kendi IMU’su yatışı ölçer, motorlar ters yönde aynı açıyı uygular.',
    'Sonuç: gövde sallanırken kamera ufka sabit bakar.'
  ], (t, k) => {
    const body = 18 * Math.sin(t * 4), cam = k === 0 ? body : 0;
    return line(0, 120, 340, 120, steel, 1, '6 6') + label(320, 114, 'ufuk', dim, 10, 'end') +
      g(150, 70, rect(-50, -8, 100, 16, steel, 5) + line(-60, -8, -40, -8, mint, 4) + line(40, -8, 60, -8, mint, 4) + line(0, 8, 0, 26, dim, 3), 'rotate(' + body + ')') +
      g(150 + Math.sin(body * Math.PI / 180) * -26, 98, rect(-14, -10, 28, 20, '#146959', 4, steel) + dot(10, 0, 5, gold) + line(16, 0, 120, 0, gold, 1, '3 4'), 'rotate(' + cam + ')') +
      label(40, 30, k === 0 ? 'Gimbal kapalı' : 'Gimbal açık', k === 0 ? red : mint, 13, 'start');
  });

  scene('drone-gorev', 3, 'GSD ve tarama hatları', [
    'Sürgüyle irtifayı değiştir. Örnek kamera: 13,2 mm sensör, 8,8 mm odak, 5472 piksel genişlik.',
    'GSD büyüdükçe bir piksel yerde daha geniş alanı kaplar, detay azalır.',
    'Yan bindirme %70: hat aralığı = yer genişliği × 0,3. Alçak uçmak daha fazla hat ve daha uzun uçuş demektir.'
  ], (t, k, alt) => {
    const gsd = 13.2 * alt * 100 / (8.8 * 5472), wide = gsd * 5472 / 100, spacing = wide * .3;
    const field = 400, lines = Math.ceil(field / spacing);
    const L = Math.min(lines, 40), w = 200 / L;
    let s = rect(20, 30, 200, 130, '#16352a', 8, steel);
    for (let i = 0; i < L; i++) {
      const x = 20 + w * (i + .5);
      s += line(x, 38, x, 152, i % 2 ? blue : mint, 1.5);
      if (i < L - 1) s += line(x, i % 2 ? 38 : 152, x + w, i % 2 ? 38 : 152, i % 2 ? blue : mint, 1.5);
    }
    return s + label(120, 24, '400 m × 400 m alan', dim, 10) + rect(232, 30, 100, 130, ink, 10, '#46717e') +
      label(282, 50, alt + ' m', gold, 15) + label(282, 72, 'GSD', dim, 10) + label(282, 88, fmt(gsd, 2) + ' cm/px', white, 13) +
      label(282, 110, 'Hat aralığı', dim, 10) + label(282, 126, fmt(spacing) + ' m', white, 13) + label(282, 148, lines + ' hat', mint, 12);
  }, ['İrtifa (m)', 20, 120, 80]);

  flowScene('drone-gorev', 4, 'Companion computer ile nesne takibi', ['Kamera', 'Jetson / Pi', 'YOLO', 'Hedef konum', 'MAVLink', 'Uçuş kont.'], [
    'Kamera görüntüyü companion bilgisayara verir.',
    'Companion (Jetson, Raspberry Pi) ağır hesabı yapar; uçuş kontrolcüsü kararlılığa odaklanır.',
    'Nesne algılama modeli (YOLO gibi) hedefi kutu ve güven skoruyla bulur.',
    'Kutunun görüntüdeki yeri ve aracın konumu ile hedef yön veya konum hesaplanır.',
    'Komut MAVLink ile (MAVSDK, MAVROS veya ROS 2 köprüsü) gönderilir.',
    'Uçuş kontrolcüsü Guided/Offboard modda komutu uygular; companion susarsa güvenli eyleme geçer.'
  ]);

  // Emniyet
  scene('drone-emniyet', 0, 'Failsafe karar ağacı', [
    'Uçuştasın. Kumanda sinyali kesildi.',
    'Yazılım kısa bir süre bekler: belki sinyal geri gelir.',
    'Sinyal yok. GPS konumu ve ev noktası güvenilir mi?',
    'Evet: RTL. Güvenli irtifaya çık, eve dön, in.',
    'Hayır: olduğu yere kontrollü iniş (Land).'
  ], (t, k) => {
    let s = node(170, 22, 'RC kaybı', k >= 0, 100);
    if (k >= 1) s += arrow(170, 38, 170, 56, gold, 2) + node(170, 70, 'Bekleme süresi', true, 120);
    if (k >= 2) s += arrow(170, 86, 170, 102, gold, 2) + node(170, 116, 'GPS iyi mi?', true, 110);
    if (k >= 3) s += arrow(150, 132, 90, 150, mint, 2) + node(70, 162, 'RTL', k === 3, 80) + label(108, 140, 'evet', mint, 10);
    if (k >= 4) s += arrow(190, 132, 250, 150, red, 2) + node(270, 162, 'Land', k === 4, 80) + label(232, 140, 'hayır', red, 10);
    return s;
  }, null, {height: 186});

  scene('drone-emniyet', 1, 'Risk matrisi', [
    'Her tehlike için olasılık (1–5) ve şiddet (1–5) belirlenir.',
    'Sürgüyle olasılığı değiştir. Risk = olasılık × şiddet. Örnek: kalabalık üstünden geçiş, şiddet 5.',
    'Yüksek risk kabul edilmez: önlem alınır (rota değişikliği, alan güvenliği, paraşüt), sonra yeniden puanlanır.'
  ], (t, k, p) => {
    const sev = 5, risk = p * sev;
    let s = '';
    for (let i = 1; i <= 5; i++) for (let j = 1; j <= 5; j++) {
      const r = i * j, c = r >= 15 ? '#7a2e26' : r >= 8 ? '#7a5a1d' : '#1f5a48';
      s += rect(30 + (i - 1) * 30, 150 - j * 26, 28, 24, c, 3) + (i === p && j === sev ? ring(44 + (i - 1) * 30, 138 - j * 26, 13, white, 2.5) : '');
    }
    return s + label(105, 172, 'Olasılık →', dim, 10) + label(16, 90, 'Şiddet', dim, 10, 'middle') +
      rect(210, 36, 118, 110, ink, 10, '#46717e') + label(269, 60, 'Risk = ' + risk, risk >= 15 ? red : risk >= 8 ? gold : mint, 16) +
      label(269, 86, risk >= 15 ? 'KABUL EDİLMEZ' : risk >= 8 ? 'Önlem gerekli' : 'Kabul edilebilir', risk >= 15 ? red : risk >= 8 ? gold : mint, 11) +
      label(269, 116, 'Önlem: rota, alan,', dim, 10) + label(269, 130, 'paraşüt, geofence', dim, 10);
  }, ['Olasılık', 1, 5, 3], {height: 180});

  scene('drone-emniyet', 5, 'Bakım takvimi', [
    'Her uçuş: pervane, vidalar, batarya, görsel kontrol.',
    'Her ~10 uçuş saati (örnek): motor rulmanı, konektörler, gövde çatlakları, titreşim log’u.',
    'Dönemsel: firmware (sürüm notları, ayar yedeği), kalibrasyonlar, batarya iç direnç ölçümü.',
    'Her işlem kayda geçer: tarih, araç, bulgu, işlem, doğrulama. Aralıklar üreticiye ve kullanıma göre belirlenir.'
  ], (t, k) => {
    const items = [['Her uçuş', mint], ['Saat bazlı', gold], ['Dönemsel', blue], ['Kayıt', white]];
    return line(30, 90, 310, 90, steel, 3) + items.map(([n, c], i) => {
      const x = 50 + i * 80, on = i <= k;
      return dot(x, 90, on ? 12 : 7, on ? c : '#34525e') + label(x, 70, n, on ? c : dim, 11) + (i === k ? ring(x, 90, 18 + 4 * Math.sin(t * 6), c, 2) : '');
    }).join('') + rect(30, 120, 280, 40, ink, 8, '#46717e') + label(170, 145, ['Pervane · vida · batarya', 'Rulman · konektör · titreşim', 'Firmware · kalibrasyon · iç direnç', 'Tarih · bulgu · işlem · doğrulama'][k], white, 12);
  });

  for (const id of ['drone-aero', 'drone-guc', 'drone-sensor', 'drone-kontrol', 'drone-haberlesme', 'drone-gorev', 'drone-emniyet'])
    M.scenes[id].sort((a, b) => a.step - b.step);
})(window.T3, window.T3Checks, window.T3Motion);
