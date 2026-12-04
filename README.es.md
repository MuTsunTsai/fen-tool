# FEN-Tool

[English](README.md) | [Čeština](README.cs.md) | [Deutsch](README.de.md) | **Español** | [Français](README.fr.md) | [Italiano](README.it.md) | [日本語](README.ja.md) | [Polski](README.pl.md) | [Português (Brasil)](README.pt-BR.md) | [Português (Portugal)](README.pt-PT.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md)

<p align="center">
<a href="https://www.buymeacoffee.com/mutsuntsai" target="_blank"><img width="235" height="50" src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=☕&slug=mutsuntsai&button_colour=6f431f&font_colour=ffffff&font_family=Lato&outline_colour=ffffff&coffee_colour=FFDD00" /></a>
</p>

Esta es una herramienta en línea rápida para editar FEN (notación Forsyth-Edwards) de ajedrez,
diseñada específicamente pensando en las necesidades de la comunidad de composición ajedrecística.

## 💡 Cómo usar

Simplemente arrastra y suelta las piezas desde la plantilla para colocarlas en el tablero,
o ingresa manualmente la sintaxis FFEN (ver más abajo) haciendo doble clic en las casillas.
Las opciones y herramientas deberían explicarse por sí solas en su mayoría.

¡También puedes instalar FEN Tool como una aplicación independiente en tu dispositivo!
Solo visita el sitio con Chrome (en dispositivos que no sean iPhone), Edge (en computadoras de escritorio) o Safari (en iPhone),
y usa la función "Instalar aplicación" (o "Agregar a la pantalla de inicio") de tu navegador para instalarla.

<br>

## ♟️ Notación

