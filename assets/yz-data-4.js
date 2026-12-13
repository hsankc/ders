// Yapay Zeka · 4. kısım: final konuları (10–13. hafta). Bölüm numaraları 10–14 (iç numara no 12–16).
(function(){
  var R = String.raw;
  var Y = window.YZ, P = Y.parts;
  var G1 = 'Final · Bilgisayarlı görü ve NLP', G2 = 'Final · Sıralı modeller ve Transformer';

  // ---------------------------------------------------------------- 10
  P.push({
    no: 12, num: 10, fin: 1, hafta: 'Hafta 10–11', grp: G1, title: 'Bilgisayarlı görü ve CNN',
    ozet: R`Görüntü işleme ile bilgisayarlı görü farkı, görüntünün matris temsili, anlamsal uçurum, MLP'nin görüntüde iki sorunu, evrişim, ReLU, pooling, çıktı boyutu formülü, MNIST ağının boyut boyut takibi; CNN mimarileri, YOLO, bölütleme türleri ve MediaPipe.`,
    konu: [
      {h: R`Görüntü işleme mi, bilgisayarlı görü mü?`, tbl: {h: ['', 'Görüntü işleme', 'Bilgisayarlı görü'], r: [
        [R`**Amaç**`, R`Resmi iyileştirmek/değiştirmek`, R`Resmi anlamlandırıp karar üretmek`],
        [R`**Girdi → çıktı**`, R`Resim → resim`, R`Resim → karar ("kedi", "yaya var")`],
        [R`**Örnek**`, R`Kontrast, bulanıklaştırma, renk ayarı`, R`Sınıflandırma, nesne tespiti, yüz tanıma`]]}},
      {h: R`Görüntü bir sayı matrisidir`, li: [
        R`Gri görüntü: **Yükseklik × Genişlik**, her piksel 0 (siyah) – 255 (beyaz).`,
        R`Renkli görüntü: **Yükseklik × Genişlik × 3** (R, G, B kanalları).`,
        R`**Anlamsal uçurum (semantic gap):** insanın gördüğü "kedi" kavramı ile bilgisayarın gördüğü 0–255 sayı matrisi arasındaki fark. Derin öğrenmenin amacı bu uçurumu kapatmak.`]},
      {h: R`Klasik özellik çıkarımı ve filtre`, li: [
        R`Derin öğrenme öncesi özellikler **elle tasarlanırdı** (hand-crafted): kenar/köşe için **Sobel, Canny, Harris**.`,
        R`**Filtre (kernel):** görüntü üzerinde kaydırılan küçük (örn. 3×3) matris. Her konumda eleman eleman çarpım + toplam → o özelliğin (örn. dikey kenar) vurgulandığı **öznitelik haritası**.`,
        R`CNN'in farkı: filtre değerlerini **kendisi öğrenir**.`]},
      {h: R`Neden düz MLP değil?`, ol: [
        R`**Uzamsal bilgi kaybı:** flatten ile komşu piksellerin yan yana olma bilgisi kaybolur.`,
        R`**Parametre patlaması:** 1000×1000 RGB = 3.000.000 giriş; ilk katmanda 1000 nöron olsa bile **3 milyar** ağırlık.`]},
      {h: R`CNN mimarisi`, li: [
        R`**Özellik öğrenme:** (Evrişim + ReLU → Pooling) × birkaç kez.`,
        R`**Sınıflandırma:** Flatten → Tam bağlı (Dense) → Softmax.`,
        R`İlk katmanlar kenar, sonrakiler şekil, en derinler nesne parçası öğrenir.`]},
      {h: R`Evrişim katmanı`, f: [R`W_{out} = \left\lfloor \frac{W_{in} - K + 2P}{S} \right\rfloor + 1`], li: [
        R`$W$ giriş boyutu, $K$ filtre boyutu, $P$ dolgu (padding), $S$ adım (stride).`,
        R`**Ağırlık paylaşımı:** aynı filtre görüntünün her yerinde kullanılır.`,
        R`**Çıktı derinliği = filtre sayısı.** Renkli girişte her filtre $K \times K \times C$ boyutludur.`,
        R`**Padding:** kenara sıfır ekleyip küçülmeyi önler. $K = 3$, $P = 1$, $S = 1$ ise boyut korunur ("same").`]},
      {h: R`Örnek: dikey kenar filtresi`, tbl: {h: ['Giriş 5×5', 'Filtre 3×3', 'Çıktı 3×3'], r: [
        ['3 0 1 2 0', '1 0 −1', '−12 0 13'], ['1 5 8 1 0', '1 0 −1', '−18 −7 16'], ['0 2 7 4 3', '1 0 −1', '−9 −9 4'], ['1 0 5 9 1', '', ''], ['2 3 0 1 4', '', '']]},
        p2: [R`Sol üst hücre: sol sütun $3 + 1 + 0 = 4$, sağ sütun $1 + 8 + 7 = 16$ → $4 - 16 = -12$. Boyut: $(5 - 3)/1 + 1 = 3$.`],
        anim: {t: 'conv', title: 'Filtre giriş üzerinde kayıyor: her konumda çarp, topla, yaz'}},
      {h: R`ReLU ve pooling`, li: [
        R`Evrişim doğrusal; **ReLU** $f(x) = \max(0, x)$ doğrusal olmayanlık katar, boyutu değiştirmez. Alternatifler: GELU, Swish, Leaky ReLU.`,
        R`**Pooling:** pencere içinden tek sayı: **max**, **min** veya **average**. Öğrenilen parametresi yoktur; boyutu küçültür, küçük kaymalara dayanıklılık kazandırır, derinliği değiştirmez.`],
        tbl: {h: ['4×4 giriş', 'Max (2×2, S=2)', 'Average', 'Min'], r: [['7 3 8 2', '9 8', '5 3,75', '1 0'], ['1 9 0 5', '4 8', '2,25 5,5', '0 1'], ['4 2 6 1', '', '', ''], ['0 3 7 8', '', '', '']]},
        anim: {t: 'pool', alg: 'max', algs: ['max', 'avg', 'min'], title: 'Pooling: 2×2 pencere, adım 2'}},
      {h: R`MNIST ağı boyut boyut`, tbl: {h: ['Katman', 'Hesap', 'Çıktı'], r: [
        ['Giriş', R`gri, 1 kanal`, R`**28×28×1**`],
        ['Conv 32 × (3×3), S=1', R`$(28 - 3)/1 + 1 = 26$`, R`**26×26×32**`],
        ['MaxPool 2×2, S=2', R`$(26 - 2)/2 + 1 = 13$`, R`**13×13×32**`],
        ['Conv 64 × (3×3)', R`$(13 - 3)/1 + 1 = 11$`, R`**11×11×64**`],
        ['MaxPool 2×2, S=2', R`$\lfloor 9/2 \rfloor + 1 = 5$`, R`**5×5×64**`],
        ['Flatten', R`$5 \cdot 5 \cdot 64$`, R`**1600**`],
        ['Dense', '64 nöron', '**64**'], ['Çıktı + softmax', '10 rakam', R`**10** ("%98 → 7")`]]},
        p2: [R`MNIST: 70.000 el yazısı rakam (60.000 eğitim, 10.000 test), 28×28.`],
        anim: {t: 'cnnsize', title: 'MNIST ağı: boyut her katmanda nasıl değişiyor?'}},
      {h: R`Parametre sayısı (ek)`, ek: true, f: [R`\text{Conv param} = (K \cdot K \cdot C_{in} + 1) \cdot C_{out} \qquad \text{Dense param} = (n_{in} + 1) \cdot n_{out}`],
        p: [R`MNIST: Conv1 $(9 + 1) \cdot 32 = 320$, Conv2 $(9 \cdot 32 + 1) \cdot 64 = 18.496$, Dense $(1600 + 1) \cdot 64 = 102.464$, çıktı $(64 + 1) \cdot 10 = 650$. Pooling ve flatten 0. {{model.summary()}} bunları gösterir.`]},
      {h: R`Popüler mimariler`, li: [R`**AlexNet (2012):** ImageNet'i kazanıp derin öğrenme dönemini başlattı.`, R`**VGG16:** üst üste 3×3 filtreler.`, R`**GoogLeNet:** aynı katmanda farklı boyutlu filtreler paralel.`, R`**ResNet (2015):** artık (skip) bağlantı → çok derin ağlar eğitilebilir.`]},
      {h: R`CNN ile görevler`, tbl: {h: ['Görev', 'Ne verir?'], r: [
        [R`**Sınıflandırma**`, R`Resmin tek etiketi ("ne?")`],
        [R`**Sınıflandırma + konumlandırma**`, R`Tek nesnenin sınıfı + kutusu`],
        [R`**Nesne tespiti** (YOLO)`, R`Birden çok nesne: her birine **sınırlayıcı kutu + güven skoru**`],
        [R`**Anlamsal bölütleme**`, R`Her piksele sınıf; aynı sınıftaki nesneler **ayrılmaz**`],
        [R`**Örnek bölütleme**`, R`Her nesne ayrı ve piksel piksel`]]},
        p2: [R`**YOLO** (You Only Look Once): tek bakışta tüm kutular, gerçek zamanlı (otonom araç, güvenlik kamerası, fabrika). **MediaPipe** (Google, cihaz üzerinde): Pose **33**, Face Mesh **468**, Hands el başına **21** nokta.`]},
      {h: R`Gerçek dünya`, li: [R`NASA Kepler: CNN ile zayıf sinyalli ötegezegenler.`, R`See & Spray: sadece yabani ota ilaç.`, R`Telefonlar: portre modu, Face ID, Live Text; **Neural Engine** matris çarpımı ve evrişimi düşük güçle yapar.`]}
    ],
    ezber: [
      R`Görüntü işleme resmi değiştirir, bilgisayarlı görü anlar.`,
      R`Gri H×W, renkli H×W×3; piksel 0–255. Anlamsal uçurum.`,
      R`MLP'nin iki sorunu: uzamsal bilgi kaybı, parametre patlaması.`,
      R`$W_{out} = \lfloor (W - K + 2P)/S \rfloor + 1$; derinlik = filtre sayısı; ondalık çıkarsa **aşağı** yuvarla.`,
      R`Ağırlık paylaşımı, stride, padding.`,
      R`ReLU $\max(0, x)$ boyutu değiştirmez; pooling (max/min/avg) parametresiz, derinliği değiştirmez.`,
      R`MNIST: 28×28×1 → 26×26×32 → 13×13×32 → 11×11×64 → 5×5×64 → 1600 → 64 → 10.`,
      R`Anlamsal bölütleme nesneleri ayırmaz; örnek bölütleme ayırır. YOLO = kutu + güven skoru.`,
      R`MediaPipe: 33 / 468 / 21. AlexNet 2012, ResNet 2015 (skip connection).`],
    formul: [[R`Çıktı boyutu`, R`W_{out} = \left\lfloor \frac{W_{in} - K + 2P}{S} \right\rfloor + 1`], [R`ReLU`, R`\max(0, x)`], [R`Conv parametre`, R`(K^2 C_{in} + 1)\,C_{out}`], [R`Flatten`, R`H \cdot W \cdot C`]],
    qs: [
      {id: '10.1', q: R`5×5 giriş ve $\begin{smallmatrix}1&0&-1\\1&0&-1\\1&0&-1\end{smallmatrix}$ filtresiyle (S=1, P=0) çıktının ortadaki hücresini hesaplayınız. Giriş: 3 0 1 2 0 / 1 5 8 1 0 / 0 2 7 4 3 / 1 0 5 9 1 / 2 3 0 1 4.`,
        st: [R`Orta hücre = giriş satır 2–4, sütun 2–4 penceresi: 5 8 1 / 2 7 4 / 0 5 9.`, R`Sol sütun $5 + 2 + 0 = 7$, sağ sütun $1 + 4 + 9 = 14$.`, R`$7 - 14 = -7$.`],
        ans: R`**−7** (slayttaki çıktı matrisinin ortası).`, anim: {t: 'conv', end: 1}},
      {id: '10.2', q: R`32×32×3 görüntüye 16 adet 5×5 filtre, S=1, P=0 uygulanıyor. Çıktı boyutu? P=2 olsaydı?`,
        st: [R`$(32 - 5 + 0)/1 + 1 = 28$ → 28×28×16.`, R`$(32 - 5 + 4)/1 + 1 = 32$ → 32×32×16.`], ans: R`**28×28×16**; dolgu 2 ile **32×32×16** (boyut korunur).`},
      {id: '10.3', q: R`11×11×64 girişe 2×2, S=2 max pooling. Çıktı?`, st: [R`$(11 - 2)/2 + 1 = 4{,}5 + 1$`, R`Taban: $\lfloor 4{,}5 \rfloor = 4$, $4 + 1 = 5$.`], ans: R`**5×5×64** (6 değil; aşağı yuvarlanır).`},
      {id: '10.4', q: R`4×4 giriş 7 3 8 2 / 1 9 0 5 / 4 2 6 1 / 0 3 7 8 için 2×2, S=2 max, average ve min pooling sonuçlarını bulunuz.`,
        st: [R`Pencereler: {7,3,1,9}, {8,2,0,5}, {4,2,0,3}, {6,1,7,8}.`, R`Max: 9, 8, 4, 8. Average: 5; 3,75; 2,25; 5,5. Min: 1, 0, 0, 1.`],
        ans: R`Max $\begin{smallmatrix}9&8\\4&8\end{smallmatrix}$, average $\begin{smallmatrix}5&3{,}75\\2{,}25&5{,}5\end{smallmatrix}$, min $\begin{smallmatrix}1&0\\0&1\end{smallmatrix}$.`, anim: {t: 'pool', alg: 'avg', algs: ['max', 'avg', 'min']}},
      {id: '10.5', q: R`MNIST ağında (Conv32 3×3 → Pool 2×2 → Conv64 3×3 → Pool 2×2 → Flatten → Dense 64 → 10) her katmanın çıktı boyutunu yazınız.`,
        ans: R`28×28×1 → **26×26×32** → **13×13×32** → **11×11×64** → **5×5×64** → **1600** → **64** → **10** (softmax).`, anim: {t: 'cnnsize', end: 1}},
      {id: '10.6', q: R`1000×1000 RGB görüntüyü düzleştirip 1000 nöronlu bir katmana veren MLP'de bu katmanın kaç ağırlığı olur? CNN bunu nasıl çözer?`,
        st: [R`Giriş $1000 \cdot 1000 \cdot 3 = 3 \cdot 10^6$.`, R`$3 \cdot 10^6 \cdot 1000 = 3 \cdot 10^9$ ağırlık.`],
        ans: R`Yaklaşık **3 milyar** ağırlık. CNN küçük filtreleri tüm görüntüde **paylaşır**: 3×3×3 filtre 27 ağırlık (+1 bias); parametre sayısı görüntü boyutuna bağlı değildir ve komşuluk korunur.`},
      {id: '10.7', q: R`MNIST ağındaki öğrenilebilir parametre sayılarını katman katman hesaplayınız.`,
        st: [R`Conv1: $(3 \cdot 3 \cdot 1 + 1) \cdot 32 = 320$`, R`Conv2: $(3 \cdot 3 \cdot 32 + 1) \cdot 64 = 18.496$`, R`Dense: $(1600 + 1) \cdot 64 = 102.464$; çıktı: $(64 + 1) \cdot 10 = 650$`],
        ans: R`Toplam **121.930**; pooling ve flatten katmanlarında parametre yok.`},
      {id: '10.8', q: R`Hangi görev? a) Fotoğraftaki iki köpeği ayrı ayrı piksel düzeyinde ayırmak b) Yoldaki her pikselin yol/kaldırım/gökyüzü olduğunu bulmak c) Güvenlik kamerasında insanları kutu içine almak d) Resim kedi mi köpek mi?`,
        ans: R`a) **Örnek bölütleme** b) **Anlamsal bölütleme** c) **Nesne tespiti** (YOLO) d) **Sınıflandırma**.`},
      {id: '10.9', q: R`Görüntü işleme ile bilgisayarlı görüyü karşılaştırınız; "anlamsal uçurum" nedir?`,
        ans: R`Görüntü işleme resmi değiştirir (resim → resim), bilgisayarlı görü anlamlandırıp karar verir (resim → karar). Anlamsal uçurum: insanın gördüğü kavram ile bilgisayarın gördüğü 0–255 sayı matrisi arasındaki fark.`}
    ]
  });

  // ---------------------------------------------------------------- 11
  P.push({
    no: 13, num: 11, fin: 1, hafta: 'Hafta 11', grp: G1, title: 'Doğal dil işleme ve Naive Bayes',
    ozet: R`NLP'nin 5 adımı, klasik ve modern NLP, ön işleme (tokenization, stop words, stemming ve lemmatization), BoW, TF-IDF, n-gram, Naive Bayes ve Laplace düzeltmesi; 6 mesajlık spam örneğinin elle çözümü.`,
    konu: [
      {h: R`NLP pipeline (5 adım)`, ol: [
        R`**Veri toplama:** sosyal medya, haber, yorum, PDF; ham metin + etiket (gözetimli). Kaynak: scraping, API, corpus. Etiketleme pahalı; **dengesizliğe** dikkat (%95 normal / %5 spam).`,
        R`**Metin ön işleme:** gürültü (HTML, URL, #, @, emoji), küçük harf, stop words, tokenization, stemming/lemmatization.`,
        R`**Vektörizasyon:** klasik BoW, TF-IDF; modern word embedding (Word2Vec, GloVe, BERT).`,
        R`**Modelleme:** spam için Naive Bayes / SVM; karmaşık bağlam için RNN / LSTM / Transformer.`,
        R`**Değerlendirme:** accuracy, precision, recall, F1; metin üretimi için **BLEU / ROUGE**.`]},
      {h: R`Klasik NLP ve modern NLP`, tbl: {h: ['Yaklaşım', 'Modeller', 'Güçlü yönü', 'Kullanım'], r: [
        ['Klasik ML', 'Naive Bayes, SVM, lojistik regresyon', 'Çok hızlı, az veri, GPU yok', 'Spam, basit duygu (baseline)'],
        ['Klasik derin öğrenme', 'RNN, LSTM, GRU', 'Kelime sırasını dikkate alır', 'Orta ölçekli sıralı metin'],
        ['Modern (LLM)', 'Transformer: BERT, GPT, Llama', 'Bağlam, anlam, uzun ilişki', 'Çeviri, özet, soru-cevap']]},
        p2: [R`Klasikte ön işleme **kritik** (stop words, noktalama atılır, kök bulunur). Modernde **minimum**: sadece alt-kelime tokenizasyonu; "değil" atılırsa anlam tersine döner.`]},
      {h: R`Tokenization, stemming, lemmatization`, li: [
        R`**Tokenization:** "We love NLP!" → ["We", "love", "NLP", "!"].`,
        R`**Stemming:** kurala göre son eki keser, sonuç gerçek kelime olmayabilir: change, changing, changed → **chang**. Hızlı.`,
        R`**Lemmatization:** sözlük ve dilbilgisiyle sözlük hâlini bulur → **change**. Daha doğru, daha yavaş.`]},
      {h: R`BoW, TF-IDF, n-gram`, li: [
        R`**Bag of Words:** kelimeleri sayar, **sırayı yok sayar**. Sonuç seyrek (sparse) matris.`,
        R`**TF-IDF:** bir kelimenin o belgeye özgü önemi; **her belgede geçen kelimenin ağırlığı düşer**.`,
        R`**N-gram:** ikili/üçlü öbekler ("hiç iyi") sıra kaybını kısmen telafi eder.`],
        f: [R`\text{TF-IDF}(t, d) = \text{TF}(t, d) \cdot \log \frac{N}{\text{df}(t)}`], p2: [R`(Formül ek bilgi: $N$ belge sayısı, df kelimenin geçtiği belge sayısı.)`]},
      {h: R`Naive Bayes`, f: [R`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`, R`P(\text{Sınıf} \mid \text{Mesaj}) \propto P(\text{Sınıf}) \prod_i P(\text{kelime}_i \mid \text{Sınıf})`, R`P(w \mid c) = \frac{\text{sayı}(w, c) + 1}{N_c + V}`],
        li: [R`Her sınıf için olasılık hesaplar, en büyüğünü seçer. "Naive": kelimeler **bağımsız** varsayılır.`,
          R`**Laplace (+1) düzeltmesi:** hiç görülmemiş kelimede olasılık 0 olup çarpımı sıfırlamasın (**sıfır frekans problemi**). Hiperparametre α.`,
          R`$P(\text{Mesaj})$ iki sınıfta aynı olduğu için karşılaştırmada hesaplanmaz.`]},
      {h: R`Spam örneği: veri ve sayılar`, tbl: {h: ['ID', 'Sınıf', 'Tokenlar'], r: [
        ['1', 'Spam', 'bedava, kredi, kazan'], ['2', 'Spam', 'hemen, bedava, tıkla'], ['3', 'Spam', 'acil, kredi, fırsatı'],
        ['4', 'Normal', 'yarın, derse, gel'], ['5', 'Normal', 'acil, toplantıya, gel'], ['6', 'Normal', 'kredi, kartını, unuttun']]},
        p2: [R`$N_{Spam} = 9$, $N_{Normal} = 9$, $V = 13$, $P(Spam) = P(Normal) = 0{,}5$. Payda her sınıfta $9 + 13 = 22$.`]},
      {h: R`Spam örneği: "acil bedava kredi"`, tbl: {h: ['Kelime', 'Spam sayısı', 'Normal sayısı', 'P(·|Spam)', 'P(·|Normal)'], r: [
        ['acil', '1', '1', '2/22', '2/22'], ['bedava', '2', '0', '3/22', '1/22'], ['kredi', '2', '1', '3/22', '2/22']]},
        f: [R`\text{Spam} = 0{,}5 \cdot \tfrac{2}{22} \cdot \tfrac{3}{22} \cdot \tfrac{3}{22} = \tfrac{18}{21296} \qquad \text{Normal} = 0{,}5 \cdot \tfrac{2}{22} \cdot \tfrac{1}{22} \cdot \tfrac{2}{22} = \tfrac{4}{21296}`],
        p2: [R`$18 > 4$ → **SPAM**. Normalize: $18/(18+4) \approx \%81{,}8$ spam.`], anim: {t: 'nb', title: 'Naive Bayes adım adım: say → Laplace → çarp → karşılaştır'}},
      {h: R`Değerlendirme`, li: [R`Dengesiz veride accuracy yanıltır → precision, recall, F1.`, R`**Hata analizi:** yanlış tahminlere bakıp ön işleme kurallarını düzelt.`, R`Hiperparametreler (SVM'de C, NB'de α, TF-IDF {{max_features}}) **çapraz doğrulama** ile seçilir.`]}
    ],
    ezber: [
      R`5 adım: veri toplama → ön işleme → vektörizasyon → modelleme → değerlendirme.`,
      R`Klasikte ön işleme kritik, modernde minimum (alt-kelime tokenizasyonu).`,
      R`Stemming "chang" (kural, kaba), lemmatization "change" (sözlük).`,
      R`BoW sırayı unutur; TF-IDF her yerde geçen kelimeyi önemsizleştirir; n-gram sırayı kısmen kurtarır.`,
      R`NB: $P(c)\prod P(w|c)$; Laplace $(\text{sayı}+1)/(N_c + V)$; "naive" = bağımsızlık varsayımı.`,
      R`Spam örneği: payda 22, Spam 18/21296 > Normal 4/21296 → spam (%82).`,
      R`Metin üretimi metrikleri: BLEU / ROUGE.`],
    formul: [[R`Bayes`, R`P(A|B) = \frac{P(B|A)P(A)}{P(B)}`], [R`Laplace`, R`P(w|c) = \frac{n_{w,c} + 1}{N_c + V}`], [R`NB kararı`, R`\arg\max_c P(c)\prod_i P(w_i|c)`], [R`TF-IDF (ek)`, R`\text{TF} \cdot \log\frac{N}{\text{df}}`]],
    qs: [
      {id: '11.1', q: R`Spam örneğinde (payda 22, öncüller 0,5) "acil bedava kredi" mesajını sınıflandırınız.`,
        st: [R`Spam: $0{,}5 \cdot \frac{2}{22} \cdot \frac{3}{22} \cdot \frac{3}{22} = \frac{18}{21296}$`, R`Normal: $0{,}5 \cdot \frac{2}{22} \cdot \frac{1}{22} \cdot \frac{2}{22} = \frac{4}{21296}$`],
        ans: R`**Spam** ($18 > 4$; yaklaşık %82 spam).`, anim: {t: 'nb', end: 1}},
      {id: '11.2', q: R`Aynı modelle "acil gel" mesajını sınıflandırınız.`,
        st: [R`acil: Spam 1 → 2/22, Normal 1 → 2/22. gel: Spam 0 → 1/22, Normal 2 → 3/22.`, R`Spam: $0{,}5 \cdot \frac{2}{22} \cdot \frac{1}{22} = \frac{1}{484}$; Normal: $0{,}5 \cdot \frac{2}{22} \cdot \frac{3}{22} = \frac{3}{484}$.`],
        ans: R`**Normal** (3 > 1; %75 normal).`},
      {id: '11.3', q: R`"bedava tıkla" mesajı için iki sınıfın skorunu hesaplayınız.`,
        st: [R`bedava: Spam 3/22, Normal 1/22. tıkla: Spam 2/22, Normal 1/22.`, R`Spam $0{,}5 \cdot 6/484 = 3/484$; Normal $0{,}5 \cdot 1/484 = 0{,}5/484$.`],
        ans: R`**Spam** (6 kat büyük; %85,7).`},
      {id: '11.4', q: R`Laplace düzeltmesi yapılmasaydı "acil bedava kredi" için Normal sınıfın skoru ne olurdu? Neden sorun?`,
        ans: R`"bedava" normal mesajlarda hiç geçmediği için $P(\text{bedava}|Normal) = 0/9 = 0$ ve bütün çarpım **0** olurdu. Tek bir görülmemiş kelime diğer bütün kanıtı siler (**sıfır frekans problemi**). +1 ve paydaya $V$ eklemek bunu önler.`},
      {id: '11.5', q: R`"Müdür değil, mühendis haklı." ve "Mühendis değil, müdür haklı." için BoW vektörlerini yazınız. Ne sonuç çıkar?`,
        ans: R`İkisi de **(1, 1, 1, 1)** (müdür, değil, mühendis, haklı); TF-IDF de aynı (0,5'ler). Anlamlar zıt ama vektör aynı: BoW/TF-IDF **kelime sırasını** kaybeder.`},
      {id: '11.6', q: R`"changes, changing, changed" kelimelerine stemming ve lemmatization uygulayınız; farkı açıklayınız.`,
        ans: R`Stemming → **chang** (kural ile ek keser, gerçek kelime olmayabilir, hızlı). Lemmatization → **change** (sözlük ve dilbilgisi, doğru ama yavaş).`},
      {id: '11.7', q: R`NLP'nin 5 adımını sıralayıp her birine bir örnek yöntem yazınız.`,
        ans: R`1) Veri toplama: web scraping, API · 2) Ön işleme: stop words, tokenization, stemming · 3) Vektörizasyon: BoW, TF-IDF, Word2Vec · 4) Modelleme: Naive Bayes, SVM, LSTM, Transformer · 5) Değerlendirme: F1, BLEU/ROUGE.`},
      {id: '11.8', q: R`%95 normal / %5 spam veride her şeye "normal" diyen modelin accuracy ve spam recall değeri nedir?`,
        ans: R`Accuracy **%95**, spam recall **%0**. Dengesiz veride accuracy yanıltır; precision, recall, F1 kullanılır.`}
    ]
  });

  // ---------------------------------------------------------------- 12
  P.push({
    no: 14, num: 12, fin: 1, hafta: 'Hafta 12', grp: G2, title: 'Sıralı ağlar: RNN, LSTM, seq2seq',
    ozet: R`BoW/TF-IDF'in sıra kaybı ve Word2Vec'in bağlam kaybı, CNN'in zamanı bilmemesi, RNN ve gizli durum formülü, kaybolan gradyan ve paralelleştirme sorunu, LSTM hücre durumu ve üç kapı, encoder–decoder (seq2seq) ve tek bağlam vektörü darboğazı.`,
    konu: [
      {h: R`Eski temsillerin iki eksiği`, tbl: {h: ['Yöntem', 'Sorun', 'Örnek'], r: [
        ['BoW / TF-IDF', R`**Kelime sırası kaybı**`, R`"Müdür değil, mühendis haklı" = "Mühendis değil, müdür haklı" → (1,1,1,1)`],
        ['Word2Vec (2013)', R`**Bağlam kaybı:** her kelimeye tek sabit vektör`, R`"Sıcak bir çay içtim" ve "Köydeki çay kurudu" → aynı [0,24; −0,81; 0,55]`]]}},
      {h: R`CNN uzamsal, RNN zamansal`, li: [R`CNN her kareyi bağımsız inceler; zamanı/sırayı bilmez.`, R`Ses, borsa/sensör, video, DNA, metin: **değişken uzunluklu**, $t$ anındaki anlam $t-1$'e bağlı → hafıza gerekir.`]},
      {h: R`RNN`, f: [R`h_t = \tanh\left(W_{xh}\,x_t + W_{hh}\,h_{t-1} + b_h\right) \qquad y_t = W_{hy}\,h_t`],
        li: [R`**Gizli durum** $h_t$ geçmişin özeti; her adımda bir sonrakine aktarılır.`, R`Aynı $W_{xh}, W_{hh}$ her zaman adımında kullanılır (zamanda ağırlık paylaşımı).`]},
      {h: R`RNN'in iki kritik sorunu`, ol: [
        R`**Kaybolan gradyan (vanishing gradient):** geri yayılımda gradyan adım adım çarpılarak sıfıra gider → cümlenin başı unutulur.`,
        R`**Paralelleştirilemez:** $h_t$ için $h_{t-1}$ beklenir; GPU boşa çıkar.`]},
      {h: R`LSTM (Long Short-Term Memory)`, tbl: {h: ['Parça', 'Görevi'], r: [
        [R`**Hücre durumu** $C_t$`, R`Bilgiyi zaman boyunca taşıyan ana (uzun) bellek hattı`],
        [R`**Unutma kapısı** (forget)`, R`Eski bellekten neyin silineceği`],
        [R`**Giriş kapısı** (input)`, R`Yeni veriden neyin belleğe yazılacağı`],
        [R`**Çıkış kapısı** (output)`, R`Bellekten neyin çıktıya/sonraki adıma verileceği`]]},
        p2: [R`Kapılar sigmoid (σ, 0–1) ile "ne kadar geçsin" kararı verir. Hücre durumu yalnızca çarpma ve toplamayla değiştiği için gradyan kaybolmadan akabilir. Standart RNN tek tanh katmanı; LSTM 4 matris (3 kapı + aday) → daha pahalı.`]},
      {h: R`LSTM kapı formülleri (ek)`, ek: true, f: [R`f_t = \sigma(W_f[h_{t-1}, x_t] + b_f) \qquad i_t = \sigma(W_i[h_{t-1}, x_t] + b_i) \qquad o_t = \sigma(W_o[h_{t-1}, x_t] + b_o)`, R`C_t = f_t \odot C_{t-1} + i_t \odot \tanh(W_C[h_{t-1}, x_t] + b_C) \qquad h_t = o_t \odot \tanh(C_t)`]},
      {h: R`Seq2seq (encoder–decoder)`, li: [
        R`Farklı uzunluktaki diziler arasında dönüşüm: "Ben geldim" (2) → "I have arrived" (3).`,
        R`**Encoder** girdiyi okuyup **bağlam vektörüne** sıkıştırır; **decoder** bu vektörden çıktıyı kelime kelime üretir.`]},
      {h: R`LSTM tabanlı seq2seq'in (2014) sorunları`, ol: [R`Sıralı → GPU'da paralel değil.`, R`Uzun cümle **tek sabit vektöre** sıkışır → bilgi darboğazı.`, R`4 kapı matrisi → yüksek hesaplama maliyeti.`], p2: [R`Bu üç sorunu dikkat mekanizması ve Transformer çözdü (Bölüm 13).`]}
    ],
    ezber: [
      R`BoW/TF-IDF: sıra kaybı. Word2Vec: bağlam kaybı (çay = çay).`,
      R`CNN uzamsal, RNN zamansal (hafızalı).`,
      R`$h_t = \tanh(W_{xh}x_t + W_{hh}h_{t-1} + b_h)$.`,
      R`RNN sorunları: kaybolan gradyan + paralelleştirilemez.`,
      R`LSTM: hücre durumu + unutma, giriş, çıkış kapısı.`,
      R`Seq2seq: encoder → bağlam vektörü → decoder; darboğaz = tek sabit vektör.`],
    formul: [[R`RNN`, R`h_t = \tanh(W_{xh}x_t + W_{hh}h_{t-1} + b_h)`], [R`LSTM bellek`, R`C_t = f_t \odot C_{t-1} + i_t \odot \tilde{C}_t`], [R`LSTM çıktı`, R`h_t = o_t \odot \tanh(C_t)`]],
    qs: [
      {id: '12.1', q: R`Skaler bir RNN'de $W_{xh} = 0{,}5$, $W_{hh} = 1$, $b = 0$, $h_0 = 0$. Girdi dizisi $x = (2, -2)$ için $h_1$ ve $h_2$'yi hesaplayınız.`,
        st: [R`$h_1 = \tanh(0{,}5 \cdot 2 + 1 \cdot 0) = \tanh(1) \approx 0{,}762$`, R`$h_2 = \tanh(0{,}5 \cdot (-2) + 0{,}762) = \tanh(-0{,}238) \approx -0{,}234$`],
        ans: R`$h_1 \approx$ **0,762**, $h_2 \approx$ **−0,234**. $h_2$ hem $x_2$'yi hem önceki adımı (hafızayı) taşır.`},
      {id: '12.2', q: R`RNN'de gradyan her adımda yaklaşık 0,5 ile çarpılıyorsa 20 adım geriye ulaşan gradyan ne kadar küçülür? Bu sorunun adı ve çözümü nedir?`,
        st: [R`$0{,}5^{20} \approx 9{,}5 \cdot 10^{-7}$`], ans: R`Yaklaşık **milyonda bir**. **Kaybolan gradyan**; çözüm **LSTM/GRU** (hücre durumu üzerinden toplamsal akış) ve sonrasında attention.`},
      {id: '12.3', q: R`LSTM'in üç kapısını ve hücre durumunun görevini yazınız. Yeni cümleye geçince eski özneyi hangi kapı siler?`,
        ans: R`Unutma kapısı (eski bellekten ne silinsin), giriş kapısı (yeni bilgiden ne yazılsın), çıkış kapısı (bellekten ne dışarı verilsin). Hücre durumu uzun vadeli bilgiyi taşıyan ana hattır. Eski özneyi **unutma kapısı** siler.`},
      {id: '12.4', q: R`"Sıcak bir çay içtim" ve "Köydeki çay kurudu" cümlelerinde Word2Vec'in sorunu nedir? BoW'un sorunundan farkı?`,
        ans: R`Word2Vec "çay"a iki cümlede de **aynı** vektörü verir; içecek ile akarsuyu ayıramaz (**bağlam kaybı**). BoW'un sorunu ise **sıra kaybı**dır. İkisini de bağlamsal temsiller (attention, BERT) çözer.`},
      {id: '12.5', q: R`LSTM tabanlı seq2seq'in üç sorununu yazınız.`, ans: R`1) Sıralı çalışır, GPU'da paralelleşmez. 2) Tüm cümle tek sabit bağlam vektörüne sıkışır (bilgi darboğazı, uzun cümlede kayıp). 3) 4 kapı matrisi yüzünden eğitim pahalı.`},
      {id: '12.6', q: R`Bir video etkinlik tanıma sisteminde neden sadece CNN yetmez?`, ans: R`CNN her kareyi bağımsız inceler (uzamsal); topun nereye gittiği gibi **zamansal** bilgi için önceki kareleri hatırlayan bir yapı (RNN/LSTM ya da attention) gerekir.`}
    ]
  });

  // ---------------------------------------------------------------- 13
  P.push({
    no: 15, num: 13, fin: 1, hafta: 'Hafta 12', grp: G2, title: 'Dikkat mekanizması ve Transformer',
    ozet: R`Attention Is All You Need (2017), zamir çözümleme, Q-K-V, öz dikkat formülü ve "Kedi sütü içti çünkü o çok açtı" örneğinin 4 adımı, √d_k ile ölçekleme, multi-head attention, Transformer'ın parçaları (positional encoding, FFN, Add & Norm, maskeli dikkat, cross-attention), LSTM ile karşılaştırma ve güncel optimizasyonlar.`,
    konu: [
      {h: R`Dikkatin fikri`, li: [
        R`Bir kelimeyi anlamlandırırken her şeye eşit değil, **ilgili parçalara dinamik olarak** odaklanmak.`,
        R`"Hayvan karşıdan karşıya geçmedi çünkü **o** çok yorgundu" → o = hayvan; "… çok genişti" → o = cadde.`,
        R`Öncesi: kelimenin tek sabit vektörü. Sonrası: öz anlam + o cümledeki **dikkat ağırlığı** → bağlamsal vektör.`]},
      {h: R`Q, K, V`, f: [R`Q = XW^Q \qquad K = XW^K \qquad V = XW^V`, R`\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{QK^T}{\sqrt{d_k}}\right)V`],
        tbl: {h: ['Rol', 'Soru'], r: [[R`**Query**`, R`"Ben şu an ne arıyorum?"`], [R`**Key**`, R`"Ben hangi etiketi taşıyorum?"`], [R`**Value**`, R`"Eşleşirsen sana vereceğim içerik ne?"`]]},
        p2: [R`$X \in \mathbb{R}^{n \times d_{model}}$: $n$ token, her biri $d_{model}$ (örn. 512) boyutlu. $W^Q, W^K, W^V$ eğitimde öğrenilir.`]},
      {h: R`Örnek: "Kedi sütü içti çünkü o çok açtı" (sorgu: "o")`, tbl: {h: ['Kelime', R`$q_o \cdot k$`, R`÷ 8`, 'Slayttaki %'], r: [
        ['Kedi', '8,2', '1,025', '72'], ['sütü', '1,1', '0,138', '2'], ['içti', '3,4', '0,425', '8'], ['çünkü', '0,8', '0,100', '1'], ['o', '2,1', '0,263', '4'], ['çok', '1,3', '0,163', '2'], ['açtı', '4,2', '0,525', '11']]},
        ol: [R`**Alaka puanı** $q \cdot k$ (iç çarpım).`, R`**Frenle:** $\div \sqrt{d_k} = \sqrt{64} = 8$. Bölmezsen softmax doyar (%99,9 tek kelimeye), gradyan kaybolur.`, R`**Softmax** ile yüzdeye çevir (toplam 1).`, R`**Harmanla:** $z_o = 0{,}72\,v_{Kedi} + 0{,}11\,v_{açtı} + 0{,}02\,v_{sütü} + \dots$ → "aç olan kedi".`],
        p2: [R`Not: slayttaki yüzdeler temsili. ÷8'li puanlara gerçek softmax uygulanırsa Kedi ≈ %26, açtı ≈ %15,7 çıkar ("Slaytlarda dikkat" sayfası).`],
        anim: {t: 'attn', alg: 'scaled', algs: ['scaled', 'raw'], title: 'Öz dikkat 4 adımda: puan → ÷√d_k → softmax → harmanla'}},
      {h: R`Multi-head attention`, li: [R`$d_{model}$ boyutu $h$ başlığa bölünür: $512 / 8 = 64$ boyut/başlık.`, R`Her başlık farklı ilişki öğrenir: özne (Kedi ↔ içti), nesne (sütü ↔ içti), sebep (içti ↔ çünkü), durum (açtı ↔ çok).`, R`Başlıkların çıktıları birleştirilir (concat) ve doğrusal katmandan geçer.`]},
      {h: R`Transformer'ın parçaları`, tbl: {h: ['Parça', 'Görevi'], r: [
        [R`**Encoder** (sol)`, R`Girdiyi paralel işler, her kelimeye bağlamsal vektör`],
        [R`**Decoder** (sağ)`, R`Encoder çıktısı + o ana kadar üretilenlerle hedef diziyi adım adım üretir`],
        [R`**Positional encoding**`, R`Girdi = Embedding(x) + konum vektörü; paralel okumada sıra bilgisini verir`],
        [R`**Multi-head self-attention**`, R`Tüm kelimelerin birbiriyle ilişkisi, paralel`],
        [R`**FFN**`, R`Her token için bağımsız 2 katmanlı YSA; doğrusal olmayan işleme`],
        [R`**Add & Norm**`, R`Artık bağlantı $x + \text{Layer}(x)$ + layer normalization`],
        [R`**Masked self-attention**`, R`Decoder'da geleceği görmeyi engeller: gelecek puanları $-\infty$`],
        [R`**Cross-attention**`, R`**Q decoder'dan, K ve V encoder'dan**`],
        [R`**Linear + Softmax**`, R`Sözlükteki her kelime için olasılık`]]}},
      {h: R`RNN/LSTM ve Transformer`, tbl: {h: ['Özellik', 'RNN / LSTM', 'Transformer'], r: [
        ['İşleme', 'Sıralı, kelime kelime', 'Tam paralel'], ['GPU verimi', 'Düşük', 'Çok yüksek'], ['Bağlam', 'Kısa–orta (unutma)', 'Çok uzun, doğrudan dikkat'], ['Darboğaz', 'Tek bağlam vektörü', 'Yok (cross-attention)']]}},
      {h: R`Güncel endüstri`, li: [
        R`$QK^T$ bir $n \times n$ matris: 128K token → 16 milyardan fazla hücre.`,
        R`**DeepSeek (Ocak 2025), MLA:** K ve V'yi küçük ortak (latent) vektöre sıkıştırdı; NVIDIA'da 1 günde ~590 milyar dolar kayıp.`,
        R`**FlashAttention-4 (2026):** asıl darboğaz bellek bant genişliği (HBM ↔ SRAM); blok blok SRAM'de hesap, B200'de 1.605 TFLOPs/s.`,
        R`**Milyon token** (Gemini 2.5 Pro): sliding window/chunked attention, paged attention, KV cache sıkıştırma.`]}
    ],
    ezber: [
      R`2017, Google, "Attention Is All You Need": RNN ve CNN yok, sadece dikkat.`,
      R`$\text{softmax}(QK^T/\sqrt{d_k})V$; Q ne arıyorum, K etiketim, V içeriğim.`,
      R`4 adım: puan → ÷√d_k → softmax → V ile ağırlıklı toplam.`,
      R`√d_k: büyük iç çarpım softmax'ı doyurur, gradyan kaybolur.`,
      R`$d_{model} = 512$, $h = 8$ → $d_k = 64$, $\sqrt{d_k} = 8$.`,
      R`Positional encoding, FFN, Add & Norm, masked ($-\infty$), cross-attention (Q decoder, K/V encoder).`,
      R`Transformer: paralel, GPU verimli, uzun bağlam, darboğaz yok.`],
    formul: [[R`Öz dikkat`, R`\text{softmax}\!\left(\frac{QK^T}{\sqrt{d_k}}\right)V`], [R`Q, K, V`, R`Q = XW^Q,\ K = XW^K,\ V = XW^V`], [R`Başlık boyutu`, R`d_k = d_{model}/h`], [R`Softmax`, R`\frac{e^{s_i}}{\sum_j e^{s_j}}`], [R`Artık bağlantı`, R`\text{LayerNorm}(x + \text{Layer}(x))`]],
    qs: [
      {id: '13.1', q: R`"o" kelimesinin puanları Kedi 8,2; sütü 1,1; içti 3,4; çünkü 0,8; o 2,1; çok 1,3; açtı 4,2 ve $d_k = 64$. Ölçeklenmiş puanları bulunuz.`,
        st: [R`$\sqrt{64} = 8$; her puanı 8'e böl.`], ans: R`Kedi **1,025**, sütü **0,138**, içti **0,425**, çünkü **0,100**, o **0,263**, çok **0,163**, açtı **0,525**.`, anim: {t: 'attn', alg: 'scaled', algs: ['scaled', 'raw'], end: 1}},
      {id: '13.2', q: R`Bu ölçeklenmiş puanlara softmax uygulayınız. Slayttaki %72 ile karşılaştırınız.`,
        st: [R`$e^{1{,}025} = 2{,}787$, $e^{0{,}138} = 1{,}148$, $e^{0{,}425} = 1{,}530$, $e^{0{,}1} = 1{,}105$, $e^{0{,}263} = 1{,}300$, $e^{0{,}163} = 1{,}177$, $e^{0{,}525} = 1{,}690$; toplam $\approx 10{,}74$.`],
        ans: R`Kedi ≈ **%26**, açtı ≈ %15,7, içti ≈ %14,2, o ≈ %12,1, çok ≈ %11, sütü ≈ %10,7, çünkü ≈ %10,3. Sıralama slaytla aynı (Kedi en yüksek) ama slayttaki %72 temsili bir sayı.`},
      {id: '13.3', q: R`Üç kelime için puanlar (2, 0, 0) ve $d_k = 4$. Dikkat ağırlıklarını hesaplayınız. Değer vektörleri $v_1 = (1, 0)$, $v_2 = (0, 1)$, $v_3 = (0, 0)$ ise çıktı nedir?`,
        st: [R`÷√4 = 2: (1, 0, 0).`, R`softmax: $e^1 = 2{,}718$, $e^0 = 1$, $e^0 = 1$; toplam 4,718 → (0,576; 0,212; 0,212).`, R`$z = 0{,}576(1,0) + 0{,}212(0,1) + 0{,}212(0,0)$`],
        ans: R`Ağırlıklar ≈ **(0,58; 0,21; 0,21)**, çıktı ≈ **(0,58; 0,21)**.`},
      {id: '13.4', q: R`Neden $\sqrt{d_k}$ ile bölünür?`, ans: R`Boyut büyüdükçe iç çarpımlar büyür; softmax neredeyse bütün ağırlığı tek kelimeye verir (doyar), diğerlerinin gradyanı sıfırlanır ve öğrenme kilitlenir. Bölme puanları makul aralığa çeker.`},
      {id: '13.5', q: R`$d_{model} = 768$, $h = 12$ ise her başlığın boyutu ve ölçekleme katsayısı nedir?`, st: [R`$768/12 = 64$`, R`$\sqrt{64} = 8$`], ans: R`$d_k =$ **64**, puanlar **8**'e bölünür (BERT-base değerleri).`},
      {id: '13.6', q: R`Cross-attention'da Q, K, V nereden gelir? Çeviride ne işe yarar?`, ans: R`**Q decoder'dan**, **K ve V encoder'dan**. Decoder her yeni kelimeyi üretirken kaynak cümlenin ilgili kelimesine bakar ("Today" üretirken "bugün").`},
      {id: '13.7', q: R`Transformer kelimeleri paralel okuduğu hâlde sırayı nasıl bilir? Decoder'da maske neden gerekir?`, ans: R`**Positional encoding:** her kelime vektörüne konum vektörü eklenir. Decoder'da **maskeli dikkat**, eğitimde geleceğin kelimelerini görüp kopya çekmeyi engeller: gelecek puanları $-\infty$, softmax sonrası 0.`},
      {id: '13.8', q: R`Transformer'ın LSTM'e göre dört üstünlüğünü yazınız.`, ans: R`1) Tam paralel işleme 2) Yüksek GPU verimi → milyarlarca parametre 3) Çok uzun bağlama doğrudan dikkat 4) Tek bağlam vektörü darboğazı yok (cross-attention).`},
      {id: '13.9', q: R`128K token için dikkat matrisi kaç hücre? Milyon tokenlık bağlam nasıl mümkün oluyor?`, st: [R`$128.000^2 \approx 1{,}6 \cdot 10^{10}$`], ans: R`Yaklaşık **16 milyar** hücre. Ham $O(n^2)$ yerine sliding window/chunked attention, paged attention ve KV cache sıkıştırma (ayrıca FlashAttention, MLA) kullanılır.`}
    ]
  });

  // ---------------------------------------------------------------- 14
  P.push({
    no: 16, num: 14, fin: 1, hafta: 'Hafta 13', grp: G2, title: 'Transformer varyantları, ViT ve Mamba',
    ozet: R`Encoder-only (BERT), decoder-only (GPT) ve encoder–decoder (T5); dikkat maskesi (BERT tamamen 0, GPT üst üçgen −∞), MLM ve T5 boşluk doldurma, otoregresif üretim, senaryo ile mimari seçimi, neden LLM'ler decoder-only, ViT, O(N²) darboğazı, FlashAttention/GQA/RoPE/sliding window, SSM, Mamba ve hibrit mimariler.`,
    konu: [
      {h: R`Üç varyasyon`, tbl: {h: ['', 'Encoder-only', 'Decoder-only', 'Encoder–decoder'], r: [
        ['Örnek', 'BERT, RoBERTa, ModernBERT', 'GPT, LLaMA, Gemini, Claude', 'T5, BART, mBART'],
        ['Gördüğü bağlam', 'Sol + sağ (çift yönlü)', 'Sadece sol (nedensel)', 'Girdide tam, çıktıda sol'],
        ['Ana gücü', 'Anlamak, temsil etmek', 'Sıfırdan üretmek', 'Diziyi diziye dönüştürmek'],
        ['Tipik çıktı', 'Etiket / vektör', 'Serbest metin / kod', 'Çeviri / özet'],
        ['Ön eğitim', R`MLM: kelimelerin %15'i [MASK]`, 'CLM: sonraki token tahmini', R`Öbek maskeleme ({{<extra_id_0>}})`]]},
        p2: [R`**BERT okur ve anlar, GPT sıfırdan yazar, T5 bir metni başka bir metne dönüştürür.**`]},
      {h: R`Dikkat maskesi`, f: [R`\text{Masked Attention} = \text{softmax}\!\left(\frac{QK^T}{\sqrt{d_k}} + M\right)V`],
        li: [R`$M = 0$: görür. $M = -\infty$: göremez (softmax sonrası 0).`, R`**BERT:** $M$ tamamen 0. **GPT:** köşegen ve altı 0, **üst üçgen** $-\infty$ (alt üçgensel maske).`, R`**Dikkat maskesi ≠ kelime maskesi:** [MASK] girdideki kelimeyi gizleyen eğitim hedefidir; $M$ kimin kime bakacağını belirler.`],
        anim: {t: 'mask', alg: 'gpt', algs: ['bert', 'gpt'], title: '"Kedi sütü hemen içti": hangi kelime kimi görebilir?'}},
      {h: R`Encoder-only: BERT (Google, 2018)`, li: [
        R`Bidirectional Encoder Representations from Transformers. Metin üretmez; **anlar ve etiketler**.`,
        R`"Bankadan kredi çekmek için [MASK] imzaladı" → sol (Bankadan) ve sağ (imzaladı) ipucuyla "sözleşme".`,
        R`Ön eğitim + küçük ince ayar (fine-tuning). Kullanım: duygu, spam, **NER**, konu sınıflandırma, anlamsal arama, moderasyon, çıkarımsal soru-cevap.`,
        R`Susam Sokağı: ELMo (AllenAI 2018), BERT (Google 2018), ERNIE (Baidu 2019), BigBird (Google 2020).`]},
      {h: R`Decoder-only: GPT`, li: [
        R`Nedensel dikkat; ön eğitim hedefi **sonraki token tahmini** (CLM).`,
        R`**Otoregresif üretim:** {{def fibonacci(n):}} → {{if}} → girdiye ekle → {{n}} → … **EOS** gelene kadar.`,
        R`GPT (OpenAI 2018); **GPT-3 (2020) 175 milyar parametre**, ince ayarsız few-shot. GPT model ailesi, ChatGPT ise sohbet için ayarlanmış uygulama.`,
        R`Kullanım: sohbet, kod tamamlama, içerik üretimi, çok adımlı akıl yürütme.`]},
      {h: R`Encoder–decoder: T5 (Google, 2019)`, li: [
        R`Girdiyi BERT gibi çift yönlü okur, çıktıyı GPT gibi üretir; **cross-attention** ile bağlanır.`,
        R`T5 eğitimi: "Thank you {{<extra_id_0>}} me to your party {{<extra_id_1>}} week." → "{{<extra_id_0>}} for inviting {{<extra_id_1>}} last {{<extra_id_2>}}". Decoder sadece eksik öbekleri üretir.`,
        R`Kullanım: çeviri (Google Translate, M2M-100), özetleme, metin dönüştürme. Türkçede fiil sonda olduğu için encoder önce bütün cümleyi okur.`]},
      {h: R`Neden modern LLM'ler decoder-only?`, ol: [R`**Eğitim verimliliği:** her tokendan öğrenir (BERT sadece %15'ten).`, R`**Parametre/donanım verimliliği:** tek blok, paralel eğitim kolay.`, R`**Ölçeklenme ve prompting:** büyüyünce ince ayarsız çeviri, özet, sınıflandırma.`, R`**KV-cache:** sohbette geçmiş baştan hesaplanmaz.`]},
      {h: R`Senaryo → mimari`, tbl: {h: ['Senaryo', 'Mimari', 'Sebep'], r: [
        ['Banka: saniyede 2.000 mesajı dolandırıcılık/normal sınıflandır + IBAN/isim (NER)', R`**Encoder-only** (BERT/RoBERTa)`, 'Üretim yok, çift yönlü bağlam, tek geçiş → hızlı'],
        ['IDE içinde kod tamamlama', R`**Decoder-only** (GPT, CodeLLaMA)`, 'Sol bağlamdan otoregresif üretim'],
        ['Kısıtlı GPU ile uzun şartnameyi kısa özete çevir', R`**Encoder–decoder** (T5/BART)`, R`Uzun girdi, kısa çıktı; dev LLM'den verimli`]]}},
      {h: R`Vision Transformer (ViT)`, li: [R`Görüntü **16×16 yamalara** bölünür; 224×224 → $14 \times 14 = 196$ token.`, R`Yama düzleştirilir + doğrusal izdüşüm + konum gömmesi; başa sınıf tokenı; Transformer encoder; MLP head → sınıf.`]},
      {h: R`O(N²) darboğazı`, tbl: {h: ['N', 'N × N'], r: [['4', '16'], ['8', '64'], ['512 (~1 sayfa)', '~262 bin'], ['4.096 (~8 sayfa)', '~16,7 milyon (64×)'], ['32.768 (~65 sayfa)', '~1 milyar (4.096×)']]},
        p2: [R`Dizi $k$ kat uzarsa dikkat maliyeti $k^2$ kat artar.`]},
      {h: R`Modern optimizasyonlar`, tbl: {h: ['Yöntem', 'Fikir'], r: [
        [R`**FlashAttention**`, R`Matrisi HBM'e yazmadan bloklar hâlinde SRAM'de hesapla; sonuç aynı, bellek doğrusal`],
        [R`**GQA**`, R`Sorgu başlık grupları ortak K/V paylaşır → KV-cache küçülür`],
        [R`**RoPE**`, R`Vektörü döndürerek göreceli konum; uzun bağlama genelleme`],
        [R`**Sliding window**`, R`Her token sadece $W$ komşuya bakar → $O(N \cdot W)$`]]}},
      {h: R`SSM ve Mamba`, li: [
        R`**Klasik SSM** (kontrol teorisi): girdi $x_t$ → sabit boyutlu durum $h_t$ → çıktı $y_t$. Hızlı ama **seçici değil** (her girdiye aynı matris).`,
        R`**Mamba:** parametreler girdiye bağlı → neyi hafızaya alacağını **seçer**. Self-attention yok; lokal konvolüsyon + seçici SSM + kapılama (⊗) + artık bağlantı (⊕). Eğitim $O(N)$, çıkarım token başına $O(1)$.`,
        R`Transformer keskin ama $O(N^2)$; Mamba hızlı ama çok gerideki tek detayı kaçırabilir.`,
        R`**Hibrit** (Jamba, Zamba, Samba): çoğunluk Mamba + birkaç kritik attention katmanı. **MambaVision** (NVIDIA): CNN → Mamba → attention.`]},
      {h: R`Büyük karşılaştırma`, tbl: {h: ['Mimari', 'Geçmiş', 'Eğitim', 'Çıkarım/token', 'Darboğaz', 'Kullanım'], r: [
        ['RNN/LSTM', R`Sabit $h_t$`, R`$O(N)$, paralel değil`, R`$O(1)$`, 'Başı unutur', 'Kısa zaman serisi, IoT'],
        ['Encoder-only', 'Tam dikkat', R`$O(N^2)$`, 'Tek geçiş', 'Uzun metni tek seferde okuyamaz', 'Sınıflandırma, NER, RAG arama'],
        ['Decoder-only', 'Nedensel + KV-cache', R`$O(N^2)$`, R`$O(N)$`, 'Sohbet uzadıkça bellek dolar', 'LLM, sohbet, kod'],
        ['Encoder–decoder', 'Encoder + çapraz dikkat', R`$O(N^2)$`, R`$O(N)$`, 'İki gövde ağır', 'Çeviri, özet'],
        ['SSM/Mamba', R`Seçici $h_t$`, R`$O(N)$ (scan)`, R`$O(1)$`, 'Uzaktaki tek detayı kaçırabilir', 'Ses, genomik, video'],
        ['Hibrit', 'SSM + az attention', R`~$O(N)$`, 'Düşük', 'Dengelemek zor', 'Uzun bağlamlı LLM']]}},
      {h: R`Büyük resim`, li: [R`$O(N^2)$ = enerji faturası; veri merkezleri nükleer santrallerle anlaşıyor.`, R`**AlphaFold** (Evoformer) protein katlanmasını çözdü → 2024 Nobel Kimya.`, R`Her şey token: metin, görüntü yaması, ses, video, robot sensörü → tek ortak mimari.`]}
    ],
    ezber: [
      R`BERT encoder-only (çift yönlü, MLM %15, anlar); GPT decoder-only (nedensel, sonraki token, üretir); T5 encoder–decoder (öbek maskeleme, dönüştürür).`,
      R`Maske: BERT hepsi 0; GPT üst üçgen $-\infty$. Dikkat maskesi ≠ [MASK].`,
      R`Otoregresif: token üret → girdiye ekle → EOS'a kadar.`,
      R`GPT-3 2020, 175 milyar. BERT 2018 Google. T5 2019 Google.`,
      R`Senaryo: sınıflandır/NER → encoder; tamamla/sohbet → decoder; özetle/çevir → encoder–decoder.`,
      R`Decoder-only neden: her tokendan öğrenir, tek blok, prompting, KV-cache.`,
      R`ViT: 16×16 yama, 224×224 → 196 token.`,
      R`Dikkat $O(N^2)$: 2 kat uzun → 4 kat maliyet. FlashAttention, GQA, RoPE, sliding window $O(NW)$.`,
      R`Mamba: seçici SSM, $O(N)$ eğitim, $O(1)$ çıkarım; hibrit = çoğunluk Mamba + az attention.`],
    formul: [[R`Maskeli dikkat`, R`\text{softmax}\!\left(\frac{QK^T}{\sqrt{d_k}} + M\right)V`], [R`Dikkat maliyeti`, R`O(N^2)`], [R`Sliding window`, R`O(N \cdot W)`], [R`ViT token sayısı`, R`(H/16)(W/16)`]],
    qs: [
      {id: '14.1', q: R`"Kedi sütü hemen içti" için BERT ve GPT dikkat maskelerini 4×4 matris olarak yazınız.`,
        ans: R`BERT: bütün hücreler **0**. GPT: satır $i$, sütun $j$ için $j \le i$ ise 0, $j > i$ ise **$-\infty$**: (0 −∞ −∞ −∞ / 0 0 −∞ −∞ / 0 0 0 −∞ / 0 0 0 0).`, anim: {t: 'mask', alg: 'bert', algs: ['bert', 'gpt'], end: 1}},
      {id: '14.2', q: R`GPT maskesinde 3. kelimenin ("hemen") puanları (2, 1, 0,5, 4). Maskeden sonra softmax ağırlıklarını bulunuz.`,
        st: [R`4. kelime gelecek → $-\infty$; kalan puanlar (2, 1, 0,5).`, R`$e^2 = 7{,}389$, $e^1 = 2{,}718$, $e^{0{,}5} = 1{,}649$; toplam 11,756.`],
        ans: R`≈ **(0,63; 0,23; 0,14; 0)**. Gelecekteki kelimenin ağırlığı tam 0.`},
      {id: '14.3', q: R`Senaryolar için mimari seçiniz: a) Bankada saniyede 2.000 mesajı dolandırıcılık/normal ayırmak ve IBAN çıkarmak b) IDE'de kod tamamlama c) Kısıtlı GPU ile şartname özetleme d) Türkçe → İngilizce çeviri.`,
        ans: R`a) **Encoder-only** (BERT/RoBERTa): üretim yok, tek geçiş, hızlı. b) **Decoder-only** (GPT/CodeLLaMA): otoregresif üretim. c) **Encoder–decoder** (T5/BART): uzun girdi, kısa çıktı. d) **Encoder–decoder**: girdi ve çıktı uzunluğu farklı, cross-attention.`},
      {id: '14.4', q: R`Dizi uzunluğu 512'den 4.096'ya çıkarsa dikkat matrisi kaç kat büyür? 1.024 → 3.072 için?`,
        st: [R`$4096/512 = 8$ → $8^2 = 64$`, R`$3072/1024 = 3$ → $3^2 = 9$`], ans: R`**64 kat** (262 bin → 16,7 milyon); **9 kat**.`},
      {id: '14.5', q: R`384×384 görüntü 16×16 yamalara bölünürse ViT kaç token işler? Sınıf tokenıyla?`, st: [R`$384/16 = 24$; $24 \cdot 24 = 576$`], ans: R`**576** yama tokenı; sınıf tokenıyla **577**.`},
      {id: '14.6', q: R`N = 10.000 token, sliding window W = 500. Tam dikkat ile kaç kat daha az karşılaştırma yapılır?`, st: [R`Tam: $10^8$; pencere: $10^4 \cdot 500 = 5 \cdot 10^6$`], ans: R`$10^8 / (5 \cdot 10^6) =$ **20 kat** daha az.`},
      {id: '14.7', q: R`T5'in "Thank you <extra_id_0> me to your party <extra_id_1> week." girdisi için hedef çıktıyı yazınız; BERT'in MLM'inden farkı nedir?`,
        ans: R`"<extra_id_0> for inviting <extra_id_1> last <extra_id_2>". BERT tek tek kelimeleri [MASK] ile gizleyip tahmin eder; T5 ardışık **öbekleri** tek özel tokenla gizler ve decoder sadece eksik öbekleri üretir.`},
      {id: '14.8', q: R`Modern LLM'ler neden decoder-only? Dört sebep yazınız.`, ans: R`1) Her tokendan öğrenir (eğitim verimi) 2) Tek blok, büyük GPU kümelerinde kolay paralel eğitim 3) Büyüyünce ince ayarsız, prompt ile görev çözer 4) KV-cache ile sohbette geçmişi yeniden hesaplamaz.`},
      {id: '14.9', q: R`Mamba'yı klasik SSM'den ve Transformer'dan ayıran özellikleri yazınız. Hibrit neden kullanılır?`,
        ans: R`Klasik SSM her girdiye aynı matrisi uygular; Mamba'da parametreler girdiye bağlıdır (**seçici**). Transformer'a göre self-attention yoktur, eğitim $O(N)$, çıkarım $O(1)$; ama çok gerideki tek detayı kaçırabilir. Hibrit (Jamba): çoğunluk Mamba (hız) + birkaç attention katmanı (keskin hatırlama).`},
      {id: '14.10', q: R`GPT ile ChatGPT arasındaki fark nedir? GPT-3'ü önemli yapan neydi?`, ans: R`GPT bir **model ailesi**, ChatGPT onu kullanan, sohbet için ayarlanmış ve içerik filtreli **uygulama**. GPT-3 (2020) 175 milyar parametreyle ince ayar olmadan birkaç örnekle (few-shot) yeni görevleri çözdü.`}
    ]
  });

  // ---------------------------------------------------------------- test
  Y.test = Y.test.concat([
    {q: R`Görüntü işlemeyi bilgisayarlı görüden ayıran nedir?`, o: ['Renkli görüntü kullanması', 'Resmi değiştirmesi, anlamlandırmaması', 'Derin öğrenme kullanması', 'Video işlemesi'], a: 1, w: R`Görüntü işleme resim → resim; bilgisayarlı görü resim → karar.`, go: 12},
    {q: R`28×28 girişe 3×3 filtre (S=1, P=0) uygulanırsa çıktı genişliği?`, o: ['25', '26', '27', '28'], a: 1, w: R`$(28 - 3)/1 + 1 = 26$.`, go: 12},
    {q: R`Evrişim çıktısının derinliğini ne belirler?`, o: ['Giriş kanal sayısı', 'Filtre boyutu', 'Filtre sayısı', 'Stride'], a: 2, w: R`Her filtre bir öznitelik haritası üretir.`, go: 12},
    {q: R`11×11 girişe 2×2, S=2 max pooling sonucu?`, o: ['4×4', '5×5', '5,5×5,5', '6×6'], a: 1, w: R`$\lfloor 9/2 \rfloor + 1 = 5$.`, go: 12},
    {q: R`Hangisinin öğrenilebilir parametresi yoktur?`, o: ['Evrişim', 'Dense', 'Max pooling', 'Çıktı katmanı'], a: 2, w: R`Pooling sadece en büyüğü/ortalamayı alır.`, go: 12},
    {q: R`İki köpeği ayrı ayrı piksel düzeyinde ayıran görev hangisi?`, o: ['Anlamsal bölütleme', 'Örnek bölütleme', 'Sınıflandırma', 'Nesne tespiti'], a: 1, w: R`Anlamsal bölütleme aynı sınıfı ayırmaz.`, go: 12},
    {q: R`MediaPipe Pose kaç vücut noktası verir?`, o: ['21', '33', '68', '468'], a: 1, w: R`Face Mesh 468, Hands 21.`, go: 12},
    {q: R`Lemmatization "changing" için ne üretir?`, o: ['chang', 'change', 'changing', 'chan'], a: 1, w: R`Stemming "chang" üretir.`, go: 13},
    {q: R`Laplace düzeltmesi hangi problemi çözer?`, o: ['Overfitting', 'Sıfır frekans', 'Kaybolan gradyan', 'Veri dengesizliği'], a: 1, w: R`Görülmemiş kelime çarpımı sıfırlamasın.`, go: 13},
    {q: R`Spam örneğinde (9 spam kelime, V = 13) "bedava"nın P(bedava|Spam) değeri?`, o: ['2/9', '3/22', '2/22', '3/13'], a: 1, w: R`$(2 + 1)/(9 + 13)$.`, go: 13},
    {q: R`Metin üretimini değerlendiren metrik hangisi?`, o: ['F1', 'BLEU / ROUGE', 'Silhouette', 'R-kare'], a: 1, w: R`Çeviri ve özet için.`, go: 13},
    {q: R`"Müdür değil, mühendis haklı" ile "Mühendis değil, müdür haklı" BoW'da neden aynı?`, o: ['Stop words atıldı', 'Sıra bilgisi yok', 'Kelimeler köke indirildi', 'TF-IDF uygulandı'], a: 1, w: R`BoW sadece sayar.`, go: 14},
    {q: R`RNN'in iki kritik sorunu hangileridir?`, o: ['Overfitting ve underfitting', 'Kaybolan gradyan ve paralelleştirilemezlik', 'Bellek ve disk', 'Padding ve stride'], a: 1, w: R`$h_t$ için $h_{t-1}$ beklenir; gradyan adım adım küçülür.`, go: 14},
    {q: R`LSTM'de eski bilgiyi silen kapı?`, o: ['Giriş', 'Çıkış', 'Unutma', 'Güncelleme'], a: 2, w: R`Forget gate.`, go: 14},
    {q: R`LSTM tabanlı seq2seq'in bilgi darboğazı nedir?`, o: ['Çok fazla dikkat başlığı', 'Tüm cümlenin tek sabit vektöre sıkışması', 'Positional encoding eksikliği', 'Softmax doyması'], a: 1, w: R`Uzun cümlede bilgi kaybolur.`, go: 14},
    {q: R`Öz dikkatte puanlar neden $\sqrt{d_k}$'ya bölünür?`, o: ['Hızlandırmak için', 'Softmax doymasın, gradyan kaybolmasın', 'Sırayı korumak için', 'Maske uygulamak için'], a: 1, w: R`Büyük iç çarpımlar tek kelimeye %99,9 verir.`, go: 15},
    {q: R`$d_{model} = 512$, $h = 8$ ise $d_k$?`, o: ['8', '64', '512', '4096'], a: 1, w: R`$512/8$.`, go: 15},
    {q: R`Cross-attention'da Query nereden gelir?`, o: ['Encoder', 'Decoder', 'Positional encoding', 'FFN'], a: 1, w: R`K ve V encoder'dan.`, go: 15},
    {q: R`Transformer kelime sırasını nasıl öğrenir?`, o: ['RNN katmanıyla', 'Positional encoding ile', 'Maske ile', 'Pooling ile'], a: 1, w: R`Embedding + konum vektörü.`, go: 15},
    {q: R`"Add & Norm" neyi içerir?`, o: ['Dropout ve pooling', 'Artık bağlantı ve layer normalization', 'Softmax ve linear', 'Maske ve padding'], a: 1, w: R`$x + \text{Layer}(x)$, sonra normalizasyon.`, go: 15},
    {q: R`GPT dikkat maskesinde üst üçgende ne vardır?`, o: ['0', '1', R`$-\infty$`, R`$+\infty$`], a: 2, w: R`Softmax sonrası 0: gelecek görülmez.`, go: 16},
    {q: R`Metindeki IBAN ve isimleri çıkarmak (NER) için hangi mimari?`, o: ['Encoder-only', 'Decoder-only', 'Encoder–decoder', 'RNN'], a: 0, w: R`Üretim yok, anlama ve etiketleme.`, go: 16},
    {q: R`BERT ön eğitimde kelimelerin yüzde kaçını maskeler?`, o: ['%5', '%15', '%50', '%100'], a: 1, w: R`Masked Language Modeling.`, go: 16},
    {q: R`GPT-3'ün parametre sayısı?`, o: ['1,5 milyar', '13 milyar', '175 milyar', '1 trilyon'], a: 2, w: R`2020.`, go: 16},
    {q: R`Dizi uzunluğu 3 katına çıkarsa dikkat maliyeti?`, o: ['3 kat', '6 kat', '9 kat', '27 kat'], a: 2, w: R`$O(N^2)$.`, go: 16},
    {q: R`224×224 görüntü 16×16 yamalara bölünürse ViT kaç yama tokenı işler?`, o: ['14', '196', '224', '256'], a: 1, w: R`$14 \times 14$.`, go: 16},
    {q: R`Mamba'yı klasik SSM'den ayıran özellik?`, o: ['Self-attention kullanması', 'Seçici (girdiye bağlı) parametreler', 'CNN olması', 'O(N²) olması'], a: 1, w: R`Neyi hafızaya alacağını seçer.`, go: 16},
    {q: R`Sorgu başlık gruplarının ortak K/V paylaştığı optimizasyon?`, o: ['FlashAttention', 'GQA', 'RoPE', 'Sliding window'], a: 1, w: R`KV-cache küçülür.`, go: 16}
  ]);

  // ---------------------------------------------------------------- hangisi?
  Y.hangi.sets.mim = {h: 'Hangi mimari?', o: [['cnn', 'CNN'], ['rnn', 'RNN / LSTM'], ['enc', 'Encoder-only (BERT)'], ['dec', 'Decoder-only (GPT)'], ['ed', 'Encoder–decoder (T5)'], ['ssm', 'Mamba / hibrit'], ['nb', 'Naive Bayes / SVM']]};
  Y.hangi.sets.cv = {h: 'Hangi görü görevi?', o: [['sin', 'Sınıflandırma'], ['kon', 'Sınıflandırma + konum'], ['tes', 'Nesne tespiti'], ['ans', 'Anlamsal bölütleme'], ['orn', 'Örnek bölütleme'], ['poz', 'Poz kestirimi']]};
  Y.hangi.items = Y.hangi.items.concat([
    {t: 'mim', s: R`Bankanın çağrı merkezinde saniyede 2.000 mesajı "dolandırıcılık şüphesi / normal" diye ayırmak ve IBAN/isim çıkarmak.`, a: ['enc'], w: R`Slayt senaryosu A: üretim yok, tek geçiş.`, go: 16},
    {t: 'mim', s: R`IDE'de yorum satırına bakıp fonksiyonun devamını yazan asistan.`, a: ['dec'], w: R`Slayt senaryosu B: otoregresif üretim.`, go: 16},
    {t: 'mim', s: R`Kısıtlı GPU ile uzun teknik şartnameleri kısa özetlere çeviren araç.`, a: ['ed'], w: R`Slayt senaryosu C: uzun girdi, kısa çıktı.`, go: 16},
    {t: 'mim', s: R`Türkçe cümleleri İngilizceye çeviren sistem.`, a: ['ed'], w: R`Çeviri: encoder–decoder ve cross-attention.`, go: 16},
    {t: 'mim', s: R`Müşteriyle serbest sohbet eden genel amaçlı asistan.`, a: ['dec'], w: R`Sohbet ve üretim: decoder-only LLM.`, go: 16},
    {t: 'mim', s: R`El yazısı rakamları (MNIST) tanımak.`, a: ['cnn'], w: R`Görüntü sınıflandırma: CNN.`, go: 12},
    {t: 'mim', s: R`Az veri ve GPU olmadan e-postaları spam/normal diye hızlıca ayırmak.`, a: ['nb'], w: R`Klasik ML baseline.`, go: 13},
    {t: 'mim', s: R`Gömülü bir IoT cihazında kısa sensör zaman serisinden arıza tahmini.`, a: ['rnn'], w: R`Karşılaştırma tablosu: RNN/LSTM kısa zaman serileri, IoT.`, go: 16},
    {t: 'mim', s: R`Milyonlarca harflik genom dizisini ya da saatlerce sesi düşük bellekle işlemek.`, a: ['ssm'], w: R`Çok uzun diziler: Mamba $O(N)$.`, go: 16},
    {t: 'mim', s: R`Ürün yorumlarının olumlu/olumsuz olduğunu bağlamı anlayarak etiketlemek ("hızlıydı ama kırık geldi").`, a: ['enc', 'nb'], w: R`Anlama + etiket: encoder-only; basit baseline için Naive Bayes da olur.`, go: 16},
    {t: 'mim', s: R`RAG sisteminde belgeleri anlamsal aramak için embedding üretmek.`, a: ['enc'], w: R`Tablo: encoder-only → RAG arama (embedding).`, go: 16},
    {t: 'cv', s: R`Otonom araç kamerasında bütün yayaları ve araçları kutu içine alıp güven skoru vermek.`, a: ['tes'], w: R`YOLO: kutu + güven skoru.`, go: 12},
    {t: 'cv', s: R`Yol görüntüsünde her pikselin yol, kaldırım veya gökyüzü olduğunu bulmak.`, a: ['ans'], w: R`Her piksele sınıf, nesneler ayrılmaz.`, go: 12},
    {t: 'cv', s: R`Fotoğraftaki iki köpek ve bir kedinin her birini ayrı ayrı piksel düzeyinde çıkarmak.`, a: ['orn'], w: R`Örnek bölütleme.`, go: 12},
    {t: 'cv', s: R`Spor salonunda kameradan şınav sayısını vücut eklem noktalarıyla saymak.`, a: ['poz'], w: R`MediaPipe Pose, 33 nokta.`, go: 12},
    {t: 'cv', s: R`Röntgende tek bir tümörün olup olmadığını ve kutusunu bulmak.`, a: ['kon'], w: R`Tek nesne: sınıf + konum.`, go: 12},
    {t: 'cv', s: R`Ürün fotoğrafının "ayakkabı" mı "çanta" mı olduğunu söylemek.`, a: ['sin'], w: R`Sadece "ne?".`, go: 12}
  ]);

  // ---------------------------------------------------------------- dikkat
  Y.dikkat = Y.dikkat.concat([
    {w: R`Attention yüzdeleri (%72 Kedi) temsili`, t: R`Slayt 2. adımda puanları 8'e bölüp (1,025; 0,138; 0,425; 0,100; 0,263; 0,163; 0,525) 3. adımda Kedi %72, açtı %11 veriyor. Bu sayılara gerçek softmax uygulanırsa **Kedi ≈ %26, açtı ≈ %15,7, içti ≈ %14,2** çıkar. Ölçeklemeden softmax alınsaydı Kedi %97 olurdu. Slayttaki yüzdeler fikri göstermek için; sınavda hesap sorulursa formülü uygula.`, go: '15/13.2'},
    {w: R`Keskinleştirme filtresi örneği okunmuyor`, t: R`10. haftadaki sharpen filtresi örneğinin sayıları (−74 vb.) fotoğrafta tutarlı okunmuyor; bu yüzden sitede sadece dikey kenar örneği (−12, 0, 13 …) hesaplandı. O örnek birebir doğrulandı.`, go: '12/10.1'},
    {w: R`Pooling slaytı sadece ilk hücreyi veriyor`, t: R`Slayt 2×2 max pooling'de sadece ilk pencerenin sonucunu (9) gösteriyor. Tamamı: max (9, 8 / 4, 8), average (5; 3,75 / 2,25; 5,5), min (1, 0 / 0, 1).`, go: '12/10.4'},
    {w: R`MNIST'te 5×5, 6×6 değil`, t: R`11 → (11 − 2)/2 + 1 = 5,5. Formüldeki taban fonksiyonu gereği **aşağı** yuvarlanır: 5×5×64, flatten 1600.`, go: '12/10.3'}
  ]);

  // ---------------------------------------------------------------- son 10 dakika
  Y.son = Y.son.concat([
    R`**CNN:** $W_{out} = \lfloor (W - K + 2P)/S \rfloor + 1$, derinlik = filtre sayısı. MNIST 28×28×1 → 26×26×32 → 13×13×32 → 11×11×64 → 5×5×64 → 1600 → 64 → 10.`,
    R`**Görevler:** sınıflandırma, +konum, nesne tespiti (YOLO: kutu + güven), anlamsal bölütleme (ayırmaz), örnek bölütleme (ayırır). MediaPipe 33/468/21.`,
    R`**NLP:** toplama → ön işleme → vektörizasyon → model → değerlendirme. Stem "chang", lemma "change". BoW sırasız, TF-IDF yaygın kelimeyi düşürür.`,
    R`**Naive Bayes:** $P(c)\prod P(w|c)$, Laplace $(n+1)/(N_c+V)$. Spam örneği 18/21296 > 4/21296.`,
    R`**RNN** $h_t = \tanh(W_{xh}x_t + W_{hh}h_{t-1} + b)$: kaybolan gradyan + paralel değil. **LSTM:** hücre durumu + unutma/giriş/çıkış kapısı. Seq2seq darboğazı: tek vektör.`,
    R`**Attention:** $\text{softmax}(QK^T/\sqrt{d_k})V$; 512/8 = 64, √64 = 8. Cross-attention: Q decoder, K/V encoder. Positional encoding, FFN, Add & Norm, maske $-\infty$.`,
    R`**BERT** anlar (çift yönlü, %15 MLM), **GPT** yazar (nedensel, sonraki token), **T5** dönüştürür (öbek maskeleme). Maske: BERT 0, GPT üst üçgen $-\infty$.`,
    R`**O(N²):** 2× uzun = 4× maliyet. FlashAttention, GQA, RoPE, sliding window $O(NW)$. ViT 16×16 yama → 196 token. **Mamba** seçici SSM, $O(N)$; hibrit = Mamba + az attention.`
  ]);
})();
