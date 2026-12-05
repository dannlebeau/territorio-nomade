// Territorio Nómade: mapa histórico interactivo. Usa Leaflet sobre un mapa base moderno
// (solo como referencia geográfica, ver acerca-de.html) y datos de assets/js/eventos.js.
// A medida que se mueve la línea de tiempo, se van revelando territorios y eventos: una
// "niebla" cubre lo que todavía no corresponde al año seleccionado.

const ANIO_MIN = -3500;
const ANIO_MAX = 1600;

const TIPO_META = {
  imperio: { label: 'Imperio / civilización', color: '#8b5cf6', icon: 'fa-chess-rook' },
  hito: { label: 'Hito histórico', color: '#a89a80', icon: 'fa-star' },
  ley: { label: 'Ley / código legal', color: '#3b82f6', icon: 'fa-scale-balanced' },
  concilio: { label: 'Concilio', color: '#d4a843', icon: 'fa-place-of-worship' },
  edicto: { label: 'Edicto', color: '#2dd4bf', icon: 'fa-scroll' },
  tratado: { label: 'Tratado', color: '#5cb85c', icon: 'fa-handshake' },
  batalla: { label: 'Batalla', color: '#e35b5b', icon: 'fa-shield-halved' },
};

const FOG_OUTER = [[-15, -25], [70, -25], [70, 75], [-15, 75]];

let map, capaMarcadores, capaNiebla;
let anioActual = ANIO_MIN;
let puntosClaveCache = null;

