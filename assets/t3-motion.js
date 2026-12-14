// Her sahne bir dersin içine yerleşir. t iki anlatım adımı arasındaki kesirli konumdur.
window.T3Motion = (function(){
  'use strict';
  const mint='#66e6bf', gold='#ffcf79', white='#effbf9', dim='#a4c0cb', ink='#103340', deep='#0b252f', blue='#8fc9ff';
  const scenes = {};
  const clamp=(v,max=1)=>Math.max(0,Math.min(max,v));
  const at=(t,i)=>clamp(t-i);
  const range=n=>Array.from({length:n},(_,i)=>i);
  const line=(x,y,X,Y,c=dim,w=2,dash='')=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linecap="round"/>';
  const rect=(x,y,w,h,c=ink,r=7,edge='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+edge+'"/>';
  const dot=(x,y,r=5,c=mint)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const label=(x,y,s,c=white,z=13)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" text-anchor="middle" font-weight="600">'+s+'</text>';
  const arrow=(x,y,X,Y,c=mint)=> line(x,y,X,Y,c,3)+'<path d="M0 0l-9 -5v10z" transform="translate('+X+' '+Y+') rotate('+Math.atan2(Y-y,X-x)*180/Math.PI+')" fill="'+c+'"/>';
  const node=(x,y,s,on,w=96)=>rect(x-w/2,y-16,w,32,on?mint:ink,8,on?mint:'#46717e')+label(x,y+4,s,on?deep:white,12);
  function scene(id,step,title,frames,draw,knob,options){
    (scenes[id] ||= []).push({step,title,frames,draw,knob,...options});
  }
  // Sürecin o ana kadar izlenen kısmı ve sıradaki bağlantı.
  function flow(id,step,title,stages){
    const points=[[83,47],[257,47],[257,137],[83,137]];
    scene(id,step,title,stages.map(a=>a[1]),(t,k)=>{
      let s='';
      points.slice(1).forEach(([x,y],i)=>{
        const [a,b]=points[i],f=at(t,i);
        s+=line(a,b,x,y,'#517280',2,'4 5')+line(a,b,a+(x-a)*f,b+(y-b)*f,mint,3);
        if(f>0&&f<1)s+=dot(a+(x-a)*f,b+(y-b)*f,6,gold);
      });
      return s+points.map(([x,y],i)=>node(x,y,stages[i][0],k===i,134)+label(x,y-24,'0'+(i+1),i<=k?mint:dim,11)).join('')+
        label(170,96,(k+1)+' / 4',gold,12);
    });
  }
  function timeline(id,step,title,stages){
    const total=stages.reduce((s,a)=>s+a[1],0);
    scene(id,step,title,stages.map(a=>a[2]),(t,k)=>{
      let x=18,s='';
      stages.forEach(([name,len],i)=>{
        const w=304*len/total, f=clamp(t+1-i);
        s+=rect(x,68,w-2,30,'#34525e',3)+rect(x,68,(w-2)*f,30,i===k?gold:mint,3)+
          label(x+w/2,87,len,i<=k?deep:white,12);
        x+=w;
      });
      return s+label(170,37,stages[k][0],white,18)+label(170,133,stages[k][1]+' / '+total+' '+(total===60||total===30?'saniye':'dakika'),gold,16);
    });
  }
  function exchange(id,step,title,left,right,rows){
    scene(id,step,title,rows.map(r=>r[2]),(t,k)=>{
      let s=node(64,24,left,true,105)+node(276,24,right,true,105)+line(64,41,64,164,dim,1,'4 4')+line(276,41,276,164,dim,1,'4 4');
      rows.forEach(([name,reverse],i)=>{
        const x=reverse?276:64,to=340-x,y=73+i*42;
        if(i>Math.ceil(t))return;
        const f=i===0?1:at(t,i-1);
        s+=arrow(x,y,x+(to-x)*f,y,k===i?gold:blue)+label(170,y-9,name,k===i?gold:white,12);
      });
      return s;
    });
  }

  scene('drone-temel',1,'Eğim ve itki vektörü',[
    'Yatay konumda net kuvvet sıfır. Yeşil itki ile sarı ağırlık eşit.',
    'Gövde eğildikçe itkinin yatay bileşeni oluşur. Ağırlık dikey kalır.',
    'Aynı toplam itkide dikey bileşen azaldı. Kesikli çizgi ilk seviyeyi gösteriyor.',
    'İrtifayı koruma modelinde toplam itkiyi artır. Dikey bileşen yeniden ağırlığa eşit.'
  ],(t,k,v)=>{
    const a=v*clamp(t/2), rad=a*Math.PI/180, T=58*(1+at(t,2)*(1/Math.cos(rad)-1)),x=170+Math.sin(rad)*T,y=92-Math.cos(rad)*T;
    return line(104,34,247,34,dim,1,'3 4')+
      '<g transform="rotate('+a+' 170 92)">'+line(110,92,230,92,white,6)+rect(148,80,44,22,blue)+
      [112,228].map(p=>rect(p-6,80,12,16,dim)+line(p-24,79,p+24,79,mint,3)).join('')+'</g>'+
      arrow(170,92,170,150,gold)+arrow(170,92,x,y)+line(x,y,170,y,white,1,'3 3')+line(x,y,x,92,mint,1,'3 4')+
      label(59,25,'İtki '+(T/58).toFixed(2)+' W',mint)+label(214,159,'Ağırlık',gold)+label(51,150,a.toFixed(0)+'°',white,17);
  },['Eğim (°)',0,40,25]);

  scene('drone-temel',5,'PID ve salınım',[
    'Kesikli çizgi hedef. Sanal bir kütleyi denge konumuna yaklaştırıyoruz.',
    'P anlık hatayla kuvvet üretir. Atalet nedeniyle hedef aşılabilir.',
    'I biriken hatayı hesaba katar. Eğrinin hedefi ne kadar aştığına bak.',
    'D hızla orantılı sönüm sağlar. Kaydırıcıyla değiştir ve tepe noktalarını karşılaştır. Bu grafik birim kütleli ders modelidir.'
  ],(t,k,v)=>{
    let x=0,velocity=0,sum=0,pts=''; const count=Math.round(60+120*t);
    for(let i=0;i<=count;i++){
      const e=1-x;
      sum+=e*0.015;
      velocity+=(5*e+0.6*sum-(0.5+v/10)*velocity)*0.015;
      x+=velocity*0.015;
      pts+=(22+i/420*298)+','+(146-x*59)+' ';
    }
    return line(22,24,22,146)+line(22,146,322,146)+line(22,87,322,87,gold,1.5,'6 4')+label(278,79,'Hedef',gold)+
      '<polyline fill="none" stroke="'+mint+'" stroke-width="3" points="'+pts+'"/>'+dot(22+count/420*298,146-x*59)+
      label(102,23,'P = 5    I = 0,6    D = '+(v/10).toFixed(1),white,12)+label(294,164,'Zaman',dim,11);
  },['D katsayısı × 10',0,55,9]);

  scene('drone-yapim',3,'Hücreden pakete',[
    'Standart bir LiPo hücresinin nominal gerilimi 3,7 V.',
    'Seri bağlı iki eş hücrede gerilimler toplanır. Ah değeri aynı kalır.',
    'Üç seri hücre nominal 11,1 V verir. Etiketteki S seri sayısını gösterir.',
    '4S için nominal değer 14,8 V. Kapasiteyi değiştir ve yaklaşık enerjiyi izle.'
  ],(t,k,v)=>range(4).map(i=>rect(43+i*65,35,58,84,ink,8,dim)+rect(60+i*65,28,24,7,dim,2)+
    rect(47+i*65,115-76*clamp(t+1-i),50,76*clamp(t+1-i),mint,5)+label(72+i*65,83,'3,7 V',i<=k?ink:white)).join('')+
    label(170,152,(k+1)+'S  ·  '+(3.7*(k+1)).toFixed(1)+' V  ·  '+(3.7*(k+1)*v).toFixed(1)+' Wh',gold,16),['Kapasite (Ah)',1,10,5]);
  flow('drone-yapim',5,'Arıza kaydını oluştur',[
    ['Belirti','Ön sol motor, kol değişiminden sonra sürtüyor. Aracı kullanımdan ayır. Tarihi ve motor konumunu kaydet.'],
    ['Koşul','Güç ayrılmış ve pervaneler sökülmüş. Yeni kol daha ince, eski vida izin verilen derinliği aşıyor.'],
    ['Tek değişken','Önce olası sargı hasarını değerlendirt. Hasar olmadığı doğrulanırsa uygun uzunluktaki vidayı kullan.'],
    ['Sonuç','Çan serbest dönüyor mu? Pervanesiz doğrulama sonucunu ve başka hangi kontrollerin kaldığını ayrı yaz.']
  ]);
  flow('iha-mevzuat',1,'Üç kontrol, tek karar',[
    ['Araç','Sınıfı, kullanım amacını ve gerekli kaydı incele.'],['Pilot','Yeterlik, pilot kaydı ve atama koşullarını kontrol et.'],
    ['Saha','Güncel kısıtlamaları ve gerekli izinleri tarih ve konumla birlikte incele.'],['Karar','Açık bir soru kaldıysa uygulamayı ertele. Yetkili sorumlunun değerlendirmesini al.']
  ]);
  scene('iha-mevzuat',3,'Saha sınırını oku',[
    'Kesikli sınır ders alanı. Turuncu noktalar katılımcılar. Bu çizim bir eğitim örneği.',
    'Bir kişi sınır çizgisine yaklaşıyor. Sorumluya haber ver.',
    'Sınır ihlal edildi. Uygulamayı durdur ve grubu güvenli noktaya al.',
    'Alan yeniden değerlendiriliyor. Sorumlu onayı olmadan devam etme.'
  ],(t,k)=>rect(18,19,304,138,'#214551',10)+rect(30,31,100,114,'#355663')+label(80,55,'Bekleme')+line(153,19,153,157,gold,3,'7 6')+
    label(232,54,'Ders alanı')+[64,85,106].map(x=>dot(x,85,7,gold)).join('')+dot(110+80*clamp(t/2)-80*at(t,2),117,8,k===2?'#ff806e':gold)+
    label(230,139,k===2?'DUR':'Sınırı izle',k===2?'#ffab90':mint,15));
  scene('goruntuleme-radyo',2,'Kamera görüş alanı',[
    'Kamera zemine dik bakıyor. Sensör 12 mm, odak 8 mm ve görüntü 4000 piksel.',
    'Yükseklik arttığında görüntünün kapsadığı alan genişler.',
    'Aynı piksel sayısına daha fazla zemin düşer. GSD artar.',
    'Kaydırıcıyla son yüksekliği değiştir. Küçük GSD daha ince ayrıntı örnekler.'
  ],(t,k,v)=>{
    const h=v*(0.4+t*0.2),d=h*1.2;
    return '<path d="M170 '+(136-d)+'L'+(170-d*.75)+' 136H'+(170+d*.75)+'Z" fill="#60e3cc33" stroke="'+mint+'"/>'+
      rect(152,121-d,36,17,white,4)+dot(170,132-d,5,deep)+line(12,136,328,136,gold,3)+
      label(57,65,h.toFixed(0)+' m',white,16)+label(170,160,'GSD ≈ '+(h*1.5/40).toFixed(2)+' cm/piksel',mint,15);
  },['Son yükseklik (m)',20,80,40]);
  exchange('goruntuleme-radyo',3,'Kablosuz veri akışları','Kumanda','Araç',[
    ['Pilot girdisi',false,'Kumanda girdisi araca gider.'],['Pil ve durum',true,'Telemetri ölçümleri geri taşır.'],['Görüntü',true,'Görüntü akışının veri ihtiyacı daha yüksek olabilir. Üç akışı ayrı değerlendir.']
  ]);
  flow('uavet',0,'Projeden eğitime',[
    ['İhtiyaç','Önce hedef grubu ve eksik beceriyi belirle.'],['Ortaklar','Kurumlar görev ve teslimleri paylaşır.'],['Pilot kurs','Öğrenciler hazırlanan etkinliği dener.'],['Geri bildirim','Aksayan adımları kayda alıp içeriği güncelle.']
  ]);
  scene('uavet',3,'Paralel iş planı',[
    'Formun hazırlanması üç gün sürüyor.', 'Salon iki günde hazırlanabilir. Bu iki iş paralel ilerliyor.',
    'Pilot oturum iki işin de bitmesini bekler. Salon süresini değiştir.',
    'Toplam süre en uzun hazırlık süresi ile bir günlük oturumun toplamıdır.'
  ],(t,k,v)=>[3,v,1].map((n,i)=>label(45,36+i*44,['Form','Salon','Pilot'][i])+rect(85+(i===2?Math.max(3,v)*32:0),20+i*44,32*n*clamp(t+1-i),24,i===2?gold:mint,4)).join('')+label(170,161,'Toplam '+(Math.max(3,v)+1)+' gün',gold),['Salon hazırlığı (gün)',1,6,2]);
  flow('simulasyon',0,'Bir komutun yolculuğu',[
    ['Kumanda','Öğrenci kolu hareket ettirir.'],['Giriş profili','Ham değer kalibrasyon ve eksen eşlemesinden geçer.'],['Fizik modeli','Yazılım sanal aracın yeni durumunu hesaplar.'],['Ekran','Sonucu gözle ve aynı hareketi tekrar et.']
  ]);
  scene('simulasyon',1,'Ölü bölge ve ham girdi',[
    'Sarı şerit, eksenin merkez çevresindeki ölü bölgesidir.', 'Kol az miktarda oynadı. Şerit içindeki hareket sıfıra çevrilir.',
    'Hareket sınırı aşınca çıkış artar.','Ölü bölgeyi değiştir. Fazla geniş bir bölge küçük hareketleri gizler.'
  ],(t,k,v)=>{
    const x=[0,5,35,70][k],y=Math.max(0,(x-v)*100/(100-v));
    return rect(170-v*1.4,30,v*2.8,115,'#745f37')+['Giriş','Çıkış'].map((name,i)=>label(56,36+71*i,name)+line(30,58+70*i,310,58+70*i)+dot(170+1.4*(i?y:x),58+70*i,8,mint)+label(280,36+i*71,'%'+(i?y:x).toFixed(0),mint)).join('');
  },['Ölü bölge (%)',0,50,10]);

  scene('esp32-gomulu',4,'PWM ile LED parlaklığı',[
    'Dijital çıkış iki seviye arasında geçiş yapar.', 'Sinyalin yüksek kaldığı süreyi periyoda böl. Sonuç görev oranıdır.',
    'Oran artınca LED’in ortalama parlaklığı artar.','Kaydırıcıyı değiştir. İdeal ortalama gerilim, 3,3 V ile görev oranının çarpımıdır.'
  ],(t,k,v)=>{
    const duty=v/100;
    return range(4).map(i=>{
      const x=19+i*58,w=58*duty;
      return '<path d="M'+x+' 115v-67h'+w+'v67h'+(58-w)+'" stroke="'+mint+'" stroke-width="3" fill="none" opacity="'+(.2+.8*clamp(t+1-i))+'"/>';
    }).join('')+dot(294,83,31,'#37494d')+dot(294,83,24,'rgba(255,210,85,'+duty+')')+label(50,30,'3,3 V')+label(170,155,'%'+v+' · Ortalama '+(3.3*duty).toFixed(2)+' V',gold,16);
  },['Görev oranı (%)',0,100,55]);
  scene('esp32-gomulu',4,'ADC ile örnekleme',[
    'Eğri, sınırları 0 ile 3,3 V arasındaki örnek bir giriş sinyali.', 'Belirli aralıklarla gerilim değerlerini oku.',
    'Her örneği en yakın sayısal koda yuvarla.', 'Bit sayısını artır. Seviyeler sıklaşır. Bu çizim ideal bir dönüştürücüyü temsil eder.'
  ],(t,k,v)=>{
    const max=2**v-1, val=i=>.5+.42*Math.sin(i*.11);
    return line(18,133,322,133)+line(18,23,18,133)+'<polyline stroke="'+blue+'" stroke-width="2" fill="none" points="'+range(101).map(i=>(20+i*3)+','+(133-110*val(i))).join(' ')+'"/>'+
      range(Math.floor(clamp(t)*17)).map(j=>{const i=j*6,x=i*3+20,y=133-110*(val(i)+(Math.round(val(i)*max)/max-val(i))*at(t,1));return line(x,133,x,y,dim,1)+dot(x,y,3,gold);}).join('')+
      label(170,157,v+' bit · '+(max+1)+' seviye · 0–'+max,mint);
  },['Çözünürlük (bit)',1,12,3]);
  exchange('ble-wifi',0,'Duyurudan aboneliğe','Telefon','ESP32',[
    ['Duyuru',true,'Çevre birimi varlığını duyurur. Telefon tarar.'],['Bağlantı isteği',false,'Merkez bağlantıyı başlatır.'],['GATT keşfi',true,'İstemci servisleri sorgular, sunucu verilerini tanıtır.']
  ]);
  scene('ble-wifi',1,'GATT ağacını aç',[
    'Sunucu cihazı seç.', 'Servisler birbiriyle ilgili verileri gruplar.', 'Battery Level karakteristiğini oku.', 'Bildirimler açıldığında değişimler telefona ulaşır.'
  ],(t,k,v)=>[node(170,25,'ESP32',k===0),line(170,41,170,67)+line(170,54,75,54)+line(75,54,75,66)+node(75,81,'Diğer servis',false,112)+node(216,81,'Pil · 180F',k===1,132)+line(170,54,216,54)+line(216,54,216,66),
    line(216,97,216,129)+node(216,144,'2A19 · %'+v,k===2,132),arrow(150,144,127,144,gold)+node(72,144,'Bildirim',true)].slice(0,k+1).join(''),['Pil (%)',0,100,83]);
  exchange('ble-wifi',3,'Wi-Fi bağlantı rolleri','Telefon / PC','ESP32',[
    ['SoftAP ağı',true,'ESP32 erişim noktası olabilir.'],['Ağa katıl',false,'Telefon istasyon olarak bu ağa katılır.'],['Station örneği',true,'Başka bir senaryoda bilgisayar erişim noktasıdır, ESP32 ona katılır.']
  ]);
  scene('3d-baski',2,'Katman katman üretim',[
    'Tabla üzerindeki ilk katman parça için temel oluşturur.', 'Nozulun bıraktığı yollar üst üste birikir.',
    'Aynı yükseklik için katman inceldikçe katman sayısı artar.', 'Örnek parça 4 mm. İlk katman dahil tüm katmanlar eşit ve en üst katman gerekirse kısaltılıyor.'
  ],(t,k,v)=>{
    const n=Math.ceil(40/v),m=Math.max(1,Math.round(n*t/3)),h=96/n,y=143-m*h;
    return rect(32,144,276,9,dim,4)+range(m).map(i=>rect(84,143-h*(i+1),172,h-.6,i===m-1?gold:mint,1)).join('')+
      '<g transform="translate('+(84+172*Math.abs(1-(t*4%2)))+' '+y+')">'+rect(-20,-34,40,21,blue,3)+'<path d="M-10 -13h20L0 0Z" fill="'+gold+'"/></g>'+label(170,171,m+' / '+n+' katman · '+(v/10).toFixed(1)+' mm');
  },['Katman yüksekliği (0,1 mm birim)',1,4,2]);
  flow('3d-baski',4,'Prototip döngüsü',[
    ['CAD','Pim çapını ve istediğin boşluğu çiz.'],['Dilimle','Katmanları önizle ve destek ihtiyacını değerlendir.'],['Numune','Kritik köşeyi bas ve soğumasını bekle.'],['Kumpas','Farkı ölç ve yeni denemede yalnızca bir ayarı değiştir.']
  ]);
  scene('mavlink-ros2',1,'MAVLink 2 paketi',[
    'Başlık başlangıç, uzunluk, bayraklar ve sıra gibi alanlar içerir.', 'Sistem, bileşen ve mesaj kimlikleri göndereni ve içerik türünü belirtir.',
    'Yük, mesaj türüne göre çözülen veridir.','CRC iletim hatalarını fark etmeye yarar. İmzalı pakette ek imza da vardır. Çizim ölçekli değildir.'
  ],(t,k)=>['Başlangıç','Kimlikler','Veri','CRC'].map((s,i)=>rect(11+80*i,67,77,45,k===i?gold:i<k?mint:ink,4)+label(49+80*i,93,s,i<=k?deep:white,12)).join('')+
    label(170,36,'Başlık   →   Yük   →   Sağlama',mint)+label(170,147,['Sıra numarası','Sistem + bileşen + tür','Örnek değer · 12500 mm','Hata kontrolü'][k],white));
  scene('mavlink-ros2',2,'ROS 2 yayın ve abonelik',[
    'Bir düğüm ölçüm üretir.', 'Yayıncı veriyi bir konuda paylaşır.', 'Ekran düğümü uygun tür ve QoS ile dinler.', 'Kayıt düğümü de aynı konuya abone olabilir.'
  ],(t,k)=>line(54,89,162,89)+line(162,89,280,43)+line(162,89,280,135)+dot(54+108*clamp(t),89,6,gold)+
    [43,135].map((y,i)=>dot(162+118*at(t,i+1),89+(y-89)*at(t,i+1),6,gold)).join('')+
    node(54,89,'Ölçüm',k===0,82)+node(162,89,'/irtifa',k===1,83)+node(280,43,'Ekran',k===2,89)+node(280,135,'Kayıt',k===3,89));
  scene('yapay-zeka',2,'Eğitim ve aşırı öğrenme',[
    'Her turdan sonra eğitim ve doğrulama kaybını izle.','İki kayıp da düşüyor. Model yeni örneklere de uyum sağlıyor.',
    'Doğrulama kaybı en düşük noktaya yaklaştı.', 'Eğitim kaybı düşerken doğrulama kötüleşiyor. En düşük doğrulama kaybındaki sürümü karşılaştır. Eğriler temsilidir.'
  ],(t,k)=>line(24,23,24,140)+line(24,140,320,140)+[mint,gold].map((c,j)=>'<polyline stroke="'+c+'" fill="none" stroke-width="3" points="'+range(8+Math.floor(t*25)).map(i=>(25+3.5*i)+','+(130-94*Math.exp(-i/17)-(j?9+.045*Math.max(0,i-43)**2:0))).join(' ')+'"/>').join('')+
    label(100,162,'Eğitim',mint)+label(231,162,'Doğrulama',gold));
  flow('yapay-zeka',5,'RAG ile kaynaklı yanıt',[
    ['Soru','Örnek soru “UAVET belgem hangi aydı?”'],['Arama','Soruya yakın metin parçalarını ara.'],['Bağlam','Kurs ve çalıştay tarihlerini birlikte getir.'],['Yanıt','Kurs Aralık 2025, çalıştay Mart 2026. Cevabı kaynakla karşılaştır.']
  ]);
  flow('yapay-zeka',6,'Sesli asistanın bir turu',[
    ['Ses','Mikrofon girdisini izinle al.'],['Metin','Konuşmayı yazıya dönüştür, belirsiz ismi tekrar sor.'],['Araç','Yalnızca izinli kaynağa gerekli sorguyu gönder.'],['Yanıt','Sonucu kısa ve anlaşılır bir cümleyle seslendir.']
  ]);
  scene('goruntu-isleme',1,'YOLOX ile tespit ve takip',[
    'Kamera görüntüsünde araçlar var. Tek kareden hareket yönünü bilemeyiz.', 'Algılayıcı sınıf, güven puanı ve kutu verir.',
    'Takipçi, sonraki karelerde aynı araca aynı kimliği vermeye çalışır.', 'Sarı araç çizgiyi soldan sağa geçti. Ters yöndeki mavi araç bu sayaca eklenmez.'
  ],(t,k)=>rect(8,30,324,120,'#304751')+line(8,91,332,91,white,2,'11 8')+line(192,20,192,158,mint,2)+
    [0,1].map(i=>{
      const x=i?288-54*t:44+59*t,y=i?120:61;
      return rect(x-20,y-10,40,20,i?blue:gold,6)+rect(x-9,y-8,18,16,ink,3)+(k>0?rect(x-26,y-15,52,30,'none',2,mint)+label(x,y-20,k===1?'Araç':'ID '+(7+i),mint,11):'');
    }).join('')+label(168,172,'Soldan sağa → '+Number(44+59*t>192),gold));
  scene('goruntu-isleme',2,'IoU ile kutu örtüşmesi',[
    'İki kutu da 100 × 80 piksel.', 'İkinci kutu yaklaşınca ortak alan büyür.', 'Birleşim iki alanın toplamından kesişimin çıkarılmasıyla bulunur.', 'Mesafeyi değiştir. Tam eşleşmede IoU 1, kesişim yoksa 0 olur.'
  ],(t,k,v)=>{
    const dx=110+(v-110)*t/3,over=Math.max(0,100-dx)*80;
    return rect(65,34,100,80,'#68ddbd50',0,mint)+rect(65+dx,34,100,80,'#ffcc7240',0,gold)+rect(65+dx,34,over/80,80,'#cdecbc',0)+label(170,147,'IoU = '+(over/(16000-over)).toFixed(2),white,17);
  },['Son yatay uzaklık (px)',0,110,50]);

  scene('blockchain',1,'Bir kayıt değişirse',[
    'İkinci blok birincinin özetine referans verir.', 'Üçüncü blok da ikincinin özetini tutar.',
    'İlk veri değişince özeti A’dan X’e döndü. İkinci bloğun referansı eski kaldı.',
    'Bağ koptu. A, B ve X değerleri sembolik. Aşağıdaki araçta gerçek SHA-256 özetini karşılaştır.'
  ],(t,k)=>line(55,87,164,87,k<2?mint:'#ff8979',4)+line(164,87,280,87,k>0?mint:dim,4)+
    [0,1,2].map((i)=>rect(12+i*111,46,93,86,ink,9,k===2&&i===0?gold:dim)+label(58+i*111,74,'Blok '+(i+1))+label(58+i*111,95,'Önceki '+['–','A','B'][i],dim,11)+label(58+i*111,116,'Özet '+[k<2?'A':'X','B','C'][i],mint,12)).join('')+
    (k>=2?label(114,94,'×','#ff8b7d',28):'')+label(170,156,k>=2?'X ≠ A · Bağ geçersiz':'Özetler bağlı',gold));
  flow('blockchain',2,'Akıllı sözleşme çağrısı',[
    ['İstek','Bir kullanıcı etkinlik için kayıt istiyor.'],['Yetki','İmzacı ve işlem yetkisini denetle.'],['Kural','Etkinlik açık mı, aynı kimlikle kayıt var mı? Hatalı isteği reddet.'],['Durum','Kurallar geçildiyse kaydı yaz ve sonucu döndür.']
  ]);
  exchange('web',0,'İstek ve yanıt','Tarayıcı','Sunucu',[
    ['GET /hizmetler',false,'Tarayıcı listeyi ister.'],['200 · JSON',true,'Sunucu hizmetleri gönderir. Arayüz listeyi gösterir.'],['POST /talepler',false,'Form gönderildiğinde sunucu girdiyi ve erişim kurallarını denetler.']
  ]);
  flow('web',1,'React güncellemesi',[
    ['Props','Üst bileşen hizmet adını verir.'],['Olay','Kullanıcı ayrıntı düğmesine basar.'],['State','Açık durumu true olarak güncellenir.'],['Görünüm','React yeni çıktıyı hesaplar ve gerekli DOM alanlarını günceller.']
  ]);
  scene('sql',1,'WHERE ile satır eleme',[
    'FROM ile üç çalıştırmayı getir.', 'Koşul durum = ok. İlk kayıt geçer.', 'Hata durumundaki ikinci kayıt elenir.', 'İki kayıt kaldı. Filtre gruplamadan önce uygulandı.'
  ],(t,k)=>['11 · ok','12 · hata','13 · ok'].map((name,i)=>{
    const x=70+at(t,i)*(i===1?82:191);
    return node(x,49+45*i,name,k>i,98)+(i===1&&k>=2?label(222,99,'×','#ff998a',24):'');
  }).join('')+label(70,19,'Kayıtlar')+label(263,19,'Sonuç',mint));
  scene('sql',2,'LEFT JOIN ve COUNT',[
    'Sol tablo üç görevden oluşur.', 'Bildirim için başarılı tek kayıt var.', 'Rapor da bir kez başarılı olmuş.', 'Arşiv eşleşmedi. LEFT JOIN onu korur. COUNT(c.id) boş değeri saymaz.'
  ],(t,k)=>['Bildirim','Rapor','Arşiv'].map((name,i)=>{
    const y=46+49*i;
    return node(68,y,name,false,110)+line(124,y,124+73*at(t,i),y,mint,2)+(k>i?node(255,y,i===2?'NULL → 0':'ok → 1',i<2,113):'');
  }).join('')+label(68,18,'Görev',dim,12)+label(255,18,'Başarı',dim,12));
  scene('csharp',2,'Zaman aralıkları',[
    'İlk randevu 09.00–11.00 arasında.', 'İkinci randevu iki saat sürecek. Başlangıcını kaydır.',
    'Her iki başlangıç da diğer bitişten küçükse aralıklar kesişir.', 'Biri tam bittiğinde başlayan randevuların ortak süresi sıfırdır.'
  ],(t,k,v)=>range(10).map(i=>label(30+31*i,35,8+i,white,11)+line(30+31*i,44,30+31*i,128,'#375461',1)).join('')+rect(61,55,62,23,mint,4)+rect(30+(v-8)*31,88,62*clamp(t),23,gold,4)+
    (k>1?label(170,151,'Ortak süre · '+Math.max(0,Math.min(11,v+2)-Math.max(9,v))+' saat',gold,16):''),['İkinci randevu başlangıcı',8,15,10]);
  flow('csharp',3,'Kaydet düğmesinden depoya',[
    ['Olay','Arayüz hekim ve zaman girdisini alır.'],['Servis','Geçerli aralık ve çakışma kontrolü yapılır.'],['Depo','Veritabanı kısıtlarını gözeterek kaydı sakla.'],['Geri bildirim','Başarı veya hata mesajı göster ve düğmeyi tekrar etkinleştir.']
  ]);
  exchange('ag-siber',1,'TCP üçlü el sıkışma','İstemci','Sunucu',[
    ['SYN',false,'İstemci bir TCP bağlantısı başlatır ve ilk sıra numarasını iletir.'],['SYN + ACK',true,'Sunucu ilk isteği onaylar ve kendi sıra numarasını bildirir.'],['ACK',false,'İstemci sunucuyu onaylar. TLS ve uygulama adımları bu diyagramın dışında.']
  ]);
  const layers=[['Uygulama','HTTP isteği'],['Sunum','Veri gösterimi'],['Oturum','Oturum yönetimi'],['Taşıma','TCP / UDP'],['Ağ','IP adresi'],['Veri bağı','MAC ve çerçeve'],['Fiziksel','Sinyal']];
  scene('ag-siber',2,'OSI modelinde yedi katman',layers.map(([l,f],i)=>(7-i)+'. katman · '+l+' → '+f+'. '+[
    'Tarayıcı kaynağı ister.','Verinin biçimini düşün.','Uygulamalar arası diyaloğu düşün.','Uçlar arasındaki iletişimi sağlar.','Paketler ağlar arasında yönlendirilir.','Yerel bağlantıda çerçeveler taşınır.','Bitler fiziksel ortamda aktarılır. OSI bir referans modelidir.'
  ][i]),(t,k)=>layers.map(([name,example],i)=>rect(19,6+i*24,150,21,i===k?mint:ink,4)+label(94,21+i*24,(7-i)+' · '+name,i===k?deep:white,12)+label(249,21+i*24,example,i===k?mint:dim,12)).join('')+dot(181,16+24*t,4,gold));
  flow('git-linux',3,'Düzenlemeden geçmişe',[
    ['Çalışma alanı','Dosyayı düzenlediğinde içerik yalnız çalışma alanında değişir.'],['İndeks','git add o anki sürümü kayda hazırlar.'],['Karşılaştır','git diff --staged ile seçimi gözden geçir.'],['Yerel geçmiş','Commit hazırlanan içeriği yerel geçmişe alır. Bu çizim gerçek bir Git komutu çalıştırmaz.']
  ]);
  scene('git-linux',4,'Dal ve birleştirme grafiği',[
    'A ve B ana daldaki iki kayıt.', 'Özellik dalı B’den ayrılır ve C kaydı oluşur.',
    'Ana dal bağımsız olarak D’ye ilerler.', 'Birleştirme kaydı M her iki geçmişe bağlanır.'
  ],(t,k)=>{
    const pts=[[34,57],[104,57],[182,125],[216,57],[300,57]];
    return [[0,1],[1,2],[1,3],[2,4],[3,4]].map(([a,b])=>{
      const [x,y]=pts[a],[X,Y]=pts[b],f=clamp(t+2-b);
      return line(x,y,x+(X-x)*f,y+(Y-y)*f,a===2||b===2?gold:mint,4);
    }).join('')+pts.map(([x,y],i)=>i<=k+1?dot(x,y,15,i===2?gold:mint)+label(x,y+5,'ABCDM'[i],ink):'').join('')+
      label(59,24,'Ana dal',mint)+label(183,162,'Özellik dalı',gold);
  });
  timeline('projelerim',0,'30 saniyelik proje anlatımı',[
    ['Problem',6,'Yerel bir işletmenin müşterisi iletişim bilgilerini telefonda arıyor.'],['Çözüm',7,'ilion7.web ile yerel işletmelere web sitesi yapıyoruz.'],['Benim katkım',10,'Kurucu olarak işletme ihtiyacını site kapsamına nasıl dönüştürdüğünü anlat.'],['Örnek',7,'Cem Doğan Kuaför örneğini ve kullanıcı görevini söyle.']
  ]);
  flow('projelerim',2,'Binary Health anlatımı',[
    ['Bağlam','TEKNOFEST 2026 Sağlıkta Yapay Zekâ.'],['Sorumluluk','Takımın model eğitimini üstlendim.'],['Yöntem','Girdi, etiket, veri ayrımı ve değerlendirme sorularını yanıtla.'],['Sonuç','Finalde 16. olduk. Sıralama ile model metriğini ayır.']
  ]);
  timeline('liderlik-mentor',2,'20 dakikada bir ders',[
    ['Hedef ve brifing',3,'Güvenlik sınırını ve dersin hedefini açıklat.'],['Gösterim',5,'Enerjisiz modelde parçaların görevini göster.'],['Ekip uygulaması',7,'Ekipler parçaları görev kartlarıyla eşleştirsin.'],['Çıkış sorusu',5,'Öğrenciden asılı uçuşu kendi cümlesiyle dinle.']
  ]);
  flow('liderlik-mentor',3,'Güvenlik brifingi ve müdahale',[
    ['Sınır', 'Başlamadan sorumluyu, bekleme alanını ve dur komutunu tanıt.'],['Durdur','Riskli davranışta uygulamayı hemen durdur ve güvenli durumu sağla.'],['Dinle','Öğrenciyle uygun ortamda davranışın nedenini konuş.'],['Tekrar göster','Öğrenciden güvenli adımı anlatmasını iste. Yetkili sorumlu koşulları yeniden değerlendirsin.']
  ]);
  flow('t3-vakfi',1,'Deneyap’ta mentörlük',[
    ['Sor','Öğrenciye neyi değiştirmek istediğini sor.'],['Tahmin','Denemeden önce beklediği sonucu gerekçelendirsin.'],['Uygula','Tek ayarı değiştirmesine fırsat ver.'],['Açıkla','Bir arkadaşına gözlem ile tahminin neden farklı olduğunu anlatsın.']
  ]);
  timeline('t3-vakfi',4,'PWM atölyesi',[
    ['Giriş',3,'LED parlaklığını ne belirliyor?'],['Gösterim',5,'Sinyalde açık süreyi göster.'],['Uygulama',8,'İkişerli ekipler %25 ve %75 değerlerini karşılaştırsın.'],['Ölçme',4,'Öğrenci %50 için yeni bir tahmin yapsın.']
  ]);
  timeline('mulakat',0,'Bir dakikada kendin',[
    ['Tanışma',10,'Alanyalıyım, ÇOMÜ Bilgisayar Mühendisliği 4. sınıf öğrencisiyim.'],['Eğitim',15,'SoleilSky’da yaklaşık 250 kişinin eğitimine katkı verdim.'],['Proje ve ekip',20,'Binary Health’te model eğitimini ve iki dönem kulüp başkanlığını anlat.'],['Niyet',15,'Deneyap için önerdiğin ilk küçük uygulamayla bitir.']
  ]);
  flow('mulakat',2,'STAR ile bir cevap kur',[
    ['S · Durum','TEKNOFEST 2026 Sağlıkta Yapay Zekâ yarışmasında Binary Health ekibindeydim.'],['T · Görev','Model eğitiminden sorumluydum.'],['A · Eylem','Takımın modelini ben eğittim. Kendi deneyinden bir kararı gerekçelendir.'],['R · Sonuç','Finale kaldık ve 16. olduk. Bir sonraki deneyinde neyi değiştireceğini söyle.']
  ]);

  scene('drone-temel',3,'Kapasiteden süreye',[
    'Örnek pil 5000 mAh, yani 5 Ah. Teorik hesabı birimlerle izle.',
    'Örnekte kapasitenin %80’ini kullanıyoruz. Geriye 4 Ah kullanılabilir kapasite kalır.',
    '4 Ah değerini ortalama toplam akıma böl. Akımı artırınca süre kısalır.',
    'Saati dakikaya çevirmek için 60 ile çarp. Sonuç bir tahmindir, güvenli uçuş sınırı vermez.'
  ],(t,k,v)=>rect(35,47,259,65,ink,8,dim)+rect(294,67,10,25,dim,3)+
    rect(41,53,247*(1-.2*clamp(t)),53,mint,4)+label(148,86,k===0?'5 Ah':'4 Ah',ink,19)+
    label(170,27,k===0?'5000 mAh':'Kullanılabilir oran %80',white)+
    label(170,147,k<2?'1 Ah = 1000 mAh':k===2?'4 Ah / '+v+' A ≈ '+(4/v).toFixed(3)+' saat':(240/v).toFixed(1)+' dakika',gold,16),
    ['Ortalama akım (A)',5,60,20]);

  scene('esp32-gomulu',3,'Buton neden iki kez sayıldı?',[
    'Pull-up giriş basılmadan önce HIGH. Basınca LOW bekliyoruz.',
    'Mekanik kontak kısa sürede birkaç geçiş üretiyor.',
    'Son değişimden itibaren 30 ms kararlılık bekle. Bu süre örnek bir seçimdir.',
    'İkinci satırdaki filtrelenmiş çıkış bir kez değişti. Tek basış için tek olay üret.'
  ],(t,k)=>{
    const x=42+t*91;
    return label(55,23,'Ham giriş',blue)+label(70,104,'Filtreli giriş',mint)+
      '<path d="M20 38H78V70H87V38H101V70H116V38H130V70H320" stroke="'+blue+'" fill="none" stroke-width="3"/>'+
      '<path d="M20 119H230V151H320" fill="none" stroke="'+mint+'" stroke-width="3"/>'+
      rect(x,28,Math.max(0,325-x),53,deep,0)+rect(x,110,Math.max(0,325-x),50,deep,0)+line(x,30,x,160,gold,2)+
      (k>1?line(130,89,230,89,gold,2)+label(180,83,'30 ms',gold,11):'');
  });

  scene('yapay-zeka',3,'Dört kutuda hata matrisi',[
    'Satırlar gerçek sınıfı, sütunlar modelin tahminini temsil ediyor. Önce doğru pozitifleri oku.',
    'Gerçekte pozitifken negatif denen örnek FN olur. Kaydırıcı gerçek pozitiflerin nasıl dağıldığını değiştirir.',
    'Gerçekte negatifken pozitif denen örnek FP olur. Burada iki yanlış alarm var.',
    'Doğru negatifler TN kutusunda. Örnekte toplam 12 pozitif ve 10 negatif bulunuyor.'
  ],(t,k,v)=>label(171,22,'Tahmin +',mint)+label(264,22,'Tahmin −',mint)+label(65,65,'Gerçek +')+label(65,119,'Gerçek −')+
    ['TP','FN','FP','TN'].map((s,i)=>node(171+93*(i%2),60+54*Math.floor(i/2),s+' = '+[v,12-v,2,8][i],i===k,84)).join('')+
    label(170,161,'Recall %'+(v*100/12).toFixed(1)+'   ·   Precision %'+(v*100/(v+2)).toFixed(1),gold),
    ['Yakalanan pozitif (TP)',0,12,8]);

  scene('blockchain',3,'Program ve hesaplar',[
    'Bir Solana talimatını soyut bir sayaç örneğiyle düşün. Hesap başlangıçta 4 tutuyor.',
    'Talimat, programı ve işlemdeki hesapları belirtir.',
    'Bu örnek program imzacı ve hesap kontrolleri uygunsa sayacı artırır.',
    'Yeni değer değiştirilebilir veri hesabındadır. Program kodu sabit kalır.'
  ],(t,k)=>node(74,36,'Talimat',k===0,107)+arrow(131,36,202,36,dim)+dot(133+64*clamp(t),36,5,gold)+
    node(260,36,'Program',k===1,105)+line(260,53,260,117,dim,2,'4 4')+dot(260,55+58*at(t,1),5,gold)+
    node(260,137,'Sayaç = '+(k===3?5:4),k===3,113)+node(87,137,k>=2?'Yetki uygun':'İmzacı',k===2,124)+arrow(150,137,200,137,k>=2?mint:dim));

  scene('git-linux',1,'İzin bitlerini topla',[
    'Linux’ta tek bir grup için okuma, yazma ve çalıştırma bitlerine bak.',
    'Okuma etkinse 4 eklenir.','Yazma etkinse 2 eklenir.','Çalıştırma etkinse 1 eklenir. Kaydırıcıyla farklı izinleri karşılaştır.'
  ],(t,k,v)=>['r','w','x'].map((s,i)=>{
    const n=4>>i,enabled=!!(n&v);
    return node(72+98*i,60,enabled?s:'−',enabled,76)+label(72+i*98,109,'+'+(enabled&&k>i?n:0),k>i?gold:dim,18);
  }).join('')+label(170,152,'Toplam = '+([4,2,1].slice(0,k).reduce((sum,n)=>sum+(v&n),0)),white,16),['İzin değeri',0,7,6]);

  scene('liderlik-mentor',4,'İşleri sorumlularla eşleştir',[
    'Örnek kulüp etkinliğinde iş sahibi eksikse teslimi takip etmek güçleşir.',
    'Eğitimci ders hedefini ve uygulama malzemesini sahiplenir.',
    'Saha sorumlusu alan ve güvenlik planını kontrol eder.',
    'İletişim sorumlusu teyitli programı katılımcılara yollar. Her iş için bir teslim zamanı belirle.'
  ],(t,k)=>['Ders planı','Güvenlik','Duyuru'].map((name,i)=>{
    const y=34+54*i;
    return node(76,y,name,k===i+1,125)+line(140,y,140+60*clamp(t-i),y,mint,3)+node(265,y,k>i?['Eğitimci','Saha ekibi','İletişim'][i]:'?',k>i,120);
  }).join(''));

  scene('mulakat',5,'Son bir saati paylaştır',[
    'İlk 20 dakikada teknik temel ve güvenlik adımlarını tekrar et.',
    '15 dakika boyunca üç proje seç ve her birinde kendi katkını söyle.',
    '15 dakika sesli prova yap. Bir STAR cevabı ve bir öğrenci sorusu seç.',
    'Son 10 dakikayı bağlantıya, mikrofon ve kamera kontrolüne ayır.'
  ],(t,k)=>{
    const times=[20,15,15,10],used=times.slice(0,k).reduce((a,b)=>a+b,0);
    return '<circle cx="89" cy="89" r="57" stroke="#31505a" stroke-width="13" fill="none"/>'+
      '<circle cx="89" cy="89" r="57" pathLength="60" stroke="'+mint+'" stroke-width="13" fill="none" transform="rotate(-90 89 89)" stroke-dasharray="'+times[k]+' 60" stroke-dashoffset="'+(-used)+'"/>'+
      label(89,88,times[k]+' dk',white,19)+label(89,107,'Bu bölüm',dim,11)+
      ['Teknik temel','Projeler','Sesli prova','Meet kontrolü'].map((s,i)=>label(240,43+i*33,s,i===k?gold:dim,14)).join('');
  });

  window.T3DroneMotion({scene,clamp,at,range,line,rect,dot,label,arrow,mint,gold,white,dim,ink,deep,blue});
  for(const id of Object.keys(scenes)){
    if(id.startsWith('drone-'))scenes[id].sort((a,b)=>a.step-b.step);
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let stopActive=()=>{};
  function mount(root,model){
    const {title,frames,draw,knob}=model,max=frames.length-1;
    root.innerHTML='<div class="scene-head"><b>'+title+'</b><span></span></div>'+
      '<svg class="stage" viewBox="0 0 340 '+(model.height||178)+'" role="img" aria-label="'+title+'"></svg>'+
      '<p class="caption" aria-live="polite"></p>'+
      '<input type="range" class="scrub" min="0" max="'+max+'" step="1" value="0" aria-label="Anlatım adımı">'+
      '<div class="controls"><button type="button" data-prev>← Geri</button><button type="button" data-play>▶ Oynat</button><button type="button" data-next-step>İleri →</button></div>'+
      (knob?'<label class="knob">'+knob[0]+' <b>'+knob[3]+'</b><input type="range" min="'+knob[1]+'" max="'+knob[2]+'" value="'+knob[3]+'"></label>':'');
    const get=s=>root.querySelector(s),prev=get('[data-prev]'),next=get('[data-next-step]'),play=get('[data-play]'),scrub=get('.scrub'),param=get('.knob input'),svg=get('svg');
    let current=-1,position=0,frame=0,playing=false;
    function render(t){
      position=t;
      const k=Math.round(t);
      svg.innerHTML=draw(t,k,param?Number(param.value):0);
      if(k!==current){
        current=k; scrub.value=k;
        get('.scene-head span').textContent=(k+1)+' / '+frames.length;
        get('.caption').textContent=frames[k];
        prev.disabled=k===0;next.disabled=k===max;
      }
    }
    function stop(){
      cancelAnimationFrame(frame);playing=false;
      play.textContent=current===max?'↻ Baştan':'▶ Oynat';
    }
    function seek(k){
      stopActive();stop();
      render(clamp(k,max));stop();
    }
    play.onclick=()=>{
      if(playing){seek(current);return;}
      stopActive();stopActive=stop;
      if(current===max)render(0);
      playing=true;play.textContent='Ⅱ Duraklat';
      const start=performance.now(),from=current;
      let last=-1;
      function tick(now){
        if(!playing)return;
        const elapsed=(now-start)/3000;
        const t=from+Math.floor(elapsed)+(reduced.matches?0:clamp((elapsed%1-.70)/.30));
        if(t!==last){render(Math.min(t,max));last=t;}
        if(t>=max)stop();else frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    };
    prev.onclick=()=>seek(current-1);next.onclick=()=>seek(current+1);
    scrub.oninput=()=>seek(Number(scrub.value));
    if(param)param.oninput=()=>{get('.knob b').textContent=param.value;render(position);};
    render(0);
    model.attach?.(root,{seek,refresh:()=>render(position)});
  }
  window.addEventListener('hashchange',()=>stopActive());
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopActive();});
  function init(section){
    const id=section.dataset.view;
    if(section.querySelector('.scene'))return;
    for(const model of scenes[id]||[]){
      const root=document.createElement('div');
      root.className='scene';
      root.id=id+'-scene-'+scenes[id].indexOf(model);root.tabIndex=-1;
      section.querySelector('[data-scenes="'+model.step+'"]').append(root);
      mount(root,model);
    }
  }
  return {init,scenes};
})();
