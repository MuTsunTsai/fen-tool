# FEN-Tool

[English](README.md) | [Čeština](README.cs.md) | [Deutsch](README.de.md) | [Español](README.es.md) | **Français** | [Italiano](README.it.md) | [日本語](README.ja.md) | [Polski](README.pl.md) | [Português (Brasil)](README.pt-BR.md) | [Português (Portugal)](README.pt-PT.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md)

<p align="center">
<a href="https://www.buymeacoffee.com/mutsuntsai" target="_blank"><img width="235" height="50" src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=☕&slug=mutsuntsai&button_colour=6f431f&font_colour=ffffff&font_family=Lato&outline_colour=ffffff&coffee_colour=FFDD00" /></a>
</p>

Voici un outil en ligne rapide pour éditer la notation FEN (Forsyth-Edwards Notation) aux échecs,
conçu spécialement pour répondre aux besoins de la communauté de la composition échiquéenne.

## 💡 Mode d’emploi

Faites simplement glisser les pièces depuis le modèle pour les disposer sur l’échiquier,
ou saisissez manuellement la syntaxe FFEN (voir ci-dessous) en double-cliquant sur les cases.
Les options et les outils devraient, pour la plupart, se passer d’explications.

Vous pouvez aussi installer FEN Tool comme application autonome sur votre appareil !
Il suffit d’ouvrir le site dans Chrome (sur tout appareil autre qu’un iPhone), Edge (sur ordinateur) ou Safari (sur iPhone),
puis d’utiliser la fonction « Installer l’application » (ou « Sur l’écran d’accueil ») de votre navigateur.

<br>

## ♟️ Notation

