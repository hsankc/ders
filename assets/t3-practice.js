window.T3Practice=(function(){
  'use strict';
  const cards=[
    ['Kendini bir dakikada tanıtır mısın?', 'Ben Hasan, Alanyalıyım. ÇOMÜ Bilgisayar Mühendisliği 4. sınıf öğrencisiyim. SoleilSky’da yaklaşık 250 kişinin eğitimine asistan olarak katkı verdim. İki dönem Havacılık Kulübü başkanlığı yaptım. Binary Health’te modeli eğittim. Bu deneyimleri Deneyap’ta öğrenciyle birlikte üretmeye taşımak istiyorum.'],
    ['Neden Eğitmen-Mentör Bursu?', 'Bir öğrencinin ilk kez kendi tahminini sınamasını önemsiyorum. Deneyap’ta küçük ekiplerin simülasyonda bir ayarı seçip sonucunu tartıştığı uygulamalar yapmak istiyorum.'],
    ['Zorlanan öğrenciye nasıl yaklaşırsın?', 'Önce hangi adımda takıldığını dinlerim. Görevi küçültür, bir kez gösterir ve benzerini kendisinin denemesini isterim. Geri bildirimimi bir sonraki adımı gösterecek kadar somut tutarım.'],
    ['Bir öğrenci güvenlik kuralını ihlal etti. İlk adımın?', 'Uygulamayı durdurur, alanı güvenli hâle getirir ve sorumluya haber veririm. Risk giderildikten sonra kuralın nedenini konuşur, öğrenciye güvenli adımı tekrar anlatma fırsatı veririm.'],
    ['Eğitmenlik deneyimini sayılarla anlat.', 'SoleilSky’da İHA-0/1 eğitimlerinde teorik derslere, uygulamalı uçuşa ve uçuş güvenliğine asistan olarak destek verdim. Yaklaşık 250 kişinin eğitimine katkı sundum.'],
    ['Kulüp liderliğinden bir örnek verir misin?', 'Ekim 2024 ile Temmuz 2026 arasında 1000+ üyeli ÇOMÜ Havacılık Kulübü’nde iki dönem başkanlık yaptım. iWOAW Pembe Kağıt Uçak çalışmasında proje koordinatörüydüm. 800 kağıt uçakla dünya birinciliği elde ettik.'],
    ['Binary Health’i STAR ile anlat.', 'TEKNOFEST 2026 Sağlıkta Yapay Zekâ yarışmasına Binary Health ekibiyle katıldım. Modelin eğitiminden sorumluydum. Takımın modelini ben eğittim. Finale kaldık ve 16. olduk.'],
    ['Başarısızlık veya iyileştirme sorusunu nasıl ele alırsın?', 'Bir denemeyi değerlendirirken hedefimi ve gözlediğim farkı açıklarım. Örneğin eğitim başarısı yüksekse bağımsız sonuçlara da bakarım. Sonraki denemede yalnızca bir değişken seçerek etkisini ölçerim.'],
    ['Ekip içinde fikir ayrılığı olursa?', 'Önce ortak hedefi yazdırırım. Her iki önerinin hangi varsayıma dayandığını sorarım. Küçük bir karşılaştırma deneyi belirler, sonucunu birlikte yorumlar ve sorumlulukları netleştiririm.'],
    ['Teknik bir ayrıntıyı hatırlamıyorsan?', 'Şu anda emin olduğum kısmı ve sınırımı söylerim. Kart özelliğiyse modelin veri sayfasına bakar, güvenli küçük bir örnekle sonucu gösteririm.'],
    ['Kaç hackathona katıldın?', '10+ hackathona katıldım. Örneğin Constella ile Stellar Hackathon İstanbul’da, NeuralAir v1 ile Monad Blitz İzmir’de ikinci olduk.'],
    ['Bize sormak istediğin bir şey var mı?', 'Öğrencilerin atölye boyunca gelişimini nasıl takip ediyorsunuz? Yeni mentörlerin ders planlarına geri bildirim aldığı bir süreç var mı?']
  ].concat(window.T3.modules.filter(m=>m.id!=='mulakat').map(m=>[m.title+' konusunu kendi deneyimine bağlayabilir misin?',m.say]));
  function mount(root){
    const pick=s=>root.querySelector(s);
    root.innerHTML='<div class="practice-head"><h2>Söz sende</h2><span class="label" data-count></span></div>'+
      '<label class="t3-check"><input type="checkbox" data-review> Yalnızca tekrar işaretliler</label>'+
      '<div data-deck><button type="button" class="flash" aria-pressed="false"><small></small><span></span><em></em></button>'+
      '<div class="t3-actions"><button class="btn" data-again>↻ Tekrar</button><button class="btn primary" data-know>✓ Biliyorum</button></div>'+
      '<div class="t3-actions"><button class="btn" data-random>Rastgele soru</button><button class="btn" data-next>Sonraki →</button></div>'+
      '<label>Kart seç<input type="range" min="1" value="1" data-deck-slider></label></div>'+
      '<p data-empty hidden>Tekrar listende kart kalmadı. Tüm sorulara dönmek için filtreyi kapat.</p>'+
      '<div class="timer"><output>01:00</output><button class="btn primary" data-start>60 sn başlat</button><button class="btn" data-stop>Sıfırla</button></div>'+
      '<p role="status" data-card-status></p><label>STAR notların<textarea rows="4" placeholder="Durum · Görev · Eylem · Sonuç"></textarea></label><p data-notes-status role="status"></p>'+
      '<p class="muted">Sesli yanıtını kendin değerlendir. Mikrofon kaydı yapılmaz. Notların ve kart seçimlerin bu tarayıcıda tutulur.</p>';
    const rev=pick('[data-review]'),flip=pick('.flash'),status=pick('[data-card-status]'),out=pick('output'),start=pick('[data-start]'),slider=pick('[data-deck-slider]'),notes=pick('textarea');
    let marked={},id=0,face=0,timer=null,end=0,ms=60000;
    try{
      const old=JSON.parse(localStorage.getItem('t3.cards.v1'));
      if(old && typeof old==='object')marked=old;
      notes.value=localStorage.getItem('t3.star.v1')||'';
    }catch{status.textContent='Depolama kullanılamıyor. Bu oturumda çalışabilirsin.';}
    notes.oninput=()=>{
      try{localStorage.setItem('t3.star.v1',notes.value);pick('[data-notes-status]').textContent='Not kaydedildi.';}
      catch{pick('[data-notes-status]').textContent='Not saklanamadı. Metni kopyalayabilirsin.';}
    };
    const pool=()=>cards.map((_,i)=>i).filter(i=>!rev.checked||marked[i]==='again');
    function stop(){
      clearInterval(timer);timer=null;
      start.textContent=ms>0 && ms<60000?'Sürdür':'60 sn başlat';
    }
    function reset(){ms=60000;stop();out.textContent='01:00';}
    function tick(){
      ms=Math.max(0,end-Date.now());
      const sec=Math.ceil(ms/1000);
      out.textContent=sec===60?'01:00':'00:'+String(sec).padStart(2,'0');
      if(!ms){stop();status.textContent='Süre doldu. Kendi katkını ve sonucu açıkça söyledin mi?';}
    }
    start.onclick=()=>{
      if(timer){tick();stop();return;}
      if(!ms)ms=60000;
      status.textContent='';end=Date.now()+ms;start.textContent='Duraklat';
      timer=setInterval(tick,200);tick();
    };
    pick('[data-stop]').onclick=()=>{reset();status.textContent='';};
    window.addEventListener('hashchange',reset);
    function paint(){
      flip.setAttribute('aria-pressed',String(!!face));
      flip.querySelector('small').textContent=face?'Örnek yanıt':'Mülakat sorusu';
      flip.querySelector('span').textContent=cards[id][face];
      flip.querySelector('em').textContent=face?'↺ Soruyu göster':'↺ Kartı çevir';
    }
    function show(next){
      const ids=pool();
      reset();face=0;status.textContent='';
      if(ids.length)id=ids.includes(next)?next:ids[0];
      const tally=cards.filter((_,i)=>marked[i]==='again').length,known=cards.filter((_,i)=>marked[i]==='know').length;
      pick('[data-count]').textContent=known+' bilinen · '+tally+' tekrar';
      pick('[data-empty]').hidden=!!ids.length;pick('[data-deck]').hidden=!ids.length;
      slider.max=Math.max(1,ids.length);slider.value=ids.indexOf(id)+1;
      if(!ids.length)return;
      pick('[data-random]').disabled=ids.length<2;
      pick('[data-next]').disabled=ids.length<2;
      pick('[data-again]').setAttribute('aria-pressed',String(marked[id]==='again'));
      pick('[data-know]').setAttribute('aria-pressed',String(marked[id]==='know'));
      paint();
    }
    function advance(mark){
      const ids=pool(),next=ids[(ids.indexOf(id)+1)%ids.length];
      if(mark){
        marked[id]=mark;
        try{localStorage.setItem('t3.cards.v1',JSON.stringify(marked));}
        catch{pick('[data-notes-status]').textContent='Kart seçimleri bu oturumda kalır.';}
      }
      show(next);
      if(mark)status.textContent=mark==='know'?'Biliyorum olarak işaretledin.':'Tekrar listene aldın.';
    }
    rev.onchange=()=>show(id);
    slider.oninput=()=>show(pool()[slider.value-1]);
    flip.onclick=()=>{face=1-face;paint();};
    pick('[data-again]').onclick=()=>advance('again');
    pick('[data-know]').onclick=()=>advance('know');
    pick('[data-next]').onclick=()=>advance();
    pick('[data-random]').onclick=()=>{
      const choices=pool().filter(i=>i!==id);
      show(choices[Math.floor(Math.random()*choices.length)]);
    };
    show(0);
  }
  return {mount,cards};
})();
