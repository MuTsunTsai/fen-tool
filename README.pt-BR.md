# FEN-Tool

[English](README.md) | [Čeština](README.cs.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [日本語](README.ja.md) | [Polski](README.pl.md) | **Português (Brasil)** | [Português (Portugal)](README.pt-PT.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md)

<p align="center">
<a href="https://www.buymeacoffee.com/mutsuntsai" target="_blank"><img width="235" height="50" src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=☕&slug=mutsuntsai&button_colour=6f431f&font_colour=ffffff&font_family=Lato&outline_colour=ffffff&coffee_colour=FFDD00" /></a>
</p>

Esta é uma ferramenta online rápida para editar FEN (notação Forsyth-Edwards) de xadrez,
desenvolvida especialmente pensando nas necessidades da comunidade de composição enxadrística.

## 💡 Como usar

Basta arrastar e soltar as peças do modelo para posicioná-las no tabuleiro,
ou digitar manualmente a sintaxe FFEN (veja abaixo) clicando duas vezes nas casas.
As opções e ferramentas devem ser, em sua maioria, autoexplicativas.

Você também pode instalar o FEN Tool como um aplicativo independente no seu dispositivo!
Basta acessar o site com o Chrome (em dispositivos que não sejam iPhone), o Edge (no computador) ou o Safari (no iPhone)
e usar a função "Instalar app" (ou "Adicionar à tela inicial") do seu navegador para instalá-lo.

<br>

## ♟️ Notação

Esta ferramenta suporta toda a sintaxe [Fairy FEN](https://www.janko.at/Retros/d.htm) (de Joost de Heer). Um breve resumo:

- Use `-` na frente para indicar peças neutras (por exemplo, `-k`).
- Use `*` + um número para indicar rotação (por exemplo, `*2Q`). Pode ser combinado com peças neutras (por exemplo, `-*3b`).
  **Dica: no computador, use a roda do mouse sobre as peças para girá-las diretamente. Em dispositivos móveis, faça um pequeno gesto de rotação com os dedos.**
- Use `'` + um caractere ou `''` (são dois apóstrofos, não uma aspa dupla) + dois caracteres para indicar texto (por exemplo, `'A`, `''12`). Pode ser combinado com rotação (por exemplo, `*1'A`).\
  Observe que você pode até usar emojis com essa sintaxe (por exemplo, `'🦆` ou `'👨‍👩‍👧‍👦`; emojis compostos são reconhecidos como um só caractere).  \
  Vale mencionar que, com a sintaxe FFEN, não é possível digitar o próprio caractere `'`.\
  **Dica: você pode digitar diretamente um texto de 1 ou 2 caracteres em uma casa, e ele será convertido automaticamente para a sintaxe FFEN se não corresponder a nenhuma sintaxe existente.**
- É possível usar os quatro marcadores definidos na FFEN: `c` (círculo), `x` (cruz), `s` (quadrado) e `t` (triângulo).\
  Observe que, se a opção "Usar S para o cavalo" estiver ativada, para evitar ambiguidade usaremos `g` (da palavra alemã "geviert") como marcador de quadrado.\
  Também suportamos dois marcadores adicionais: `a` (asterisco) e `d` (peça do jogo de damas).
- A sintaxe de dimensões personalizadas do tabuleiro é suportada. Por exemplo, `4/4/4/4` representa um tabuleiro vazio de 4 x 4.

Você também pode usar a notação feérica do [YACPDB](https://www.yacpdb.org/); por exemplo, `(!b2)` significa o mesmo que `-*2b`.

<br>

## 🛠️ Ferramentas adicionais

### Popeye

Esta ferramenta integra o [Popeye](https://github.com/thomas-maeder/popeye),
um dos solucionadores de problemas de xadrez mais poderosos e populares.
Basta colocar a descrição do problema na caixa de entrada
(a notação Forsyth do tabuleiro atual será adicionada automaticamente se não for informada) e clicar em `Executar`!
Consulte a [documentação do Popeye](https://github.com/thomas-maeder/popeye/blob/master/py-engl.txt) para saber mais.
Depois que o cálculo terminar, você também pode reproduzir as soluções.

Dicas:
1. Os imitadores são representados por padrão por um círculo neutro (`-c`).
Se houver algum no tabuleiro, o comando `condition` correspondente será adicionado automaticamente à sua entrada.
2. Você pode usar as setas para a esquerda/direita (ou as teclas A/D) para navegar rapidamente pelo histórico de lances.

Agradecimentos a [Dmitri Turevski](https://github.com/dturevski) por compartilhar seus conhecimentos sobre o Popeye.

### Stockfish

Esta ferramenta integra o [Stockfish.js](https://github.com/nmrugg/stockfish.js),
baseado na versão mais recente (v19) do [Stockfish](https://github.com/official-stockfish/Stockfish),
um dos motores de xadrez ortodoxo mais fortes. Devido ao tamanho do seu modelo,
os módulos do Stockfish não são baixados antecipadamente na primeira visita,
mas, depois de baixados, ficam em cache permanentemente.

Quando o "Modo estudo" está ativado, a posição é tratada como um estudo,
e a ferramenta tenta encontrar a sequência de solução única mais longa contra as melhores defesas.

### Syzygy

Usando a [API do Syzygy](https://github.com/lichess-org/lila-tablebase),
o FEN Tool consegue determinar completamente todos os estudos com até 7 peças.
Assim como no modo estudo do Stockfish, ele também continua buscando as respostas únicas
das Brancas contra as "melhores" defesas das Pretas.

### Modo de jogo

Esta ferramenta permite jogar no tabuleiro montado e registrar os lances.
Apenas o xadrez ortodoxo é suportado.
Há três modos diferentes:

1. Normal: pode ser usado em problemas de mate direto e de mate de ajuda.
2. Permitir passar a vez: pode ser usado, por exemplo, em problemas de mate de ajuda em série.
3. Retro: joga-se para trás; usado em problemas de análise retrógrada.

### PDB

Você pode obter um problema do PDB pelo número de ID
ou buscar um problema pela posição (peças feéricas não são suportadas na busca).
Também é possível gerar a sintaxe de edição do tabuleiro do PDB (com suporte a peças feéricas),
que pode ser usada ao adicionar ou editar um problema no PDB.

### YACPDB

É semelhante à ferramenta PDB, com a possibilidade adicional de copiar o FEN no formato do YACPDB.
Observe que a rotação não é suportada na sintaxe de edição do tabuleiro.

### BBS

Esta ferramenta é destinada a fóruns BBS de Taiwan, como o PTT, por isso só é exibida em Taiwan.
Ela gera texto BBS colorido (com anotações em chinês tradicional)
que pode ser colado diretamente nas postagens.

<br>

## 🖼️ Compartilhar imagens

Há várias maneiras de compartilhar as imagens geradas por esta ferramenta:

- Em dispositivos móveis, você pode usar o botão `Compartilhar imagem` para compartilhar rapidamente com outros aplicativos.\
  Observação: o Firefox para Android não suporta o compartilhamento direto de imagens
  e, nesse caso, compartilhará a URL da imagem.
- No computador, você pode copiar a imagem com o botão `Copiar imagem` e colá-la em outros aplicativos.
- Você também pode gerar uma URL que representa a imagem com o botão `Criar URL da imagem`.\
  Atualmente, esse serviço é fornecido pelo [imgBB](https://imgbb.com/).

<br>

## 🖥️ API

Para adicionar imagens geradas às suas páginas web, é claro que você pode usar o botão `Criar URL da imagem`.
No entanto, essa abordagem tem várias desvantagens:
1. Cada imagem gera tráfego extra de download quando os visitantes acessam o seu site,
   o que deixa a navegação deles mais lenta.
2. Como as URLs geradas dependem de um serviço de terceiros,
   não há garantia de que elas durem para sempre.
3. Só é possível gerar uma imagem fixa, que não se adapta à densidade de pixels
   nem às configurações de fonte do dispositivo do usuário.

Uma abordagem mais recomendada é usar uma das nossas APIs.
Esta ferramenta usa um service worker para armazenar em cache todos os recursos,
então, depois que o usuário carrega uma instância, nossas APIs rodam muito rápido
e não geram nenhum tráfego adicional para os visitantes.
Além disso, como esta ferramenta está hospedada no GitHub Pages, ela provavelmente durará
muito mais do que a maioria dos outros serviços. E a imagem gerada se adapta
automaticamente à densidade de pixels e à fonte do dispositivo para obter a melhor qualidade.
Por fim, a imagem gerada será atualizada junto com a ferramenta,
caso a ferramenta traga melhorias na qualidade da imagem.

Oferecemos dois modos diferentes.

### Modo incorporado

Se você só quer adicionar rapidamente uma ou duas imagens à sua página, o modo incorporado é para você.
Você pode usá-lo adicionando um `<iframe>` à sua página, assim:
```html
<iframe src="https://mutsuntsai.github.io/fen-tool/gen/?fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR" style="border:none;width:354px;height:354px"></iframe>
```
O código pode ser gerado com o botão `Copiar código HTML para incorporar`.

### Modo SDK

Se você precisa adicionar muitas imagens ao seu site,
não quer usar `<iframe>` por qualquer motivo
ou precisa alterar a imagem dinamicamente,
o modo SDK é para você. Para usá-lo,
primeiro adicione nosso script do SDK à sua página web, assim:

```html
<script src="https://mutsuntsai.github.io/fen-tool/sdk.js"
	data-size="26" data-set="alpha" data-bg="gray"></script>
```

Ele pode ser colocado em qualquer lugar, mas de preferência na seção `<head>`. 
Os atributos `data-` deste exemplo dão uma ideia de como definir as opções globais do tabuleiro.
Você não precisa se preocupar com os detalhes,
pois nosso botão `Copiar tag script do SDK` ajuda a gerá-la com base nas suas configurações
(exceto a coloração do tabuleiro e as dimensões personalizadas, que não são incluídas por razões práticas).

#### Opções do tabuleiro

| Atributo | Descrição |
|---|---|
| `data-size` | Tamanho da casa em pixels (padrão: 26) |
| `data-set` | Nome do conjunto de peças (por exemplo, `alpha`, `merida`) |
| `data-bg` | Cor de fundo (por exemplo, `gray`, `brown`) |
| `data-pattern` | Coloração do tabuleiro |
| `data-border` | Desenho da borda |
| `data-black-white` | Peça neutra branca/preta (ativado pela presença do atributo) |
| `data-coordinates` | Mostrar coordenadas (ativado pela presença do atributo) |
| `data-sn` | Usar S para o cavalo (ativado pela presença do atributo) |

Depois, basta fazer algo assim:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR">
```

Sempre que um `<img>` tiver o atributo `fen`, nosso SDK o detecta e o converte automaticamente na imagem real. Você também pode adicionar atributos `data-` ao `<img>` para substituir as opções globais, por exemplo:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"
	data-size="32" data-pattern="inverted">
```

Uma vantagem interessante do modo SDK é que ele permite controlar a imagem dinamicamente com JavaScript. Por exemplo:

```js
const img = document.getElementById("myImg");
img.setAttribute("fen", "8/8/8/8/8/8/8/8"); // Assign a new FEN
img.dataset.size = 38; // Change option
```

E a imagem será atualizada automaticamente. Você também pode adicionar ou remover elementos `<img>` dinamicamente, e tudo simplesmente funciona.

O mecanismo interno do nosso SDK também é compatível com a maioria dos frameworks de front-end. Por exemplo, com o [Vue.js](https://vuejs.org/) você pode fazer isto:

```html
<img v-if="shouldShowBoard" :fen="myFEN" :data-size="mySize">
```

<br>

## 🖥️ API de reprodução do Popeye (experimental)

Se você quiser incorporar à sua página web a reprodução interativa de soluções do Popeye,
pode usar nossa API de reprodução do Popeye. Ela oferece dois Web Components:
`<popeye-board>` para o tabuleiro e `<popeye-solution>` para o painel interativo da solução.
Eles foram projetados como dois elementos separados para que você tenha controle total sobre o layout e o posicionamento,
e você pode usar CSS para personalizar o tamanho e a aparência de cada componente de forma independente.

### Início rápido

Primeiro, adicione o script à sua página:

```html
<!-- data- attributes are global settings -->
<script src="https://mutsuntsai.github.io/fen-tool/popeye.js"
    data-size="26" data-set="alpha"></script>
```

Depois, use os dois componentes juntos:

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

### Copiar tags da API

No painel da ferramenta Popeye do aplicativo principal, depois de executar uma solução, você pode usar o botão `Copiar tags da API`
para copiar para a área de transferência um código HTML pronto para uso de `<popeye-board>` e `<popeye-solution>`.
O código gerado inclui as configurações atuais do tabuleiro e o mapeamento de peças,
então você pode colá-lo diretamente na sua página web.

### `<popeye-board>`

Este componente renderiza o canvas do tabuleiro.
Ele suporta as mesmas opções de tabuleiro `data-` que o modo SDK (veja [Opções do tabuleiro](#opções-do-tabuleiro) acima).
Elas podem ser definidas globalmente na tag `<script>` ou localmente em cada elemento `<popeye-board>`.

### `<popeye-solution>`

Este componente analisa a saída do Popeye e a renderiza como passos interativos e clicáveis.
Use o atributo `for` para vinculá-lo a um `<popeye-board>` pelo seu `id`.

Ele espera dois elementos filhos `<script type="text/plain">`:

- `<script type="text/plain" data-input>`: a entrada do Popeye (descrição do problema).
- `<script type="text/plain" data-output>`: a saída bruta do Popeye (texto da solução).

Usar `<script type="text/plain">` em vez de `<template>` garante que a indentação com espaços em branco
(que é significativa na saída do Popeye) seja preservada pelos formatadores de HTML.

#### Atributos

| Atributo | Descrição |
|---|---|
| `for` | **Obrigatório.** O `id` do `<popeye-board>` vinculado. |
| `data-piece-map` | Mapeamento personalizado de peças feéricas, como pares `KEY=VALUE` separados por vírgula (por exemplo, `*2Q=G,C=I`). |

#### Navegação

O componente `<popeye-board>` inclui botões de navegação (primeiro, anterior, próximo, último) abaixo do tabuleiro.
Quando o painel da solução está em foco, você também pode usar atalhos de teclado:

| Tecla | Ação |
|---|---|
| Esquerda / Cima | Passo anterior |
| Direita / Baixo | Próximo passo |
| Home | Primeiro passo |
| End | Último passo |


<br>

## ⚜️ Créditos dos conjuntos de peças

- `1Echecs` foi criado por Christian Poisson.
- `Alpha` foi criado por Eric Bentzen.
- `Good Companion` foi criado por David L. Brown.
- `Kilfiger` foi criado por James Kilfiger [The Difficult Type](http://james.kilfiger.googlepages.com/).\
  O nome original da fonte é simplesmente "Chess". Levemente modificado para este aplicativo.
- `Merida` foi criado por Armando Hernandez Marroquin.
- [`MPChess`](https://github.com/chupinmaxime/mpchess) foi criado por Maxime Chupin. Levemente modificado para este aplicativo.
- [`Skak`](https://github.com/lehoff/skak) foi criado por Piet Tutelaers e modificado por Torben Hoffmann.


## Instruções de compilação

Para compilar e executar este projeto, você vai precisar do seguinte:
- [Node.js](https://nodejs.org/)
- [PNPM](https://pnpm.io/) (recomendado em vez do NPM); em seguida, execute o seguinte na pasta do projeto: `pnpm install`.

Depois, você pode executar o projeto com o seguinte:

```bash
pnpm start
```

Isso vai compilar o projeto e iniciar o servidor de desenvolvimento.

Para compilar e iniciar o servidor de produção, execute o seguinte:

```bash
pnpm build
pnpm preview
```
