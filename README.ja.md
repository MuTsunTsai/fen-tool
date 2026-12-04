# FEN-Tool

[English](README.md) | [Čeština](README.cs.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | **日本語** | [Polski](README.pl.md) | [Português (Brasil)](README.pt-BR.md) | [Português (Portugal)](README.pt-PT.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md)

<p align="center">
<a href="https://www.buymeacoffee.com/mutsuntsai" target="_blank"><img width="235" height="50" src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=☕&slug=mutsuntsai&button_colour=6f431f&font_colour=ffffff&font_family=Lato&outline_colour=ffffff&coffee_colour=FFDD00" /></a>
</p>

これは、チェスの FEN（Forsyth-Edwards Notation）をすばやく編集するためのオンラインツールで、特にチェス・プロブレム界のニーズを念頭に置いて設計されています。

## 💡 使い方

テンプレートから駒をドラッグ＆ドロップして盤上に配置するか、マスをダブルクリックして FFEN 構文（後述）を直接入力するだけです。設定やツールの多くは、見ればわかるようになっています。

FEN Tool は、お使いのデバイスに単独のアプリとしてインストールすることもできます！Chrome（iPhone 以外のデバイス）、Edge（デスクトップ）、または Safari（iPhone）でサイトにアクセスし、ブラウザの「アプリをインストール」（または「ホーム画面に追加」）機能を使ってインストールしてください。

<br>

## ♟️ 記法

このツールは [Fairy FEN](https://www.janko.at/Retros/d.htm) の構文（Joost de Heer 考案）をすべてサポートしています。概要は次のとおりです。

- 先頭に `-` を付けると中立駒を表します（例：`-k`）。
- `*` + 数字で回転を表します（例：`*2Q`）。中立駒と組み合わせることもできます（例：`-*3b`）。**ヒント：デスクトップでは、駒の上でマウスホイールを回すと直接回転できます。モバイルデバイスでは、代わりに指で小さく回転させるジェスチャーを使ってください。**
- `'` + 1 文字、または `''`（ダブルクォートではなく、シングルクォート 2 つです）+ 2 文字でテキストを表します（例：`'A`、`''12`）。回転と組み合わせることもできます（例：`*1'A`）。\
  この構文では絵文字も使えます（例：`'🦆` や `'👨‍👩‍👧‍👦`。合成絵文字は 1 文字として認識されます）。  \
  なお、FFEN 構文では `'` という文字そのものを入力することはできません。\
  **ヒント：1～2 文字のテキストをマスに直接入力すると、既存の構文に一致しない場合は自動的に FFEN 構文に変換されます。**
- FFEN で定義されている 4 種類のマーカーを使用できます：`c`（円）、`x`（バツ）、`s`（四角）、`t`（三角）。\
  なお、「ナイトに S を使用」オプションがオンの場合は、曖昧さを避けるため、四角のマーカーには代わりに `g`（ドイツ語の "geviert" に由来）を使用します。\
  さらに、独自のマーカーとして `a`（アスタリスク）と `d`（チェッカーの駒）の 2 種類にも対応しています。
- 盤面サイズを指定する独自の構文にも対応しています。たとえば `4/4/4/4` は 4 × 4 の空の盤面を表します。

[YACPDB](https://www.yacpdb.org/) で使われているフェアリー記法を入力することもできます。たとえば `(!b2)` は `-*2b` と同じ意味です。

<br>

## 🛠️ その他のツール

### Popeye

このツールには、最も強力で広く使われているチェス・プロブレムの解答プログラムの一つである [Popeye](https://github.com/thomas-maeder/popeye) が組み込まれています。入力欄に問題の記述を入力して（指定がなければ、現在の盤面の Forsyth 記法が自動的に追加されます）、`実行` を押すだけです！詳しくは [Popeye のドキュメント](https://github.com/thomas-maeder/popeye/blob/master/py-engl.txt) をご覧ください。計算が完了したあとは、解答を再生することもできます。

ヒント：
1. イミテーター（Imitator）は、デフォルトでは中立の円（`-c`）で表されます。盤上にイミテーターがある場合は、対応する `condition` コマンドが自動的に入力に追加されます。
2. 左右キー（または A／D キー）で、手順の履歴をすばやく移動できます。

Popeye に関する知見を共有してくださった [Dmitri Turevski](https://github.com/dturevski) 氏に感謝いたします。

### Stockfish

このツールには、最強クラスの通常チェスエンジンの一つである [Stockfish](https://github.com/official-stockfish/Stockfish) の最新バージョン（v16）をベースにした [Stockfish.js](https://github.com/nmrugg/stockfish.js) が組み込まれています。モデルのサイズが大きいため、Stockfish モジュールは初回アクセス時には事前にダウンロードされませんが、一度ダウンロードすればその後はずっとキャッシュされます。

「スタディモード」を有効にすると、局面をスタディとして扱い、最善の防御に対する最長の唯一解の手順を探します。

### Syzygy

FEN Tool は [Syzygy API](https://github.com/lichess-org/lila-tablebase) を利用することで、駒数 7 個以下のスタディを完全に判定できます。Stockfish のスタディモードと同様に、黒の「最善」の防御に対する白の唯一の応手も続けて探索します。

### プレイモード

このツールでは、配置した盤面でプレイして指し手を記録できます。通常のチェスのみ対応しています。モードは次の 3 種類です。

1. 通常：ダイレクトメイトやヘルプメイトの問題で使えます。
2. パスを許可：たとえばシリーズヘルプメイトの問題などで使えます。
3. レトロ：後ろ向きにプレイするモードで、レトロ解析の問題で使います。

### PDB

ID 番号を指定して PDB の問題を取得したり、局面から問題を検索したりできます（検索はフェアリー駒には対応していません）。また、PDB で問題を追加・編集する際に使える、PDB の盤面入力の構文（フェアリー駒にも対応）を生成することもできます。

### YACPDB

PDB ツールと似ていますが、YACPDB 形式の FEN をコピーする機能も備えています。なお、盤面入力の構文では回転には対応していません。

### BBS

このツールは PTT などの台湾の BBS フォーラム向けのもので、台湾でのみ表示されます。投稿にそのまま貼り付けられる、色付きの BBS テキスト（繁体字中国語の注釈付き）を生成します。

<br>

## 🖼️ 画像の共有

このツールで生成した画像は、いくつかの方法で共有できます。

- モバイルデバイスでは、`画像を共有` ボタンを使って、ほかのアプリにすばやく共有できます。\
  注意：Android 版 Firefox は画像の直接共有に対応していないため、その場合は代わりに画像の URL を共有します。
- デスクトップでは、`画像をコピー` ボタンで画像をコピーし、ほかのアプリに貼り付けられます。
- `画像の URL を作成` ボタンを使って、画像を表す URL を生成することもできます。\
  このサービスは現在 [imgBB](https://imgbb.com/) によって提供されています。

<br>

## 🖥️ API

生成した画像を Web ページに追加するには、もちろん `画像の URL を作成` ボタンを使うこともできます。ただし、この方法にはいくつかの欠点があります。
1. 訪問者が Web サイトにアクセスするたびに、画像ごとに余分なダウンロード通信が発生し、閲覧が遅くなります。
2. 生成された URL はサードパーティのサービスに依存しているため、いつまでも使える保証はありません。
3. 生成できるのは固定の画像だけで、ユーザーのデバイスのピクセル比やフォント設定には適応しません。

より推奨される方法は、私たちの API のいずれかを使うことです。このツールは Service Worker ですべてのアセットをキャッシュするため、ユーザーが一度読み込めば API は非常に高速に動作し、訪問者に余分な通信も発生しません。また、このツールは GitHub Pages でホストされているため、ほかの多くのサービスよりもずっと長く存続する可能性が高いでしょう。さらに、生成される画像はデバイスのピクセル比とフォントに自動的に適応し、最高の品質で表示されます。最後に、ツールで画像の品質が改善された場合は、生成される画像もツールと一緒に更新されます。

2 種類のモードを用意しています。

### 埋め込みモード

ページに画像を 1～2 枚すばやく追加したいだけなら、埋め込みモードが適しています。次のように、ページに `<iframe>` を追加して使います。
```html
<iframe src="https://mutsuntsai.github.io/fen-tool/gen/?fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR" style="border:none;width:354px;height:354px"></iframe>
```
このコードは `埋め込み用 HTML コードをコピー` ボタンで生成できます。

### SDK モード

サイトに多くの画像を追加する必要がある場合、何らかの理由で `<iframe>` を使いたくない場合、あるいは画像を動的に変更する必要がある場合は、SDK モードが適しています。使うには、まず次のように SDK スクリプトを Web ページに追加します。

```html
<script src="https://mutsuntsai.github.io/fen-tool/sdk.js"
	data-size="26" data-set="alpha" data-bg="gray"></script>
```

これはどこに置いてもかまいませんが、`<head>` 内に置くのが望ましいです。この例の `data-` 属性を見れば、盤面の全体設定をどのように指定するかがわかると思います。細かいことを気にする必要はありません。`SDK の script タグをコピー` ボタンが、現在の設定に基づいてこのタグを生成してくれます（ただし、盤面の模様と盤面サイズの指定は、実用上の理由から含まれません）。

#### 盤面の設定

| 属性 | 説明 |
|---|---|
| `data-size` | マスのサイズ（ピクセル単位、デフォルト：26） |
| `data-set` | 駒セットの名前（例：`alpha`、`merida`） |
| `data-bg` | 背景色（例：`gray`、`brown`） |
| `data-pattern` | 盤面の模様 |
| `data-border` | 枠の模様 |
| `data-black-white` | 中立駒を白黒半々で表示（属性があれば有効） |
| `data-coordinates` | 座標ラベルを表示（属性があれば有効） |
| `data-sn` | ナイトに S を使用（属性があれば有効） |

あとは、次のように書くだけです。

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR">
```

`<img>` に `fen` 属性が付いていれば、SDK がそれを検出し、自動的に実際の画像に変換します。`<img>` に `data-` 属性を追加して、全体設定を上書きすることもできます。例：

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"
	data-size="32" data-pattern="inverted">
```

SDK モードの便利な点の一つは、JavaScript を使って画像を動的に制御できることです。例：

```js
const img = document.getElementById("myImg");
img.setAttribute("fen", "8/8/8/8/8/8/8/8"); // Assign a new FEN
img.dataset.size = 38; // Change option
```

これだけで画像は自動的に更新されます。`<img>` 要素を動的に追加・削除しても、そのまま動作します。

SDK の内部の仕組みは、ほとんどのフロントエンドフレームワークとも互換性があります。たとえば [Vue.js](https://vuejs.org/) では次のように書けます。

```html
<img v-if="shouldShowBoard" :fen="myFEN" :data-size="mySize">
```

<br>

## 🖥️ Popeye 再生 API（実験的）

Popeye の解答をインタラクティブに再生する機能を Web ページに埋め込みたい場合は、Popeye 再生 API を利用できます。この API は 2 つの Web Components を提供します。チェス盤を表示する `<popeye-board>` と、インタラクティブな解答パネルを表示する `<popeye-solution>` です。この 2 つは別々の要素として設計されているため、レイアウトや配置を自由に制御でき、CSS を使ってそれぞれのコンポーネントのサイズや外観を個別にカスタマイズできます。

### クイックスタート

まず、ページにスクリプトを追加します。

```html
<!-- data- attributes are global settings -->
<script src="https://mutsuntsai.github.io/fen-tool/popeye.js"
    data-size="26" data-set="alpha"></script>
```

次に、2 つのコンポーネントを組み合わせて使います。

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

### API タグをコピー

メインアプリの Popeye ツールパネルで解答を実行したあと、`API タグをコピー` ボタンを使うと、`<popeye-board>` と `<popeye-solution>` のすぐに使える HTML コードをクリップボードにコピーできます。生成されるコードには現在の盤面の設定と駒の対応表が含まれているため、そのまま Web ページに貼り付けられます。

### `<popeye-board>`

このコンポーネントはチェス盤のキャンバスを描画します。SDK モードと同じ `data-` 盤面設定に対応しています（前述の[盤面の設定](#盤面の設定)を参照）。これらは `<script>` タグで全体に設定することも、各 `<popeye-board>` 要素で個別に設定することもできます。

### `<popeye-solution>`

このコンポーネントは Popeye の出力を解析し、クリックできるインタラクティブな手順として表示します。`for` 属性に `<popeye-board>` の `id` を指定して関連付けます。

子要素として、次の 2 つの `<script type="text/plain">` が必要です。

- `<script type="text/plain" data-input>`：Popeye の入力（問題の記述）。
- `<script type="text/plain" data-output>`：Popeye の生の出力（解答テキスト）。

`<template>` ではなく `<script type="text/plain">` を使うことで、空白によるインデント（Popeye の出力では意味を持ちます）が HTML フォーマッターによって崩されないようにしています。

#### 属性

| 属性 | 説明 |
|---|---|
| `for` | **必須。** 関連付ける `<popeye-board>` の `id`。 |
| `data-piece-map` | フェアリー駒のカスタム対応表。`KEY=VALUE` の組をカンマ区切りで指定します（例：`*2Q=G,C=I`）。 |

#### ナビゲーション

`<popeye-board>` コンポーネントには、盤面の下にナビゲーションボタン（最初、前、次、最後）があります。解答パネルにフォーカスがあるときは、キーボードショートカットも使えます。

| キー | 動作 |
|---|---|
| 左 / 上 | 前の手順 |
| 右 / 下 | 次の手順 |
| Home | 最初の手順 |
| End | 最後の手順 |


<br>

## ⚜️ 駒セットのクレジット

- `1Echecs` のデザインは Christian Poisson 氏によるものです。
- `Alpha` のデザインは Eric Bentzen 氏によるものです。
- `Good Companion` のデザインは David L. Brown 氏によるものです。
- `Kilfiger` のデザインは James Kilfiger 氏（[The Difficult Type](http://james.kilfiger.googlepages.com/)）によるものです。\
  元のフォント名は単に "Chess" です。このアプリ用に少し手を加えています。
- `Merida` のデザインは Armando Hernandez Marroquin 氏によるものです。
- [`MPChess`](https://github.com/chupinmaxime/mpchess) のデザインは Maxime Chupin 氏によるものです。このアプリ用に少し手を加えています。
- [`Skak`](https://github.com/lehoff/skak) は Piet Tutelaers 氏がデザインし、Torben Hoffmann 氏が改変したものです。


## ビルド手順

このプロジェクトをビルドして実行するには、次のものが必要です。
- [Node.js](https://nodejs.org/)
- [PNPM](https://pnpm.io/)（NPM より推奨）。インストール後、プロジェクトフォルダで `pnpm install` を実行してください。

次のコマンドでプロジェクトを実行できます。

```bash
pnpm start
```

プロジェクトがビルドされ、開発サーバーが起動します。

リリース版をビルドしてサーバーを起動するには、次を実行します。

```bash
pnpm build
pnpm preview
```
