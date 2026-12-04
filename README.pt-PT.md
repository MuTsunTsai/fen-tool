# FEN-Tool

[English](README.md) | [Čeština](README.cs.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [日本語](README.ja.md) | [Polski](README.pl.md) | [Português (Brasil)](README.pt-BR.md) | **Português (Portugal)** | [Русский](README.ru.md) | [Türkçe](README.tr.md)

<p align="center">
<a href="https://www.buymeacoffee.com/mutsuntsai" target="_blank"><img width="235" height="50" src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=☕&slug=mutsuntsai&button_colour=6f431f&font_colour=ffffff&font_family=Lato&outline_colour=ffffff&coffee_colour=FFDD00" /></a>
</p>

Esta é uma ferramenta online rápida para editar FEN (notação Forsyth-Edwards) de xadrez,
concebida especificamente a pensar nas necessidades da comunidade de composição enxadrística.

## 💡 Como utilizar

Basta arrastar e largar as peças do modelo para as dispor no tabuleiro,
ou introduzir manualmente a sintaxe FFEN (ver abaixo) com um duplo clique nas casas.
As opções e ferramentas deverão ser, na sua maioria, autoexplicativas.

Também pode instalar o FEN Tool como uma aplicação autónoma no seu dispositivo!
Basta visitar o site com o Chrome (em dispositivos que não sejam iPhone), o Edge (em computadores) ou o Safari (no iPhone)
e utilizar a função "Instalar aplicação" (ou "Adicionar ao ecrã principal") do seu navegador para a instalar.

<br>

## ♟️ Notação

Esta ferramenta suporta toda a sintaxe [Fairy FEN](https://www.janko.at/Retros/d.htm) (de Joost de Heer). Um breve resumo:

- Utilize `-` à frente para indicar peças neutras (por exemplo, `-k`).
- Utilize `*` + um número para indicar a rotação (por exemplo, `*2Q`). Pode ser combinado com peças neutras (por exemplo, `-*3b`).
  **Sugestão: em computadores, utilize a roda do rato sobre as peças para as rodar diretamente. Em dispositivos móveis, faça antes um pequeno gesto de rotação com os dedos.**
- Utilize `'` + um carácter ou `''` (são duas plicas, não umas aspas) + dois caracteres para indicar texto (por exemplo, `'A`, `''12`). Pode ser combinado com a rotação (por exemplo, `*1'A`).\
  Repare que pode até utilizar emojis com esta sintaxe (por exemplo, `'🦆` ou `'👨‍👩‍👧‍👦`; os emojis compostos são reconhecidos como um só carácter).  \
  Convém referir que, com a sintaxe FFEN, não é possível escrever o próprio carácter `'`.\
  **Sugestão: pode introduzir diretamente um texto de 1 ou 2 caracteres numa casa, e este será convertido automaticamente para a sintaxe FFEN se não corresponder a nenhuma sintaxe existente.**
- Podem ser utilizados os quatro marcadores definidos na FFEN: `c` (círculo), `x` (cruz), `s` (quadrado) e `t` (triângulo).\
  Repare que, se a opção "Utilizar S para o cavalo" estiver ativada, para evitar ambiguidades utilizaremos `g` (da palavra alemã "geviert") como marcador de quadrado.\
  Suportamos também dois marcadores adicionais: `a` (asterisco) e `d` (peça do jogo de damas).
- É suportada a sintaxe de dimensões personalizadas do tabuleiro. Por exemplo, `4/4/4/4` representa um tabuleiro vazio de 4 x 4.

Também pode introduzir a notação feérica utilizada pelo [YACPDB](https://www.yacpdb.org/); por exemplo, `(!b2)` significa o mesmo que `-*2b`.

<br>

## 🛠️ Ferramentas adicionais

### Popeye

Esta ferramenta integra o [Popeye](https://github.com/thomas-maeder/popeye),
um dos solucionadores de problemas de xadrez mais poderosos e populares.
Basta colocar a descrição do problema na caixa de entrada
(a notação Forsyth do tabuleiro atual será acrescentada automaticamente se não for indicada) e carregar em `Executar`!
Consulte a [documentação do Popeye](https://github.com/thomas-maeder/popeye/blob/master/py-engl.txt) para saber mais.
Depois de concluído o cálculo, pode também reproduzir as soluções.

Sugestões:
1. Os imitadores são representados, por predefinição, por um círculo neutro (`-c`).
Se houver algum no tabuleiro, o comando `condition` correspondente será acrescentado automaticamente à sua entrada.
2. Pode utilizar as teclas de seta para a esquerda/direita (ou as teclas A/D) para percorrer rapidamente o histórico de jogadas.

Agradecemos a [Dmitri Turevski](https://github.com/dturevski) por partilhar os seus conhecimentos sobre o Popeye.

### Stockfish

Esta ferramenta integra o [Stockfish.js](https://github.com/nmrugg/stockfish.js),
baseado na versão mais recente (v16) do [Stockfish](https://github.com/official-stockfish/Stockfish),
um dos motores de xadrez ortodoxo mais fortes. Devido ao tamanho do seu modelo,
os módulos do Stockfish não são transferidos antecipadamente na primeira visita,
mas, uma vez transferidos, ficam guardados em cache de forma permanente.

Quando o "Modo de estudo" está ativado, a posição é tratada como um estudo,
e a ferramenta procura encontrar a sequência de solução única mais longa contra as melhores defesas.

### Syzygy

Ao utilizar a [API do Syzygy](https://github.com/lichess-org/lila-tablebase),
o FEN Tool consegue determinar completamente todos os estudos com até 7 peças.
Tal como no modo de estudo do Stockfish, continua também a procurar as respostas únicas
das Brancas contra as "melhores" defesas das Pretas.

### Modo de jogo

Esta ferramenta permite jogar no tabuleiro montado e registar as jogadas.
Só é suportado o xadrez ortodoxo.
Existem três modos diferentes:

1. Normal: pode ser utilizado em problemas de mate direto e de mate de ajuda.
2. Permitir passar a vez: pode ser utilizado, por exemplo, em problemas de mate de ajuda em série.
3. Retro: joga-se para trás; utilizado em problemas de análise retrógrada.

### PDB

Pode obter um problema do PDB através do respetivo número de ID
ou procurar um problema a partir da posição (as peças feéricas não são suportadas na pesquisa).
Também é possível gerar a sintaxe de edição do tabuleiro do PDB (com suporte para peças feéricas),
que pode ser utilizada ao adicionar ou editar um problema no PDB.

### YACPDB

É semelhante à ferramenta PDB, com a possibilidade adicional de copiar o FEN no formato do YACPDB.
Repare que a rotação não é suportada na sintaxe de edição do tabuleiro.

### BBS

Esta ferramenta destina-se a fóruns BBS de Taiwan, como o PTT, pelo que só é apresentada em Taiwan.
Gera texto BBS a cores (com anotações em chinês tradicional)
que pode ser colado diretamente nas publicações.

<br>

## 🖼️ Partilhar imagens

Existem várias formas de partilhar as imagens geradas por esta ferramenta:

- Em dispositivos móveis, pode utilizar o botão `Partilhar imagem` para partilhar rapidamente com outras aplicações.\
  Nota: o Firefox para Android não suporta a partilha direta de imagens
  e, nesse caso, partilhará antes o URL da imagem.
- Em computadores, pode copiar a imagem com o botão `Copiar imagem` e colá-la noutras aplicações.
- Pode também gerar um URL que representa a imagem com o botão `Criar URL da imagem`.\
  Atualmente, este serviço é fornecido pelo [imgBB](https://imgbb.com/).

<br>

## 🖥️ API

Para adicionar imagens geradas às suas páginas web, pode, naturalmente, utilizar o botão `Criar URL da imagem`.
No entanto, esta abordagem tem várias desvantagens:
1. Cada imagem gera tráfego de transferência adicional quando os visitantes acedem ao seu site,
   o que lhes proporciona uma navegação mais lenta.
2. Como os URL gerados dependem de um serviço de terceiros,
   não há garantia de que se mantenham para sempre.
3. Só é possível gerar uma imagem fixa, que não se adapta à densidade de píxeis
   nem às definições de tipo de letra do dispositivo do utilizador.

Uma abordagem mais recomendada é utilizar uma das nossas API.
Esta ferramenta utiliza um service worker para guardar em cache todos os recursos,
pelo que, depois de o utilizador ter carregado uma instância, as nossas API funcionam muito rapidamente
e não geram qualquer tráfego adicional para os visitantes.
Além disso, como esta ferramenta está alojada no GitHub Pages, deverá durar
muito mais do que a maioria dos outros serviços. E a imagem gerada adapta-se
automaticamente à densidade de píxeis e ao tipo de letra do dispositivo, para obter a melhor qualidade.
Por fim, a imagem gerada será atualizada juntamente com a ferramenta,
caso esta introduza melhorias na qualidade da imagem.

Disponibilizamos dois modos diferentes.

### Modo incorporado

Se apenas pretende adicionar rapidamente uma ou duas imagens à sua página, o modo incorporado é o indicado.
Pode utilizá-lo adicionando um `<iframe>` à sua página, da seguinte forma:
```html
<iframe src="https://mutsuntsai.github.io/fen-tool/gen/?fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR" style="border:none;width:354px;height:354px"></iframe>
```
O código pode ser gerado com o botão `Copiar código HTML para incorporar`.

### Modo SDK

Se precisa de adicionar muitas imagens ao seu site,
não pretende utilizar `<iframe>` por qualquer motivo
ou precisa de alterar a imagem dinamicamente,
o modo SDK é o indicado. Para o utilizar,
adicione primeiro o nosso script do SDK à sua página web, da seguinte forma:

```html
<script src="https://mutsuntsai.github.io/fen-tool/sdk.js"
	data-size="26" data-set="alpha" data-bg="gray"></script>
```

Pode ser colocado em qualquer sítio, mas de preferência na secção `<head>`. 
Os atributos `data-` deste exemplo dão uma ideia de como definir as opções globais do tabuleiro.
Não precisa de se preocupar com os pormenores,
pois o nosso botão `Copiar etiqueta script do SDK` ajuda a gerá-la com base nas suas definições
(exceto o padrão do tabuleiro e as dimensões personalizadas, que não são incluídos por razões práticas).

#### Opções do tabuleiro

| Atributo | Descrição |
|---|---|
| `data-size` | Tamanho da casa em píxeis (predefinição: 26) |
| `data-set` | Nome do conjunto de peças (por exemplo, `alpha`, `merida`) |
| `data-bg` | Cor de fundo (por exemplo, `gray`, `brown`) |
| `data-pattern` | Padrão do tabuleiro |
| `data-border` | Padrão da moldura |
| `data-black-white` | Peça neutra branca/preta (ativado pela presença do atributo) |
| `data-coordinates` | Mostrar coordenadas (ativado pela presença do atributo) |
| `data-sn` | Utilizar S para o cavalo (ativado pela presença do atributo) |

Depois, basta fazer algo como isto:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR">
```

Desde que o `<img>` tenha o atributo `fen`, o nosso SDK deteta-o e converte-o automaticamente na imagem real. Pode também adicionar atributos `data-` ao `<img>` para substituir as opções globais, por exemplo:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"
	data-size="32" data-pattern="inverted">
```

Uma grande vantagem do modo SDK é permitir controlar a imagem dinamicamente com JavaScript. Por exemplo:

```js
const img = document.getElementById("myImg");
img.setAttribute("fen", "8/8/8/8/8/8/8/8"); // Assign a new FEN
img.dataset.size = 38; // Change option
```

E a imagem é atualizada automaticamente. Pode também adicionar ou remover elementos `<img>` dinamicamente, e tudo funciona sem mais.

O mecanismo interno do nosso SDK é também compatível com a maioria das frameworks de front-end. Por exemplo, com o [Vue.js](https://vuejs.org/) pode fazer o seguinte:

```html
<img v-if="shouldShowBoard" :fen="myFEN" :data-size="mySize">
```

<br>

## 🖥️ API de reprodução do Popeye (experimental)

Se pretende incorporar na sua página web a reprodução interativa de soluções do Popeye,
pode utilizar a nossa API de reprodução do Popeye. Esta disponibiliza dois Web Components:
`<popeye-board>` para o tabuleiro e `<popeye-solution>` para o painel interativo da solução.
Foram concebidos como dois elementos separados para que tenha controlo total sobre a sua disposição e posicionamento,
e pode utilizar CSS para personalizar o tamanho e o aspeto de cada componente de forma independente.

### Início rápido

Primeiro, adicione o script à sua página:

```html
<!-- data- attributes are global settings -->
<script src="https://mutsuntsai.github.io/fen-tool/popeye.js"
    data-size="26" data-set="alpha"></script>
```

Em seguida, utilize os dois componentes em conjunto:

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

### Copiar etiquetas da API

No painel da ferramenta Popeye da aplicação principal, depois de executar uma solução, pode utilizar o botão `Copiar etiquetas da API`
para copiar para a área de transferência código HTML pronto a utilizar para `<popeye-board>` e `<popeye-solution>`.
O código gerado inclui as definições atuais do tabuleiro e o mapeamento de peças,
pelo que pode colá-lo diretamente na sua página web.

### `<popeye-board>`

Este componente desenha o canvas do tabuleiro.
Suporta as mesmas opções de tabuleiro `data-` que o modo SDK (ver [Opções do tabuleiro](#opções-do-tabuleiro) acima).
Estas podem ser definidas globalmente na etiqueta `<script>` ou localmente em cada elemento `<popeye-board>`.

### `<popeye-solution>`

Este componente analisa o resultado do Popeye e apresenta-o como passos interativos nos quais se pode clicar.
Utilize o atributo `for` para o associar a um `<popeye-board>` através do respetivo `id`.

Espera dois elementos filhos `<script type="text/plain">`:

- `<script type="text/plain" data-input>`: a entrada do Popeye (descrição do problema).
- `<script type="text/plain" data-output>`: a saída em bruto do Popeye (texto da solução).

Utilizar `<script type="text/plain">` em vez de `<template>` garante que a indentação com espaços em branco
(que é significativa na saída do Popeye) é preservada pelos formatadores de HTML.

#### Atributos

| Atributo | Descrição |
|---|---|
| `for` | **Obrigatório.** O `id` do `<popeye-board>` associado. |
| `data-piece-map` | Mapeamento personalizado de peças feéricas, sob a forma de pares `KEY=VALUE` separados por vírgulas (por exemplo, `*2Q=G,C=I`). |

#### Navegação

O componente `<popeye-board>` inclui botões de navegação (primeiro, anterior, seguinte, último) por baixo do tabuleiro.
Quando o painel da solução tem o foco, pode também utilizar atalhos de teclado:

| Tecla | Ação |
|---|---|
| Esquerda / Cima | Passo anterior |
| Direita / Baixo | Passo seguinte |
| Home | Primeiro passo |
| End | Último passo |


<br>

## ⚜️ Créditos dos conjuntos de peças

- `1Echecs` foi concebido por Christian Poisson.
- `Alpha` foi concebido por Eric Bentzen.
- `Good Companion` foi concebido por David L. Brown.
- `Kilfiger` foi concebido por James Kilfiger [The Difficult Type](http://james.kilfiger.googlepages.com/).\
  O nome original do tipo de letra é simplesmente "Chess". Ligeiramente modificado para esta aplicação.
- `Merida` foi concebido por Armando Hernandez Marroquin.
- [`MPChess`](https://github.com/chupinmaxime/mpchess) foi concebido por Maxime Chupin. Ligeiramente modificado para esta aplicação.
- [`Skak`](https://github.com/lehoff/skak) foi concebido por Piet Tutelaers e modificado por Torben Hoffmann.


## Instruções de compilação

Para compilar e executar este projeto, precisará do seguinte:
- [Node.js](https://nodejs.org/)
- [PNPM](https://pnpm.io/) (recomendado em vez do NPM); em seguida, execute o seguinte na pasta do projeto: `pnpm install`.

Depois, pode executar o projeto da seguinte forma:

```bash
pnpm start
```

Isto irá compilar o projeto e iniciar o servidor de desenvolvimento.

Para compilar e iniciar o servidor de produção, execute o seguinte:

```bash
pnpm build
pnpm preview
```
