// Etkileşimler yalnızca örnek verileri değiştirir. Donanım bağlantısı yoktur.
window.T3DroneTools = (function(){
  'use strict';
  const btn=(label,action,cls='')=>`<button type="button" class="btn ${cls}" data-do="${action}">${label}</button>`;
  const get=(root,selector)=>root.querySelector(selector);
  const motors=[
    {n:4,where:'Ön sol',x:85,y:52,cw:true},
    {n:2,where:'Ön sağ',x:235,y:52,cw:false},
    {n:3,where:'Arka sol',x:85,y:166,cw:false},
    {n:1,where:'Arka sağ',x:235,y:166,cw:true}
  ];
  const direction=cw=>cw?'CW ↻':'CCW ↺';
  const screen=(content,title,h=218)=>`<svg class="d-scope" viewBox="0 0 320 ${h}" role="img" aria-label="${title}">${content}</svg>`;
  const text=(x,y,s,color='#effbf9',size=12)=>`<text x="${x}" y="${y}" font-weight="600" fill="${color}" font-size="${size}" text-anchor="middle">${s}</text>`;
  function quad({picks,checked,active,reverse=false,out=false}){
    const game=!!picks;
    const bad=game&&checked&&motors.some((m,i)=>picks[i]!== (m.cw!==out));
    const body=`<path d="M85 52L235 166M85 166L235 52" stroke="#081b23" stroke-width="17" stroke-linecap="round"/>
      <path d="M85 52L235 166M85 166L235 52" stroke="#43717d" stroke-width="11"/>
      <rect x="137" y="77" width="46" height="64" rx="13" fill="#153e4a" stroke="#86b7be"/>
      <path d="M146 117V96L160 85L174 96V117Z" fill="#225868"/>
      <path d="M151 107l9-13 9 13-9-4Z" fill="#7befc7"/>
      <path d="M148 122h24m-24 5h24" stroke="#729da5" stroke-width="2"/>`;
    const rotors=motors.map(({n,x,y,cw},i)=>{
      const expected=cw!==out, spin=game?picks[i]:cw!==reverse;
      const color=game&&checked&&spin!==expected?'#ff9981':active===n?'#ffcf79':'#7befc7';
      const running=game?checked:active===n;
      return `<g transform="translate(${x} ${y})">
        <circle r="36" fill="#0d303b" stroke="${color}" stroke-dasharray="2 4"/>
        <g transform="scale(${expected?1:-1} 1)">
          <path d="M-30 -18A35 35 0 0 1 31 -17" stroke="${color}" stroke-width="2" fill="none"/>
          <path d="M33 -12l-9-5 9-5Z" fill="${color}"/>
        </g>
        <g class="${running?'d-spin':''}" style="animation-direction:${spin?'normal':'reverse'}">
          ${game?(spin===null?'':[0,120,240].map(a=>`<path transform="rotate(${a}) scale(${spin?1:-1} 1)" d="M-4 1Q-9 -25 2 -29Q13 -27 5 -2Z" fill="${color}"/>`).join('')):
            `<circle r="23" fill="#325663" stroke="#65909d"/><path stroke="${color}" stroke-width="4" d="M0 -23v10M-20 12l9-6M20 12l-9-6"/>`}
        </g>
        <circle r="12" fill="#071e28"/>${text(0,4,'M'+n,color,11)}
        ${text(0,y<100?51:-43,game?direction(expected):active===n?direction(spin):'—',color)}
      </g>`;
    }).join('');
    return screen(text(160,23,'↑ ÖN','#ffcf79')+`<g class="${bad?'d-wobble':''}">${body+rotors}</g>`,game?'Üstten görünüm ve hedef dönüş okları':'Pervanesiz sanal motor testi');
  }

  function props(root){
    let picks,checked,out=false;
    root.innerHTML=`<h2>CW mi, CCW mi?</h2><p>Üstten bak. Oklar hedef dönüşü, düğmeler senin seçimini gösteriyor. Her köşeye dokunarak pervaneyi değiştir. CW saat yönü, CCW saat yönünün tersidir.</p>
      <div class="t3-actions">${btn('Ön çift içe','in')+btn('Ön çift dışa','out')}</div>
      <div data-picture></div><div class="d-picks">${motors.map((m,i)=>btn('',i)).join('')}</div>
      <output aria-live="polite"></output><div class="t3-actions">${btn('Eşleşmeyi dene','test','primary')+btn('Sıfırla','reset')}</div>
      <small>Bu bir simülasyon. Yanlış pervane dönüşü veya devrilmeyi tetikleyebilir. Gerçek araçta deneme yapma.</small>`;
    function reset(){picks=motors.map(()=>null);checked=false;}
    function update(){
      get(root,'[data-picture]').innerHTML=quad({picks,checked,out});
      ['in','out'].forEach((a,i)=>get(root,'[data-do="'+a+'"]').setAttribute('aria-pressed',String(!!i===out)));
      const missing=picks.filter(x=>x===null).length,wrong=[];
      motors.forEach((m,i)=>{
        const b=get(root,'[data-do="'+i+'"]'),bad=checked&&picks[i]!== (m.cw!==out);
        if(bad)wrong.push('M'+m.n);
        b.classList.toggle('badc',bad);
        b.classList.toggle('okc',checked&&!bad);
        b.textContent=`M${m.n} · ${m.where} · ${picks[i]===null?'Seç':direction(picks[i])}`;
      });
      get(root,'[data-do=test]').disabled=missing>0;
      get(root,'output').textContent=missing?`${4-missing} / 4 seçildi. Her konum için bir dönüş yönü belirle.`:
        !checked?'Dört seçim hazır. Sonucu görmek için eşleşmeyi dene.':
        wrong.length?`${wrong.join(', ')} uyuşmuyor. İtki dengesi bozulabilir. İşaretli motorların oklarıyla pal tipini karşılaştır.`:
        '4 / 4 doğru. Çapraz çiftler aynı, komşular zıt yönde. Gerçek montajda üst yüzü ve somun dişini de kontrol et.';
    }
    root.onclick=e=>{
      const a=e.target.closest('button')?.dataset.do;
      if(a===undefined)return;
      if(a==='test')checked=true;
      else if(a==='reset'||a==='out'||a==='in'){if(a!=='reset')out=a==='out';reset();}
      else {picks[a]=picks[a]===null||!picks[a];checked=false;}
      update();
    };
    reset();update();
  }

  function preflight(root){
    const groups=[
      ['Plan ve saha',['Pilot, izinler, hava ve alan koşulları doğrulandı.','Ekip rolleri, güvenli mesafe ve alternatif iniş yeri konuşuldu.']],
      ['Masa · Pervaneler sökük',['Gövde, kablo, lehim ve vida kontrolleri tamam.','Sensör yönleri, kumanda, motor sırası ve dönüşler doğrulandı.','Failsafe senaryoları ve pil uyarıları kontrol edildi.']],
      ['Saha · Güç ayrılmış',['Pil sağlam, hücreleri kontrol edildi. Kayış ve ağırlık merkezi uygun.','Pervane tipi, yüzü, somunları ve dönüş açıklığı kontrol edildi.','Antenler sabit, kablo ve kayış uçları pervanelerden uzak.']],
      ['Saha · Motorlar devre dışı',['Uyarılar, radyo bağlantısı, anahtarlar ve uçuş modu kontrol edildi.','Gerekli konum, home, sınırlar, rota ve dönüş payı doğrulandı.','Kalkış alanı boş. Sorumlu pilot son değerlendirmeyi yaptı.']]
    ];
    const total=groups.flatMap(g=>g[1]).length;
    root.innerHTML='<h2>Uçuş öncesi kontrol listesi</h2><p>Her turda baştan doğrula. Bu çalışma listesi uçuş izni vermez.</p>'+
      groups.map(([title,items])=>`<fieldset><legend>${title}</legend>${items.map(s=>`<label class="t3-check"><input type="checkbox">${s}</label>`).join('')}</fieldset>`).join('')+
      `<progress max="${total}" aria-label="Doğrulanan maddeler"></progress><output aria-live="polite"></output>`+btn('Yeni kontrol başlat','reset');
    function update(){
      const count=root.querySelectorAll(':checked').length;
      get(root,'progress').value=count;
      get(root,'output').textContent=count+' / '+total+(count===total?' işaretlendi. Her yeni uçuş için yeniden değerlendir.':' işaretlendi. Açık maddeler varken dur.');
    }
    root.onchange=update;
    get(root,'button').onclick=()=>{root.querySelectorAll('input').forEach(el=>el.checked=false);update();};
    update();
  }

  function diagnosis(root){
    const cases=window.T3.droneFaults,solved=new Set();
    root.dataset.noSlider='true';
    root.innerHTML=`<h2>Arızanın izini sür</h2><label>Belirti seç<select>${cases.map(c=>'<option>'+c[0]+'</option>').join('')}</select></label>
      <div class="d-evidence"><span class="label">Gözlem</span><p></p></div><b>İpucunu en iyi hangi neden açıklıyor?</b>
      <div class="d-answers"></div><output aria-live="polite"></output>
      <div class="t3-actions">${btn('Sonraki vaka','next')+btn('Yeniden başla','reset')}</div>`;
    const select=get(root,'select'),output=get(root,'output'),answers=get(root,'.d-answers');
    function show(){
      const i=select.selectedIndex;
      get(root,'.d-evidence p').textContent=cases[i][3];
      const ids=[(i+1)%cases.length,(i+5)%cases.length];
      ids.splice((i*2+1)%3,0,i);
      answers.innerHTML=ids.map(id=>btn(cases[id][1],id)).join('');
      output.textContent=solved.size+' / '+cases.length+' vaka çözüldü.'+(solved.has(i)?' Bu vakayı tekrar çözebilirsin.':'');
    }
    select.onchange=show;
    root.onclick=e=>{
      const b=e.target.closest('button');if(!b)return;
      const a=b.dataset.do,i=select.selectedIndex;
      if(a==='next'||a==='reset'){
        if(a==='reset')solved.clear();
        select.selectedIndex=a==='reset'?0:(i+1)%cases.length;
        show();select.focus({preventScroll:true});return;
      }
      const correct=Number(a)===i;
      answers.querySelectorAll('button').forEach(el=>{
        el.classList.toggle('badc',el===b&&!correct);
        el.classList.toggle('okc',el===b&&correct);
      });
      if(correct)solved.add(i);
      output.textContent=correct?`Doğru · ${solved.size} / ${cases.length} vaka. ${cases[i][2]}`:
        `Bu neden daha çok “${cases[Number(a)][0]}” belirtisiyle uyumlu. Gözleme dön ve tekrar seç.`;
    };
    show();
  }

  function setup(root){
    const steps=['Hazırlık','Gövde','İvmeölçer','Radyo','Motorlar','Son kontrol'];
    let step,level,calibrated,active,fixed,ready,seen;
    root.innerHTML=`<h2>Betaflight kurulum sihirbazı</h2><p>Yalnızca tarayıcıda çalışan bir prova. Örnekte Quad X, içe dönüş ve seri ELRS alıcı var. Hiçbir cihaza komut gönderilmez.</p>
      <div class="d-wizard"><span class="label"></span><progress max="${steps.length}" aria-label="Kurulum ilerlemesi"></progress><h3 tabindex="-1"></h3>
      <div data-picture></div><div class="d-answers"></div><output aria-live="polite"></output></div>
      <div class="t3-actions">${btn('Baştan başla','reset')+btn('Devam et →','next','primary')}</div>`;
    const next=get(root,'[data-do=next]'),heading=get(root,'h3'),picture=get(root,'[data-picture]'),actions=get(root,'.d-answers');
    const status=(message,ok=false)=>{
      ready=ok;
      next.disabled=!ok;
      get(root,'output').textContent=message;
      get(root,'progress').value=step+Number(ok);
      next.textContent=ok&&step===steps.length-1?'Tekrar prova yap':'Devam et →';
    };
    function horizon(){
      picture.innerHTML=screen(`<g transform="rotate(${level?0:14} 160 74)">
        <rect x="-20" y="-60" width="360" height="134" fill="#25546b"/>
        <rect x="-20" y="74" width="360" height="146" fill="#68512e"/>
        <path stroke="#f1eee1" stroke-width="2" d="M-20 74H340"/>
        </g><path fill="none" stroke="#7befc7" stroke-width="4" d="M82 74h55l23 10 23-10h55"/>
        ${text(160,30,level?'0°':'14°')+text(160,130,calibrated?'Kalibrasyon tamam':'Sanal ufuk')}`,'Sanal ufuk',150);
    }
    function radio(mapped){
      picture.innerHTML=screen(['Roll','Pitch','Gaz','Yaw'].map((s,i)=>{
        const y=25+30*i,v=i===(mapped?0:1)?192:i===2?8:108;
        return text(39,y+4,s)+`<rect x="78" y="${y-6}" width="216" height="12" rx="4" fill="#2f5260"/>
          <rect x="78" y="${y-6}" width="${v}" height="12" rx="4" fill="${v>108?'#ffcf79':'#7befc7'}"/>
          <path stroke="white" d="M186 ${y-9}v18"/>`;
      }).join(''),'Sanal kanallar, '+(mapped?'roll':'pitch')+' kanalı sağa gidiyor',140);
    }
    const questions={
      0:['Yükleme öncesinde neyi doğrularsın?',['Yalnız işlemci ailesini','Pervaneler sökük, yedek ve tam kart hedefi hazır'],1,
        'Aynı işlemci farklı kartlarda bulunabilir. Hedefi kart ve revizyonla doğrula.','Hedef doğrulandı. Örnekte uyumlu firmware hazır.'],
      1:['Ekrandaki burun doğru, dört kol çapraz. Hangi karıştırıcı?',['Quad X','Quad +'],0,
        'Artı düzende bir kol doğrudan öne bakar.','Quad X seçildi. Sanal model gövdeyle aynı yönde yatıyor.'],
      3:['Sağ kolu sağa itince roll yerine pitch artıyor. Ne değişmeli?',['PID kazancı','Motor protokolü','Alıcıdaki kanal eşlemesi'],2,
        'Receiver ekranında hangi kanalın değiştiğine bak.','Roll artık doğru kanalda. Tüm uçları, merkezleri ve anahtarları ayrıca doğrula.'],
      5:['OSD’de RXLOSS var. Nasıl devam edersin?',['Bağlantıyı düzeltip failsafe’i yeniden sınarım','Uyarı varken kurulumu onaylarım'],0,
        'Alıcıdan geçerli komut gelmiyor. Arming engelini kaldırmaya çalışma.','Prova tamamlandı. Gerçek uçuş için ayrıca saha kontrolleri ve pilot değerlendirmesi gerekir.']
    };
    function show(){
      active=0;fixed=false;seen=new Set();level=false;calibrated=false;
      get(root,'.label').textContent=`${step+1} / ${steps.length} · ${steps[step]}`;
      picture.innerHTML='';
      if(questions[step]){
        const [q,options]=questions[step];
        heading.textContent=q;
        actions.innerHTML=options.map((s,i)=>btn(s,i)).join('');
        if(step===1)picture.innerHTML=quad({});
        if(step===3)radio(false);
        status('Bir işlem seç.');
      }else if(step===2){
        heading.textContent='Gövdeyi düzle, sonra ivmeölçeri kalibre et.';
        actions.innerHTML=btn('Düz zemine al','level')+btn('Kalibre et','calibrate');
        horizon();status('Gövde 14° eğik.');
      }else{
        heading.textContent='Pervanesiz motorları tek tek dene. Bir motor ters dönüyor.';
        actions.innerHTML='<div class="d-picks">'+[1,2,3,4].map(n=>btn('M'+n+' test',n)).join('')+'</div>'+btn('Seçili motorun yönünü düzelt','fix');
        get(actions,'[data-do=fix]').disabled=true;
        picture.innerHTML=quad({});
        status('Önce bir motor seç. Hedef oku ile ölçülen yönü karşılaştır.');
      }
    }
    root.onclick=e=>{
      const b=e.target.closest('button');if(!b)return;
      const a=b.dataset.do;
      if(a==='reset'||a==='next'){
        step=a==='reset'?0:(step+1)%steps.length;
        show();heading.focus({preventScroll:true});
        if(heading.getBoundingClientRect().top<85)heading.scrollIntoView({block:'start'});
        return;
      }
      if(ready)return;
      if(questions[step]){
        const [, ,correct,hint,success]=questions[step],ok=Number(a)===correct;
        b.classList.add(ok?'okc':'badc');
        if(ok&&step===3)radio(true);
        status(ok?success:hint,ok);
      }else if(step===2){
        if(a==='level'){level=true;status('Gövde yatay ve sabit. Şimdi referansı kaydet.');}
        else if(!level)status('Eğik referans hatalı olur. Önce gövdeyi düz zemine al.');
        else{calibrated=true;status('Referans kaydedildi. Ufuk yatay ve sabit.',true);}
        horizon();
      }else if(a==='fix'){
        fixed=true;active=0;
        picture.innerHTML=quad({});
        b.disabled=true;
        status('M2 yönü sanal ESC’de değişti. Aynı motoru yeniden test et.');
      }else{
        active=Number(a);
        const m=motors.find(m=>m.n===active),bad=active===2&&!fixed;
        if(!bad)seen.add(active);
        actions.querySelectorAll('[data-do]').forEach(el=>{
          el.classList.toggle('okc',seen.has(Number(el.dataset.do)));
          el.classList.toggle('badc',!fixed&&el.dataset.do==='2'&&(bad||el.classList.contains('badc')));
        });
        get(actions,'[data-do=fix]').disabled=!bad;
        picture.innerHTML=quad({active,reverse:bad});
        status(`M${active} · ${m.where} · Hedef ${direction(m.cw)}, gözlem ${direction(m.cw!==bad)}. `+
          (bad?'Ters yönde. Motor durduktan sonra yönünü düzelt.':seen.size+' / 4 motor doğrulandı.'),seen.size===4);
      }
      if(ready)actions.querySelectorAll('button').forEach(el=>el.disabled=true);
    };
    step=0;show();
  }
  return {props,preflight,diagnosis,setup};
})();
