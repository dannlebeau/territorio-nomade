# Territorio Nómade

Mapa interactivo con cuatro modos. El **Modo Historia** tiene una línea de tiempo en la parte
inferior que va revelando imperios, civilizaciones y hechos puntuales (concilios, edictos,
tratados, batallas, leyes) a medida que avanza, desde las primeras ciudades sumerias hasta el
Renacimiento. Los modos **Viaje**, **Deporte** y **Naturaleza** funcionan distinto: elegís una
ciudad y el mapa te muestra sus puntos de interés (lugares para visitar, estadios, o espacios
naturales). Dominio previsto: `www.territorionomade.cl`.

## Qué incluye

- `index.html`: Modo Historia (mapa Leaflet + línea de tiempo + panel de detalle).
- `viaje.html`, `deporte.html`, `naturaleza.html`: los otros tres modos, todos comparten el
  motor `assets/js/lugares.js`.
- `assets/js/eventos.js`: **el contenido del Modo Historia** (categorías, territorios, eventos).
  Es el único archivo que hay que tocar para agregar más historia; no hace falta tocar el HTML
  ni `app.js`.
- `assets/js/app.js`: lógica del Modo Historia (niebla de descubrimiento, marcadores, línea de
  tiempo por categorías, avanzar/retroceder, panel de detalle).
- `assets/js/lugares.js`: motor compartido de los modos Viaje/Deporte/Naturaleza (selector de
  ciudad, marcadores de puntos de interés, panel de detalle).
- `assets/js/viaje-data.js`, `assets/js/deporte-data.js`, `assets/js/naturaleza-data.js`: el
  contenido de cada uno de esos tres modos (ciudades y sus puntos de interés). Agregar una
  ciudad nueva es agregar una entrada a estos archivos, no tocar el HTML.
- `acerca-de.html`: explica qué tan precisas son las "fronteras" del Modo Historia, de dónde
  sale la información, y el alcance de cada modo.
- `privacidad.html`: política de privacidad de referencia.
- `dev-server.js`: servidor estático mínimo para probar en `localhost`.

Sitio 100% estático (HTML + CSS inline + JS vanilla), sin backend ni base de datos propia.

## Modo Historia: cómo funciona el mapa

- **Mapa base**: [Leaflet](https://leafletjs.com/) sobre teselas gratuitas de Esri (gris claro y gris oscuro, con datos de OpenStreetMap),
  con un filtro CSS (sepia, bajo contraste) para que se vea como un mapa antiguo. Es geografía
  **moderna** usada solo como referencia visual, no un mapa histórico real (ver "Qué tan
  precisas son las fronteras" en `acerca-de.html`).
- **Territorios**: cada imperio/civilización en `TERRITORIOS` (`eventos.js`) tiene un rango de
  años (`inicio`/`fin`), unas coordenadas centrales, y un `radioKm` aproximado que define el
  círculo que se "revela" en el mapa. No son fronteras históricas verificadas.
- **Eventos**: cada entrada en `EVENTOS` es puntual (un año, no un rango), con un `tipo`
  (`imperio` se usa solo para los territorios; los eventos usan `hito`, `ley`, `concilio`,
  `edicto`, `tratado`, `batalla`) que define color e ícono del marcador.
- **Categorías**: `CATEGORIAS` (`eventos.js`) agrupa toda la línea de tiempo en cuatro grandes
  períodos (Antigüedad, Alta Edad Media, Baja Edad Media, Renacimiento), usados como navegación
  rápida en vez de una barra larga con muchas marcas finas.
- **Niebla de descubrimiento**: un polígono oscuro cubre el mapa completo, con "agujeros"
  circulares alrededor de cada territorio activo en el año actual (`circuloComoAnillo()` en
  `app.js`, usando un polígono Leaflet con relleno *evenodd*). Al mover la línea de tiempo, se
  recalcula en cada cambio.
- **Navegación**: flechas de avanzar/retroceder saltan directo al próximo año "de interés"
  (un evento, o el inicio/fin de un territorio), en vez de moverse año por año; los chips de
  categoría saltan directo al inicio de ese período.
- **Panel de detalle**: al hacer clic en cualquier marcador, muestra nombre, fecha, tipo,
  descripción y un enlace real a Wikipedia en español
  (`https://es.wikipedia.org/wiki/<título verificado>`).

## Modos Viaje, Deporte y Naturaleza: cómo funcionan

Los tres comparten `assets/js/lugares.js`: un selector de ciudades en la parte inferior, que al
elegir una ciudad centra el mapa ahí (sin niebla ni filtro sepia, con teselas oscuras normales)
y muestra los puntos de interés de esa ciudad como marcadores. Cada punto de interés tiene
nombre, descripción y un enlace real a Wikipedia, igual que en el Modo Historia. Lo único que
cambia entre los tres modos es el archivo de datos que cargan y el color/ícono de los
marcadores (definido en un pequeño `LUGAR_CONFIG` inline en cada HTML).

## Contenido de esta primera versión

**Modo Historia**: 16 territorios y 29 eventos, desde Sumeria (~3500 a.C.) hasta la Paz de
Augsburgo (1555, dentro del rango hasta 1600), centrados en el Viejo Mundo (Europa, norte de
África, Oriente Próximo).

**Viaje/Deporte/Naturaleza**: dos ciudades (Sevilla y Santiago de Chile), con 2 a 5 puntos de
interés cada una según el modo.

Todos los enlaces de Wikipedia (historia y los tres modos de lugares) se verificaron uno por
uno contra la API pública de búsqueda de Wikipedia
(`es.wikipedia.org/w/api.php?action=query&list=search` o `action=query&titles=`) antes de
cargarlos, para evitar enlaces rotos o inventados.

Es un punto de partida deliberadamente acotado: el Modo Historia no incluye América antes de
1492, el sur/este de Asia, el África subsahariana, ni nada posterior al siglo XVI; los modos de
lugares cubren solo dos ciudades. Ampliarlo es agregar entradas a los archivos de datos
correspondientes.

## Ver el sitio localmente

```bash
node dev-server.js
```

Abre `http://localhost:3000`. El mapa necesita conexión a internet (para las teselas de
Esri); también funciona con cualquier otro servidor estático (`npx serve .`).

## Pendiente

- Ampliar la cobertura geográfica y temporal del Modo Historia (América, Asia oriental/meridional,
  África subsahariana, y todo lo posterior al siglo XVI).
- Agregar más ciudades a Viaje/Deporte/Naturaleza.
- Evaluar un mapa base pensado específicamente para cartografía histórica (hoy usa un mapa
  moderno con filtro visual, ver limitación en `acerca-de.html`).
- Dominio (`www.territorionomade.cl`) y hosting: el sitio es estático, se puede desplegar en
  cualquier hosting de archivos estáticos (Vercel, Netlify, GitHub Pages, etc.).
