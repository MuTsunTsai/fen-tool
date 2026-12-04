# FEN-Tool

[English](README.md) | [Čeština](README.cs.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | **Italiano** | [日本語](README.ja.md) | [Polski](README.pl.md) | [Português (Brasil)](README.pt-BR.md) | [Português (Portugal)](README.pt-PT.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md)

<p align="center">
<a href="https://www.buymeacoffee.com/mutsuntsai" target="_blank"><img width="235" height="50" src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=☕&slug=mutsuntsai&button_colour=6f431f&font_colour=ffffff&font_family=Lato&outline_colour=ffffff&coffee_colour=FFDD00" /></a>
</p>

Questo è un rapido strumento online per modificare la notazione FEN (Forsyth-Edwards Notation) negli scacchi,
pensato appositamente per le esigenze della comunità della composizione scacchistica.

## 💡 Come si usa

Trascina semplicemente i pezzi dal modello per disporli sulla scacchiera,
oppure inserisci manualmente la sintassi FFEN (vedi sotto) facendo doppio clic sulle case.
Opzioni e strumenti dovrebbero essere per lo più autoesplicativi.

Puoi anche installare FEN Tool come app autonoma sul tuo dispositivo!
Basta aprire il sito con Chrome (su dispositivi diversi dall’iPhone), Edge (su desktop) o Safari (su iPhone)
e usare la funzione “Installa app” (o “Aggiungi a schermata Home”) del browser per installarlo.

<br>

## ♟️ Notazione

Questo strumento supporta tutta la sintassi [Fairy FEN](https://www.janko.at/Retros/d.htm) (di Joost de Heer). Un breve riepilogo:

- Un `-` davanti indica un pezzo neutro (ad es. `-k`).
- `*` + numero indica una rotazione (ad es. `*2Q`). Si può combinare con i pezzi neutri (ad es. `-*3b`).
  **Suggerimento: su desktop, usa la rotella del mouse sui pezzi per ruotarli direttamente. Sui dispositivi mobili, fai invece un piccolo gesto di rotazione con le dita.**
- `'` + un carattere oppure `''` (sono due apici singoli, non un doppio apice) + due caratteri indicano un testo (ad es. `'A`, `''12`). Si può combinare con la rotazione (ad es. `*1'A`).\
  Con questa sintassi puoi usare persino le emoji (ad es. `'🦆` o `'👨‍👩‍👧‍👦`; le emoji composte vengono riconosciute come un unico carattere).  \
  Vale la pena ricordare che con la sintassi FFEN non è possibile digitare il carattere `'` stesso.\
  **Suggerimento: puoi inserire direttamente in una casa un testo di 1 o 2 caratteri, che verrà convertito automaticamente nella sintassi FFEN se non corrisponde a una sintassi esistente.**
- Si possono usare i quattro marcatori definiti in FFEN: `c` (cerchio), `x` (croce), `s` (quadrato) e `t` (triangolo).\
  Nota che se l’opzione “Usa S per il cavallo” è attiva, per evitare ambiguità usiamo invece `g` (dalla parola tedesca “Geviert”) per il marcatore quadrato.\
  Supportiamo inoltre due marcatori aggiuntivi: `a` (asterisco) e `d` (pedina della dama).
- È supportata la sintassi per le dimensioni personalizzate della scacchiera. Per esempio, `4/4/4/4` rappresenta una scacchiera vuota 4 x 4.

Puoi anche inserire la notazione eterodossa usata da [YACPDB](https://www.yacpdb.org/); per esempio, `(!b2)` equivale a `-*2b`.

<br>

## 🛠️ Strumenti aggiuntivi

### Popeye

Questo strumento integra [Popeye](https://github.com/thomas-maeder/popeye),
uno dei risolutori di problemi di scacchi più potenti e diffusi.
Inserisci semplicemente la descrizione del problema nella casella di input
(la notazione Forsyth della scacchiera attuale viene aggiunta automaticamente se manca) e premi `Esegui`!
Per maggiori dettagli consulta la [documentazione di Popeye](https://github.com/thomas-maeder/popeye/blob/master/py-engl.txt).
Al termine del calcolo puoi anche riprodurre le soluzioni.

Suggerimenti:
1. Gli imitatori sono rappresentati per impostazione predefinita da un cerchio neutro (`-c`).
Se ce ne sono sulla scacchiera, il comando `condition` corrispondente viene aggiunto automaticamente al tuo input.
2. Puoi usare i tasti freccia sinistra/destra (o i tasti A/D) per scorrere rapidamente la cronologia delle mosse.

Grazie a [Dmitri Turevski](https://github.com/dturevski) per aver condiviso le sue conoscenze su Popeye.

### Stockfish

Questo strumento integra [Stockfish.js](https://github.com/nmrugg/stockfish.js),
basato sull’ultima versione (v16) di [Stockfish](https://github.com/official-stockfish/Stockfish),
uno dei motori scacchistici ortodossi più forti. A causa delle dimensioni del modello,
i moduli di Stockfish non vengono scaricati in anticipo alla prima visita,
ma una volta scaricati restano nella cache per sempre.

Quando la “Modalità studio” è attiva, la posizione viene trattata come uno studio
e lo strumento cerca la sequenza risolutiva unica più lunga contro le migliori difese.

### Syzygy

Grazie all’[API Syzygy](https://github.com/lichess-org/lila-tablebase),
FEN Tool è in grado di determinare completamente tutti gli studi con al massimo 7 pezzi.
Come la modalità studio di Stockfish, continua inoltre a cercare le risposte uniche del Bianco
alle difese “migliori” del Nero.

### Modalità gioco

Questo strumento ti permette di giocare sulla posizione impostata e di registrare le mosse.
Sono supportati solo gli scacchi ortodossi.
Sono disponibili tre modalità:

1. Normale: per i problemi di matto diretto e di aiutomatto.
2. Consenti la mossa nulla: utile per esempio negli aiutomatti in serie.
3. Retro: si gioca all’indietro, per i problemi di analisi retrograda.

### PDB

Puoi recuperare un problema della PDB tramite il suo numero ID,
oppure cercare un problema in base alla posizione (i pezzi eterodossi non sono supportati nella ricerca).
Lo strumento può anche generare la sintassi di inserimento posizione della PDB (con supporto per i pezzi eterodossi),
da usare quando si aggiunge o si modifica un problema nella PDB.

### YACPDB

È simile allo strumento PDB, con in più la possibilità di copiare la FEN in stile YACPDB.
Nota che la rotazione non è supportata nella sintassi di inserimento posizione.

### BBS

Questo strumento è pensato per i forum BBS di Taiwan come PTT, perciò viene mostrato solo a Taiwan.
Genera testo BBS colorato (con annotazioni in cinese tradizionale)
che si può incollare direttamente nei post.

<br>

## 🖼️ Condividere le immagini

Ci sono diversi modi per condividere le immagini generate da questo strumento:

- Sui dispositivi mobili puoi usare il pulsante `Condividi immagine` per condividere rapidamente con altre app.\
  Nota: Firefox per Android non supporta la condivisione diretta delle immagini,
  e in tal caso viene condiviso invece l’URL dell’immagine.
- Su desktop puoi copiare l’immagine con il pulsante `Copia immagine` e incollarla in altre app.
- Puoi anche generare un URL che rappresenta l’immagine con il pulsante `Crea URL immagine`.\
  Questo servizio è attualmente fornito da [imgBB](https://imgbb.com/).

<br>

## 🖥️ API

Per aggiungere le immagini generate alle tue pagine web puoi ovviamente usare il pulsante `Crea URL immagine`.
Questo approccio presenta però alcuni svantaggi:
1. Ogni immagine genera traffico di download aggiuntivo quando i visitatori aprono il tuo sito,
   rendendo la navigazione più lenta.
2. Poiché gli URL generati si basano su un servizio di terze parti,
   non c’è alcuna garanzia che durino per sempre.
3. Si può generare solo un’immagine fissa, che non si adatta al rapporto di pixel
   né alle impostazioni dei caratteri del dispositivo dell’utente.

L’approccio consigliato è usare una delle nostre API.
Questo strumento usa un service worker per memorizzare in cache tutte le risorse,
quindi, una volta che l’utente ha caricato un’istanza, le nostre API funzionano molto velocemente
e non c’è alcun traffico aggiuntivo per i visitatori.
Inoltre, dato che lo strumento è ospitato su GitHub Pages, probabilmente durerà
molto più a lungo della maggior parte degli altri servizi. In più, l’immagine generata si
adatta automaticamente al rapporto di pixel e ai caratteri del dispositivo, per la migliore qualità possibile.
Infine, l’immagine generata viene aggiornata insieme allo strumento,
qualora lo strumento migliori la qualità delle immagini.

Offriamo due modalità diverse.

### Modalità incorporamento

Se vuoi solo aggiungere rapidamente una o due immagini alla tua pagina, la modalità incorporamento fa per te.
Puoi usarla aggiungendo alla pagina un `<iframe>` come questo:
```html
<iframe src="https://mutsuntsai.github.io/fen-tool/gen/?fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR" style="border:none;width:354px;height:354px"></iframe>
```
Il codice può essere generato con il pulsante `Copia codice HTML da incorporare`.

### Modalità SDK

Se devi aggiungere molte immagini al tuo sito,
se per qualche motivo non vuoi usare un `<iframe>`
o se devi modificare l’immagine dinamicamente,
la modalità SDK fa per te. Per usarla,
aggiungi prima il nostro script SDK alla tua pagina web, così:

```html
<script src="https://mutsuntsai.github.io/fen-tool/sdk.js"
	data-size="26" data-set="alpha" data-bg="gray"></script>
```

Puoi inserirlo ovunque, ma preferibilmente nella sezione `<head>`. 
Gli attributi `data-` in questo esempio mostrano come impostare le opzioni globali della scacchiera.
Non devi preoccuparti dei dettagli,
perché il nostro pulsante `Copia tag script SDK` lo genera per te in base alle tue impostazioni
(tranne il motivo della scacchiera e le dimensioni personalizzate, esclusi per motivi pratici).

#### Opzioni della scacchiera

| Attributo | Descrizione |
|---|---|
| `data-size` | Dimensione delle case in pixel (predefinito: 26) |
| `data-set` | Nome del set di pezzi (ad es. `alpha`, `merida`) |
| `data-bg` | Colore di sfondo (ad es. `gray`, `brown`) |
| `data-pattern` | Motivo scacchiera |
| `data-border` | Motivo bordo |
| `data-black-white` | Pezzi neutri bianconeri (attivo se presente) |
| `data-coordinates` | Mostra le coordinate (attivo se presente) |
| `data-sn` | Usa S per il cavallo (attivo se presente) |

Dopodiché basta scrivere qualcosa del genere:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR">
```

Se un `<img>` ha l’attributo `fen`, il nostro SDK lo rileva e lo converte automaticamente nell’immagine vera e propria. Puoi anche aggiungere attributi `data-` all’`<img>` per sovrascrivere le opzioni globali, per esempio:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"
	data-size="32" data-pattern="inverted">
```

Un aspetto interessante della modalità SDK è che permette di controllare l’immagine dinamicamente con JavaScript. Per esempio:

```js
const img = document.getElementById("myImg");
img.setAttribute("fen", "8/8/8/8/8/8/8/8"); // Assign a new FEN
img.dataset.size = 38; // Change option
```

E l’immagine si aggiorna automaticamente. Puoi anche aggiungere o rimuovere dinamicamente elementi `<img>`: funziona e basta.

Il meccanismo interno del nostro SDK è compatibile anche con la maggior parte dei framework front-end. Per esempio, con [Vue.js](https://vuejs.org/) puoi fare così:

```html
<img v-if="shouldShowBoard" :fen="myFEN" :data-size="mySize">
```

<br>

## 🖥️ Popeye Playback API (sperimentale)

Se vuoi incorporare nella tua pagina web la riproduzione interattiva delle soluzioni di Popeye,
puoi usare la nostra Popeye Playback API. Fornisce due Web Component:
`<popeye-board>` per la scacchiera e `<popeye-solution>` per il pannello interattivo della soluzione.
Sono pensati come due elementi separati, così hai il pieno controllo sulla loro disposizione e posizione,
e puoi usare il CSS per personalizzare dimensioni e aspetto di ciascun componente in modo indipendente.

### Guida rapida

Per prima cosa, aggiungi lo script alla tua pagina:

```html
<!-- data- attributes are global settings -->
<script src="https://mutsuntsai.github.io/fen-tool/popeye.js"
    data-size="26" data-set="alpha"></script>
```

Poi usa insieme i due componenti:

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

### Copia tag API

Nel pannello dello strumento Popeye dell’app principale, dopo aver eseguito una soluzione, puoi usare il pulsante `Copia tag API`
per copiare negli appunti il codice HTML pronto all’uso per `<popeye-board>` e `<popeye-solution>`.
Il codice generato include le impostazioni attuali della scacchiera e la mappatura dei pezzi,
quindi puoi incollarlo direttamente nella tua pagina web.

### `<popeye-board>`

Questo componente disegna il canvas della scacchiera.
Supporta le stesse opzioni `data-` della scacchiera della modalità SDK (vedi [Opzioni della scacchiera](#opzioni-della-scacchiera) sopra).
Possono essere impostate globalmente sul tag `<script>` o localmente su ciascun elemento `<popeye-board>`.

### `<popeye-solution>`

Questo componente analizza l’output di Popeye e lo mostra come passaggi interattivi e cliccabili.
Usa l’attributo `for` per collegarlo a un `<popeye-board>` tramite il suo `id`.

Si aspetta due elementi figli `<script type="text/plain">`:

- `<script type="text/plain" data-input>`: l’input di Popeye (descrizione del problema).
- `<script type="text/plain" data-output>`: l’output grezzo di Popeye (testo della soluzione).

Usare `<script type="text/plain">` al posto di `<template>` garantisce che l’indentazione con spazi
(significativa per l’output di Popeye) venga preservata dai formattatori HTML.

#### Attributi

| Attributo | Descrizione |
|---|---|
| `for` | **Obbligatorio.** L’`id` del `<popeye-board>` collegato. |
| `data-piece-map` | Mappatura personalizzata dei pezzi eterodossi, come coppie `KEY=VALUE` separate da virgole (ad es. `*2Q=G,C=I`). |

#### Navigazione

Il componente `<popeye-board>` include i pulsanti di navigazione (primo, precedente, successivo, ultimo) sotto la scacchiera.
Quando il pannello della soluzione ha il focus, puoi usare anche le scorciatoie da tastiera:

| Tasto | Azione |
|---|---|
| Sinistra / Su | Passaggio precedente |
| Destra / Giù | Passaggio successivo |
| Home | Primo passaggio |
| Fine | Ultimo passaggio |


<br>

## ⚜️ Riconoscimenti per i set di pezzi

- `1Echecs` è stato disegnato da Christian Poisson.
- `Alpha` è stato disegnato da Eric Bentzen.
- `Good Companion` è stato disegnato da David L. Brown.
- `Kilfiger` è stato disegnato da James Kilfiger [The Difficult Type](http://james.kilfiger.googlepages.com/).\
  Il nome originale del font è semplicemente “Chess”. Leggermente modificato per questa app.
- `Merida` è stato disegnato da Armando Hernandez Marroquin.
- [`MPChess`](https://github.com/chupinmaxime/mpchess) è stato disegnato da Maxime Chupin. Leggermente modificato per questa app.
- [`Skak`](https://github.com/lehoff/skak) è stato disegnato da Piet Tutelaers e modificato da Torben Hoffmann.


## Istruzioni per la compilazione

Per compilare ed eseguire questo progetto ti servono:
- [Node.js](https://nodejs.org/)
- [PNPM](https://pnpm.io/) (consigliato rispetto a NPM); poi esegui nella cartella del progetto: `pnpm install`.

Poi puoi avviare il progetto così:

```bash
pnpm start
```

Questo compila il progetto e avvia il server di sviluppo.

Per compilare la versione di rilascio e avviare il relativo server, esegui:

```bash
pnpm build
pnpm preview
```
