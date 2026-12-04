# FEN-Tool

[English](README.md) | **Čeština** | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [日本語](README.ja.md) | [Polski](README.pl.md) | [Português (Brasil)](README.pt-BR.md) | [Português (Portugal)](README.pt-PT.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md)

<p align="center">
<a href="https://www.buymeacoffee.com/mutsuntsai" target="_blank"><img width="235" height="50" src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=☕&slug=mutsuntsai&button_colour=6f431f&font_colour=ffffff&font_family=Lato&outline_colour=ffffff&coffee_colour=FFDD00" /></a>
</p>

Toto je rychlý online nástroj pro úpravu zápisu FEN (Forsyth-Edwards Notation) v šachu,
navržený speciálně s ohledem na potřeby komunity šachové kompozice.

## 💡 Jak používat

Kameny jednoduše přetáhněte ze šablony a rozestavte je na šachovnici,
nebo po dvojitém kliknutí na pole ručně zadejte syntaxi FFEN (viz níže).
Možnosti a nástroje by měly být většinou srozumitelné samy o sobě.

FEN Tool si také můžete nainstalovat do svého zařízení jako samostatnou aplikaci!
Stačí otevřít stránku v Chrome (na jiných zařízeních než iPhone), Edge (na počítačích) nebo Safari (na iPhonu)
a nainstalovat ji pomocí funkce prohlížeče „Instalovat aplikaci“ (nebo „Přidat na plochu“).

<br>

## ♟️ Notace

