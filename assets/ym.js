// Yazılım Mühendisliği sayfası: kart ızgarası, bölüm görünümleri, testler ve sözlük
(function(){
  var YOK = {2: 1, 5: 1};
  var D = window.YM, ESS = window.YM_ESS, LISTS = window.YM_LISTS, finals = window.YM_FINAL;
  var store = {
    get: function(k, d){ try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch(e){ return d; } },
    set: function(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  };
  var esc = function(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); };
  var prog = function(n){ return store.get('ym.ch' + n, {done:false, best:0}); };
  var saveProg = function(n, p){ store.set('ym.ch' + n, p); paintCards(); };

  // --- bölüm kartları
  function paintCards(){
    paintFinalCards();
    var done = 0;
    // vize kapsamı: Bölüm 2 ve 5 yok, 11 (Mimari Tasarım) var
    var sirali = D.filter(function(ch){ return !YOK[ch.no]; }).concat(D.filter(function(ch){ return YOK[ch.no]; }));
    document.getElementById('ch-cards').innerHTML = sirali.map(function(ch){
      var p = prog(ch.no); if(p.done && !YOK[ch.no]) done++;
      var st = p.done ? '<span class="tag ok">✓ Bitti</span>' : p.best ? '<span class="tag accent">Test ' + p.best + '/18</span>' : '<span class="meta">' + esc(ch.pages) + '</span>';
      if(YOK[ch.no]) st = '<span class="tag red">Vizede yok</span>';
      return '<a class="card' + (YOK[ch.no] ? ' yok' : '') + '" href="#b' + ch.no + '"><span class="label">Bölüm ' + ch.no + '</span>' +
        '<h3>' + esc(ch.tr) + '</h3><p class="desc">' + esc(ESS[ch.no]) + '</p>' +
        '<div class="foot"><span class="meta">Konu anlatımı · ' + ch.qa.length + ' soru · ' + ch.quiz.length + ' test</span>' + st + '</div></a>';
    }).join('');
    document.getElementById('ch-progress').textContent = done + ' / ' + D.filter(function(ch){ return !YOK[ch.no]; }).length + ' bölüm bitti · vizede 1, 3, 4, 6, 7 ve 11';
  }

  // --- test
  function buildQuiz(host, items, scoreEl, onFinish){
    var right = 0, answered = 0;
    host.innerHTML = '';
    scoreEl.textContent = '0 / ' + items.length;
    scoreEl.classList.remove('good');
    items.forEach(function(it, n){
      var q = it.q, box = document.createElement('div');
      box.className = 'qz';
      box.innerHTML = '<span class="qn">Soru ' + (n+1) + (it.ch ? ' · Bölüm ' + it.ch : '') + '</span><p>' + esc(q.q) + '</p><div class="opts"></div><div role="status"></div>';
      var opts = box.querySelector('.opts');
      q.opts.forEach(function(o, k){
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'opt';
        b.innerHTML = '<b>' + 'abcd'[k] + ')</b><span>' + esc(o) + '</span>';
        b.addEventListener('click', function(){
          opts.querySelectorAll('button').forEach(function(x, j){ x.disabled = true; if(j === q.ans) x.classList.add('right'); });
          if(k === q.ans) right++; else b.classList.add('wrong');
          var feedback = box.querySelector('[role=status]');
          feedback.className = 'ym-answer ' + (k === q.ans ? 'correct' : 'incorrect');
          feedback.textContent = (k === q.ans ? 'Doğru. ' : 'Yanlış. Doğru seçenek ' + 'ABCD'[q.ans] + '. ') + (q.why || '');
          answered++;
          scoreEl.textContent = right + ' / ' + items.length + (answered < items.length ? ' · ' + (items.length - answered) + ' soru kaldı' : '');
          if(answered === items.length){
            scoreEl.classList.toggle('good', right >= Math.ceil(items.length * 0.8));
            if(onFinish) onFinish(right);
          }
        });
        opts.appendChild(b);
      });
      host.appendChild(box);
    });
  }

  // --- cevap dili
  var lang = store.get('ym.lang', 'both');
  function applyLang(){
    document.body.classList.remove('lang-en', 'lang-tr');
    if(lang !== 'both') document.body.classList.add('lang-' + lang);
    document.querySelectorAll('.seg button').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'); });
  }

  // --- bölüm görünümleri
  D.forEach(function(ch, idx){
    var view = document.querySelector('[data-view="b' + ch.no + '"]');
    var panels = {};
    view.querySelectorAll('.panel').forEach(function(p){ panels[p.dataset.panel] = p; });

    panels.mb.innerHTML = '<ol class="mb">' + ch.mustknow.map(function(m){ return '<li>' + esc(m) + '</li>'; }).join('') + '</ol>';

    panels.soru.innerHTML =
      '<div class="toolbar" style="margin-bottom:14px"><div class="seg" role="group" aria-label="Cevap dili">' +
      '<button type="button" data-lang="both">EN + TR</button><button type="button" data-lang="en">İngilizce</button><button type="button" data-lang="tr">Türkçe</button></div>' +
      '<button class="btn" type="button" data-openall>Bütün cevapları aç</button></div><div class="qa">' +
      ch.qa.map(function(q, i){
        return '<div class="qcard"><div class="qtop"><span>' + (q.ex ? 'Kitap alıştırması ' + esc(q.ex) : 'Soru ' + (i+1)) + '</span><span>' + esc(q.ref) + '</span></div>' +
          '<p class="q-en">' + esc(q.q_en) + '</p><p class="q-tr">' + esc(q.q_tr) + '</p>' +
          '<details><summary>Cevabı göster</summary><div class="ans">' +
          '<p class="a-en"><span class="lbl">EN</span>' + esc(q.a_en) + '</p>' +
          '<p class="a-tr"><span class="lbl">TR</span>' + esc(q.a_tr) + '</p></div></details></div>';
      }).join('') + '</div>';
    panels.soru.querySelectorAll('.seg button').forEach(function(b){
      b.addEventListener('click', function(){ lang = b.dataset.lang; store.set('ym.lang', lang); applyLang(); });
    });
    bindChapter(view, panels, D, idx, 'b');
  });
  applyLang();

  function bindChapter(view, panels, chapters, idx, prefix){
    var ch = chapters[idx], key = prefix === 'f' ? 'f' + ch.no : ch.no;
    var openAll = panels.soru.querySelector('[data-openall]'), opened = false;
    openAll.addEventListener('click', function(){
      opened = !opened;
      panels.soru.querySelectorAll('details').forEach(function(d){ d.open = opened; });
      openAll.textContent = opened ? 'Bütün cevapları kapat' : 'Bütün cevapları aç';
    });

    panels.test.innerHTML = '<div class="toolbar" style="margin-bottom:14px"><button class="btn primary" type="button" data-start>Testi başlat</button><span class="score" data-score></span></div><div class="quiz" data-host></div>';
    var start = panels.test.querySelector('[data-start]');
    start.addEventListener('click', function(){
      start.textContent = 'Baştan başla';
      buildQuiz(panels.test.querySelector('[data-host]'), ch.quiz.map(function(q){ return {q:q}; }), panels.test.querySelector('[data-score]'), function(r){
        var p = prog(key); if(r > (p.best || 0)){ p.best = r; saveProg(key, p); }
      });
    });

    // sekmeler
    var tabs = view.querySelectorAll('.tabs button');
    tabs.forEach(function(t){
      t.addEventListener('click', function(){
        tabs.forEach(function(x){ x.setAttribute('aria-selected', x === t ? 'true' : 'false'); });
        Object.keys(panels).forEach(function(k){ panels[k].hidden = k !== t.dataset.tab; });
      });
    });
    view.querySelector('.tabs').addEventListener('click', function(e){
      const tab = e.target.closest('button');
      if(!tab || tab.dataset.tab === 'konu') return;
      window.YMFigures.pause();
      // Aynı konu bağlantısı sözlükten tekrar seçildiğinde hashchange oluşabilsin.
      if(location.hash.startsWith('#' + view.dataset.view + '-p')){
        history.replaceState(null,'','#' + view.dataset.view);
      }
    });

    // alt gezinme
    var prev = chapters[idx - 1], next = chapters[idx + 1];
    var pager = view.querySelector('.pager');
    function paintPager(){
      var p = prog(key);
      pager.innerHTML =
        (prev ? '<a class="btn" href="#' + prefix + prev.no + '">← Bölüm ' + prev.no + '</a>' : '<a class="btn" href="#">← Tüm bölümler</a>') +
        '<button class="btn' + (p.done ? '' : ' primary') + '" type="button" data-done>' + (p.done ? '✓ Bitti olarak işaretli' : 'Bu bölümü bitirdim') + '</button>' +
        (next ? '<a class="btn" href="#' + prefix + next.no + '">Bölüm ' + next.no + ' →</a>' : '<a class="btn" href="#">Tüm bölümler →</a>');
      pager.querySelector('[data-done]').addEventListener('click', function(){
        var pp = prog(key); pp.done = !pp.done; saveProg(key, pp); paintPager();
      });
    }
    paintPager();
  }

  // --- sözlük
  var G = [];
  D.forEach(function(ch){ ch.glossary.forEach(function(g){ G.push({ch:ch.no, en:g.en, tr:g.tr, desc:g.desc, page:g.page}); }); });
  var sel = document.getElementById('glc');
  D.forEach(function(ch){ var o = document.createElement('option'); o.value = ch.no; o.textContent = 'Bölüm ' + ch.no + ' · ' + ch.tr; sel.appendChild(o); });
  var norm = function(s){ return s.toLocaleLowerCase('tr'); };
  function drawGl(){
    var q = norm(document.getElementById('glq').value.trim()), c = +sel.value;
    var rows = G.filter(function(g){ return (!c || g.ch === c) && (!q || norm(g.en + ' ' + g.tr + ' ' + g.desc).indexOf(q) >= 0); });
    document.getElementById('glcount').textContent = rows.length + ' terim';
    document.getElementById('glbody').innerHTML = rows.map(function(g){
      return '<tr><td><b>' + esc(g.en) + '</b></td><td>' + esc(g.tr) + '</td><td>' + esc(g.desc) + '</td><td class="n">B' + g.ch + ' · ' + esc(g.page) + '</td></tr>';
    }).join('');
  }
  document.getElementById('glq').addEventListener('input', drawGl);
  sel.addEventListener('change', drawGl);
  drawGl();

  // --- karışık test
  function poolOf(chapters){
    return chapters.flatMap(ch => ch.quiz.map(q => ({ch:ch.no, q:q})));
  }
  var pools = {Final: poolOf(finals), Vize: poolOf(D.filter(ch => !YOK[ch.no]))};
  pools['Final + vize'] = pools.Final.concat(pools.Vize);
  var scope = document.getElementById('mix-scope');
  Object.keys(pools).forEach(k => scope.add(new Option(k + ' · ' + pools[k].length + ' soru', k)));
  function resetMix(){
    document.getElementById('mixquiz').replaceChildren();
    document.getElementById('mixscore').textContent = '';
    document.getElementById('mixgo').textContent = '20 soru getir';
  }
  scope.addEventListener('change', resetMix);
  document.getElementById('mixgo').addEventListener('click', function(){
    var pool = pools[scope.value].slice();
    for(var i = pool.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    this.textContent = 'Yeni 20 soru getir';
    buildQuiz(document.getElementById('mixquiz'), pool.slice(0, 20), document.getElementById('mixscore'));
  });

  // --- sayılı listeler
  document.getElementById('lists').innerHTML = LISTS.map(function(r){
    return '<tr><td class="big">' + r[0] + '</td><td><b>' + esc(r[1]) + '</b></td><td>' + esc(r[2]) + '</td><td class="n">' + esc(r[3]) + '</td></tr>';
  }).join('');

  // --- konu anlatımı: Türkçe notun bölüm içeriği, sekme açılınca yüklenir
  var notesState = {};
  var GRP = {
    intro: {cls:'intro', ic:'◎', title:'Bu bölüm ne anlatıyor?'},
    kitap: {cls:'kitap', ic:'📖', title:'Kitapta ne anlatılıyor'},
    hoca:  {cls:'hoca',  ic:'👨‍🏫', title:'Hocanın sözleri'},
    not:   {cls:'not',   ic:'📝', title:'Notlar'}
  };
  var FOLD = {hoca:1, not:1};   // konu anlatımında açılır kapanır gruplar
  function txt(b){ return b.em ? '<strong>' + esc(b.x) + '</strong>' : esc(b.x); }
  function renderItems(items){
    var h = '', tops = null;
    function flush(){
      if(!tops) return;
      h += '<ul class="nl">' + tops.map(function(t){
        return '<li>' + t.html + (t.kids.length ? '<ul>' + t.kids.map(function(k){ return '<li>' + k + '</li>'; }).join('') + '</ul>' : '') + '</li>';
      }).join('') + '</ul>';
      tops = null;
    }
    items.forEach(function(b){
      if(b.t === 'li'){
        if(!tops) tops = [];
        if(b.l === 2 && tops.length) tops[tops.length - 1].kids.push(txt(b));
        else tops.push({html: txt(b), kids: []});
        return;
      }
      flush();
      if(b.t === 'p') h += '<p>' + txt(b) + '</p>';
      else if(b.t === 'label') h += '<p class="lbl-sm">' + esc(b.x) + '</p>';
      else if(b.t === 'img') h += '<figure class="nfig"><img src="assets/ym-notes/img/' + b.src + '" width="' + Math.round(b.w * 1.4) + '" alt="' + esc(b.cap || 'Şema') + '" loading="lazy">' + (b.cap ? '<figcaption>' + esc(b.cap) + '</figcaption>' : '') + '</figure>';
    });
    flush();
    return h;
  }
  function groupsOf(blocks){
    var groups = [], cur = null;
    blocks.forEach(function(b){
      if(b.t === 'h'){ cur = {k: b.k, items: []}; groups.push(cur); return; }
      if(!cur){ cur = {k: 'kitap', items: []}; groups.push(cur); }
      cur.items.push(b);
    });
    return groups;
  }
  function renderGroups(blocks){
    return groupsOf(blocks).map(function(g){
      var m = GRP[g.k] || GRP.kitap, head = '<span aria-hidden="true">' + m.ic + '</span>' + m.title;
      if(FOLD[g.k]) return '<details class="grp fold ' + m.cls + '"><summary class="grp-h">' + head + '<span class="hint"></span></summary><div class="grp-body">' + renderItems(g.items) + '</div></details>';
      return '<div class="grp ' + m.cls + '"><p class="grp-h">' + head + '</p>' + renderItems(g.items) + '</div>';
    }).join('');
  }
  // tek bir grup türünü (hocanın sözleri ya da notlar) bütün bölümden toplayıp sayfa sırasıyla gösterir
  function renderOnly(k, d){
    var m = GRP[k];
    var parts = [{p:'', title:'Bölüme giriş', blocks:d.intro}].concat(d.pages).map(function(pg){
      var items = [];
      groupsOf(pg.blocks).forEach(function(g){ if(g.k === k) items = items.concat(g.items); });
      return items.length ? {pg:pg, items:items} : null;
    }).filter(Boolean);
    if(!parts.length) return '<p class="muted">Bu bölümde bu kısım yok.</p>';
    return '<p class="muted" style="margin-bottom:16px">' + (k === 'hoca' ? 'Hocanın bu bölümde anlattıkları, kitap sayfası sırasıyla bir arada.' : 'Deftere yazılacak kısa notlar, kitap sayfası sırasıyla bir arada.') + '</p>' +
      parts.map(function(x){
        return '<article class="pg"><div class="pg-head"><span class="pg-no">' + (x.pg.p ? 'Kitap s.' + esc(x.pg.p) : 'Giriş') + '</span><h3>' + esc(x.pg.title || ('Sayfa ' + x.pg.p)) + '</h3></div>' +
          '<div class="grp ' + m.cls + '"><p class="grp-h"><span aria-hidden="true">' + m.ic + '</span>' + m.title + '</p>' + renderItems(x.items) + '</div></article>';
      }).join('');
  }
  function renderNotes(n, d){
    var h = '<div class="toolbar fold-bar"><span class="muted">Hocanın sözleri ve notlar kapalı; başlığına tıklayınca açılır.</span><button class="btn" type="button" data-foldall>Hepsini aç</button></div>' +
      '<div class="konu-nav" role="group" aria-label="Kitap sayfasına git"><span class="muted">Kitap sayfası:</span>' +
      d.pages.map(function(pg, i){ return '<button type="button" data-goto="b' + n + '-pg' + i + '">s.' + esc(pg.p) + '</button>'; }).join('') + '</div>';
    if(d.intro.length) h += '<div class="pg">' + renderGroups(d.intro) + '</div>';
    h += d.pages.map(function(pg, i){
      return '<article class="pg" id="b' + n + '-pg' + i + '"><div class="pg-head"><span class="pg-no">Kitap s.' + esc(pg.p) + '</span><h3>' + esc(pg.title || ('Sayfa ' + pg.p)) + '</h3></div>' + renderGroups(pg.blocks) + '</article>';
    }).join('');
    h += '<p class="muted" style="font-size:.9rem">Bu metin, kitabın bu bölümünden sayfa sayfa hazırlanmış Türkçe vize notlarının kendisidir. <a href="kaynaklar/yazilim-muhendisligi/' + (n === 11 ? 'bolum11-notlar.pdf' : 'vize-notlari.pdf') + '" target="_blank" rel="noopener">PDF hâlini aç</a>.</p>';
    return h;
  }
  function loadNotes(n){
    if(notesState[n]) return;
    notesState[n] = 'loading';
    var view = document.querySelector('[data-view="b' + n + '"]');
    var panel = view.querySelector('[data-panel="konu"]'), hp = view.querySelector('[data-panel="hoca"]'), np = view.querySelector('[data-panel="not"]');
    fetch('assets/ym-notes/b' + n + '.json').then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); }).then(function(d){
      panel.innerHTML = renderNotes(n, d);
      hp.innerHTML = renderOnly('hoca', d);
      np.innerHTML = renderOnly('not', d);
      panel.querySelectorAll('[data-goto]').forEach(function(b){
        b.addEventListener('click', function(){ document.getElementById(b.dataset.goto).scrollIntoView({behavior:'smooth', block:'start'}); });
      });
      var all = panel.querySelector('[data-foldall]'), open = false;
      all.addEventListener('click', function(){
        open = !open;
        panel.querySelectorAll('details.fold').forEach(function(x){ x.open = open; });
        all.textContent = open ? 'Hepsini kapat' : 'Hepsini aç';
      });
      notesState[n] = 'done';
    }).catch(function(){
      notesState[n] = null;
      var msg = '<p class="muted">Konu anlatımı yüklenemedi. Sayfayı yenile ya da <a href="kaynaklar/yazilim-muhendisligi/vize-notlari.pdf" target="_blank" rel="noopener">notların PDF hâlini aç</a>.</p>';
      panel.innerHTML = msg; hp.innerHTML = msg; np.innerHTML = msg;
    });
  }

  // Final görünümlerinde f5 ve eski b5 ayrı ilerleme kayıtları kullanır.
  function paintFinalCards(){
    let done = 0;
    document.getElementById('final-cards').innerHTML = finals.map(ch => {
      const p = prog('f' + ch.no);
      if(p.done) done++;
      return `<a class="card" href="#f${ch.no}">
        <div class="toolbar"><span class="label">Bölüm ${ch.no}</span><span class="meta">s. ${ch.pages}</span></div>
        <h3>${esc(ch.tr)}</h3><p class="desc">${esc(ch.desc)}</p>
        <div class="foot"><span class="meta">${ch.topics.length} konu · ${ch.qa.length} soru · ${ch.quiz.length} test</span>
        ${p.done ? '<span class="tag ok">✓ Bitti</span>' : p.best ? '<span class="tag accent">Test ' + p.best + '/' + ch.quiz.length + '</span>' : '<span class="go">Aç →</span>'}</div></a>`;
    }).join('');
    document.getElementById('final-progress').textContent = done + ' / ' + finals.length + ' bölüm bitti';
    const next = finals.find(ch => !prog('f' + ch.no).done);
    const start = document.getElementById('final-start');
    start.href = next ? '#f' + next.no : '#karisik';
    start.textContent = !next ? 'Karışık teste geç →' : done ? 'Devam et · Bölüm ' + next.no + ' →' : 'Finale başla →';
  }

  function addView(id, label, title, lead, content){
    const view = document.createElement('section');
    view.className = 'view ym-final';
    view.hidden = true;
    view.dataset.view = id;
    view.innerHTML = `<a class="back" href="#">← Tüm bölümler</a>
      <div class="view-head"><span class="label">${esc(label)}</span><h1>${esc(title)}</h1>${lead}</div>
      <div class="read">${content}</div>`;
    document.querySelector('main').appendChild(view);
    return view;
  }

  function glossary(host, chapters){
    const entries = chapters.flatMap(ch => ch.topics.flatMap((t,i) =>
      t.terms.map(([en,tr]) => ({en,tr, ch:ch.no, i, page:t.page}))));
    entries.sort((a,b) => a.en.localeCompare(b.en, 'en'));
    host.innerHTML = `<div class="toolbar ym-search">
      <input type="search" aria-label="Terim ara" placeholder="İngilizce veya Türkçe ara">
      <span class="muted" role="status"></span></div>
      <div class="tblw"><table><thead><tr><th>İngilizce</th><th>Türkçe</th><th>Konuya git</th></tr></thead><tbody></tbody></table></div>`;
    const input = host.querySelector('input');
    const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
    function search(){
      const term = fold(input.value.trim());
      const rows = entries.filter(g => fold(g.en + ' ' + g.tr).includes(term));
      host.querySelector('[role=status]').textContent = rows.length + ' terim';
      host.querySelector('tbody').innerHTML = rows.map(g =>
        `<tr><td lang="en"><b>${esc(g.en)}</b></td><td>${esc(g.tr)}</td>
        <td><a href="#f${g.ch}-p${g.i+1}">B${g.ch} · s. ${esc(g.page)}</a></td></tr>`).join('');
    }
    input.addEventListener('input', search);
    search();
  }

  const dictionary = addView('final-sozluk','Final · 6 bölüm','Final sözlüğü','','');
  glossary(dictionary.querySelector('.read'), finals);
  addView('son10','Final · Hızlı tekrar','Son 10 dakika',
    '<p class="muted">İlk altı dakikada her bölümün kuralını hatırla. Son dört dakikada aşağıdaki soruları yanıtla.</p>',
    finals.map(ch => `<article class="pg"><h3><a href="#f${ch.no}">${ch.no} · ${esc(ch.tr)}</a></h3>
      <p>${esc(ch.summary)}</p></article>`).join('') +
    `<article class="pg"><h3>Son dört dakika</h3>${[[0,4],[3,0],[4,10],[5,10]].map(([i,j]) => {
      const [question,answer] = finals[i].qa[j];
      return `<details><summary>${esc(question)}</summary><p class="ans">${esc(answer)}</p></details>`;
    }).join('')}</article><a href="#karisik" class="btn primary">Karışık teste geç →</a>`);

  finals.forEach((ch,idx) => {
    const id = 'f' + ch.no;
    const labels = {konu:'Konu anlatımı', sozluk:'Terim sözlüğü', mb:'Mutlaka bil',
      soru:'Olası sınav soruları · ' + ch.qa.length, test:'Mini test · ' + ch.quiz.length};
    const view = addView(id, 'Final · Bölüm ' + ch.no + ' · s. ' + ch.pages, ch.tr,
      `<p lang="en" class="en">${esc(ch.en)}</p><p class="ym-intro">${esc(ch.intro)}</p>`,
      `<div class="tabs" role="tablist" aria-label="Bölüm ${ch.no}">${Object.entries(labels).map(([k,v]) =>
        `<button type="button" role="tab" id="${id}-tab-${k}" aria-controls="${id}-${k}" data-tab="${k}" aria-selected="${k==='konu'}">${v}</button>`).join('')}</div>
      ${Object.keys(labels).map(k => `<div class="panel" role="tabpanel" aria-labelledby="${id}-tab-${k}" id="${id}-${k}" data-panel="${k}" ${k==='konu'?'':'hidden'}></div>`).join('')}
      <div class="pager"></div>`);
    const panels = {};
    view.querySelectorAll('.panel').forEach(p => panels[p.dataset.panel] = p);
    panels.konu.innerHTML = `<nav class="konu-nav" aria-label="Konuya git">${ch.topics.map((t,i) =>
      `<a href="#${id}-p${i+1}">${esc(t.title)}</a>`).join('')}</nav>` +
      ch.topics.map((t,i) => `<article class="pg" id="${id}-p${i+1}">
        <div class="pg-head"><span class="pg-no">Kitap s. ${esc(t.page)}</span><h3>${esc(t.title)}</h3></div>
        ${t.paragraphs.map(p => '<p>' + esc(p) + '</p>').join('')}
        ${t.fig ? '<figure class="ym-fig" data-fig="' + t.fig + '"></figure>' : ''}
        <div class="grp not"><p class="grp-h">Mutlaka bil</p><p>${esc(t.must)}</p></div></article>`).join('');
    glossary(panels.sozluk,[ch]);
    panels.mb.innerHTML = '<ol class="mb">' + ch.topics.map((t,i) =>
      `<li>${esc(t.must)} <a href="#${id}-p${i+1}">s. ${esc(t.page)}</a></li>`).join('') + '</ol>';
    panels.soru.innerHTML = '<button type="button" class="btn" data-openall>Bütün cevapları aç</button><div class="qa">' +
      ch.qa.map(([q,a],i) => `<div class="qcard"><div class="qtop">Soru ${i+1} · Bölüm ${ch.no}</div>
        <p class="q-en">${esc(q)}</p><details><summary>Cevabı göster</summary><p class="ans">${esc(a)}</p></details></div>`).join('') + '</div>';
    bindChapter(view,panels,finals,idx,'f');
  });

  // --- görünüm yönlendirme (#b3, #sozluk ...)
  var views = document.querySelectorAll('.view');
  var first = true;
  function route(){
    window.YMFigures.pause();
    var hash = location.hash.slice(1), id = hash;
    var topic = /^(f\d+)-p\d+$/.exec(hash);
    if(topic) id = topic[1];
    var homeAnchor = hash === 'kaynaklar' || hash === 'vize-konulari';
    if(homeAnchor) id = 'home';
    if(hash === 'vize-test' || hash === 'karisik'){
      id = 'karisik';
      var choice = hash === 'vize-test' ? 'Vize' : 'Final';
      if(scope.value !== choice){ scope.value = choice; resetMix(); }
    }
    var has = Array.from(views).find(el => el.dataset.view === id);
    var v = has ? id : 'home';
    views.forEach(function(el){ el.hidden = el.dataset.view !== v; });
    var m = /^b(\d+)$/.exec(v); if(m) loadNotes(+m[1]);
    if(has && /^f\d+$/.test(v)){
      has.querySelectorAll('figure[data-fig]:empty').forEach(window.YMFigures.mount);
      if(topic) has.querySelector('[data-tab=konu]').click();
    }
    var anchor = (homeAnchor || topic) && document.getElementById(hash);
    if(anchor){ anchor.scrollIntoView(); }
    else if(!first || has){ window.scrollTo(0, 0); }
    first = false;
  }
  window.addEventListener('hashchange', route);
  paintCards();
  route();
})();
