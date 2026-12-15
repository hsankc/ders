(function(){
  'use strict';
  const D=window.T3, modules=D.modules;
  const get=(selector,root=document)=>root.querySelector(selector);
  const all=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
  const byId=id=>document.getElementById(id);
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const button=(label,attr,cls='btn')=>'<button type="button" class="'+cls+'" '+attr+'>'+label+'</button>';
  const jump=(id,label)=>button(esc(label),'data-jump="'+id+'"','link');
  const find=id=>modules.find(m=>m.id===id);
  const categories=[
    ['flight','Havacılık / İHA','#086485','#dff1fc','drone-temel drone-montaj drone-yazilim drone-yapim iha-mevzuat goruntuleme-radyo simulasyon'],
    ['rotor','Drone sistemleri','#0b6f7a','#dcf4f4','drone-aero drone-guc drone-sensor drone-kontrol drone-haberlesme drone-gorev drone-emniyet'],
    ['chip','Gömülü sistemler','#056752','#d8f5e9','esp32-gomulu ble-wifi 3d-baski mavlink-ros2'],
    ['ai','Yapay zekâ','#6944a8','#eee6ff','yapay-zeka goruntu-isleme'],
    ['chain','Blockchain','#955409','#fff0d5','blockchain'],
    ['code','Yazılım / Web / Ağ','#344da0','#e6eaff','web sql csharp ag-siber git-linux'],
    ['team','Liderlik / Eğitmenlik','#984024','#ffebe1','uavet liderlik-mentor t3-vakfi'],
    ['mic','Mülakat','#9c325a','#ffe6f0','projelerim mulakat']
  ].map(([icon,name,color,bg,ids])=>({icon,name,style:'--tone:'+color+';--tint:'+bg,ids:ids.split(' ')}));
  const ordered=categories.flatMap(c=>c.ids.map(find));
  const paths={
    flight:'M2 14L22 3 14 22l-3-8-9 0Zm9 0L22 3',
    rotor:'M9 9l6 6M15 9l-6 6M3 6a3 3 0 1 0 6 0a3 3 0 1 0-6 0M15 6a3 3 0 1 0 6 0a3 3 0 1 0-6 0M3 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0M15 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
    chip:'M5 5h14v14H5zm4 4h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
    ai:'M12 6a4 4 0 0 0-8 1v1a5 5 0 0 0 0 8 4 4 0 0 0 8 2V6Zm0 0a4 4 0 0 1 8 1v1a5 5 0 0 1 0 8 4 4 0 0 1-8 2M4 8q4 0 4 3m12-3q-4 0-4 3M8 16q0-2 4-2m4 2q0-2-4-2',
    chain:'M12 2l9 5v10l-9 5-9-5V7zm0 10L3 7m9 5 9-5m-9 5v10M7.5 4.5l9 5',
    code:'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
    team:'M15 21v-2a6 6 0 0 0-12 0v2M9 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm7 1a4 4 0 0 1 0 7m1 3q5 1 5 7',
    mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0V5ZM5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-3 0h6',
    clock:'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm0 4v5l4 2',
    search:'M10 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm5 12 6 6',
    shuffle:'M3 6h2c7 0 7 12 14 12h2l-3-3m3 3-3 3M3 18h2q3 0 5-4m4-4q2-4 5-4h2l-3-3m3 3-3 3'
  };
  const icon=name=>'<svg class="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
  all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
  let persistent=true;
  function read(key){
    try{
      const obj=JSON.parse(localStorage.getItem('t3.'+key+'.v1'));
      if(obj && typeof obj==='object' && !Array.isArray(obj))return obj;
    }catch{persistent=false;}
    return {};
  }
  function save(key,obj){
    try{localStorage.setItem('t3.'+key+'.v1',JSON.stringify(obj));}
    catch{persistent=false;}
  }
  const done=read('progress'),answers=read('answers'),steps=read('steps'),quick=read('quick'),recent=read('recent');
  const checked=(m,i)=>steps[m.id+':'+i]===true;
  // Eski modül tamamlama kaydı, yeni adım listesini de doldursun.
  ordered.filter(m=>done[m.id]).forEach(m=>m.lessons.forEach((_,i)=>steps[m.id+':'+i]=true));
  function progress(){
    const n=ordered.filter(m=>done[m.id]===true).length;
    const pct=Math.round(100*n/ordered.length);
    byId('t3-progress').setAttribute('stroke-dashoffset',100-pct);
    byId('percent').textContent='%'+pct;
    byId('t3-progress-text').textContent=n+' / '+ordered.length+' modül tamamlandı';
    byId('t3-storage').textContent=persistent?'':'Depolama kullanılamıyor. İlerleme bu oturumda tutulur.';
    const last=find(recent.id), resume=last&&!done[last.id]?last:ordered.find(m=>!done[m.id]);
    byId('resume').href=resume?'#'+resume.id:'#karisik';
    byId('resume').textContent=resume?(last||n?'Devam et →':'Çalışmaya başla →'):'Kendini sına →';
    ordered.forEach(m=>{
      const count=m.lessons.filter((_,i)=>checked(m,i)).length;
      const value=done[m.id]?100:Math.round(count/(m.lessons.length+1)*100);
      const status=done[m.id]?'Tamamlandı ✓':count===m.lessons.length?'Adımlar tamam':count+' / '+m.lessons.length+' adım';
      get('[data-status="'+m.id+'"]').textContent=status;
      get('[data-meter="'+m.id+'"]').value=value;
      get('[data-track="'+m.id+'"]').textContent=status;
      get('[data-done="'+m.id+'"]').checked=!!done[m.id];
    });
  }
  const search=byId('t3-search');
  let selected='all';
  const norm=s=>s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
  const haystack=Object.fromEntries(ordered.map(m=>[m.id,norm([m.title,m.desc,m.lessons.flat(),m.id==='projelerim'?D.projects.map(p=>p[0]):''].flat().join(' '))]));
  function filter(){
    const txt=norm(search.value.trim());
    all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===selected)));
    all('[data-group]').forEach(group=>{
      let count=0;
      all('[data-card]',group).forEach(card=>{
        card.hidden=(selected!=='all' && selected!==group.dataset.group)||!haystack[card.dataset.card].includes(txt);
        if(!card.hidden)count++;
      });
      get('.total',group).textContent=count+' modül';
      group.hidden=!count;
    });
    byId('empty').hidden=!!get('[data-group]:not([hidden])');
  }
  byId('filters').innerHTML=button('Tümü','data-filter="all"','pill')+categories.map(c=>
    button('<i></i>'+esc(c.name),'data-filter="'+c.icon+'" style="'+c.style+'"','pill')).join('');
  byId('filters').onclick=e=>{const b=e.target.closest('[data-filter]');if(b){selected=b.dataset.filter;filter();}};
  search.oninput=filter;
  byId('clear-search').onclick=()=>{selected='all';search.value='';filter();};
  function card(m,c){
    const words=m.lessons.flat().join(' ').split(/\s+/).length;
    const minutes=Math.ceil(words/120 + m.quiz.length*.55 + m.lessons.length*.45 + (m.id==='projelerim'?12:2));
    return '<a class="card" data-card="'+m.id+'" href="#'+m.id+'"><div class="card-top"><span class="square">'+
      icon(c.icon)+'</span><span class="label">Modül '+String(ordered.indexOf(m)+1).padStart(2,'0')+'</span><small>~'+minutes+' dk</small></div><h3>'+esc(m.title)+'</h3>'+
      '<p>'+esc(m.desc)+'</p><div class="card-foot"><progress max="100" value="0" data-meter="'+m.id+'" aria-label="Modül ilerlemesi"></progress><div><span data-status="'+m.id+'"></span><b>Çalış →</b></div></div></a>';
  }
  byId('t3-parts').innerHTML=categories.map(c=>'<section class="category" data-group="'+c.icon+'" style="'+c.style+'"><div class="group-head"><h2>'+
    c.name+'</h2><span class="total"></span></div><div class="grid">'+c.ids.map(id=>card(find(id),c)).join('')+'</div></section>').join('');
  filter();

  function table(t){
    return '<div class="tblw"><table><thead><tr>'+t.h.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+
      t.r.map(r=>'<tr>'+r.map((c,i)=>'<td data-title="'+esc(t.h[i])+'">'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  }
  function projects(){
    return '<div class="box"><h2>30 saniyede projen</h2><p>'+esc(D.numberNote)+
      ' Aşağıdan bir proje aç. Önce soruları görmeden anlat, sonra takip sorularını yanıtla. Tasarım provası olarak işaretlenen örnekler varsayımsal teknik yaklaşımlardır.</p>'+
      D.projects.map(p=>'<details><summary>'+esc(p[0])+'</summary><span class="label">'+esc(p[3]||'30 saniyelik anlatım')+
        '</span><p>'+esc(p[1])+'</p><h3>Olası sorular</h3><p>'+esc(p[2])+'</p></details>').join('')+'</div>';
  }

  function question(q,key,i){
    return '<fieldset data-question="'+key+'"><legend>'+(i+1)+'. '+esc(q[0])+'</legend>'+
      q[1].map((o,j)=>'<label><input type="radio" name="q-'+key+'" value="'+j+'"> '+esc(o)+'</label>').join('')+
      '<p class="t3-feedback" role="status"></p></fieldset>';
  }
  function quiz(m){
    return '<div class="box" id="'+m.id+'-quiz" tabindex="-1"><h2>Kendini sına</h2><p class="muted">Bir seçenek işaretle ve açıklamayı oku. Cevabını değiştirebilirsin.</p><div class="t3-quiz">'+
      m.quiz.map((q,i)=>question(q,m.id+':'+i,i)).join('')+'</div><p data-score="'+m.id+'"></p></div>';
  }
  // Uzun anlatımları cümle sınırında böl. Sayı sonundaki sıra noktalarını koru.
  function chunks(body){
    const sentences=body.replace(/([.!?]”?)\s+(?!(?:sınıf|olduk|oldunuz|Ana Jet|üst klasöre|sorusuna|için:))/gu,'$1\n').split('\n');
    const parts=[];
    while(sentences.length){
      let size=sentences.length===4?2:Math.min(3,sentences.length);
      while(size>1 && sentences.slice(0,size).join(' ').length>340)size--;
      parts.push(sentences.splice(0,size).join(' '));
    }
    return parts;
  }
  function toolBox(m,tool=m.tool){
    const id=m.id+'-'+(tool===m.tool?'tool':tool);
    return '<div class="box t3-tool" tabindex="-1" id="'+id+'" data-tool="'+tool+'"></div>';
  }
  function lesson(m,l,i){
    const key=m.id+':'+i,[prompt,correct,other]=T3Checks[m.id][i];
    const index=(prompt.length+correct.length+i)%2;
    const parts=l[1].includes('\n')?l[1].split('\n'):chunks(l[1]);
    const visuals='<div class="visuals" data-scenes="'+i+'"></div>';
    // İlk parça tanıtımının hemen ardından çizim, sonra teknik ayrıntılar.
    const visualAfter=i===0&&m.toolsAt?0:parts.length-1;
    return '<article class="lesson" tabindex="-1" id="'+m.id+'-step-'+i+'">'+
      parts.map((chunk,j)=>'<div class="box lesson-part">'+(j?'':'<span class="label">Adım '+(i+1)+' / '+m.lessons.length+'</span><h2>'+esc(l[0])+'</h2>')+'<p>'+esc(chunk)+'</p></div>'+(j===visualAfter?visuals:'')).join('')+
      (m.toolsAt?.[i]?toolBox(m,m.toolsAt[i]):'')+
      '<div class="check" data-quick="'+key+'" data-right="'+index+'">'+
      '<span class="label">Hızlı kontrol</span><b>'+esc(prompt)+'</b><div class="t3-actions">'+
      (index?[other,correct]:[correct,other]).map((o,j)=>button(esc(o),'data-answer="'+j+'"')).join('')+
      '</div><p role="status"></p><label class="t3-check"><input type="checkbox" data-step="'+key+'"> Bu adımı çalıştım</label></div></article>';
  }
  function build(m,index){
    const c=categories.find(cat=>cat.ids.includes(m.id));
    const section=document.createElement('section'),next=ordered[index+1];
    section.className='view module';section.dataset.view=m.id;section.hidden=true;section.style.cssText=c.style;
    section.innerHTML='<a class="back" href="#">← Tüm modüller</a><div class="view-head"><span class="label">'+esc(c.name)+' · Modül '+(index+1)+'</span><h1 tabindex="-1">'+
      esc(m.title)+'</h1><p class="muted">'+esc(m.desc)+'</p></div><div class="course">'+
      '<aside class="box t3-needs"><span class="label" data-track="'+m.id+'"></span><h2>Bilmen gerekenler</h2><ol>'+
      m.needs.map((n,i)=>'<li><input type="checkbox" aria-label="'+esc(n)+'" data-step="'+m.id+':'+i+'">'+jump(m.id+'-step-'+i,n)+'</li>').join('')+
      '</ol><details class="scene-list"><summary>Animasyonlar · '+T3Motion.scenes[m.id].length+'</summary>'+
      T3Motion.scenes[m.id].map((item,i)=>jump(m.id+'-scene-'+i,'▷ '+item.title)).join('')+
      '</details><div class="t3-actions">'+(m.tool||m.id==='mulakat'?jump(m.id+'-tool',m.toolLabel||(m.id==='mulakat'?'Prova kartları':'Araca git')):'')+
      Object.entries(m.extraLinks||{}).map(([id,name])=>jump(m.id+'-'+id,name)).join('')+
      (m.toolsAt?jump(m.id+'-say','Mülakat yanıtı'):'')+
      jump(m.id+'-quiz','Sorulara git')+'</div></aside>'+
      '<div class="read">'+m.lessons.map((l,i)=>lesson(m,l,i)).join('')+
      (m.table?table(m.table):'')+'<div class="box"><h2>Kodla pekiştir</h2><p class="muted">'+esc(m.code.lang)+'</p>'+
      button('Kodu kopyala','data-copy="'+m.id+'"')+'<pre tabindex="0"><code>'+esc(m.code.text)+'</code></pre><p role="status" data-copy-result></p></div>'+
      (m.id==='projelerim'?projects():'')+(m.id==='mulakat'?'<div class="note">'+esc(D.numberNote)+'</div>':'')+
      (m.toolsAt?'':toolBox(m))+
      (m.sources?'<details class="box"><summary>Kaynaklar</summary>'+m.sources.map(([name,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+' ↗</a>').join('')+'</details>':'')+
      '<div class="box t3-say" id="'+m.id+'-say" tabindex="-1"><h2>Mülakatta böyle söyle</h2><blockquote>“'+esc(m.say)+'”</blockquote>'+button('Cümleyi kopyala','data-say="'+m.id+'"')+'<p role="status" data-copy-result></p></div>'+
      quiz(m)+'<div class="box"><label class="t3-check"><input type="checkbox" data-done="'+m.id+'"> Bu modülü tamamladım</label>'+
      (next?'<a class="btn primary" href="#'+next.id+'">Sırada '+esc(next.title)+' →</a>':'<a class="btn primary" href="#son-saat">Son 1 saat →</a>')+
      '<a class="btn" href="#">Tüm modüllere dön →</a></div></div></div>'+
      button('↑ Adımlar','data-top','up');
    byId('t3-main').appendChild(section);
  }
  ordered.forEach(build);

  let mixed=[],choices={};
  function randomQuiz(){
    const pool=ordered.flatMap(m=>m.quiz.map(q=>({q,m})));
    mixed=[];choices={};
    while(mixed.length<5){
      const row=pool.splice(Math.floor(Math.random()*pool.length),1)[0];
      if(!mixed.some(r=>r.m===row.m))mixed.push(row);
    }
    byId('mix').innerHTML='<div class="box t3-quiz">'+mixed.map(({q,m},i)=>'<div><a href="#'+m.id+'">'+esc(m.title)+'</a>'+question(q,'mix:'+i,i)+'</div>').join('')+
      '<p role="status" id="mix-score">0 / 5 yanıtlandı</p>'+button('Yeni 5 soru','data-remix','btn primary')+'</div>';
  }
  function feedback(field){
    const key=field.dataset.question,[id,i]=key.split(':'),mix=id==='mix',m=mix?null:find(id);
    const value=(mix?choices:answers)[key],q=mix?mixed[i].q:m.quiz[i];
    if(!Number.isInteger(value)||value<0||value>=q[1].length)return;
    get('input[value="'+value+'"]',field).checked=true;
    const p=get('.t3-feedback',field),ok=value===q[2];
    p.className='t3-feedback '+(ok?'okc':'badc');
    p.textContent=(ok?'Doğru. ':'Yanlış. Doğrusu “'+q[1][q[2]]+'”. ')+q[3];
    const list=mix?mixed.map(item=>item.q):m.quiz;
    const score=list.filter((row,j)=>(mix?choices:answers)[id+':'+j]===row[2]).length;
    const total=list.filter((row,j)=>Number.isInteger((mix?choices:answers)[id+':'+j])).length;
    (mix?byId('mix-score'):get('[data-score="'+id+'"]')).textContent=total+' / '+list.length+' yanıtlandı · '+score+' doğru';
  }
  function showQuick(root){
    const value=quick[root.dataset.quick];
    if(value!==0 && value!==1)return;
    const right=Number(root.dataset.right),b=all('[data-answer]',root);
    b.forEach((el,j)=>{el.setAttribute('aria-pressed',String(value===j));el.classList.toggle('yes',right===j);el.classList.toggle('no',value===j&&value!==right);});
    get('p',root).textContent=value===right?'Doğru ✓':'Tekrar bak. Doğru yanıt “'+b[right].textContent+'”.';
  }
  all('[data-quick]').forEach(showQuick);
  all('[data-step]').forEach(el=>el.checked=!!steps[el.dataset.step]);
  all('fieldset[data-question]').forEach(feedback);
  document.addEventListener('change',e=>{
    const el=e.target;
    if(el.matches('[data-done]')){
      const id=el.dataset.done;
      done[id]=el.checked;
      if(el.checked){
        all('[data-step]',el.closest('.module')).forEach(input=>{
          input.checked=true;steps[input.dataset.step]=true;
        });
        save('steps',steps);
      }
      save('progress',done);progress();
    }
    if(el.matches('[data-step]')){
      const key=el.dataset.step,id=key.split(':')[0];
      steps[key]=el.checked;
      all('[data-step="'+key+'"]').forEach(input=>input.checked=el.checked);
      if(!el.checked && done[id]){done[id]=false;save('progress',done);}
      save('steps',steps);progress();
    }
    if(el.matches('.t3-quiz input')){
      const field=el.closest('fieldset'),key=field.dataset.question;
      if(key.startsWith('mix:'))choices[key]=Number(el.value);
      else{answers[key]=Number(el.value);save('answers',answers);}
      feedback(field);
    }
  });
  function scrollToElement(target){
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  let jumpPractice=false;
  document.addEventListener('click',async e=>{
    const b=e.target.closest('button,a');if(!b)return;
    const data=b.dataset;
    if('practice' in data){
      if(location.hash==='#mulakat'){e.preventDefault();scrollToElement(byId('mulakat-tool'));}
      else jumpPractice=true;
    }
    if(data.jump)scrollToElement(byId(data.jump));
    if('top' in data)scrollToElement(get('h1',b.closest('.view')));
    if('remix' in data){randomQuiz();scrollToElement(get('[data-view="karisik"] h1'));}
    if('answer' in data){
      const root=b.closest('[data-quick]');
      quick[root.dataset.quick]=Number(data.answer);save('quick',quick);showQuick(root);
    }
    if(data.copy||data.say){
      const value=data.say?find(data.say).say:find(data.copy).code.text, result=get('[data-copy-result]',b.parentElement);
      try{await navigator.clipboard.writeText(value);result.textContent='Kopyalandı.';}
      catch{
        const range=document.createRange();range.selectNodeContents(get('code,blockquote',b.parentElement));
        const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
        let copied=false;
        try{copied=document.execCommand('copy');}catch{/* Elle kopyalamak için seçim korunur. */}
        if(copied)selection.removeAllRanges();
        result.textContent=copied?'Kopyalandı.':'Metin seçildi. Cihazının kopyala komutunu kullan.';
      }
    }
  });

  function bindSliders(){
    // Sayısal alan ve sürgü aynı değeri kullanır. Sıfırlama iki denetimi de günceller.
    all('.t3-tool').forEach(root=>{
      const source=get('input[type="number"],select',root);
      if(!source || root.dataset.noSlider || get('input[type="range"]',root))return;
      const isSelect=source.tagName==='SELECT';
      const label=document.createElement('label');
      label.className='tool-slider';
      label.textContent=source.parentElement.firstChild.textContent;
      const el=document.createElement('input');
      el.type='range';el.min=isSelect?0:source.min;el.max=isSelect?source.options.length-1:source.max;el.step=isSelect?1:source.step;
      const sync=()=>{
        el.value=isSelect?source.selectedIndex:source.value;
        el.setAttribute('aria-valuetext',isSelect?source.selectedOptions[0].text:source.value);
      };
      el.oninput=e=>{
        e.stopPropagation();
        if(isSelect)source.selectedIndex=Number(el.value);
        else source.value=el.value;
        source.dispatchEvent(new Event('input',{bubbles:true}));
      };
      root.addEventListener('input',sync);
      root.addEventListener('click',sync);
      label.append(el);get('output',root).before(label);sync();
    });
    const p=get('[data-tool="projects"]');
    const label=document.createElement('label');
    label.innerHTML='Proje seç <input type="range" min="1" max="'+D.projects.length+'" value="1"><strong></strong><span></span>';
    const choose=()=>{
      const proj=D.projects[get('input',label).value-1];
      get('strong',label).textContent=proj[0];get('span',label).textContent=proj[2];
      all('[type="checkbox"]',p).forEach(el=>el.checked=false);p.dispatchEvent(new Event('change'));
    };
    get('p',p).after(label);get('input',label).oninput=choose;choose();
    const mentor=get('[data-tool="mentor"]'), plan=document.createElement('label');
    plan.innerHTML='20 dakikalık derste uygulama süresi<input type="range" min="1" max="12" value="7"><span></span>';
    const minutes=()=>{const n=Number(get('input',plan).value);get('span',plan).textContent='3 dk brifing + 5 dk gösterim + '+n+' dk uygulama + '+(12-n)+' dk değerlendirme.'+(n===12?' Çıkış sorusuna da zaman ayır.':'');};
    mentor.append(plan);get('input',plan).oninput=minutes;minutes();
  }
  byId('t3-number-note').textContent=D.numberNote;
  window.T3Tools.init();window.T3Labs.init();bindSliders();progress();
  const views=all('.view');
  let active=null;
  function toggleTop(){
    if(active?.classList.contains('module'))active.classList.toggle('has-scroll',window.scrollY>900);
  }
  window.addEventListener('scroll',toggleTop,{passive:true});
  function route(focus){
    let id;
    try{id=decodeURIComponent(location.hash.slice(1))||'home';}catch{id='home';}
    const current=views.find(v=>v.dataset.view===id)||views[0];
    active=current;id=current.dataset.view;
    views.forEach(v=>v.hidden=v!==current);
    if(id==='karisik')randomQuiz();
    if(find(id)){
      recent.id=id;save('recent',recent);T3Motion.init(current);progress();
    }
    const heading=get('h1',current);
    document.title=(id==='home'?'T3 Mülakat':heading.textContent)+' · Eğitmen-Mentör hazırlığı';
    if(focus){
      window.scrollTo({top:0,behavior:'instant'});heading.tabIndex=-1;heading.focus({preventScroll:true});
      if(id==='mulakat'&&jumpPractice)byId('mulakat-tool').scrollIntoView({behavior:'instant'});
    }
    toggleTop();jumpPractice=false;
  }
  window.addEventListener('hashchange',()=>route(true));route(false);
  const timer=get('[data-t3-countdown]'),digits=all('b',timer);
  function countdown(){
    const s=Math.max(0,Math.ceil((new Date(D.date)-Date.now())/1000));
    if(!s){timer.textContent='Planlanan görüşme saati geldi.';return;}
    [Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60].forEach((v,i)=>{
      const d=String(v).padStart(2,'0');if(digits[i].textContent!==d)digits[i].textContent=d;
    });
  }
  countdown();setInterval(countdown,1000);
})();