function formatAnio(anio) {
  return anio < 0 ? `${Math.abs(anio).toLocaleString('es-CL')} a.C.` : `${anio.toLocaleString('es-CL')} d.C.`;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Aproxima un círculo geográfico como un anillo de puntos lat/lng, para usarlo como
// "agujero" (zona revelada) dentro del polígono de niebla.
function circuloComoAnillo(lat, lng, radioKm, puntos = 40) {
  const anillo = [];
  const radioLat = radioKm / 111;
  const radioLng = radioKm / (111 * Math.cos((lat * Math.PI) / 180));
  for (let i = 0; i < puntos; i++) {
    const ang = (i / puntos) * 2 * Math.PI;
    anillo.push([lat + radioLat * Math.sin(ang), lng + radioLng * Math.cos(ang)]);
  }
  return anillo;
}

function territoriosActivos(anio) {
  return TERRITORIOS.filter((t) => t.inicio <= anio && (t.fin === null || anio <= t.fin));
}

function eventosRevelados(anio) {
  return EVENTOS.filter((e) => e.anio <= anio);
}

// Años "de interés" (donde pasa algo: un evento, o el inicio/fin de un territorio),
// para que avanzar/retroceder salten directo al próximo hecho en vez de año en año.
function puntosClave() {
  if (!puntosClaveCache) {
    const anios = new Set();
    EVENTOS.forEach((e) => anios.add(e.anio));
    TERRITORIOS.forEach((t) => {
      anios.add(t.inicio);
      if (t.fin !== null) anios.add(t.fin);
    });
    puntosClaveCache = [...anios].sort((a, b) => a - b);
  }
  return puntosClaveCache;
}

function avanzar() {
  const siguiente = puntosClave().find((a) => a > anioActual);
  irAAnio(siguiente !== undefined ? siguiente : ANIO_MAX);
}

function retroceder() {
  const anteriores = puntosClave().filter((a) => a < anioActual);
  irAAnio(anteriores.length ? anteriores[anteriores.length - 1] : ANIO_MIN);
}

function actualizarNiebla() {
  const activos = territoriosActivos(anioActual);
  const agujeros = activos.map((t) => circuloComoAnillo(t.lat, t.lng, t.radioKm));
  if (capaNiebla) map.removeLayer(capaNiebla);
  capaNiebla = L.polygon([FOG_OUTER, ...agujeros], {
    stroke: false,
    fillColor: '#0d0a06',
    fillOpacity: 0.8,
    interactive: false,
  }).addTo(map);
}

function iconoTerritorio(nombre) {
  return L.divIcon({
    className: '',
    html: `<div class="territorio-pin"><span class="dot"></span><span class="label">${escapeHtml(nombre)}</span></div>`,
    iconSize: null,
    iconAnchor: [7, 7],
  });
}

function iconoEvento(tipo) {
  const meta = TIPO_META[tipo] || TIPO_META.hito;
  return L.divIcon({
    className: '',
    html: `<div class="evento-pin" style="background:${meta.color}"><i class="fas ${meta.icon}"></i></div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  });
}

function renderMarcadores() {
  capaMarcadores.clearLayers();

  territoriosActivos(anioActual).forEach((t) => {
    L.marker([t.lat, t.lng], { icon: iconoTerritorio(t.nombre) })
      .on('click', () => abrirPanel(t, 'imperio'))
      .addTo(capaMarcadores);
  });

  eventosRevelados(anioActual).forEach((e) => {
    L.marker([e.lat, e.lng], { icon: iconoEvento(e.tipo) })
      .on('click', () => abrirPanel(e, e.tipo))
      .addTo(capaMarcadores);
  });
}

function actualizarUI() {
  document.getElementById('anioLabel').textContent = formatAnio(anioActual);
  document.getElementById('prevBtn').disabled = anioActual <= ANIO_MIN;
  document.getElementById('nextBtn').disabled = anioActual >= ANIO_MAX;
  actualizarCategoriaActiva();
  renderMarcadores();
  actualizarNiebla();
}

function irAAnio(anio) {
  anioActual = Math.max(ANIO_MIN, Math.min(ANIO_MAX, Math.round(anio)));
  actualizarUI();
}

// ---- Panel de detalle ----

function abrirPanel(item, tipo) {
  const meta = TIPO_META[tipo] || TIPO_META.hito;
  const panel = document.getElementById('panelDetalle');

  const tipoEl = document.getElementById('panelTipo');
  tipoEl.textContent = tipo === 'imperio' ? 'Imperio / civilización' : meta.label;
  tipoEl.style.background = meta.color;

  document.getElementById('panelNombre').textContent = item.nombre;

  const fechaEl = document.getElementById('panelFecha');
  if (tipo === 'imperio') {
    const finTxt = item.fin === null ? 'sigue existiendo después de este período' : formatAnio(item.fin);
    fechaEl.textContent = `${formatAnio(item.inicio)} — ${finTxt}`;
  } else {
    fechaEl.textContent = formatAnio(item.anio);
  }

  document.getElementById('panelDesc').textContent = item.descripcion;
  document.getElementById('panelWiki').href = `https://es.wikipedia.org/wiki/${item.wiki}`;

  panel.classList.add('open');
}

function cerrarPanel() {
  document.getElementById('panelDetalle').classList.remove('open');
}

// ---- Arranque ----

function initMapa() {
  map = L.map('mapa', {
    center: [32, 35],
    zoom: 4,
    minZoom: 3,
    maxZoom: 7,
    worldCopyJump: false,
    maxBounds: [[-40, -60], [75, 110]],
  });

  // Gris claro de Esri sin rótulos: CARTO ahora exige API key. Esri sirve hasta el zoom 16.
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
    attribution: '&copy; Esri, HERE, Garmin, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
    maxNativeZoom: 16,
  }).addTo(map);

  map.attributionControl.setPosition('topright');
  capaMarcadores = L.layerGroup().addTo(map);
}

function initCategorias() {
  const wrap = document.getElementById('categoriasWrap');
  wrap.innerHTML = CATEGORIAS.map((c) => `<button class="categoria-pill" data-anio="${c.inicio}">${escapeHtml(c.label)}</button>`).join('');
  wrap.querySelectorAll('.categoria-pill').forEach((el) => {
    el.addEventListener('click', () => irAAnio(Number(el.dataset.anio)));
  });
}

function actualizarCategoriaActiva() {
  const actual = CATEGORIAS.find((c) => c.inicio <= anioActual && anioActual <= c.fin) || CATEGORIAS[0];
  document.querySelectorAll('.categoria-pill').forEach((el) => {
    el.classList.toggle('active', Number(el.dataset.anio) === actual.inicio);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMapa();
  initCategorias();

  document.getElementById('prevBtn').addEventListener('click', retroceder);
  document.getElementById('nextBtn').addEventListener('click', avanzar);
  document.getElementById('panelClose').addEventListener('click', cerrarPanel);

  irAAnio(ANIO_MIN);
});
