// Çizimlerin koordinatları 340 birim genişliğindeki ortak oynatıcıya aittir.
window.T3DroneMotion = function(kit){
  'use strict';
  const {scene,clamp,at,range,line,rect,dot,label,arrow,mint,gold,white,dim,ink,deep,blue}=kit;
  const red='#ff907b',steel='#66959e',copper='#f19651';
  const basic='drone-temel',assembly='drone-montaj',software='drone-yazilim',service='drone-yapim';
  const many=(n,fn)=>range(n).map(fn).join('');
  const move=(x,y,s,transform='')=>`<g transform="translate(${x} ${y}) ${transform}">${s}</g>`;
  const turn=(a,s)=>`<g transform="rotate(${a})">${s}</g>`;
  const fade=(a,s)=>`<g opacity="${a}">${s}</g>`;
  const path=(d,fill,stroke='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const oval=(x,y,rx,ry,c,edge='none')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${edge}"/>`;
  const ring=(x,y,r,c,w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  const ease=n=>n*n*(3-2*n);
  const bolt=(x,y)=>dot(x,y,3.1,dim)+dot(x,y,1.5,deep);
  const outline=(x,y,X,Y)=>line(x,y,X,Y,steel,1,'3 4');
  const prop=(a=0,flip=false)=>move(0,0,turn(a,many(3,i=>turn(i*120,
    path('M-4 0C-5-9-11-25-3-34Q9-38 8-27L4 0Z',mint)+path('M0-3L2-33Q7-34 6-24L3-6Z','#3baf94')
  ))+dot(0,0,6,white)+dot(0,0,3,ink)),`scale(${flip?-1:1} .42)`);
  function motor(){
    return rect(-13,-12,26,14,'#13232f',3,steel)+
      many(6,i=>line(-10+i*4,-9,-10+i*4,-3,i%2?copper:gold,2))+
      oval(0,-12,13,6,steel,dim)+oval(0,-12,10,4,deep)+
      many(3,i=>line(0,-12,10*Math.cos(2*i*Math.PI/3),-12+4*Math.sin(2*i*Math.PI/3),steel,2))+
      line(0,-12,0,-21,white,4)+oval(0,-21,2,1,dim);
  }
  const plate=(w,h,c)=>path(`M-${w} ${h}l5 -${2*h}h${2*w-10}l5 ${2*h}Z`,c,steel)+
    path(`M-${w} ${h}h${w*2}v4h-${w*2}Z`,'#071d26',steel)+
    [-1,1].map(s=>bolt(s*(w-8),h-5)+bolt(s*(w-11),5-h)).join('');
  function board(fc){
    return plate(39,15,fc?'#146959':'#204550')+
      many(7,i=>rect(-22+7*i,10,4,3,gold,1))+
      (fc?rect(-12,-7,19,13,'#071e25',2,steel)+dot(-8,-4,1,white)+
        path('M14-4h6v5h4l-7 6-7-6h4Z',white)+rect(-8,14,16,5,dim,1):
        many(4,i=>rect(-23+i*12,-9,9,6,deep,1,steel)+rect(-23+i*12,0,9,6,deep,1,steel)));
  }
  const parts=[
    ['Gövde','Dört kol, motor kuvvetlerini merkez plakalara taşır. Çapraz çizgiyi iki motorun eksenleri arasında ölçersin.'],
    ['Motor','Dört çanın içindeki sabit sargıları ESC sürer. Her çan mil üzerinden kendi pervanesini çevirir.'],
    ['Pervane','Her pervane kendisine uygun dönüş yönünde havayı aşağı hızlandırır. Sökmeden masa testine geçme.'],
    ['ESC','Alt katta dört sürücü var. Her motor üç faz kablosuyla kendi çıkışına gider.'],
    ['FC','Üstteki kart sensörleri okur. Beyaz ok bu çizimde öne, yani kameraya doğru bakar.'],
    ['Batarya','Kayış paketi üst plakaya bastırır. Akım ana konnektörden güç dağıtımına gider.'],
    ['Kamera','Öndeki lens görüntüyü alır. Ayrı bir video vericisi pilotun gözlüğüne iletir.'],
    ['Üst plaka','Dikmeler iki karbon plaka arasında elektronikler için yer açar. Metalin iletken yüzeyle temasını kontrol et.'],
    ['Anten','Arka tarafta bir video anteni görüyorsun. Kabloyu çeken yükü kartın küçük anten soketine taşıma.']
  ];
  let selected=-1;
  function aircraft(t,exploded){
    const spread=exploded?ease(t<=1?clamp(t):clamp(3-t)):0;
    const y=145+spread*56;
    const level=n=>exploded?1:ease(at(t,n-1));
    const piece=(i,s,n=0)=>`<g${exploded?` data-piece="${i}" class="${selected<0?'':selected===i?'d-lit':'d-muted'}"`:''} opacity="${level(n)}">${s}</g>`;
    const hubs=[[-92,-35],[92,-35],[-116,35],[116,35]];
    let s='';
    if(!exploded&&t<2){
      const guides=hubs.map(([x,b])=>outline(0,0,x,b)+ring(x,b,16,steel)).join('');
      s+=fade(1-level(2),guides);
    }
    if(spread>0){
      s+=fade(spread,hubs.map(([x,b])=>outline(x,b,x,b-106)).join('')+[-29,29].map(x=>outline(x,0,x,-151)).join(''));
    }
    function hub(i){
      const [x,b]=hubs[i],dir=Math.sign(x),offset=(1-level(1))*dir*25;
      const arm=move(offset,0,line(x,b,dir*12,b/4,'#061c26',17)+line(x,b-3,dir*12,b/4-3,'#47737d',13)+
        line(x,b-4,dir*12,b/4-4,'#264552',8)+oval(x,b-2,16,7,ink,steel)+bolt(x-10,b-2)+bolt(x+10,b-2));
      const wires=many(3,j=>line(x-dir*11,b-4+j*1.5,dir*31,(b>0?7:-7)+j*1.5-42*spread,j===1?gold:dim,1.1));
      return piece(0,arm,1)+piece(3,wires,4)+
        piece(1,move(x,b-5-44*spread-38*(1-level(2)),motor()),2)+
        piece(2,move(x,b-26-78*spread-35*(1-level(9)),prop(i*18+spread*110+(exploded?at(t,1)*220:0),i===0||i===3)),9);
    }
    s+=hub(0)+hub(1)+hub(2)+hub(3)+piece(0,plate(48,24,'#2a515e'));
    s+=piece(7,[-1,1].map(a=>line(a*38,16,a*34,-24,dim,4)+line(a*33,-17,a*31,-48,dim,4)).join(''),1);
    s+=piece(3,move(0,-9-36*spread-42*(1-level(3)),board(false)),3);
    s+=piece(4,move(0,-24-68*spread-42*(1-level(5)),board(true)),5);
    s+=piece(6,move(0,18+spread*10,rect(-15,-8,30,20,'#06202a',4,steel)+dot(0,3,11,dim)+dot(0,3,8,deep)+dot(1,2,5,'#214357')+dot(3,0,2,blue)),6);
    s+=piece(8,line(22,-41-100*spread,49,-75-100*spread,dim,3)+rect(42,-83-100*spread,14,14,mint,6),6);
    s+=piece(7,move(0,-43-90*spread-30*(1-level(7)),plate(42,17,'#264552')),7);
    const pack=rect(-27,-17,54,29,'#d7e9df',5)+rect(-27,5,54,9,steel,3)+
      many(3,i=>line(-22,7+i*2,22,7+i*2,ink,1))+rect(-6,-18,12,33,ink,2)+
      rect(-5,-13,10,9,mint,2)+line(-27,-2,-41,0,red,3)+rect(-47,-5,9,10,gold,2);
    s+=piece(5,move(0,-65-112*spread,pack),7);
    if(exploded&&spread>.84){
      s+=fade((spread-.84)/.16,label(-83,-167,'LiPo',gold)+line(-63,-171,-49,-171,gold,1)+
        label(70,-112,'Plaka',white)+line(43,-123,51,-116,dim,1)+
        label(-64,-89,'FC',mint)+line(-53,-93,-40,-93,mint,1)+
        label(61,-51,'ESC',gold)+line(41,-52,46,-54,gold,1));
    }else if(t>=7&&t<9){
      s+=fade(Math.min(level(8),1-level(9)),rect(-117,59,234,27,ink,7,mint)+
        label(0,77,'İlk güç  ·  Pervaneler sökük',mint,13));
    }
    const operation=['Alt plaka','Kollar ve dikmeler','Motorlar','ESC ve güç dağıtımı','Faz kabloları','Uçuş kontrolcüsü','Kamera ve anten','Plaka ve kayış','Pervanesiz test','Pervaneler'];
    return (exploded?'':label(170,26,operation[Math.round(t)],gold,15))+move(170,y,s);
  }

  function choices(root,items,select){
    const panel=document.createElement('div');
    panel.className='d-inspect';
    panel.innerHTML='<div class="t3-actions">'+items.map(([name],i)=>`<button type="button" aria-pressed="false" data-choice="${i}">${name}</button>`).join('')+'</div><output></output>';
    root.append(panel);
    const output=panel.querySelector('output');
    function show(i){
      panel.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
      output.textContent=items[i]?.[1]||'Bir parçaya veya adına dokun. Tümünü görmek için aynı parçaya tekrar dokun.';
    }
    panel.onclick=e=>{const b=e.target.closest('button');if(b)select(+b.dataset.choice);};
    return show;
  }
  scene(basic,0,'Patlatılmış görünüm · Parçayı keşfet',[
    'Önde kamera, üstte batarya var. Oynatıcıyla parçaları ayır veya çizimden bir parça seç.',
    'Üst plaka yükseldi. Yeşil FC ile altındaki ESC’nin görevlerini karşılaştır.',
    'Motor çanları kol uçlarına, pervaneler motor millerine oturur. Katmanların arasındaki kılavuz çizgileri izle.',
    'Parçalar birleşti. Bataryadan pervaneye enerji yolunu, alıcıdan ESC’ye komut yolunu sesli anlat.'
  ],t=>aircraft(t,true),null,{height:260,attach(root,{seek,refresh}){
    const show=choices(root,parts,select);
    function select(i){
      selected=selected===i?-1:i;
      if(selected===-1)refresh();else seek(1);
      show(selected);
    }
    root.querySelector('svg').onclick=e=>{
      const p=e.target.closest('[data-piece]');if(p)select(+p.dataset.piece);
    };
    show(-1);
  }});

  scene(assembly,0,'Montaj sırası · Alt plakadan pervaneye',[
    '01 · Batarya ve pervaneler masadan uzakta. Alt plakayı ön yönüne göre yerleştir.',
    '02 · Kolları hizala. Bağlantıları ve ara dikmeleri kit çizimine göre sabitle.',
    '03 · Motor tabanlarını oturt. Vidaların sargıya ulaşmadığını ve çanların serbest döndüğünü kontrol et.',
    '04 · İletken karbondan yalıtılmış ESC’yi yerleştir. Bu örnekte güç dağıtımı aynı kartta.',
    '05 · Faz kablolarını kanallarına lehimle. Güç kutuplarını, kapasitörü ve olası köprüleri denetle.',
    '06 · FC’yi lastiklerine oturt. Ok öndeki kameraya doğru bakacak. Soketlerin pin sırasını karşılaştır.',
    '07 · Kamera, alıcı, GPS ve video hatlarını planla. Uygun anteni tak ve UART eşleşmelerini kontrol et.',
    '08 · Üst plakayı kapat, kabloları ve kayışı sabitle. Pilin fişi hâlâ ayrı.',
    '09 · Kısa devre kontrolünden sonra ilk gücü akım sınırlayıcıyla dene. Sınırlayıcıyı motor testi için kullanma. Kurulum ve tüm motor kontrolleri pervanesiz yapılır.',
    '10 · Masa testleri bitti, güç ayrıldı. Sahada yönleri doğrulayarak pervaneleri ve doğru somunları en son tak.'
  ],t=>aircraft(t,false),null,{height:240});

  scene(basic,2,'Fırçasız motor · Çanın içi',[
    'Üstten kesit. Bakır sargıların olduğu stator sabit, dış çan mıknatıslı. Ortadaki mil çanla birlikte döner.',
    'Birbirinden yalıtılmış üç fazı ESC sırayla sürer. Sarı işaret döner alanı izlemene yardım eder.',
    'Dış halkadaki zıt kutuplu mıknatıslar alanı takip eder. Çandaki beyaz işareti sabit sargılarla karşılaştır.',
    'Yön sürgüsünü değiştir ve tekrar oynat. Bu yavaşlatılmış çizim faz sırasının mekanik etkisini gösterir.'
  ],(t,k,v)=>{
    const a=(v?1:-1)*t*134;
    const rotor=turn(a,ring(0,0,63,steel,6)+many(14,i=>turn(i*360/14,rect(-10,-61,20,8,i%2?red:blue,2)))+
      path('M-5-69h10l-5 8Z',white)+dot(0,0,10,dim)+line(0,0,0,-8,deep,3));
    const stator=ring(0,0,22,steel,12)+many(12,i=>turn(i*30,line(0,-21,0,-45,dim,10)+
      rect(-7,-44,14,18,'#944821',3)+many(4,j=>line(-7,-41+4*j,7,-41+4*j,copper,2.6))+rect(-8,-49,16,5,steel,2)));
    return move(86,86,stator+rotor+fade(clamp(t),turn(a,arrow(0,-13,0,-48,gold))))+
      [[blue,'Mıknatıslar'],[copper,'Sabit sargılar'],[white,'Mil ve çan'],[gold,'Dönen alan']].map(([c,s],i)=>
        dot(188,33+27*i,5,c)+label(259,37+27*i,s,white,13)).join('')+label(249,156,v?'CW  ↻':'CCW  ↺',mint,17);
  },['Yön · 0 CCW / 1 CW',0,1,1]);

  scene(assembly,0,'X, H ve deadcat · Üstten görünüm',[
    'X düzende kollar merkezde birleşir. Karşılıklı motor merkezleri arasındaki sarı çizgi dingil mesafesidir.',
    'H düzende ön ve arka kollar orta gövdenin iki ucuna taşınır. Kartlar için daha uzun bir alan açılabilir.',
    'Deadcat düzende ön motorlar yanlara açılır. Öndeki kamera daha geniş, pervanesiz bir görüş alanı kazanabilir.',
    'Yeşil alan örnek kamera açısıdır. Gerçek görüntüye pervane girip girmediğini lens, kamera eğimi ve gövde belirler.'
  ],(t,k)=>{
    const h=at(t,0),d=at(t,1);
    let s=fade(at(t,2),path('M110 53L53 4H167Z','#215954',mint));
    for(const a of [-1,1])for(const b of [-1,1]){
      const x=110+a*(55+(b<0?24:-7)*d),y=90+49*b+(b<0?12*d:0);
      s+=line(110,90+h*b*41,x,y,steel,11)+line(110,90+h*b*41,x,y,ink,5)+
        ring(x,y,25,steel)+move(x,y,turn(35*a*b,path('M-22-4Q-10-8 0-3T22-4V4Q10 8 0 3T-22 4Z',mint)))+
        dot(x,y,5,white);
    }
    return s+rect(92,61-14*h,36,58+28*h,ink,6,dim)+rect(101,54-14*h,18,10,blue,3)+
      path('M110 72l-8 12 8-2 8 2Z',gold)+fade(1-h,line(55,41,165,139,gold,2))+
      label(268,47,'↑ ÖN',gold,13)+label(268,90,['X','H','Deadcat','Deadcat'][k],mint,21)+
      label(268,121,k===0?'Çapraz ölçü':k===1?'Uzun gövde':'Açık ön kollar',white,12);
  });

  scene(assembly,1,'Motor vidası · Kesitte diş derinliği',[
    'Örnek kesit, ölçekli bir parça önerisi değildir. Baş altından uca olan boyu sürgüyle değiştir.',
    'Vidayı kolun altından geçir. Bu örnekte kol 5 mm, ek pul yok. Kolun içinde kalan bölüm motora tutunmaz.',
    'Örnek motor çiziminde izin verilen giriş 2–3 mm. Daha kısa vida yeterli diş tutmaz, daha uzun vida sargıya ulaşabilir.',
    'Gerçek kitte pul, koruyucu ve motor tabanı değişir. Motor çizimini doğrula ve enerjisizken çanda sürtme ara.'
  ],(t,k,v)=>{
    const d=v-5,bottom=126+30*(1-clamp(t/2)),color=d>3||d<2?red:mint;
    return rect(23,76,136,50,'#345262',2,steel)+many(10,i=>line(26+i*12,123,46+i*12,79,'#476571',1.5))+
      rect(23,46,136,30,steel,3,dim)+rect(83,45,17,82,deep,1)+
      many(9,i=>rect(42+11*i,23,9,20,copper,4,gold))+
      rect(85,bottom-v*10,13,v*10,color,1)+many(v*2,i=>line(85,bottom-i*5,98,bottom-i*5-3,ink,1.3))+
      rect(74,bottom,35,14,dim,3)+rect(86,bottom+9,11,5,deep,1)+
      line(163,76,163,126,white,1)+line(159,76,167,76,white)+line(159,126,167,126,white)+
      label(243,36,'Bakır sargı',copper)+label(243,64,'Motor tabanı',dim)+label(243,104,'5 mm kol',white)+
      label(244,139,`${v} − 5 = ${d} mm`,color,16)+label(244,161,d<2?'Az diş':d>3?'Fazla derin':'Örneğe uygun',color,12);
  },['Baş altı boyu (mm)',6,10,8]);

  scene(assembly,3,'Lehim nasıl yayılmalı?',[
    'İki bakır pedi ve telleri karşılaştır. Yalıtımın altında açıkta kalan tel en az olacak şekilde hazırlanır.',
    'Solda hem tel hem ped ısındı ve kalaylandı. Sağda lehim yalnız telde birikiyor.',
    'Soldaki lehim kenarlara yayıldı. Sağdaki topak pedle yeterince birleşmedi. Soğuk lehim veya yetersiz ıslanma olabilir.',
    'Enerjisizken büyüteçle bak. Komşu pedler arasında köprü, gevşek tel ve kalkmış ped ara. Parlaklık tek başına kanıt değildir.'
  ],t=>{
    const f=clamp(t/2);
    return [false,true].map((bad,i)=>move(86+i*168,100,
      rect(-69,7,138,17,'#196d5c',3,steel)+rect(-45,0,90,8,copper,1,gold)+
      line(-57,-51,-19,-16,blue,16)+many(4,j=>line(-19,-17+j*2,14,-6+j*2,copper,2))+
      fade(f,bad?oval(4,-16,20,13,dim,white)+oval(0,-21,8,3,white):
        path('M-36 0Q-22-3-19-17Q-12-24-3-14Q15-1 36 0Z',dim,white)+path('M-16-15Q-8-21-4-13L12-5Z',white))+
      fade(clamp(t)*clamp(3-t),move(24+(1-f)*15,-24-(1-f)*15,
        path('M-12 14L-5-8L12-26L23-14L5 4Z',steel,dim)+line(15,-21,30,-36,white,13)))+
      label(0,-79,bad?'Yetersiz temas':'İyi ıslanma',bad?red:mint,14)+
      label(0,50,bad?'Topak kaldı':'Kenarlar doldu',bad?red:mint,12)
    )).join('')+line(170,20,170,156,steel,1,'3 5');
  });

  scene(assembly,4,'Kart katmanları ve sönümleyiciler',[
    'Yandan görünüm. Altta karbon plaka, onun üstünde yalıtılmış ESC var. Metal hiçbir açık pede temas etmemeli.',
    'Lastik burçları FC’nin montaj deliklerine oturt. Ok işareti seçtiğin gövde yönüyle uyumlu olmalı.',
    'FC katmanı yerleşiyor. İki kart arasında kablo ve komponentler için boşluk bırak.',
    'Bağlantı elemanları kartı yerinde tutuyor. Lastik ezilmeden ve sert kabloyla köprülenmeden titreşimi azaltabilir.'
  ],t=>{
    const y=39+44*at(t,1);
    return rect(37,148,266,10,steel,2)+rect(56,115,228,9,'#346771',2,dim)+
      many(6,i=>rect(99+i*21,105,16,10,ink,1,dim))+
      [74,266].map(x=>rect(x-3,48,6,100,dim,1)+rect(x-9,125,18,23,ink,3,steel)+
        rect(x-12,y-6-16*(1-clamp(t)),24,22,mint,6)+rect(x-10,14+47*at(t,2),20,14,gold,2)).join('')+
      rect(55,y,230,9,'#1a9077',2,mint)+rect(143,y-9,54,9,ink,1,dim)+label(170,y-17,'FC',mint)+
      label(170,141,'ESC',dim)+label(170,172,'Alt plaka',white,11);
  });

  scene(assembly,5,'UART · Gönderen ve dinleyen',[
    'Bu örnek, tam çift yönlü CRSF bağlantısıdır. İki kartta da TX çıkış, RX giriş demektir.',
    'Alıcıdan çıkan kanal verisi FC’nin RX2 girişine gider. Çıkış ile girişi aynı renkli ok üzerinde izle.',
    'FC’nin TX2 çıkışı alıcının RX girişine telemetri taşır. Çapraz çizgiler kesiştiği yerde bağlı değildir.',
    'Ortak GND ve modele uygun besleme de gerekir. Çizim kablo sırasını temsil etmez. Gerçek konumları iki kartın şemasından oku.'
  ],t=>{
    const wire=(x,y,X,Y,f,c)=>outline(x,y,X,Y)+fade(f,arrow(x,y,x+(X-x)*f,y+(Y-y)*f,c))+
      (f>0&&f<1?dot(x+(X-x)*f,y+(Y-y)*f,5,white):'');
    return rect(12,12,93,155,ink,12,steel)+rect(235,12,93,155,ink,12,steel)+
      label(58,35,'ELRS',white,16)+label(282,35,'FC',white,16)+
      ['TX','RX','GND','VCC'].map((name,i)=>{
        const y=[59,98,127,150][i];
        return label(55,y+4,name)+label(283,y+4,['TX2','RX2','GND','Besleme'][i])+dot(97,y,4,gold)+dot(243,y,4,gold);
      }).join('')+
      wire(102,59,238,98,at(t,0),mint)+wire(238,59,102,98,at(t,1),blue)+
      fade(at(t,2),line(102,127,238,127,dim,3)+line(102,150,238,150,red,3))+
      label(170,30,'UART 2',gold,12);
  });

  scene(assembly,6,'İlk enerji · Sınırlayıcıyı izle',[
    'Temsilî bir masa testi. Pervaneler çıkarıldı, kutuplar ve ana hatta kısa devre kontrol edildi.',
    'Akım sınırlayıcı batarya ile araç arasına gelir. Açılışı gösteren çizgi motor komutu değildir.',
    'Sürgüyle iki senaryoyu karşılaştır. Sınırlayıcı keserse bağlantıyı güvenle ayır ve sebebi araştır.',
    'Normal açılış da tüm montajı doğrulamaz. Gücü ayır, sonra pervanesiz kurulum adımlarına geç.'
  ],(t,k,v)=>{
    const on=clamp(t)*clamp(3-t),trip=!!v&&t>=1.5;
    return rect(16,53,66,64,ink,8,steel)+rect(34,46,30,7,dim,2)+many(4,i=>rect(22+i*14,59,11,52,mint,3))+
      rect(121,57,98,54,ink,9,steel)+dot(170,72,6,trip?red:on?mint:dim)+label(170,97,'Sınırlayıcı',white,12)+
      move(278,85,board(false))+
      line(83,84,121,84,on?gold:steel,3)+line(219,84,239,84,on&&!trip?mint:steel,3)+
      label(49,137,'Pil')+label(278,137,'ESC')+
      label(170,25,k===0||k===3?'Güç ayrıldı':trip?'Kesildi · Dur':'Açılış kontrolü',trip?red:mint,15);
  },['Örnek · 0 normal / 1 aşırı akım',0,1,0]);

  scene(assembly,7,'Pervane yüzü ve kilitli somun',[
    'Enerji ayrıldı. Solda yüksek hücum kenarı önde olan pal kesitini, sağda mil ucundan görünen somunu incele.',
    'Kalın ve yuvarlak kenar sağa ilerliyor. Buradaki çizim yalnız o pal kesitinin yerel hareket yönünü gösterir.',
    'Pervane göbeği mile oturdu. Sürgüyle diş yönünü değiştir ve somunun sıkma okunu izle.',
    'Somun diş tutmalı, göbek boşluksuz oturmalı. Sıkma torkunu ve kilitleme biçimini üreticiden doğrula.'
  ],(t,k,v)=>{
    const y=78+34*at(t,1),x=72+23*clamp(t),a=at(t,2)*(v?-100:100);
    return label(81,23,'Pal kesiti',white)+label(254,23,'Mil ucu',white)+
      move(x,y,path('M-60 14Q20-10 43-14C63-17 61-1 43 1Q-6 10-60 14Z',mint,white)+dot(54,-8,4,gold))+
      arrow(35,47,129,47,gold)+label(82,151,'Hareket →',gold)+
      move(254,88,dot(0,0,45,'#1b4652')+dot(0,0,11,dim)+
        turn(a,path('M-22-13L0-26L22-13V13L0 26L-22 13Z',steel,white)+dot(0,0,14,deep)+dot(0,-19,3,gold))+
        move(0,0,path('M-37 6A38 38 0 1 1 37 6','none',mint,3)+path('M35 15L30 3L44 6Z',mint),`scale(${v?-1:1} 1)`))+
      label(254,151,v?'Sol diş · CCW':'Sağ diş · CW',mint);
  },['Diş · 0 sağ / 1 sol',0,1,0]);

  const mini=(x,y,a=0,c=mint)=>move(x,y,turn(a,line(-17,0,17,0,white,3)+rect(-8,-6,16,10,c,3)+
    [-15,15].map(j=>rect(j-2,-6,4,6,steel,1)+line(j-7,-7,j+7,-7,c,2)).join('')));
  scene(software,2,'Kumanda · Mod 1 ve Mod 2',[
    'Örnekte sol ve sağ çubuk ortada. Sürgüyle kumanda düzenini seç ve hangi kanalın hareket ettiğini izle.',
    'Gaz komutu dikey bir harekettir. Mod 2’de sol, Mod 1’de sağ çubukla verilir.',
    'Pitch diğer çubuğun dikey eksenidir. İleri itmek burun aşağı isteği oluşturur.',
    'Roll iki düzende de sağ çubuğun yatay hareketidir. Burada sağa yatış isteniyor.',
    'Yaw iki düzende de sol çubuğun yatay hareketidir. Burada burun sola dönüyor.'
  ],(t,k,v)=>{
    const amount=i=>clamp(1-Math.abs(t-i)),left=v===2?1:2,right=3-left;
    const stick=(x,i,j,sign)=>move(x,89,ring(0,0,35,steel,2)+line(-30,0,30,0,steel,1)+line(0,-30,0,30,steel,1)+
      dot(sign*24*amount(j),-24*amount(i),10,k===i||k===j?gold:mint)+
      label(0,-44,i===1?'Gaz':'Pitch',k===i?gold:white)+label(0,54,j===4?'Yaw':'Roll',k===j?gold:white));
    return rect(15,21,310,144,ink,28,steel)+stick(76,left,4,-1)+stick(264,right,3,1)+
      label(170,63,'Mod '+v,dim,14)+label(170,94,['Merkez','Gaz ↑','Pitch ↑','Roll →','Yaw ←'][k],gold,15);
  },['Kumanda modu',1,2,2]);

  scene(software,4,'Çubuğu bırakınca ne olur?',[
    'Üç sanal araç aynı eğimde. Birinci satır açı, ikinci satır açısal hız, üçüncü satır konum tutma örneği.',
    'Çubuğu ortaya bırak. Angle düzlenir. Acro’da istenen dönüş hızı sıfır olur, yatış sürebilir.',
    'Yatış ve yatay hız farklıdır. Düzlenen araç hareketini sürdürebilir. Loiter geçerli konumla frenlemeye çalışır.',
    'Loiter örneği konumda kaldı. Kaydırıcıyla ilk eğimi değiştirip tekrar oynat. Çizim nitel bir karşılaştırmadır.'
  ],(t,k,v)=>{
    const f=clamp(t),u=v/30;
    return ['Angle','Acro','Loiter'].map((name,i)=>{
      const y=34+56*i,x=124+u*[38*t,18*t+12*t*t,35*clamp(t/1.6)][i];
      const a=[v*(1-f),v,v*(1-f)-v*.55*Math.sin(Math.PI*at(t,1))][i];
      return label(43,y+4,name)+outline(90,y+12,322,y+12)+line(124,y+12,x,y+12,i===1?gold:mint,2)+
        mini(x,y,a,i===1?gold:mint);
    }).join('');
  },['Başlangıç yatışı (°)',5,30,20]);

  scene(software,5,'Radyo kaybı · Eve dönüş mümkün mü?',[
    'Örnek ArduCopter senaryosunda radyo kaybına RTL atanmış. Kesikli çerçeve sanal alanı gösterir. H kayıtlı dönüş noktasıdır.',
    'Kumanda sinyali kesildi. Algılama süresi sonunda sistem yapılandırılan tepkiyi değerlendirir.',
    'Yeterli enerji ve uygun dönüş rotası varsayılıyor. Konum geçersizse RTL yolunu izleyemeyiz. Sürgüyle karşılaştır.',
    'Konum geçerliyse örnek araç dönüş yolunda. Geçersizse çizim durur. Gerçek tepki yazılımın yedek davranışına bağlıdır.',
    'Bu bir üstten görünüş. RTL’nin son irtifası ve iniş davranışı ayara bağlıdır. Bağlantının geri gelmesi önceki modu kendiliğinden geri getirmeyebilir.'
  ],(t,k,v)=>{
    const valid=!!v,f=valid?clamp((t-2)/2):0,x=268-207*f,y=63+57*f;
    const msg=k===0?'RC bağlı':k===1?'RC kaybı':!valid?'Konum yok · RTL belirsiz':k===4?'Home üzerinde':'RTL · Dönüş';
    return path('M19 43H321V163H19Z','#123a44',steel)+
      '<rect x="29" y="51" width="282" height="104" rx="12" fill="none" stroke="#85b7bb" stroke-dasharray="4 4"/>'+
      outline(61,120,126,72)+outline(126,72,268,63)+dot(126,72,4,blue)+label(126,94,'WP1',blue,11)+
      ring(61,120,16,mint,2)+label(61,143,'H',mint,12)+
      (k>=2&&valid?outline(268,63,61,120)+line(268,63,x,y,mint,3):'')+
      mini(x,y,0,k>0&&!valid?red:gold)+label(170,25,msg,k===0||valid&&k>1?mint:red,16)+
      (k>1&&!valid?label(244,134,'Yedek davranış?',red,12):'');
  },['Konum · 0 geçersiz / 1 geçerli',0,1,1]);

  scene(software,6,'Blackbox · Hedef ve jiroskop',[
    'Sarı kesikli iz pilotun istediği roll hızını gösteriyor. Yeşil iz sentetik jiroskop verisi.',
    'Hedef yükseldiğinde ölçüm bir süre geriden geliyor. Dikey eksen açısal hızı gösterir.',
    'Ölçüm hedefi aştı. Hedef sabitken giderek küçülen salınımlara dikkat et.',
    'Pilot isteği sıfıra dönüyor. Sürgüyle sönümü değiştirip izleri karşılaştır. Gerçek PID değeri önerilmez.'
  ],(t,k,v)=>{
    const step=x=>x<0?0:1-Math.exp(-x*v/210)*Math.cos(x/8);
    const y=x=>123-54*(step(x-60)-step(x-228)),n=Math.round(30+94*t);
    return line(19,38,19,158,dim,1)+line(19,123,323,123,steel,1)+
      label(72,21,'Hedef',gold)+label(220,21,'Jiroskop',mint)+
      '<path d="M20 123H60V69H228V123H322" fill="none" stroke="'+gold+'" stroke-width="2" stroke-dasharray="5 5"/>'+
      path('M20 123'+many(n-19,i=>'L'+(i+20)+' '+y(i+20)),'none',mint,2)+dot(n,y(n),4,white)+
      label(282,168,'Zaman →',dim,12);
  },['Örnek sönüm',3,14,7]);

  scene(service,1,'Bakım · Darbeden sonra üç nokta',[
    'Güç ayrıldı. Hasar arayacağımız üç bölgeyi büyütüyoruz. Gerçekte tüm aracı kontrol et.',
    'Pervane ucundaki küçük çatlak yük altında ilerleyebilir. Hasarlı pervaneyi kullanımdan ayır.',
    'Pervaneler söküldü. Kol kökünde katman ayrılması ve bağlantılarda oynama ara.',
    'Pil gövdesinde şişme, ezilme veya delinme varsa kullanma ya da şarj etme. Hasarlı pil prosedürünü izle.'
  ],(t,k)=>{
    const parts=[
      path('M-30 10Q-2-10 29-17L35-2Q9 13-30 10Z',mint)+path('M19-14l-6 10 8-3-6 10','none',deep,2),
      rect(-33,-15,66,30,steel,4)+many(4,i=>line(-30,-10+6*i,26,-10+6*i,ink,2))+path('M-18 0L25-8L8 2Z',red),
      rect(-32,-17,64,34,dim,4)+path('M-30-15Q0-34 30-15V15Q0 34-30 15Z',gold)+rect(-11,-17,22,34,ink,2)
    ];
    return parts.map((p,i)=>move(61+109*i,77,ring(0,0,46,k===i+1?gold:steel,k===i+1?2.5:1)+p+
      fade(at(t,i),ring([16,5,0][i],[-6,-3,-22][i],12,red,2))+
      label(0,74,['Pervane','Kol','LiPo'][i],k===i+1?gold:white))).join('');
  });
};
