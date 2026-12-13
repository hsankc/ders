// Hafta 10 slaytları (derste çekilen fotoğraflardan yazıya geçirildi) ve hoca ağzından anlatım (benim yazdığım; hocanın kendi sözleri değil).
// Aynı slaytın animasyon adımları tek slayt olarak birleştirildi.
(function(){
  var R = String.raw, S = window.YZS, H = S.hoca;
  S.weeks.push({no:'10', title:'Bilgisayarlı Görü ve Evrişimli Sinir Ağları (CNN)', parts:[{label:'Hafta 10', items:[
    {n:'10.1', t:'Bilgisayarlı Görü (Computer Vision)', b:R`<ul><li>Konular: <b>CNN</b> ve <b>özellik çıkarımı</b>.</li><li><span class="sek">Şekil: insanın gördüğü sahne ile bilgisayarın aynı sahneyi algılaması yan yana (Human vision ve computer vision).</span></li></ul>`},
    {n:'10.2', t:'Görüntü işleme ile farkı?', b:R`<ul><li><b>Görüntü işleme:</b> temel olarak resmi iyileştirmeye veya değiştirmeye (renk, kontrast ayarı vb.) odaklanır.</li><li><b>Bilgisayarlı görü:</b> resmi anlamlandırmaya ve ondan karar üretmeye çalışır.</li></ul>`},
    {n:'10.3', t:'Görüntü temsili', b:R`<ul><li>Gri tonlamalı görüntü: <b>Yükseklik × Genişlik</b> boyutunda bir sayı matrisi (her piksel 0–255).</li><li>Renkli görüntü: <b>Yükseklik × Genişlik × 3</b> (R, G, B kanalları üst üste).</li><li><span class="sek">Şekil: gülen yüz resmi ve onun 0/1'lerden oluşan ikili (binary) matrisi; "S" harfinin piksel değerleri; bir fotoğrafın üç renk kanalına ayrılması.</span></li></ul>`},
    {n:'10.4', t:'RGB görüntü temsili', b:R`<ul><li><span class="sek">Şekil: renkli bir görüntünün kırmızı, yeşil ve mavi kanal matrislerine ayrılması; her kanalda her piksel 0–255 arası bir sayı.</span></li></ul>`},
    {n:'10.5', t:'Anlamsal uçurum (Semantic Gap)', b:R`<ul><li>İnsan beyninin bir kedi gördüğünde anladığı kavram ile bilgisayarın gördüğü 0–255'lerden oluşan devasa sayı matrisi arasında <b>anlamsal uçurum</b> var.</li><li>Derin öğrenme algoritmalarının temel amacı bu uçurumu kapatmaktır.</li><li><span class="sek">Şekil: kedi fotoğrafı ve bilgisayarın gördüğü 3 kanallı sayı matrisi.</span></li></ul>`},
    {n:'10.6', t:'Özellik çıkarımı (Feature Extraction)', b:R`<ul><li><b>Klasik yaklaşım:</b> derin öğrenme öncesinde özellikler araştırmacılar tarafından manuel olarak formüle edilirdi (hand-crafted features). Görüntüdeki kenarları, köşeleri ve dokuları bulmak için Sobel, Canny veya Harris gibi algoritmalar kullanılırdı.</li><li><b>Filtreler (kernels):</b> görüntü üzerinde kaydırılan küçük (örneğin 3×3) sayı matrisleridir. Orijinal görüntü matrisi ile bu filtre matrisi arasındaki eleman bazlı çarpım ve toplama işlemi sonucunda görüntünün belirli bir özelliği (örneğin dikey kenarlar) vurgulanır.</li></ul>`},
    {n:'10.7', t:'Evrişimli Sinir Ağları (CNN)', b:R`<ul><li>YSA'nın özel bir türüdür.</li><li>CNN'ler özellikle görüntü problemlerinde yaygın kullanılan derin öğrenme mimarisidir.</li><li>Bir CNN, klasik sinir ağı yapısına benzer şekilde nöronlardan oluşur ve öğrenmek için ağırlıklar ile bias değerine sahiptir.</li><li>Her nöron girişleri alır, birleştirir ve genellikle doğrusal olmayan bir fonksiyon ile çıkış üretir.</li><li>CNN uygulamaları girişleri görüntü olarak varsayar ve özellikleri mimariye kodlamamızı sağlar.</li></ul>`},
    {n:'10.8', t:'MLP ile görüntü', b:R`<ol><li value="1"><b>Uzamsal bilgi kaybı:</b> görüntüyü düzleştirince (flatten) yan yana duran piksellerin komşuluk bilgisi kaybolur.</li><li value="2"><b>Parametre patlaması:</b> 1000 × 1000 RGB bir görüntü?</li></ol><ul><li><span class="sek">Şekil (Problem of flattening data): 3×3 piksel matrisi uzamsal bilgiyle; düzleştirilince 9 elemanlı tek bir sütun, komşuluk bilgisi yok.</span></li></ul>`},
    {n:'10.9', t:'CNN mimarisi', b:R`<ul><li><b>Özellik öğrenme (feature learning):</b> giriş → evrişim + ReLU → pooling → evrişim + ReLU → pooling</li><li><b>Sınıflandırma (classification):</b> flatten → tam bağlı (fully connected) → softmax</li><li><span class="sek">Şekil: araba görüntüsü katmanlardan geçip "car, truck, van, bicycle" sınıflarından birine atanıyor.</span></li></ul>`},
    {n:'10.10', t:'Evrişim katmanı (konvolüsyon)', b:R`<ul><li>Filtre giriş matrisinin sol üst köşesinden başlar, her konumda örtüştüğü 9 sayıyla eleman eleman çarpılır, sonuçlar toplanır ve çıktı matrisinin bir hücresine yazılır; sonra filtre kaydırılır.</li><li>Çıktı boyutu: $W_{out} = \left\lfloor \dfrac{W_{in} - K + 2P}{S} \right\rfloor + 1$ &nbsp;(W: giriş boyutu, K: filtre boyutu, P: dolgu, S: kaydırma adımı)</li><li><b>Ağırlık paylaşımı (weight sharing):</b> aynı filtre görüntünün her yerinde kullanılır.</li><li><b>Adım (stride):</b> filtrenin her seferinde kaç piksel kaydırılacağı.</li><li><b>Dolgu (padding):</b> kenarlara sıfır eklenerek çıktının küçülmesinin önlenmesi.</li><li><span class="sek">Şekil: 5×5 giriş, 3×3 keskinleştirme (sharpen) filtresi (ortası 8, çevresi −1), 3×3 çıktı; filtre adım adım kaydırılıyor.</span></li></ul>`},
    {n:'10.11', t:'Örnek: konvolüsyon', b:R`<ul><li><b>Giriş görüntüsü (5×5):</b> 3 0 1 2 0 / 1 5 8 1 0 / 0 2 7 4 3 / 1 0 5 9 1 / 2 3 0 1 4</li><li><b>Evrişim çekirdeği (3×3 dikey kenar filtresi):</b> her satırı +1 0 −1</li><li><b>Öznitelik haritası (3×3 çıktı):</b> −12 0 13 / −18 −7 16 / −9 −9 4</li></ul>`},
    {n:'10.12', t:'Aktivasyon katmanı (Activation Layer)', b:R`<ul><li>Evrişim tamamen doğrusal bir matris çarpımıdır.</li><li><b>ReLU</b>, negatif çıktıları sıfırlayarak ağa karmaşık sınırları öğrenme yeteneği katar: $f(x) = \max(0, x)$</li><li>Alternatif yöntemler: GELU, Swish, Leaky ReLU</li></ul>`},
    {n:'10.13', t:'Ortaklama katmanı (Pooling)', b:R`<ul><li>Evrişimden çıkan öznitelik haritası (convolved feature) küçük pencerelere bölünür, her pencereden tek bir sayı alınır (pooled feature).</li><li>Türleri: <b>max pooling</b> (en büyük), <b>min pooling</b> (en küçük), <b>average pooling</b> (ortalama).</li><li><span class="sek">Şekil: aynı pencereye üç pooling türünün uygulanması.</span></li></ul>`},
    {n:'10.14', t:'Örnek: pooling', b:R`<ul><li><b>Giriş (4×4):</b> 7 3 8 2 / 1 9 0 5 / 4 2 6 1 / 0 3 7 8</li><li><b>Max ortaklama:</b> 2×2 pencere, adım = 2, $\max(x_1, x_2, x_3, x_4)$. 2×2 pencereler örtüşmeden kaydırılır.</li><li><b>Ortaklanmış çıktı (2×2):</b> ilk pencere 9 (slayt bu kadarını gösteriyor).</li></ul>`},
    {n:'10.15', t:'Çıktı katmanı ve sınıflandırma', b:R`<ol><li value="1"><b>Flatten:</b> 3B matrisi 1B vektöre dönüştürme.</li><li value="2"><b>Tam bağlı katman:</b> öğrenilen soyut özellikleri birleştirme.</li><li value="3"><b>Softmax çıktısı:</b> yüzde bazlı sınıf olasılık dağılımı üretme.</li></ol>`},
    {n:'10.16', t:'NASA: Kepler Uzay Teleskobu (2009)', b:R`<ul><li>Klasik algoritmaların gözden kaçırdığı, çok zayıf sinyallere sahip ötegezegenler, doğrudan CNN'lerin uzamsal özellikleri haritalama yeteneği sayesinde keşfedildi.</li><li>2.600'den fazla doğrulanmış gezegen bulmuştur.</li></ul>`},
    {n:'10.17', t:'Blue River Technology: See & Spray (2011)', b:R`<ul><li><span class="sek">Şekil: tarlada ilerleyen ilaçlama makinesi; kameralar her bitkiyi CNN ile ekin mi yabani ot mu diye ayırıyor, sadece yabani ota ilaç sıkılıyor.</span></li></ul>`},
    {n:'10.18', t:'Akıllı telefonlarda CNN', b:R`<ul><li>Bilişimsel fotoğrafçılık</li><li>Portre modu ve sinematik mod</li><li>Face ID (derinlik ve özellik haritalama), TrueDepth</li><li>Canlı metin (Live Text) ve nesne tanıma</li><li>Apple'ın A serisi işlemcilerinde yer alan 16 çekirdekli <b>Neural Engine</b>: en büyük varlık amacı matris çarpımlarını ve evrişim işlemlerini saniyede trilyonlarca kez, pili bitirmeden (ultra düşük güç tüketimiyle) yapabilmektir.</li></ul>`},
    {n:'10.19', t:'CNN mimari analizi (MNIST örneği)', b:R`<ul><li>MNIST: el yazısıyla yazılmış rakamlardan oluşan, makine öğrenimi ve görüntü işlemede en yaygın kullanılan kıyaslama (benchmark) veri seti.</li><li>Toplam 70.000 görüntü: 60.000 eğitim, 10.000 test. Her görüntü 28 × 28 piksel.</li></ul><ol><li value="1">2 evrişim (Conv)</li><li value="2">2 ortaklama (Pool) bloğu</li><li value="3">Flatten → YSA için 1B dizi</li><li value="4">Tam bağlı katman ile özellikleri yorumla</li><li value="5">Softmax ile sınıflandır</li></ol>`},
    {n:'10.20', t:'Adım 1: Giriş (Input) katmanı', b:R`<ul><li>Ham piksel matrisidir.</li><li>Gri tonlamalı olduğu için derinlik 1'dir: <b>28 × 28 × 1</b>.</li></ul>`},
    {n:'10.21', t:'Adım 2: Evrişim (Conv2D) ve aktivasyon (ReLU)', b:R`<ul><li>Girdi: 28 × 28 × 1</li><li>Filtre: 32 adet 3 × 3 boyutunda filtre. Kaydırma adımı: 1</li><li>$W_{out} = \dfrac{28 - 3 + 0}{1} + 1 = 26$</li><li>Çıktı: <b>26 × 26 × 32</b> boyutunda bir özellik haritası.</li><li>ReLU aktivasyonu bu matristeki negatif değerleri sıfırlar ama boyutu değiştirmez.</li></ul>`},
    {n:'10.22', t:'Adım 3: Ortaklama (MaxPooling)', b:R`<ul><li>Girdi: 26 × 26 × 32. Pencere: 2 × 2. Kaydırma adımı: 2</li><li>$W_{out} = \dfrac{26 - 2 + 0}{2} + 1 = 13$</li><li>Çıktı: <b>13 × 13 × 32</b></li></ul>`},
    {n:'10.23', t:'Adım 4: Evrişim (Conv2D) ve aktivasyon (ReLU)', b:R`<ul><li>Girdi: 13 × 13 × 32. Filtre sayısı 64, boyutu 3 × 3.</li><li>$W_{out} = \dfrac{13 - 3 + 0}{1} + 1 = 11$</li><li>Çıktı: <b>11 × 11 × 64</b></li></ul>`},
    {n:'10.24', t:'Adım 5: Ortaklama (MaxPooling)', b:R`<ul><li>Girdi: 11 × 11 × 64. Pencere: 2 × 2. Kaydırma adımı: 2</li><li>$W_{out} = \left\lfloor \dfrac{11 - 2 + 0}{2} \right\rfloor + 1 = 5$. Bölme ondalıklı çıkarsa $\lfloor\,\rfloor$ fonksiyonu gereği alt tam sayıya yuvarlanır.</li><li>Çıktı: <b>5 × 5 × 64</b></li></ul>`},
    {n:'10.25', t:'Adım 6: Düzleştirme (Flatten) ve tam bağlı (Dense) katman', b:R`<ul><li><b>Flatten:</b> girdi 5 × 5 × 64 → 5 · 5 · 64 = <b>1600</b> elemanlı vektör.</li><li><b>Dense:</b> bu 1600 özelliği yorumlamak için 64 nöronlu bir tam bağlı katman. Çıktı: 64.</li></ul>`},
    {n:'10.26', t:'Adım 7: Çıktı ve softmax katmanı', b:R`<ul><li>64 özellik, son karar için 10 nöronlu (0–9 arası rakamlar) çıktı katmanına iletilir. Çıktı: 10.</li><li><b>Softmax:</b> bu 10 nöronun ürettiği ham skorları olasılığa çevirir.</li><li>Model "%98 olasılıkla 7, %1,5 olasılıkla 1" diyerek nihai tahminini yapar ve en yüksek olasılıklı indeksi sonuç olarak döndürür.</li></ul>`},
    {n:'10.27', t:'Lab uygulaması', b:R`<ul><li>Keras ile CNN ve özellik çıkarımı.</li><li>MNIST veri seti üzerinde 2 evrişim ve 2 ortaklama bloğundan oluşan, sınıflandırma yapabilen uçtan uca bir CNN kurmak.</li><li>{{model.summary()}} fonksiyonu.</li></ul>`}
  ]}]});

  H['10.1'] = R`Bu hafta görmeyi konuşuyoruz. Biz bir fotoğrafa bakınca "kedi" deriz; bilgisayar aynı fotoğrafta sadece sayı görür. Bilgisayarlı görü bu sayılardan anlam çıkarmaya çalışan alan.

Hafta boyunca iki şey var: özellik çıkarımı (görüntüden işe yarar bilgiyi çekmek) ve bunu otomatik yapan CNN.
→ b12`;
  H['10.2'] = R`Bu ikisi sık karıştırılır. Görüntü işlemede girdi de çıktı da resimdir: parlaklığı artırırsınız, bulanıklaştırırsınız, kontrastı açarsınız. Bilgisayarlı görüde girdi resim, çıktı bir **karardır**: "bu bir kedi", "yaya karşıdan geçiyor".

Sınavda "fark nedir" diye sorarsam tek cümle yeter: görüntü işleme resmi değiştirir, bilgisayarlı görü resmi anlar.
→ b12`;
  H['10.3'] = R`Bilgisayar için bir resim bir matristir. Siyah-beyaz resim tek bir matris: her hücre bir piksel, 0 siyah, 255 beyaz. Renkli resimde aynı boyutta üç matris var, biri kırmızı, biri yeşil, biri mavi. Boyutu bu yüzden yükseklik × genişlik × 3 yazıyoruz.

Bu "× 3" ileride önemli: evrişim filtresi renkli resimde de üç kanalın hepsine birden bakar.
→ b12`;
  H['10.4'] = R`Önceki slaytın renkli kısmının yakından görünüşü. Her pikselin üç sayısı var; üçünü karıştırınca o pikselin rengi çıkıyor. Bir pikselde (255, 0, 0) varsa saf kırmızıdır.
→ b12`;
  H['10.5'] = R`Asıl problem burada. Biz kediyi görünce kulak, bıyık, tüy görürüz; bilgisayar milyonlarca 0–255 arası sayı görür. Bu ikisi arasındaki mesafeye **anlamsal uçurum** diyoruz.

Derin öğrenmenin bütün iddiası bu uçurumu kapatmak: sayılardan kenara, kenardan şekle, şekilden "kedi" kavramına çıkmak.
→ b12`;
  H['10.6'] = R`Derin öğrenmeden önce bu uçurumu insanlar kapatıyordu. Araştırmacı "kenar önemli" der, kenar bulan Sobel ya da Canny filtresini elle tasarlardı. Buna elle tasarlanmış (hand-crafted) özellik diyoruz.

Filtre küçük bir sayı matrisi. Resmin üzerinde gezdirip her konumda çarpıp toplayınca, filtre neyi arıyorsa (dikey kenar gibi) o yerler büyük sayı verir. CNN'in farkı şu: filtrelerin içindeki sayıları kendisi **öğrenir**.
→ b12`;
  H['10.7'] = R`CNN de bir yapay sinir ağı; 7. haftadaki nöron, ağırlık, bias, aktivasyon fikirleri aynen geçerli. Farkı, girdinin resim olduğunu baştan kabul etmesi ve bu bilgiyi mimariye yerleştirmesi: komşu pikseller birlikte işlenir, aynı filtre her yerde kullanılır.
→ b12`;
  H['10.8'] = R`Neden düz MLP kullanmıyoruz? İki sebep.

Birincisi, MLP girişi düz bir vektör ister. Resmi satır satır açıp uç uca eklediğinizde üst üste duran iki piksel birbirinden uzaklaşır; **uzamsal bilgi** kaybolur.

İkincisi, **parametre patlaması**. 1000 × 1000 RGB bir resim 3 milyon giriş demek. İlk gizli katmanda sadece 1000 nöron olsa bile 3 milyar ağırlık eder. Sınavda bu hesabı sorabilirim.
→ b12`;
  H['10.9'] = R`CNN'in iki yarısı var. Sol yarı **özellik öğrenme**: evrişim ve pooling katmanları sırayla tekrar eder; ilk katmanlar kenar, sonrakiler şekil, en sondakiler nesne parçası bulur. Sağ yarı **sınıflandırma**: bulunan özellikler düzleştirilip klasik bir YSA'ya verilir, softmax sınıf olasılıklarını çıkarır.
→ b12`;
  H['10.10'] = R`Evrişim katmanının çalışması: filtre sol üst köşeye konur, altındaki 9 sayıyla eleman eleman çarpılır, toplanır, sonuç çıktının ilk hücresine yazılır. Sonra filtre bir adım kayar ve aynı şey tekrarlanır.

Bu formülü ezberleyin: çıktı boyutu = ⌊(W − K + 2P) / S⌋ + 1. W giriş, K filtre, P dolgu, S adım.

Üç kavram:
- **Ağırlık paylaşımı:** aynı filtre resmin her yerinde kullanılır. Parametre sayısı resmin boyutuna bağlı değil, sadece filtre boyutuna bağlı.
- **Adım (stride):** filtre kaç piksel kayıyor. Adım büyürse çıktı küçülür.
- **Dolgu (padding):** kenarlara sıfır ekleyerek çıktının küçülmesini önleriz; kenardaki piksellere de hakkını veririz.
→ b12`;
  H['10.11'] = R`Elle bir örnek yapalım. Filtrenin sol sütunu +1, sağ sütunu −1; yani sol tarafla sağ tarafın farkını alıyor. Sol ile sağ çok farklıysa, yani orada **dikey bir kenar** varsa büyük sayı çıkar.

İlk konum: sol sütun 3 + 1 + 0 = 4, sağ sütun 1 + 8 + 7 = 16, fark −12. Filtreyi bir sağa kaydırıp aynısını yapınca 0, bir daha kaydırınca 13 çıkar. 5 × 5 giriş, 3 × 3 filtre, adım 1, dolgu yok: çıktı 3 × 3. Sınavda böyle bir hücre hesaplatırım.
→ b12`;
  H['10.12'] = R`Evrişim sadece çarpma ve toplama, yani doğrusal. Doğrusal katmanları ne kadar üst üste koyarsanız koyun sonuç yine doğrusal olur; XOR'u hatırlayın. ReLU negatifleri sıfırlayıp pozitifleri olduğu gibi geçirir ve ağa doğrusal olmayanlık katar.

ReLU hesap olarak çok ucuz olduğu için CNN'lerde standart. GELU, Swish, Leaky ReLU onun yumuşatılmış ya da negatif tarafı tamamen öldürmeyen versiyonları.
→ b12`;
  H['10.13'] = R`Pooling öznitelik haritasını küçültür. Pencere içindeki sayılardan biri seçilir: en büyüğü (max), en küçüğü (min) ya da ortalaması (average). En yaygını max pooling, çünkü "bu bölgede bu özellik var mı" sorusuna en güçlü sinyali verir.

Pooling'in öğrenilecek bir ağırlığı yoktur. Hem hesap yükünü azaltır hem de nesne birkaç piksel kaysa bile sonucun değişmemesini sağlar.
→ b12`;
  H['10.14'] = R`4 × 4 giriş, 2 × 2 pencere, adım 2: pencereler örtüşmez, dört pencere var, çıktı 2 × 2. Sol üst pencere 7, 3, 1, 9; en büyüğü 9.

Diğer üçünü siz bulun: sağ üst 8, sol alt 4, sağ alt 8. Ortalama pooling sorarsam sol üst için (7 + 3 + 1 + 9) / 4 = 5 yazarsınız.
→ b12`;
  H['10.15'] = R`Evrişim ve pooling'den çıkan şey hâlâ 3 boyutlu bir blok. Tam bağlı katman düz vektör istediği için önce **flatten** ile sıraya diziyoruz. Tam bağlı katman öğrenilen özellikleri birleştirir; softmax da son skorları toplamı 1 olan olasılıklara çevirir.
→ b12`;
  H['10.16'] = R`CNN'in sadece kedi-köpek ayırmadığını göstermek için bir örnek. Kepler teleskobunun ışık eğrilerinde gezegen geçişinin bıraktığı çok küçük düşüşleri klasik yöntemler kaçırıyordu; CNN bu desenleri yakaladı.
→ b12`;
  H['10.17'] = R`Tarımdan bir örnek. Makine tarlada ilerlerken kameralar her bitkiyi görüyor, CNN "ekin mi, yabani ot mu" diye sınıflandırıyor ve ilacı sadece yabani ota sıkıyor. Bütün tarlayı ilaçlamaya göre çok daha az ilaç harcanıyor.
→ b12`;
  H['10.18'] = R`Cebinizdeki telefon her fotoğraf çektiğinizde CNN çalıştırıyor: portre modunda arka planı ayırmak, Face ID'de yüzün derinlik haritasını çıkarmak, fotoğraftaki yazıyı okumak.

Bunun için telefonlarda ayrı bir donanım var: Neural Engine. Görevi tam da bu hafta gördüğümüz matris çarpımı ve evrişimi çok hızlı ve az enerjiyle yapmak.
→ b12`;
  H['10.19'] = R`Şimdi gerçek bir ağı baştan sona boyut boyut izleyeceğiz. MNIST el yazısı rakamlar: 28 × 28 gri resimler, 10 sınıf.

Mimari: iki kez (evrişim + pooling), sonra flatten, tam bağlı katman ve softmax. Her adımda boyutun nasıl değiştiğini formülle hesaplayacağız. Bu hesap sınavın en olası sorusu.
→ b12`;
  H['10.20'] = R`Giriş 28 × 28 × 1. Sondaki 1 kanal sayısı; resim gri olduğu için tek kanal var. Renkli olsaydı 28 × 28 × 3 olurdu.
→ b12`;
  H['10.21'] = R`32 tane 3 × 3 filtre, adım 1, dolgu yok. Formül: (28 − 3 + 0) / 1 + 1 = 26. Her filtre bir öznitelik haritası ürettiği için derinlik filtre sayısına eşit olur: 26 × 26 × 32.

Dikkat: derinliği giriş kanalı değil **filtre sayısı** belirler. ReLU boyutu değiştirmez.
→ b12`;
  H['10.22'] = R`2 × 2 max pooling, adım 2: (26 − 2) / 2 + 1 = 13. Pooling derinliğe dokunmaz, her kanala ayrı uygulanır: 13 × 13 × 32. Kısacası 2 × 2 ve adım 2'lik pooling genişliği yarıya indirir.
→ b12`;
  H['10.23'] = R`İkinci evrişim: 64 filtre, 3 × 3. (13 − 3) / 1 + 1 = 11, derinlik 64: 11 × 11 × 64.

Burada her filtre aslında 3 × 3 × 32 boyutunda, çünkü gelen bloğun 32 kanalının hepsine birden bakıyor.
→ b12`;
  H['10.24'] = R`(11 − 2) / 2 = 4,5. Ondalıklı çıkınca **aşağı yuvarlıyoruz**: 4, artı 1, sonuç 5. Formüldeki köşeli parantez (taban fonksiyonu) bunu söylüyor. Çıktı 5 × 5 × 64.

Sınavda tek sayıda boyutla pooling sorarsam bu yuvarlamaya dikkat edin; en sık yapılan hata 6 yazmak.
→ b12`;
  H['10.25'] = R`Flatten: 5 × 5 × 64 = 1600 sayıyı tek sıraya diziyoruz. Bu 1600 sayı resmin "özellik özeti". 64 nöronlu tam bağlı katman bunları birleştirip yorumlar.
→ b12`;
  H['10.26'] = R`Son katmanda 10 nöron var, her rakam için bir tane. Ham skorlar softmax'tan geçip olasılık olur. Model "%98 ihtimalle 7" der ve en büyük olasılığın indeksini, yani 7'yi döndürür.

Toplam yol: 28 × 28 × 1 → 26 × 26 × 32 → 13 × 13 × 32 → 11 × 11 × 64 → 5 × 5 × 64 → 1600 → 64 → 10.
→ b12`;
  H['10.27'] = R`Laboratuvarda bu ağı Keras ile kuruyoruz. {{model.summary()}} her katmanın çıktı boyutunu ve parametre sayısını tablo olarak verir; bizim elle hesapladığımız boyutların aynısını orada göreceksiniz.
→ b12`;
})();
