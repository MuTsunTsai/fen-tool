# FEN-Tool

[English](README.md) | [Čeština](README.cs.md) | **Deutsch** | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [日本語](README.ja.md) | [Polski](README.pl.md) | [Português (Brasil)](README.pt-BR.md) | [Português (Portugal)](README.pt-PT.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md)

<p align="center">
<a href="https://www.buymeacoffee.com/mutsuntsai" target="_blank"><img width="235" height="50" src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=☕&slug=mutsuntsai&button_colour=6f431f&font_colour=ffffff&font_family=Lato&outline_colour=ffffff&coffee_colour=FFDD00" /></a>
</p>

Dies ist ein schnelles Online-Tool zum Bearbeiten von FEN (Forsyth-Edwards-Notation) im Schach,
das speziell auf die Bedürfnisse der Problemschach-Community zugeschnitten ist.

## 💡 Bedienung

Ziehen Sie die Figuren einfach per Drag-and-drop aus der Vorlage auf das Brett,
oder geben Sie per Doppelklick auf ein Feld manuell FFEN-Syntax ein (siehe unten).
Optionen und Werkzeuge sollten weitgehend selbsterklärend sein.

FEN Tool lässt sich auch als eigenständige App auf Ihrem Gerät installieren!
Öffnen Sie die Seite einfach in Chrome (auf allen Geräten außer dem iPhone), Edge (auf dem Desktop) oder Safari (auf dem iPhone)
und installieren Sie sie über die Browserfunktion „App installieren“ (bzw. „Zum Startbildschirm hinzufügen“).

<br>

## ♟️ Notation

