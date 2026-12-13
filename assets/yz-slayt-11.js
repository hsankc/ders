// Hafta 11 slaytları (derste çekilen fotoğraflardan yazıya geçirildi) ve hoca ağzından anlatım (benim yazdığım; hocanın kendi sözleri değil).
(function(){
  var R = String.raw, S = window.YZS, H = S.hoca;
  S.weeks.push({no:'11', title:'İleri Görü, Poz Kestirimi ve Doğal Dil İşlemeye Giriş', parts:[
   {label:'Hafta 11 · İleri görü ve poz kestirimi', items:[
    {n:'11.1', t:'İleri görü ve poz kestirimi uygulamaları', b:R`<ul><li>Nesne tespiti, MediaPipe.</li></ul>`},
    {n:'11.2', t:'Evrişimli Sinir Ağları (CNN): hatırlatma', b:R`<ul><li><b>Özellik öğrenme:</b> evrişim + ReLU, pooling, evrişim + ReLU, pooling.</li><li><b>Sınıflandırma:</b> flatten, tam bağlı (fully connected), softmax → car, truck, van, …, bicycle.</li></ul>`},
    {n:'11.3', t:'Popüler CNN mimarileri', b:R`<ul><li><b>AlexNet</b> (2012), <b>VGG16</b>, <b>ResNet</b> (2015) ve <b>GoogLeNet</b>.</li><li><span class="sek">Şekil: AlexNet katmanları (evrişim blokları, 4096 nöronlu tam bağlı katmanlar) ve ResNet-50 blok yapısı.</span></li></ul>`},
    {n:'11.4', t:'CNN ile sınıflandırma', b:R`<ul><li>Görüntü sınıflandırma, bilgisayarlı görünün yalnızca giriş kapısıdır.</li><li>Bir CNN'in asıl gücü, çıkardığı zengin özellik haritalarını ağın sonuna eklenen farklı karar katmanlarına aktarmasıdır.</li><li>Bu sayede sadece "ne" olduğunu değil, "nerede" ve "nasıl" olduğunu da bulabiliriz.</li><li><span class="sek">Şekil: CNN'in ortada olduğu çark; çevresinde nesne tespiti, kenar tespiti, görüntü sınıflandırma, yüz tanıma, örüntü tespiti, özellik eşleştirme.</span></li></ul>`},
    {n:'11.5', t:'CNN ile gerçekleştirilebilecek bazı görevler', b:R`<ol><li value="1"><b>Anlamsal bölütleme (semantic segmentation):</b> her piksele bir sınıf etiketi verilir (çimen, kedi, ağaç, gökyüzü); aynı sınıftaki nesneler ayrılmaz.</li><li value="2"><b>Sınıflandırma ve konumlandırma:</b> tek nesnenin sınıfı ve kutusu (CAT).</li><li value="3"><b>Nesne tespiti (object detection):</b> birden çok nesnenin her biri için sınıf ve kutu (DOG, DOG, CAT).</li><li value="4"><b>Örnek bölütleme (instance segmentation):</b> birden çok nesnenin her biri piksel piksel ve ayrı ayrı (DOG, DOG, CAT).</li></ol>`},
    {n:'11.6', t:'Sınıflandırmadan nesne tespitine: YOLO', b:R`<ul><li>Çıktı: <b>(I) sınırlayıcı kutu (bounding box)</b> ve <b>(II) güven skoru</b>.</li><li>Kullanım: otonom araçlar, robotik sistemler, güvenlik kameraları, fabrika kalite kontrol hatları, insan/araç takibi gibi yüksek hız gerektiren alanlar.</li></ul>`},
    {n:'11.7', t:'İnsanları ve hareketi anlamak: MediaPipe', b:R`<ul><li>Google'ın açık kaynaklı, cihaz üzerinde gerçek zamanlı çalışabilen ML framework'üdür.</li><li><b>Pose:</b> 33 vücut kilit noktası.</li><li><b>Face Mesh:</b> 468 yüz noktası.</li><li><b>Hands:</b> her bir el için 21 kilit nokta.</li></ul>`}
   ]},
   {label:'Hafta 11 · Doğal dil işlemeye giriş', items:[
    {n:'11.8', t:'NLP: Doğal dil işlemeye giriş', b:R`<ul><li>Yapay Zeka, Hafta 11.</li></ul>`},
    {n:'11.9', t:'NLP pipeline', b:R`<ol><li value="1"><b>Veri toplama:</b> sosyal medya gönderileri, haber siteleri, müşteri yorumları, PDF belgeleri.</li><li value="2"><b>Metin ön işleme:</b> ham metindeki gürültünün temizlenmesi: stop words, tokenization, stemming, lemmatization.</li><li value="3"><b>Vektörizasyon / özellik çıkarımı:</b> temizlenmiş metni sayısal matrislere dönüştürme. Klasik yöntemlerde BoW, TF-IDF; modern yöntemlerde word embedding (Word2Vec, GloVe, BERT).</li><li value="4"><b>Modelleme:</b> sayısal vektörlerin seçilen algoritma ile eğitilmesi. Spam tespiti için Naive Bayes / SVM; karmaşık bağlamlar için RNN / LSTM / Transformer.</li><li value="5"><b>Değerlendirme:</b> modelin başarısının test verisi üzerinde ölçülmesi: accuracy, precision, recall, F1-skoru; metin üretimi için BLEU / ROUGE.</li></ol>`},
    {n:'11.10', t:'Klasik NLP ve modern NLP (LLM)', b:R`<ul><li><b>Klasik NLP'de (TF-IDF + Naive Bayes)</b> ön işleme çok kritiktir. Stop words ("ve", "ama", "değil") ve noktalama işaretleri genellikle atılır, kelimeler köküne indirgenir.</li><li><b>Modern NLP'de (BERT, GPT)</b> ön işleme minimumda tutulur. "Harika bir kargo! Sadece 3 haftada geldi." cümlesinde yalnızca alt-kelime tokenizasyonu yapılıp doğrudan modele verilir.</li></ul>`},
    {n:'11.11', t:'Klasik NLP ve modern NLP: karşılaştırma', b:R`<div class="tblw"><table><thead><tr><th>Yaklaşım</th><th>Kullanılan modeller</th><th>Güçlü yönü</th><th>İdeal kullanım alanı</th></tr></thead><tbody><tr><td>Klasik makine öğrenmesi</td><td>Naive Bayes, SVM, lojistik regresyon</td><td>Çok hızlı, az veriyle çalışır, GPU gerekmez</td><td>Spam tespiti, basit kategori / duygu ayrımı (baseline)</td></tr><tr><td>Klasik derin öğrenme</td><td>RNN, LSTM, GRU</td><td>Kelime sırasını (zamansal akışı) dikkate alır</td><td>Orta ölçekli sıralı metin analizleri</td></tr><tr><td>Modern NLP (LLM)</td><td>Transformer (BERT, GPT, Llama)</td><td>Bağlamı, anlamı ve uzun ilişkileri anlar</td><td>Çeviri, özetleme, soru-cevap, karmaşık duygu analizi</td></tr></tbody></table></div>`},
    {n:'11.12', t:'Adım 1: Veri toplama', b:R`<ul><li>Genellikle denetimli (gözetimli) öğrenme ile çalışıldığından veri = <b>ham metin + etiket</b>.</li><li><b>Veri kaynakları:</b> web kazıma (scraping), API'ler (X/Twitter, Reddit), veritabanı logları veya hazır akademik derlemler (corpus).</li><li><b>Etiketleme maliyeti:</b> klasik modellerde manuel etiketleme.</li><li><b>Veri dengesizliği:</b> sınıfların dağılımı kontrolü (%95 normal, %5 spam).</li></ul>`},
    {n:'11.13', t:'Adım 2: Metin ön işleme (Text Preprocessing)', b:R`<ul><li><b>Amaç:</b> kelime dağarcığını olabildiğince küçültmek ve istatistiksel gürültüyü yok etmektir.</li></ul><ol><li value="1"><b>Gürültü temizliği:</b> HTML, URL, #, @, emojiler.</li><li value="2"><b>Küçük/büyük harf standardizasyonu:</b> "Yapay Zeka" → "yapay zeka".</li><li value="3"><b>Stop words (durak kelimeleri):</b> ve, ile, ama, için…</li><li value="4"><b>Parçalara ayırma (tokenization):</b> "yapay zeka" → ["yapay", "zeka"].</li><li value="5"><b>Kök bulma (stemming / lemmatization):</b> gidiyorum, gitti, gittiler → git.</li></ol>`},
    {n:'11.14', t:'Adım 2.a: Tokenization (parçalara ayırma)', b:R`<ul><li>Cümleyi modelin yutabileceği en küçük anlamlı parçalara (token) bölmektir.</li><li><b>Geleneksel yaklaşım:</b> boşluklardan bölerek kelime listesi.</li><li>Örnek: "We love NLP!" → ["We", "love", "NLP", "!"]</li></ul>`},
    {n:'11.15', t:'Adım 2.b: Kök bulma (stemming ve lemmatization)', b:R`<ul><li>Gidiyorum, gittim, gidecek → git.</li><li><b>Stemming:</b> kelimenin sonunu kurala göre keser; çıkan kök gerçek bir kelime olmayabilir. change, changer, changes, changing, changed → <b>chang</b>.</li><li><b>Lemmatization:</b> sözlüğe ve dilbilgisine bakarak kelimenin sözlükteki hâlini (lemma) bulur. change, changer, changes, changing, changed → <b>change</b>.</li></ul>`},
    {n:'11.16', t:'Adım 3: Özellik çıkarımı (vektörizasyon)', b:R`<ul><li>Temizlenmiş tokenlar ("kredi", "derse", "gel"…) seyrek bir matrise (sparse matrix) dönüştürülüp klasik ML'e (Naive Bayes) verilir.</li><li><b>Bag of Words (BoW):</b> kelimeleri sayar, sırasını yok sayar.</li><li><b>TF-IDF:</b> sadece saymak yerine, bir kelimenin o belgeye özgü önem ağırlığını hesaplar. Tüm belgelerde sık geçen kelimelerin ağırlığını düşürür.</li><li><b>N-gramlar:</b> kelime sırasının kaybolmasını kısmen telafi etmeye çalışır. Kelimeler tek tek (unigram) değil, ikili ("çok güzel", "hiç iyi") veya üçlü (bigram / trigram) öbekler hâlinde vektöre eklenir.</li></ul>`},
    {n:'11.17', t:'Adım 4: Modelleme', b:R`<ol><li value="1"><b>Naive Bayes (MultinomialNB):</b> kelime frekanslarına dayalı olasılık hesabı.</li><li value="2"><b>Lojistik regresyon ve SVM:</b> yüksek boyutlu seyrek matrislerde sınıfları ayıran en iyi hiperdüzlemi bulmakta son derece başarılıdır.</li></ol><ul><li><b>Hiperparametre ayarı:</b> C parametresi (SVM), Laplace düzeltme katsayısı α (Naive Bayes) veya TF-IDF'teki maksimum kelime sayısı ({{max_features}}) çapraz doğrulama (cross-validation) ile optimize edilir.</li></ul>`},
    {n:'11.18', t:'Adım 4: Naive Bayes', b:R`<ul><li>Bayes teoremine dayanan, verileri sınıflandırmak için kullanılan gözetimli öğrenme algoritmasıdır.</li><li>Bir veri geldiğinde her sınıf için olasılık hesaplar ve en yüksek olasılığı veren sınıfı seçer.</li><li>$P(A \mid B) = \dfrac{P(B \mid A)\,P(A)}{P(B)}$: B gerçekleştiğinde A'nın olasılığı = A gerçekleştiğinde B'nin olasılığı × A'nın olasılığı / B'nin olasılığı.</li></ul>`},
    {n:'11.19', t:'Adım 5: Değerlendirme (Evaluation)', b:R`<ul><li><b>Hata matrisi</b> (confusion matrix).</li><li><b>Metrikler:</b> dengeli veri setlerinde accuracy (doğruluk) kullanılırken; spam tespiti veya hastalık sınıflandırması gibi dengesiz metin verilerinde precision, recall ve F1-skoru.</li><li><b>Hata analizi:</b> hatalı tahminler incelenip gerekirse 2. adımdaki temizlik kuralları güncellenir.</li></ul>`},
    {k:'band', t:'Uygulama: Naive Bayes ile spam tespiti'},
    {n:'11.20', t:'1: Veri toplama ve etiketleme', b:R`<div class="tblw"><table><thead><tr><th>ID</th><th>Sınıf</th><th>Ham mesaj metni</th></tr></thead><tbody><tr><td>1</td><td>Spam</td><td>"BEDAVA bir kredi KAZAN!!!"</td></tr><tr><td>2</td><td>Spam</td><td>"hemen, bedava tıkla"</td></tr><tr><td>3</td><td>Spam</td><td>"ACİL!! Kredi fırsatı için…"</td></tr><tr><td>4</td><td>Normal</td><td>"Yarın da derse gel."</td></tr><tr><td>5</td><td>Normal</td><td>"Acil bir toplantıya gel?"</td></tr><tr><td>6</td><td>Normal</td><td>"Kredi kartını mı unuttun!"</td></tr></tbody></table></div>`},
    {n:'11.21', t:'2: Metin ön işleme', b:R`<div class="tblw"><table><thead><tr><th>ID</th><th>Sınıf</th><th>Temizlenmiş mesaj (tokenlar)</th></tr></thead><tbody><tr><td>1</td><td>Spam</td><td>["bedava", "kredi", "kazan"]</td></tr><tr><td>2</td><td>Spam</td><td>["hemen", "bedava", "tıkla"]</td></tr><tr><td>3</td><td>Spam</td><td>["acil", "kredi", "fırsatı"]</td></tr><tr><td>4</td><td>Normal</td><td>["yarın", "derse", "gel"]</td></tr><tr><td>5</td><td>Normal</td><td>["acil", "toplantıya", "gel"]</td></tr><tr><td>6</td><td>Normal</td><td>["kredi", "kartını", "unuttun"]</td></tr></tbody></table></div>`},
    {n:'11.22', t:'3: Özellik çıkarımı / vektörizasyon', b:R`<ul><li>Bilgisayar kelimeleri anlayamadığı için, 13 benzersiz kelimeden oluşan sözlüğümüzle Bag of Words matrisi oluşturulur.</li><li>Her satır bir mesajı, her sütun bir kelimeyi temsil eder (en kritik 5 kelime):</li></ul><div class="tblw"><table><thead><tr><th>ID</th><th>acil</th><th>bedava</th><th>gel</th><th>kredi</th><th>yarın</th><th>… (diğer 8)</th><th>Etiket</th></tr></thead><tbody><tr><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>…</td><td>Spam</td></tr><tr><td>2</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>…</td><td>Spam</td></tr><tr><td>3</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>…</td><td>Spam</td></tr><tr><td>4</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>…</td><td>Normal</td></tr><tr><td>5</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>…</td><td>Normal</td></tr><tr><td>6</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>…</td><td>Normal</td></tr></tbody></table></div>`},
    {n:'11.23', t:'4: Modelleme', b:R`<ul><li>Oluşturulan bu 6 × 13'lük sayısal matris ve etiketler Multinomial Naive Bayes (alpha = 1.0) algoritmasına verilir.</li><li>Model, eğitim aşamasında her kelimenin spam ve normal sınıflarında geçme olasılıklarını öğrenip hafızasına kaydeder:</li><li>"bedava" → yüksek spam ağırlığı; "gel" → yüksek normal ağırlığı; "acil" ve "kredi" → iki sınıfta da dengeli dağılım.</li></ul>`},
    {n:'11.24', t:'4.1: Veri seti istatistiklerini çıkarma', b:R`<ul><li>Toplam mesaj sayısı: 6 (3 spam, 3 normal).</li><li>Spam sınıfındaki toplam kelime sayısı $N_{Spam} = 9$; normal sınıfındaki $N_{Normal} = 9$.</li><li>Benzersiz kelime sayısı (vocabulary) $V = 13$: bedava, kredi, kazan, hemen, tıkla, acil, fırsatı, yarın, derse, gel, toplantıya, kartını, unuttun.</li><li><b>Öncül olasılıklar (prior):</b> sınıfların veri setindeki genel bulunma oranı. $P(Spam) = \frac{3}{6} = 0{,}5$, $\;P(Normal) = \frac{3}{6} = 0{,}5$.</li></ul>`},
    {n:'11.25', t:'4.2: Olasılıkları hesaplama (Laplace düzeltmesi)', b:R`<ul><li>$P(\text{Sınıf} \mid \text{Mesaj}) = \dfrac{P(\text{Mesaj} \mid \text{Sınıf})\,P(\text{Sınıf})}{P(\text{Mesaj})}$</li><li>$P(\text{Mesaj} \mid \text{Sınıf}) = P(\text{Kelime}_1 \mid \text{Sınıf}) \times P(\text{Kelime}_2 \mid \text{Sınıf}) \times \cdots$</li><li>$P(\text{Kelime} \mid \text{Sınıf}) = \dfrac{\text{Kelimenin sınıftaki sayısı} + 1}{\text{Sınıftaki toplam kelime sayısı} + V}$</li><li>+1: <b>sıfır frekans (zero-frequency)</b> probleminde çarpımın sıfıra yutulmasını önlemek için.</li></ul>`},
    {n:'11.26', t:'4.2: Modelin hafızası: öğrenilen olasılık tablosu', b:R`<div class="tblw"><table><thead><tr><th>Kelime</th><th>Spam sayısı</th><th>Normal sayısı</th><th>P(Kelime | Spam)</th><th>P(Kelime | Normal)</th></tr></thead><tbody><tr><td>acil</td><td>1</td><td>1</td><td>(1+1)/22</td><td>(1+1)/22</td></tr><tr><td>bedava</td><td>2</td><td>0</td><td>(2+1)/22</td><td>(0+1)/22</td></tr><tr><td>derse</td><td>0</td><td>1</td><td>(0+1)/22</td><td>(1+1)/22</td></tr><tr><td>kredi</td><td>2</td><td>1</td><td>(2+1)/22</td><td>(1+1)/22</td></tr></tbody></table></div><ul><li>Tablo 13 kelimenin tamamı için hazırlanır; payda her iki sınıfta da 9 + 13 = 22.</li></ul>`},
    {n:'11.27', t:'5: Değerlendirme / tahmin testi: olasılıklar', b:R`<ul><li><b>Spam sınıfı için (payda 22):</b> $P(\text{acil} \mid Spam) = \frac{2}{22}$, $P(\text{bedava} \mid Spam) = \frac{3}{22}$, $P(\text{kredi} \mid Spam) = \frac{3}{22}$</li><li><b>Normal sınıfı için (payda 22):</b> $P(\text{acil} \mid Normal) = \frac{2}{22}$, $P(\text{bedava} \mid Normal) = \frac{0+1}{22} = \frac{1}{22}$ (sıfır yutması Laplace ile önlendi), $P(\text{kredi} \mid Normal) = \frac{2}{22}$</li></ul>`},
    {n:'11.28', t:'5: Değerlendirme / tahmin testi: karar', b:R`<ul><li>Gelen yeni mesaj: "acil bedava kredi"</li><li>$P(Spam \mid \text{acil, bedava, kredi}) = \dfrac{P(\text{acil, bedava, kredi} \mid Spam)\,P(Spam)}{P(\text{acil, bedava, kredi})}$</li><li><b>Spam skoru:</b> $0{,}5 \times \frac{2}{22} \times \frac{3}{22} \times \frac{3}{22} = \frac{18}{21296}$</li><li><b>Normal skoru:</b> $0{,}5 \times \frac{2}{22} \times \frac{1}{22} \times \frac{2}{22} = \frac{4}{21296}$</li><li><b>Sonuç:</b> $\frac{18}{21296} > \frac{4}{21296}$ olduğu için modelin kararı net bir şekilde <b>SPAM</b>'dir.</li></ul>`},
    {n:'11.29', t:'Lab uygulaması', b:R`<ul><li>Klasik yöntemle duygu analizi (TF-IDF + Naive Bayes).</li><li>Bir e-ticaret sitesindeki ürün yorumlarını olumlu / olumsuz değerlendirme.</li><li>{{from sklearn.feature_extraction.text import TfidfVectorizer}}, {{from sklearn.naive_bayes import MultinomialNB}}, {{from sklearn.pipeline import make_pipeline}}</li></ul>`}
   ]}]});

  H['11.1'] = R`Geçen hafta CNN'in bir resmi sınıflandırmasını gördük. Bu hafta iki adım ileri gidiyoruz: resimde nesnenin **nerede** olduğunu bulmak ve insan vücudunun duruşunu (poz) çıkarmak. Dersin ikinci yarısında da metne, doğal dil işlemeye geçiyoruz.
→ b12`;
  H['11.2'] = R`Kısa hatırlatma: sol yarı özellik çıkarır, sağ yarı karar verir. Bu haftanın fikri şu: sol yarıyı aynen bırakıp sadece sağ yarıyı değiştirirsek CNN başka işler de yapabilir.
→ b12`;
  H['11.3'] = R`Bu isimleri tanıyın. AlexNet 2012'de ImageNet yarışmasını büyük farkla kazanıp derin öğrenme dönemini başlattı. VGG16 sadece 3 × 3 filtreleri üst üste koyarak derinleşti. GoogLeNet aynı katmanda farklı boyutta filtreleri paralel kullandı. ResNet "artık bağlantı" (skip connection) ile yüzlerce katmanlı ağları eğitilebilir yaptı; bu fikri 12. haftada Transformer'da "Add & Norm" olarak tekrar göreceğiz.
→ b12`;
  H['11.4'] = R`Sınıflandırma sadece "ne?" sorusunu cevaplar. CNN'in çıkardığı öznitelik haritalarının sonuna farklı bir "kafa" takarsak "nerede?" (kutu çizmek) ve "nasıl?" (poz, kenar, eşleştirme) sorularını da cevaplayabiliriz. Gövde aynı, kafa değişiyor.
→ b12`;
  H['11.5'] = R`Dört görevi birbirinden ayırabilmeniz lazım:
- **Anlamsal bölütleme:** her piksel bir sınıf alır; iki köpek yan yanaysa ikisi de "köpek" rengine boyanır, ayrılmaz.
- **Sınıflandırma + konumlandırma:** resimde tek nesne var; sınıfı ve kutusu.
- **Nesne tespiti:** birden çok nesne, her birine ayrı kutu ve sınıf.
- **Örnek bölütleme:** nesne tespiti gibi her nesneyi ayırır ama kutu yerine piksel piksel sınırını çizer.

Sınavda "iki köpeği ayrı ayrı piksel düzeyinde ayırmak hangi görev" diye sorarsam cevap örnek bölütleme.
→ b12`;
  H['11.6'] = R`YOLO "You Only Look Once" demek: resme tek seferde bakıp bütün kutuları birlikte tahmin eder. Bu yüzden çok hızlı, gerçek zamanlı çalışır. Her nesne için iki şey verir: sınırlayıcı kutu ve o kutuda gerçekten nesne olduğuna ne kadar emin olduğunu gösteren güven skoru.

Hızın şart olduğu yerlerde kullanılır: otonom araç, güvenlik kamerası, fabrikada banttan geçen ürün.
→ b12`;
  H['11.7'] = R`MediaPipe Google'ın hazır araç kutusu. Telefonda bile gerçek zamanlı çalışıyor. Sayıları bilin: vücut için 33 kilit nokta (Pose), yüz için 468 nokta (Face Mesh), her el için 21 nokta (Hands).

Bu noktaların koordinatlarıyla spor hareketi sayabilir, işaret dilini tanıyabilir, duruş bozukluğunu yakalayabilirsiniz.
→ b12`;
  H['11.8'] = R`Dersin ikinci yarısı: doğal dil işleme. Görüntüde sayı matrisinden anlam çıkarıyorduk; burada da metni sayıya çevirip ondan anlam çıkaracağız.
→ b13`;
  H['11.9'] = R`Her NLP projesi bu beş adımdan geçer: veri topla, temizle, sayıya çevir, modeli eğit, ölç. Bu sırayı ve her adımdaki örnek yöntemleri bilin.

Sınavda "BoW hangi adımda?" diye sorarsam vektörizasyon; "stemming hangi adımda?" diye sorarsam ön işleme. Değerlendirmede sınıflandırma için 6. haftanın metrikleri, metin üretimi için BLEU / ROUGE.
→ b13`;
  H['11.10'] = R`Önemli bir ayrım. Klasik yöntemler her kelimeyi bağımsız bir sayı olarak gördüğü için ön işleme çok önemli: "Kargo", "kargo" ve "kargoyu" üç ayrı kelime sayılmasın diye hepsini temizleriz.

Modern modeller (BERT, GPT) bağlamı kendileri öğrenir. "Değil" kelimesini atarsanız cümlenin anlamı tersine döner; bu yüzden onlara metin neredeyse ham verilir, sadece alt-kelimelere bölünür.
→ b13`;
  H['11.11'] = R`Tabloyu üç satır olarak hatırlayın: klasik ML hızlı ve az veriyle çalışır ama sırayı bilmez; RNN / LSTM sırayı bilir; Transformer bağlamı ve uzun ilişkileri anlar.

Sınav sorusu: "Elimde az veri var, GPU yok, spam ayıracağım." Cevap Naive Bayes ya da SVM.
→ b13`;
  H['11.12'] = R`Sınıflandırma yapacaksak her metnin bir etiketi olmalı; bu gözetimli öğrenme. Etiketlemek pahalı, çünkü çoğu zaman insan eliyle yapılıyor.

Dengesizliğe dikkat: mesajların %95'i normalse, her şeye "normal" diyen aptal bir model bile %95 doğruluk alır. 6. haftada gördüğümüz gibi böyle durumda accuracy yanıltır.
→ b13`;
  H['11.13'] = R`Ön işlemenin amacı kelime dağarcığını küçültmek. Her farklı kelime matriste bir sütun demek; sütun azaldıkça model daha az gürültüyle çalışır.

Sırayla: gürültüyü at (HTML, link, emoji), hepsini küçük harfe çevir, "ve, ile" gibi anlam taşımayan kelimeleri at, cümleyi parçalara böl, kelimeleri köküne indir.
→ b13`;
  H['11.14'] = R`Tokenization metni parçalara bölmek. En basit yol boşluklardan bölmek; noktalama da ayrı token olur. Modern modeller kelimeyi daha küçük alt-kelimelere de böler: "kargoyu" → "kargo" + "yu". Böylece hiç görmediği kelimelerle de baş edebilir.
→ b13`;
  H['11.15'] = R`İkisi de kelimeyi köküne indirir ama farklı yoldan. **Stemming** kaba bir makas: sondaki ekleri kurala göre keser, çıkan "chang" gerçek bir kelime değil. Hızlıdır. **Lemmatization** sözlüğe bakar ve gerçek kelimeyi bulur: "change". Daha yavaş ama daha doğrudur.

Sınavda "hangisi sözlükte olan bir kelime üretir" diye sorarsam lemmatization.
→ b13`;
  H['11.16'] = R`Bilgisayar kelime anlamaz; sayıya çevirmemiz lazım.
- **BoW:** her kelimenin kaç kez geçtiğini sayar; sırayı tamamen unutur. "Köpek adamı ısırdı" ile "adam köpeği ısırdı" aynı vektör olur.
- **TF-IDF:** sayıyı önemle çarpar. Her belgede geçen kelimenin ağırlığı düşer; sadece bu belgede sık geçen kelime öne çıkar.
- **N-gram:** "hiç iyi değil" gibi öbekleri tek özellik yaparak kelime sırasını biraz kurtarır.

Matrislerin çoğu sıfır olduğu için bunlara seyrek matris diyoruz.
→ b13`;
  H['11.17'] = R`Metin sınıflandırmanın klasik iki atı: Naive Bayes ve SVM / lojistik regresyon. Metin matrisleri çok sütunlu ve seyrek; SVM böyle uzaylarda sınıfları ayıran düzlemi bulmakta çok iyi.

Hiperparametreleri (SVM'de C, Naive Bayes'te α) elle seçmiyoruz; çapraz doğrulama ile en iyisini arıyoruz.
→ b13`;
  H['11.18'] = R`Bayes teoremi elimizdeki olasılığı ters çevirir. Bilmek istediğimiz "bu mesaj geldiğine göre spam olma olasılığı"; eğitim verisinden kolayca sayabildiğimiz ise "spam mesajlarda bu kelimelerin geçme olasılığı". Bayes ikisini bağlar.

"Naive" (saf) denmesinin sebebi: kelimelerin birbirinden **bağımsız** olduğunu varsayar. Gerçekte değil ama bu varsayım hesabı çarpıma çevirip çok hızlandırır ve pratikte iyi çalışır.
→ b13`;
  H['11.19'] = R`Spam ve hastalık gibi dengesiz problemlerde accuracy yerine precision, recall ve F1'e bakarız. Hata analizi önemli: model hangi mesajları yanlış sınıflandırıyor, bakarsınız; belki ön işlemede "değil" kelimesini atmışsınızdır. Sonra 2. adıma dönüp temizlik kurallarını düzeltirsiniz.
→ b13`;
  H['11.20'] = R`Şimdi bütün süreci elle, 6 mesajlık küçük bir veriyle yapıyoruz. 3 spam, 3 normal. Dikkat edin: "acil" ve "kredi" iki sınıfta da geçiyor; model işini kolayca yapamayacak.
→ b13`;
  H['11.21'] = R`Ön işlemeden sonra: küçük harf, noktalama yok, "bir", "da", "mı", "için" gibi durak kelimeleri atılmış. Her mesajda 3 token kaldı.
→ b13`;
  H['11.22'] = R`BoW matrisi: 6 satır (mesaj), 13 sütun (benzersiz kelime). Hücrede o kelime o mesajda kaç kez geçiyorsa o sayı var. Slaytta sadece 5 sütunu gösterdim; diğer 8 sütun da aynı mantıkla dolu.
→ b13`;
  H['11.23'] = R`Modele matris ve etiketler veriliyor. "Öğrenmek" burada sadece saymak demek: her kelime spam mesajlarda kaç kez, normal mesajlarda kaç kez geçmiş. "Bedava" sadece spamde geçiyor, "gel" sadece normalde.
→ b13`;
  H['11.24'] = R`Hesaba girecek sayılar: spam sınıfında toplam 9 kelime, normal sınıfında 9 kelime, sözlükte 13 farklı kelime. Öncül olasılıklar eşit: 3 / 6 = 0,5.
→ b13`;
  H['11.25'] = R`Formülün kalbi Laplace düzeltmesi. "Bedava" normal mesajlarda hiç geçmiyor; düzeltme olmasa P(bedava | Normal) = 0 olurdu ve bütün çarpım sıfıra giderdi. Tek bir kelime yüzünden bütün mesaj "kesinlikle normal değil" olurdu. Bu yüzden her sayıya 1 ekliyoruz, paydaya da sözlük boyutu V'yi ekliyoruz.

Pratik bir not: P(Mesaj) iki sınıf için aynı olduğundan karşılaştırırken payda hesaplanmaz; sadece paylar karşılaştırılır.
→ b13`;
  H['11.26'] = R`Payda iki sınıfta da 9 + 13 = 22. Pay kelimenin sayısı artı 1. Bu tablo modelin "hafızası"; eğitim bitince elimizde sadece bu sayılar kalır.
→ b13`;
  H['11.27'] = R`Yeni mesajın üç kelimesi için iki sınıftaki olasılıkları tablodan okuyoruz. Normal sınıfta "bedava" sıfır değil 1/22; Laplace'ın işe yaradığı yer burası.
→ b13`;
  H['11.28'] = R`Her sınıf için öncül × kelime olasılıklarının çarpımı. Spam 18 / 21296, normal 4 / 21296; spam yaklaşık 4,5 kat büyük. İstersek normalize edip yüzde de verebiliriz: 18 / (18 + 4) ≈ %82 spam.

Sınavda bu hesabın aynısını farklı bir mesajla soracağım. Adımlar: sayıları say, payda = sınıf kelime sayısı + V, pay = kelime sayısı + 1, öncülle çarp, büyük olanı seç.
→ b13`;
  H['11.29'] = R`Laboratuvarda aynı şeyi gerçek veriyle yapıyoruz: ürün yorumlarını TF-IDF ile sayıya çevirip MultinomialNB ile olumlu / olumsuz ayırıyoruz. make_pipeline iki adımı tek bir modele bağlar.
→ b13`;
})();
