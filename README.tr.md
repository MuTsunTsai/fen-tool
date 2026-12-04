# FEN-Tool

[English](README.md) | [Čeština](README.cs.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [日本語](README.ja.md) | [Polski](README.pl.md) | [Português (Brasil)](README.pt-BR.md) | [Português (Portugal)](README.pt-PT.md) | [Русский](README.ru.md) | **Türkçe**

<p align="center">
<a href="https://www.buymeacoffee.com/mutsuntsai" target="_blank"><img width="235" height="50" src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=☕&slug=mutsuntsai&button_colour=6f431f&font_colour=ffffff&font_family=Lato&outline_colour=ffffff&coffee_colour=FFDD00" /></a>
</p>

Bu, satrançta FEN (Forsyth-Edwards Notation) düzenlemek için hızlı bir çevrim içi araçtır;
özellikle satranç kompozisyonu topluluğunun ihtiyaçları göz önünde bulundurularak tasarlanmıştır.

## 💡 Nasıl kullanılır

Taşları şablondan sürükleyip bırakarak tahtaya yerleştirin
ya da karelere çift tıklayarak FFEN sözdizimini (aşağıya bakın) elle girin.
Seçenekler ve araçlar büyük ölçüde kendini açıklar niteliktedir.

FEN Tool'u cihazınıza bağımsız bir uygulama olarak da yükleyebilirsiniz!
Siteyi Chrome (iPhone dışındaki cihazlarda), Edge (masaüstünde) veya Safari (iPhone'da) ile ziyaret edin
ve yüklemek için tarayıcınızın "Uygulamayı yükle" (veya "Ana ekrana ekle") işlevini kullanın.

<br>

## ♟️ Gösterim

Bu araç, [Fairy FEN](https://www.janko.at/Retros/d.htm) sözdiziminin (Joost de Heer tarafından geliştirilmiştir) tamamını destekler. Kısa bir özet:

- Nötr taşları belirtmek için başa `-` koyun (ör. `-k`).
- Döndürmeyi belirtmek için `*` + sayı kullanın (ör. `*2Q`). Nötr taşla birlikte de kullanılabilir (ör. `-*3b`).
  **İpucu: Masaüstünde taşları doğrudan döndürmek için taşların üzerinde fare tekerleğini kullanın. Mobil cihazlarda ise parmaklarınızla küçük bir döndürme hareketi yapın.**
- Metni belirtmek için `'` + tek karakter ya da `''` (bu, çift tırnak değil iki tek tırnaktır) + iki karakter kullanın (ör. `'A`, `''12`). Döndürmeyle birlikte de kullanılabilir (ör. `*1'A`).\
  Bu sözdizimiyle emoji bile kullanabilirsiniz (ör. `'🦆` veya `'👨‍👩‍👧‍👦`; birleşik emoji karakterleri tek karakter olarak tanınır).  \
  Şunu da belirtmek gerekir: FFEN sözdizimiyle `'` karakterinin kendisini yazmak mümkün değildir.\
  **İpucu: Bir kareye doğrudan 1 veya 2 karakterlik metin girebilirsiniz; mevcut sözdizimiyle eşleşmezse otomatik olarak FFEN sözdizimine dönüştürülür.**
- FFEN'de tanımlanan dört işaret kullanılabilir: `c` (daire), `x` (çarpı), `s` (kare) ve `t` (üçgen).\
  "At için S kullan" seçeneği açıksa, belirsizliği önlemek için kare işareti olarak bunun yerine `g` (Almanca "geviert" sözcüğünden) kullanılır.\
  Ayrıca iki ek işareti de destekliyoruz: `a` (yıldız) ve `d` (dama taşı).
- Özel tahta boyutu sözdizimi desteklenir. Örneğin `4/4/4/4`, boş bir 4 x 4 tahtayı temsil eder.

[YACPDB](https://www.yacpdb.org/) tarafından kullanılan peri gösterimini de girebilirsiniz; örneğin `(!b2)`, `-*2b` ile aynı anlama gelir.

<br>

## 🛠️ Ek araçlar

### Popeye

Bu araç, en güçlü ve en popüler satranç problemi çözücülerinden biri olan
[Popeye](https://github.com/thomas-maeder/popeye)'ı entegre eder.
Problem tanımını giriş kutusuna yazın
(verilmezse mevcut tahtanın Forsyth gösterimi otomatik olarak eklenir) ve `Çalıştır` düğmesine basın!
Daha fazlası için [Popeye belgeleri](https://github.com/thomas-maeder/popeye/blob/master/py-engl.txt) sayfasına bakın.
Hesaplama tamamlandıktan sonra çözümleri yeniden oynatabilirsiniz de.

İpuçları:
1. Taklitçiler (imitator) varsayılan olarak nötr daire (`-c`) ile gösterilir.
Tahtada bunlar varsa, ilgili `condition` komutu girdinize otomatik olarak eklenir.
2. Hamle geçmişinde hızla gezinmek için sol/sağ tuşlarını (veya A/D tuşlarını) kullanabilirsiniz.

Popeye hakkındaki bilgi birikimini paylaştığı için [Dmitri Turevski](https://github.com/dturevski)'ye teşekkürler.

### Stockfish

Bu araç, en güçlü ortodoks satranç motorlarından biri olan [Stockfish](https://github.com/official-stockfish/Stockfish)'in
en son sürümüne (v16) dayanan [Stockfish.js](https://github.com/nmrugg/stockfish.js)'i entegre eder.
Model boyutu nedeniyle
Stockfish modülleri ilk ziyarette önceden indirilmez,
ancak bir kez indirildikten sonra kalıcı olarak önbelleğe alınır.

"Etüt modu" etkinleştirildiğinde konum bir etüt problemi olarak ele alınır
ve en iyi savunmalara karşı en uzun tek çözüm dizisi bulunmaya çalışılır.

### Syzygy

[Syzygy API](https://github.com/lichess-org/lila-tablebase) sayesinde
FEN Tool, en fazla 7 taşlı tüm etütleri eksiksiz olarak çözümleyebilir.
Stockfish etüt modunda olduğu gibi, Siyah'ın "en iyi" savunmalarına karşı
Beyaz'ın tek yanıtlarını aramaya da devam eder.

### Oyun modu

Bu araç, kurduğunuz tahtada oynamanıza ve hamleleri kaydetmenize olanak tanır.
Yalnızca ortodoks satranç desteklenmektedir.
Üç farklı mod vardır:

1. Normal: doğrudan mat ve yardımlı mat problemlerinde kullanılabilir.
2. Pas hamlesine izin ver: örneğin seri yardımlı mat problemlerinde kullanılabilir.
3. Retro: geriye doğru oynama; retro analiz problemlerinde kullanılır.

### PDB

Bir PDB problemini numarasıyla getirebilir
veya konumu kullanarak problem arayabilirsiniz (aramada peri taşları desteklenmez).
Ayrıca PDB'de problem eklerken veya düzenlerken kullanılabilecek
PDB tahta düzenleme sözdizimini (peri taşı desteğiyle) de oluşturabilir.

### YACPDB

Bu, PDB aracına benzer; ek olarak YACPDB tarzı FEN kopyalama özelliği sunar.
Tahta düzenleme sözdiziminde döndürmenin desteklenmediğini unutmayın.

### BBS

Bu araç PTT gibi Tayvan BBS forumları içindir, bu nedenle yalnızca Tayvan'da gösterilir.
Gönderilere doğrudan yapıştırılabilen renkli BBS metni
(Geleneksel Çince açıklamalarla) oluşturur.

<br>

## 🖼️ Resim paylaşma

Bu aracın oluşturduğu resimleri paylaşmanın birkaç yolu vardır:

- Mobil cihazlarda, diğer uygulamalarla hızlıca paylaşmak için `Resmi paylaş` düğmesini kullanabilirsiniz.\
  Not: Android için Firefox resimlerin doğrudan paylaşılmasını desteklemez;
  bu durumda bunun yerine resim URL'si paylaşılır.
- Masaüstünde `Resmi kopyala` düğmesiyle resmi kopyalayıp diğer uygulamalara yapıştırabilirsiniz.
- `Resim URL'si oluştur` düğmesiyle resmi temsil eden bir URL de oluşturabilirsiniz.\
  Bu hizmet şu anda [imgBB](https://imgbb.com/) tarafından sağlanmaktadır.

<br>

## 🖥️ API

Oluşturulan resimleri web sayfalarınıza eklemek için elbette `Resim URL'si oluştur` düğmesini kullanabilirsiniz.
Ancak bu yaklaşımın birkaç dezavantajı vardır:
1. Ziyaretçiler web sitenizi ziyaret ettiğinde her resim ek indirme trafiğine yol açar
   ve gezinme deneyimlerini yavaşlatır.
2. Oluşturulan URL'ler üçüncü taraf bir hizmete dayandığından,
   bunların sonsuza kadar kalıcı olacağının garantisi yoktur.
3. Bu yöntem yalnızca sabit bir resim oluşturabilir; resim, kullanıcının cihazının
   piksel oranına veya yazı tipi ayarlarına uyum sağlamaz.

Daha çok önerilen yaklaşım, API'lerimizden birini kullanmaktır.
Bu araç tüm varlıkları önbelleğe almak için service worker kullanır;
bu nedenle kullanıcı aracı bir kez yükledikten sonra API'lerimiz çok hızlı çalışır
ve ziyaretçiler için ek bir trafik oluşmaz.
Ayrıca bu araç GitHub Pages üzerinde barındırıldığından, büyük olasılıkla
diğer pek çok hizmetten çok daha uzun süre ayakta kalacaktır. Üstelik oluşturulan resim,
en iyi kalite için cihazın piksel oranına ve yazı tipine otomatik olarak uyum sağlar.
Son olarak, araç resim kalitesinde herhangi bir iyileştirme yaparsa
oluşturulan resim de araçla birlikte güncellenir.

İki farklı mod sunuyoruz.

### Gömme modu

Sayfanıza yalnızca bir iki resmi hızlıca eklemek istiyorsanız gömme modu tam size göre.
Bunu, sayfanıza aşağıdaki gibi bir `<iframe>` ekleyerek kullanabilirsiniz:
```html
<iframe src="https://mutsuntsai.github.io/fen-tool/gen/?fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR" style="border:none;width:354px;height:354px"></iframe>
```
Bu kod `Gömme HTML kodunu kopyala` düğmesiyle oluşturulabilir.

### SDK modu

Sitenize çok sayıda resim eklemeniz gerekiyorsa,
herhangi bir nedenle `<iframe>` kullanmak istemiyorsanız
ya da resmi dinamik olarak değiştirmeniz gerekebilecekse,
SDK modu tam size göre. Kullanmak için
önce SDK betiğimizi web sayfanıza aşağıdaki gibi ekleyin:

```html
<script src="https://mutsuntsai.github.io/fen-tool/sdk.js"
	data-size="26" data-set="alpha" data-bg="gray"></script>
```

Bu etiket herhangi bir yere konabilir, ancak tercihen `<head>` bölümüne konmalıdır.
Bu örnekteki `data-` öznitelikleri, genel tahta seçeneklerinin nasıl atanacağı konusunda size fikir verir.
Ayrıntılar için endişelenmenize gerek yok;
`SDK script etiketini kopyala` düğmemiz bunu ayarlarınıza göre oluşturmanıza yardımcı olur
(pratik nedenlerle dahil edilmeyen tahta deseni ve özel boyutlar hariç).

#### Tahta seçenekleri

| Öznitelik | Açıklama |
|---|---|
| `data-size` | Piksel cinsinden kare boyutu (varsayılan: 26) |
| `data-set` | Taş takımı adı (ör. `alpha`, `merida`) |
| `data-bg` | Arka plan rengi (ör. `gray`, `brown`) |
| `data-pattern` | Tahta deseni |
| `data-border` | Kenarlık deseni |
| `data-black-white` | Siyah/beyaz nötr taş (varlığı etkinleştirir) |
| `data-coordinates` | Koordinat etiketlerini göster (varlığı etkinleştirir) |
| `data-sn` | At için S kullan (varlığı etkinleştirir) |

Ardından tek yapmanız gereken şuna benzer bir şey:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR">
```

`<img>` üzerinde `fen` özniteliği olduğu sürece SDK'mız bunu algılar ve otomatik olarak gerçek resme dönüştürür. Genel seçenekleri geçersiz kılmak için `<img>` öğesine `data-` öznitelikleri de ekleyebilirsiniz, örneğin:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"
	data-size="32" data-pattern="inverted">
```

SDK modunun güzel yanlarından biri, resmi JavaScript ile dinamik olarak kontrol etmenize olanak tanımasıdır. Örneğin:

```js
const img = document.getElementById("myImg");
img.setAttribute("fen", "8/8/8/8/8/8/8/8"); // Assign a new FEN
img.dataset.size = 38; // Change option
```

Resim de otomatik olarak güncellenir. `<img>` öğelerini dinamik olarak ekleyip kaldırabilirsiniz; her şey sorunsuz çalışır.

SDK'mızın kullandığı iç mekanizma çoğu ön uç çatısıyla da uyumludur. Örneğin [Vue.js](https://vuejs.org/) ile şunu yapabilirsiniz:

```html
<img v-if="shouldShowBoard" :fen="myFEN" :data-size="mySize">
```

<br>

## 🖥️ Popeye Oynatma API'si (Deneysel)

Web sayfanıza etkileşimli Popeye çözüm oynatımı yerleştirmek istiyorsanız
Popeye Oynatma API'mizi kullanabilirsiniz. İki Web Component sağlar:
satranç tahtası için `<popeye-board>` ve etkileşimli çözüm paneli için `<popeye-solution>`.
Yerleşimleri ve konumlandırmaları üzerinde tam denetime sahip olmanız için iki ayrı öğe olarak tasarlanmışlardır;
her bileşenin boyutunu ve görünümünü CSS ile birbirinden bağımsız olarak özelleştirebilirsiniz.

### Hızlı başlangıç

Önce betiği sayfanıza ekleyin:

```html
<!-- data- attributes are global settings -->
<script src="https://mutsuntsai.github.io/fen-tool/popeye.js"
    data-size="26" data-set="alpha"></script>
```

Ardından iki bileşeni birlikte kullanın:

```html
<!-- data- attributes are local settings -->
<popeye-board id="demo" data-bg="gray"></popeye-board>
<popeye-solution for="demo">
    <script type="text/plain" data-input>
        pieces white kf5 qd1
        pieces black ke8
        stipulation #2
        opti vari
    </script>
    <script type="text/plain" data-output>
        1.Kf5-f6 ! zugzwang.
            1...Ke8-f8
                2.Qd1-d8 #
    </script>
</popeye-solution>
```

### API etiketlerini kopyala

Ana uygulamanın Popeye araç panelinde bir çözümü çalıştırdıktan sonra `API etiketlerini kopyala` düğmesini kullanarak
`<popeye-board>` ve `<popeye-solution>` için kullanıma hazır HTML kodunu panonuza kopyalayabilirsiniz.
Oluşturulan kod mevcut tahta ayarlarınızı ve taş eşlemelerinizi içerir;
böylece kodu doğrudan web sayfanıza yapıştırabilirsiniz.

### `<popeye-board>`

Bu bileşen satranç tahtası tuvalini çizer.
SDK moduyla aynı `data-` tahta seçeneklerini destekler (yukarıdaki [Tahta seçenekleri](#tahta-seçenekleri) bölümüne bakın).
Bunlar `<script>` etiketinde genel olarak veya her `<popeye-board>` öğesinde yerel olarak ayarlanabilir.

### `<popeye-solution>`

Bu bileşen Popeye çıktısını ayrıştırır ve etkileşimli, tıklanabilir adımlar olarak görüntüler.
Bileşeni `id` değeri üzerinden bir `<popeye-board>` öğesine bağlamak için `for` özniteliğini kullanın.

İki `<script type="text/plain">` alt öğesi bekler:

- `<script type="text/plain" data-input>`: Popeye girdisi (problem tanımı).
- `<script type="text/plain" data-output>`: ham Popeye çıktısı (çözüm metni).

`<template>` yerine `<script type="text/plain">` kullanmak, boşluk girintilerinin
(Popeye çıktısında anlam taşır) HTML biçimlendiricileri tarafından korunmasını sağlar.

#### Öznitelikler

| Öznitelik | Açıklama |
|---|---|
| `for` | **Zorunlu.** Bağlı `<popeye-board>` öğesinin `id` değeri. |
| `data-piece-map` | Virgülle ayrılmış `KEY=VALUE` çiftleri biçiminde özel peri taşı eşlemesi (ör. `*2Q=G,C=I`). |

#### Gezinme

`<popeye-board>` bileşeni, tahtanın altında gezinme düğmeleri (ilk, önceki, sonraki, son) içerir.
Çözüm paneli odaktayken klavye kısayollarını da kullanabilirsiniz:

| Tuş | İşlem |
|---|---|
| Sol / Yukarı | Önceki adım |
| Sağ / Aşağı | Sonraki adım |
| Home | İlk adım |
| End | Son adım |


<br>

## ⚜️ Taş takımı tasarımcıları

- `1Echecs`, Christian Poisson tarafından tasarlanmıştır.
- `Alpha`, Eric Bentzen tarafından tasarlanmıştır.
- `Good Companion`, David L. Brown tarafından tasarlanmıştır.
- `Kilfiger`, James Kilfiger [The Difficult Type](http://james.kilfiger.googlepages.com/) tarafından tasarlanmıştır.\
  Yazı tipinin orijinal adı yalnızca "Chess"tir. Bu uygulama için biraz değiştirilmiştir.
- `Merida`, Armando Hernandez Marroquin tarafından tasarlanmıştır.
- [`MPChess`](https://github.com/chupinmaxime/mpchess), Maxime Chupin tarafından tasarlanmıştır. Bu uygulama için biraz değiştirilmiştir.
- [`Skak`](https://github.com/lehoff/skak), Piet Tutelaers tarafından tasarlanmış ve Torben Hoffmann tarafından değiştirilmiştir.


## Derleme talimatları

Bu projeyi derleyip çalıştırmak için şunlara ihtiyacınız olacak:
- [Node.js](https://nodejs.org/)
- [PNPM](https://pnpm.io/) (NPM yerine önerilir); ardından proje klasöründe şunu çalıştırın: `pnpm install`.

Ardından projeyi şu şekilde çalıştırabilirsiniz:

```bash
pnpm start
```

Bu, projeyi derler ve geliştirme sunucusunu başlatır.

Sürüm (release) sunucusunu derleyip başlatmak için şunu çalıştırın:

```bash
pnpm build
pnpm preview
```
