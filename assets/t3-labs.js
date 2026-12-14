// Araçlar yalnızca tarayıcıdaki örnek veriyle çalışır.
window.T3Labs = (function () {
  'use strict';
  const format = x => x.toLocaleString('tr-TR', {maximumFractionDigits: 3});
  const number = (label, value, min, max, step = 1) => ({label, value, min, max, step});
  const choice = (label, options) => ({label, options});
  const labs = {
    'iha-mevzuat': [
      'Saha kararını ver', 'Bir eğitim düşün. Koşullardan birini değiştir ve ilk önceliğin nasıl değiştiğini incele. Bu alıştırma uçuş izni vermez.',
      [choice('İzin ve kayıt durumu',['İncelenmedi','Gerekli koşullar sağlandı']), choice('Saha',['Alan boş','Sınırı geçen kişi var']),choice('Hava ve görüş',['Uygun','Görüş azaldı'])],
      ([ok, person, weather]) => person ? 'Uygulamayı durdur. Sorumlu eğitmene haber ver ve tüm katılımcıları güvenli alanda topla.' :
        !ok ? 'Ertele. Güncel SHGM kayıtlarını, yer ve zaman kısıtlarını ve gerekli onayları kontrol et.' :
        weather ? 'Görüş değişti. Saha çalışmasına ara verip simülatör dersine geç.' : 'Örnek koşullar uygun görünüyor. Son saha değerlendirmesini yetkili sorumlu yapar.'
    ],
    'goruntuleme-radyo': [
      'Bir piksel kaç santimetre?', 'Düz zemin ve düşey kamera varsayımıyla yükseklik ve odak uzaklığını ayrı ayrı değiştir.',
      [number('Yerden yükseklik (m)',40,1,500), number('Sensör genişliği (mm)',12,1,100,0.1),number('Gerçek odak uzaklığı (mm)',8,1,500,0.1),number('Yatay çözünürlük (piksel)',4000,1,50000)],
      ([h,s,f,p]) => 'Görüntü genişliği ' + format(h*s/f) + ' m · GSD ≈ ' + format(h*s/f*100/p) + ' cm/piksel. Daha küçük değer daha ince örnekleme demektir.'
    ],
    uavet: [
      'Çalıştayın en erken bitişi', 'Form hazırlığı ve salon hazırlığı aynı gün başlıyor. İkisi de bitince pilot oturum yapılıyor. Aralıksız çalışma günlerini varsay.',
      [number('Form hazırlığı (gün)',3,1,30),number('Salon hazırlığı (gün)',2,1,30),number('Pilot oturum (gün)',1,1,10),number('Teslim süresi (gün)',5,1,60)],
      ([a,b,c,d]) => {
        const days = Math.max(a,b) + c;
        return (a===b?'İki hazırlık da':a>b?'Form':'Salon') + ' süreyi belirliyor. Toplam ' + days + ' gün. ' +
          (days>d ? (days-d)+' gün gecikme var. Teslimi ve görev paylaşımını güncelle.' : (d-days)+' gün pay kaldı.');
      }
    ],
    simulasyon: [
      'Kumanda merkezini ayarla','Varsayımsal eksen 0–1000, merkezi 500. Önce kolu 510 civarında oynat. Ardından ölü bölgeyi azalt.',
      [number('Ham eksen',510,0,1000),number('Ölü bölge (%)',5,0,50), number('Kare hızı (FPS)',60,1,240)],
      ([v,d,f]) => {
        const x = (v-500)/500, y = Math.sign(x)*Math.max(0, Math.abs(x)-d/100)/(1-d/100);
        return 'Ham giriş %'+format(x*100)+' → çıkış %'+format(y*100)+' · Kare süresi '+format(1000/f)+' ms. '+ (y===0?'Merkezde kabul ediliyor.':'Hareket iletiliyor.');
      }
    ],
    'ble-wifi': [
      'GATT ağacını incele', 'ESP32 → Battery Service (180F) → Battery Level (2A19). Bu örnek karakteristik Read ve Notify destekliyor.',
      [choice('İstemci işlemi',['Read','Notify','Write']),choice('Bildirim aboneliği',['Kapalı','Açık']),number('Yeni pil yüzdesi',82,0,100)],
      ([op,sub,p]) => op===2?'Yazma reddedildi. Bu karakteristik Write desteklemiyor.':op===0?'Telefon değeri bir kez okudu → %'+p:
        !sub?'Bildirim ulaşmadı. İstemci bildirimleri açmalı.': 'Yeni bildirim → Telefon %'+p+' değerini aldı.'
    ],
    '3d-baski': [
      'Pim deliğe sığar mı?', 'Çap ölçülerinin her biri belirtilen miktar kadar sapabilir. En dar durumda delik küçülür ve pim büyür.',
      [number('Pim çapı (mm)',10,1,200,0.01),number('Tek yandaki pay (mm)',0.15,0,5,0.01),number('Her çap için ± sapma (mm)',0.10,0,1,0.01)],
      ([p,b,t]) => 'Delik çapı '+format(p+2*b)+' mm · En az çap boşluğu '+format(2*(b-t))+' mm. '+(b>t?'Modelde boşluk kalır. Numuneyle ölç.':b===t?'Sınırda temas olabilir.':'Sıkışma riski var. Payı artırmayı dene.')
    ],
    'mavlink-ros2': [
      'Sanal telemetri köprüsü', 'Örnek uygulama 500 ms’yi aşan veriyi eski olarak işaretliyor. Bu eşik yalnızca bu alıştırmaya ait.',
      [number('relative_alt (mm)',12500,-50000,50000),number('Örnek yaşı (ms)',150,0,10000),choice('ROS 2 ihtiyacı',['Ölçümü dağıt','Profili sor','Senaryo oynat ve iptal edebil'])],
      ([a,t,i]) => 'Eve göre '+format(a/1000)+' m · '+(t>500?'Eski örnek, güncel diye gösterme.':'Örnek zamanında geldi.')+' '+['Ölçüm akışı → topic','Tek yanıt → service','İlerleme ve iptal → action'][i]
    ],
    'yapay-zeka': [
      'Hata matrisini değiştir', 'Örnek veride yanlış alarmı (FP) artır. Sonra kaçırılan örneği (FN) artırıp hangi metriklerin değiştiğine bak.',
      [number('Doğru pozitif (TP)',8,0,9999),number('Yanlış pozitif (FP)',2,0,9999),number('Kaçan pozitif (FN)',4,0,9999)],
      ([t,p,n]) => {
        const pct = (x,y) => y ? '%'+format(x*100/y) : 'tanımsız (payda sıfır)';
        return 'Precision '+pct(t,t+p)+' · Recall '+pct(t,t+n)+' · F1 '+pct(2*t,2*t+p+n);
      }
    ],
    'goruntu-isleme': [
      'Kare kare geçiş say', 'Dört karede aynı aracın x konumu 45 → 50 → 54 → 61. Tam çizgi üzerinde bekle, yalnız soldan sağa geçişi say.',
      [choice('İzlenen son kare',['1 · x = 45','2 · x = 50','3 · x = 54','4 · x = 61']),number('Çizginin x konumu',50,0,100)],
      ([i,line],root) => {
        const x = [45,50,54,61][i], hit = line>45 && x>line;
        root.querySelector('[data-car]').setAttribute('x', x*3-12);
        root.querySelector('[data-line]').setAttribute('transform','translate('+line*3+' 0)');
        return (i+1)+' tespit · '+Number(hit)+' benzersiz geçiş. '+(hit?'ID 7 bir kez sayıldı.':x===line?'Çizgide, son taraf korunuyor.':line<=45?'Aracı çizginin solunda hiç görmedik.':'Araç henüz çizginin solunda.');
      },
      '<svg viewBox="-3 0 306 62" role="img" aria-label="Yatay yolda araç ve sayım çizgisi"><rect y="8" width="300" height="46" rx="6" fill="#364459"/><path d="M0 31H300" stroke="white" stroke-dasharray="9 6"/><rect data-car y="18" width="24" height="14" rx="4" fill="#ffc85b"/><path data-line d="M0 0V62" stroke="#11bfa5" stroke-width="4"/></svg>'
    ],
    blockchain: [
      'Blok bağlantısını sına', 'İkinci blok ilk kaydın özgün SHA-256 özetini saklıyor. İlk veriyi değiştir, ardından eski değeri seç. Özetlerin ilk 12 hanesi gösterilir.',
      [choice('İlk blok',['Kayıt A','Kayıt B','Kayıt C'])],
      async ([i]) => {
        if (!window.crypto?.subtle) return i?'İçerik değişti, bağlantı bozuldu. SHA-256 için HTTPS gerekir.':'Aynı içerik, bağlantı tutarlı. SHA-256 için HTTPS gerekir.';
        const hash = async s => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),n=>n.toString(16).padStart(2,'0')).join('');
        const [ref,now] = await Promise.all([hash('Kayıt A'),hash('Kayıt '+'ABC'[i])]);
        return 'Şimdi '+now.slice(0,12)+' · Saklanan '+ref.slice(0,12)+' → '+(ref===now?'Bağ tutarlı.':'Bağ koptu. İkinci kayıttaki özet artık eşleşmiyor.');
      }
    ],
    web: [
      'HTTP yanıtını izle','Bir işletmenin örnek talep panelinde işlem ve oturum seç. Bu benzetimde yalnızca yönetici listeyi okuyabilir.',
      [choice('İstek',['GET /talepler','POST /talepler']),choice('Oturum',['Ziyaretçi','Çalışan','Yönetici']),choice('POST gövdesi',['Hizmet seçildi','Hizmet boş'])],
      ([post,role,bad]) => post ? (bad?'400 · Hizmet alanı zorunlu.':'201 · Yeni talep oluşturuldu.') :
        ['401 · Oturum gerekli.','403 · Oturum var, okuma yetkisi yok.','200 · Yetkili kullanıcı listeyi aldı.'][role]
    ],
    sql: [
      'Sorgunun sonucunu gör','Yukarıdaki üç görev üzerinde birleşim türünü ve sağ tablo filtresinin yerini değiştir. Arşiv satırını takip et.',
      [choice('Birleşim',['LEFT JOIN','INNER JOIN']),choice('Filtre',['ON içinde başarı','WHERE içinde başarı','Tüm çalışmalar']),choice('Sayım',['COUNT(c.id)','COUNT(*)'])],
      ([inner,filter,star]) => {
        const data = [[1,'ok'],[1,'hata'],[2,'ok']];
        return ['Bildirim','Rapor','Arşiv'].map((name,i)=>{
          const n = data.filter(([id,state])=>id===i+1 && (filter===2 || state==='ok')).length;
          if(!n && (inner || filter===1)) return name+' elendi';
          return name+' = '+(n || star);
        }).join(' · ')+'\n'+(inner?'Eşleşmeyen görev sonuçta yer almaz.':filter===1?'WHERE, NULL satırı eledi.':star?'COUNT(*) boş eşleşmenin satırını da sayar.':'COUNT(c.id) sadece dolu kimlikleri sayar.');
      }
    ],
    csharp: [
      'Randevu çakışmasını dene','2 numaralı hekimin 09.00–11.00 arasında kaydı var. Saatleri tam sayı gir. Bitiş anı aralığa dahil değil.',
      [number('Hekim numarası',2,1,3),number('Başlangıç saati',10,8,17),number('Bitiş saati',12,9,18)],
      ([id,b,e]) => b>=e?'Bitiş başlangıçtan sonra olmalı.': id!==2?'Farklı hekim, bu örnekte çakışma yok.':b<11&&e>9?'Çakışma var. Ortak süre '+(Math.min(e,11)-Math.max(b,9))+' saat.':'Uygun. Ortak bir zaman aralığı yok.'
    ],
    'ag-siber': [
      'Paketi nereye iletirsin?', 'Cihaz adresi 192.168.1.20/24. Hedefin üçüncü ve dördüncü bölümünü değiştir.',
      [number('Üçüncü bölüm',1,0,255),number('Son bölüm',30,1,254)],
      ([a,b]) => '192.168.'+a+'.'+b+' → '+(a!==1?'Farklı /24 ağı. Yönlendirme gerekir.':b===20?'Cihazın kendi adresi.':'Aynı /24 ağı. Yerel bağlantı üzerinden ulaşılabilir.')
    ],
    'git-linux': [
      'Linux izinlerini çöz', 'Bir dosyanın üçlüsünü değiştir. Her konum için okuma 4, yazma 2 ve çalıştırma 1 değerini taşır.',
      [number('Sahip',6,0,7),number('Grup',4,0,7),number('Diğerleri',0,0,7)],
      values => values.join('')+' → -'+values.map(n=> (n&4?'r':'-')+(n&2?'w':'-')+(n&1?'x':'-')).join('')+' · Yazabilenler → '+(values.map((n,i)=>n&2?['sahip','grup','diğerleri'][i]:'').filter(Boolean).join(', ')||'hiçbiri')
    ],
    't3-vakfi': [
      '20 dakikalık atölyeni planla','Her aşamaya dakika ayır. Örnek ders hedefi, öğrencinin PWM’in etkisini kendisinin açıklaması.',
      ['Giriş ve güvenlik','Gösterim','Öğrenci uygulaması','Çıkış sorusu'].map((s,i)=>number(s,[3,5,8,4][i],0,20)),
      values => {
        const t = values.reduce((a,b)=>a+b,0);
        return t+' / 20 dakika · '+(t>20?(t-20)+' dakika kısalt. ':t<20?(20-t)+' dakika daha ayırabilirsin. ':'Süre uygun. ')+
          (values.includes(0)?'Her aşamaya yer ver.':values[2]<values[1]?'Gösterimden uygulamaya süre aktarmayı dene.':'Çıkışta yeni bir ayarın etkisini sor.');
      }
    ]
  };

  function mount(root) {
    const [title, intro, fields, compute, graphic = ''] = labs[root.dataset.tool];
    root.innerHTML = '<h2>'+title+'</h2><p>'+intro+'</p><div class="t3-fields">'+fields.map(f =>
      '<label>'+f.label+(f.options ? '<select>'+f.options.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select>' :
        '<input type="number" value="'+f.value+'" min="'+f.min+'" max="'+f.max+'" step="'+f.step+'">')+'</label>'
    ).join('')+'</div>'+graphic+'<output aria-live="polite"></output><button class="btn" type="button">Başa al</button>';
    const inputs = Array.from(root.querySelectorAll('input,select'));
    const output = root.querySelector('output');
    let version = 0;
    async function update() {
      const request = ++version;
      const invalid = inputs.find(el => el.value === '' || !el.checkValidity());
      if (invalid) {
        output.textContent = 'Bu alanı kontrol et → '+invalid.parentElement.firstChild.textContent+' ('+invalid.min+'–'+invalid.max+', adım '+invalid.step+').';
        return;
      }
      const result = await compute(inputs.map(el=>Number(el.value)),root);
      if (version === request) output.textContent = result;
    }
    root.addEventListener('input',update);
    root.querySelector('button').addEventListener('click',()=>{
      inputs.forEach((el,i)=>{el.value = fields[i].value ?? 0;});
      update();
    });
    update();
  }
  return {init() {
    document.querySelectorAll('[data-tool]').forEach(root=>{if(labs[root.dataset.tool]) mount(root);});
  }};
})();