Esta herramienta admite toda la sintaxis [Fairy FEN](https://www.janko.at/Retros/d.htm) (de Joost de Heer). Un breve resumen:

- Usa `-` delante para indicar piezas neutrales (p. ej., `-k`).
- Usa `*` + un número para indicar rotación (p. ej., `*2Q`). Puede combinarse con piezas neutrales (p. ej., `-*3b`).
  **Consejo: en computadoras de escritorio, usa la rueda del mouse sobre las piezas para girarlas directamente. En dispositivos móviles, haz en su lugar un pequeño gesto de giro con los dedos.**
- Usa `'` + un solo carácter o `''` (son dos comillas simples, no una comilla doble) + dos caracteres para indicar texto (p. ej., `'A`, `''12`). Puede combinarse con la rotación (p. ej., `*1'A`).\
  Ten en cuenta que incluso puedes usar emojis con esta sintaxis (p. ej., `'🦆` o `'👨‍👩‍👧‍👦`; los emojis compuestos se reconocen como un solo carácter).  \
  Cabe mencionar que, con la sintaxis FFEN, no es posible escribir el propio carácter `'`.\
  **Consejo: puedes ingresar directamente un texto de 1 o 2 caracteres en una casilla, y se convertirá automáticamente a la sintaxis FFEN si no coincide con ninguna sintaxis existente.**
- Se pueden usar los cuatro marcadores definidos en FFEN: `c` (círculo), `x` (cruz), `s` (cuadrado) y `t` (triángulo).\
  Ten en cuenta que, si la opción "Usar S para el caballo" está activada, para evitar ambigüedades usaremos `g` (de la palabra alemana "geviert") como marcador de cuadrado.\
  También admitimos dos marcadores adicionales: `a` (asterisco) y `d` (ficha de damas).
- Se admite la sintaxis de dimensiones de tablero personalizadas. Por ejemplo, `4/4/4/4` representa un tablero vacío de 4 x 4.

También puedes usar la notación feérica de [YACPDB](https://www.yacpdb.org/); por ejemplo, `(!b2)` significa lo mismo que `-*2b`.

<br>

## 🛠️ Herramientas adicionales

### Popeye

Esta herramienta integra [Popeye](https://github.com/thomas-maeder/popeye),
uno de los programas de resolución de problemas de ajedrez más potentes y populares.
Solo escribe la descripción del problema en el cuadro de entrada
(la notación Forsyth del tablero actual se agregará automáticamente si no la indicas) ¡y presiona `Ejecutar`!
Consulta la [documentación de Popeye](https://github.com/thomas-maeder/popeye/blob/master/py-engl.txt) para más información.
Cuando termine el cálculo, también puedes reproducir las soluciones.

Consejos:
1. Los imitadores se representan por defecto con un círculo neutral (`-c`).
Si hay alguno en el tablero, se agregará automáticamente el comando `condition` correspondiente a tu entrada.
2. Puedes usar las teclas izquierda/derecha (o las teclas A/D) para recorrer rápidamente el historial de jugadas.

Gracias a [Dmitri Turevski](https://github.com/dturevski) por compartir sus conocimientos sobre Popeye.

### Stockfish

Esta herramienta integra [Stockfish.js](https://github.com/nmrugg/stockfish.js),
basado en la versión más reciente (v16) de [Stockfish](https://github.com/official-stockfish/Stockfish),
uno de los motores de ajedrez ortodoxo más fuertes. Debido al tamaño de su modelo,
los módulos de Stockfish no se descargan de antemano en la primera visita,
pero una vez descargados quedan en caché de forma permanente.

Cuando el "Modo estudio" está activado, la posición se trata como un estudio
y se intenta encontrar la secuencia de solución única más larga contra las mejores defensas.

### Syzygy

Gracias a la [API de Syzygy](https://github.com/lichess-org/lila-tablebase),
FEN Tool puede resolver por completo todos los estudios de hasta 7 piezas.
Al igual que el modo estudio de Stockfish, también sigue buscando las respuestas únicas
de las blancas contra las "mejores" defensas de las negras.

### Modo de juego

Esta herramienta te permite jugar sobre el tablero preparado y registrar las jugadas.
Solo se admite el ajedrez ortodoxo.
Hay tres modos distintos:

1. Normal: se puede usar en problemas de mate directo y de mate ayudado.
2. Permitir pasar turno: se puede usar, por ejemplo, en problemas de mate ayudado en serie.
3. Retro: se juega hacia atrás; se usa en problemas de análisis retrógrado.

### PDB

Puedes obtener un problema de PDB mediante su número de ID,
o buscar un problema a partir de la posición (la búsqueda no admite piezas feéricas).
También puede generar la sintaxis de edición del tablero de PDB (con soporte para piezas feéricas),
que puedes usar al agregar o editar un problema en PDB.

### YACPDB

Es similar a la herramienta PDB, con la posibilidad adicional de copiar el FEN en el formato de YACPDB.
Ten en cuenta que la sintaxis de edición del tablero no admite la rotación.

### BBS

Esta herramienta es para foros BBS de Taiwán como PTT, por lo que solo se muestra en Taiwán.
Genera texto BBS en color (con anotaciones en chino tradicional)
que se puede pegar directamente en las publicaciones.

<br>

## 🖼️ Compartir imágenes

Hay varias formas de compartir las imágenes generadas por esta herramienta:

- En dispositivos móviles, puedes usar el botón `Compartir imagen` para compartirla rápidamente con otras aplicaciones.\
  Nota: Firefox para Android no admite compartir imágenes directamente,
  y en ese caso se compartirá la URL de la imagen en su lugar.
- En computadoras de escritorio, puedes copiar la imagen con el botón `Copiar imagen` y pegarla en otras aplicaciones.
- También puedes generar una URL que represente la imagen con el botón `Crear URL de imagen`.\
  Actualmente este servicio lo proporciona [imgBB](https://imgbb.com/).

<br>

## 🖥️ API

Para agregar imágenes generadas a tus páginas web, por supuesto puedes usar el botón `Crear URL de imagen`.
Sin embargo, este método tiene varias desventajas:
1. Cada imagen genera tráfico de descarga adicional cuando los visitantes entran a tu sitio web,
   lo que les ofrece una experiencia de navegación más lenta.
2. Como las URL generadas dependen de un servicio de terceros,
   no hay garantía de que duren para siempre.
3. Solo se puede generar una imagen fija que no se adapta a la densidad de píxeles
   ni a la configuración de fuentes del dispositivo del usuario.

Un método más recomendable es usar una de nuestras API.
Esta herramienta usa un service worker para almacenar en caché todos los recursos,
así que, una vez que el usuario ha cargado una instancia, nuestras API funcionan muy rápido
y no generan tráfico adicional para los visitantes.
Además, como esta herramienta está alojada en GitHub Pages, probablemente durará
mucho más que la mayoría de los otros servicios. Y la imagen generada se adapta
automáticamente a la densidad de píxeles y a la fuente del dispositivo para obtener la mejor calidad.
Por último, la imagen generada se actualizará junto con la herramienta
si esta incorpora mejoras en la calidad de imagen.

Ofrecemos dos modos distintos.

### Modo incrustado

Si solo quieres agregar rápidamente una o dos imágenes a tu página, el modo incrustado es para ti.
Puedes usarlo agregando un `<iframe>` a tu página, así:
```html
<iframe src="https://mutsuntsai.github.io/fen-tool/gen/?fen=rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR" style="border:none;width:354px;height:354px"></iframe>
```
El código se puede generar con el botón `Copiar código HTML para incrustar`.

### Modo SDK

Si necesitas agregar muchas imágenes a tu sitio,
no quieres usar `<iframe>` por cualquier motivo
o necesitas cambiar la imagen de forma dinámica,
el modo SDK es para ti. Para usarlo,
primero agrega nuestro script del SDK a tu página web, así:

```html
<script src="https://mutsuntsai.github.io/fen-tool/sdk.js"
	data-size="26" data-set="alpha" data-bg="gray"></script>
```

Puede colocarse en cualquier lugar, pero preferiblemente en la sección `<head>`. 
Los atributos `data-` de este ejemplo te dan una idea de cómo asignar las opciones globales del tablero.
No tienes que preocuparte por los detalles,
ya que nuestro botón `Copiar etiqueta script del SDK` te ayudará a generarla según tu configuración
(excepto el patrón del tablero y las dimensiones personalizadas, que no se incluyen por razones prácticas).

#### Opciones del tablero

| Atributo | Descripción |
|---|---|
| `data-size` | Tamaño de casilla en píxeles (predeterminado: 26) |
| `data-set` | Nombre del juego de piezas (p. ej., `alpha`, `merida`) |
| `data-bg` | Color de fondo (p. ej., `gray`, `brown`) |
| `data-pattern` | Patrón del tablero |
| `data-border` | Patrón del borde |
| `data-black-white` | Pieza neutral blanca/negra (se activa con su presencia) |
| `data-coordinates` | Mostrar coordenadas (se activa con su presencia) |
| `data-sn` | Usar S para el caballo (se activa con su presencia) |

Después, solo tienes que hacer algo como esto:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR">
```

Mientras el `<img>` tenga el atributo `fen`, nuestro SDK lo detectará y lo convertirá automáticamente en la imagen real. También puedes agregar atributos `data-` al `<img>` para sobrescribir las opciones globales, por ejemplo:

```html
<img fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"
	data-size="32" data-pattern="inverted">
```

Algo muy útil del modo SDK es que te permite controlar la imagen de forma dinámica con JavaScript. Por ejemplo:

```js
const img = document.getElementById("myImg");
img.setAttribute("fen", "8/8/8/8/8/8/8/8"); // Assign a new FEN
img.dataset.size = 38; // Change option
```

Y la imagen se actualizará automáticamente. También puedes agregar o quitar elementos `<img>` de forma dinámica, y simplemente funciona.

El mecanismo interno de nuestro SDK también es compatible con la mayoría de los frameworks de front-end. Por ejemplo, con [Vue.js](https://vuejs.org/) puedes hacer esto:

```html
<img v-if="shouldShowBoard" :fen="myFEN" :data-size="mySize">
```

<br>

## 🖥️ API de reproducción de Popeye (experimental)

Si quieres incrustar en tu página web una reproducción interactiva de soluciones de Popeye,
puedes usar nuestra API de reproducción de Popeye. Ofrece dos Web Components:
`<popeye-board>` para el tablero, y `<popeye-solution>` para el panel interactivo de la solución.
Están diseñados como dos elementos separados para que tengas control total sobre su disposición y posición,
y puedes usar CSS para personalizar el tamaño y la apariencia de cada componente de forma independiente.

### Inicio rápido

Primero, agrega el script a tu página:

```html
<!-- data- attributes are global settings -->
<script src="https://mutsuntsai.github.io/fen-tool/popeye.js"
    data-size="26" data-set="alpha"></script>
```

Luego, usa los dos componentes juntos:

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

### Copiar etiquetas de la API

En el panel de la herramienta Popeye de la aplicación principal, después de ejecutar una solución, puedes usar el botón `Copiar etiquetas de la API`
para copiar al portapapeles código HTML listo para usar de `<popeye-board>` y `<popeye-solution>`.
El código generado incluye la configuración actual del tablero y las asignaciones de piezas,
así que puedes pegarlo directamente en tu página web.

### `<popeye-board>`

Este componente dibuja el canvas del tablero.
Admite las mismas opciones de tablero `data-` que el modo SDK (consulta [Opciones del tablero](#opciones-del-tablero) más arriba).
Se pueden definir de forma global en la etiqueta `<script>` o de forma local en cada elemento `<popeye-board>`.

### `<popeye-solution>`

Este componente analiza la salida de Popeye y la muestra como pasos interactivos en los que se puede hacer clic.
Usa el atributo `for` para vincularlo a un `<popeye-board>` mediante su `id`.

Espera dos elementos hijos `<script type="text/plain">`:

- `<script type="text/plain" data-input>`: la entrada de Popeye (descripción del problema).
- `<script type="text/plain" data-output>`: la salida original de Popeye (texto de la solución).

Usar `<script type="text/plain">` en lugar de `<template>` garantiza que los formateadores de HTML conserven
la sangría con espacios en blanco (que es significativa en la salida de Popeye).

#### Atributos

| Atributo | Descripción |
|---|---|
| `for` | **Obligatorio.** El `id` del `<popeye-board>` vinculado. |
| `data-piece-map` | Asignación personalizada de piezas feéricas, como pares `KEY=VALUE` separados por comas (p. ej., `*2Q=G,C=I`). |

#### Navegación

El componente `<popeye-board>` incluye botones de navegación (primero, anterior, siguiente, último) debajo del tablero.
Cuando el panel de la solución tiene el foco, también puedes usar atajos de teclado:

| Tecla | Acción |
|---|---|
| Izquierda / Arriba | Paso anterior |
| Derecha / Abajo | Paso siguiente |
| Inicio | Primer paso |
| Fin | Último paso |


<br>

## ⚜️ Créditos de los juegos de piezas

- `1Echecs` fue diseñado por Christian Poisson.
- `Alpha` fue diseñado por Eric Bentzen.
- `Good Companion` fue diseñado por David L. Brown.
- `Kilfiger` fue diseñado por James Kilfiger [The Difficult Type](http://james.kilfiger.googlepages.com/).\
  El nombre original de la fuente es simplemente "Chess". Ligeramente modificado para esta aplicación.
- `Merida` fue diseñado por Armando Hernandez Marroquin.
- [`MPChess`](https://github.com/chupinmaxime/mpchess) fue diseñado por Maxime Chupin. Ligeramente modificado para esta aplicación.
- [`Skak`](https://github.com/lehoff/skak) fue diseñado por Piet Tutelaers y modificado por Torben Hoffmann.


## Instrucciones de compilación

Para compilar y ejecutar este proyecto, necesitarás lo siguiente:
- [Node.js](https://nodejs.org/)
- [PNPM](https://pnpm.io/) (recomendado en lugar de NPM); luego ejecuta lo siguiente en la carpeta del proyecto: `pnpm install`.

Después, puedes ejecutar el proyecto con lo siguiente:

```bash
pnpm start
```

Esto compilará el proyecto e iniciará el servidor de desarrollo.

Para compilar e iniciar el servidor de la versión de producción, ejecuta lo siguiente:

```bash
pnpm build
pnpm preview
```
