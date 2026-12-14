(function(){
  'use strict';
  var D=window.T3, modules=D.modules, ready=modules.filter(function(m){return m.status==='ready';});
  var esc=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');};
  var done={}, answers={}, persistent=true;
  try{
    var saved=JSON.parse(localStorage.getItem('t3.progress.v1')||'{}');
    if(saved && typeof saved==='object' && !Array.isArray(saved)) done=saved;
    var a=JSON.parse(localStorage.getItem('t3.answers.v1')||'{}');
    if(a && typeof a==='object' && !Array.isArray(a)) answers=a;
    localStorage.setItem('t3.progress.v1',JSON.stringify(done));
  }catch(e){persistent=false;}
  function save(){try{localStorage.setItem('t3.progress.v1',JSON.stringify(done));localStorage.setItem('t3.answers.v1',JSON.stringify(answers));}catch(e){persistent=false;}progress();}
  function progress(){
    var n=ready.filter(function(m){return done[m.id]===true;}).length;
    document.getElementById('t3-progress').max=ready.length;
    document.getElementById('t3-progress').value=n;
    document.getElementById('t3-progress-text').textContent=n+' / '+ready.length+' hazır modül tamamlandı · %'+Math.round(n/ready.length*100)+' · '+(modules.length-ready.length)+' yakında';
    document.getElementById('t3-storage').textContent=persistent?'Bu cihazda otomatik kaydedilir.':'Tarayıcı depolaması kullanılamıyor; ilerlemen yalnızca bu oturumda tutulur.';
    ready.forEach(function(m){
      document.querySelector('[data-done="'+m.id+'"]').checked=done[m.id]===true;
      document.querySelector('[data-status="'+m.id+'"]').textContent=done[m.id]===true?'Tamamlandı ✓':'Çalışmaya hazır';
    });
  }
  function table(t){return '<div class="tblw"><table><thead><tr>'+t.h.map(function(h){return '<th scope="col">'+esc(h)+'</th>';}).join('')+'</tr></thead><tbody>'+t.r.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+esc(c)+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div>';}
  var groups=[];
  modules.forEach(function(m){if(groups.indexOf(m.group)<0)groups.push(m.group);});
  document.getElementById('t3-parts').innerHTML=groups.map(function(g){return '<div class="section"><div class="section-title"><h2>'+esc(g)+'</h2></div><div class="grid">'+modules.filter(function(m){return m.group===g;}).map(function(m){var r=m.status==='ready';return '<'+(r?'a':'article')+' class="card'+(r?'':' dim')+'"'+(r?' href="#'+m.id+'"':'')+'><span class="label">'+(r?'Ders + araç + quiz':'Yakında')+'</span><h3>'+esc(m.title)+'</h3><p class="desc">'+esc(m.desc)+'</p>'+(r?'<span class="go" data-status="'+m.id+'">Çalışmaya hazır</span>':'<span class="tag wait">Sonraki parçada doldurulacak</span>')+'</'+(r?'a':'article')+'>';}).join('')+'</div></div>';}).join('');
  ready.forEach(function(m){
    var section=document.createElement('section');section.className='view';section.dataset.view=m.id;section.hidden=true;
    section.innerHTML='<a class="back" href="#">← Tüm modüller</a><div class="view-head"><span class="label">'+esc(m.group)+'</span><h1 tabindex="-1">'+esc(m.title)+'</h1><p class="muted">'+esc(m.desc)+'</p></div><div class="read"><div class="box t3-needs"><h2>Bilmen gerekenler</h2><ol>'+m.needs.map(function(n){return '<li>'+esc(n)+'</li>';}).join('')+'</ol></div>'+m.lessons.map(function(l,i){return '<div class="box"><span class="label">Adım '+(i+1)+'</span><h2>'+esc(l[0])+'</h2><p>'+esc(l[1])+'</p></div>';}).join('')+table(m.table)+'<div class="box"><h2>Kodla pekiştir</h2><p class="muted">'+esc(m.code.lang)+'</p><button type="button" class="btn" data-copy="'+m.id+'">Kodu kopyala</button><pre tabindex="0"><code>'+esc(m.code.text)+'</code></pre><p role="status" data-copy-result></p></div>'+(m.id==='projelerim'?'<div class="note">'+esc(D.numberNote)+'</div><div class="t3-projects">'+D.projects.map(function(p){return '<article class="box"><h2>'+esc(p[0])+'</h2><span class="label">30 saniyelik anlatım taslağı</span><p>'+esc(p[1])+'</p><h3>Olası sorular</h3><p>'+esc(p[2])+'</p></article>';}).join('')+'</div>':'')+'<div class="box t3-say"><h2>Mülakatta böyle söyle</h2><p>“'+esc(m.say)+'”</p></div><div class="box t3-tool" data-tool="'+m.tool+'"></div><div class="box"><h2>Kendini sına</h2><p class="muted">Bir cevap seç; açıklamayı oku. Seçimini değiştirebilirsin.</p><div class="t3-quiz">'+m.quiz.map(function(q,i){return '<fieldset data-module="'+m.id+'" data-question="'+i+'"><legend>'+(i+1)+'. '+esc(q[0])+'</legend>'+q[1].map(function(o,j){return '<label><input type="radio" name="'+m.id+'-q'+i+'" value="'+j+'"> '+esc(o)+'</label>';}).join('')+'<p class="t3-feedback" role="status"></p></fieldset>';}).join('')+'</div><p data-score="'+m.id+'"></p></div><div class="box"><label class="t3-complete"><input type="checkbox" data-done="'+m.id+'"> Bu modülü çalıştım ve tamamladım</label><a class="btn" href="#">Tüm modüllere dön →</a></div></div>';
    document.getElementById('t3-main').appendChild(section);
  });
  function feedback(field){
    var m=ready.find(function(x){return x.id===field.dataset.module;}),i=Number(field.dataset.question),key=m.id+':'+i,choice=answers[key],q=m.quiz[i];
    if(!Number.isInteger(choice)||choice<0||choice>=q[1].length)return;
    field.querySelector('input[value="'+choice+'"]').checked=true;
    var p=field.querySelector('.t3-feedback');p.textContent=(choice===q[2]?'Doğru. ':'Yanlış. Doğru cevap: '+q[1][q[2]]+'. ')+q[3];p.className='t3-feedback '+(choice===q[2]?'okc':'badc');
    var count=m.quiz.filter(function(q,j){return answers[m.id+':'+j]===q[2];}).length;
    document.querySelector('[data-score="'+m.id+'"]').textContent=count+' / '+m.quiz.length+' doğru';
  }
  document.querySelectorAll('.t3-quiz fieldset').forEach(feedback);
  document.addEventListener('change',function(e){
    if(e.target.matches('[data-done]')){done[e.target.dataset.done]=e.target.checked;save();}
    if(e.target.matches('.t3-quiz input')){var field=e.target.closest('fieldset');answers[field.dataset.module+':'+field.dataset.question]=Number(e.target.value);feedback(field);save();}
  });
  document.addEventListener('click',async function(e){
    var b=e.target.closest('[data-copy]');if(!b)return;
    var code=ready.find(function(m){return m.id===b.dataset.copy;}).code.text,result=b.parentElement.querySelector('[data-copy-result]');
    try{await navigator.clipboard.writeText(code);result.textContent='Kod kopyalandı.';}catch(err){result.textContent='Otomatik kopyalama kullanılamıyor. Kod alanını seçip elle kopyalayabilirsin.';b.parentElement.querySelector('pre').focus();}
  });
  document.getElementById('t3-number-note').textContent=D.numberNote;
  window.T3Tools.init();progress();
  function route(focus){
    var id;try{id=decodeURIComponent(location.hash.slice(1))||'home';}catch(e){id='home';}
    var views=Array.from(document.querySelectorAll('.t3 .view'));
    if(!views.some(function(v){return v.dataset.view===id;}))id='home';
    views.forEach(function(v){v.hidden=v.dataset.view!==id;});
    var current=views.find(function(v){return !v.hidden;});
    document.title=(id==='home'?'T3 Mülakat':current.querySelector('h1').textContent)+' · Çalışma notları';
    if(focus){window.scrollTo(0,0);var heading=current.querySelector('h1');if(!heading.hasAttribute('tabindex'))heading.tabIndex=-1;heading.focus({preventScroll:true});}
  }
  window.addEventListener('hashchange',function(){route(true);});route(false);
  function countdown(){var s=Math.max(0,Math.floor((new Date(D.date)-Date.now())/1000)),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);document.querySelector('[data-t3-countdown]').textContent=s?d+' gün '+h+' saat '+m+' dakika '+s%60+' saniye':'Planlanan mülakat saati geldi / geçti.';}
  countdown();setInterval(countdown,1000);
})();
