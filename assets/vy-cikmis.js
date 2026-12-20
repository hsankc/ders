// Veri Yapıları: çıkmış sınavlar, soru soru. Her soruda metin, verilen kod, ipucu, çözüm adımları, cevap ve gerekiyorsa çizim var.
// soru: {n, p (puan), t (hafta görünümü), q (metin), qc (verilen kod), tip, st [adımlar], ac (cevap kodu), at (cevap metni),
//        draw (soru), solDraw (çözüm) [{cap, graph:komşulukListesi} | {cap, hash:[[...], ...]} | {cap, heap:[...]} | {cap, bst:[...]} | {cap, tree:[k, sol, sağ]}], anim, out (final konusu), subs [aynı alanlarla şıklar, fig soru çizimi, draw çözüm çizimi]}
(function(){
  var L = function(){ return Array.prototype.join.call(arguments, '\n'); };
  var LISTE = L('struct dugum{', '    int anahtar;', '    struct dugum *sonraki;', '};');
  var AGAC = L('struct dugum {', '    int anahtar;', '    struct dugum *sol, *sag;', '};');
  var AGAC_LINK = L('struct dugum {', '    int anahtar;', '    struct dugum *sol_link, *sag_link;', '};');
  var HASH = L('struct cell {', '    char *anahtar;', '    struct cell *next;', '};', 'struct table_node{', '    int count;', '    struct cell *header;', '};', 'struct hash_tablosu{', '    struct table_node *tablo_basi;', '    int tablo_uzunlugu;', '    int multiplier;', '};');
  var HASH_KOD = L(HASH, '',
    'unsigned int hash(char *s, int multiplier, int table_size){',
    '    unsigned int value = 0;',
    '    for(int i = 0; s[i] != \'\\0\'; i++)',
    '        value = (s[i] + multiplier * value) % table_size;',
    '    return value;',
    '}');
  var HEAP_KOD = L('struct dugum {', '    int anahtar;', '    struct dugum *parent, *sol_link, *sag_link;', '};',
    'struct heap {', '    struct dugum *kok, *en_son_eklenen;', '};', '',
    'void heap_insert(struct heap *heap, int key){');

  // Derste max-heap, soru bankasında min-heap kullanılıyor.
  function heapEkle(min){
    return {
      qc:HEAP_KOD,
      st:['Yeni düğümü ayır. Ağaç boşsa kök ve son düğüm aynı adresi gösterir.',
          'Son düğüm sağ çocuk olduğu sürece yukarı çık. Sol çocukta durursan önce ebeveynin sağ bağlantısına bak.',
          'Sağ bağlantı boşsa yeni düğümü oraya bağla. Doluysa sağ kardeşin alt ağacında en sola in. Köke kadar çıktıysan yeni seviyeye kökün en solundan başla.',
          'parent ve en_son_eklenen adreslerini güncelle. Düğümlerin yerleri sabit kalacak.',
          'Çocuğun anahtarı ebeveyninkinden ' + (min ? 'küçük' : 'büyük') + ' olduğu sürece anahtarları takas ederek yukarı çık.'],
      ac:L('void heap_insert(struct heap *heap, int key){',
        '    struct dugum *yeni = malloc(sizeof *yeni), *p, *q;',
        '    if(yeni == NULL) return;',
        '    yeni->anahtar = key;',
        '    yeni->sol_link = yeni->sag_link = yeni->parent = NULL;',
        '    if(heap->kok == NULL){',
        '        heap->kok = heap->en_son_eklenen = yeni;',
        '        return;',
        '    }',
        '    p = heap->en_son_eklenen;',
        '    while(p->parent && p == p->parent->sag_link) p = p->parent;',
        '    if(p->parent && p->parent->sag_link == NULL){',
        '        q = p->parent;',
        '        q->sag_link = yeni;',
        '    } else {',
        '        q = p->parent ? p->parent->sag_link : heap->kok;',
        '        while(q->sol_link) q = q->sol_link;',
        '        q->sol_link = yeni;',
        '    }',
        '    yeni->parent = q;',
        '    heap->en_son_eklenen = yeni;',
        '    p = yeni;',
        '    while(p->parent && p->anahtar ' + (min ? '<' : '>') + ' p->parent->anahtar){',
        '        int t = p->anahtar;',
        '        p->anahtar = p->parent->anahtar;',
        '        p->parent->anahtar = t;',
        '        p = p->parent;',
        '    }',
        '}'),
      at:'Örnek olarak 40, 20, 60, 10, 30 sırasıyla ekleniyor. Son düğüm 2. seviyenin soldan ikinci yerinde kalır. Ekleme O(log n) sürer. Ödev cevabında anahtara bakarak dal seçilmiş. Heap’te ilk boş yer ağacın şekline göre belirlenir.',
      solDraw:[{cap:min ? 'Min-heap' : 'Max-heap', heap:min ? [10,20,60,40,30] : [60,30,40,10,20]}],
      anim:min ? null : 'a-heap-ekle'
    };
  }
  function heapKontrol(min){
    return {
      qc:'bool heapmi(int A[], int last_index){',
      tip:'Her çocuğu kendi ebeveyniyle karşılaştır. Son indeks de diziye dahil.',
      st:['Kökün ebeveyni yok. Taramaya 1. indeksten başla.',
          'i indeksindeki çocuğun ebeveyni (i−1)/2 indeksindedir. Çocuk ebeveynden ' + (min ? 'küçükse' : 'büyükse') + ' false döndür.',
          'Hiçbir çift kuralı bozmadıysa true döndür. Boş ve tek elemanlı dizilerde döngüye girilmez.'],
      ac:L('#include <stdbool.h>', 'bool heapmi(int A[], int last_index){',
        '    for(int i = 1; i <= last_index; i++)',
        '        if(A[i] ' + (min ? '<' : '>') + ' A[(i-1)/2]) return false;',
        '    return true;', '}'),
      at:min ? '2, 4, 3, 5 geçerlidir. Son eleman 1 olursa 4 > 1 olduğu için kural bozulur.' : '9, 7, 8, 5 geçerlidir. Son eleman 8 olursa 7 < 8 olduğu için kural bozulur.',
      solDraw:[{cap:'Geçerli örnek', heap:min ? [2,4,3,5] : [9,7,8,5]}]
    };
  }
  var FINAL = 'Final konusu, vize kapsamında değil.';

  // ortak cevaplar
  var A_DENGE = 'Her düğümde sol ve sağ alt ağacın yükseklik farkı en fazla 1 ise ağaç dengelidir. (|h(sol) − h(sağ)| ≤ 1, her düğüm için.)';
  var A_BST_EKLE = 'O(h), h ağacın yüksekliği. Dengeli ağaçta O(log n), en kötü durumda (sıralı eklemeyle zincire dönmüş ağaçta) O(n).';
  var A_HEAPIFY_O = 'O(n).';
  var KARDES = L(
    'int iki_dugum_kardes_mi(struct dugum *kok, int anahtar1, int anahtar2){',
    '    int k = anahtar1 < anahtar2 ? anahtar1 : anahtar2;   // küçük',
    '    int b = anahtar1 < anahtar2 ? anahtar2 : anahtar1;   // büyük',
    '    while(kok != NULL){',
    '        if(b < kok->anahtar) kok = kok->sol;          // ikisi de solda',
    '        else if(k > kok->anahtar) kok = kok->sag;     // ikisi de sağda',
    '        else                                          // yollar ayrıldı: ortak ebeveyn ancak bu olabilir',
    '            return kok->sol != NULL && kok->sag != NULL &&',
    '                   kok->sol->anahtar == k && kok->sag->anahtar == b;',
    '    }',
    '    return 0;',
    '}');

  // Her satır bir düğümün çıkışlarını [hedef, ağırlık] biçiminde tutar.
  var YOLLAR = [[[1,2],[2,4],[3,6]], [[3,3]], [[0,1],[3,5],[4,2]], [], [[5,3]], [[3,1]]];
  var TARAMA = [[[1],[3]], [[3]], [[0],[4]], [[2],[6]], [[5]], [[3]], [[7],[8]], [], []];
  function donguGrafi(agirlik){
    return [
      {cap:'Sol graf', graph:[[[1,2],[3,6]], [[3,3]], [[0,1],[4,2]], [[2,5]], [[5,agirlik]], [[3,1]]]},
      {cap:'Sağ graf', graph:[[[1,2],[3,6]], [[3,3]], [[3,5],[4,2]], [], [], [[3,1],[4,3]]]}
    ];
  }

  // Aynı graf, farklı break sınırları. Her çağrı kendi şıklarını üretir.
  function matrisSorusu(sinir){
    var final = sinir === 3;
    return {n:'3', p:25, out:1, q:'Şekildeki yönlü graf için aşağıdaki matrisleri yazınız. Düğüm sırası 0–5, ∞ değeri MAXINT olsun.',
     draw:[{graph:YOLLAR}],
     note:final ? 'Fotoğrafta 0→2 ağırlığı seçilemiyor. 16 Ocak tarihli final cevabındaki ilk matriste bu ağırlık 4. Bütünlemeden farklı olarak k=2 turu da çalışır.' :
       'Deneme kâğıdı, kesik çizimde 5’i yalıtılmış varsayıyor. Bütünleme cevabındaki ilk matriste 2→4 (2), 4→5 (3) ve 5→3 (1) var. Burada o matris esas alındı.',
     subs:[
      {l:'a', p:5, q:'Ağırlıklı bitişiklik matrisini yazınız.',
       st:['Satır kaynak, sütun hedef düğümdür. İndeksleri 0’dan 5’e kadar sırala.', 'Köşegene 0, doğrudan kenar olmayan diğer hücrelere ∞ (MAXINT) yaz. Kenar olan hücreye ağırlığını koy.'],
       at:L('0 2 4 6 ∞ ∞','∞ 0 ∞ 3 ∞ ∞','1 ∞ 0 5 2 ∞','∞ ∞ ∞ 0 ∞ ∞','∞ ∞ ∞ ∞ 0 3','∞ ∞ ∞ 1 ∞ 0')},
      {l:'b', p:10, q:'d başlangıçta bitişiklik matrisi ve n = 6 ise kod çalıştıktan sonra d ne olur?',
       qc:L('for(k = 0; k < n; k++){', '    if(k == ' + sinir + ') break;', '    for(i = 0; i < n; i++){',
         '        if(d[i][k] == MAXINT) continue;', '        for(j = 0; j < n; j++){',
         '            if(d[k][j] == MAXINT) continue;', '            newdist = d[i][k] + d[k][j];',
         '            if(newdist < d[i][j]) d[i][j] = newdist;', '        }', '    }', '}'),
       st:['k=0 iken 2→0→1 yolunun maliyeti 1+2=3 olur. d[2][1] artık 3.', 'k=1 iken 0→1→3 yolu 2+3=5 tutar. d[0][3] değeri 6’dan 5’e iner.',
           final ? 'k=2 iken 0→2→4 yolu 4+2=6 tutar. k=3 başında dur. Henüz 4 üzerinden 5’e geçilmedi.' : 'k=2 turuna girmeden break çalışır.'],
       at:L(final ? '0 2 4 5 6 ∞' : '0 2 4 5 ∞ ∞','∞ 0 ∞ 3 ∞ ∞','1 3 0 5 2 ∞','∞ ∞ ∞ 0 ∞ ∞','∞ ∞ ∞ ∞ 0 3','∞ ∞ ∞ 1 ∞ 0')},
      {l:'c', p:10, q:'if(k == ' + sinir + ') break; satırı silinirse son d matrisi ne olur?',
       st:['İlk iki tur b şıkkıyla aynı. k=2 için 0→2→4 maliyeti 4+2=6 olur.', '3’ten çıkan kenar yok. k=4 için 0→4→5 maliyeti 6+3=9 ve 2→4→5 maliyeti 2+3=5 olur.', 'k=5 için 4→5→3 yolu 3+1=4 tutar. Floyd–Warshall artık tüm ara düğümleri denedi.'],
       at:L('0 2 4 5 6 9','∞ 0 ∞ 3 ∞ ∞','1 3 0 5 2 5','∞ ∞ ∞ 0 ∞ ∞','∞ ∞ ∞ 4 0 3','∞ ∞ ∞ 1 ∞ 0')}]};
  }

  // Aynı sorunun farklı sınavlardaki cevapları ayrı kaydedilir.
  var EN_BUYUK_SIL = {n:'2', p:20, t:'h5', q:'İkili arama ağacının düğüm tanımlaması aşağıda verilmektedir. Buna göre ikili arama ağacında en büyük anahtara sahip düğümü silen ve tanımlaması aşağıda verilen fonksiyonu yazınız.',
     qc: AGAC + '\n\nvoid en_buyuk_anahtara_sahip_dugumu_sil(struct dugum **kok){',
     tip:'En büyük anahtar en sağdaki düğümde. O düğümün sağ çocuğu olamaz; sadece sol alt ağacı olabilir.',
     st:['Ağaç boşsa çık.', 'a ile en sağa in, b ebeveyni tutsun.', 'En büyük kökün kendisiyse (b NULL): *kok = a->sol.', 'Değilse b->sag = a->sol.', 'free(a).'],
     ac: L('void en_buyuk_anahtara_sahip_dugumu_sil(struct dugum **kok){',
       '    struct dugum *a, *b = NULL;',
       '    if(*kok == NULL) return;',
       '    a = *kok;',
       '    while(a->sag != NULL){ b = a; a = a->sag; }   // en sağdaki = en büyük',
       '    if(b == NULL) *kok = a->sol;                   // en büyük kökmüş',
       '    else b->sag = a->sol;                          // sağı yok; solunu ebeveyne bağla',
       '    free(a);',
       '}'),
     at:'Hocanın Hafta 5 main.c\'sindeki en_sondaki_dugumu_sil fonksiyonu bunun aynısı.', anim:'a-bst-max'};
  var DENGELI_AGACLAR = {l:'a', p:5, t:'h8', q:'Derste gördüğümüz dengeli ikili arama ağaçlarının isimlerini yazınız.', st:['Biri alt ağaç yüksekliklerini, diğeri düğüm renklerini kullanarak dengeyi korur.'], at:'AVL ve kırmızı-siyah (Red-Black) ağaçlar.'};
  var AVL_80_40_50 = {t:'h8', q:'Boş bir AVL ağacına 80, 40, 50, 60, 70 sırasıyla ekleniyor. Son şekli çiziniz.',
       st:['80 kök, 40 sol çocuk olur. 50, 40’ın sağına gelir. 40’ı sola, 80’i sağa döndür.', '60, 80’in soluna ve 70, 60’ın sağına gelir. Bu kez 60’ı sola, 80’i sağa döndür.'],
       at:'Preorder sırası 50 40 70 60 80 olur.', draw:[{cap:'50 eklendikten sonra',bst:[50,40,80]}, {cap:'60 eklendikten sonra',bst:[50,40,80,60]}, {cap:'Son AVL',bst:[50,40,70,60,80],h:1}]};

  var EX = [
  {id:'f2526', kind:'Final', title:'Final 2025-2026', date:'31/12/2025', dur:90,
   intro:'Güz dönemi · Prof. Dr. İsmail Kadayıf. Deneme kâğıdında tarih boş bırakılmış. Soru bankasında 31 Aralık 2025 yazıyor.',
   qs:[
    {n:'1', p:25, t:'h7', q:'Hash tablosu ve liste düğüm tanımlamaları aşağıda verilmektedir. Buna göre parametre olarak verilen hash tablosundaki düğümlerden tek bir bağlantılı liste oluşturan ve tanımlaması aşağıda verilen fonksiyonu yazınız. Not: Hiçbir malloc işlemi yapılmayacak ve hash tablosundaki düğümler dışında ayrılmış tüm bellek bölgeleri heap’e geri verilecektir.',
     qc:L('struct dugum {', '    char *key;', '    struct dugum *next;', '};',
          'struct table_node {', '    int count;', '    struct dugum *header;', '};',
          'struct hash_tablosu {', '    struct table_node *tablo_basi;', '    int tablo_uzunlugu;', '    int multiplier;', '};', '',
          'void hash_tablosundaki_dugumlerden_liste_olustur(',
          '    struct hash_tablosu **htable, struct dugum **liste_basi){'),
     tip:'Boş bir listede ilk düğümün adresi nereye yazılır? Dolu bir listede sıradaki zincirin adresi nereye yazılır?',
     st:['Çıktıyı boş listeyle başlat. Her kovadaki header zaten bir zincirin başını gösteriyor. Düğümleri kopyalamadan bu zincirleri kova sırasıyla birleştirebilirsin.',
         'bag, sıradaki zinciri bağlayacağın işaretçinin adresini tutsun. Başlangıçta bu adres liste_basi. Boş kova görünce hiçbir bağlantıyı değiştirme.',
         'Dolu kovada *bag = ilk ile zinciri ekle. Yeni eklenen zincirin sonuna kadar ilerle. Artık bag son düğümün next alanını gösterir ve *bag yine NULL olur.',
         'Örneğin ilk kova A → B ise bag, B’nin next alanına gelir. Aradaki boş kovayı atlayıp C → D zincirini buraya bağla. D’nin next alanı NULL kalır.',
         'Son kovadan sonra önce kova dizisini, ardından tabloyu serbest bırak. *htable = NULL ile çağıranın eski adrese erişmesini önle. Düğümler ve key dizeleri artık listenin parçası.'],
     ac:L('    struct hash_tablosu *h = *htable;',
          '    struct dugum **bag = liste_basi;',
          '    *liste_basi = NULL;',
          '    if(h == NULL) return;', '',
          '    for(int i = 0; i < h->tablo_uzunlugu; ++i){',
          '        struct dugum *ilk = h->tablo_basi[i].header;',
          '        if(ilk == NULL) continue;',
          '        *bag = ilk;',
          '        while(*bag != NULL)',
          '            bag = &(*bag)->next;',
          '    }',
          '    free(h->tablo_basi);',
          '    free(h);',
          '    *htable = NULL;', '}'),
     at:'Sonuç A → B → C → D → NULL. Tüm kovalar boşsa sonuç NULL olur. Her düğüm bir kez geçildiği için m kova ve n düğümde süre O(m + n), ek alan O(1). Sık hata, her zincir için baştan yürümek veya tabloyu önce silip sonra tablo_basi alanını okumaktır.',
     solDraw:[{cap:'Birleştirmeden önce üç kova',hash:[['A','B'],[],['C','D']]}]},
    {n:'2', p:25, out:1, q:'Derste gördüğümüz Kruskal Minimum Spanning Tree algoritmasına yönelik tanımlamalar aşağıda verilmektedir. Kruskal algoritmasının Kruskal(int (*)[TEST_SIZE], struct Edge **, int *, struct Subset **) şeklinde tanımlandığını düşünelim. Buradaki ilk parametre ilgili grafın bitişiklik matrisini, TEST_SIZE ise graftaki düğüm sayısını temsil etmektedir. Geri kalan parametreler algoritma tarafından hesaplanan değerleri temsil edip, bunlar sırasıyla hesaplanan minimum spanning tree’deki kenarları, bu kenarların sayısını ve her bir düğüm (vertex) için (parent, rank) bilgisini tutmaktadır. Kruskal algoritmasının uygulanması sonucu tek bir spanning tree elde edildiği (verilen grafın bağlantılı olduğu) kabul edilmektedir. Bu verilenlere göre tanımlaması aşağıdaki gibi olan ve minimum spanning tree’de verilen iki düğümün (vertex) arasındaki en kısa yol üzerindeki düğümlerin sayısını bulan (başlangıç ve bitiş düğümleri de dahil) fonksiyonun geri kalan kısmını yazınız. Not: Ekstra bir fonksiyon yazılmayacaktır.',
     qc:L('struct Edge { int source, destination, weight; };',
          'struct GraphKruskal {', '    int VerticesCount, EdgesCount;', '    struct Edge *Edge;', '};',
          'struct Subset { int parent, rank; };',
          'void Kruskal(int (*)[TEST_SIZE], struct Edge **, int *, struct Subset **);', '',
          'int min_spanning_treedeki_iki_dugum_arasindaki_enkisa_yolun_uzunlugu(',
          '    struct GraphKruskal g, int dugum1, int dugum2){',
          '    struct Edge *result;',
          '    struct Subset *subsets;',
          '    int result_size, adjlist[TEST_SIZE][TEST_SIZE];',
          '    initialize_adjacency_matrix(g, adjlist, 1);',
          '    Kruskal(adjlist, &result, &result_size, &subsets);'),
     tip:'Bir ağaçta iki düğüm arasında kaç basit yol vardır? Kruskal’ın hangi çıktısı bu yolun gerçek kenarlarını saklar?',
     st:['Kruskal’ın seçtiği kenarlar result dizisinde. adjlist içinde ağaca alınmayan kestirmeler de var. subsets içindeki parent ise bileşen temsilcisini bulmaya yarar ve gerçek bir ağaç kenarını göstermek zorunda değildir.',
         'Ağaç bağlantılı ve çevrimsiz olduğundan iki düğüm arasında tek basit yol vardır. Ağırlıklar ağacı seçerken kullanıldı. Şimdi bu yolun düğümlerini genişlik öncelikli aramayla (BFS) say.',
         'say dizisinde 0 henüz görülmedi anlamına gelsin. Başlangıcı kuyruğa koyarken say değerini 1 yap. Böylece başlangıç ve hedef aynıysa cevap hemen 1 olur.',
         'Kuyruktan u’yu al. Her kenarın iki ucuna da bak. u hangi uçtaysa öteki uç komşu v’dir. İlk kez gördüğün v için say[v] = say[u] + 1 yazıp kuyruğa ekle. Böylece hiçbir düğüm iki kez kuyruğa girmez.',
         'Örnekte 0’dan başlarsan 1’e ulaştığında sayaç 2, 3’e ulaştığında 3 olur. 2 ve 4 aynı seviyededir. 2’yi de ziyaret etmiş olsan bile 4’e giden yolda 2 yoktur.'],
     ac:L('    int kuyruk[TEST_SIZE], say[TEST_SIZE] = {0};',
          '    int bas = 0, son = 0;',
          '    say[dugum1] = 1;',
          '    kuyruk[son++] = dugum1;',
          '    while(bas < son){',
          '        int u = kuyruk[bas++];',
          '        if(u == dugum2) break;',
          '        for(int i = 0; i < result_size; ++i){',
          '            int v;',
          '            if(result[i].source == u)',
          '                v = result[i].destination;',
          '            else if(result[i].destination == u)',
          '                v = result[i].source;',
          '            else continue;',
          '            if(say[v] != 0) continue;',
          '            say[v] = say[u] + 1;',
          '            kuyruk[son++] = v;',
          '        }',
          '    }',
          '    free(result);',
          '    free(subsets);',
          '    return say[dugum2];', '}'),
     at:'0 → 1 → 3 → 4 yolunda 3 kenar ve 4 düğüm var. Sık hata, ağırlıkları toplamak veya ziyaret edilen tüm düğümleri saymaktır. Kruskal’dan sonraki tarama en fazla n kez n−1 kenarı inceler. Süre O(n²), ek alan O(n). Düğümler 0 ile TEST_SIZE−1 arasında numaralı. Kruskal’ın iki çıktı dizisini dinamik ayırdığı ve çağıranın serbest bırakacağı varsayıldı.',
     solDraw:[{cap:'Örnek MST · 0 ile 4 arasında 4 düğüm', tree:[1,[0],[3,[2],[4]]], marked:[0,1,3,4]}]},
    {n:'3', p:25, t:'h8', q:'Aşağıdaki soruları cevaplayınız.', subs:[
      {l:'a', p:5, out:1, q:'Derste gördüğümüz Minimum Spanning Tree algoritmalarının isimlerini yazınız.',
       st:['Prim bir düğümden başlar ve ağaca dışarıdan bir düğüm bağlayan en ucuz kenarı seçer.', 'Kruskal kenarları ağırlık sırasıyla inceler ve farklı bileşenleri birleştirir. Dijkstra ise tek kaynaktan en kısa yolları bulur.'], at:'Prim ve Kruskal.'},
      {l:'b', p:5, out:1, q:'n düğüme sahip bir bitişik (connected) grafa ait minimum spanning tree’deki düğüm sayısı ne olur?',
       st:['Kapsayan ağaç, grafın her düğümünü içerir.', 'Örneğin 5 düğümü çevrim oluşturmadan bağlamak için 4 kenar gerekir. Bu işlemde 5 düğüm de korunur.'], at:'n düğüm. Sık karıştırılan n−1 değeri kenar sayısıdır.'},
      {l:'c', p:5, out:1, q:'Graflarda depth_first_search ile breadth_first_search algoritmalarını kullandıkları veri yapısı açısından tek bir cümle ile kıyaslayınız.',
       st:['DFS son açılan dala önce iner. Özyinelemeli sürümde bu işi çağrı yığını yapar.', 'BFS düğümleri keşif sırasına göre işler ve bir seviyeyi bitirip diğerine geçer.'], at:'DFS yığın (LIFO), BFS kuyruk (FIFO) kullanır.'},
      {l:'d', p:10, t:'h8', q:'Başlangıçta boş olan bir AVL ağacına anahtar değerleri sırasıyla 50, 40, 30, 80 ve 70 olan düğümler ekleniyor. Eklemeler sonucu oluşan AVL ağacının şeklini çiziniz.',
       tip:'Her eklemeden sonra yeni düğümden köke doğru çık. İlk dengesiz atada hangi iki yöne indiğini belirle.',
       st:['50 kök olur. 40’ı soluna, 30’u da 40’ın soluna yerleştir. 50’de sol-sol (LL) dengesizliği oluşur. 50’yi sağa döndürünce kök 40 olur.',
           '80’i 40’ın sağına, ardından 50’nin sağına ilerleyerek ekle. Henüz hiçbir yükseklik farkı 1’i aşmaz.',
           '70, 50’den büyük ve 80’den küçük olduğu için 80’in soluna gelir. Yukarı çıkarken ilk dengesiz düğüm 50’dir. Yol sağ-sol (RL) olduğu için tek döndürme yetmez.',
           'Önce 80’i sağa döndür. 70, 50’nin sağ çocuğu olur. Sonra 50’yi sola döndür. 70, 40’ın sağına yerleşir.'],
       at:'Kök 40, sol çocuk 30, sağ çocuk 70. 70’in çocukları 50 ve 80. Inorder sırası 30, 40, 50, 70, 80 ve kökün alt ağaç yükseklik farkı 1.',
       draw:[{cap:'30’dan sonra · LL düzeltildi',bst:[40,30,50]}, {cap:'70 eklenince · RL',bst:[40,30,50,80,70]}, {cap:'İki döndürmeden sonra',bst:[40,30,70,50,80],h:1}]}]},
    {n:'4', p:25, t:'h8', q:'Aşağıdaki soruları cevaplayınız.', subs:[
      {l:'a', p:5, t:'h8', q:'AVL, dengeli ikili arama ağacı mıdır? Cevabınızı Evet ya da Hayır şeklinde yazınız.',
       st:['AVL, ikili arama ağacının anahtar sıralamasını korur.', 'Her düğümde sol ve sağ alt ağaç yüksekliklerinin farkı en fazla 1 olur. Ekleme ve silme sonrası gerekirse döndürme yapılır.'], at:'Evet.'},
      {l:'b', p:5, t:'h8', q:'AVL ağacında arama işleminin karmaşıklığını O notasyonunda yazınız.',
       st:['Her karşılaştırmada ya aradığın anahtarı bulursun ya da yalnızca bir alt ağaca inersin.', 'En uzun arama yolu ağacın yüksekliği kadardır. AVL dengesi yüksekliği O(log n) ile sınırlar.'], at:'En kötü durumda O(log n).'},
      {l:'c', p:5, t:'h8', q:'Dengeli ikili arama ağacında farklı iki yaprak düğümden kök düğüme olan yolların uzunlukları farkı en fazla 1’dir, ifadesinin doğru olup olmadığını Evet ya da Hayır şeklinde cevaplayınız.',
       st:['Dengeyi her düğümde iki alt ağacın yüksekliklerini karşılaştırarak denetle. Yükseklik o taraftaki en uzun yolu ölçer.', 'Aşağıdaki örnekte kökün sol alt ağacının yüksekliği 4, sağınki 3. Diğer düğümlerde de fark en fazla 1.', '1 → 2 → 3 → 5 → 8 yolu 4 kenar, 9 → 10 → 8 yolu 2 kenar içerir. Fark 2 olduğundan bu tek örnek iddiayı çürütür.'],
       at:'Hayır. AVL’de iki yaprağın derinliği birden fazla seviye farklı olabilir.',
       draw:[{cap:'Dengeli ağaçta 1 ve 9 yapraklarının derinlik farkı 2',bst:[8,5,10,3,7,9,11,2,4,6,12,1],h:1,marked:[1,9]}]},
      {l:'d', p:5, out:1, q:'Derste gördüğümüz floyd_warshall algoritmasının çalışma zamanı karmaşıklığını O notasyonunda yazınız. Not: Graftaki düğüm sayısını n olarak kabul ediniz.',
       st:['Her ara düğüm k için tüm başlangıç ve bitiş çiftleri (i, j) incelenir.', 'n ara düğüm × n² çift için sabit maliyetli uzaklık karşılaştırması yapılır. O(n²) ise matrisin kapladığı alandır.'], at:'O(n³).'},
      {l:'e', p:5, out:1, q:'Minimum spanning tree kavramı aksi belirtilmedikçe yönsüz graflar için tanımlıdır, ifadesini Doğru ya da Yanlış şeklinde cevaplayınız.',
       st:['Klasik MST probleminde kenar iki ucu birbirine bağlar ve iki yönde de kullanılabilir.', 'Yönlü bir grafta belirli bir kökten tüm düğümlere ulaşma şartı farklı bir problem tanımlar.'], at:'Doğru.'}]}
   ]},

  {id:'v2425', kind:'Vize', title:'Vize 2024-2025', date:'15/11/2024', dur:90, pdf:'vize-2024-2025.pdf',
   qs:[
    {n:'1', p:25, t:'h3', q:'Bağlantılı liste için düğüm tanımlaması aşağıda verilmektedir. Buna göre listenin en sonundaki düğüm ile en baştaki düğümü yer değiştiren (listenin başındaki düğüm listenin sonunda, listenin sonundaki düğüm ise listenin başında olacak şekilde) ve tanımlaması aşağıdaki gibi olan fonksiyonu yazınız.',
     qc: LISTE + '\n\nvoid en_sondaki_dugumu_sil(struct dugum **liste_basi){',
     note:'Kâğıtta fonksiyonun adı yanlışlıkla en_sondaki_dugumu_sil kalmış (bir önceki yılın sorusundan). İstenen iş yer değiştirme.',
     tip:'Değerleri değil düğümleri taşı. Son düğümü ve onun bir öncesini bul. Boş, tek düğümlü ve iki düğümlü listeyi ayrı düşün.',
     st:['0 ya da 1 düğüm varsa yapılacak bir şey yok, çık.', 'ilk = *liste_basi. son\'a kadar yürü; once hep son\'un bir öncesini tutsun.', 'Sadece iki düğüm varsa (once == ilk): son->sonraki = ilk.', 'Daha fazla düğüm varsa: son->sonraki = ilk->sonraki (son, ilk\'in yerine geçer) ve once->sonraki = ilk (ilk sona geçer).', 'ilk->sonraki = NULL ve *liste_basi = son.'],
     ac: L('void en_sondaki_dugumu_sil(struct dugum **liste_basi){   // aslında: ilk ve sonu yer değiştir',
       '    struct dugum *ilk, *son, *once = NULL;',
       '    if(*liste_basi == NULL || (*liste_basi)->sonraki == NULL) return;  // 0 veya 1 düğüm',
       '    ilk = *liste_basi;',
       '    son = ilk;',
       '    while(son->sonraki != NULL){ once = son; son = son->sonraki; }',
       '    if(once == ilk){                 // sadece 2 düğüm',
       '        son->sonraki = ilk;',
       '    } else {',
       '        son->sonraki = ilk->sonraki; // son, ilk\'in yerine geçer',
       '        once->sonraki = ilk;         // ilk, sona geçer',
       '    }',
       '    ilk->sonraki = NULL;',
       '    *liste_basi = son;',
       '}'),
     at:'Örnek: 1→2→3→4 olur 4→2→3→1. İki düğümlü durumu ayrı ele almazsan son→ilk→son döngüsü oluşur ve liste sonsuza kadar döner.'},
    {n:'2', p:25, t:'h5', q:'İkili arama ağacının düğüm tanımlaması aşağıda verilmektedir. Buna göre anahtarları verilen iki düğüm arasında kardeş ilişkisi olup olmadığını belirleyen ve tanımlaması aşağıda verilen fonksiyonu yazınız. Eğer ilgili düğümler birbirinin kardeşi ise fonksiyon geriye 1, aksi durumda 0 döndürmelidir.',
     qc: AGAC + '\n\nint iki_dugum_kardes_mi(struct dugum *kok, int anahtar1, int anahtar2){',
     tip:'Kardeşler aynı ebeveynin sol ve sağ çocuğudur. BST\'de küçük olan solda, büyük olan sağda olmak zorunda. İkisinin yolunun ayrıldığı düğüm, ortak ebeveyn olabilecek tek düğüm.',
     st:['Anahtarları küçük (k) ve büyük (b) diye sırala.', 'Kökten in: b bile düğümden küçükse ikisi de solda, sola git; k bile büyükse ikisi de sağda, sağa git.', 'Yollar ayrıldığında o düğümün sol çocuğu k ve sağ çocuğu b mi diye bak; öyleyse 1.', 'Ağaçtan düşersen 0.'],
     ac: KARDES,
     at:'O(h). BST özelliğini kullanmadan her düğümde (sol, sağ) çiftine bakan özyinelemeli çözüm de doğru kabul edilir.'},
    {n:'3', t:'h1', q:'Aşağıdaki soruları cevaplayınız.', subs:[
      {l:'a', p:5, t:'h5', q:'Dengeli ikili arama ağacı nedir, tek bir cümleyle ifade ediniz.', at:'Her düğümde sol ve sağ alt ağaçlarının yükseklik farkı en fazla 1 olan ikili arama ağacıdır.'},
      {l:'b', p:5, t:'h6', q:'Heap veri yapısı dengeli ikili arama ağacı mıdır? Evet ya da Hayır şeklinde cevaplayınız.', at:'Hayır. Heap dengeli (tam) bir ikili ağaçtır ama arama ağacı değildir: max heap\'te ebeveyn çocuklarından büyüktür, sol < kök < sağ sıralaması yoktur.'},
      {l:'c', p:5, q:'C programlama dilinde bir dizinin ismi ne anlama gelir, sadece bir cümle ile ifade ediniz.', at:'Dizinin ismi, dizinin ilk elemanının adresini tutan sabit bir işaretçidir.'},
      {l:'d', p:5, q:'int dizi[]={1,2,3,4,5,6}; tanımlamasına göre "dizi=dizi+1" ifadesinin doğru bir ifade olup olmadığının nedenini tek bir cümle ile ifade ediniz.', at:'Doğru değil: dizi ismi sabit (değiştirilemez) bir işaretçi olduğu için ona atama yapılamaz, derleyici hata verir. (int *p = dizi; p = p + 1; yazılabilir.)'},
      {l:'e', p:5, q:'Dizi elemanlarının tiplerinin aynı olmasının sebebini tek bir cümle ile açıklayınız.', at:'Elemanlar bellekte ardışık durur ve i. elemanın adresi taban + i · eleman_boyutu ile hesaplanır; bu hesabın çalışması için her elemanın aynı boyutta, yani aynı tipte olması gerekir.'}]},
    {n:'4', t:'h6', q:'Aşağıdaki soruları cevaplayınız.', subs:[
      {l:'a', p:5, t:'h5', q:'İkili arama ağacında düğüm ekleme işleminin karmaşıklığını O notasyonunda ifade ediniz.', at:A_BST_EKLE},
      {l:'b', p:5, t:'h5', q:'preorder sırada çıktısı verilen bir ikili arama ağacı çizilebilir mi? Cevabınızı Evet ya da Hayır şeklinde belirtiniz.', at:'Evet. Anahtarları preorder sırasıyla teker teker boş bir BST\'ye eklersen aynı ağaç oluşur (ilk eleman kök, ondan küçükler solda, büyükler sağda).'},
      {l:'c', p:5, q:'heapify algoritmasının karmaşıklığını O notasyonunda ifade ediniz.', at:A_HEAPIFY_O},
      {l:'d', p:10, q:'Elemanları {20, 5, 42, 80, 65, 70, 88, 12, 6, 4, 33, 90, 27} olan bir diziye heapify algoritmasını uyguladığımızda elde edilen heap\'in son hâlini ikili ağaç şeklinde çiziniz.',
       st:['n = 13, son iç düğüm 13/2 − 1 = 5. buble_down sırası: i = 5, 4, 3, 2, 1, 0.', 'i=5: 70\'in çocukları 90 ve 27; 90 büyük, yer değiştir. i=4: 65 > 4 ve 33, kalır. i=3: 80 > 12 ve 6, kalır.', 'i=2: 42\'nin çocukları 90 ve 88; 90 ile yer değiştir. Aşağıda 42 < 70, bir kez daha yer değiştir.', 'i=1: 5\'in çocukları 80 ve 65; 80 ile yer değiştir. Aşağıda 5 < 12, yer değiştir.', 'i=0: 20\'nin çocukları 80 ve 90; 90 ile yer değiştir. Aşağıda 20 < 88, yer değiştir; 20 yaprağa indi, dur.'],
       at:'Dizi: 90 80 88 12 65 70 20 5 6 4 33 42 27', draw:[{heap:[90,80,88,12,65,70,20,5,6,4,33,42,27]}], anim:'a-heapify'}]}
   ]},

  {id:'v2324', kind:'Vize', title:'Vize 2023-2024', date:'23/11/2023', dur:90, pdf:'vize-2023-2024.pdf',
   qs:[
    {n:'1', p:20, t:'h3', q:'Bağlantılı liste için düğüm tanımlaması aşağıda verilmektedir. Buna göre listenin en sonundaki düğümü silen ve tanımlaması aşağıda verilen fonksiyonu yazınız.',
     qc: LISTE + '\n\nvoid en_sondaki_dugumu_sil(struct dugum **liste_basi){',
     tip:'Son düğümü silmek için bir öncekine ulaşman lazım (onun sonraki\'si NULL olacak). Üç durum: boş liste, tek düğüm, çok düğüm.',
     st:['Liste boşsa çık.', 'a ile son düğüme kadar yürü; once bir öncekini tutsun.', 'once NULL kaldıysa tek düğüm vardı: *liste_basi = NULL.', 'Değilse once->sonraki = NULL.', 'free(a).'],
     ac: L('void en_sondaki_dugumu_sil(struct dugum **liste_basi){',
       '    struct dugum *a, *once = NULL;',
       '    if(*liste_basi == NULL) return;              // boş liste',
       '    a = *liste_basi;',
       '    while(a->sonraki != NULL){ once = a; a = a->sonraki; }',
       '    if(once == NULL) *liste_basi = NULL;         // tek düğüm vardı',
       '    else once->sonraki = NULL;',
       '    free(a);',
       '}'),
     at:'Puanı genelde tek düğüm durumu götürüyor: once NULL kalır ve liste başı da NULL yapılmalı.', anim:'a-sondaki'},
    EN_BUYUK_SIL,
    {n:'3', p:20, t:'h2', q:'main fonksiyonundan aşağıdaki gibi çağrılabilen, kare matrisi birim matrise dönüştüren ve tanımlaması aşağıda verilen fonksiyonu yazınız.',
     qc: L('main(){', '    int matris[][5]={{0,1,2,3,4},{5,6,7,8,9},{0,1,2,3,4},{5,6,7,8,9},{0,1,2,3,4}};', '    birim_matrise_donustur(&matris[0][0],5);', '', '    // matrisin birim matrisine dönüşmüş hali', '    // matris[][5]={{1,0,0,0,0},{0,1,0,0,0},{0,0,1,0,0},{0,0,0,1,0},{0,0,0,0,1}};', '}', '', 'void birim_matrise_donustur(int *dizi, int satir_sayisi){'),
     tip:'Matris int* olarak geliyor: 2B dizi bellekte satır satır durur, [i][j] elemanı dizi + i·sütun + j adresindedir. Kare olduğu için sütun = satır sayısı.',
     st:['i ve j ile bütün elemanları gez.', 'i == j (köşegen) ise 1, değilse 0 yaz.', 'Adres: *(dizi + i*satir_sayisi + j).'],
     ac: L('void birim_matrise_donustur(int *dizi, int satir_sayisi){',
       '    int i, j;',
       '    for(i = 0; i < satir_sayisi; i++)',
       '        for(j = 0; j < satir_sayisi; j++)',
       '            *(dizi + i*satir_sayisi + j) = (i == j) ? 1 : 0;   // köşegen 1, gerisi 0',
       '}')},
    {n:'4', t:'h5', q:'Aşağıdaki soruları cevaplayınız.', subs:[
      {l:'a', p:5, q:'Dengeli ikili ağaç ne demektir, bir cümle ile ifade ediniz.', at:A_DENGE},
      {l:'b', p:5, q:'İkili arama ağacında düğüm ekleme işleminin karmaşıklığını O notasyonunda ifade ediniz.', at:A_BST_EKLE},
      {l:'c', p:5, q:'inorder sırada çıktısı verilen bir ikili arama ağacı çizilebilir mi? Cevabınızı evet veya hayır şeklinde belirtiniz.', at:'Hayır. BST\'nin inorder çıktısı her zaman küçükten büyüğe sıralıdır; aynı sıralı diziyi veren birçok farklı ağaç vardır, hangisi olduğu bilinemez.'},
      {l:'d', p:5, t:'h6', q:'heapSort algoritmasının karmaşıklığını O notasyonunda ifade ediniz.', at:'O(n log n): heapify O(n), sonra n − 1 kez delete_max, her biri O(log n).'},
      {l:'e', p:5, t:'h6', q:'Elemanları {20, 30, 5, 42, 80, 70, 3, 12, 6, 4, 33} olan bir diziye heapify algoritmasını uyguladığımızda elde edilen dizinin gösterimini ikili ağaç şeklinde çiziniz.',
       st:['n = 11, son iç düğüm 4. Sıra: i = 4, 3, 2, 1, 0.', 'i=4: 80 > 4 ve 33, kalır. i=3: 42 > 12 ve 6, kalır. i=2: 5 < 70 → yer değiştir.', 'i=1: 30 < 80 → yer değiştir; aşağıda 30 < 33 → yer değiştir.', 'i=0: 20 < 80 → yer değiştir; 20 < 42 → yer değiştir; 20 > 12 ve 6, dur.'],
       at:'Dizi: 80 42 70 20 33 5 3 12 6 4 30', draw:[{heap:[80,42,70,20,33,5,3,12,6,4,30]}], anim:'a-heapify'},
      {l:'f', p:5, t:'h1', q:'int dizi[5][6][7]; tanımlamasına göre &dizi ifadesinin tipini yazınız.', at:'int (*)[5][6][7]: dizinin tamamını gösteren işaretçi.'},
      {l:'g', p:5, t:'h1', q:'*(dizi + 3) + 2 ifadesinin tipini yazınız.', at:'int (*)[7]. dizi, int (*)[6][7] gibi davranır; *(dizi+3) 3. katman olan int[6][7] dizisidir ve ilk satırını gösteren int (*)[7]\'ye dönüşür; +2 o katmanın 2. satırını gösterir.'},
      {l:'h', p:5, t:'h1', q:'dizi[1][4] ifadesinin tipini yazınız.', at:'int[7]: 7 elemanlı bir satır. İfadelerde ilk elemanının adresine, yani int*\'a dönüşür.'}]}
   ]},

  {id:'v2223', kind:'Vize', title:'Vize 2022-2023', date:'05/12/2022', dur:90, pdf:'vize-2022-2023.pdf',
   qs:[
    {n:'1', p:25, t:'h3', q:'İki liste çift işaretçi (pointer) olarak parametre veriliyor; liste1\'de sayılardan oluşan bir liste var. Bu listedeki çift sayıları liste1\'de, tek sayıları liste2\'de bırakacak şekilde ayıran fonksiyonu yazınız.',
     note:'Bu sorunun kâğıt fotoğrafı yok; metin "2022 vize özeti" dosyasından alındı. Yeni malloc yapmadan, var olan düğümleri taşıyarak çöz.',
     qc: LISTE + '\n\nvoid cift_tek_ayir(struct dugum **liste1, struct dugum **liste2){',
     tip:'Listeyi baştan gezerken her düğümü kopar ve ya liste1\'in ya liste2\'nin başına ekle. Düğümü koparmadan önce sıradakini kaydet.',
     st:['d = *liste1 ile eski listeyi tut, iki listeyi de NULL yap.', 'Her turda a = d; d = d->sonraki (önce sıradakini kaydet).', 'a->anahtar çiftse liste1\'in başına, tekse liste2\'nin başına ekle.'],
     ac: L('void cift_tek_ayir(struct dugum **liste1, struct dugum **liste2){',
       '    struct dugum *d = *liste1, *a;',
       '    *liste1 = NULL;',
       '    *liste2 = NULL;',
       '    while(d != NULL){',
       '        a = d;',
       '        d = d->sonraki;                    // önce sıradakini kaydet',
       '        if(a->anahtar % 2 == 0){ a->sonraki = *liste1; *liste1 = a; }',
       '        else                   { a->sonraki = *liste2; *liste2 = a; }',
       '    }',
       '}'),
     at:'Başa eklendiği için sıra ters döner; soru sırayı istemediği için sorun değil. Sırayı korumak istersen her listenin son düğümünü de tutup sona ekle.'},
    {n:'2', p:25, t:'h5', q:'İkili arama ağacının düğüm tanımlaması aşağıda verilmektedir. Buna göre ikili arama ağacında anahtarı parametre olarak verilen bir düğümün ebeveyninin (parent) ebeveynine ait anahtarı geriye döndüren ve tanımlaması aşağıdaki gibi olan fonksiyonu yazınız. Not: Anahtarı verilen düğüm ağaçta yoksa ya da ebeveyninin ebeveyni yoksa fonksiyon SENTINEL değerini döndürmelidir.',
     qc: '#define SENTINEL 0xFFFFFFFF\n' + AGAC + '\n\nint ebeveynin_ebeveyni_anahtari(struct dugum *kok, int anahtar){',
     tip:'Aramayı yaparken son iki atayı (ebeveyn ve dede) yanında taşı.',
     st:['dede ve ebeveyn NULL ile başla.', 'Her adımda dede = ebeveyn, ebeveyn = kok, sonra küçükse sola, büyükse sağa in.', 'Bulamadıysan ya da dede NULL kaldıysa SENTINEL, değilse dede->anahtar.'],
     ac: L('int ebeveynin_ebeveyni_anahtari(struct dugum *kok, int anahtar){',
       '    struct dugum *dede = NULL, *ebeveyn = NULL;',
       '    while(kok != NULL && kok->anahtar != anahtar){',
       '        dede = ebeveyn;',
       '        ebeveyn = kok;',
       '        kok = (anahtar < kok->anahtar) ? kok->sol : kok->sag;',
       '    }',
       '    if(kok == NULL || dede == NULL) return SENTINEL;   // yok ya da dedesi yok',
       '    return dede->anahtar;',
       '}')},
    {n:'3', t:'h6', q:'Heap veri yapısına ilişkin tanımlamalar aşağıda verilmektedir.',
     qc: L('struct dugum{', '    int anahtar;', '    char *ad;', '};', 'struct heap{', '    struct dugum *dizi;', '    int kapasite;      // dizinin toplam tutabilecegi dugum sayisi', '    int eleman_sayisi; // aktif dugum sayisi', '};'),
     subs:[
      {l:'a', p:10, q:'n tane elemana sahip olan bir MaxHeap veri yapısında en küçük anahtara sahip olan düğüm (kayıt) kaç farklı pozisyonda olabilir, n cinsinden hesaplayınız.',
       st:['En küçük elemanın çocuğu olamaz (çocuğu ondan küçük olurdu), yani o bir yapraktır.', 'n elemanlı heap\'te yapraklar ⌊n/2⌋ … n−1 indekslerindedir.'],
       at:'n − ⌊n/2⌋ = ⌈n/2⌉ farklı pozisyon. Örnek: n = 10 → 5, n = 11 → 6.'},
      {l:'b', p:15, q:'MaxHeap veri yapısında en az anahtar karşılaştırması yaparak en küçük anahtarı bulup geri döndüren ve tanımlaması aşağıdaki gibi olan fonksiyonu yazınız.',
       qc:'int minimum_anahtari_bul(struct heap *heap){',
       tip:'(a) şıkkını kullan: sadece yapraklara bakman yeterli.',
       ac: L('int minimum_anahtari_bul(struct heap *heap){',
         '    int i, n = heap->eleman_sayisi, min;',
         '    if(n == 0) return SENTINEL;',
         '    min = heap->dizi[n/2].anahtar;           // ilk yaprak',
         '    for(i = n/2 + 1; i < n; i++)             // sadece yapraklara bak',
         '        if(heap->dizi[i].anahtar < min)',
         '            min = heap->dizi[i].anahtar;',
         '    return min;                              // ⌈n/2⌉ − 1 karşılaştırma',
         '}')}]},
    {n:'4', t:'h5', q:'Aşağıdaki soruları cevaplayınız.', subs:[
      {l:'a', p:10, q:'Dengeli ikili arama ağacında denge koşulu nedir, açıklayınız.', at:A_DENGE + ' Sadece kökte değil, ağaçtaki her düğümde sağlanmalıdır.'},
      {l:'b', p:5, q:'inorder sırada anahtarları verilen bir ikili arama ağacını çizebilir miyiz? Evet veya hayır şeklinde cevaplayınız.', at:'Hayır. BST\'nin inorder çıktısı her zaman sıralıdır; aynı sıralı diziyi veren çok sayıda farklı ağaç vardır.'},
      {l:'c', p:10, q:'preorder sırada anahtar değerleri 70, 60, 50, 32, 35, 55, 80, 75, 73, 78 olarak verilen bir ikili arama ağacının anahtarlarını postorder sırada yazınız.',
       st:['Preorder sırasıyla teker teker BST\'ye ekle: 70 kök; 60, 50, 32 sola doğru; 35, 32\'nin sağı; 55, 50\'nin sağı; 80 kökün sağı; 75, 80\'in solu; 73 ve 78, 75\'in çocukları.', 'Postorder: önce sol alt ağaç, sonra sağ alt ağaç, en son düğüm.'],
       at:'35 32 55 50 60 73 78 75 80 70', draw:[{bst:[70,60,50,32,35,55,80,75,73,78]}], anim:'a-dolasim'}]}
   ]},

  {id:'v2021', kind:'Vize', title:'Vize 2020-2021 (ödev)', date:'30/11/2020', dur:0, pdf:'vize-2020-cevapli-2.pdf',
   intro:'Pandemi döneminde ödev olarak verilen vize. Klasördeki cevaplı dosyalarda bazı cevaplar yanlış; doğruları aşağıda.',
   qs:[
    {n:'1', t:'h1', q:'İki boyutlu matrisi dinamik oluşturma alt programı ve bu alt programın main() içerisinden nasıl çağrıldığı aşağıda gösterilmektedir. Tam sayıların bellekte 4 byte ve işaretçilerin 8 byte yer kapladıkları kabul edilerek:',
     qc: L('void dinamik_matris_olustur(int ***dizi, int satir, int sutun){', '    int i,j;', '    *dizi=(int**)malloc(satir*sizeof(int*));', '    for(i=0; i<satir; i++){', '        *(*dizi+i)= (int*)malloc(sutun*sizeof(int));', '        for(j=0; j<sutun; j++)', '            *(*(*dizi+i)+j)= rand()%100;', '    }', '}', '', 'int main(int argc, char** argv) {', '    int **A;', '    dinamik_matris_olustur(&A, 10, 15);', '}'),
     subs:[
      {l:'a', p:5, st:['Elemanların hangi çağrıyla oluşturulduğunu bul.', 'Her satır için malloc çağrılıyor.'], q:'Programların bellek haritası dikkate alındığında A matrisinin elemanları dinamik olarak belleğin hangi bölgesinde oluşturulur?', at:'Heap bölgesinde (malloc ile ayrılan her şey heap\'tedir).'},
      {l:'b', p:10, q:'Dinamik olarak oluşturulan A matrisi için bellekte ne kadar (kaç byte) yer ayrılır, hesaplayınız.', st:['10 satır işaretçisi için 10 × 8 = 80 byte ayrılır.', '10 satırın her birinde 15 int var. Elemanlar toplam 10 × 15 × 4 = 600 byte tutar.'], at:'Dinamik bellek 80 + 600 = 680 byte. Yerel A işaretçisini de sayarsak toplam 688 byte olur.', anim:'a-malloc2'},
      {l:'c', p:5, st:['A, main içinde tanımlanmış yerel bir int ** değişkenidir.', 'İşaretçinin boyutunu soruda verilen 8 byte olarak al.'], q:'main()\'de tanımlanan A değişkeni belleğin hangi bölgesinde saklanır ve bellekte ne kadar yer kaplar?', at:'Yerel değişken olduğu için stack\'te; işaretçi olduğu için 8 byte.'},
      {l:'d', p:15, q:'Dinamik olarak oluşturulan iki boyutlu diziyi yok eden (ayrılan bellek bölgelerini geri iade eden) ve tanımlaması aşağıda verilen fonksiyonu yazınız.', qc:'void matris_geri_ver(int ***matris, int satir){',
       tip:'Önce her satırı, sonra satır işaretçileri dizisini free et. Parametre int*** olduğu için matrise *matris ile ulaşılır.',
       st:["Önce *matris ile satır adreslerine ulaş ve her satırı serbest bırak.", "Adres dizisini serbest bırakıp çağıranın işaretçisine NULL ata."],
     ac: L('void matris_geri_ver(int ***matris, int satir){', '    int i;', '    for(i = 0; i < satir; i++)', '        free((*matris)[i]);      // her satır', '    free(*matris);               // satır işaretçileri dizisi', '    *matris = NULL;', '}'),
       at:'Klasördeki cevap free(matris[i]) yazıyor; parametre int*** olduğu için bu yanlış adresleri free eder. Doğrusu (*matris)[i].'}]},
    {n:'2', p:20, t:'h3', q:'Tek yönlü bir listeye ait düğüm tanımlaması aşağıda verilmektedir. Buna göre listenin ilk ve son düğümlerini silen ve tanımlaması aşağıda verilen fonksiyonu yazınız.',
     qc: LISTE + '\n\nvoid ilk_ve_son_dugumleri_sil(struct dugum **liste_basi){',
     tip:'İki iş arka arkaya: önce baştan sil, sonra kalan listede sondakini sil. Her adımdan sonra liste boşaldı mı diye bak.',
     st:["Liste boşsa çık. İlk düğümün adresini sakla, başı ilerlet ve eski başı sil.", "Liste boşaldıysa dur. Aksi hâlde son düğüme kadar ilerlerken bir önceki düğümü tut.", "Kalan tek düğüm de silinecekse başı, aksi hâlde sondan önceki bağlantıyı NULL yap. Son düğümü serbest bırak."],
     ac: L('void ilk_ve_son_dugumleri_sil(struct dugum **liste_basi){',
       '    struct dugum *a, *once;',
       '    if(*liste_basi == NULL) return;',
       '    a = *liste_basi;                     // 1) ilk düğümü sil',
       '    *liste_basi = a->sonraki;',
       '    free(a);',
       '    if(*liste_basi == NULL) return;      // tek düğüm vardı, bitti',
       '    once = NULL;                         // 2) son düğümü sil',
       '    a = *liste_basi;',
       '    while(a->sonraki != NULL){ once = a; a = a->sonraki; }',
       '    if(once == NULL) *liste_basi = NULL; // iki düğüm vardı',
       '    else once->sonraki = NULL;',
       '    free(a);',
       '}'),
     at:'Cevap dosyasındaki ikinci->sonraki->sonraki ifadesi iki düğümlü listede NULL üzerinden erişim yapar. Burada kalan tek düğüm ayrıca ele alınır.'},
    {n:'3', p:20, t:'h5', q:'İkili ağacın düğüm tanımlaması aşağıda verilmektedir. Derste anlatılan dengeli ağaç koşulunu dikkate alarak verilen bir ikili ağacın dengeli olup olmadığını bulan ve ağaç dengesiz ise geriye 0, dengeli ise geriye 1 döndüren ve tanımlaması aşağıda verilen fonksiyonu yazınız.',
     qc: AGAC_LINK + '\n\nint ikili_agac_dengeli_mi(struct dugum *kok){',
     tip:'Bir yükseklik fonksiyonu yaz. Kökte bakmak yetmez; her düğümde sol ve sağ yüksekliği karşılaştır.',
     st:["Boş alt ağacın yüksekliği 0 olur. Dolu düğümde büyük alt ağaç yüksekliğine 1 ekle.", "İki yükseklik arasındaki farkın mutlak değeri 1’i aşarsa 0 döndür.", "Aynı koşulu iki alt ağaçta da denetle. İkisi de dengeliyse 1 döndür."],
     ac: L('int yukseklik(struct dugum *kok){',
       '    int s, g;',
       '    if(kok == NULL) return 0;',
       '    s = yukseklik(kok->sol_link);',
       '    g = yukseklik(kok->sag_link);',
       '    return 1 + (s > g ? s : g);',
       '}',
       'int ikili_agac_dengeli_mi(struct dugum *kok){',
       '    int fark;',
       '    if(kok == NULL) return 1;                        // boş ağaç dengeli',
       '    fark = yukseklik(kok->sol_link) - yukseklik(kok->sag_link);',
       '    if(fark > 1 || fark < -1) return 0;',
       '    return ikili_agac_dengeli_mi(kok->sol_link) && ikili_agac_dengeli_mi(kok->sag_link);',
       '}'),
     at:'Cevap dosyasında if(kok == NULL) sonrasında fazladan noktalı virgül var. Bu durumda return 1 her ağaç için çalışır. Yüksekliği ayrı hesaplayıp her düğümde dengeyi sınayın.'},
    {n:'4', p:10, t:'h5', q:'Aşağıdaki düğüm tanımını kullanan foo fonksiyonunun ne yaptığını bir veya iki cümle ile ifade ediniz.',
     qc: L(AGAC_LINK, '', 'int foo(struct dugum *kok1, struct dugum *kok2){', '    if(kok1==NULL && kok2==NULL) return 1;', '    if(!kok1 || !kok2) return 0;', '    return foo(kok1->sol_link, kok2->sol_link) && foo(kok1->sag_link,kok2->sag_link);', '}'),
     st:["İki adres de NULL ise bu konumlar eşleşir. Yalnız biri NULL ise şekiller farklıdır.", "İki düğüm de varsa sol dalları kendi aralarında, sağ dalları kendi aralarında karşılaştır. Kodda anahtar okunmuyor."],
     at:'İki ağacın şekli (yapısı) aynıysa 1, değilse 0 döndürür. Anahtarları karşılaştırmaz; "iki ağaç eşit mi" demek yanlış olur.'},
    {n:'5', t:'h6', q:'Heap veri yapısını ve aşağıdaki dizi tanımlamasını dikkate alarak:', note:'Kâğıtta kapasite 18, açıkça verilen eleman sayısı 16. Soru bankasındaki gibi ilk 16 elemanı kullanın.', qc:'int dizi[18] ={3, 44, 24, 56, 78, 89, 36, 55, 98, 76, 5, 25, 73, 88, 94, 61};', subs:[
      {l:'a', p:5, q:'Bu diziyi dengeli ikili ağaç şeklinde gösteriniz.', st:['Diziyi sıralama. 0. eleman kök, 1–2 ikinci seviye, 3–6 üçüncü seviye… İndeks sırasıyla soldan sağa yerleştir.', 'i\'nin çocukları 2i+1 ve 2i+2.'], draw:[{heap:[3,44,24,56,78,89,36,55,98,76,5,25,73,88,94,61]}], at:'Klasördeki bazı çözümler diziyi sıralayıp çiziyor; o yanlış.'},
      {l:'b', p:10, q:'Bu diziye derste anlatılan heapify algoritması uygulandığında elde edilen diziyi heap şeklinde (dengeli ikili ağaç) gösteriniz.', st:['n = 16 için son iç düğüm 7. Max-heap kurarken büyük çocukla aşağı doğru takas yap.', 'i=7 için 55 ile 61, i=6 için 36 ile 94 yer değiştirir. 5 ve 4 zaten uygundur.', 'i=3 için 56, 98 ile yer değiştirir. i=2 için 24 önce 94, sonra 88 ile değişir.', 'i=1 için 44 sırasıyla 98, 61 ve 55 ile yer değiştirir.', 'i=0 için 3 sırasıyla 98, 78 ve 76 ile yer değiştirir.'], at:'Dizi: 98 78 94 61 76 89 88 55 56 3 5 25 73 24 36 44', draw:[{heap:[98,78,94,61,76,89,88,55,56,3,5,25,73,24,36,44]}], anim:'a-heapify'}]}
   ]},

  {id:'f2425', kind:'Final', title:'Final 2024-2025', date:'06/01/2025', dur:90, pdf:'final-butunleme-2023-2025.pdf',
   intro:'1 ve 3. soruların sınav başlığı okunuyor. 2 ve 4. sorular fotoğraflar ve puan dağılımına göre bu finalle tahminen eşleştirildi. 2. soru aynı yılın vizesinde de var.',
   qs:[
    {n:'?', t:'h7', q:'Hash tablosu ve liste düğüm tanımlamaları verilmektedir. Parametre olarak verilen hash tablosuna listedeki tüm düğümleri yerleştiren fonksiyonu yazınız. Not: Hash tablosunun heap\'te daha önce oluşturulduğunu (hiçbir malloc yapılmayacak) ve tamamen boş olduğunu kabul ediniz; derste gördüğümüz hash fonksiyonu tanımlıdır.',
     qc: HASH + '\n\nvoid liste_dugumlerini_hash_tablosuna_yerlestir(struct hash_tablosu *htable, struct cell **liste_basi){',
     st:["Listenin başındaki düğümü kopar: d = *liste_basi, *liste_basi = d->next.", "Gözü hash ile bul (tablonun kendi multiplier ve tablo_uzunlugu değerleriyle).", "malloc yok: aynı düğüm o gözün listesinin başına bağlanır (d->next = header, header = d) ve count artar.", "Liste boşalana kadar tekrarla; döngü bitince *liste_basi zaten NULL."],
     ac:"void liste_dugumlerini_hash_tablosuna_yerlestir(struct hash_tablosu *htable, struct cell **liste_basi){\n    struct cell *d;\n    int i;\n    while(*liste_basi != NULL){\n        d = *liste_basi;\n        *liste_basi = d->next;\n        i = hash(d->anahtar, htable->multiplier, htable->tablo_uzunlugu);\n        d->next = htable->tablo_basi[i].header;\n        htable->tablo_basi[i].header = d;\n        htable->tablo_basi[i].count++;\n    }\n}",
     at:'Başa eklemek O(1). Sona eklemek de doğru olur ama her düğüm için listeyi dolaşır. Final 2020-2021\'in 2. sorusu bununla aynı.', anim:'a-hash-ekle'},
    {n:'3', t:'h8', q:'Aşağıdaki soruları cevaplayınız.', subs:[
      {l:'a', p:5, out:1, q:'Derste gördüğümüz Minimum Spanning Tree algoritmalarının isimlerini yazınız.', at:'Prim ve Kruskal.'},
      {l:'b', p:5, out:1, q:'Graflar konusunda derste anlatılan hangi algoritma priority queue (öncelik kuyruğu) veri yapısını kullanıyor, ismini yazınız.', at:'Dijkstra (en kısa yol). Prim de öncelik kuyruğuyla yazılır.'},
      {l:'c', p:5, out:1, q:'Graflarda kuyruk kullanılan search (arama) algoritmasının ismini yazınız.', at:'Breadth-first search (BFS, genişlik öncelikli arama). DFS yığın kullanır.'},
      {l:'d', p:10, t:'h8', q:'Başlangıçta boş olan bir AVL ağacına anahtar değerleri sırasıyla 50, 80, 70, 90 ve 95 olan düğümler ekleniyor. Eklemeler sonucu oluşan AVL ağacının şeklini çiziniz.',
       st:['50, 80, 70: 50\'de sağ-sol dengesizlik → çift döndürme, kök 70 olur (50, 80).', '90: 80\'in sağına.', '95: 90\'ın sağına; 80 dengesiz (sağ-sağ) → 80\'de sola döndür, 90 yukarı çıkar.'],
       at:'Kök 70; solda 50; sağda 90, onun çocukları 80 ve 95.', draw:[{bst:[70,50,90,80,95]}]}]}
   ]},

  {id:'b2324', kind:'Bütünleme', title:'Bütünleme 2023-2024', date:'29/01/2024', dur:90, pdf:'final-butunleme-2023-2025.pdf',
   intro:'3. sorunun sınav başlığı okunuyor. 1, 2 ve 4. sorular, fotoğraflar ve puan dağılımına göre bu bütünlemeyle tahminen eşleştirildi.',
   qs:[
    {n:'1', key:'diger.1', p:20, t:'h5', q:'İkili ağaca ilişkin düğüm tanımlaması verilmiştir. Buna göre tanımlaması aşağıda verilen sekilce_ayni_mi isimli fonksiyonu yazınız. Bu fonksiyon, örnek olarak altta sol ve ortadaki gibi iki ağacın kökleri parametre olarak gönderildiğinde geriye 1, sol ve sağdaki gibi iki ağacın kökleri gönderildiğinde geriye 0 döndürmelidir.',
     qc: L('struct dugum{ // ikili arama ağacı', '    int key;', '    struct dugum *sol,*sag;', '};', '', 'int sekilce_ayni_mi(struct dugum *kok1, struct dugum *kok2){'),
     draw:[{cap:'sol', tree:[50, [25, null, [30, [27], [35]]], [60, null, [70]]]}, {cap:'orta', tree:[80, [10, null, [30, [25], [35]]], [90, null, [95]]]}, {cap:'sağ', tree:[25, [10, null, [30, [15], null]], [90]]}],
     tip:'Anahtarlara değil sadece yapıya bak. İkisi de boşsa aynı, biri boşsa farklı.',
     ac: L('int sekilce_ayni_mi(struct dugum *kok1, struct dugum *kok2){', '    if(kok1 == NULL && kok2 == NULL) return 1;   // ikisi de boş', '    if(kok1 == NULL || kok2 == NULL) return 0;   // biri boş, diğeri değil', '    return sekilce_ayni_mi(kok1->sol, kok2->sol) &&', '           sekilce_ayni_mi(kok1->sag, kok2->sag);', '}'),
     at:'2020 vizesinde aynı kod foo adıyla verilip "ne yapar?" diye sorulmuştu.'},
    {n:'2', key:'diger.3sil', p:20, t:'h7', q:'Anahtarı verilen düğüm hash tablosunda varsa o düğümü ve aynı listede ondan sonra gelen tüm düğümleri siliniz. hash(key) kova indeksini döndürür.',
     note:'Düğümün önündekiler yerinde kalmalı.',
     qc:L(HASH.replace('char *anahtar;', 'char *key;'), '', 'unsigned int hash(char *key);', 'void sil(struct hash_tablosu **htable, char *key){'),
     st:['İlgili kovanın baş bağlantısının adresini al. Anahtar eşleşene kadar sonraki bağlantıya ilerle.',
         'Eşleşme yoksa dur. Varsa o bağlantıyı NULL yaparak korunacak kısmı ayır.',
         'Koparılan zinciri sonuna kadar sil. Her düğüm için count değerini bir azalt.'],
     ac:L('void sil(struct hash_tablosu **htable, char *key){',
          '    if(!htable || !*htable || !key || (*htable)->tablo_uzunlugu <= 0) return;',
          '    struct table_node *kova = &(*htable)->tablo_basi[hash(key)];',
          '    struct cell **bag = &kova->header;',
          '    while(*bag && strcmp((*bag)->key, key) != 0)',
          '        bag = &(*bag)->next;',
          '    struct cell *d = *bag;',
          '    *bag = NULL;',
          '    while(d){',
          '        struct cell *sonraki = d->next;',
          '        free(d->key);', '        free(d);', '        --kova->count;', '        d = sonraki;', '    }', '}'),
     at:'Örnekte hash, tek harfin ASCII değerini 3’e bölümünden kalanla eşler. D bulununca D ve A silinir, G kalır. Her anahtarın ayrı bir dinamik karakter dizisi olduğu varsayıldı.',
     solDraw:[{cap:'D aranıyor',hash:[['B'],[],['G','D','A']]},{cap:'Silme sonrası',hash:[['B'],[],['G']]}]},
    {n:'3', p:20, out:1, q:'Kenar ağırlıkları pozitif tam sayılar olan yönlü bir graf için grafta en kısa döngünün (cycle) uzunluğunu bulan en_kisa_dongu_uzunlugu isimli bir fonksiyon yazınız. Fonksiyon önce en kısa yol hesaplayan floyd_warshall(TEST_SIZE, d) fonksiyonunu çağırmalı; grafta döngü varsa en kısa döngünün uzunluğunu, yoksa −1 döndürmelidir.',
     note:'Fotoğraftaki fonksiyon başlığında cycle_tespiti kalmış. Soru metni en_kisa_dongu_uzunlugu istiyor. Örneklerde öz döngü yok, köşegen 0 ve erişilemeyen hücreler INT_MAX.',
     draw:donguGrafi(1), qc:'int en_kisa_dongu_uzunlugu(int test_size, int *d[]){',
     st:['Floyd–Warshall ile bütün çiftler arasındaki en kısa yolları bul. Sıfır köşegen tek başına döngü göstermez.',
         'Her farklı i, j çifti için hem gidiş hem dönüş varsa uzaklıkları topla. Pozitif ağırlıklarda en küçük toplam en kısa döngüdür.',
         'Solda 0→1→3→2→0 toplam 11, 0→3→2→0 toplam 12, 3→2→4→5→3 toplam 5+2+1+1=9 tutar. Kâğıtta ilk ve son döngü sayılmış. Sağda geri dönüş yok.'],
     ac:L('#include <limits.h>', 'int en_kisa_dongu_uzunlugu(int test_size, int *d[]){',
          '    floyd_warshall(TEST_SIZE, d);',
          '    long long en_az = LLONG_MAX;',
          '    for(int i = 0; i < test_size; ++i){',
          '        for(int j = i + 1; j < test_size; ++j){',
          '            if(d[i][j] == INT_MAX || d[j][i] == INT_MAX) continue;',
          '            long long toplam = (long long)d[i][j] + d[j][i];',
          '            if(toplam < en_az) en_az = toplam;',
          '        }', '    }', '    return en_az == LLONG_MAX ? -1 : (int)en_az;', '}'),
     at:'Sol graf için 9, sağ graf için −1. TEST_SIZE ile test_size eşit ve sonuç int aralığında kabul edildi.'},
    {n:'4', p:40, q:'Aşağıdaki soruları cevaplayınız.', subs:[
      {l:'a', p:5, key:'diger.5a', t:'h6', q:'minHeap dengeli ikili arama ağacı mıdır? Doğru/yanlış şeklinde veriniz.', at:'Yanlış. Heap dengeli bir ikili ağaçtır ama arama ağacı değildir.'},
      {l:'b', p:5, key:'diger.5b', out:1, q:'Derste gördüğümüz floyd_warshall algoritmasının çalışma zamanı karmaşıklığını O notasyonunda yazınız. Düğüm sayısını n kabul ediniz.', st:['n ara düğümün her biri için n² başlangıç ve bitiş çifti incelenir.'], at:'O(n³).'},
      {l:'c', p:10, key:'diger.5c', t:'h8', q:'Başlangıçta boş bir AVL ağacına 80, 40, 10, 60, 70 sırasıyla ekleniyor. Oluşan AVL ağacını çiziniz.', st:['80, 40, 10: sol-sol dengesizlik, 80\'de sağa döndür → 40 kök (10, 80).', '60: 80\'in soluna. 70: 60\'ın sağına → 80\'de sol-sağ dengesizlik, çift döndürme → 70 (60, 80).'], at:'Kök 40; solda 10; sağda 70, onun çocukları 60 ve 80.', draw:[{bst:[40,10,70,60,80]}]},
      {l:'d', p:5, out:1, q:'Breadth-first search (BFS) algoritmasında kuyruk mu, yoksa yığın mı kullanılır? Tek cümleyle belirtiniz.', at:'BFS, düğümleri keşif sırasıyla işlemek için kuyruk (FIFO) kullanır.'},
      {l:'e', key:'diger.6b', fig:[{graph:TARAMA}], p:10, out:1, q:'Şekildeki yönlü grafın bitişiklik listeleri artan düğüm numarasına göre sıralı. Kaynak düğüm 0. Derinlik öncelikli arama (DFS) sırası nedir?',
       st:['0’dan 1’e, oradan 3’e git. 3’ün küçük numaralı komşusu 2’ye geç.', '2’den 0’a dönme. 4 ve 5’i ziyaret et. 5’ten 3’e giden kenarı atla.', '3’e kadar geri dön. 6’nın önce 7, sonra 8 numaralı komşusunu ziyaret et.'],
       at:'0 → 1 → 3 → 2 → 4 → 5 → 6 → 7 → 8'},
      {l:'f', key:'diger.5m', p:5, t:'h9', q:'“Red-Black ağaçlarında sağ ve sol çocuğun ikisi de siyah olamaz” ifadesi doğru mudur?', st:['Siyah bir kökün iki siyah yaprak çocuğu olsun. Her iki yoldaki siyah düğüm sayısı eşittir.'], at:'Yanlış. İki çocuk da siyah olabilir.'}]}
   ]},

  {id:'f2324', kind:'Final', title:'Final 2023-2024', date:'08/01/2024', dur:90, pdf:'final-butunleme-2023-2025.pdf',
   intro:'Bu finalin fotoğraflarda iki sayfası var.',
   qs:[
    {n:'1', p:20, t:'h5', q:'İkili ağaca ilişkin düğüm tanımlaması verilmiştir. Buna göre tanımlaması aşağıda verilen donustur isimli fonksiyonu yazınız. Bu fonksiyona örnek olarak altta soldaki gibi bir ikili ağaç girdi olarak verilirse, bu ağacı sağdaki ikili ağaca dönüştürmektedir.',
     qc: L('struct dugum{ // ikili arama ağacı', '    int key;', '    struct dugum *sol,*sag;', '};', '', 'void donustur(struct dugum *kok){'),
     draw:[{cap:'sol (girdi)', tree:[50, [25, null, [30, null, [39, [35], null]]], [90, [80], [13]]]}, {cap:'sağ (çıktı)', tree:[50, [90, [13], [80]], [25, [30, [39, null, [35]], null], null]]}],
     tip:'Sağdaki ağaç soldakinin ayna görüntüsü. Her düğümde ne değişmiş?',
     st:['Her düğümde sol ve sağ çocuk yer değiştiriyor.', 'Aynı işi alt ağaçlara özyinelemeyle yap.'],
     ac: L('void donustur(struct dugum *kok){', '    struct dugum *temp;', '    if(kok == NULL) return;', '    temp = kok->sol;          // sol ↔ sağ', '    kok->sol = kok->sag;', '    kok->sag = temp;', '    donustur(kok->sol);', '    donustur(kok->sag);', '}'),
     at:'Hocanın Hafta 5 main.c\'sindeki invert fonksiyonunun aynısı.', anim:'a-invert'},
    EN_BUYUK_SIL,
    {n:'3', p:20, out:1, q:'Kenar ağırlıkları pozitif tam sayılar olan yönlü bir graf için grafta cycle (döngü) olup olmadığını test eden cycle_tespiti isimli bir fonksiyon yazınız. Fonksiyon önce floyd_warshall(TEST_SIZE, d) fonksiyonunu çağırmalı; grafta cycle varsa 1, yoksa 0 döndürmelidir.', qc:'int cycle_tespiti(int test_size, int *d[]){',
     note:'Metinde iki döngü sayılmış. Çizimde ayrıca 0→3→2→0 döngüsü var. Örneklerde öz döngü yok. Köşegen 0, erişilemeyen hücreler INT_MAX ve test_size = TEST_SIZE kabul ediliyor.',
     draw:donguGrafi(3),
     st:['Floyd–Warshall sonrasında d[i][j] sonluysa i’den j’ye gidilebilir.', 'Farklı iki düğüm birbirine ulaşabiliyorsa yolları birleştirerek kapalı bir yürüyüş elde ederiz. Bu yürüyüş bir döngü içerir.',
         'Solda 3→2→4→5→3 kapalıdır. Sağda 2→3 var ama 3’ten çıkış yok. Diğer çiftlerde de çift yönlü erişim bulunmaz.'],
     ac:L('#include <limits.h>', 'int cycle_tespiti(int test_size, int *d[]){',
          '    floyd_warshall(TEST_SIZE, d);',
          '    for(int i = 0; i < test_size; ++i)',
          '        for(int j = i + 1; j < test_size; ++j)',
          '            if(d[i][j] != INT_MAX && d[j][i] != INT_MAX) return 1;',
          '    return 0;', '}'),
     at:'Sol graf için 1, sağ graf için 0. Her iki soruda da süreyi O(n³) maliyetli Floyd–Warshall belirler.'},
    {n:'4', p:40, q:'Aşağıdaki soruları cevaplayınız.', subs:[
      DENGELI_AGACLAR,
      {l:'b', key:'diger.5l', p:5, out:1, q:'Derste gördüğümüz en kısa yol algoritmalarının isimlerini yazınız.', st:['Tek kaynaktan ve tüm çiftler için çalışan yöntemleri düşün.'], at:'Dijkstra, Bellman–Ford ve Floyd–Warshall.'},
      Object.assign({l:'c', p:10}, AVL_80_40_50),
      {l:'d', key:'diger.5e', p:5, out:1, q:'Depth-first search (DFS) algoritmasında kuyruk mu, yoksa yığın mı kullanılır? Tek cümleyle belirtiniz.', at:'DFS yığın kullanır. Özyinelemeli sürümde bu işi çağrı yığını yapar. Fotoğraftaki kuyruk cevabı BFS için geçerlidir.'},
      {l:'e', key:'diger.6a', fig:[{graph:TARAMA}], p:10, out:1, q:'Şekildeki yönlü grafın bitişiklik listeleri artan düğüm numarasına göre sıralı. Kaynak düğüm 0. Genişlik öncelikli arama (BFS) sırası nedir?',
       st:['0’ı ziyaret edip 1 ve 3’ü kuyruğa al. 1’in komşusu 3 zaten işaretli.', '3’ten 2 ve 6’yı, 2’den 4’ü ekle. 6 işlenince kuyruk 4, 7, 8 olur.', '4’ten gelen 5 kuyruğun sonuna girer. 5’in komşusu 3 daha önce görüldü.'],
       at:'0 → 1 → 3 → 2 → 6 → 4 → 7 → 8 → 5'},
      {l:'f', p:5, key:'diger.5f', t:'h9', q:'"Red-Black ağaçlarında parent\'ın rengi siyahsa sağ child siyah olamaz" ifadesi doğru mudur?', at:'Yanlış. Fotoğrafta “Doğru” yazılmış. Siyah ebeveynin siyah çocuğu olabilir. Kırmızı düğümün çocukları ise siyah olmalıdır.'}]}
   ]},

  {id:'ek2223', kind:'Ek sınav', title:'Ek Sınav 2022-2023 (Bahar)', date:'20/06/2023', dur:120,
   intro:'Ödevin teslim süresi iki saatti. Her soru 25 puan.',
   qs:[
    {n:'1', p:25, t:'h6', q:'Kapasitesi eleman sayısından büyük olan heap’e anahtarı key, adı ad olan bir düğüm ekleyen fonksiyonu yazınız.',
     note:'Dersteki gibi sıfır tabanlı max-heap kullanın. Kâğıtta dönüş tipi yazılmamış. Fonksiyon heap’i yerinde güncellediği için void seçildi.',
     qc:L('struct dugum { int key; char *ad; };', 'struct heap {','    struct dugum *dizi;', '    int kapasite, eleman_sayisi;', '};', '', 'void heape_eleman_ekle(struct heap *h, int key, char *ad){'),
     tip:'Yukarı çıkarken adı ve anahtarı birlikte taşı.',
     st:['İlk boş indeks eleman_sayisi değeridir. Yeni kayıt için bu konumu ayır.',
         'Ebeveynin indeksi (i−1)/2 olur. Anahtarı küçükse kaydın tamamını boşluğa indir ve boşluğu ebeveyne taşı.',
         'Köke veya en az key kadar büyük bir ebeveyne gelince kaydı yerleştir. Adın belleği çağırana aittir.'],
     ac:L('void heape_eleman_ekle(struct heap *h, int key, char *ad){',
          '    int i = h->eleman_sayisi++;',
          '    while(i > 0){',
          '        int p = (i - 1) / 2;',
          '        if(h->dizi[p].key >= key) break;',
          '        h->dizi[i] = h->dizi[p];',
          '        i = p;',
          '    }',
          '    h->dizi[i] = (struct dugum){key, ad};',
          '}'),
     at:'Örnekte 60 önce 20’yi, sonra 50’yi aşağı iter. En fazla ağacın yüksekliği kadar ilerlenir. Süre O(log n), ek alan O(1).',
     solDraw:[{cap:'60 son konumda',heap:[50,20,40,10,60]}, {cap:'20 aşağı iner',heap:[50,60,40,10,20]}, {cap:'50 aşağı iner',heap:[60,50,40,10,20]}], anim:'a-heap-ekle'},
    {n:'2', p:25, t:'h3', q:'Tek yönlü bağlantılı listenin başından itibaren ilk iki düğümü silen fonksiyonu yazınız.',
     qc:L(LISTE, '', 'void ilk_iki_dugumu_sil(struct dugum **liste_basi){'),
     tip:'Eski başı serbest bırakmadan önce sonraki düğümün adresini al.',
     st:['Liste boşsa dur. Aksi hâlde eski başın adresini sakla.', 'Başı sonraki düğüme taşı ve eski başı serbest bırak. Aynı işlemi en fazla bir kez daha yap.'],
     ac:L('void ilk_iki_dugumu_sil(struct dugum **liste_basi){',
          '    if(!liste_basi) return;',
          '    for(int i = 0; i < 2 && *liste_basi; ++i){',
          '        struct dugum *eski = *liste_basi;',
          '        *liste_basi = eski->sonraki;',
          '        free(eski);',
          '    }',
          '}'),
     at:'10 → 20 → 30 listesinden yalnız 30 kalır. En fazla iki düğüm varsa yeni baş NULL olur. Süre O(1).'},
    {n:'3', p:25, t:'h4', q:'İkili ağacı özyineleme kullanmadan inorder tarayan fonksiyondaki üç boşluğu doldurunuz. stack_bos_mu boş yığında 1 döndürür. ekle düğüm adresini yığına koyar, cikar tepedeki adresi döndürür.',
     note:'Kâğıtta s için başlangıç değeri verilmemiş. Çözümde struct stack tanımının mevcut olduğu ve sıfırlanmış bir yığının boş olduğu varsayılıyor.',
     qc:L(AGAC, 'struct stack;', 'int stack_bos_mu(struct stack *s);', 'void ekle(struct stack *s, struct dugum *dugum);', 'struct dugum *cikar(struct stack *s);', '',
          'void ikili_agac_iterative_inorder_tarama(struct dugum *kok){',
          '    struct stack *s; /* boş yığınla başlatılacak */', '    struct dugum *a = kok;',
          '    while(!stack_bos_mu(s) || …){', '        if(a != NULL){', '            ekle(s, a);', '            …',
          '        } else {', '            a = cikar(s);', '            printf("%d ", a->anahtar);', '            …', '        }', '    }', '}'),
     tip:'Yığında bekleyen düğüm olmasa da henüz ziyaret edilmemiş bir sağ dal olabilir.',
     st:['Güncel düğüm varsa veya yığın boş değilse devam et.', 'Düğümü yığına koyup sola in. Sol dal bittiğinde tepeden bir düğüm çıkarıp yazdır.', 'Sağ alt ağaca geç. Örnekte önce 4 ve 2 yığına girer. 2 yazıldıktan sonra 3’e geçilir, ardından 4 ve 6 yazılır.'],
     ac:L('void ikili_agac_iterative_inorder_tarama(struct dugum *kok){',
          '    struct stack bos = {0}, *s = &bos;',
          '    struct dugum *a = kok;',
          '    while(!stack_bos_mu(s) || a != NULL){',
          '        if(a != NULL){', '            ekle(s, a);', '            a = a->sol;',
          '        } else {', '            a = cikar(s);', '            printf("%d ", a->anahtar);', '            a = a->sag;', '        }', '    }', '}'),
     at:'Boşluklara sırasıyla a != NULL, a = a->sol ve a = a->sag gelir. Her düğüm bir kez yığına girip çıkar. Süre O(n), yığında tutulan adres sayısı O(h).',
     solDraw:[{cap:'Inorder çıktısı 2 3 4 6', tree:[4,[2,null,[3]],[6]]}]},
    {n:'4', q:'Aşağıdaki soruları cevaplayınız.', subs:[
      DENGELI_AGACLAR,
      {l:'b', p:5, t:'h8', q:'AVL ağaçları için denge koşulunu kısaca ifade ediniz.', st:['Her düğümde sol ve sağ alt ağacın yüksekliklerini karşılaştır.'], at:'Her düğüm için |h(sol) − h(sağ)| ≤ 1 olmalıdır.'},
      {l:'c', p:5, t:'h6', q:'Heap için delete_max işleminin karmaşıklığını O notasyonunda ifade ediniz.', st:['Son elemanı köke taşı. Büyük çocukla takas ederek en fazla bir kök-yaprak yolu boyunca in.'], at:'En kötü durumda O(log n).'},
      {l:'d', p:5, t:'h5', q:'İkili arama ağacında düğüm silmenin karmaşıklığını O notasyonunda ifade ediniz.', st:['Önce anahtarı ara. İki çocuk varsa sağ alt ağacın en küçüğünü bulmak da en fazla ağacın yüksekliği kadar sürer.'], at:'O(h). Dengeli ağaçta O(log n), zincir biçiminde O(n).'},
      {l:'e', p:5, t:'h3', q:'Listelerde düğüm silmenin karmaşıklığını O notasyonunda ifade ediniz.', st:['Tek yönlü listede anahtar veya önceki düğüm aranırsa listenin tamamı taranabilir. Bağlantıyı değiştirmek sabit zaman alır.'], at:'Arama gerekiyorsa en kötü durumda O(n). Baştan silme veya önceki bağlantı biliniyorsa silme O(1).'}]}
   ]},

  {id:'b2223', kind:'Bütünleme', title:'Bütünleme 2022-2023 (telafi ödevi)', date:'27/02/2023', dur:0, pdf:'butunleme-2022-2023.pdf',
   qs:[
    {n:'1', p:25, t:'h5', q:'İkili arama ağacı ve bağlantılı listeye ait düğüm tanımlamaları verilmiştir. Buna göre ikili arama ağacının kökünden anahtarı verilen düğüme kadar olan yol üzerinde bulunan düğümleri listeye ekleyen ve tanımlaması aşağıda verilen fonksiyonu yazınız.',
     qc: L('struct bt_dugum{ // ikili arama ağacı', '    int anahtar;', '    struct bt_dugum *sol,*sag;', '};', 'struct ls_dugum{ // bağlantılı liste', '    struct bt_dugum *dugum;', '    struct ls_dugum *sonraki;', '};', '', 'void liste_olustur(struct bt_dugum *kok, int anahtar, struct ls_dugum **liste_basi){'),
     tip:'BST\'de aramanın izlediği yol tam olarak istenen yol. Arama yaparken geçtiğin her düğüm için bir liste düğümü oluşturup sona ekle.',
     st:['Listeye sonradan eklenecek yolu ayrı bir listede oluştur. son işaretçisi, doldurulacak boş bağlantının adresini tutar.',
         'Her adımda yeni bir liste düğümü ayır ve ağaç düğümünün adresini sakla. Hedef küçükse sola, büyükse sağa in.',
         'Hedefe ulaştığında yolu mevcut listenin sonuna bağla. Hedef yoksa veya bellek ayrılamazsa geçici listeyi temizle.'],
     ac:L('void liste_olustur(struct bt_dugum *kok, int anahtar, struct ls_dugum **liste_basi){',
       '    struct ls_dugum *yol = NULL, **son = &yol;',
       '    while(kok != NULL){',
       '        struct ls_dugum *yeni = malloc(sizeof *yeni);',
       '        if(yeni == NULL) break;',
       '        yeni->dugum = kok;',
       '        yeni->sonraki = NULL;',
       '        *son = yeni;',
       '        son = &yeni->sonraki;',
       '        if(kok->anahtar == anahtar){',
       '            while(*liste_basi) liste_basi = &(*liste_basi)->sonraki;',
       '            *liste_basi = yol;',
       '            return;',
       '        }',
       '        kok = anahtar < kok->anahtar ? kok->sol : kok->sag;',
       '    }',
       '    while(yol){',
       '        struct ls_dugum *sil = yol;',
       '        yol = yol->sonraki;',
       '        free(sil);',
       '    }',
       '}'),
     at:'Örnekte 25 aranırsa listeye 50 → 20 → 30 → 25 eklenir. Cevap dosyasında yönler ters yazılmış. 25 < 50 olduğu için ilk adım sola olmalı. Başlangıçta boş liste için *liste_basi = NULL olmalı.',
     solDraw:[{cap:'25 için arama yolu', bst:[50,20,70,10,30,25]}]},
    {n:'2', p:25, t:'h7', q:'Hash tablosu ile ilgili veri tanımlaması verilmektedir. Buna göre parametre olarak anahtarı verilen düğümün bulunduğu listedeki anahtarı en küçük olan düğümü silen ve tanımlaması aşağıda verilen fonksiyonu yazınız.', qc: HASH_KOD + '\n\nvoid liste_sil(struct hash_tablosu *htable, char *anahtar){',
     st:["Anahtarın gözünü hash ile bul.", "Anahtarın o listede gerçekten olduğunu kontrol et; yoksa hiçbir şey silme.", "Listeyi baştan dolaşıp strcmp ile en küçük anahtarı ve ondan önceki düğümü (enk_once) tut.", "En küçük baştaysa header, değilse enk_once->next atlanır. Önce anahtar stringi, sonra düğüm free edilir; count azalır."],
     ac:"void liste_sil(struct hash_tablosu *htable, char *anahtar){\n    int h = hash(anahtar, htable->multiplier, htable->tablo_uzunlugu);\n    struct cell *d, *onceki, *enk, *enk_once = NULL;\n    for(d = htable->tablo_basi[h].header; d != NULL; d = d->next)\n        if(strcmp(d->anahtar, anahtar) == 0) break;\n    if(d == NULL) return;\n    enk = htable->tablo_basi[h].header;\n    for(onceki = enk, d = enk->next; d != NULL; onceki = d, d = d->next)\n        if(strcmp(d->anahtar, enk->anahtar) < 0){ enk = d; enk_once = onceki; }\n    if(enk_once == NULL) htable->tablo_basi[h].header = enk->next;\n    else enk_once->next = enk->next;\n    free(enk->anahtar);\n    free(enk);\n    htable->tablo_basi[h].count--;\n}",
     solDraw:[{cap:'3 kova, D aranıyor', hash:[['B'],[],['D','A']]}, {cap:'A silindikten sonra', hash:[['B'],[],['D']]}],
     at:'"En küçük" string karşılaştırmasıdır: strcmp(a, b) < 0 ise a sözlükte önce gelir. ASCII kodları 65 ve 68 olan A ve D, 3 ile bölümden 2 kalanını verir. Cevap dosyasında arama işaretçisi ilerlemiyor. Ayrıca ikinci düğüm en küçükse önceki düğüm baş olmalı. Anahtarların ayrı ayrı malloc ile ayrıldığı varsayılıyor.'},
    matrisSorusu(2),
    {n:'4', t:'h6', q:'Aşağıdaki soruları cevaplayınız.', subs:[
      {l:'a', p:5, t:'h8', q:'n düğüm sayısı olmak üzere AVL ağacına düğüm ekleme algoritmasının karmaşıklığını O notasyonunda ifade ediniz.', st:["Arama kökten yaprağa tek yol izler.", "Yükseklik O(log n) ve her seviyedeki güncelleme sabit sürelidir."], at:'O(log n).'},
      {l:'b', p:5, t:'h8', q:'n düğüm sayısı olmak üzere AVL ağacının yüksekliğini O notasyonunda ifade ediniz.', st:["Yüksekliği h olan bir AVL’nin en az düğüm sayısı N(h) = 1 + N(h−1) + N(h−2) bağıntısını sağlar.", "Bu sayı üstel büyüdüğü için yükseklik düğüm sayısının logaritmasıyla sınırlıdır."], at:'O(log n).'},
      {l:'c', p:5, q:'MinHeap veri yapısında eleman ekleme işleminin karmaşıklığını O notasyonunda ifade ediniz.', st:["Yeni elemanı tam ağacın ilk boş yerine koy.", "Gerekirse ebeveyniyle takas et. En fazla bir kök yolu kadar ilerlersin."], at:'O(log n): eleman sona konur ve buble_up ile en fazla ağacın yüksekliği kadar yukarı çıkar.', anim:'a-heap-ekle'},
      {l:'d', p:5, out:1, q:'"Minimum Spanning Tree (en küçük kapsama ağacı) yönsüz graflar için hesaplanır" ifadesinin doğru olup olmadığını Evet veya Hayır şeklinde cevaplayınız.', st:["Kapsayan ağaç bütün düğümleri çevrim kurmadan bağlar.", "Klasik MST tanımında kenarlar yönsüzdür."], at:'Evet.'},
      {l:'e', p:5, out:1, q:'Minimum spanning tree ve shortest path algoritmalarına birer örnek veriniz (sadece isimlerini yazınız).', st:["MST için toplam kenar ağırlığını en aza indiren bir algoritma seç.", "En kısa yol için başlangıçtan hedefe uzaklığı en aza indiren bir algoritma seç."], at:'Prim ve Dijkstra.'}]}
   ]},

  {id:'f2223', kind:'Final', title:'Final 2022-2023', date:'16/01/2023', dur:90, pdf:'final-butunleme-2023-2025.pdf',
   intro:'1 ve 3. sayfalarda tarih okunuyor. 2 ve 4. sorular, 16 Ocak 2023 tarihli cevap dosyasıyla eşleşen fotoğraflardan tamamlandı.',
   qs:[
    {n:'1', p:25, t:'h5', q:'İkili arama ağacı ve bağlantılı listeye ait düğüm tanımlamaları verilmiştir. İkili arama ağacı düğüm tanımlamasındaki derinlik verisi ilgili düğüme ait derinlik (yükseklik) bilgisini saklamaktadır. Buna göre ikili arama ağacındaki en uzun yol (veya birden fazla en uzun yol varsa bunlardan herhangi biri) üzerindeki düğümleri listeye ekleyen ve tanımlaması aşağıda verilen fonksiyonu yazınız.',
     qc: L('struct bt_dugum{ // ikili arama ağacı', '    int key;', '    int derinlik;', '    struct bt_dugum *sol,*sag;', '};', 'struct ls_dugum{ // bağlantılı liste', '    struct bt_dugum *dugum;', '    struct ls_dugum *sonraki;', '};', '', 'void liste_olustur(struct bt_dugum *kok, struct ls_dugum **liste_basi){'),
     tip:'En uzun yol kökten başlar. Her düğümde derinliği (yüksekliği) büyük olan çocuğa inersen en uzun yolu izlemiş olursun.',
     st:['Kökten başla, geçtiğin her düğüm için bir liste düğümü açıp sona ekle.', 'Tek çocuk varsa ona in; iki çocuk varsa derinliği büyük olana in.', 'Yaprağa gelince dur.'],
     ac: L('void liste_olustur(struct bt_dugum *kok, struct ls_dugum **liste_basi){',
       '    struct ls_dugum *yeni, *son = NULL;',
       '    while(*liste_basi) liste_basi = &(*liste_basi)->sonraki;',
       '    while(kok != NULL){',
       '        yeni = malloc(sizeof *yeni);', '        if(!yeni) return;',
       '        yeni->dugum = kok;',
       '        yeni->sonraki = NULL;',
       '        if(son == NULL) *liste_basi = yeni;      // ilk eleman',
       '        else son->sonraki = yeni;',
       '        son = yeni;',
       '        if(kok->sol == NULL) kok = kok->sag;     // tek yol (yapraksa NULL olur, döngü biter)',
       '        else if(kok->sag == NULL) kok = kok->sol;',
       '        else kok = (kok->sol->derinlik >= kok->sag->derinlik) ? kok->sol : kok->sag;',
       '    }',
       '}'),
     at:'Eşit yükseklikte iki daldan biri seçilebilir. Cevap dosyasında eski liste başı serbest bırakılıyor. Burada mevcut listeyi korumak için yolu sonuna ekliyoruz.'},
    {n:'2', key:'diger.3', p:25, t:'h7', q:'Parametre olarak verilen düğümün bulunduğu hash listesindeki bütün düğümleri silen fonksiyonu yazınız.',
     qc:L(HASH_KOD, '', 'void liste_sil(struct hash_tablosu *htable, struct cell *dugum){'),
     st:['Anahtarı hash fonksiyonuna vererek kovayı bul.', 'Kovada aynı adresi ara. Düğüm yoksa tabloyu değiştirme.',
         'Baştan itibaren her düğümün sonraki adresini kaydet, ardından anahtarı ve düğümü serbest bırak. Kova başını ve sayacını sıfırla.'],
     ac:L('void liste_sil(struct hash_tablosu *htable, struct cell *dugum){',
          '    if(!htable || !dugum || !dugum->anahtar || htable->tablo_uzunlugu <= 0) return;',
          '    int h = hash(dugum->anahtar, htable->multiplier, htable->tablo_uzunlugu);',
          '    struct table_node *kova = &htable->tablo_basi[h];',
          '    struct cell *d = kova->header;',
          '    while(d && d != dugum) d = d->next;',
          '    if(!d) return;',
          '    while(kova->header){',
          '        d = kova->header;',
          '        kova->header = d->next;',
          '        free(d->anahtar);', '        free(d);', '    }', '    kova->count = 0;', '}'),
     at:'A’nın adresi verilirse aynı kovadaki D de silinir. Anahtarların ayrı ayrı dinamik olarak ayrıldığı varsayılır.',
     solDraw:[{cap:'A aranıyor',hash:[['B'],[],['D','A']]},{cap:'Kova boşaltıldı',hash:[['B'],[],[]]}]},
    matrisSorusu(3),
    {n:'4', t:'h8', q:'Aşağıdaki soruları cevaplayınız.', subs:[
      {l:'a', p:5, q:'AVL ağacı ile ikili arama ağacı arasındaki farkı tek cümleyle belirtiniz.',
       st:['İki yapı da aynı anahtar sırasını korur. AVL ayrıca yükseklik farkını sınırlar.'],
       at:'AVL her düğümde sol ve sağ yükseklik farkını en fazla 1 tutan bir ikili arama ağacıdır, sıradan bir BST’de bu güvence yoktur.'},
      Object.assign({l:'b', key:'diger.5d', p:5}, AVL_80_40_50),
      {l:'c', key:'diger.5i', p:5, t:'h6', q:'Heap sort algoritmasının karmaşıklığını O notasyonunda ifade ediniz.', st:['Heap kurma O(n) sürer. Ardından en fazla n−1 kez kökü çıkarıp düzeni onarırsın.'], at:'O(n log n).'},
      {l:'d', p:5, out:1, q:'Minimum spanning tree yönsüz graflar için mi hesaplanır?', st:['Klasik MST, yönsüz ve bağlantılı bir grafı en düşük toplam ağırlıkla bağlar.'], at:'Evet.'},
      {l:'e', key:'diger.5j', p:5, out:1, q:'Minimum spanning tree ve en kısa yol algoritmalarına birer örnek veriniz.', st:['İlkinde toplam ağaç maliyetini, ikincisinde yol maliyetini en aza indirirsin.'], at:'MST için Kruskal, en kısa yol için Dijkstra.'}]}
   ]},

  {id:'f2021', kind:'Final', title:'Final 2020-2021 (ödev)', date:'11/01/2021', dur:0, pdf:'final-2020-2021.pdf',
   qs:[
    {n:'1', p:20, t:'h5', q:'İkili ağacın düğüm tanımlaması aşağıda verilmektedir. Buna göre ikili bir ağaçta tek çocuğa sahip olan düğümlerin sayısını bulan ve tanımlaması aşağıdaki gibi olan fonksiyonu yazınız.',
     qc: AGAC_LINK + '\n\nint tek_cocuklu_dugum_sayisi(struct dugum *kok){',
     tip:'Her düğüm için "tam olarak bir çocuğu var mı" diye bak ve sol ile sağ alt ağaçtaki sayıları da ekle.',
     st:["Boş dalın katkısı 0 olur.", "Sol ve sağ çocuğun boşluk durumları farklıysa düğümü bir kez say.", "Tek çocuk bulsan bile iki alt ağaçta sayımı sürdür ve sonuçları topla."],
     ac: L('int tek_cocuklu_dugum_sayisi(struct dugum *kok){',
       '    int tek;',
       '    if(kok == NULL) return 0;',
       '    tek = (kok->sol_link == NULL) != (kok->sag_link == NULL);   // tam olarak biri boşsa 1',
       '    return tek + tek_cocuklu_dugum_sayisi(kok->sol_link)',
       '               + tek_cocuklu_dugum_sayisi(kok->sag_link);',
       '}'),
     at:'PDF\'teki öğrenci cevabı tek çocuklu düğümü bulunca 1 döndürüp duruyor; altındaki tek çocuklu düğümleri saymadığı için yanlış.'},
    {n:'2', p:30, t:'h7', q:'Hash veri yapısı tanımlamaları verilmektedir. Düğüm tanımlaması struct cell olan bağlı bir listedeki düğümleri başlangıçta boş olan hash tablosuna yerleştiren fonksiyonu yazınız (malloc yapılmayacak; fonksiyondan dönüldüğünde liste boş olmalı).', qc: HASH_KOD + '\n\nvoid listeyi_hash_tablosuna_donusturme(struct hash_tablosu *htable, struct cell **liste_basi){',
     st:["Listenin başındaki düğümü kopar: d = *liste_basi, *liste_basi = d->next.", "Gözü hash ile bul (tablonun kendi multiplier ve tablo_uzunlugu değerleriyle).", "malloc yok: aynı düğüm o gözün listesinin başına bağlanır (d->next = header, header = d) ve count artar.", "Liste boşalana kadar tekrarla; döngü bitince *liste_basi zaten NULL."],
     ac:"void listeyi_hash_tablosuna_donusturme(struct hash_tablosu *htable, struct cell **liste_basi){\n    struct cell *d;\n    int i;\n    while(*liste_basi != NULL){\n        d = *liste_basi;\n        *liste_basi = d->next;\n        i = hash(d->anahtar, htable->multiplier, htable->tablo_uzunlugu);\n        d->next = htable->tablo_basi[i].header;\n        htable->tablo_basi[i].header = d;\n        htable->tablo_basi[i].count++;\n    }\n}",
     at:'A → B → D için 3 kovada ASCII kodlarının kalanları 2, 0, 2 olur. D, A’nın önüne geçer. Liste başı artık NULL olur.',
     solDraw:[{cap:'A ve B taşındı', hash:[['B'],[],['A']]}, {cap:'D de taşındı', hash:[['B'],[],['D','A']]}]},
    Object.assign({n:'3', p:30, t:'h6', q:'Her düğüm parent ile ebeveynini, en_son_eklenen ise son eklenen düğümü gösteriyor. Tam ikili ağaç yapısını koruyarak heap’e eleman ekleyen fonksiyonu yazınız.',
     note:'Dersteki gibi max-heap kullanın.'}, heapEkle(false)),
    {n:'4', p:20, t:'h8', q:'AVL ağacı soruları.', subs:[
      {l:'a', p:10, t:'h8', q:'Preorder çıktısı "50 (4) 20 (3) 10 (1) 35 (2) 30 (1) 40 (1) 70 (3) 60 (1) 80 (2) 90 (1)" (parantez içi yükseklik) olan AVL ağacını çiziniz.',
       st:["Preorder'da ilk sayı kök: 50. Sonrakiler BST kuralıyla yerleşir: 50'den küçükler (20 10 35 30 40) solda, büyükler (70 60 80 90) sağda.", "Sol alt ağaç: 20 kök, 10 solunda, 35 sağında; 30 ve 40 da 35'in çocukları.", "Sağ alt ağaç: 70 kök, 60 solunda, 80 sağında, 90 da 80'in sağında.", "Parantezdeki yükseklikler çizimi doğrular: 20 → 3, 35 → 2, 80 → 2."],
       at:'Kök 50 (h=4). Solda 20 (10, 35(30, 40)); sağda 70 (60, 80(—, 90)). Her düğümde denge −1, 0 ya da +1.', draw:[{bst:[50,20,70,10,35,60,80,30,40,90], h:1}]},
      {l:'b', p:10, t:'h8', q:'Bu ağaca anahtarı 25 olan düğüm eklendiğinde oluşan şekli çiziniz.',
       st:["25: 50'nin soluna, 20'nin sağına, 35'in soluna, 30'un soluna eklenir.", "Geri dönerken yükseklikler: 30 → 2, 35 → 3 (denge +1, sorun yok), 20 → sol 1, sağ 3: denge −2.", "25 > 20 ve 25 < 35 (sağ çocuğun soluna eklendi): sağ-sol durumu. Önce 35'te sağ rotasyon (30 yukarı çıkar), sonra 20'de sol rotasyon.", "30 alt ağacın kökü olur: solu 20 (10, 25), sağı 35 (—, 40). 50'nin dengesi 0, başka rotasyon yok."],
       at:'Preorder (yükseklik): 50(4) 30(3) 20(2) 10(1) 25(1) 35(2) 40(1) 70(3) 60(1) 80(2) 90(1). Ödevdeki çizimde 25, 90’ın altında. 25 < 50 olduğu için kökün solunda kalmalı. Animasyonda ağaç kutusuna 50 20 70 10 35 60 80 30 40 90, eklenecek kutusuna 25 yazarak adım adım izleyebilirsin.', draw:[{bst:[50,30,70,20,35,60,80,10,25,40,90], h:1}], anim:'a-avl-ekle'}]}
   ]},

  {id:'f2015', kind:'Final', title:'Final 2015 (sadece cevaplar)', date:'2015', dur:0, pdf:'final-2015-cevaplar.pdf',
   intro:'Elimizde bu sınavın soru kâğıdı yok, iki sorunun cevap dosyası var. Soru metinleri cevaplardan çıkarıldı.',
   qs:[
    {n:'1', t:'h3', q:'Tek yönlü bir listede anahtarı (içeriği) en küçük olan düğümü silen fonksiyonu yazınız.',
     qc: L('struct hucre{', '    int icerik;', '    struct hucre *sonraki;', '};', '', 'void enkucuksil(struct hucre **liste){'),
     tip:'Listeyi bir kez gezerek en küçüğü ve ondan bir öncekini bul. En küçük baştaysa liste başı değişir.',
     st:['Liste boşsa çık.', 'enk = ilk düğüm, enk_once = NULL. Gezerken daha küçük bulursan enk\'i ve öncesini güncelle.', 'enk baştaysa *liste = enk->sonraki; değilse enk_once->sonraki = enk->sonraki.', 'free(enk).'],
     ac: L('void enkucuksil(struct hucre **liste){',
       '    struct hucre *enk, *enk_once = NULL, *once, *g;',
       '    if(*liste == NULL) return;',
       '    enk = *liste;',
       '    once = *liste;',
       '    for(g = (*liste)->sonraki; g != NULL; once = g, g = g->sonraki)',
       '        if(g->icerik < enk->icerik){ enk = g; enk_once = once; }',
       '    if(enk_once == NULL) *liste = enk->sonraki;   // en küçük baştaymış',
       '    else enk_once->sonraki = enk->sonraki;',
       '    free(enk);',
       '}'),
     anim:'a-sil'},
    {n:'4', t:'h7', q:'Boyutları farklı olsa bile iki hash tablosunun içeriklerini karşılaştıran (aynıysa 1, değilse 0 döndüren) fonksiyonu yazınız.', note:'Cevap dosyasındaki yapı için dersteki alan adlarını kullandık. Deneme kâğıdındaki counter alanı burada count olarak geçiyor.', qc: HASH_KOD + '\n\nint aynimi(struct hash_tablosu *t1, struct hash_tablosu *t2){',
     st:['İki tablonun count toplamlarını karşılaştır. Farklıysa içerikler farklıdır.',
         'Her anahtarı aradığın tablonun kendi uzunluğu ve çarpanıyla yeniden hashle.',
         'Aynı anahtar birden çok kez saklanmış olabilir. İki kovada kaç kez geçtiğini karşılaştır. Toplamlar eşitse ve ilk tablonun her anahtarının sayısı aynıysa ikinci tabloda fazladan anahtar kalamaz.'],
     ac:L('int adet(struct hash_tablosu *t, char *anahtar){',
       '    int i = hash(anahtar, t->multiplier, t->tablo_uzunlugu), sayi = 0;',
       '    for(struct cell *p = t->tablo_basi[i].header; p; p = p->next)',
       '        if(strcmp(p->anahtar, anahtar) == 0) sayi++;',
       '    return sayi;',
       '}',
       'int aynimi(struct hash_tablosu *t1, struct hash_tablosu *t2){',
       '    if(!t1 || !t2) return t1 == t2;',
       '    size_t n1 = 0, n2 = 0;',
       '    for(int i = 0; i < t1->tablo_uzunlugu; i++) n1 += t1->tablo_basi[i].count;',
       '    for(int i = 0; i < t2->tablo_uzunlugu; i++) n2 += t2->tablo_basi[i].count;',
       '    if(n1 != n2) return 0;',
       '    for(int i = 0; i < t1->tablo_uzunlugu; i++)',
       '        for(struct cell *p = t1->tablo_basi[i].header; p; p = p->next)',
       '            if(adet(t1, p->anahtar) != adet(t2, p->anahtar)) return 0;',
       '    return 1;',
       '}'),
     at:'A, B ve D anahtarları iki tabloda da birer kez var. Kova sayıları farklı olsa da sonuç 1. Cevap görselindeki eşleşme sayacı A, A için dört çift sayar. Tekrarlı anahtarlarda her anahtarın adetlerini karşılaştırmak gerekir.',
     solDraw:[{cap:'2 kova', hash:[['D','B'],['A']]}, {cap:'3 kova', hash:[['B'],[],['D','A']]}]}
   ]},

  {id:'b2016', kind:'Bütünleme', title:'Bütünleme 2016', date:'2016', dur:0, pdf:'butunleme-2016.pdf',
   intro:'Sınava girenlerin hatırladıklarından derlendi. Özgün notlarda puanlar yok. Deneme kâğıdındaki sol_link ve sag_link alanlarına burada sol ve sag deniyor.',
   qs:[
    {n:'1', t:'h7', q:'Bir hash tablosunda soyadı bilgileri tutuluyor. Silmek istediğimiz soyadını gönderip hash tablosunda bulup silen fonksiyonu yazınız.', note:'Kâğıttaki struct hash yerine dersteki struct hash_tablosu kullanıldı.', qc: HASH_KOD + '\n\nvoid Sil(struct hash_tablosu *hash_table, char *silineceksoyad){',
     st:["Soyadının gözünü hash ile bul.", "O gözün listesinde onceki ve simdiki işaretçileriyle soyadını ara (strcmp).", "Bulunamadıysa çık. Baştaysa header, değilse onceki->next silinen düğümü atlar.", "Önce anahtar stringini, sonra düğümü free et; count azalır."],
     ac:"void Sil(struct hash_tablosu *hash_table, char *silineceksoyad){\n    int h = hash(silineceksoyad, hash_table->multiplier, hash_table->tablo_uzunlugu);\n    struct cell *simdiki = hash_table->tablo_basi[h].header, *onceki = NULL;\n    while(simdiki != NULL && strcmp(simdiki->anahtar, silineceksoyad) != 0){\n        onceki = simdiki;\n        simdiki = simdiki->next;\n    }\n    if(simdiki == NULL) return;\n    if(onceki == NULL) hash_table->tablo_basi[h].header = simdiki->next;\n    else onceki->next = simdiki->next;\n    free(simdiki->anahtar);\n    free(simdiki);\n    hash_table->tablo_basi[h].count--;\n}",
     at:'Bu çözümde anahtar için ayrıca malloc kullanılmıştır. Dersteki delete_dugum_liste aynı işi özyinelemeli yapar. Silmeden önce bağlantıyı düzeltmek gerekir; önce free edip sonra next\'e bakmak hatadır.'},
    {n:'2', t:'h5', q:'Bir ağacın ikili arama ağacı olup olmadığını bulan fonksiyonu yazınız. Koşul sağlanıyorsa 1, aksi hâlde 0 döndürünüz.', qc: L('// kâğıtta düğüm yapısı yok; dersteki yapı varsayıldı', AGAC, '', 'int ikili_agacmi(struct dugum *kok){'),
     note:'Her düğümünün en fazla iki çocuğu olan bir yapıda soru ancak "ikili arama ağacı mı" diye anlamlı; öyle çözüldü.',
     tip:'Sadece çocuğuyla karşılaştırmak yetmez: her düğüm, atalarından gelen alt ve üst sınırın arasında olmalı.',
     st:['Kökte henüz alt veya üst sınır yok. Boş alt ağaç koşulu sağlar.',
         'Düğüm alt sınırdan büyük ve üst sınırdan küçük olmalı. Eşitliği de reddet.',
         'Sola inerken üst sınırı, sağa inerken alt sınırı güncelle. Diğer sınır atadan gelir.'],
     ac:L('int bst_yardimci(struct dugum *d, struct dugum *alt, struct dugum *ust){',
       '    if(d == NULL) return 1;',
       '    if(alt && d->anahtar <= alt->anahtar) return 0;',
       '    if(ust && d->anahtar >= ust->anahtar) return 0;',
       '    return bst_yardimci(d->sol, alt, d) && bst_yardimci(d->sag, d, ust);',
       '}',
       'int ikili_agacmi(struct dugum *kok){',
       '    return bst_yardimci(kok, NULL, NULL);',
       '}'),
     at:'12, 5’in sağında olmasına rağmen 10’un sol alt ağacında kalır. Sonuç 0. Sınırları düğümle tutmak INT_MIN ve INT_MAX anahtarlarına izin verir.',
     solDraw:[{cap:'Üst sınırı aşan 12', tree:[10,[5,null,[12]],[15]]}]},
    {n:'3', t:'h3', q:'Listenin sonunu listenin başı yapan (ya da başını sonu yapan) fonksiyonu yazınız.', qc: L('// kâğıtta düğüm yapısı yok; bu yapı varsayıldı', 'struct hucre{', '    int icerik;', '    struct hucre *sonraki;', '};', '', 'void sonu_bas_yap(struct hucre **liste){'),
     tip:'Son düğümü ve bir öncesini bul. Öncekinin sonraki\'si NULL olur, son düğüm başa geçer.',
     st:["Boş veya tek düğümlü listeyi olduğu gibi bırak.", "Son düğüme kadar ilerle ve bir önceki düğümü sakla.", "Önceki düğümün bağlantısını kes. Sonu eski başa bağla ve başı güncelle. Ters yönde taşırken de önce eski başı ayır."],
     ac: L('void sonu_bas_yap(struct hucre **liste){        // 1→2→3→4 olur 4→1→2→3',
       '    struct hucre *once = NULL, *son;',
       '    if(*liste == NULL || (*liste)->sonraki == NULL) return;',
       '    son = *liste;',
       '    while(son->sonraki != NULL){ once = son; son = son->sonraki; }',
       '    once->sonraki = NULL;          // sondan bir önceki yeni son',
       '    son->sonraki = *liste;',
       '    *liste = son;',
       '}',
       '',
       '// başı sona taşıyan: 1→2→3→4 olur 2→3→4→1',
       'void basi_son_yap(struct hucre **liste){',
       '    struct hucre *ilk, *son;',
       '    if(*liste == NULL || (*liste)->sonraki == NULL) return;',
       '    ilk = *liste;',
       '    son = ilk;',
       '    while(son->sonraki != NULL) son = son->sonraki;',
       '    *liste = ilk->sonraki;',
       '    son->sonraki = ilk;',
       '    ilk->sonraki = NULL;',
       '}'),
     at:'Fonksiyon struct hucre* döndürecek şekilde sorulursa aynı işi yapıp yeni başı return et.'},
    {n:'4', t:'h5', q:'Gönderilen iki düğümün birbiriyle kardeş olup olmadığını bulan fonksiyonu yazınız. İki düğüm kardeş ise 1, değil ise 0 döndürecek.', qc: L('// kâğıtta düğüm yapısı yok; dersteki yapı varsayıldı', AGAC, '', 'int kardesmi(struct dugum *kok, struct dugum *A, struct dugum *B){'),
     tip:'Bu sefer anahtar değil düğüm adresleri geliyor. Bir düğümün sol ve sağ çocuğu A ile B ise kardeştirler.',
     st:["Kök veya aranan adreslerden biri boşsa 0 döndür.", "Sol ve sağ çocuk adreslerini A ve B ile iki sırada da karşılaştır.", "Eşleşme yoksa alt ağaçları tara. Birinde ortak ebeveyn bulunması yeterlidir."],
     ac: L('int kardesmi(struct dugum *kok, struct dugum *A, struct dugum *B){', '    if(kok == NULL || A == NULL || B == NULL) return 0;', '    if((kok->sol == A && kok->sag == B) || (kok->sol == B && kok->sag == A)) return 1;', '    return kardesmi(kok->sol, A, B) || kardesmi(kok->sag, A, B);', '}'),
     at:'Her ikili ağaçta çalışır, O(n). 2024 vizesinde aynı soru anahtarlarla soruldu.'},
    {n:'5', t:'h5', q:'Aşağıdaki soruları cevaplayınız.', subs:[
      {l:'a', t:'h5', q:'İkili ağaç nedir, hangi özellikleri taşıması gerekir? Örnek vererek açıklayınız.', st:['Her düğümün sol ve sağ bağlantılarını say.', 'Örnekte 50’nin iki, 25 ve 100’ün sıfır çocuğu var.'], draw:[{tree:[50,[25],[100]]}], at:'Her düğümün en fazla iki çocuğu (sol ve sağ) olan ağaçtır. İkili arama ağacında ayrıca her düğümün solundakiler ondan küçük, sağındakiler büyüktür. Örnek: 50 kökünde solda 25, sağda 100.'},
      {l:'b', t:'h8', q:'AVL ağacı nedir, hangi özellikleri taşıması gerekir? Örnek vererek açıklayınız.', st:['Önce arama ağacı sırasını kontrol et.', 'Yapraklardan başlayarak iki tarafın yüksekliklerini karşılaştır. Örnekte kökün sol yüksekliği 2, sağ yüksekliği 1.'], draw:[{bst:[30,20,40,10],h:1}], at:'Her düğümde sol ve sağ alt ağaç yükseklik farkı en fazla 1 olan ikili arama ağacıdır; ekleme ve silmede bu koşul döndürmelerle korunur.'},
      {l:'c', t:'h6', q:'Heap ağacı nedir, hangi özellikleri taşıması gerekir? Örnek vererek açıklayınız.', st:['Seviyelerin soldan sağa boşluksuz dolduğunu doğrula.', 'Örnekte 98 ≥ 78 ve 92, 78 ≥ 52 ve 56, 92 ≥ 44 ve 84. Min-heap için eşitsizlikler ters yöndedir.'], at:'Tam (complete) bir ikili ağaçtır, yani son seviye hariç bütün seviyeler dolu ve son seviye soldan doludur. Max heap\'te her ebeveyn çocuklarından büyük ya da eşittir; bu yüzden en büyük eleman köktedir. Dizide tutulur: i\'nin çocukları 2i+1 ve 2i+2.', draw:[{heap:[98,78,92,52,56,44,84]}]}]}
   ]},

  {id:'f0708', kind:'Final', title:'Final 2007-2008', date:'2008', dur:0, pdf:'final-2008.pdf',
   intro:'Her soru 25 puan. Eski ama dört sorunun dördü de vize konusu.',
   qs:[
    {n:'1', p:25, t:'h3', q:'Sıralı, çift yönlü ve dairesel listede head → 10 ⇄ 20 ⇄ 30 ← tail. Son düğümün next alanı başı, ilk düğümün prev alanı sonu gösteriyor. Buna göre bu listeye eleman eklemeyi amaçlayan ve prototipi aşağıda verilen fonksiyonu yazınız. Eleman başarılı bir şekilde eklenirse fonksiyon true, aksi hâlde false döndürmeli.',
     qc: L('struct yapi {', '    int val;', '    struct yapi *next;', '    struct yapi *prev;', '};', '', 'bool ekle(int eleman, struct yapi **head, struct yapi **tail){'),
     tip:'Dairesel listede NULL aramak döngüyü bitirmez. Aramayı en geç tail üzerinde durdur.',
     st:['Yeni düğüm için yer ayır. Liste boşsa iki bağlantıyı da kendisine yönelt ve iki ucu güncelle.',
         'İlk büyük veya eşit değeri ara. Kuyruktan da büyükse ekleme yeri kuyruk ile baş arasındadır.',
         'Yeni düğümü iki komşusuna, sonra komşularını yeni düğüme bağla. Başa veya sona eklediysen ilgili işaretçiyi değiştir.'],
     ac:L('#include <stdbool.h>',
       'bool ekle(int eleman, struct yapi **head, struct yapi **tail){',
       '    struct yapi *y = malloc(sizeof *y);',
       '    if(y == NULL) return false;',
       '    y->val = eleman;',
       '    if(*head == NULL){',
       '        y->next = y->prev = y;',
       '        *head = *tail = y;',
       '        return true;',
       '    }',
       '    struct yapi *p = *head;',
       '    while(p != *tail && p->val < eleman) p = p->next;',
       '    bool sona = p->val < eleman;',
       '    if(sona) p = *head;',
       '    y->next = p;',
       '    y->prev = p->prev;',
       '    y->prev->next = y;',
       '    p->prev = y;',
       '    if(sona) *tail = y;',
       '    else if(p == *head) *head = y;',
       '    return true;',
       '}'),
     at:'Eşit değerler art arda tutulur. 40 eklenince tail artık 40’ı gösterir. 40’ın next bağlantısı 10’a, 10’un prev bağlantısı 40’a gider.'},
    {n:'2', p:25, t:'h5', q:'İkili bir ağacın derinliğini bulan derinlik isimli bir fonksiyon yazınız. Ağacın derinliği köke en uzak yaprağın köke olan uzaklığıdır; ağaçta sadece kök varsa derinlik 0\'dır.',
     qc: L('struct CELL{', '    int element;', '    struct CELL *right, *left;', '};', '', 'int derinlik(struct CELL *root){'),
     tip:'Sadece kök varsa 0 olması için boş ağaca −1 de.',
     st:["Boş ağaç için −1 dön. Bu sayede iki boş çocuğu olan yaprakta sonuç 0 çıkar.", "İki alt ağacı ayrı ayrı çöz ve büyük derinliğe kökten gelen bir kenar ekle."],
     ac: L('int derinlik(struct CELL *root){', '    int sol, sag;', '    if(root == NULL) return -1;          // böylece tek kök 0 olur', '    sol = derinlik(root->left);', '    sag = derinlik(root->right);', '    return 1 + (sol > sag ? sol : sag);', '}')},
    {n:'3', t:'h5', p:25, q:'Farklı anahtarlara sahip ikili arama ağaçlarını düşünelim.', subs:[
      {l:'a', q:'Inorder taraması aynı olan iki ikili ağaç birbirinin aynısı mıdır? Bunu inorder sırası 15 20 25 27 30 60 75 80 olan iki ağaç için gösteriniz.', st:['Aynı anahtarlarla bir ağacı 30, diğerini 60 köküyle kur.', 'Her ikisinde de sol alt ağaç, kök, sağ alt ağaç sırasını izle.'], at:'Hayır. Kökler farklı olsa da iki tarama da 15 20 25 27 30 60 75 80 verir.', draw:[{cap:'kök 30', bst:[30,20,15,25,27,60,75,80]}, {cap:'kök 60', bst:[60,25,20,15,30,27,75,80]}]},
      {l:'b', q:'Preorder taraması aynı olan iki ikili ağaç birbirinin aynısı mıdır? Bunu preorder sırası 30 20 15 25 27 70 60 80 75 olan iki ağaç için gösteriniz.', st:['İlk anahtar 30 köktür. 20, 15, 25 ve 27 sol alt ağacı oluşturur.', '70 ile sağ alt ağaç başlar. Aynı ayırmayı her alt ağaçta tekrarla.'], at:'İkili arama ağacıysa evet: preorder sırasıyla eklersen hep aşağıdaki ağaç çıkar. Genel ikili ağaçta (sıralı değilse) hayır.', draw:[{bst:[30,20,15,25,27,70,60,80,75]}]}]},
    Object.assign({n:'4', p:25, t:'h6', q:'Bir dizinin heap koşulunu sağlayıp sağlamadığını bulan heapmi fonksiyonunu yazınız. last_index son elemanın indeksidir.',
     note:'Dersteki gibi max-heap kullanın.'}, heapKontrol(false))
   ]},

  {id:'diger', kind:'Final', title:'Yılı belli olmayan sayfalar', date:'2023–2025', dur:0, pdf:'final-butunleme-2023-2025.pdf',
   intro:'Farklı sınavlardan tarihi okunmayan sorular konuya göre bir araya getirildi. Diğer Çıkmış Sorular derlemesindeki kardeşlik ve heapify soruları 2024-2025 vizesinde (2 ve 4), dizi tipleri ve heapify sorusu 2023-2024 vizesinde (4) yer alıyor.',
   qs:[
    {n:'1', key:'diger.2', p:25, t:'h7', q:'Hash tablosu ve liste düğüm tanımlamaları verilmektedir. Parametre olarak verilen hash tablosundaki düğümlerden tek bir liste oluşturan ve hash tablosunu yok eden fonksiyonu yazınız (malloc yapılmayacak).', qc: HASH.replace('char *anahtar;', 'char *key;') + '\n\nvoid hash_tablosundan_liste_olustur(struct hash_tablosu **htable, struct cell **lbasi){',
     st:["Gözleri sırayla dolaş; boş olmayan her gözün listesini bir öncekinin sonuna bağla (ilk listeyse *lbasi o olur).", "son işaretçisi her seferinde eklenen listenin son düğümüne kadar ilerler.", "Düğümlere dokunulmaz (malloc ya da free yok), sadece next'ler bağlanır.", "Sonra tablo_basi dizisi ve tablo yapısı free edilir, *htable = NULL."],
     ac:"void hash_tablosundan_liste_olustur(struct hash_tablosu **htable, struct cell **lbasi){\n    struct cell *son = NULL, *h;\n    int i;\n    *lbasi = NULL;\n    if(*htable == NULL) return;\n    for(i = 0; i < (*htable)->tablo_uzunlugu; i++){\n        h = (*htable)->tablo_basi[i].header;\n        if(h == NULL) continue;\n        if(*lbasi == NULL) *lbasi = h;\n        else son->next = h;\n        son = h;\n        while(son->next != NULL) son = son->next;\n    }\n    free((*htable)->tablo_basi);\n    free(*htable);\n    *htable = NULL;\n}",
     at:'Parametre struct hash_tablosu ** olduğu için çağıranın işaretçisi de NULL yapılabiliyor; "tabloyu yok et" bunu istiyor.'},
    {n:'2', key:'diger.4', p:25, out:1, q:'Kruskal çalıştıktan sonra iki düğüm aynı kapsayan ağaçta ise 1, aksi hâlde 0 döndürünüz. Ek fonksiyon yazmadan verilen kodu tamamlayınız.',
     qc:L('struct Edge { int source, destination, weight; };',
          'struct GraphKruskal { int VerticesCount, EdgesCount; struct Edge *Edge; };',
          'struct Subset { int parent, rank; };',
          'void Kruskal(int (*)[TEST_SIZE], struct Edge **, int *, struct Subset **);', '',
          'int dugumler_ayni_spanning_tree_demi(struct GraphKruskal g, int dugum1, int dugum2){',
          '    struct Edge *result; struct Subset *subsets;',
          '    int result_size, adjlist[TEST_SIZE][TEST_SIZE];',
          '    initialize_adjacency_matrix(g, adjlist, 0);',
          '    Kruskal(adjlist, &result, &result_size, &subsets);'),
     st:['Her düğümün parent bağlantısını kendisini gösteren bir köke kadar izle. rank yalnız birleştirme sırasında kullanılır.',
         'İki kök aynıysa iki düğüm aynı bileşendedir. Örneğin 2→1→0 ve 3→0 için doğrudan ebeveynler farklı olsa da sonuç 1 olur.'],
     ac:L('    while(subsets[dugum1].parent != dugum1)',
          '        dugum1 = subsets[dugum1].parent;',
          '    while(subsets[dugum2].parent != dugum2)',
          '        dugum2 = subsets[dugum2].parent;',
          '    int ayni = (dugum1 == dugum2);',
          '    free(result);', '    free(subsets);', '    return ayni;', '}'),
     at:'Kod, Kruskal’ın iki diziyi dinamik ayırıp sahipliğini çağırana verdiğini varsayar.'},
    {n:'3', q:'Farklı sayfalardan kısa sorular.', subs:[
      {l:'a', key:'diger.5g', t:'h8', q:'"Dengeli ikili arama ağacında farklı iki yaprak düğümünden kök düğüme olan yolların uzunlukları farkı en fazla 1\'dir" ifadesinin doğru olup olmadığını Evet ya da Hayır şeklinde cevaplayınız.', at:'Hayır. Denge koşulu her düğümün alt ağaç yükseklikleriyle ilgilidir; yaprak derinlikleri arasında 2 ya da daha fazla fark olabilir.'},
      {l:'b', key:'diger.5h', t:'h1', q:'Bir fonksiyonda tanımlı yerel bir değişkenin adresini geri döndürmek anlamsal hataya yol açar ifadesinin doğru olup olmadığını Evet ya da Hayır şeklinde cevaplayınız.', at:'Evet. Fonksiyon bitince yerel değişkenin stack\'teki yeri geçersiz olur; o adresi kullanmak tanımsız davranıştır.'}]}
   ]}
  ];
  // Kaynak sorular ve çözümler ortak, bankanın cevapları ve ilerlemesi ayrı.
  var bank = {id:'banka', kind:'Soru bankası', title:'Final ve Bütünleme Soru Bankası', date:'2007–2026',
    intro:'Altı final ve bütünleme kâğıdından 23 soru ile 2020–2021 vizesinden 5 soru. Önceki cevaplarını korumak için 2025–2026 finali 25–28. sıralara eklendi.',
    qs:[]};
  ['b2223','f2021','b2016','f2015','f0708','v2021','f2526'].forEach(function(id){
    var exam = EX.find(function(e){ return e.id === id; });
    exam.qs.forEach(function(q){
      var item = Object.assign({}, q, {n:String(bank.qs.length + 1), source:exam.title + ' · Soru ' + q.n, pdf:exam.pdf, examId:id});
      if((id === 'f2021' && q.n === '3') || (id === 'f0708' && q.n === '4')){
        Object.assign(item, id === 'f2021' ? heapEkle(true) : heapKontrol(true));
        item.note = 'Soru bankasındaki gibi min-heap kullanın.';
      }
      bank.qs.push(item);
    });
  });
  EX.push(bank);
  window.VY_EX = EX;
})();