Cet outil prend en charge l’intégralité de la syntaxe [Fairy FEN](https://www.janko.at/Retros/d.htm) (de Joost de Heer). En résumé :

- Un `-` placé devant indique une pièce neutre (p. ex. `-k`).
- `*` suivi d’un nombre indique une rotation (p. ex. `*2Q`). Peut être combiné avec une pièce neutre (p. ex. `-*3b`).
  **Astuce : sur ordinateur, utilisez la molette de la souris sur les pièces pour les faire pivoter directement. Sur mobile, faites plutôt un petit geste de rotation avec le doigt.**
- `'` suivi d’un caractère, ou `''` (deux apostrophes droites, et non un guillemet double) suivi de deux caractères, indique du texte (p. ex. `'A`, `''12`). Peut être combiné avec une rotation (p. ex. `*1'A`).\
  Notez que cette syntaxe accepte même les emojis (p. ex. `'🦆` ou `'👨‍👩‍👧‍👦` ; les emojis composés sont reconnus comme un seul caractère).  \
  Précisons qu’avec la syntaxe FFEN, il est impossible de saisir le caractère `'` lui-même.\
  **Astuce : vous pouvez saisir directement un texte de 1 ou 2 caractères dans une case ; il sera automatiquement converti en syntaxe FFEN s’il ne correspond à aucune syntaxe existante.**
- Les quatre marqueurs définis dans FFEN sont disponibles : `c` (cercle), `x` (croix), `s` (carré) et `t` (triangle).\
  Notez que si l’option « Utiliser S pour le cavalier » est activée, nous utilisons à la place `g` (de l’allemand « Geviert ») pour le marqueur carré, afin d’éviter toute ambiguïté.\
  Nous prenons aussi en charge deux marqueurs supplémentaires : `a` (astérisque) et `d` (pion de dames).
- La syntaxe des dimensions d’échiquier personnalisées est prise en charge. Par exemple, `4/4/4/4` représente un échiquier vide de 4 x 4.

Vous pouvez aussi saisir la notation féerique utilisée par [YACPDB](https://www.yacpdb.org/) ; par exemple, `(!b2)` équivaut à `-*2b`.

<br>

## 🛠️ Outils supplémentaires

### Popeye

Cet outil intègre [Popeye](https://github.com/thomas-maeder/popeye),
l’un des solveurs de problèmes d’échecs les plus puissants et les plus populaires.
Saisissez simplement l’énoncé du problème dans la zone de saisie
(la notation Forsyth de l’échiquier actuel est ajoutée automatiquement si elle n’est pas fournie) et appuyez sur `Lancer` !
Pour en savoir plus, consultez la [documentation de Popeye](https://github.com/thomas-maeder/popeye/blob/master/py-engl.txt).
Une fois le calcul terminé, vous pouvez aussi rejouer les solutions.

Astuces :
1. Les imitateurs sont représentés par défaut par un cercle neutre (`-c`).
S’il y en a sur l’échiquier, la commande `condition` correspondante est ajoutée automatiquement à votre saisie.
2. Vous pouvez utiliser les flèches gauche/droite (ou les touches A/D) pour parcourir rapidement l’historique des coups.

Merci à [Dmitri Turevski](https://github.com/dturevski) d’avoir partagé ses connaissances sur Popeye.

### Stockfish

Cet outil intègre [Stockfish.js](https://github.com/nmrugg/stockfish.js),
basé sur la dernière version (v16) de [Stockfish](https://github.com/official-stockfish/Stockfish),
l’un des moteurs d’échecs orthodoxes les plus forts. En raison de la taille de son modèle,
les modules Stockfish ne sont pas téléchargés d’avance lors de la première visite,
mais une fois téléchargés, ils restent définitivement en cache.

Lorsque le « Mode étude » est activé, la position est traitée comme une étude,
et l’outil cherche la plus longue suite de solution unique contre les meilleures défenses.

### Syzygy

Grâce à l’[API Syzygy](https://github.com/lichess-org/lila-tablebase),
FEN Tool peut déterminer entièrement toutes les études comptant jusqu’à 7 pièces.
Comme le mode étude de Stockfish, il continue aussi de chercher les réponses uniques des Blancs
aux « meilleures » défenses des Noirs.

### Mode jeu

Cet outil vous permet de jouer sur la position mise en place et d’enregistrer les coups.
Seuls les échecs orthodoxes sont pris en charge.
Trois modes sont disponibles :

1. Normal : pour les problèmes de mat direct et les mats aidés.
2. Autoriser le coup nul : par exemple pour les mats aidés de série.
3. Rétro : jeu à reculons, pour les problèmes d’analyse rétrograde.

### PDB

Vous pouvez récupérer un problème de la PDB à partir de son numéro d’identification,
ou rechercher un problème d’après sa position (les pièces féeriques ne sont pas prises en charge dans la recherche).
L’outil peut aussi générer la syntaxe de saisie de la position pour la PDB (avec prise en charge des pièces féeriques),
utilisable lors de l’ajout ou de la modification d’un problème dans la PDB.

### YACPDB

Cet outil est semblable à l’outil PDB, avec en plus la copie de la FEN au format YACPDB.
Notez que la rotation n’est pas prise en charge dans la syntaxe de saisie de la position.

### BBS

Cet outil est destiné aux forums BBS taïwanais tels que PTT ; il n’est donc affiché qu’à Taïwan.
Il génère du texte BBS en couleur (avec des annotations en chinois traditionnel)
qui peut être collé directement dans les messages.

<br>

## 🖼️ Partager des images

Il existe plusieurs façons de partager les images générées par cet outil :

- Sur mobile, le bouton `Partager l’image` permet de partager rapidement l’image vers d’autres applications.\
  Remarque : Firefox pour Android ne permet pas de partager directement une image ;
  dans ce cas, c’est l’URL de l’image qui est partagée à la place.
- Sur ordinateur, vous pouvez copier l’image avec le bouton `Copier l’image`, puis la coller dans d’autres applications.
- Vous pouvez aussi générer une URL représentant l’image avec le bouton `Créer l’URL de l’image`.\
  Ce service est actuellement fourni par [imgBB](https://imgbb.com/).

<br>

## 🖥️ API

Pour ajouter des images générées à vos pages web, vous pouvez bien sûr utiliser le bouton `Créer l’URL de l’image`.
Cette approche présente toutefois plusieurs inconvénients :
1. Chaque image ajoute du trafic de téléchargement lorsque des visiteurs consultent votre site,
   ce qui ralentit leur navigation.
2. Comme les URL générées reposent sur un service tiers,
   rien ne garantit qu’elles resteront valides indéfiniment.
3. On ne peut générer qu’une image fixe, qui ne s’adapte ni au rapport de pixels
   ni aux réglages de police de l’appareil de l’utilisateur.

Il est plutôt recommandé d’utiliser l’une de nos API.
Cet outil met toutes ses ressources en cache à l’aide d’un service worker ;
une fois qu’un utilisateur a chargé une instance, nos API s’exécutent donc très rapidement,
sans aucun trafic supplémentaire pour les visiteurs.
Et comme cet outil est hébergé sur GitHub Pages, il devrait durer
bien plus longtemps que la plupart des autres services. De plus, l’image générée s’adapte
automatiquement au rapport de pixels et à la police de l’appareil pour une qualité optimale.
Enfin, l’image générée est mise à jour en même temps que l’outil,
si celui-ci améliore la qualité des images.

Nous proposons deux modes différents.

### Mode intégration

Si vous souhaitez simplement ajouter rapidement une ou deux images à votre page, le mode intégration est fait pour vous.
Il suffit d’ajouter un `<iframe>` à votre page, comme ceci :
```html
<iframe src="https://mutsuntsai.github.io/fen-tool/gen/?fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR" style="border:none;width:354px;height:354px"></iframe>
```
Ce code peut être généré avec le bouton `Copier le code HTML d’intégration`.

### Mode SDK

Si vous devez ajouter beaucoup d’images à votre site,
si vous ne voulez pas utiliser d’`<iframe>`, pour une raison ou une autre,
ou si vous avez besoin de modifier l’image dynamiquement,
le mode SDK est fait pour vous. Pour l’utiliser,
ajoutez d’abord notre script SDK à votre page web, comme ceci :

```html
<script src="https://mutsuntsai.github.io/fen-tool/sdk.js"
	data-size="26" data-set="alpha" data-bg="gray"></script>
```

Il peut être placé n’importe où, mais de préférence dans la partie `<head>`. 
Les attributs `data-` de cet exemple montrent comment définir les options globales de l’échiquier.
Inutile de vous soucier des détails :
notre bouton `Copier la balise script du SDK` la génère pour vous d’après vos réglages
(à l’exception du motif de l’échiquier et des dimensions personnalisées, non inclus pour des raisons pratiques).

#### Options de l’échiquier

| Attribut | Description |
|---|---|
| `data-size` | Taille des cases en pixels (par défaut : 26) |
| `data-set` | Nom du jeu de pièces (p. ex. `alpha`, `merida`) |
| `data-bg` | Couleur d’arrière-plan (p. ex. `gray`, `brown`) |
| `data-pattern` | Motif de l’échiquier |
| `data-border` | Motif de la bordure |
| `data-black-white` | Pièces neutres noir/blanc (activé si présent) |
| `data-coordinates` | Afficher les coordonnées (activé si présent) |
| `data-sn` | Utiliser S pour le cavalier (activé si présent) |

Ensuite, il suffit d’écrire quelque chose comme ceci :

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR">
```

Dès qu’une balise `<img>` porte l’attribut `fen`, notre SDK la détecte et la convertit automatiquement en image réelle. Vous pouvez aussi ajouter des attributs `data-` à l’`<img>` pour remplacer les options globales, par exemple :

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"
	data-size="32" data-pattern="inverted">
```

L’un des grands atouts du mode SDK est qu’il permet de contrôler l’image dynamiquement en JavaScript. Par exemple :

```js
const img = document.getElementById("myImg");
img.setAttribute("fen", "8/8/8/8/8/8/8/8"); // Assign a new FEN
img.dataset.size = 38; // Change option
```

Et l’image se met à jour automatiquement. Vous pouvez aussi ajouter ou supprimer dynamiquement des éléments `<img>`, et tout fonctionne.

Le mécanisme interne de notre SDK est également compatible avec la plupart des frameworks front-end. Par exemple, avec [Vue.js](https://vuejs.org/), vous pouvez écrire :

```html
<img v-if="shouldShowBoard" :fen="myFEN" :data-size="mySize">
```

<br>

## 🖥️ Popeye Playback API (expérimental)

Pour intégrer à votre page web une relecture interactive des solutions de Popeye,
vous pouvez utiliser notre Popeye Playback API. Elle fournit deux Web Components :
`<popeye-board>` pour l’échiquier et `<popeye-solution>` pour le panneau de solution interactif.
Ils sont conçus comme deux éléments distincts afin que vous gardiez un contrôle total sur leur mise en page et leur positionnement,
et vous pouvez personnaliser en CSS la taille et l’apparence de chaque composant indépendamment.

### Démarrage rapide

Commencez par ajouter le script à votre page :

```html
<!-- data- attributes are global settings -->
<script src="https://mutsuntsai.github.io/fen-tool/popeye.js"
    data-size="26" data-set="alpha"></script>
```

Puis utilisez les deux composants ensemble :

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

### Copier les balises API

Dans le panneau de l’outil Popeye de l’application principale, après avoir lancé une résolution, le bouton `Copier les balises API`
vous permet de copier dans le presse-papiers un code HTML prêt à l’emploi pour `<popeye-board>` et `<popeye-solution>`.
Le code généré inclut vos réglages d’échiquier actuels et vos correspondances de pièces,
vous pouvez donc le coller directement dans votre page web.

### `<popeye-board>`

Ce composant affiche le canevas de l’échiquier.
Il prend en charge les mêmes options d’échiquier `data-` que le mode SDK (voir [Options de l’échiquier](#options-de-léchiquier) ci-dessus).
Elles peuvent être définies globalement sur la balise `<script>` ou localement sur chaque élément `<popeye-board>`.

### `<popeye-solution>`

Ce composant analyse la sortie de Popeye et l’affiche sous forme d’étapes interactives et cliquables.
Utilisez l’attribut `for` pour le lier à un `<popeye-board>` via son `id`.

Il attend deux enfants `<script type="text/plain">` :

- `<script type="text/plain" data-input>` : l’entrée de Popeye (énoncé du problème).
- `<script type="text/plain" data-output>` : la sortie brute de Popeye (texte de la solution).

Utiliser `<script type="text/plain">` plutôt que `<template>` garantit que l’indentation par espaces
(significative pour la sortie de Popeye) est préservée par les outils de formatage HTML.

#### Attributs

| Attribut | Description |
|---|---|
| `for` | **Obligatoire.** L’`id` du `<popeye-board>` associé. |
| `data-piece-map` | Correspondance personnalisée des pièces féeriques, sous forme de paires `KEY=VALUE` séparées par des virgules (p. ex. `*2Q=G,C=I`). |

#### Navigation

Le composant `<popeye-board>` comporte des boutons de navigation (premier, précédent, suivant, dernier) sous l’échiquier.
Lorsque le panneau de solution a le focus, vous pouvez aussi utiliser des raccourcis clavier :

| Touche | Action |
|---|---|
| Gauche / Haut | Étape précédente |
| Droite / Bas | Étape suivante |
| Début | Première étape |
| Fin | Dernière étape |


<br>

## ⚜️ Crédits des jeux de pièces

- `1Echecs` a été conçu par Christian Poisson.
- `Alpha` a été conçu par Eric Bentzen.
- `Good Companion` a été conçu par David L. Brown.
- `Kilfiger` a été conçu par James Kilfiger [The Difficult Type](http://james.kilfiger.googlepages.com/).\
  Le nom d’origine de la police est simplement « Chess ». Légèrement modifié pour cette application.
- `Merida` a été conçu par Armando Hernandez Marroquin.
- [`MPChess`](https://github.com/chupinmaxime/mpchess) a été conçu par Maxime Chupin. Légèrement modifié pour cette application.
- [`Skak`](https://github.com/lehoff/skak) a été conçu par Piet Tutelaers et modifié par Torben Hoffmann.


## Instructions de compilation

Pour compiler et exécuter ce projet, il vous faut :
- [Node.js](https://nodejs.org/)
- [PNPM](https://pnpm.io/) (recommandé plutôt que NPM), puis exécutez la commande suivante dans le dossier du projet : `pnpm install`.

Vous pouvez ensuite lancer le projet ainsi :

```bash
pnpm start
```

Cela compile le projet et démarre le serveur de développement.

Pour compiler la version de production et démarrer son serveur, exécutez :

```bash
pnpm build
pnpm preview
```