Dieses Tool unterstützt die gesamte [Fairy FEN](https://www.janko.at/Retros/d.htm)-Syntax (von Joost de Heer). Eine kurze Übersicht:

- Ein vorangestelltes `-` kennzeichnet neutrale Steine (z. B. `-k`).
- `*` + Zahl kennzeichnet eine Drehung (z. B. `*2Q`). Lässt sich mit neutralen Steinen kombinieren (z. B. `-*3b`).
  **Tipp: Auf dem Desktop lassen sich die Figuren direkt mit dem Mausrad drehen. Auf Mobilgeräten genügt stattdessen eine kleine Drehgeste mit dem Finger.**
- `'` + ein Zeichen oder `''` (das sind zwei einfache Anführungszeichen, kein doppeltes) + zwei Zeichen kennzeichnet Text (z. B. `'A`, `''12`). Lässt sich mit einer Drehung kombinieren (z. B. `*1'A`).\
  Mit dieser Syntax lassen sich sogar Emojis verwenden (z. B. `'🦆` oder `'👨‍👩‍👧‍👦`; zusammengesetzte Emojis werden als ein Zeichen erkannt).  \
  Erwähnenswert ist, dass sich das Zeichen `'` selbst mit der FFEN-Syntax nicht eingeben lässt.\
  **Tipp: Text aus 1 oder 2 Zeichen kann direkt in ein Feld eingegeben werden; er wird automatisch in FFEN-Syntax umgewandelt, falls er keiner vorhandenen Syntax entspricht.**
- Die vier in FFEN definierten Markierungen sind verfügbar: `c` (Kreis), `x` (Kreuz), `s` (Quadrat) und `t` (Dreieck).\
  Ist die Option „S statt N für Springer“ aktiviert, wird zur Vermeidung von Mehrdeutigkeiten für die Quadrat-Markierung stattdessen `g` (von „Geviert“) verwendet.\
  Zusätzlich werden zwei weitere Markierungen unterstützt: `a` (Sternchen) und `d` (Damestein).
- Syntax für benutzerdefinierte Brettgrößen wird unterstützt. So steht zum Beispiel `4/4/4/4` für ein leeres 4 x 4-Brett.

Auch die von [YACPDB](https://www.yacpdb.org/) verwendete Märchenschach-Notation kann eingegeben werden; so bedeutet z. B. `(!b2)` dasselbe wie `-*2b`.

<br>

## 🛠️ Weitere Werkzeuge

### Popeye

Dieses Tool integriert [Popeye](https://github.com/thomas-maeder/popeye),
einen der leistungsfähigsten und beliebtesten Löser für Schachprobleme.
Geben Sie einfach die Aufgabenbeschreibung in das Eingabefeld ein
(die Forsyth-Notation des aktuellen Bretts wird automatisch ergänzt, falls sie fehlt) und klicken Sie auf `Starten`!
Weitere Informationen finden Sie in der [Popeye-Dokumentation](https://github.com/thomas-maeder/popeye/blob/master/py-engl.txt).
Nach Abschluss der Berechnung können Sie die Lösungen auch abspielen.

Tipps:
1. Imitatoren werden standardmäßig durch einen neutralen Kreis (`-c`) dargestellt.
Befinden sich solche auf dem Brett, wird der entsprechende `condition`-Befehl automatisch zur Eingabe hinzugefügt.
2. Mit den Pfeiltasten links/rechts (oder den Tasten A/D) können Sie schnell durch die Zugfolge navigieren.

Dank an [Dmitri Turevski](https://github.com/dturevski) für seine Einblicke in Popeye.

### Stockfish

Dieses Tool integriert [Stockfish.js](https://github.com/nmrugg/stockfish.js),
basierend auf der neuesten Version (v16) von [Stockfish](https://github.com/official-stockfish/Stockfish),
einer der stärksten Engines für orthodoxes Schach. Aufgrund der Modellgröße
werden die Stockfish-Module beim ersten Besuch nicht vorab heruntergeladen;
einmal heruntergeladen, bleiben sie jedoch dauerhaft im Cache.

Ist der „Studienmodus“ aktiviert, wird die Stellung als Studie behandelt
und nach der längsten eindeutigen Lösungsfolge gegen die beste Verteidigung gesucht.

### Syzygy

Mithilfe der [Syzygy-API](https://github.com/lichess-org/lila-tablebase)
kann FEN Tool alle Studien mit bis zu 7 Steinen vollständig bewerten.
Wie im Stockfish-Studienmodus wird außerdem weiter nach den eindeutigen Antworten von Weiß
auf die „besten“ Verteidigungen von Schwarz gesucht.

### Spielmodus

Hier können Sie auf dem aufgebauten Brett spielen und die Züge aufzeichnen.
Nur orthodoxes Schach wird unterstützt.
Es gibt drei verschiedene Modi:

1. Normal: für direkte Mattaufgaben und Hilfsmatts.
2. Nullzug erlauben: z. B. für Serien-Hilfsmatts.
3. Retro: Rückwärtsspielen, für Aufgaben der Retroanalyse.

### PDB

Sie können eine PDB-Aufgabe über ihre ID-Nummer abrufen
oder anhand der Stellung nach einer Aufgabe suchen (Märchenfiguren werden bei der Suche nicht unterstützt).
Außerdem lässt sich die Brett-Eingabesyntax der PDB erzeugen (mit Unterstützung für Märchenfiguren),
die beim Hinzufügen oder Bearbeiten einer Aufgabe in der PDB verwendet werden kann.

### YACPDB

Ähnlich wie das PDB-Werkzeug, zusätzlich kann die FEN im YACPDB-Stil kopiert werden.
Beachten Sie, dass Drehungen in der Brett-Eingabesyntax nicht unterstützt werden.

### BBS

Dieses Werkzeug ist für taiwanische BBS-Foren wie PTT gedacht und wird daher nur in Taiwan angezeigt.
Es erzeugt farbigen BBS-Text (mit Anmerkungen in traditionellem Chinesisch),
der direkt in Beiträge eingefügt werden kann.

<br>

## 🖼️ Bilder teilen

Es gibt mehrere Möglichkeiten, die von diesem Tool erzeugten Bilder zu teilen:

- Auf Mobilgeräten können Sie Bilder mit der Schaltfläche `Bild teilen` schnell an andere Apps weitergeben.\
  Hinweis: Firefox für Android unterstützt das direkte Teilen von Bildern nicht;
  in diesem Fall wird stattdessen die Bild-URL geteilt.
- Auf dem Desktop können Sie das Bild mit der Schaltfläche `Bild kopieren` kopieren und in andere Apps einfügen.
- Mit der Schaltfläche `Bild-URL erstellen` können Sie außerdem eine URL erzeugen, die das Bild darstellt.\
  Dieser Dienst wird derzeit von [imgBB](https://imgbb.com/) bereitgestellt.

<br>

## 🖥️ API

Um erzeugte Bilder in Ihre Webseiten einzufügen, können Sie natürlich die Schaltfläche `Bild-URL erstellen` verwenden.
Dieser Ansatz hat jedoch einige Nachteile:
1. Jedes Bild verursacht zusätzlichen Download-Traffic, wenn Besucher Ihre Website aufrufen,
   was das Surfen für sie verlangsamt.
2. Da die erzeugten URLs auf einem Drittanbieterdienst beruhen,
   gibt es keine Garantie, dass sie für immer bestehen bleiben.
3. Es lässt sich nur ein festes Bild erzeugen, das sich nicht an das Pixelverhältnis
   oder die Schrifteinstellungen des jeweiligen Geräts anpasst.

Empfehlenswerter ist es, eine unserer APIs zu verwenden.
Dieses Tool legt alle Ressourcen per Service Worker im Cache ab;
sobald ein Nutzer eine Instanz geladen hat, laufen unsere APIs daher sehr schnell,
und für die Besucher entsteht kein zusätzlicher Traffic.
Und da dieses Tool auf GitHub Pages gehostet wird, dürfte es
deutlich länger bestehen als die meisten anderen Dienste. Zudem passt sich das erzeugte Bild
für die bestmögliche Qualität automatisch an Pixelverhältnis und Schrift des Geräts an.
Schließlich wird das erzeugte Bild zusammen mit dem Tool aktualisiert,
falls das Tool die Bildqualität verbessert.

Wir bieten zwei verschiedene Modi an.

### Einbettungsmodus

Wenn Sie nur schnell ein oder zwei Bilder in Ihre Seite einfügen möchten, ist der Einbettungsmodus das Richtige.
Fügen Sie dazu einfach wie folgt ein `<iframe>` in Ihre Seite ein:
```html
<iframe src="https://mutsuntsai.github.io/fen-tool/gen/?fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR" style="border:none;width:354px;height:354px"></iframe>
```
Der Code kann mit der Schaltfläche `HTML-Einbettungscode kopieren` erzeugt werden.

### SDK-Modus

Wenn Sie viele Bilder in Ihre Website einfügen müssen,
aus welchen Gründen auch immer kein `<iframe>` verwenden möchten
oder das Bild dynamisch ändern müssen,
ist der SDK-Modus das Richtige. Fügen Sie dazu
zunächst unser SDK-Skript wie folgt in Ihre Webseite ein:

```html
<script src="https://mutsuntsai.github.io/fen-tool/sdk.js"
	data-size="26" data-set="alpha" data-bg="gray"></script>
```

Es kann an beliebiger Stelle stehen, vorzugsweise jedoch im `<head>`-Bereich. 
Die `data-`-Attribute in diesem Beispiel zeigen, wie globale Brettoptionen festgelegt werden.
Um die Details müssen Sie sich nicht kümmern,
denn unsere Schaltfläche `SDK-Script-Tag kopieren` erzeugt den Tag anhand Ihrer Einstellungen
(mit Ausnahme von Brettmuster und benutzerdefinierten Abmessungen, die aus praktischen Gründen nicht enthalten sind).

#### Brettoptionen

| Attribut | Beschreibung |
|---|---|
| `data-size` | Feldgröße in Pixeln (Standard: 26) |
| `data-set` | Name des Figurensatzes (z. B. `alpha`, `merida`) |
| `data-bg` | Hintergrundfarbe (z. B. `gray`, `brown`) |
| `data-pattern` | Brettmuster |
| `data-border` | Randmuster |
| `data-black-white` | Neutrale Steine schwarz-weiß (aktiviert, wenn vorhanden) |
| `data-coordinates` | Koordinaten anzeigen (aktiviert, wenn vorhanden) |
| `data-sn` | S statt N für Springer (aktiviert, wenn vorhanden) |

Danach genügt zum Beispiel Folgendes:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR">
```

Sobald ein `<img>` das Attribut `fen` besitzt, erkennt unser SDK es und wandelt es automatisch in das eigentliche Bild um. Sie können dem `<img>` auch `data-`-Attribute hinzufügen, um globale Optionen zu überschreiben, zum Beispiel:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"
	data-size="32" data-pattern="inverted">
```

Ein besonderer Vorteil des SDK-Modus ist, dass sich das Bild per JavaScript dynamisch steuern lässt. Zum Beispiel:

```js
const img = document.getElementById("myImg");
img.setAttribute("fen", "8/8/8/8/8/8/8/8"); // Assign a new FEN
img.dataset.size = 38; // Change option
```

Das Bild wird dann automatisch aktualisiert. Auch `<img>`-Elemente lassen sich dynamisch hinzufügen oder entfernen – es funktioniert einfach.

Der interne Mechanismus unseres SDK ist außerdem mit den meisten Frontend-Frameworks kompatibel. Mit [Vue.js](https://vuejs.org/) ist zum Beispiel Folgendes möglich:

```html
<img v-if="shouldShowBoard" :fen="myFEN" :data-size="mySize">
```

<br>

## 🖥️ Popeye Playback API (experimentell)

Wenn Sie eine interaktive Wiedergabe von Popeye-Lösungen in Ihre Webseite einbetten möchten,
können Sie unsere Popeye Playback API verwenden. Sie stellt zwei Web Components bereit:
`<popeye-board>` für das Schachbrett und `<popeye-solution>` für das interaktive Lösungsfeld.
Sie sind als zwei getrennte Elemente konzipiert, damit Sie volle Kontrolle über Layout und Positionierung haben,
und Sie können Größe und Aussehen jeder Komponente unabhängig voneinander per CSS anpassen.

### Schnellstart

Fügen Sie zunächst das Skript in Ihre Seite ein:

```html
<!-- data- attributes are global settings -->
<script src="https://mutsuntsai.github.io/fen-tool/popeye.js"
    data-size="26" data-set="alpha"></script>
```

Verwenden Sie dann beide Komponenten zusammen:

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

### API-Tags kopieren

Im Popeye-Werkzeug der Haupt-App können Sie nach dem Lösen mit der Schaltfläche `API-Tags kopieren`
einsatzbereiten HTML-Code für `<popeye-board>` und `<popeye-solution>` in die Zwischenablage kopieren.
Der erzeugte Code enthält Ihre aktuellen Bretteinstellungen und Figurenzuordnungen,
sodass Sie ihn direkt in Ihre Webseite einfügen können.

### `<popeye-board>`

Diese Komponente rendert das Canvas des Schachbretts.
Sie unterstützt dieselben `data-`-Brettoptionen wie der SDK-Modus (siehe [Brettoptionen](#brettoptionen) oben).
Diese lassen sich global im `<script>`-Tag oder lokal an jedem `<popeye-board>`-Element festlegen.

### `<popeye-solution>`

Diese Komponente verarbeitet die Popeye-Ausgabe und stellt sie als interaktive, anklickbare Schritte dar.
Verknüpfen Sie sie über das Attribut `for` anhand der `id` mit einem `<popeye-board>`.

Sie erwartet zwei `<script type="text/plain">`-Kindelemente:

- `<script type="text/plain" data-input>`: die Popeye-Eingabe (Aufgabenbeschreibung).
- `<script type="text/plain" data-output>`: die unveränderte Popeye-Ausgabe (Lösungstext).

Durch `<script type="text/plain">` statt `<template>` bleibt die Einrückung mit Leerzeichen
(die für die Popeye-Ausgabe bedeutsam ist) bei HTML-Formatierern erhalten.

#### Attribute

| Attribut | Beschreibung |
|---|---|
| `for` | **Erforderlich.** Die `id` des verknüpften `<popeye-board>`. |
| `data-piece-map` | Benutzerdefinierte Zuordnung der Märchenfiguren als kommagetrennte `KEY=VALUE`-Paare (z. B. `*2Q=G,C=I`). |

#### Navigation

Die Komponente `<popeye-board>` enthält unterhalb des Bretts Navigationsschaltflächen (Anfang, zurück, vor, Ende).
Hat das Lösungsfeld den Fokus, stehen außerdem Tastenkürzel zur Verfügung:

| Taste | Aktion |
|---|---|
| Links / Oben | Vorheriger Schritt |
| Rechts / Unten | Nächster Schritt |
| Pos1 | Erster Schritt |
| Ende | Letzter Schritt |


<br>

## ⚜️ Danksagungen zu den Figurensätzen

- `1Echecs` wurde von Christian Poisson gestaltet.
- `Alpha` wurde von Eric Bentzen gestaltet.
- `Good Companion` wurde von David L. Brown gestaltet.
- `Kilfiger` wurde von James Kilfiger gestaltet [The Difficult Type](http://james.kilfiger.googlepages.com/).\
  Der ursprüngliche Name der Schrift lautet einfach „Chess“. Für diese App leicht angepasst.
- `Merida` wurde von Armando Hernandez Marroquin gestaltet.
- [`MPChess`](https://github.com/chupinmaxime/mpchess) wurde von Maxime Chupin gestaltet. Für diese App leicht angepasst.
- [`Skak`](https://github.com/lehoff/skak) wurde von Piet Tutelaers gestaltet und von Torben Hoffmann angepasst.


## Build-Anleitung

Zum Erstellen und Ausführen dieses Projekts wird Folgendes benötigt:
- [Node.js](https://nodejs.org/)
- [PNPM](https://pnpm.io/) (gegenüber NPM empfohlen); anschließend im Projektordner Folgendes ausführen: `pnpm install`.

Danach lässt sich das Projekt wie folgt starten:

```bash
pnpm start
```

Dadurch wird das Projekt gebaut und der Entwicklungsserver gestartet.

Um das Release zu bauen und den Release-Server zu starten, Folgendes ausführen:

```bash
pnpm build
pnpm preview
```