// ---------- çıkmış sınav sayfaları: sınav listesi, her sınav için çözülebilir sayfa
(function(){
  if(typeof document === 'undefined') return;
  var EX = window.VY_EX || [], hl = window.VY_HL || function(s){ return esc(s); }, LIB = window.VY_ANIM_LIB || {};
  var esc = function(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); };
  var CK = 'kaynaklar/veri-yapilari/cikmis/';
  var WEEK = {h1:'Hafta 1 · Diziler', h2:'Hafta 2 · Matris', h3:'Hafta 3 · Listeler', h4:'Hafta 4 · Yığın', h5:'Hafta 5 · BST', h6:'Hafta 6 · Heap', h7:'Hafta 7 · Hash', h8:'Hafta 8 · AVL', h9:'Hafta 9 · Red-black'};
  var animTitle = {}; (window.VY_ANIMS || []).forEach(function(a){ animTitle[a.id] = a.title; });
  var store = {
    get: function(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
    set: function(k, v){ try { localStorage.setItem(k, v); } catch(e){} }
  };
  var OK = {}; try { OK = JSON.parse(store.get('vy.exok') || '{}') || {}; } catch(e){ OK = {}; }

  // çizimler: heap dizisi, BST ekleme sırası ya da [anahtar, sol, sağ] biçiminde ağaç
  function bstSpec(keys){
    function ins(t, k){ if(!t) return [k, null, null]; if(k < t[0]) t[1] = ins(t[1], k); else t[2] = ins(t[2], k); return t; }
    var root = null; keys.forEach(function(k){ root = ins(root, k); }); return root;
  }
  function treeState(spec, marked){
    var st = {nodes:{}, root:null, ptrs:{}, hl:[], vis:[], path:[], gone:[]}, n = 0;
    (function mk(t, set){ if(!t) return set(null); var id = 'd' + (n++); st.nodes[id] = {k:t[0], l:null, r:null}; set(id);
      if(marked && marked.indexOf(t[0]) >= 0) st.hl.push(id);
      mk(t[1], function(c){ st.nodes[id].l = c; }); mk(t[2], function(c){ st.nodes[id].r = c; }); })(spec, function(id){ st.root = id; });
    return st;
  }
  function withH(st){   // düğümlerin altına yükseklik
    (function h(id){ if(id == null) return 0; var n = st.nodes[id], v = Math.max(h(n.l), h(n.r)) + 1; n.s = 'h=' + v; return v; })(st.root);
    return st;
  }
  function graphSvg(rows){
    var xy = [[40,56],[140,56],[140,146],[240,56],[140,226],[240,146],[340,100],[440,160],[440,56]];
    var width = rows.length > 6 ? 470 : 280, edges = '', labels = '', nodes = '', desc = [];
    rows.forEach(function(row, i){
      var x = xy[i][0], y = xy[i][1];
      nodes += '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#edf6ff" stroke="#255784"/>' +
        '<text x="' + x + '" y="' + (y+5) + '">' + i + '</text>';
      row.forEach(function(edge){
        var j = edge[0], u = xy[j][0], v = xy[j][1];
        // 0→3 yayını 1’in üzerinden, 2→0 yayını ters kenarın dışından geçir.
        var cx = (x+u)/2, cy = (y+v)/2;
        if(i === 0 && j === 3) cy -= 74;
        if(i === 2 && j === 0){ cx = 20; cy = 146; }
        var a = Math.atan2(v-cy, u-cx), tx = u-16*Math.cos(a), ty = v-16*Math.sin(a);
        edges += '<path d="M' + x + ' ' + y + ' Q' + cx + ' ' + cy + ' ' + tx + ' ' + ty + '" fill="none" stroke="#476178" stroke-width="1.6"/>' +
          '<path d="M0 0 L-9 -4 L-9 4 Z" fill="#476178" transform="translate(' + tx + ' ' + ty + ') rotate(' + (a*180/Math.PI) + ')"/>';
        if(edge.length > 1) labels += '<text x="' + (x+2*cx+tx)/4 + '" y="' + ((y+2*cy+ty)/4+5) + '" stroke="white" stroke-width="5" paint-order="stroke">' + edge[1] + '</text>';
        desc.push(i + '→' + j + (edge.length > 1 ? ' (' + edge[1] + ')' : ''));
      });
    });
    return '<svg role="img" aria-label="Yönlü graf. ' + esc(desc.join(', ')) + '" width="' + width + '" height="252" viewBox="0 0 ' + width + ' 252" text-anchor="middle" font-size="15" fill="#163857">' + edges + labels + nodes + '</svg>';
  }
  function drawTree(d){
    var state = treeState(d.tree || bstSpec(d.bst), d.marked);
    return LIB.DRAW.tree(d.h ? withH(state) : state);
  }
  function draws(list){
    if(!list || !list.length || !LIB.DRAW) return '';
    return '<div class="ex-figs">' + list.map(function(d){
      var svg = d.graph ? graphSvg(d.graph) : d.hash ? LIB.DRAW.hash({rows:d.hash.map(function(list){ return {c:list.length, list:list}; })}) :
        d.heap ? LIB.DRAW.heap({a:d.heap, n:d.heap.length, hl:[], sw:[]}) : drawTree(d);
      return '<figure class="ex-fig">' + svg + (d.cap ? '<figcaption>' + esc(d.cap) + '</figcaption>' : '') + '</figure>';
    }).join('') + '</div>';
  }
  function pts(x){ return x.p ? '<span class="exq-pts">' + x.p + ' puan</span>' : ''; }
  function ptsOf(q){
    if(q.p) return q.p;
    if(!q.subs || q.subs.some(function(s){ return !s.p; })) return 0;
    return q.subs.reduce(function(sum, s){ return sum + s.p; }, 0);
  }
  function hasSol(x){ return !!(x.ac || x.at || (x.st && x.st.length)); }
  function solution(x, withDraw){
    var h = '';
    if(x.st && x.st.length) h += '<ol class="fn-steps">' + x.st.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>';
    if(x.ac) h += '<pre class="code hl">' + hl(x.ac) + '</pre>';
    if(x.at) h += x.at.indexOf('\n') >= 0 ? '<pre class="code">' + esc(x.at) + '</pre>' : '<p class="ex-at">' + esc(x.at) + '</p>';
    h += draws(x.solDraw);
    if(withDraw) h += draws(x.draw);
    if(x.anim && animTitle[x.anim]) h += '<div class="chips"><a class="chip anim" style="white-space:normal" href="#' + x.anim + '">▶ Adım adım izle: ' + esc(animTitle[x.anim]) + '</a></div>';
    return h;
  }
  function work(key, rows, x, withDraw){
    var h = '<textarea class="ex-ans" rows="' + rows + '" data-k="' + key + '" placeholder="Cevabını buraya yaz, sonra çözümle karşılaştır (bu tarayıcıda saklanır)" spellcheck="false"></textarea>';
    if(x.tip) h += '<details class="ex-tip"><summary>İpucu</summary><p>' + esc(x.tip) + '</p></details>';
    h += '<details class="ex-sol"><summary>Çözümü ve cevabı göster</summary><div class="ex-solb">' + solution(x, withDraw) + '</div></details>';
    h += '<label class="ex-ok"><input type="checkbox" data-ok="' + key + '"' + (OK[key] ? ' checked' : '') + '> Doğru yaptım</label>';
    return h;
  }
  function outNote(x){ return '<p class="ex-out">' + (hasSol(x) ? 'Graf konusu: elimizdeki ders materyalinde (hafta 1–9) yok. Çözümü aşağıda.' : 'Graf konusu: elimizdeki ders materyalinde (hafta 1–9) yok, çözüm eklenmedi. Sorunun tamamı kâğıdın PDF\'inde.') + '</p>'; }
  // Taşınan soruların önceki cevap ve ilerleme kayıtlarını koru.
  function answerKey(e, q, s){
    var base = q.key || e.id + '.' + q.n;
    return s ? (s.key || base + s.l) : base;
  }
  function question(e, q){
    var key = answerKey(e, q), h = '<article class="exq' + (q.out ? ' out' : '') + '">';
    h += '<div class="exq-top"><span class="exq-no">' + (q.n === '?' ? 'Soru' : 'Soru ' + esc(q.n)) + '</span>' + (ptsOf(q) ? '<span class="exq-pts">' + ptsOf(q) + ' puan</span>' : '') +
      (q.t && WEEK[q.t] ? '<a class="chip" href="#' + q.t + '">' + WEEK[q.t] + '</a>' : '') + (q.out ? '<span class="tag wait">Graf · hafta 1–9 dışında</span>' : '') + '</div>';
    if(q.source) h += '<p class="muted"><a href="#s-' + q.examId + '">' + esc(q.source) + '</a>' +
      (q.pdf ? ' · <a href="' + CK + q.pdf + '" target="_blank" rel="noopener">PDF ↗</a>' : '') + '</p>';
    h += '<p class="exq-q">' + esc(q.q) + '</p>';
    if(q.note) h += '<p class="fn-note"><b>Not:</b> ' + esc(q.note) + '</p>';
    if(q.qc) h += '<pre class="code hl">' + hl(q.qc) + '</pre>';
    h += draws(q.draw);   // sorunun kendi şekilleri (şıklardaki şekiller cevaba ait)
    if(q.subs){
      h += q.subs.map(function(s){
        var k = answerKey(e, q, s);
        return '<div class="exs' + (s.out ? ' out' : '') + '"><p class="exs-q"><b>' + esc(s.l) + ')</b> ' + esc(s.q) + (s.p ? ' <span class="exq-pts">(' + s.p + ' puan)</span>' : '') + (s.out ? ' <span class="tag wait">Graf · hafta 1–9 dışında</span>' : '') + '</p>' +
          draws(s.fig) + (s.qc ? '<pre class="code hl">' + hl(s.qc) + '</pre>' : '') +
          (hasSol(s) ? work(k, s.ac ? 6 : 2, s, true) : outNote(s)) + '</div>';
      }).join('');
    } else if(hasSol(q)){
      if(q.out) h += outNote(q);
      h += work(key, q.ac ? 8 : 3, q, false);
    } else h += outNote(q);
    return h + '</article>';
  }
  function countOk(e){
    var total = 0, ok = 0;
    e.qs.forEach(function(q){ (q.subs ? q.subs.map(function(s){ return [answerKey(e, q, s), s]; }) : [[answerKey(e, q), q]]).forEach(function(p){ if(hasSol(p[1])){ total++; if(OK[p[0]]) ok++; } }); });
    return {ok:ok, total:total};
  }
  var main = document.querySelector('main');
  EX.forEach(function(e, i){
    var sec = document.createElement('section');
    sec.className = 'view'; sec.dataset.view = 's-' + e.id; sec.hidden = true;
    var total = e.id === 'banka' || e.id === 'diger' ? 0 : e.qs.reduce(function(s, q){ return s + ptsOf(q); }, 0), prev = EX[i - 1], next = EX[i + 1];
    sec.innerHTML = '<a class="back" href="#cikmis">← Bütün sınavlar</a>' +
      '<div class="view-head"><span class="label">' + esc(e.kind) + ' · ' + esc(e.date) + '</span><h1>' + esc(e.title) + '</h1>' +
      '<p class="muted" style="max-width:70ch">' + (e.intro ? esc(e.intro) + ' ' : '') + e.qs.length + ' soru' + (total ? ' · ' + total + ' puan' : '') + (e.dur ? ' · ' + e.dur + ' dakika' : '') + '. Önce kendin çöz, sonra çözümü aç. Doğru yaptıklarını işaretle.</p></div>' +
      '<div class="toolbar ex-bar">' + (e.dur ? '<button class="btn" type="button" data-timer>⏱ ' + e.dur + ' dakika başlat</button><span class="ex-clock" data-clock></span>' : '') +
      '<button class="btn" type="button" data-openall>Bütün çözümleri aç</button><span class="ex-score" data-score></span>' +
      (e.pdf ? '<a class="btn" href="' + CK + e.pdf + '" target="_blank" rel="noopener">Kâğıdın kendisi (PDF)</a>' : '') + '</div>' +
      '<div class="ex-list">' + e.qs.map(function(q){ return question(e, q); }).join('') + '</div>' +
      '<div class="pager">' + (prev ? '<a class="btn" href="#s-' + prev.id + '">← ' + esc(prev.title) + '</a>' : '<a class="btn" href="#cikmis">← Bütün sınavlar</a>') +
      (next ? '<a class="btn" href="#s-' + next.id + '">' + esc(next.title) + ' →</a>' : '<a class="btn" href="#cikmis">Bütün sınavlar →</a>') + '</div>';
    main.appendChild(sec);
    var score = sec.querySelector('[data-score]');
    function paint(){ var c = countOk(e); score.textContent = c.total ? 'Doğru: ' + c.ok + ' / ' + c.total : ''; }
    paint();
    sec.querySelectorAll('textarea[data-k]').forEach(function(t){
      t.value = store.get('vy.ex.' + t.dataset.k) || '';
      t.addEventListener('input', function(){ store.set('vy.ex.' + t.dataset.k, t.value); });
    });
    sec.addEventListener('change', function(ev){
      var c = ev.target.closest('input[data-ok]'); if(!c) return;
      if(c.checked) OK[c.dataset.ok] = 1; else delete OK[c.dataset.ok];
      store.set('vy.exok', JSON.stringify(OK)); paint(); paintIndex();
    });
    var all = sec.querySelector('[data-openall]'), open = false;
    all.addEventListener('click', function(){
      open = !open;
      sec.querySelectorAll('details.ex-sol').forEach(function(d){ d.open = open; });
      all.textContent = open ? 'Bütün çözümleri kapat' : 'Bütün çözümleri aç';
    });
    var tb = sec.querySelector('[data-timer]'), clock = sec.querySelector('[data-clock]'), timer = null, end = 0;
    if(tb) tb.addEventListener('click', function(){
      if(timer){ clearInterval(timer); timer = null; tb.textContent = '⏱ ' + e.dur + ' dakika başlat'; clock.textContent = ''; return; }
      end = Date.now() + e.dur * 60000; tb.textContent = 'Süreyi durdur';
      var tick = function(){ var s = Math.max(0, Math.round((end - Date.now()) / 1000));
        clock.textContent = s ? Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2) + ' kaldı' : 'Süre doldu';
        if(!s){ clearInterval(timer); timer = null; tb.textContent = '⏱ Yeniden başlat'; } };
      tick(); timer = setInterval(tick, 1000);
    });
  });

  // sınav listesi
  var idx = document.getElementById('ex-index');
  function paintIndex(){
    if(!idx) return;
    var latest = EX.find(function(e){ return e.kind === 'Final'; });
    var groups = [['Vizeler', EX.filter(function(e){ return e.kind === 'Vize'; })], ['Final, bütünleme ve ek sınav', EX.filter(function(e){ return (e.kind === 'Final' && e !== latest) || e.kind === 'Bütünleme' || e.kind === 'Ek sınav'; })]];
    var bank = EX.find(function(e){ return e.id === 'banka'; });
    var progress = countOk(bank);
    var done = countOk(latest);
    idx.innerHTML = '<div class="grid"><a class="card" href="#s-' + latest.id + '"><span class="label">En yeni final · ' + esc(latest.date) + '</span><h3>' + esc(latest.title) + '</h3>' +
      '<p class="desc">Hash tablosundan liste oluştur, Kruskal ağacında yol bul ve AVL döndürmelerini çiz. Graf ve karmaşıklık sorularını yanıtla.</p>' +
      '<div class="foot"><span class="meta">' + latest.qs.length + ' soru · ' + latest.dur + ' dakika' + (done.ok ? ' · ' + done.ok + '/' + done.total + ' doğru' : '') + '</span><span class="go">Çöz →</span></div></a>' +
      '<a class="card" href="#s-banka"><span class="label">7 sınavdan seçki</span><h3>' + esc(bank.title) + '</h3>' +
      '<p class="desc">23 final ve bütünleme sorusuyla 5 vize sorusunu çöz. 2025–2026 finalinin dört sorusunu bankanın sonunda bulabilirsin.</p>' +
      '<div class="foot"><span class="meta">' + bank.qs.length + ' soru' + (progress.ok ? ' · ' + progress.ok + '/' + progress.total + ' doğru' : '') +
      '</span><span class="go">Çöz →</span></div></a></div>' + groups.map(function(g){
      return '<div class="section"><div class="section-title"><h2>' + g[0] + '</h2>' + (g[0] === 'Vizeler' ? '<p>Vize sınavının kendisi bunlar: önce bunları çöz</p>' : '<p>Graf soruları hafta 1–9 kapsamının dışında olduğu için ayrıca işaretlendi.</p>') + '</div><div class="grid">' + g[1].map(function(e){
        var weeks = [], inScope = 0, c = countOk(e);
        e.qs.forEach(function(q){ if(!q.out) inScope++; [q].concat(q.subs || []).forEach(function(x){ if(x.t && weeks.indexOf(x.t) < 0) weeks.push(x.t); }); });
        weeks.sort();
        return '<a class="card" href="#s-' + e.id + '"><span class="label">' + esc(e.kind) + ' · ' + esc(e.date) + '</span><h3>' + esc(e.title) + '</h3>' +
          '<p class="desc">' + (weeks.length ? weeks.map(function(w){ return WEEK[w].split(' · ')[1]; }).join(', ') : 'Graf') + '</p>' +
          '<div class="foot"><span class="meta">' + e.qs.length + ' soru' + (inScope < e.qs.length ? ' · ' + (e.qs.length - inScope) + '\'i graf' : '') + (c.ok ? ' · ' + c.ok + '/' + c.total + ' doğru' : '') + '</span><span class="go">Çöz →</span></div></a>';
      }).join('') + '</div></div>';
    }).join('');
  }
  paintIndex();

  // hafta sayfalarına o konudan çıkmış sorular
  document.addEventListener('DOMContentLoaded', function(){
    Object.keys(WEEK).forEach(function(w){
      var sec = document.querySelector('[data-view="' + w + '"] .read > section'); if(!sec) return;
      var links = [];
      EX.forEach(function(e){ if(e.id === 'banka') return; e.qs.forEach(function(q){ if(!q.out && (q.t === w || (q.subs || []).some(function(s){ return s.t === w && !s.out; }))) links.push('<a class="chip" href="#s-' + e.id + '">' + esc(e.title.replace(' (ödev)', '').replace(' (telafi ödevi)', '')) + ' · ' + (q.n === '?' ? 'hash sorusu' : esc(q.n) + '. soru') + '</a>'); }); });
      if(!links.length) return;
      var box = sec.querySelector('.kod-week');
      if(!box){ box = document.createElement('div'); box.className = 'kod-week'; var head = sec.querySelector('.sec-head'); if(head) head.insertAdjacentElement('afterend', box); else sec.insertBefore(box, sec.firstChild); }
      var row = document.createElement('div'); row.className = 'chips';
      row.innerHTML = '<span class="lbl-sm">Bu konudan çıkmış sorular</span>' + links.join('');
      box.appendChild(row);
    });
  });
})();