Tento nástroj podporuje celou syntaxi [Fairy FEN](https://www.janko.at/Retros/d.htm) (autor: Joost de Heer). Stručné shrnutí:

- `-` na začátku označuje neutrální kámen (např. `-k`).
- `*` + číslo označuje otočení (např. `*2Q`). Lze kombinovat s neutrálním kamenem (např. `-*3b`).
  **Tip: Na počítači můžete kameny otáčet přímo kolečkem myši. Na mobilních zařízeních místo toho udělejte malé otočné gesto prsty.**
- `'` + jeden znak nebo `''` (to jsou dva apostrofy, ne uvozovky) + dva znaky označují text (např. `'A`, `''12`). Lze kombinovat s otočením (např. `*1'A`).\
  V této syntaxi můžete použít dokonce i emoji (např. `'🦆` nebo `'👨‍👩‍👧‍👦`; složená emoji se rozpoznají jako jeden znak).  \
  Stojí za zmínku, že v syntaxi FFEN nelze zapsat samotný znak `'`.\
  **Tip: Do pole můžete přímo zadat text o 1 nebo 2 znacích; pokud neodpovídá existující syntaxi, automaticky se převede na syntaxi FFEN.**
- Lze použít čtyři značky definované ve FFEN: `c` (kruh), `x` (křížek), `s` (čtverec) a `t` (trojúhelník).\
  Pokud je zapnutá volba „Používat S pro jezdce“, používáme pro značku čtverce kvůli jednoznačnosti místo toho `g` (z německého slova „geviert“).\
  Podporujeme také dvě další značky: `a` (hvězdička) a `d` (kámen dámy).
- Podporována je i syntaxe vlastních rozměrů šachovnice. Například `4/4/4/4` představuje prázdnou šachovnici 4 x 4.

Můžete také zadávat pohádkovou notaci používanou v [YACPDB](https://www.yacpdb.org/), například `(!b2)` znamená totéž co `-*2b`.

<br>

## 🛠️ Další nástroje

### Popeye

Tento nástroj integruje [Popeye](https://github.com/thomas-maeder/popeye),
jeden z nejvýkonnějších a nejoblíbenějších řešičů šachových úloh.
Stačí zadat popis úlohy do vstupního pole
(Forsythův zápis aktuální pozice se doplní automaticky, pokud není uveden) a stisknout `Spustit`!
Další informace: [Dokumentace Popeye](https://github.com/thomas-maeder/popeye/blob/master/py-engl.txt).
Po dokončení výpočtu si můžete řešení také přehrát.

Tipy:
1. Imitátory jsou ve výchozím nastavení znázorněny neutrálním kruhem (`-c`).
Pokud je máte na šachovnici, do vstupu se automaticky přidá odpovídající příkaz `condition`.
2. Klávesami vlevo/vpravo (nebo A/D) se můžete rychle pohybovat v historii tahů.

Za sdílení poznatků o Popeye děkujeme: [Dmitri Turevski](https://github.com/dturevski).

### Stockfish

Tento nástroj integruje [Stockfish.js](https://github.com/nmrugg/stockfish.js)
založený na nejnovější verzi (v16) enginu [Stockfish](https://github.com/official-stockfish/Stockfish),
jednoho z nejsilnějších enginů pro ortodoxní šach. Kvůli velikosti modelu
se moduly Stockfish při první návštěvě nestahují předem,
ale po stažení zůstanou trvale uloženy v mezipaměti.

Když je zapnutý „Režim studie“, pozice se posuzuje jako studie
a nástroj se snaží najít nejdelší jednoznačnou posloupnost řešení proti nejlepší obraně.

### Syzygy

Díky [Syzygy API](https://github.com/lichess-org/lila-tablebase)
dokáže FEN Tool zcela vyhodnotit všechny studie s nejvýše 7 kameny.
Stejně jako režim studie u Stockfishe pokračuje i v hledání jednoznačných odpovědí bílého
na „nejlepší“ obrany černého.

### Režim hry

Tento nástroj umožňuje hrát na sestavené šachovnici a zaznamenávat tahy.
Podporován je pouze ortodoxní šach.
K dispozici jsou tři režimy:

1. Normální: pro úlohy na přímý mat a pomocný mat.
2. Povolit vynechání tahu: například pro úlohy na sériový pomocný mat.
3. Retro: hra pozpátku, používá se v úlohách na retrográdní analýzu.

### PDB

Úlohu z PDB můžete načíst podle jejího čísla ID
nebo ji vyhledat podle pozice (pohádkové kameny nejsou při hledání podporovány).
Nástroj také umí vygenerovat syntaxi zadání pozice pro PDB (s podporou pohádkových kamenů),
kterou můžete použít při přidávání nebo úpravě úlohy v PDB.

### YACPDB

Podobá se nástroji PDB a navíc umí kopírovat FEN ve stylu YACPDB.
Upozorňujeme, že otočení není v syntaxi zadání pozice podporováno.

### BBS

Tento nástroj je určen pro tchajwanská fóra BBS, jako je PTT, proto se zobrazuje pouze na Tchaj-wanu.
Generuje barevný text pro BBS (s poznámkami v tradiční čínštině),
který lze přímo vložit do příspěvků.

<br>

## 🖼️ Sdílení obrázků

Obrázky vytvořené tímto nástrojem můžete sdílet několika způsoby:

- Na mobilních zařízeních můžete tlačítkem `Sdílet obrázek` rychle sdílet obrázek do jiných aplikací.\
  Poznámka: Firefox pro Android nepodporuje přímé sdílení obrázků,
  a v takovém případě se místo toho sdílí URL obrázku.
- Na počítačích můžete obrázek zkopírovat tlačítkem `Kopírovat obrázek` a vložit ho do jiných aplikací.
- Tlačítkem `Vytvořit URL obrázku` můžete také vytvořit URL, které obrázek představuje.\
  Tuto službu v současnosti poskytuje [imgBB](https://imgbb.com/).

<br>

## 🖥️ API

Chcete-li vytvořené obrázky přidat na své webové stránky, můžete samozřejmě použít tlačítko `Vytvořit URL obrázku`.
Tento přístup má však několik nevýhod:
1. Každý obrázek zvyšuje datový provoz při návštěvě vašeho webu,
   takže se návštěvníkům stránky načítají pomaleji.
2. Protože vytvořená URL závisí na službě třetí strany,
   není zaručeno, že budou fungovat navždy.
3. Takto lze vytvořit jen pevný obrázek, který se nepřizpůsobuje
   hustotě pixelů ani nastavení písma zařízení uživatele.

Doporučenějším způsobem je použít některé z našich API.
Tento nástroj ukládá všechny prostředky do mezipaměti pomocí service workeru,
takže jakmile ho uživatel jednou načte, naše API běží velmi rychle
a pro návštěvníky nevzniká žádný další datový provoz.
A protože je nástroj hostován na GitHub Pages, pravděpodobně vydrží
mnohem déle než většina jiných služeb. Navíc se vytvořený obrázek
automaticky přizpůsobí hustotě pixelů a písmu zařízení pro nejlepší kvalitu.
A konečně se vytvořené obrázky aktualizují spolu s nástrojem,
pokud nástroj kvalitu obrázků v budoucnu vylepší.

Nabízíme dva různé režimy.

### Režim vložení

Pokud chcete na stránku jen rychle přidat jeden nebo dva obrázky, je režim vložení pro vás.
Stačí na stránku přidat `<iframe>`, například takto:
```html
<iframe src="https://mutsuntsai.github.io/fen-tool/gen/?fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR" style="border:none;width:354px;height:354px"></iframe>
```
Tento kód můžete vygenerovat tlačítkem `Kopírovat HTML kód pro vložení`.

### Režim SDK

Pokud potřebujete na svůj web přidat mnoho obrázků,
z jakéhokoli důvodu nechcete používat `<iframe>`
nebo potřebujete obrázek dynamicky měnit,
je pro vás režim SDK. Chcete-li ho použít,
nejprve přidejte na svou webovou stránku náš skript SDK, například takto:

```html
<script src="https://mutsuntsai.github.io/fen-tool/sdk.js"
	data-size="26" data-set="alpha" data-bg="gray"></script>
```

Můžete ho umístit kamkoli, ale nejlépe do části `<head>`.
Atributy `data-` v tomto příkladu ukazují, jak se nastavují globální možnosti šachovnice.
Podrobnostmi se nemusíte zabývat,
protože tlačítko `Kopírovat značku script pro SDK` ji vygeneruje podle vašeho nastavení
(kromě vzoru šachovnice a vlastních rozměrů, které z praktických důvodů zahrnuty nejsou).

#### Možnosti šachovnice

| Atribut | Popis |
|---|---|
| `data-size` | Velikost pole v pixelech (výchozí: 26) |
| `data-set` | Název sady figur (např. `alpha`, `merida`) |
| `data-bg` | Barva pozadí (např. `gray`, `brown`) |
| `data-pattern` | Vzor šachovnice |
| `data-border` | Styl okraje |
| `data-black-white` | Černobílý režim (zapíná se samotnou přítomností atributu) |
| `data-coordinates` | Zobrazit souřadnice (zapíná se samotnou přítomností atributu) |
| `data-sn` | Používat S pro jezdce (zapíná se samotnou přítomností atributu) |

Pak už stačí napsat něco takového:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR">
```

Pokud má `<img>` atribut `fen`, náš SDK ho rozpozná a automaticky převede na skutečný obrázek. K `<img>` můžete také přidat atributy `data-` a přepsat tak globální možnosti, například:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"
	data-size="32" data-pattern="inverted">
```

Skvělé na režimu SDK je, že umožňuje obrázek dynamicky ovládat pomocí JavaScriptu. Například:

```js
const img = document.getElementById("myImg");
img.setAttribute("fen", "8/8/8/8/8/8/8/8"); // Assign a new FEN
img.dataset.size = 38; // Change option
```

A obrázek se automaticky aktualizuje. Prvky `<img>` můžete také dynamicky přidávat nebo odebírat a vše prostě funguje.

Vnitřní mechanismus našeho SDK je také kompatibilní s většinou front-endových frameworků. Například s [Vue.js](https://vuejs.org/) můžete udělat toto:

```html
<img v-if="shouldShowBoard" :fen="myFEN" :data-size="mySize">
```

<br>

## 🖥️ API pro přehrávání Popeye (experimentální)

Pokud chcete na svou webovou stránku vložit interaktivní přehrávání řešení z Popeye,
můžete použít naše API pro přehrávání Popeye. Poskytuje dvě webové komponenty (Web Components):
`<popeye-board>` pro šachovnici a `<popeye-solution>` pro interaktivní panel řešení.
Jsou navrženy jako dva samostatné prvky, abyste měli plnou kontrolu nad jejich rozvržením a umístěním,
a velikost i vzhled každé komponenty můžete nezávisle upravit pomocí CSS.

### Rychlý start

Nejprve přidejte na stránku skript:

```html
<!-- data- attributes are global settings -->
<script src="https://mutsuntsai.github.io/fen-tool/popeye.js"
    data-size="26" data-set="alpha"></script>
```

Poté použijte obě komponenty společně:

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

### Kopírovat značky API

Na panelu nástroje Popeye v hlavní aplikaci můžete po spuštění řešení tlačítkem `Kopírovat značky API`
zkopírovat do schránky hotový HTML kód pro `<popeye-board>` a `<popeye-solution>`.
Vygenerovaný kód obsahuje vaše aktuální nastavení šachovnice a mapování kamenů,
takže ho můžete přímo vložit do své webové stránky.

### `<popeye-board>`

Tato komponenta vykresluje plátno (canvas) se šachovnicí.
Podporuje stejné možnosti šachovnice `data-` jako režim SDK (viz [Možnosti šachovnice](#možnosti-šachovnice) výše).
Lze je nastavit globálně ve značce `<script>` nebo lokálně u každého prvku `<popeye-board>`.

### `<popeye-solution>`

Tato komponenta zpracuje výstup Popeye a zobrazí ho jako interaktivní kroky, na které lze klikat.
Atributem `for` ji propojíte s prvkem `<popeye-board>` podle jeho `id`.

Očekává dva potomky `<script type="text/plain">`:

- `<script type="text/plain" data-input>`: vstup Popeye (popis úlohy).
- `<script type="text/plain" data-output>`: nezpracovaný výstup Popeye (text řešení).

Použití `<script type="text/plain">` místo `<template>` zajistí, že formátovače HTML zachovají
odsazení mezerami (které je pro výstup Popeye podstatné).

#### Atributy

| Atribut | Popis |
|---|---|
| `for` | **Povinný.** `id` propojeného prvku `<popeye-board>`. |
| `data-piece-map` | Vlastní mapování pohádkových kamenů jako dvojice `KEY=VALUE` oddělené čárkami (např. `*2Q=G,C=I`). |

#### Navigace

Komponenta `<popeye-board>` obsahuje pod šachovnicí navigační tlačítka (první, předchozí, další, poslední).
Když je panel řešení aktivní, můžete také používat klávesové zkratky:

| Klávesa | Akce |
|---|---|
| Vlevo / Nahoru | Předchozí krok |
| Vpravo / Dolů | Další krok |
| Home | První krok |
| End | Poslední krok |


<br>

## ⚜️ Autoři sad figur

- Autorem sady `1Echecs` je Christian Poisson.
- Autorem sady `Alpha` je Eric Bentzen.
- Autorem sady `Good Companion` je David L. Brown.
- Autorem sady `Kilfiger` je James Kilfiger [The Difficult Type](http://james.kilfiger.googlepages.com/).\
  Původní název písma je prostě „Chess“. Pro tuto aplikaci mírně upraveno.
- Autorem sady `Merida` je Armando Hernandez Marroquin.
- Autorem sady [`MPChess`](https://github.com/chupinmaxime/mpchess) je Maxime Chupin. Pro tuto aplikaci mírně upraveno.
- Autorem sady [`Skak`](https://github.com/lehoff/skak) je Piet Tutelaers, upravil ji Torben Hoffmann.


## Pokyny k sestavení

K sestavení a spuštění projektu budete potřebovat:
- [Node.js](https://nodejs.org/)
- [PNPM](https://pnpm.io/) (doporučeno místo NPM) a poté v adresáři projektu spusťte: `pnpm install`.

Projekt pak spustíte takto:

```bash
pnpm start
```

Tím se projekt sestaví a spustí se vývojový server.

Chcete-li projekt sestavit a spustit produkční server, spusťte:

```bash
pnpm build
pnpm preview
```
