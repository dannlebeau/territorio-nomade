# Territorio Nómade

Mapa histórico interactivo. Una línea de tiempo en la parte inferior va revelando imperios,
civilizaciones y hechos puntuales (concilios, edictos, tratados, batallas, leyes) a medida
que avanza, desde las primeras ciudades sumerias hasta la Alta Edad Media. Dominio previsto:
`www.territorionomade.cl`.

## Qué incluye

- `index.html`: la app completa (mapa Leaflet + línea de tiempo + panel de detalle).
- `assets/js/eventos.js`: **el contenido histórico**. Es el único archivo que hay que tocar
  para agregar más imperios o eventos; no hace falta tocar el HTML ni `app.js`.
- `assets/js/app.js`: lógica del mapa (niebla de descubrimiento, marcadores, línea de tiempo,
  panel de detalle, reproducción automática).
- `acerca-de.html`: explica qué tan precisas son las "fronteras" del mapa, de dónde sale la
  información, y cómo ampliar el contenido.
- `privacidad.html`: política de privacidad de referencia.
- `dev-server.js`: servidor estático mínimo para probar en `localhost`.

Sitio 100% estático (HTML + CSS inline + JS vanilla), sin backend ni base de datos propia.

## Cómo funciona el mapa

- **Mapa base**: [Leaflet](https://leafletjs.com/) sobre teselas gratuitas de CARTO/OpenStreetMap,
  con un filtro CSS (sepia, bajo contraste) para que se vea como un mapa antiguo. Es geografía
  **moderna** usada solo como referencia visual, no un mapa histórico real (ver "Qué tan
  precisas son las fronteras" en `acerca-de.html`).
- **Territorios**: cada imperio/civilización en `TERRITORIOS` (`eventos.js`) tiene un rango de
  años (`inicio`/`fin`), unas coordenadas centrales, y un `radioKm` aproximado que define el
  círculo que se "revela" en el mapa. No son fronteras históricas verificadas.
- **Eventos**: cada entrada en `EVENTOS` es puntual (un año, no un rango), con un `tipo`
  (`imperio` se usa solo para los territorios; los eventos usan `hito`, `ley`, `concilio`,
  `edicto`, `tratado`, `batalla`) que define color e ícono del marcador.
- **Niebla de descubrimiento**: un polígono oscuro cubre el mapa completo, con "agujeros"
  circulares alrededor de cada territorio activo en el año actual (`circuloComoAnillo()` en
  `app.js`, usando un polígono Leaflet con relleno *evenodd*). Al mover la línea de tiempo, se
  recalcula en cada cambio.
- **Panel de detalle**: al hacer clic en cualquier marcador, muestra nombre, fecha, tipo,
  descripción y un enlace real a Wikipedia en español
  (`https://es.wikipedia.org/wiki/<título verificado>`).

## Contenido de esta primera versión

12 territorios y 17 eventos, desde Sumeria (~3500 a.C.) hasta el Tratado de Verdún (843 d.C.),
centrados en el Viejo Mundo (Europa, norte de África, Oriente Próximo). Todos los enlaces de
Wikipedia se verificaron uno por uno contra la API pública de búsqueda de Wikipedia
(`es.wikipedia.org/w/api.php?action=query&list=search`) antes de cargarlos, para evitar
enlaces rotos o inventados.

Es un arco con principio y fin narrativo real (de las primeras ciudades a la fragmentación del
Imperio carolingio), pero es un punto de partida: no incluye América, el sur/este de Asia, el
África subsahariana, ni nada posterior al siglo IX. Ampliarlo es agregar entradas a
`assets/js/eventos.js`.

## Ver el sitio localmente

```bash
node dev-server.js
```

Abre `http://localhost:3000`. El mapa necesita conexión a internet (para las teselas de
CARTO/OpenStreetMap); también funciona con cualquier otro servidor estático (`npx serve .`).

## Pendiente

- Ampliar la cobertura geográfica y temporal (América, Asia oriental/meridional, África
  subsahariana, y todo lo posterior al siglo IX).
- Evaluar un mapa base pensado específicamente para cartografía histórica (hoy usa un mapa
  moderno con filtro visual, ver limitación en `acerca-de.html`).
- Dominio (`www.territorionomade.cl`) y hosting: el sitio es estático, se puede desplegar en
  cualquier hosting de archivos estáticos (Vercel, Netlify, GitHub Pages, etc.).
