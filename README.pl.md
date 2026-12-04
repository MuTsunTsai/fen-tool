# FEN-Tool

[English](README.md) | [Čeština](README.cs.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [日本語](README.ja.md) | **Polski** | [Português (Brasil)](README.pt-BR.md) | [Português (Portugal)](README.pt-PT.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md)

<p align="center">
<a href="https://www.buymeacoffee.com/mutsuntsai" target="_blank"><img width="235" height="50" src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=☕&slug=mutsuntsai&button_colour=6f431f&font_colour=ffffff&font_family=Lato&outline_colour=ffffff&coffee_colour=FFDD00" /></a>
</p>

To szybkie narzędzie online do edycji zapisu FEN (Forsyth-Edwards Notation) w szachach,
zaprojektowane specjalnie z myślą o potrzebach środowiska kompozycji szachowej.

## 💡 Jak używać

Po prostu przeciągaj bierki z szablonu, aby ustawić je na szachownicy,
albo wpisz ręcznie składnię FFEN (zob. niżej), klikając dwukrotnie pole.
Opcje i narzędzia powinny być w większości zrozumiałe same przez się.

FEN Tool możesz też zainstalować na swoim urządzeniu jako samodzielną aplikację!
Wystarczy otworzyć stronę w Chrome (na urządzeniach innych niż iPhone), Edge (na komputerach) lub Safari (na iPhonie)
i użyć funkcji przeglądarki „Zainstaluj aplikację” (lub „Dodaj do ekranu głównego”).

<br>

## ♟️ Notacja

Narzędzie obsługuje całą składnię [Fairy FEN](https://www.janko.at/Retros/d.htm) (autor: Joost de Heer). Krótkie podsumowanie:

- `-` na początku oznacza figurę neutralną (np. `-k`).
- `*` + liczba oznacza obrót (np. `*2Q`). Można łączyć z figurą neutralną (np. `-*3b`).
  **Wskazówka: na komputerze możesz obracać bierki bezpośrednio kółkiem myszy. Na urządzeniach mobilnych wykonaj zamiast tego niewielki gest obrotu palcami.**
- `'` + jeden znak lub `''` (to dwa apostrofy, a nie cudzysłów) + dwa znaki oznaczają tekst (np. `'A`, `''12`). Można łączyć z obrotem (np. `*1'A`).\
  W tej składni możesz używać nawet emoji (np. `'🦆` lub `'👨‍👩‍👧‍👦`; złożone emoji są rozpoznawane jako jeden znak).  \
  Warto wspomnieć, że w składni FFEN nie da się wpisać samego znaku `'`.\
  **Wskazówka: możesz wpisać w pole bezpośrednio tekst z 1 lub 2 znaków – jeśli nie pasuje do istniejącej składni, zostanie automatycznie zamieniony na składnię FFEN.**
- Można używać czterech znaczników zdefiniowanych w FFEN: `c` (okrąg), `x` (krzyżyk), `s` (kwadrat) i `t` (trójkąt).\
  Zauważ, że gdy włączona jest opcja „Używaj S dla skoczka”, to aby uniknąć niejednoznaczności, dla znacznika kwadratu używamy `g` (od niemieckiego słowa „geviert”).\
  Obsługujemy też dwa dodatkowe znaczniki: `a` (gwiazdka) i `d` (pionek warcabowy).
- Obsługiwana jest składnia niestandardowych wymiarów szachownicy. Na przykład `4/4/4/4` oznacza pustą szachownicę 4 x 4.

Możesz też wpisywać notację bajkową używaną przez [YACPDB](https://www.yacpdb.org/), na przykład `(!b2)` oznacza to samo co `-*2b`.

<br>

## 🛠️ Dodatkowe narzędzia

### Popeye

Narzędzie integruje [Popeye](https://github.com/thomas-maeder/popeye),
jeden z najpotężniejszych i najpopularniejszych programów do rozwiązywania zadań szachowych.
Wystarczy wpisać opis zadania w polu wejściowym
(zapis Forsytha bieżącej pozycji zostanie dodany automatycznie, jeśli go nie podano) i nacisnąć `Uruchom`!
Więcej informacji: [Dokumentacja Popeye](https://github.com/thomas-maeder/popeye/blob/master/py-engl.txt).
Po zakończeniu obliczeń możesz też odtworzyć rozwiązania.

Wskazówki:
1. Imitatory są domyślnie przedstawiane jako neutralny okrąg (`-c`).
Jeśli są na szachownicy, odpowiednie polecenie `condition` zostanie automatycznie dodane do danych wejściowych.
2. Klawiszami strzałek w lewo/w prawo (lub A/D) możesz szybko poruszać się po historii posunięć.

Podziękowania dla [Dmitri Turevski](https://github.com/dturevski) za podzielenie się wiedzą o Popeye.

### Stockfish

Narzędzie integruje [Stockfish.js](https://github.com/nmrugg/stockfish.js),
oparty na najnowszej wersji (v16) [Stockfish](https://github.com/official-stockfish/Stockfish),
jednego z najsilniejszych silników szachów ortodoksyjnych. Ze względu na rozmiar modelu
moduły Stockfish nie są pobierane z góry przy pierwszej wizycie,
ale po pobraniu zostają na stałe zapisane w pamięci podręcznej.

Gdy włączony jest „Tryb studium”, pozycja jest traktowana jako studium
i narzędzie próbuje znaleźć najdłuższą jednoznaczną sekwencję rozwiązania przy najlepszej obronie.

### Syzygy

Dzięki [Syzygy API](https://github.com/lichess-org/lila-tablebase)
FEN Tool potrafi w pełni rozstrzygnąć wszystkie studia z maksymalnie 7 bierkami.
Podobnie jak tryb studium w Stockfish, szuka też dalej jednoznacznych odpowiedzi białych
na „najlepsze” obrony czarnych.

### Tryb gry

To narzędzie pozwala grać na ustawionej szachownicy i zapisywać posunięcia.
Obsługiwane są tylko szachy ortodoksyjne.
Dostępne są trzy tryby:

1. Normalny: do zadań na mata wprost i mata pomocniczego.
2. Zezwalaj na pominięcie posunięcia: na przykład do zadań na seryjnego mata pomocniczego.
3. Retro: gra wstecz, używana w zadaniach na analizę retrogradną.

### PDB

Możesz pobrać zadanie z PDB według jego numeru ID
lub wyszukać zadanie według pozycji (figury bajkowe nie są obsługiwane w wyszukiwaniu).
Narzędzie potrafi też wygenerować składnię zapisu pozycji dla PDB (z obsługą figur bajkowych),
której można użyć przy dodawaniu lub edycji zadania w PDB.

### YACPDB

Działa podobnie jak narzędzie PDB, a dodatkowo pozwala kopiować FEN w stylu YACPDB.
Zauważ, że obrót nie jest obsługiwany w składni zapisu pozycji.

### BBS

To narzędzie jest przeznaczone dla tajwańskich forów BBS, takich jak PTT, dlatego jest widoczne tylko na Tajwanie.
Generuje kolorowy tekst BBS (z adnotacjami w chińskim tradycyjnym),
który można wkleić bezpośrednio do postów.

<br>

## 🖼️ Udostępnianie obrazów

Obrazy wygenerowane przez to narzędzie możesz udostępniać na kilka sposobów:

- Na urządzeniach mobilnych przycisk `Udostępnij obraz` pozwala szybko udostępnić obraz w innych aplikacjach.\
  Uwaga: Firefox na Androida nie obsługuje bezpośredniego udostępniania obrazów,
  więc w takim przypadku zamiast obrazu udostępniany jest jego URL.
- Na komputerach możesz skopiować obraz przyciskiem `Kopiuj obraz` i wkleić go w innych aplikacjach.
- Możesz też wygenerować URL wskazujący na obraz przyciskiem `Utwórz URL obrazu`.\
  Tę usługę zapewnia obecnie [imgBB](https://imgbb.com/).

<br>

## 🖥️ API

Aby dodać wygenerowane obrazy do swoich stron, możesz oczywiście użyć przycisku `Utwórz URL obrazu`.
To podejście ma jednak kilka wad:
1. Każdy obraz zwiększa ruch sieciowy przy odwiedzinach Twojej strony,
   przez co przeglądanie jest dla odwiedzających wolniejsze.
2. Ponieważ wygenerowane adresy URL zależą od usługi zewnętrznej,
   nie ma gwarancji, że będą działać zawsze.
3. W ten sposób można wygenerować tylko stały obraz, który nie dostosowuje się do
   gęstości pikseli ani ustawień czcionek urządzenia użytkownika.

Bardziej zalecane jest użycie jednego z naszych API.
Narzędzie zapisuje wszystkie zasoby w pamięci podręcznej za pomocą service workera,
więc gdy użytkownik raz je wczyta, nasze API działają bardzo szybko
i nie generują dla odwiedzających żadnego dodatkowego ruchu.
A ponieważ narzędzie jest hostowane na GitHub Pages, prawdopodobnie przetrwa
znacznie dłużej niż większość innych usług. Ponadto wygenerowany obraz
automatycznie dostosowuje się do gęstości pikseli i czcionek urządzenia, zapewniając najlepszą jakość.
Wreszcie, wygenerowane obrazy są aktualizowane razem z narzędziem,
jeśli poprawi ono jakość obrazów.

Udostępniamy dwa tryby.

### Tryb osadzania

Jeśli chcesz tylko szybko dodać do strony jeden lub dwa obrazy, tryb osadzania jest dla Ciebie.
Wystarczy dodać do strony `<iframe>`, na przykład tak:
```html
<iframe src="https://mutsuntsai.github.io/fen-tool/gen/?fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR" style="border:none;width:354px;height:354px"></iframe>
```
Ten kod możesz wygenerować przyciskiem `Kopiuj kod HTML do osadzenia`.

### Tryb SDK

Jeśli musisz dodać do swojej strony wiele obrazów,
z jakiegoś powodu nie chcesz używać `<iframe>`
albo potrzebujesz dynamicznie zmieniać obraz,
tryb SDK jest dla Ciebie. Aby z niego skorzystać,
najpierw dodaj do swojej strony nasz skrypt SDK, na przykład tak:

```html
<script src="https://mutsuntsai.github.io/fen-tool/sdk.js"
	data-size="26" data-set="alpha" data-bg="gray"></script>
```

Można go umieścić w dowolnym miejscu, ale najlepiej w sekcji `<head>`.
Atrybuty `data-` w tym przykładzie pokazują, jak ustawia się globalne opcje szachownicy.
Nie musisz przejmować się szczegółami,
bo przycisk `Kopiuj znacznik script SDK` wygeneruje go na podstawie Twoich ustawień
(z wyjątkiem wzoru szachownicy i niestandardowych wymiarów, które ze względów praktycznych są pomijane).

#### Opcje szachownicy

| Atrybut | Opis |
|---|---|
| `data-size` | Rozmiar pola w pikselach (domyślnie: 26) |
| `data-set` | Nazwa kompletu bierek (np. `alpha`, `merida`) |
| `data-bg` | Kolor tła (np. `gray`, `brown`) |
| `data-pattern` | Wzór szachownicy |
| `data-border` | Styl obramowania |
| `data-black-white` | Tryb czarno-biały (włączany samą obecnością atrybutu) |
| `data-coordinates` | Pokazuj współrzędne (włączane samą obecnością atrybutu) |
| `data-sn` | Używaj S dla skoczka (włączane samą obecnością atrybutu) |

Potem wystarczy napisać coś takiego:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR">
```

Jeśli `<img>` ma atrybut `fen`, nasz SDK go wykryje i automatycznie zamieni na właściwy obraz. Możesz też dodać do `<img>` atrybuty `data-`, aby nadpisać opcje globalne, na przykład:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"
	data-size="32" data-pattern="inverted">
```

Świetną cechą trybu SDK jest to, że pozwala dynamicznie sterować obrazem za pomocą JavaScriptu. Na przykład:

```js
const img = document.getElementById("myImg");
img.setAttribute("fen", "8/8/8/8/8/8/8/8"); // Assign a new FEN
img.dataset.size = 38; // Change option
```

A obraz zaktualizuje się automatycznie. Możesz też dynamicznie dodawać lub usuwać elementy `<img>` – wszystko po prostu działa.

Wewnętrzny mechanizm naszego SDK jest też zgodny z większością frameworków front-endowych. Na przykład w [Vue.js](https://vuejs.org/) możesz zrobić tak:

```html
<img v-if="shouldShowBoard" :fen="myFEN" :data-size="mySize">
```

<br>

## 🖥️ API odtwarzania Popeye (eksperymentalne)

Jeśli chcesz osadzić na swojej stronie interaktywne odtwarzanie rozwiązań Popeye,
możesz użyć naszego API odtwarzania Popeye. Udostępnia ono dwa komponenty sieciowe (Web Components):
`<popeye-board>` dla szachownicy i `<popeye-solution>` dla interaktywnego panelu rozwiązania.
To dwa osobne elementy, dzięki czemu masz pełną kontrolę nad ich układem i położeniem,
a rozmiar i wygląd każdego z nich możesz niezależnie dostosować za pomocą CSS.

### Szybki start

Najpierw dodaj skrypt do swojej strony:

```html
<!-- data- attributes are global settings -->
<script src="https://mutsuntsai.github.io/fen-tool/popeye.js"
    data-size="26" data-set="alpha"></script>
```

Następnie użyj obu komponentów razem:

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

### Kopiuj znaczniki API

W panelu narzędzia Popeye w głównej aplikacji, po uruchomieniu rozwiązywania, możesz użyć przycisku `Kopiuj znaczniki API`,
aby skopiować do schowka gotowy kod HTML dla `<popeye-board>` i `<popeye-solution>`.
Wygenerowany kod zawiera Twoje bieżące ustawienia szachownicy i mapowanie figur,
więc możesz go wkleić bezpośrednio do swojej strony.

### `<popeye-board>`

Ten komponent renderuje kanwę (canvas) z szachownicą.
Obsługuje te same opcje szachownicy `data-` co tryb SDK (zob. [Opcje szachownicy](#opcje-szachownicy) powyżej).
Można je ustawić globalnie w znaczniku `<script>` lub lokalnie w każdym elemencie `<popeye-board>`.

### `<popeye-solution>`

Ten komponent analizuje dane wyjściowe Popeye i wyświetla je jako interaktywne, klikalne kroki.
Atrybutem `for` powiąż go z elementem `<popeye-board>` przez jego `id`.

Oczekuje dwóch elementów potomnych `<script type="text/plain">`:

- `<script type="text/plain" data-input>`: dane wejściowe Popeye (opis zadania).
- `<script type="text/plain" data-output>`: surowe dane wyjściowe Popeye (tekst rozwiązania).

Użycie `<script type="text/plain">` zamiast `<template>` sprawia, że wcięcia z białych znaków
(istotne w danych wyjściowych Popeye) nie zostaną zmienione przez formatery HTML.

#### Atrybuty

| Atrybut | Opis |
|---|---|
| `for` | **Wymagany.** `id` powiązanego elementu `<popeye-board>`. |
| `data-piece-map` | Własne mapowanie figur bajkowych w postaci par `KEY=VALUE` oddzielonych przecinkami (np. `*2Q=G,C=I`). |

#### Nawigacja

Komponent `<popeye-board>` zawiera pod szachownicą przyciski nawigacji (pierwszy, poprzedni, następny, ostatni).
Gdy panel rozwiązania jest aktywny, możesz też używać skrótów klawiszowych:

| Klawisz | Działanie |
|---|---|
| W lewo / W górę | Poprzedni krok |
| W prawo / W dół | Następny krok |
| Home | Pierwszy krok |
| End | Ostatni krok |


<br>

## ⚜️ Autorzy kompletów bierek

- `1Echecs` zaprojektował Christian Poisson.
- `Alpha` zaprojektował Eric Bentzen.
- `Good Companion` zaprojektował David L. Brown.
- `Kilfiger` zaprojektował James Kilfiger [The Difficult Type](http://james.kilfiger.googlepages.com/).\
  Oryginalna nazwa fontu to po prostu „Chess”. Na potrzeby tej aplikacji nieco zmodyfikowany.
- `Merida` zaprojektował Armando Hernandez Marroquin.
- [`MPChess`](https://github.com/chupinmaxime/mpchess) zaprojektował Maxime Chupin. Na potrzeby tej aplikacji nieco zmodyfikowany.
- [`Skak`](https://github.com/lehoff/skak) zaprojektował Piet Tutelaers, a zmodyfikował Torben Hoffmann.


## Instrukcje budowania

Aby zbudować i uruchomić ten projekt, potrzebujesz:
- [Node.js](https://nodejs.org/)
- [PNPM](https://pnpm.io/) (zalecany zamiast NPM), a następnie wykonaj w folderze projektu: `pnpm install`.

Następnie możesz uruchomić projekt w ten sposób:

```bash
pnpm start
```

To zbuduje projekt i uruchomi serwer deweloperski.

Aby zbudować projekt i uruchomić serwer wersji produkcyjnej, wykonaj:

```bash
pnpm build
pnpm preview
```
