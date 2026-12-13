// Hafta 12 slaytları (derste çekilen fotoğraflardan yazıya geçirildi) ve hoca ağzından anlatım (benim yazdığım; hocanın kendi sözleri değil).
// Transformer şemasının adım adım açıldığı fotoğraflar her biri ayrı slayt olarak bırakıldı.
(function(){
  var R = String.raw, S = window.YZS, H = S.hoca;
  S.weeks.push({no:'12', title:'Sıralı Ağlar (RNN, LSTM) ve Dikkat Mekanizması', parts:[
   {label:'Hafta 12 · RNN ve LSTM', items:[
    {n:'12.1', t:'Sıralı ağlar', b:R`<ul><li>RNN (Recurrent Neural Networks)</li><li>LSTM (Long Short-Term Memory)</li></ul>`},
    {n:'12.2', t:'Metni sayılara çevirme yöntemlerinin sınırları: BoW ve TF-IDF', b:R`<ul><li><b>Kelime sırası kaybı.</b> Cümle A: "Müdür değil, mühendis haklı." Cümle B: "Mühendis değil, müdür haklı."</li><li>Sözlük: müdür, değil, mühendis, haklı. BoW vektörü: A = (1, 1, 1, 1), B = (1, 1, 1, 1).</li><li>TF-IDF ({{TfidfVectorizer}}, varsayılan): A = (0,5; 0,5; 0,5; 0,5), B = (0,5; 0,5; 0,5; 0,5).</li><li>BoW ve TF-IDF her ikisine de tamamen aynı vektörü üretir; oysa anlamları birbirinin tam zıttıdır.</li></ul>`},
    {n:'12.3', t:'Metni sayılara çevirme yöntemlerinin sınırları: Word2Vec (2013)', b:R`<ul><li><b>Bağlam kaybı.</b> Cümle A: "Sıcak bir çay içtim." (içecek) Cümle B: "Köydeki çay kurudu." (akarsu)</li><li><b>Sorun:</b> Word2Vec her iki cümledeki "çay" kelimesine de birebir aynı sayısal vektörü [0,24; −0,81; 0,55] atar.</li><li>Model kelimenin o cümledeki gerçek anlamını ayırt edemez.</li></ul>`},
    {n:'12.4', t:'Bilgisayarlı görüdeki CNN sorunu', b:R`<ul><li><b>CNN: sadece uzamsal (tek kare).</b> Konumu ve nesneyi tanır ama zamanı bilmez; her kareyi bağımsız inceler.</li><li><b>RNN: zamansal / sıralı hafıza.</b> Geçmiş adımları hafızada tutar.</li><li>CNN uzamsal (mekânsal) verileri tanımakta harikadır. Ancak işin içine zaman ve sıra girdiğinde RNN ve hafıza şarttır.</li></ul>`},
    {n:'12.5', t:'RNN: Tekrarlı Sinir Ağları', b:R`<ul><li>RNN sıralı ve zamana bağlı tüm verileri işlemek için ortaya çıkmıştır.</li><li>Standart YSA ve CNN'ler sabit boyutlu girdilerle çalışır ve her girdiyi birbirinden bağımsız işler.</li><li>Gerçek dünyadaki pek çok veri (ses sinyalleri, borsa / sensör verileri, video kareleri, DNA dizileri ve metin) değişken uzunlukludur ve $t$ anındaki anlam $t - 1$ anında ne olduğuna bağlıdır.</li><li><span class="sek">Şekil: girdi dizisi adım adım aynı RNN hücresinden geçiyor; her adımın gizli durumu (hidden state) bir sonraki adıma aktarılıyor.</span></li></ul>`},
    {n:'12.6', t:'RNN: güncelleme formülü', b:R`<ul><li>Her adımda bir önceki adımdan gelen <b>gizli durumu</b> ($h_{t-1}$) mevcut girdiyle ($x_t$) birleştirerek günceller:</li><li>$h_t = f\left(W_{xh}\,x_t + W_{hh}\,h_{t-1} + b_h\right)$ &nbsp;($f$: aktivasyon, genellikle tanh)</li><li>Çıktı: $y_t$, $h_t$'den $W_{hy}$ ağırlığıyla üretilir.</li><li><span class="sek">Şekil: RNN hücresi (t. adım): $h_{t-1}$ ($W_{hh}$ ile) ve $x_t$ ($W_{xh}$ ile) toplanır, $+\,b_h$, tanh'tan geçer, $h_t$ hem çıktıya hem bir sonraki adıma gider.</span></li></ul>`},
    {n:'12.7', t:'RNN: güçlü yanı ve iki kritik sorunu', b:R`<ul><li>Teoride herhangi bir uzunluktaki diziyi işleyebilir, geçmişi $h_t$ vektöründe özetleyebilir.</li><li><b>1. kritik sorun: vanishing gradient (kaybolan gradyan).</b> Model cümlenin sonuna geldiğinde başındaki özneyi veya bağlamı unutur.</li><li><b>2. kritik sorun: paralelleştirme eksikliği.</b> $h_t$'yi hesaplamak için $h_{t-1}$'in bitmesini beklemek zorundasınız. Bu sıralı bağımlılık, modern GPU'ların paralel işlem gücünü boşa çıkarır.</li></ul>`},
    {n:'12.8', t:'Standart RNN hücresi ve LSTM hücresi', b:R`<ul><li><b>Standart RNN hücresi:</b> tek bir basit katman (tanh).</li><li><b>LSTM hücresi:</b> uzun hafıza hattı (cell state, $C_t$) ve kapılar.</li></ul>`},
    {n:'12.9', t:'LSTM hücresi: uzun vadeli hafıza hattı ve kapılar', b:R`<ul><li><span class="sek">Şekil: LSTM hücresi. Üstte soldan sağa akan hücre durumu $C_{t-1} \to C_t$; altta $h_{t-1}$ ve $x_t$ girişleri; σ (sigmoid) ve tanh katmanlarından oluşan unutma, giriş ve çıkış kapıları.</span></li></ul>`},
    {n:'12.10', t:'LSTM: hücre durumu ve kapılar', b:R`<ul><li><b>Cell state (hücre durumu):</b> önemli bilgileri zaman adımları boyunca taşıyan ana bellek hattıdır.</li><li><b>Forget gate (unutma kapısı):</b> önceki bellekten hangi bilgilerin silineceğine, hangilerinin korunacağına karar verir.</li><li><b>Input gate (giriş kapısı):</b> yeni gelen veriden hangi bilgilerin hücre durumuna ekleneceğini belirler.</li><li><b>Output gate (çıkış kapısı):</b> güncel bellekten hangi bilgilerin bir sonraki adıma veya çıktıya aktarılacağını kontrol eder.</li></ul>`},
    {n:'12.11', t:'Seq2seq', b:R`<ul><li>Giriş ve çıkış uzunlukları farklı olsa dahi bir diziyi alıp farklı uzunlukta başka bir diziye dönüştüren genel bir tasarım şablonudur.</li><li><b>Encoder (kodlayıcı):</b> girdi dizisini baştan sona okur ve anlamını sayısal bir temsile (bağlam vektörü, context vector) dönüştürür. "Ben geldim" (2 kelime) → [0,8; −0,3; 0,5].</li><li><b>Decoder (kod çözücü):</b> encoder'dan gelen bu temsile bakarak çıktı dizisini kelime kelime üretir. → "I have arrived" (3 kelime).</li></ul>`},
    {n:'12.12', t:'LSTM tabanlı seq2seq (2014): sorunlar', b:R`<ol><li value="1"><b>Paralelleştirme sorunu (GPU darboğazı):</b> hâlâ sıralı çalıştığı için GPU'da paralelleşemiyor.</li><li value="2"><b>Çok uzun dizilerde hafıza tıkanır:</b> 500 kelimelik bir paragrafı tek bir sabit vektöre sıkıştırdığı için bilgi darboğazı yaşıyor.</li><li value="3"><b>Yüksek hesaplama maliyeti:</b> 4 ayrı kapı matrisi yüzünden eğitim çok yavaş.</li></ol><ul><li><span class="sek">Şekil: "Ben geldim" LSTM'lerden geçip tek bir sabit bağlam vektörüne sıkışıyor (darboğaz: tüm cümle tek bir vektöre sıkışır), decoder LSTM'leri çıktıyı bu vektörden üretiyor.</span></li></ul>`}
   ]},
   {label:'Hafta 12 · Dikkat mekanizması ve Transformer', items:[
    {n:'12.13', t:'Attention Is All You Need (Google, 2017)', b:R`<ul><li>2017'de 8 araştırmacının yayımladığı, her şeyi kalıcı olarak değiştiren makale.</li><li>Soru: RNN'leri ve CNN'leri hatırlıyor musunuz? Bu makale ikisini de bırakıp yalnızca dikkat mekanizmasıyla çalışan Transformer'ı önerdi.</li></ul>`},
    {n:'12.14', t:'Dikkat mekanizması: zamir çözümleme', b:R`<ul><li><b>Temel fikir:</b> bir çıktıyı üretirken veya bir kelimeyi anlamlandırırken, girdideki her şeye eşit önem vermek yerine sadece ilgili parçalara dinamik olarak odaklanmak.</li><li>Cümle 1: "Hayvan karşıdan karşıya geçmedi çünkü <b>o</b> çok yorgundu." → "o" = hayvan.</li><li>Cümle 2: "Hayvan karşıdan karşıya geçmedi çünkü <b>o</b> çok genişti." → "o" = cadde (karşıdan karşıya geçilen yer).</li></ul>`},
    {n:'12.15', t:'Dikkat mekanizması: öncesi ve sonrası', b:R`<ul><li><b>Attention öncesi:</b> her kelimenin yalnızca tek bir sabit vektörü (ham kelime gömmesi / embedding) vardır.</li><li><b>Attention ile:</b> her kelimenin iki farklı boyutu var: (1) kelimenin kendi öz anlamı, (2) o cümledeki dinamik önem ağırlığı (attention weight).</li></ul>`},
    {n:'12.16', t:'Öz dikkat (Self-Attention): Q, K, V', b:R`<ul><li>Anahtar–değer veritabanı mantığıyla çalışır.</li><li>Girdi dizisi $X \in \mathbb{R}^{n \times d_{model}}$: $n$ adet kelime (dizi uzunluğu, token sayısı, örn. $n = 512$) ve her kelime $d_{model}$ boyutlu vektör.</li><li>$d_{model} = 512$ yazdığımızda, "kedi" kelimesinin başlangıçta 512 tane ondalıklı sayıdan oluşan bir liste olduğunu kastediyoruz.</li><li><b>Query</b> (sorgu) $Q = X W^Q$, <b>Key</b> (anahtar) $K = X W^K$, <b>Value</b> (değer) $V = X W^V$.</li></ul>`},
    {n:'12.17', t:'Öz dikkat formülü', b:R`<ul><li>$Z = \text{Attention}(Q, K, V) = \text{softmax}\!\left(\dfrac{Q K^T}{\sqrt{d_k}}\right) V$</li><li><b>Sorgular (Q):</b> "Ben şu an ne arıyorum?" Odaklanan kelimenin sorgusu.</li><li><b>Anahtarlar (K):</b> "Ben hangi bilgiyi / etiketi taşıyorum?" Diğer kelimelerin anahtarları.</li><li><b>Değerler (V):</b> "Eğer benimle eşleşirsen sana vereceğim asıl içerik nedir?" Kelimenin anlamsal değeri.</li></ul>`},
    {n:'12.18', t:'Adım 1: Alaka puanı hesapla ($QK^T$)', b:R`<ul><li>Cümle: "Kedi sütü içti çünkü <b>o</b> çok açtı." Sorgu (query) "o" kelimesi ($q_o$, t = 5); diğer kelimeler anahtar (key).</li><li>$q_o \cdot k_{Kedi} = 8{,}2$ (en yüksek puan: aç olan kediyle güçlü bağ), $q_o \cdot k_{sütü} = 1{,}1$ (düşük alaka), $q_o \cdot k_{içti} = 3{,}4$ (eylem ilişkisi), $q_o \cdot k_{çünkü} = 0{,}8$ (bağlaç, alakasız), $q_o \cdot k_o = 2{,}1$ (kendi kendine bakış), $q_o \cdot k_{çok} = 1{,}3$ (derecelendirme), $q_o \cdot k_{açtı} = 4{,}2$ (yüksek: "açlık" durumu ile ilgili).</li></ul>`},
    {n:'12.19', t:'Adım 2: Sayıları frenle ($1/\sqrt{d_k}$)', b:R`<ul><li>Vektörler uzadıkça çarpım sonuçları aşırı büyür.</li><li>Softmax tüm ağırlığı tek bir kelimeye (%99,9) verir, diğerlerini tamamen sıfırlar.</li><li>Gradyanlar sıfırlanır, model öğrenmeyi kilitler (vanishing gradient).</li><li>$\frac{1}{\sqrt{d_k}}$ sayıları makul bir aralığa çekmek için yapılan basit bir ölçeklemedir.</li><li>Kedi: 8,2 ÷ 8 = 1,025; sütü: 1,1 ÷ 8 = 0,138; içti: 3,4 ÷ 8 = 0,425; çünkü: 0,8 ÷ 8 = 0,100; o: 2,1 ÷ 8 = 0,263; çok: 1,3 ÷ 8 = 0,163; açtı: 4,2 ÷ 8 = 0,525.</li></ul>`},
    {n:'12.20', t:'Adım 3: Puanları yüzdeye çevir (softmax)', b:R`<ul><li>Elde edilen ham puanlar, toplamı 1 (%100) olacak şekilde olasılıklara (dikkat ağırlıklarına) dönüştürülür.</li><li>Örnek: "o" kelimesinin dikkat dağılımı → %72 Kedi, %11 açtı, %8 içti, %2 sütü (çünkü %1, o %4, çok %2).</li><li>Model artık cümlede nereye ne kadar odaklanacağını net olarak biliyor. Kedi: ana odak (aç olan kedi); açtı: durum ilişkisi.</li></ul>`},
    {n:'12.21', t:'Adım 4: Anlamları harmanla ($\times V$)', b:R`<ul><li>Son adımda, her kelimenin asıl içeriğini taşıyan Value (V) vektörleri bu yüzdelerle çarpılıp toplanır:</li><li>$z_o = 0{,}72\,v_{Kedi} + 0{,}11\,v_{açtı} + 0{,}02\,v_{sütü} + \cdots$</li><li>"o" kelimesinin yeni vektörü artık sıradan bir zamir değil; ağırlıklı olarak "Kedi" bilgisini içine çekmiş, bağlamı anlayan yeni bir vektördür ("aç olan kedi").</li><li>Kelimenin kendi öz anlamı (V) × o kelime için taşıdığı önem derecesi.</li></ul>`},
    {n:'12.22', t:'Multi-Head Attention', b:R`<ul><li>$d_{model}$ boyutunu $h$ adet paralel alt uzaya (başlığa) böler. Toplam gömme boyutu $d_{model} = 512$ ve başlık sayısı $h = 8$ ise her başlık $512 / 8 = 64$ boyutlu alt uzayda çalışır.</li><li>"Kedi sütü içti çünkü o çok açtı."</li><li><b>1. başlık, özne avcısı:</b> "Eylemi kim yaptı?" (Kedi ↔ içti).</li><li><b>2. başlık, nesne avcısı:</b> "Neyi içti?" (sütü ↔ içti).</li><li><b>3. başlık, sebep avcısı:</b> "Neden yaptı?" (içti ↔ çünkü).</li><li><b>4. başlık, zaman / durum:</b> "Nasıl / ne kadar?" (açtı ↔ çok).</li><li>8 farklı başlık paralel dikkat hesaplar.</li></ul>`},
    {n:'12.23', t:'Transformer mimarisi', b:R`<ul><li><span class="sek">Şekil: "Attention Is All You Need" makalesindeki Transformer şeması; solda N× tekrar eden encoder blokları, sağda N× tekrar eden decoder blokları, en üstte Linear ve Softmax.</span></li></ul>`},
    {n:'12.24', t:'LSTM ve Transformer seq2seq', b:R`<ul><li><b>LSTM tabanlı seq2seq (2014): sıralı işleme ve sabit bağlam vektörü.</b> Sıralı (sequential): her adım bir öncekini bekler. Bilgi: uzun cümleler tek vektörde kaybolur. Paralelleştirilemez: GPU gücü verimsiz kullanılır.</li><li><b>Transformer tabanlı seq2seq (2017): tam paralel ve dikkat mekanizması.</b> Tam paralel: tüm girdi aynı anda GPU'da işlenir. Darboğaz yok: decoder, encoder'ın tüm kelimelerine bakar. Ölçeklenebilir: çok uzun cümleleri ve büyük veriyi eğitir.</li></ul>`},
    {n:'12.25', t:'Transformer: 2 ana blok', b:R`<ol><li value="1"><b>Encoder (sol blok):</b> girdi dizisini (örn. Türkçe cümle) alır, tüm kelimeleri paralel olarak işler ve her kelimenin bağlamsal, zengin bir sayısal temsilini (vektörünü) oluşturur.</li><li value="2"><b>Decoder (sağ blok):</b> encoder'dan gelen bağlamsal temsilleri ve o ana kadar üretilen çıktı kelimelerini alarak, hedef diziyi (örn. İngilizce çeviri) adım adım üretir.</li></ol>`},
    {n:'12.26', t:'Transformer: girdi', b:R`<ul><li><b>Girdi = Embedding(x) + Positional Encoding.</b> Kelime vektörüne kelimenin cümledeki konumunu kodlayan bir vektör eklenir.</li></ul>`},
    {n:'12.27', t:'Transformer: Multi-Head Self-Attention', b:R`<ul><li>Cümledeki tüm kelimelerin birbirleriyle olan ilişkilerini paralel olarak hesaplar.</li></ul>`},
    {n:'12.28', t:'Transformer: FFN (Feed Forward)', b:R`<ul><li>Her token için tamamen bağımsız ve paralel olarak çalışan küçük, iki katmanlı bir YSA.</li><li>Bilgiyi doğrusal olmayan şekilde işler.</li></ul>`},
    {n:'12.29', t:'Transformer: Add & Norm', b:R`<ul><li>Artık bağlantı ve katman normalizasyonu: her alt katmanda derin ağların eğitilmesini kolaylaştıran <b>residual connection</b> $x + \text{Layer}(x)$ ve <b>layer normalization</b> kullanılır.</li></ul>`},
    {n:'12.30', t:'Transformer: Masked Multi-Head Self-Attention', b:R`<ul><li>Maskeli öz dikkat: modelin eğitim sırasında gelecekteki kelimeleri görüp kopya çekmesini engellemek için, henüz üretilmemiş kelimelerin dikkat puanları $-\infty$ ile maskelenir (yani model sadece geçmişe bakabilir).</li></ul>`},
    {n:'12.31', t:'Transformer: Encoder–Decoder Cross-Attention', b:R`<ul><li>Çapraz dikkat: decoder, encoder'ın ürettiği tüm kelime temsillerine bakar (<b>Q decoder'dan, K ve V encoder'dan</b> gelir).</li><li>Bu sayede her yeni kelimede kaynak cümlenin ilgili yerine odaklanır.</li></ul>`},
    {n:'12.32', t:'Transformer: çıktı katmanı (Linear ve Softmax)', b:R`<ul><li>Çıktıyı son biçimine hazırlayan katman: Linear sözlükteki her kelime için bir skor üretir, softmax bunları olasılığa çevirir; en olası kelime seçilir.</li></ul>`},
    {n:'12.33', t:'Transformer\'ın getirdiği devrimler ve farklar', b:R`<div class="tblw"><table><thead><tr><th>Özellik</th><th>RNN / LSTM</th><th>Transformer</th></tr></thead><tbody><tr><td>İşleme şekli</td><td>Sıralı, kelime kelime</td><td>Tam paralel, tüm cümle tek seferde</td></tr><tr><td>GPU verimliliği</td><td>Düşük (paralelleştirilemez)</td><td>Çok yüksek; milyarlarca parametre eğitilebilir</td></tr><tr><td>Bağlam uzunluğu</td><td>Kısa–orta (unutma sorunu)</td><td>Çok uzun; tüm metne doğrudan dikkat</td></tr><tr><td>Darboğaz</td><td>Tek bir bağlam vektörüne sıkışma</td><td>Yok; cross-attention ile doğrudan erişim</td></tr></tbody></table></div>`},
    {k:'band', t:'Güncel endüstri'},
    {n:'12.34', t:'Güncel endüstri', b:R`<ul><li>2025 ve 2026'daki en büyük yapay zekâ savaşları bu formülün ($\text{softmax}(QK^T/\sqrt{d_k})\,V$) bellek ve hız maliyetini yenmek üzerine kurulu.</li></ul>`},
    {n:'12.35', t:'DeepSeek şoku ve Multi-Head Latent Attention (MLA), 2025', b:R`<ul><li>Ocak 2025: DeepSeek-R1 duyuruldu.</li><li>NVIDIA'da 1 günde yaklaşık 590 milyar dolarlık değer kaybı.</li><li>Bu başarının en kritik mühendislik hamlelerinden biri, az önce işlediğimiz K ve V matrislerini yeniden tasarlamaktı.</li><li>Q, K, V matrislerinin bellekte nasıl tutulduğunu değiştiren akıllı bir doğrusal cebir hamlesi, tüm yapay zekâ donanım piyasasını sarstı.</li></ul>`},
    {n:'12.36', t:'FlashAttention-4: donanım–yazılım ortak tasarımı, 2026', b:R`<ul><li>Attention işlemi işlemciye değil, bellek bant genişliği darboğazına takılır.</li><li>GPU, matris çarpımı yapmaktan çok $n \times n$ boyutundaki dikkat matrisini yavaş ana bellek (HBM) ile hızlı ön bellek (SRAM) arasında taşımakla vakit kaybeder.</li><li>Mart 2026'da duyurulan FlashAttention-4 ile Q, K, V matrisleri küçük parçalara bölünüp GPU'nun çok hızlı SRAM belleğinde işlenerek NVIDIA B200 GPU'larda 1.605 TFLOPs/s hıza ulaşıldı.</li></ul>`},
    {n:'12.37', t:'Milyon token\'lık bağlam penceresi yarışı, 2026', b:R`<ul><li>Standart bir $QK^T$ çarpımında sadece 128K token uzunluğundaki bir metin 16 milyardan fazla hücre içeren devasa bir dikkat matrisi üretir.</li><li>Gemini 2.5 Pro gibi modeller 1 milyon token üzerinde tek seferde işlem yapabiliyor. Nasıl mümkün?</li><li>Ham $O(n^2)$ attention yerine <b>sliding window / chunked attention</b> (metni örtüşen bloklarla işleme),</li><li><b>Paged attention</b> (işletim sistemlerindeki sanal bellek / sayfalama mantığını GPU belleğine uygulama),</li><li><b>KV cache sıkıştırma</b> teknikleri sayesinde.</li></ul>`},
    {n:'12.38', t:'Lab uygulaması', b:R`<ul><li>TensorFlow'da hazır gelen IMDB film yorumları (duygu analizi) veri seti.</li><li><b>1. LSTM:</b> Embedding + LSTM ile pozitif / negatif yorum sınıflandırma; sıralı eğitim süresi ve başarısı.</li><li><b>2. Attention:</b> aynı mimaride sadece LSTM katmanını çıkarıp yerine MultiHeadAttention koymak; hem hız farkını (paralelleşme) hem de dikkat ağırlıklarını (attention weights) ekrana yazdırma.</li></ul>`}
   ]}]});

  H['12.1'] = R`Bu hafta zamanı ve sırayı işleyen ağlara geçiyoruz. Metin, ses, borsa verisi: hepsinde sıra önemli. Önce RNN ve LSTM'i, sonra dersin ikinci yarısında bugünkü bütün büyük dil modellerinin temeli olan dikkat mekanizmasını göreceğiz.
→ b14`;
  H['12.2'] = R`Geçen hafta BoW ve TF-IDF'i gördük. Bu iki cümle anlamca tam zıt: birinde müdür haklı, diğerinde mühendis. Ama ikisinde de aynı dört kelime birer kez geçiyor; sırayı tutmadığımız için vektörler birebir aynı çıkıyor. Model bu iki cümleyi ayırt edemez.

Sınavda "BoW'un en büyük eksiği nedir" diye sorarsam bu örneği yazın.
→ b14`;
  H['12.3'] = R`Word2Vec bir adım ileri gitti: her kelimeye anlamını taşıyan yoğun bir vektör verdi; "kral" ile "kraliçe" birbirine yakın düştü. Ama her kelimenin **tek** vektörü var. İçilen çay ile akan çay aynı vektörü alıyor; bağlama göre değişmiyor.

Bu iki sorunu (sıra ve bağlam) çözmek bu haftanın konusu: sırayı RNN, bağlamı dikkat mekanizması çözecek.
→ b14`;
  H['12.4'] = R`Görüntüde de aynı sorun var. CNN tek bir kareye bakıp "burada top var" der. Ama top nereye gidiyor? Bunun için önceki kareleri hatırlamak lazım. CNN'in hafızası yok; RNN'in var.
→ b14`;
  H['12.5'] = R`RNN'in fikri basit: diziyi bir eleman bir eleman okur ve her adımda bir "hafıza" (gizli durum) taşır. Bir kelimeyi okurken önceki kelimelerden kalan özet de elindedir.

Normal YSA'dan farkı: girdi uzunluğu sabit değil. 3 kelimelik cümleyi de 300 kelimelik paragrafı da aynı hücreyi tekrar tekrar kullanarak okur.
→ b14`;
  H['12.6'] = R`Formül: yeni hafıza = tanh(girdi × ağırlık + eski hafıza × ağırlık + bias). İki ağırlık matrisi var: W_xh girdiye, W_hh eski hafızaya bakıyor.

Önemli nokta: aynı W_xh ve W_hh her zaman adımında kullanılır. CNN'deki ağırlık paylaşımının zaman eksenindeki karşılığı bu.
→ b14`;
  H['12.7'] = R`RNN'in iki büyük derdi var, ikisini de bilin.

**Kaybolan gradyan:** geri yayılımda hata her adımda aynı ağırlıkla tekrar tekrar çarpılır. 1'den küçük bir sayıyı 50 kez çarparsanız sıfıra gider. Sonuçta model cümlenin başını öğrenemez, unutur.

**Paralelleştirilemez:** 10. kelimeyi işlemek için 9. kelimenin bitmesini beklemek zorundasınız. Binlerce çekirdekli GPU'nuz bir kelimeyi beklerken boş durur.
→ b14`;
  H['12.8'] = R`LSTM kaybolan gradyan sorununa çözüm. RNN hücresinde tek bir tanh katmanı vardı; LSTM'de buna ek olarak ayrı bir **uzun hafıza hattı** (cell state) ve bu hatta neyin girip çıkacağını belirleyen kapılar var.
→ b14`;
  H['12.9'] = R`Şemadaki üst çizgi hücre durumu. Bilgi bu hat üzerinde neredeyse hiç değişmeden ilerleyebilir; sadece çarpma (silme) ve toplama (ekleme) işlemleri dokunur. Bu yüzden gradyan bu hat boyunca kaybolmadan geriye akabilir. Kapılardaki σ (sigmoid) 0 ile 1 arası bir sayı verir: 0 "hiç geçirme", 1 "tamamen geçir".
→ b14`;
  H['12.10'] = R`Üç kapıyı görevleriyle ezberleyin:
- **Unutma kapısı:** eski hafızadan neyi sileyim? Yeni bir cümleye geçtiysek eski özneyi silebilir.
- **Giriş kapısı:** yeni gelen bilgiden neyi hafızaya yazayım?
- **Çıkış kapısı:** hafızanın hangi kısmını bu adımda dışarı vereyim?

Sınavda "LSTM'de hangi kapı eski bilgiyi siler" diye sorarsam unutma kapısı (forget gate).
→ b14`;
  H['12.11'] = R`Çeviride girdi ile çıktı aynı uzunlukta değil: "Ben geldim" iki kelime, "I have arrived" üç kelime. Seq2seq bunu iki parçayla çözer: encoder cümleyi okuyup bir bağlam vektörüne sıkıştırır, decoder bu vektörden yeni cümleyi kelime kelime üretir.

Bu encoder–decoder fikri Transformer'da da aynen devam edecek; değişen şey içlerinin nasıl çalıştığı.
→ b14`;
  H['12.12'] = R`LSTM'li seq2seq çalışıyordu ama üç sorunu vardı:
- Hâlâ sıralı, GPU'da paralel çalışmıyor.
- Bütün cümle **tek bir sabit vektöre** sıkışıyor. 5 kelimelik cümle sığar, 500 kelimelik paragraf sığmaz; buna bilgi darboğazı diyoruz.
- Her hücrede 4 ayrı matris (3 kapı ve aday hafıza) var, eğitim pahalı.

Dikkat mekanizması bu üç sorunu birden çözdüğü için devrim oldu.
→ b14`;
  H['12.13'] = R`2017'de Google'dan sekiz araştırmacı bir makale yayımladı; başlığı her şeyi söylüyor: "Dikkat yeter." Ne RNN'in sırayla okuması ne CNN'in kaydırılan filtresi; sadece dikkat. Bugünkü GPT, Gemini, Claude'un hepsi bu makaledeki Transformer'ın torunları.
→ b15`;
  H['12.14'] = R`İki cümle tek kelimeyle ayrılıyor: "yorgundu" ve "genişti". Birincide "o" hayvan, ikincide cadde. Hangisi olduğunu bulmak için "o"nun cümlenin geri kalanına bakması ve doğru kelimeye **dikkat etmesi** lazım. Yorgun olan hayvan olur, geniş olan cadde.

Dikkat mekanizması tam olarak bunu yapar: her kelime cümledeki diğer bütün kelimelere bakar ve hangisinin kendisi için önemli olduğuna karar verir.
→ b15`;
  H['12.15'] = R`Word2Vec'te her kelimenin tek bir sabit vektörü vardı. Dikkatle birlikte kelimenin vektörü cümleye göre değişir: kendi anlamı aynı kalır ama o cümlede kime ne kadar baktığına göre yeni, bağlamsal bir vektör oluşur. "Çay" sorunu böyle çözülür.
→ b15`;
  H['12.16'] = R`Kütüphane benzetmesi: elinizde bir **soru** (Query) var, raflardaki kitapların sırtında **etiketler** (Key) yazıyor, kitabın içinde de asıl **içerik** (Value) var. Sorunuzu etiketlerle karşılaştırırsınız, en iyi eşleşen kitapların içeriğini alırsınız.

Her kelimenin vektörü üç farklı ağırlık matrisiyle çarpılıp bu üç rol için üç ayrı vektör üretilir. Bu matrisler eğitimde öğrenilir.
→ b15`;
  H['12.17'] = R`Bu formül dersin en önemli formülü, ezberleyin: softmax(Q·Kᵀ / √d_k) · V.

Okunuşu: her sorgu her anahtarla çarpılır (alaka puanı), √d_k'ya bölünür (frenleme), softmax ile yüzdeye çevrilir, bu yüzdelerle değerlerin ağırlıklı ortalaması alınır. Sonraki dört slayt bu dört adımı sayılarla gösteriyor.
→ b15`;
  H['12.18'] = R`Adım 1: "o" kelimesinin sorgu vektörünü her kelimenin anahtar vektörüyle iç çarpım yapıyoruz. İç çarpım iki vektör ne kadar aynı yöne bakıyorsa o kadar büyük çıkar.

En yüksek puan Kedi (8,2), ikinci açtı (4,2). Model "o" ile kediyi ve açlığı ilişkilendirmiş. "Çünkü" gibi bağlaçlar düşük puan alıyor.
→ b15`;
  H['12.19'] = R`Adım 2: puanları √d_k'ya bölüyoruz. Burada d_k = 64 (512 boyut, 8 başlık), karekökü 8. Bölmeden softmax'a büyük sayılar verirsek neredeyse bütün ağırlık tek kelimeye gider; gradyan sıfırlanır, model öğrenemez.

Sınavda "neden √d_k'ya bölünür" diye sorarsam: iç çarpımlar boyutla birlikte büyür, softmax doyar ve gradyan kaybolur; bölme bunu önler.
→ b15`;
  H['12.20'] = R`Adım 3: softmax ile puanlar toplamı 1 olan yüzdelere dönüşüyor. Slayttaki dağılım: Kedi %72, açtı %11, içti %8.

Dikkat: bu yüzdeler fikri göstermek için verilmiş. Bir önceki slayttaki sayılara softmax'ı gerçekten uygularsanız Kedi yaklaşık %26 çıkar; "Slaytlarda dikkat" sayfasında hesabı var. Sınavda sayı verip softmax hesaplatırsam formülü uygulayın.
→ b15`;
  H['12.21'] = R`Adım 4: her kelimenin değer vektörünü kendi yüzdesiyle çarpıp topluyoruz. "o" kelimesinin yeni vektörü %72 kedi, %11 açlık bilgisi taşıyor. Artık "o" yalnızca bir zamir değil; "aç olan kedi" anlamını taşıyan bağlamsal bir vektör.

Bu işlem cümledeki **her kelime için aynı anda** yapılır; paralel çalışmanın sırrı bu.
→ b15`;
  H['12.22'] = R`Tek bir dikkat başlığı tek tür ilişkiye bakar. Cümlede ise aynı anda birçok ilişki var: kim yaptı, neyi yaptı, neden yaptı. Multi-head bu yüzden 8 başlığı paralel çalıştırır; her başlık 512 boyutun 64 boyutluk bir dilimiyle kendi ilişki türünü öğrenir. Sonra 8 başlığın çıktıları birleştirilir.

Hesap sorusu: d_model = 512, h = 8 ise her başlığın boyutu 512 / 8 = 64.
→ b15`;
  H['12.23'] = R`Meşhur şema bu. Şimdilik genel görüntüyü alın: solda encoder, sağda decoder, ikisi de N kez üst üste tekrar eden bloklardan oluşuyor. Sonraki slaytlarda şemanın her kutusunu tek tek açacağız.
→ b15`;
  H['12.24'] = R`İki yapıyı yan yana koyun. LSTM'de kelimeler sırayla işleniyor ve her şey tek bir vektöre sıkışıyor. Transformer'da bütün kelimeler aynı anda işleniyor ve decoder encoder'ın **bütün** kelimelerine doğrudan bakabiliyor; sıkıştırma yok.

GPU'yu tam kullanabildiği için Transformer'ı milyarlarca parametreye ve devasa veriye ölçekleyebildik. Büyük dil modelleri bu sayede mümkün oldu.
→ b15`;
  H['12.25'] = R`Çeviri örneğiyle: encoder Türkçe cümlenin tamamını okuyup her kelime için bağlamı anlayan bir vektör üretir. Decoder İngilizce cümleyi kelime kelime üretir; her adımda hem kendi o ana kadar ürettiklerine hem encoder'ın vektörlerine bakar.
→ b15`;
  H['12.26'] = R`Transformer bütün kelimeleri aynı anda okuduğu için hangi kelimenin önce geldiğini kendiliğinden bilemez; RNN'de sıra zaten okuma sırasından geliyordu. Çözüm: her kelimenin vektörüne konumunu kodlayan bir vektör eklemek (positional encoding). Böylece "müdür değil mühendis" ile "mühendis değil müdür" farklı girdiler olur.
→ b15`;
  H['12.27'] = R`Encoder'ın ilk alt katmanı az önce dört adımda hesapladığımız çok başlıklı öz dikkat. Her kelime diğer bütün kelimelere bakar; hepsi aynı anda.
→ b15`;
  H['12.28'] = R`Dikkat katmanı kelimeler arasındaki bilgiyi karıştırır. FFN ise her kelimeyi **tek başına** işler: her token için aynı küçük iki katmanlı YSA. Dikkat "kime bakayım", FFN "baktığımı nasıl yorumlayayım" işini yapar.
→ b15`;
  H['12.29'] = R`Her alt katmanın çıkışında iki şey var. **Artık bağlantı:** katmanın girdisi çıktısına eklenir, x + Katman(x). Katman bir şey öğrenemese bile bilgi kaybolmadan geçer; ResNet'teki fikir. **Katman normalizasyonu:** sayıları belli bir ölçekte tutar. İkisi birlikte çok derin ağların eğitilebilmesini sağlar.
→ b15`;
  H['12.30'] = R`Decoder'ın ilk dikkat katmanı maskeli. Eğitimde doğru çeviri baştan bütünüyle elimizde; model 3. kelimeyi tahmin ederken 4. kelimeye bakabilseydi kopya çekmiş olurdu. Gelecekteki kelimelerin puanlarını −∞ yaparız; softmax'tan sonra bunlar 0 olur, yani o kelimelere hiç dikkat edilmez.

Sınavda bu maskeyi matris olarak çizdiririm: üst üçgen −∞, köşegen ve altı 0.
→ b15`;
  H['12.31'] = R`Encoder ile decoder'ı birbirine bağlayan katman bu. Sorgular decoder'dan gelir ("şimdi hangi kelimeyi üretiyorum, neye ihtiyacım var?"), anahtar ve değerler encoder'dan ("kaynak cümlede neler var?"). "Today" kelimesini üretirken "bugün"e bakar.

Sınavda "cross-attention'da Q, K, V nereden gelir" sorusunun cevabı: Q decoder'dan, K ve V encoder'dan.
→ b15`;
  H['12.32'] = R`En üstte Linear katman sözlükteki her kelime için bir skor üretir; softmax bunları olasılığa çevirir. En olası kelime seçilir, çıktıya eklenir ve decoder bir sonraki kelime için tekrar çalışır.
→ b15`;
  H['12.33'] = R`Bu tabloyu sınav öncesi bir kez daha okuyun: sıralı ve paralel, düşük ve yüksek GPU verimi, kısa ve uzun bağlam, tek vektör darboğazı ve doğrudan erişim. Transformer'ın dört üstünlüğü bunlar.
→ b15`;
  H['12.34'] = R`Formülün bir bedeli var: Q·Kᵀ, n kelime için n × n'lik bir matris üretir. Metin iki kat uzarsa matris dört kat büyür. Bugün şirketlerin yarıştığı şey bu maliyeti düşürmek. Sonraki üç slayt güncel örnekler.
→ b15`;
  H['12.35'] = R`DeepSeek, K ve V matrislerini daha küçük bir ortak "gizli" (latent) vektöre sıkıştırıp gerektiğinde açarak bellekte tutulması gereken veriyi çok küçülttü. Daha az donanımla benzer performans alınca piyasa "bu kadar GPU'ya gerçekten gerek var mı" diye sarsıldı.
→ b15`;
  H['12.36'] = R`İlginç bir nokta: dikkatin yavaşlığı çoğunlukla hesap yapmaktan değil, n × n'lik matrisi yavaş bellek ile hızlı bellek arasında taşımaktan geliyor. FlashAttention matrisi hiç bütün olarak yazmadan, küçük bloklar hâlinde hızlı bellekte hesaplıyor. Sonuç matematik olarak aynı, sadece çok daha hızlı.
→ b15`;
  H['12.37'] = R`128 bin token için dikkat matrisi 128.000² ≈ 16 milyar hücre. Bir milyon token'ı işlemek için ham dikkat kullanılmıyor: metni bloklar hâlinde işlemek, belleği sayfalara bölmek ve K, V önbelleğini sıkıştırmak gibi hilelerle yapılıyor.
→ b15`;
  H['12.38'] = R`Laboratuvarda aynı duygu analizi problemini önce LSTM ile, sonra LSTM yerine MultiHeadAttention koyarak çözüyoruz. Eğitim süresini karşılaştırın; paralelleşmenin farkını kendi gözünüzle göreceksiniz. Dikkat ağırlıklarını yazdırınca modelin hangi kelimelere baktığını da görebilirsiniz.
→ b15`;
})();
