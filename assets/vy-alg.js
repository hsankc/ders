// Veri Yapıları: hocanın HAFTA7-9 kodlarının (hash, AVL, red-black) JavaScript'teki birebir karşılıkları.
// Araçlar, çizimler ve animasyonlar sonuçları buradan alır. Her fonksiyon C kodundaki adımları aynı sırayla yapar;
// C programlarıyla rastgele girdilerde karşılaştırılıp aynı ağaçları verdiği kontrol edildi.
(function(root){
  // ---------------- HASH (HAFTA7/main.c) ----------------
  // unsigned hash(char *anahtar, int multiplier, int table_size)
  function bytes(s){
    var out = [];
    if(typeof TextEncoder !== 'undefined'){ new TextEncoder().encode(s).forEach(function(b){ out.push(b > 127 ? b - 256 : b); }); }
    else for(var i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
    return out;                                    // char işaretli: Türkçe harflerin baytları negatif olur
  }
  function hash(s, m, size){
    var v = 0, steps = [];
    bytes(s).forEach(function(c, i){
      var t = c + m * v;                           // int + unsigned → unsigned
      if(t < 0) t += 4294967296;
      var nv = t % size;
      steps.push({i:i, ch:s[i] != null && c >= 0 ? s[i] : '?', c:c, old:v, val:nv});
      v = nv;
    });
    return {v:v, steps:steps};
  }
  function hashTable(m, size){ var t = {m:m, size:size, rows:[]}; for(var i = 0; i < size; i++) t.rows.push({count:0, list:[]}); return t; }
  function hashInsert(t, key){                     // insert_hash_table: listenin SONUNA ekler, varsa eklemez
    var h = hash(key, t.m, t.size).v, row = t.rows[h];
    if(row.list.indexOf(key) >= 0) return {h:h, ok:false};
    row.list.push(key); row.count++; return {h:h, ok:true};
  }
  function hashDelete(t, key){                     // delete_hash_table
    var h = hash(key, t.m, t.size).v, row = t.rows[h], i = row.list.indexOf(key);
    if(i < 0) return {h:h, ok:false};
    row.list.splice(i, 1); row.count--; return {h:h, ok:true};
  }
  function hashGrow(t, m, size){                   // hash_table_buyut: eski tabloyu indeks sırasıyla gezip yenisine ekler
    var n = hashTable(m, size);
    t.rows.forEach(function(r){ r.list.forEach(function(k){ hashInsert(n, k); }); });
    return n;
  }

  // ---------------- AVL (HAFTA8/main.c) ----------------
  // düğüm: {k, l, r, h}
  function H(n){ return n ? n.h : 0; }
  function upd(n){ n.h = Math.max(H(n.l), H(n.r)) + 1; }
  function bal(n){ return n ? H(n.l) - H(n.r) : 0; }
  function rightRotate(y, log){ var x = y.l, T = x.r; x.r = y; y.l = T; upd(y); upd(x); if(log) log.push({rot:'sağ', at:y.k, up:x.k}); return x; }
  function leftRotate(x, log){ var y = x.r, T = y.l; y.l = x; x.r = T; upd(x); upd(y); if(log) log.push({rot:'sol', at:x.k, up:y.k}); return y; }
  function avlInsert(node, key, log){
    if(!node) return {k:key, l:null, r:null, h:1};
    if(key < node.k) node.l = avlInsert(node.l, key, log);
    else node.r = avlInsert(node.r, key, log);    // eşit anahtar da sağa gider (kodda kontrol yok)
    upd(node);
    var b = bal(node);
    if(b > 1 && key < node.l.k){ if(log) log.push({cas:'sol-sol', at:node.k}); return rightRotate(node, log); }
    if(b < -1 && key > node.r.k){ if(log) log.push({cas:'sağ-sağ', at:node.k}); return leftRotate(node, log); }
    if(b > 1 && key > node.l.k){ if(log) log.push({cas:'sol-sağ', at:node.k}); node.l = leftRotate(node.l, log); return rightRotate(node, log); }
    if(b < -1 && key < node.r.k){ if(log) log.push({cas:'sağ-sol', at:node.k}); node.r = rightRotate(node.r, log); return leftRotate(node, log); }
    return node;
  }
  function minNode(n){ while(n && n.l) n = n.l; return n; }
  function avlDelete(root, key, log){
    if(!root) return root;
    if(key < root.k) root.l = avlDelete(root.l, key, log);
    else if(key > root.k) root.r = avlDelete(root.r, key, log);
    else {
      if(!root.l || !root.r){
        var temp = root.l ? root.l : root.r;
        if(!temp) root = null;
        else { root.h = temp.h; root.k = temp.k; root.l = temp.l; root.r = temp.r; }   // çocuk düğümün bilgileri köke kopyalanır
      } else {
        var t = minNode(root.r);                    // sağ alt ağacın en küçüğü
        if(log) log.push({copy:t.k, into:root.k});
        root.k = t.k;
        root.r = avlDelete(root.r, t.k, log);
      }
    }
    if(!root) return root;
    upd(root);
    var b = bal(root);
    if(b > 1 && bal(root.l) >= 0){ if(log) log.push({cas:'sol-sol', at:root.k}); return rightRotate(root, log); }
    if(b > 1 && bal(root.l) < 0){ if(log) log.push({cas:'sol-sağ', at:root.k}); root.l = leftRotate(root.l, log); return rightRotate(root, log); }
    if(b < -1 && bal(root.r) <= 0){ if(log) log.push({cas:'sağ-sağ', at:root.k}); return leftRotate(root, log); }
    if(b < -1 && bal(root.r) > 0){ if(log) log.push({cas:'sağ-sol', at:root.k}); root.r = rightRotate(root.r, log); return leftRotate(root, log); }
    return root;
  }
  function avlPre(n){ return n ? [n.k + '(' + n.h + ')'].concat(avlPre(n.l), avlPre(n.r)) : []; }
  function avlClone(n){ return n ? {k:n.k, h:n.h, l:avlClone(n.l), r:avlClone(n.r)} : null; }

  // ---------------- RED-BLACK (HAFTA9/main.c) ----------------
  // düğüm: {k, c:'r'|'b', l, r, p, ex}; external düğümler gerçek nesneler (ex:true, siyah)
  var RED = 'r', BLACK = 'b';
  function ext(p){ return {ex:true, c:BLACK, l:null, r:null, p:p}; }
  function rbTree(){ return {root:null}; }
  function lrot(T, x, log){
    var y = x.r; x.r = y.l; if(y.l) y.l.p = x; y.p = x.p;
    if(!x.p) T.root = y; else if(x === x.p.l) x.p.l = y; else x.p.r = y;
    y.l = x; x.p = y; if(log) log.push({rot:'sol', at:x.k, up:y.k});
  }
  function rrot(T, x, log){
    var y = x.l; x.l = y.r; if(y.r) y.r.p = x; y.p = x.p;
    if(!x.p) T.root = y; else if(x === x.p.l) x.p.l = y; else x.p.r = y;
    y.r = x; x.p = y; if(log) log.push({rot:'sağ', at:x.k, up:y.k});
  }
  function rbInsert(T, key, log){
    var x = {k:key, c:RED, l:null, r:null, p:null}, d, y;
    if(!T.root){ T.root = x; x.l = ext(x); x.r = ext(x); }
    else {
      d = T.root;
      while(!d.ex){ if(key < d.k) d = d.l; else if(key > d.k) d = d.r; else { if(log) log.push({dup:key}); return false; } }
      x.l = d; x.r = ext(x); x.p = d.p;            // bulunan external düğüm yeni düğümün solu olur
      if(d === d.p.l) d.p.l = x; else d.p.r = x;
      d.p = x;
    }
    while(x !== T.root && x.p.c === RED){
      if(x.p === x.p.p.l){
        y = x.p.p.r;
        if(y.c === RED){ if(log) log.push({cas:1, x:x.k, uncle:y.ex ? 'ex' : y.k}); x.p.c = BLACK; y.c = BLACK; x.p.p.c = RED; x = x.p.p; }
        else {
          if(x === x.p.r){ if(log) log.push({cas:2, x:x.k}); x = x.p; lrot(T, x, log); }
          if(log) log.push({cas:3, x:x.k}); x.p.c = BLACK; x.p.p.c = RED; rrot(T, x.p.p, log);
        }
      } else {
        y = x.p.p.l;
        if(y.c === RED){ if(log) log.push({cas:1, x:x.k, uncle:y.ex ? 'ex' : y.k}); x.p.c = BLACK; y.c = BLACK; x.p.p.c = RED; x = x.p.p; }
        else {
          if(x === x.p.l){ if(log) log.push({cas:2, x:x.k}); x = x.p; rrot(T, x, log); }
          if(log) log.push({cas:3, x:x.k}); x.p.c = BLACK; x.p.p.c = RED; lrot(T, x.p.p, log);
        }
      }
    }
    T.root.c = BLACK;
    return true;
  }
  function rbDelete(T, key, log){
    var z, y, x, w;
    if(!T.root) return false;
    z = T.root;
    while(!z.ex){ if(key < z.k) z = z.l; else if(key > z.k) z = z.r; else break; }
    if(z.ex) return false;
    if(z.l.ex || z.r.ex) y = z;
    else { y = z.r; while(!y.l.ex) y = y.l; }     // sağ alt ağacın en solu
    if(y === T.root && y.l.ex && y.r.ex){ T.root = null; return true; }
    x = !y.l.ex ? y.l : y.r;
    x.p = y.p;
    if(!y.p) T.root = x; else if(y === y.p.l) y.p.l = x; else y.p.r = x;
    if(y !== z){ if(log) log.push({copy:y.k, into:z.k}); z.k = y.k; }
    if(y.c === BLACK){
      while(x !== T.root && x.c === BLACK){
        if(x === x.p.l){
          w = x.p.r;
          if(w.c === RED){ if(log) log.push({dcas:1}); w.c = BLACK; x.p.c = RED; lrot(T, x.p, log); w = x.p.r; }
          if(w.l.c === BLACK && w.r.c === BLACK){ if(log) log.push({dcas:2}); w.c = RED; x = x.p; }
          else {
            if(w.r.c === BLACK){ if(log) log.push({dcas:3}); w.l.c = BLACK; w.c = RED; rrot(T, w, log); w = x.p.r; }
            if(log) log.push({dcas:4}); w.c = x.p.c; x.p.c = BLACK; w.r.c = BLACK; lrot(T, x.p, log); x = T.root;
          }
        } else {
          w = x.p.l;
          if(w.c === RED){ if(log) log.push({dcas:1}); w.c = BLACK; x.p.c = RED; rrot(T, x.p, log); w = x.p.l; }
          if(w.r.c === BLACK && w.l.c === BLACK){ if(log) log.push({dcas:2}); w.c = RED; x = x.p; }
          else {
            if(w.l.c === BLACK){ if(log) log.push({dcas:3}); w.r.c = BLACK; w.c = RED; lrot(T, w, log); w = x.p.l; }
            if(log) log.push({dcas:4}); w.c = x.p.c; x.p.c = BLACK; w.l.c = BLACK; rrot(T, x.p, log); x = T.root;
          }
        }
      }
      x.c = BLACK;
    }
    return true;
  }
  function rbPre(n){ if(!n) return []; if(n.ex) return ['ex']; return [n.k + n.c].concat(rbPre(n.l), rbPre(n.r)); }
  function rbCheck(T){                             // red_black_tree_mi: BST + renkler + siyah yükseklik
    if(!T.root) return {ok:true, bh:0};
    var ok = T.root.c === BLACK, bh = -1;
    (function w(n, lo, hi, b){
      if(n.ex){ if(bh < 0) bh = b; else if(bh !== b) ok = false; return; }
      if(n.k <= lo || n.k >= hi) ok = false;
      if(n.c === RED && (n.l.c === RED || n.r.c === RED)) ok = false;
      w(n.l, lo, n.k, b + (n.l.c === BLACK ? 1 : 0)); w(n.r, n.k, hi, b + (n.r.c === BLACK ? 1 : 0));
    })(T.root, -Infinity, Infinity, 1);
    return {ok:ok, bh:bh};
  }

  var API = {hash:hash, hashTable:hashTable, hashInsert:hashInsert, hashDelete:hashDelete, hashGrow:hashGrow,
             avlInsert:avlInsert, avlDelete:avlDelete, avlPre:avlPre, avlClone:avlClone, avlBal:bal,
             rbTree:rbTree, rbInsert:rbInsert, rbDelete:rbDelete, rbPre:rbPre, rbCheck:rbCheck};
  if(typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.VY_ALG = API;
})(this);
