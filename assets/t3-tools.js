window.T3Tools=(function(){
  'use strict';
  function number(root,name){var el=root.querySelector('[name="'+name+'"]');return el.value.trim()===''?NaN:Number(el.value);}
  function field(name,title,value,min,max,step){return '<label>'+title+'<input type="number" name="'+name+'" value="'+value+'" min="'+min+'" max="'+max+'" step="'+(step||1)+'"></label>';}
  function init(){document.querySelectorAll('[data-tool]').forEach(function(root){
    var type=root.dataset.tool;
    if(type==='flight'){
      root.innerHTML='<h2>Motor, pervane ve ESC hesabı</h2>'+
        '<p>Örnek değerleri kendi test tablonla değiştir. Motorun en yüksek itki ve akımını aynı pervane ve gerilim satırından al. Süre hesabına uçuş boyunca ölçülen ortalama toplam akımı gir.</p>'+
        '<div class="t3-fields">'+field('mass','Kalkış kütlesi (g)',1600,1,100000)+field('motors','Motor sayısı',4,1,12)+
        field('thrust','Motor başına en yüksek itki (gf)',800,1,50000)+field('peak','Bu itkide motor başına akım (A)',18,0.1,1000,0.1)+
        field('esc','ESC sürekli akımı, tek kanal (A)',30,0.1,1000,0.1)+field('capacity','Kapasite (mAh)',5000,1,100000)+
        field('usable','Kullanılabilir kapasite (%)',80,1,100)+field('amps','Ortalama toplam akım (A)',20,0.1,1000,0.1)+
        '</div><output aria-live="polite"></output><small>Bu bir ön hesap. Gerilim uyumu, elektroniklerin ek yükü, sıcaklık ve üreticinin test süresi ayrıca değerlendirilir.</small>';
      var flight=function(){
        const read=name=>number(root,name);
        const m=read('mass'),n=read('motors'),t=read('thrust'),a=read('peak'),esc=read('esc');
        const ratio=n*t/m,minutes=read('capacity')/1000*read('usable')/100/read('amps')*60;
        const valid=Array.from(root.querySelectorAll('input[type=number]')).every(i=>i.value!==''&&i.checkValidity());
        const fmt=(value,digits=1)=>value.toLocaleString('tr-TR',{maximumFractionDigits:digits,minimumFractionDigits:digits});
        root.querySelector('output').textContent=valid?[
          'Toplam itki '+fmt(n*t,0)+' gf · İtki/ağırlık '+fmt(ratio,2)+'∶1',
          ratio<=1?'Kalkış için itki payı yok.':ratio<2?'Örnek 2∶1 hedefinin altında.':'Dengeli askıda motor başına yaklaşık '+fmt(m/n)+' gf gerekir.',
          'Motorlar birlikte '+fmt(n*a)+' A · Kanal başına '+fmt(a)+' A',
          a>=esc?'ESC sürekli akım sınırında veya üzerinde. Eşleşmeyi yeniden değerlendir.':'ESC etiketine göre kanal başına '+fmt(esc-a)+' A fark var.',
          'Tahmini süre '+fmt(minutes)+' dakika.'
        ].join('\n'):'Bütün alanlara aralık içinde geçerli pozitif değerler gir.';
      };
      root.addEventListener('input',flight);flight();
    }
    if(type==='battery'){
      root.innerHTML='<h2>LiPo etiketi ve toplam yük</h2><p>Toplam yük için aynı anda çalışan motorların ve elektroniklerin akımlarını topla. Etiket üst sınırı tek başına yeterli değildir.</p><div class="t3-fields">'+field('capacity','Kapasite (mAh)',5000,1,100000)+field('c','Sürekli deşarj C',25,0.1,300,0.1)+field('load','Beklenen toplam akım (A)',60,0.1,1000,0.1)+'</div><output aria-live="polite"></output>';
      var battery=function(){
        var ah=number(root,'capacity')/1000,c=number(root,'c'),load=number(root,'load');
        var valid=Array.from(root.querySelectorAll('input')).every(function(i){return i.value!==''&&i.checkValidity();});
        var format=function(v){return v.toLocaleString('tr-TR',{maximumSignificantDigits:5});};
        root.querySelector('output').textContent=valid?
          format(ah)+' Ah × '+format(c)+' C = '+format(ah*c)+' A (etiket)\nYük karşılığı '+format(load/ah)+' C · Etiketin %'+format(100*load/(ah*c))+
          (load>=ah*c?' düzeyi. Etiket sınırında veya üzerinde, tasarımı yeniden değerlendir.':' düzeyi. Gerilim düşümünü, sıcaklığı ve hat sınırlarını ayrıca denetle.'):'Geçerli pozitif değerler gir.';
      };
      root.addEventListener('input',battery);battery();
    }
    if(window.T3DroneTools[type])window.T3DroneTools[type](root);
    if(type==='pwm'){
      root.innerHTML='<h2>PWM ve ideal ADC laboratuvarı</h2><label>PWM duty (%)<input name="duty" type="range" min="0" max="100" value="50"></label><svg viewBox="0 0 400 90" role="img" aria-label="PWM sinyalinin açık ve kapalı süreleri"><path class="t3-wave" fill="none" stroke="currentColor" stroke-width="3"/></svg><label>İdeal ADC giriş gerilimi (V)<input name="volts" type="range" min="0" max="3.3" step="0.01" value="1.65"></label><output aria-live="polite"></output><p class="muted">Model: 3,3 V referans, 12 bit. Gerçek ESP32 ADC aralığı attenuation ve kalibrasyona bağlıdır. PWM anlıkta dijitaldir; grafik dört periyot gösterir.</p>';
      var pwm=function(){var d=number(root,'duty'),v=number(root,'volts'),path='';for(var i=0;i<4;i++){var x=i*100,edge=x+d;path+='M'+x+' 70 L'+x+' 20 L'+edge+' 20 L'+edge+' 70 L'+(x+100)+' 70 ';}if(d===0||d===100)path='M0 '+(d===0?70:20)+'H400';root.querySelector('path').setAttribute('d',path);root.querySelector('output').textContent='Duty: %'+d+' · İdeal ortalama: '+(3.3*d/100).toFixed(3)+' V · Giriş: '+v.toFixed(2)+' V → ADC kodu: '+Math.round(v/3.3*4095)+' / 4095';};root.addEventListener('input',pwm);pwm();
    }
    if(type==='projects'){
      root.innerHTML='<h2>30 saniyelik anlatım kontrolü</h2><p>Bir proje seç ve dört kutuyu kendi gerçek örneğinle açıklayabildiğinde işaretle. Bu kontrol puanlama veya belge doğrulaması değildir.</p>'+['Problem kimin ve neden önemli?','Çözüm ne yapıyor, hangi aşamada?','Bizzat ben ne yaptım?','Sonucu hangi kanıtla gösterebilirim?'].map(function(t){var l=document.createElement('label');l.className='t3-check';var i=document.createElement('input');i.type='checkbox';l.append(i,document.createTextNode(' '+t));return l.outerHTML;}).join('')+'<output aria-live="polite"></output>';
      var checklist=function(){root.querySelector('output').textContent=root.querySelectorAll('input:checked').length+' / 4 anlatım noktası hazır.';};root.addEventListener('change',checklist);checklist();
    }
    if(type==='mentor'){
      root.innerHTML='<h2>Mentor karar provası</h2><p>Bir öğrenci pervaneli cihazı izinsiz enerjilendiriyor. İlk adımın ne?</p><div class="t3-actions"><button class="btn" type="button" data-choice="0">Etkinliği durdur, güvenliği sağla</button><button class="btn" type="button" data-choice="1">Anlatıma devam et</button><button class="btn" type="button" data-choice="2">Herkesin önünde azarla</button></div><output aria-live="polite"></output>';
      root.addEventListener('click',function(e){var b=e.target.closest('[data-choice]');if(!b)return;root.querySelector('output').textContent=b.dataset.choice==='0'?'Doğru öncelik. Risk ortadan kalkınca öğrenciyle nedenini konuş, sınırı açıkla ve doğru davranışı uygulat.':'Bu seçim riski veya öğrenme sorununu çözmüyor. Önce etkinliği durdurup güvenliği sağla; ardından sakin geri bildirim ver.';});
    }
    if(type==='rehearsal')window.T3Practice.mount(root);
  });}
  return {init:init};
})();
