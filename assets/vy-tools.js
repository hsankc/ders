// Veri Yapıları: ağaç çizimleri, heapify ve BST araçları, kısa sorular (eski sayfadan)
(function(){
  // ---- ağaç çizimi ----
  function svgTree(root, o){
    o = o || {};
    if(!root) return '<p class="muted" style="text-align:center">(boş ağaç)</p>';
    var i = 0, maxD = 0, ns = [], prev = null;
    // external düğümler (kare) yarım genişlik kaplar
    (function w(n, d){ if(!n) return; w(n.l, d+1); if(prev) i += (prev.ex || n.ex) ? 0.6 : 1; n.x = i; prev = n; n.d = d; if(d > maxD) maxD = d; ns.push(n); w(n.r, d+1); })(root, 0);
    var SX = 44, SY = 58, R = 18, PAD = 24;
    var W = PAD*2 + i*SX, H = PAD*2 + maxD*SY + (o.idx ? 12 : 0);
    var px = function(n){ return PAD + n.x*SX; }, py = function(n){ return PAD + n.d*SY; };
    var e = '', c = '';
    ns.forEach(function(n){ [n.l, n.r].forEach(function(ch){ if(ch) e += '<line class="te" x1="'+px(n)+'" y1="'+py(n)+'" x2="'+px(ch)+'" y2="'+py(ch)+'"/>'; }); });
    var subs = ns.some(function(n){ return n.s != null; });
    if(subs) H += 12;
    ns.forEach(function(n){
      var leaf = !n.l && !n.r;
      if(n.ex){ c += '<g class="tn ex"><rect x="'+(px(n)-7)+'" y="'+(py(n)-7)+'" width="14" height="14" rx="2"/></g>'; return; }
      c += '<g class="tn'+(o.leaves && leaf ? ' leaf' : '')+(n.c === 'r' ? ' red' : n.c === 'b' ? ' blk' : '')+(n.hl ? ' hl' : '')+'"><circle cx="'+px(n)+'" cy="'+py(n)+'" r="'+R+'"/>' +
           '<text x="'+px(n)+'" y="'+py(n)+'" dy="0.35em">'+n.k+'</text>' +
           (o.idx ? '<text class="ti" x="'+px(n)+'" y="'+(py(n)+R+11)+'">'+n.i+'</text>' : '') +
           (n.s != null ? '<text class="ti" x="'+px(n)+'" y="'+(py(n)+R+11)+'">'+n.s+'</text>' : '') + '</g>';
    });
    return '<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+(o.label||'ikili ağaç')+'">'+e+c+'</svg>';
  }
  window.VY_SVGTREE = svgTree;
  function heapTree(a){
    var ns = a.map(function(k, i){ return {k:k, i:i}; });
    ns.forEach(function(n, i){ n.l = ns[2*i+1] || null; n.r = ns[2*i+2] || null; });
    return ns[0] || null;
  }
  function parse(s){ return (s.match(/-?\d+/g) || []).map(Number); }

  // ---- BST (dersin ekle / sil fonksiyonlarının aynısı) ----
  function bstInsert(root, k){
    var node = {k:k, l:null, r:null};
    if(!root) return node;
    var d = root;
    for(;;){
      if(k < d.k){ if(!d.l){ d.l = node; return root; } d = d.l; }
      else if(k > d.k){ if(!d.r){ d.r = node; return root; } d = d.r; }
      else return root;
    }
  }
  function bstBuild(keys){ var r = null; keys.forEach(function(k){ r = bstInsert(r, k); }); return r; }
  function bstDelete(root, x){
    var parent = null, d = root, sol = 0;
    while(d){ if(x < d.k){ parent = d; d = d.l; sol = 1; } else if(x > d.k){ parent = d; d = d.r; sol = 0; } else break; }
    if(!d) return {root:root, ok:false};
    var rep;
    if(!d.l) rep = d.r;
    else if(!d.r) rep = d.l;
    else {
      var d1 = d.l, d2 = null;
      while(d1.r){ d2 = d1; d1 = d1.r; }
      if(d2){ d2.r = d1.l; d1.l = d.l; }
      d1.r = d.r; rep = d1;
    }
    if(!parent) return {root:rep, ok:true};
    if(sol) parent.l = rep; else parent.r = rep;
    return {root:root, ok:true};
  }
  function pre(t){ return t ? [t.k].concat(pre(t.l), pre(t.r)) : []; }
  function ino(t){ return t ? ino(t.l).concat([t.k], ino(t.r)) : []; }
  function post(t){ return t ? post(t.l).concat(post(t.r), [t.k]) : []; }
  function h(t){ return t ? 1 + Math.max(h(t.l), h(t.r)) : 0; }
  function leaves(t){ return !t ? 0 : (!t.l && !t.r ? 1 : leaves(t.l) + leaves(t.r)); }
  function internal(t){ return (!t || (!t.l && !t.r)) ? 0 : 1 + internal(t.l) + internal(t.r); }
  function balanced(t){ return !t || (Math.abs(h(t.l) - h(t.r)) <= 1 && balanced(t.l) && balanced(t.r)); }

  // ---- heap (dersin buble_down / heapify'ının aynısı) ----
  function bubbleDown(a, n, i){
    while(2*i+1 < n){
      var l = 2*i+1, r = l+1, b = l;
      if(r < n && a[r] > a[l]) b = r;
      if(a[b] < a[i]) break;
      var t = a[i]; a[i] = a[b]; a[b] = t; i = b;
    }
  }
  function heapify(arr){
    var a = arr.slice(), steps = [];
    for(var i = Math.floor(a.length/2) - 1; i >= 0; i--){
      var k = a[i]; bubbleDown(a, a.length, i);
      steps.push('buble_down(i=' + i + ', anahtar ' + k + ')  →  ' + a.join(' '));
    }
    return {a:a, steps:steps};
  }

  // "50(25(,30),90)" biçimindeki ağaç tanımını okur.
  // Anahtarın arkasına r / b (kırmızı / siyah), * (vurgu) ve {etiket} (altına yazı) eklenebilir: "70b{h=3}(50r,90r*)". x = external düğüm.
  function parseTree(s){
    s = s.replace(/\s+/g, ''); var i = 0;
    function node(){
      if(s[i] === 'x'){ i++; return {ex:true, k:'', l:null, r:null}; }
      var m = s.slice(i).match(/^-?\d+/);
      if(!m) return null;
      i += m[0].length;
      var n = {k:+m[0], l:null, r:null};
      if(s[i] === 'r' || s[i] === 'b'){ n.c = s[i]; i++; }
      if(s[i] === '*'){ n.hl = true; i++; }
      if(s[i] === '{'){ var e = s.indexOf('}', i); n.s = s.slice(i + 1, e); i = e + 1; }
      if(s[i] === '('){ i++; n.l = node(); if(s[i] === ',') i++; n.r = node(); if(s[i] === ')') i++; }
      return n;
    }
    return node();
  }
  document.querySelectorAll('[data-tree]').forEach(function(el){
    el.innerHTML = svgTree(parseTree(el.dataset.tree), {leaves:!!el.dataset.leaves, label:'ikili ağaç'});
  });

  // ---- AVL ve red-black: dersin kodunun JavaScript karşılığı (vy-alg.js) ----
  var ALG = window.VY_ALG;
  function avlView(n, mode){         // mode: 'h' yükseklik, 'b' denge
    return n ? {k:n.k, s:mode === 'b' ? (ALG.avlBal(n) > 0 ? '+' : '') + ALG.avlBal(n) : 'h=' + n.h, l:avlView(n.l, mode), r:avlView(n.r, mode)} : null;
  }
  function rbView(n, exts){
    if(!n) return null;
    if(n.ex) return exts ? {ex:true, k:'', l:null, r:null} : null;
    return {k:n.k, c:n.c, l:rbView(n.l, exts), r:rbView(n.r, exts)};
  }
  function avlBuild(ops, log){
    var r = null;
    ops.forEach(function(o){ var L = []; if(o.d) r = ALG.avlDelete(r, o.k, L); else r = ALG.avlInsert(r, o.k, L); if(log) log.push({o:o, L:L, pre:ALG.avlPre(r).join(' ')}); });
    return r;
  }
  function rbBuild(ops, log){
    var T = ALG.rbTree();
    ops.forEach(function(o){ var L = []; if(o.d) ALG.rbDelete(T, o.k, L); else ALG.rbInsert(T, o.k, L); if(log) log.push({o:o, L:L}); });
    return T;
  }
  function ops(s){ return (s.match(/[-sd]?\d+/g) || []).map(function(t){ var d = t[0] === 's' || t[0] === 'd' || t[0] === '-'; return {d:d, k:+t.replace(/^[-sd]/, '')}; }); }
  document.querySelectorAll('[data-avl]').forEach(function(el){
    el.innerHTML = svgTree(avlView(avlBuild(ops(el.dataset.avl)), el.dataset.mode), {label:'AVL ağacı: ' + el.dataset.avl});
  });
  document.querySelectorAll('[data-rb]').forEach(function(el){
    el.innerHTML = svgTree(rbView(rbBuild(ops(el.dataset.rb)).root, !!el.dataset.ext), {label:'red-black ağaç: ' + el.dataset.rb});
  });
  window.VY_TREEVIEW = {avlView:avlView, rbView:rbView, avlBuild:avlBuild, rbBuild:rbBuild, ops:ops, parseTree:parseTree};

  // statik çizimler
  document.querySelectorAll('[data-heap]').forEach(function(el){
    el.innerHTML = svgTree(heapTree(parse(el.dataset.heap)), {idx:true, leaves:!!el.dataset.leaves, label:'heap: '+el.dataset.heap});
  });
  document.querySelectorAll('[data-bst]').forEach(function(el){
    el.innerHTML = svgTree(bstBuild(parse(el.dataset.bst)), {leaves:!!el.dataset.leaves, label:'ikili arama ağacı: '+el.dataset.bst});
  });

  // heapify aracı
  function runHeap(){
    var arr = parse(document.getElementById('hin').value);
    var r = heapify(arr);
    document.getElementById('hbefore').innerHTML = svgTree(heapTree(arr), {idx:true});
    document.getElementById('hafter').innerHTML = svgTree(heapTree(r.a), {idx:true});
    document.getElementById('hout').innerHTML = arr.length ? '<span><b>heap dizisi</b> ' + r.a.join(' ') + '</span><span><b>n</b> ' + arr.length + ' · buble_down i = ' + (Math.floor(arr.length/2)-1) + ' … 0</span>' : '';
    document.getElementById('hsteps').innerHTML = r.steps.map(function(s){ return '<span>' + s + '</span>'; }).join('') || '<span>(iç düğüm yok)</span>';
  }
  document.getElementById('hgo').addEventListener('click', runHeap);
  document.getElementById('hin').addEventListener('keydown', function(e){ if(e.key === 'Enter') runHeap(); });
  runHeap();

  // BST aracı
  var bst = null, note = '';
  function showBst(){
    document.getElementById('btree').innerHTML = svgTree(bst);
    document.getElementById('bout').innerHTML = bst ?
      (note ? '<span>' + note + '</span>' : '') +
      '<span><b>preorder </b> ' + pre(bst).join(' ') + '</span>' +
      '<span><b>inorder  </b> ' + ino(bst).join(' ') + '</span>' +
      '<span><b>postorder</b> ' + post(bst).join(' ') + '</span>' +
      '<span><b>yükseklik</b> ' + h(bst) + ' · <b>yaprak</b> ' + leaves(bst) + ' · <b>iç düğüm</b> ' + internal(bst) + ' · <b>dengeli</b> ' + (balanced(bst) ? 'evet (1)' : 'hayır (0)') + '</span>' : '';
  }
  function runBst(){ bst = bstBuild(parse(document.getElementById('bin').value)); note = ''; showBst(); }
  document.getElementById('bgo').addEventListener('click', runBst);
  document.getElementById('bin').addEventListener('keydown', function(e){ if(e.key === 'Enter') runBst(); });
  function runDel(){
    var x = parse(document.getElementById('bdel').value)[0];
    if(x === undefined) return;
    var r = bstDelete(bst, x); bst = r.root;
    note = r.ok ? 'sil(' + x + ') uygulandı' : x + ' ağaçta yok';
    showBst();
  }
  document.getElementById('bdelgo').addEventListener('click', runDel);
  document.getElementById('bdel').addEventListener('keydown', function(e){ if(e.key === 'Enter') runDel(); });
  runBst();

  // ---- AVL aracı ----
  function rotTxt(L){
    return L.map(function(x){
      if(x.cas) return '<b>' + x.cas + '</b> durumu (' + x.at + '\'de denge bozuldu)';
      if(x.rot) return x.at + '\'e ' + x.rot + ' rotasyon → ' + x.up + ' yukarı çıktı';
      if(x.copy != null) return 'iki çocuklu: sağ alt ağacın en küçüğü ' + x.copy + ', ' + x.into + '\'in yerine yazıldı';
      return '';
    }).join(' · ');
  }
  function avlTool(){
    var inp = document.getElementById('avlin'); if(!inp) return;
    function run(){
      var log = [], r = avlBuild(ops(inp.value), log);
      var mode = document.getElementById('avlmode').value;
      document.getElementById('avltree').innerHTML = svgTree(avlView(r, mode), {label:'AVL'});
      document.getElementById('avlout').innerHTML = r ? '<span><b>preorder (yükseklik)</b> ' + ALG.avlPre(r).join(' ') + '</span>' : '<span>(boş ağaç)</span>';
      document.getElementById('avlsteps').innerHTML = log.map(function(s){
        return '<span><b>' + (s.o.d ? 'sil ' : 'ekle ') + s.o.k + '</b>: ' + (s.L.length ? rotTxt(s.L) : 'rotasyon yok') + '</span>';
      }).join('');
    }
    document.getElementById('avlgo').addEventListener('click', run);
    inp.addEventListener('keydown', function(e){ if(e.key === 'Enter') run(); });
    document.getElementById('avlmode').addEventListener('change', run);
    run();
  }
  avlTool();

  // ---- red-black aracı ----
  function rbTxt(L){
    return L.map(function(x){
      if(x.cas) return '<b>case ' + x.cas + '</b>' + (x.cas === 1 ? ' (amca ' + x.uncle + ' kırmızı: renk değiştir, x dedeye çıkar)' : x.cas === 2 ? ' (zikzak: x ebeveynine çıkar, döndür)' : ' (düz çizgi: ebeveyn siyah, dede kırmızı, dedede döndür)');
      if(x.dcas) return '<b>silme case ' + x.dcas + '</b>';
      if(x.rot) return x.at + '\'e ' + x.rot + ' rotasyon';
      if(x.copy != null) return x.copy + ' anahtarı ' + x.into + '\'in yerine yazıldı (y silindi)';
      if(x.dup != null) return x.dup + ' zaten var, eklenmedi';
      return '';
    }).join(' → ');
  }
  function rbTool(){
    var inp = document.getElementById('rbin'); if(!inp) return;
    function run(){
      var log = [], T = rbBuild(ops(inp.value), log), ex = document.getElementById('rbext').checked, ck = ALG.rbCheck(T);
      document.getElementById('rbtree').innerHTML = svgTree(rbView(T.root, ex), {label:'red-black'});
      document.getElementById('rbout').innerHTML = T.root ?
        '<span><b>preorder</b> ' + ALG.rbPre(T.root).filter(function(x){ return x !== 'ex'; }).map(function(x){ return x.slice(0, -1) + (x.slice(-1) === 'r' ? '(R)' : '(B)'); }).join(' ') + '</span>' +
        '<span><b>red_black_tree_mi</b> ' + (ck.ok ? 1 : 0) + ' · <b>siyah yükseklik</b> (kök ve external dahil) ' + ck.bh + '</span>' : '<span>(boş ağaç)</span>';
      document.getElementById('rbsteps').innerHTML = log.map(function(s){
        return '<span><b>' + (s.o.d ? 'sil ' : 'ekle ') + s.o.k + '</b>: ' + (s.L.length ? rbTxt(s.L) : (s.o.d ? 'düzeltme gerekmedi' : 'ebeveyn siyah, düzeltme yok')) + '</span>';
      }).join('');
    }
    document.getElementById('rbgo').addEventListener('click', run);
    inp.addEventListener('keydown', function(e){ if(e.key === 'Enter') run(); });
    document.getElementById('rbext').addEventListener('change', run);
    run();
  }
  rbTool();

  // ---- hash aracı ----
  var esc2 = function(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); };
  function htabHtml(t){
    return '<div class="htab">' + t.rows.map(function(r, i){
      return '<div class="hrow"><span class="hi">' + i + '</span><span class="hc">(' + r.count + ')</span>' + (r.list.length ? r.list.map(function(k){ return '<span class="hn">' + esc2(k) + '</span>'; }).join('<span class="ha">→</span>') : '<span class="muted">NULL</span>') + '</div>';
    }).join('') + '</div>';
  }
  // sayfadaki sabit tablolar: data-hash="multiplier,uzunluk" data-keys="..." [data-grow="m,n"] [data-del="..."]
  document.querySelectorAll('[data-hash]').forEach(function(el){
    var mn = el.dataset.hash.split(',').map(Number), t = ALG.hashTable(mn[0], mn[1]);
    (el.dataset.keys || '').split(/[\s,]+/).filter(Boolean).forEach(function(k){ ALG.hashInsert(t, k); });
    if(el.dataset.grow){ var g = el.dataset.grow.split(',').map(Number); t = ALG.hashGrow(t, g[0], g[1]); }
    (el.dataset.del || '').split(/[\s,]+/).filter(Boolean).forEach(function(k){ ALG.hashDelete(t, k); });
    el.innerHTML = htabHtml(t);
  });
  function hashTool(){
    var inp = document.getElementById('hsin'); if(!inp) return;
    function run(){
      var m = parseInt(document.getElementById('hsm').value, 10) || 3, n = parseInt(document.getElementById('hsn').value, 10) || 5;
      var keys = inp.value.split(/[\s,]+/).filter(Boolean), t = ALG.hashTable(m, n), rows = [];
      keys.forEach(function(k){
        var h = ALG.hash(k, m, n), r = ALG.hashInsert(t, k);
        rows.push('<tr><td><b>' + esc2(k) + '</b></td><td class="mono" style="font-size:.82rem">' + h.steps.map(function(s){ return '(' + s.c + ' + ' + m + '·' + s.old + ') % ' + n + ' = ' + s.val; }).join(' → ') + '</td><td class="n">' + h.v + (r.ok ? '' : ' <span class="muted">(zaten var)</span>') + '</td></tr>');
      });
      document.getElementById('hscalc').innerHTML = '<div class="tblw"><table><thead><tr><th>Anahtar</th><th>value = (anahtar[i] + multiplier·value) % tablo_uzunlugu</th><th>İndeks</th></tr></thead><tbody>' + rows.join('') + '</tbody></table></div>';
      document.getElementById('hstable').innerHTML = htabHtml(t);
    }
    document.getElementById('hsgo').addEventListener('click', run);
    ['hsin', 'hsm', 'hsn'].forEach(function(id){ document.getElementById(id).addEventListener('keydown', function(e){ if(e.key === 'Enter') run(); }); });
    run();
  }
  hashTool();

  // kısa cevaplı sorular
  var Q = [
    ['Dengeli ikili ağaç nedir?', 'Her düğümün sol ve sağ alt ağaçları arasındaki yükseklik farkı en fazla 1 olan ağaç.'],
    ['Heap veri yapısı dengeli ikili arama ağacı mıdır?', 'Hayır. Dengeli ikili ağaçtır ama arama ağacı değildir (sol < kök < sağ sırası yok).'],
    ['C\'de dizinin ismi neyi ifade eder?', 'Dizinin ilk elemanının adresini tutan sabit işaretçiyi.'],
    ['int dizi[]={1,2,3}; için dizi = dizi + 1 doğru mu?', 'Hayır. Dizi ismi sabit işaretçidir, atama yapılamaz (derleme hatası).'],
    ['Dizi elemanları neden aynı tipte olmak zorunda?', 'Ardışık tutulup adres taban + i·boyut ile hesaplandığı için her eleman aynı boyutta olmalı.'],
    ['BST\'de düğüm ekleme karmaşıklığı?', 'O(h). Dengeli ağaçta O(log n), en kötü durumda (doğrusal ağaç) O(n).'],
    ['Inorder çıktısı verilen BST çizilebilir mi?', 'Hayır. Inorder her zaman sıralıdır, birçok ağaç aynı çıktıyı verir.'],
    ['Preorder çıktısı verilen BST çizilebilir mi?', 'Evet. Preorder sırasıyla ekleyince aynı BST oluşur.'],
    ['heapify karmaşıklığı?', 'O(n).'],
    ['heapSort karmaşıklığı?', 'O(n log n): n−1 kez delete_max, her biri O(log n).'],
    ['delete_max ve heap\'e ekleme karmaşıklığı?', 'İkisi de O(log n) (ağacın yüksekliği kadar buble_down / buble_up).'],
    ['Bağlı listede silme karmaşıklığı?', 'O(n): silinecek düğümü bulmak için yürümek gerekir.'],
    ['n elemanlı max heap\'te en küçük eleman kaç farklı pozisyonda olabilir?', '⌈n/2⌉ = n − ⌊n/2⌋ (sadece yapraklarda: indeks n/2 … n−1).'],
    ['Heap\'te i indeksli düğümün çocukları ve ebeveyni?', 'Sol 2i+1, sağ 2i+2, ebeveyn (i−1)/2.'],
    ['heapify hangi düğümden başlar?', 'Yaprak olmayan en büyük indeksli düğümden (n/2 − 1), köke kadar buble_down.'],
    ['Ağacın yüksekliği nedir?', 'Kökten en uzak yaprağa giden yol üzerindeki düğüm sayısı.'],
    ['malloc ile ayrılan dizi elemanları ve main\'deki int **A nerede tutulur?', 'Elemanlar heap\'te; A yerel değişken olduğu için stack\'te (64-bit\'te 8 byte).'],
    ['Liste fonksiyonlarına liste başı neden ** ile gönderilir?', 'Fonksiyon liste başını değiştirebilsin diye; C\'de parametre kopyalanarak gider.'],
    ['Yığın hangi prensiple çalışır, işlemler kaç adım?', 'LIFO (son giren ilk çıkar). push/pop O(1).'],
    ['Çift yönlü listenin avantajı ve dezavantajı?', 'Avantaj: iki yönde dolaşma, işlemler kolaylaşır. Dezavantaj: düğüm başına fazladan işaretçi, daha çok bellek.'],
    ['Bitişik ve bitişik olmayan veri yapısına birer örnek?', 'Bitişik: dizi. Bitişik olmayan: bağlı liste.'],
    ['BST\'de iki çocuklu düğüm nasıl silinir?', 'Sol alt ağacın en sağındaki (veya sağ alt ağacın en solundaki) düğüm silinenin yerine geçer.'],
    ['C dizileri bellekte nasıl saklar?', 'Satır öncelikli (row-major): önce 0. satırın tüm elemanları, sonra 1. satır.'],
    ['İkili ağaç nedir?', 'Her düğümün en fazla 2 çocuğu olduğu ağaç.'],
    ['Inorder taraması aynı olan iki ikili ağaç aynı mıdır?', 'Hayır. Farklı ağaçlar aynı inorder çıktısını verebilir.'],
    ['Preorder taraması aynı olan iki ikili arama ağacı aynı mıdır?', 'Evet (anahtarlar farklıysa). Genel ikili ağaçta Hayır.'],
    ['Dengeli BST\'de iki yaprağın köke uzaklık farkı en fazla 1 midir?', 'Hayır. Denge koşulu alt ağaç yüksekliklerinde; yaprak derinlikleri 2 ve daha fazla farklı olabilir.'],
    ['Bir fonksiyonda yerel değişkenin adresini geri döndürmek anlamsal hataya yol açar mı?', 'Evet. Fonksiyon bitince yerel değişkenin stack\'teki yeri geri verilir, adres geçersiz kalır.'],
    ['int a=10; int *p=&a; int **q=&p; için *q ve **q nedir?', '*q = p = a\'nın adresi, **q = a\'nın değeri (10).'],
    ['Bellek sızıntısı (memory leak) nedir?', 'malloc ile ayrılan bloğun adresini kaybedip free etmemek; o bellek program bitene kadar kullanılamaz.'],
    ['Hash tablosunda chaining nedir?', 'Aynı göze düşen anahtarlar o gözün bağlı listesinde tutulur; çakışma listeye ekleyerek çözülür.'],
    ['Dersteki hash fonksiyonu nasıl hesaplanır?', 'value = 0 ile başlar; her harf için value = (harf + multiplier·value) % tablo_uzunlugu.'],
    ['Linear probing nedir?', 'Göz doluysa sıradaki gözlere (i+1, i+2 … mod m) bakıp ilk boş göze yerleştirmek.'],
    ['AVL ağacında bir düğümün denge değeri hangi değerleri alabilir?', '−1, 0 veya +1 (sol alt ağaç yüksekliği − sağ alt ağaç yüksekliği).'],
    ['AVL ağacına eklemenin ve AVL ağacının yüksekliğinin karmaşıklığı nedir?', 'İkisi de O(log n).'],
    ['AVL\'de sol-sağ durumunda hangi rotasyonlar yapılır?', 'Önce sol çocukta sol rotasyon, sonra dengesi bozulan düğümde sağ rotasyon.'],
    ['Red-black ağaçta yeni düğüm hangi renkte eklenir, neden?', 'Kırmızı. Siyah eklenseydi o yoldaki siyah düğüm sayısı artar, "her yolda siyah sayısı aynı" kuralı bozulurdu.'],
    ['Red-black ağaçta eklemeden sonra amca kırmızıysa ne yapılır?', 'Case 1: ebeveyn ve amca siyah, dede kırmızı yapılır; x dedeye çıkar ve kontrol yukarıda sürer. Rotasyon yok.'],
    ['"Red-black ağaçta parent siyahsa sağ child siyah olamaz" doğru mu?', 'Yanlış. Kural kırmızı düğümün çocuklarının siyah olmasıdır; siyah düğümün siyah çocuğu olabilir.']
  ];
  var esc = function(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); };
  document.getElementById('quiz').innerHTML = Q.map(function(q, i){
    return '<div class="q"><p class="q-text">' + (i+1) + '. ' + esc(q[0]) + '</p><details><summary>Cevap</summary><div class="stack"><p>' + esc(q[1]) + '</p></div></details></div>';
  }).join('');

  // tümünü aç / kapat
  var btn = document.getElementById('toggleAll'), open = false;
  btn.addEventListener('click', function(){
    open = !open;
    document.querySelectorAll('main details').forEach(function(d){ d.open = open; });
    btn.textContent = open ? 'Tüm çözümleri kapat' : 'Tüm çözümleri aç';
  });
})();
