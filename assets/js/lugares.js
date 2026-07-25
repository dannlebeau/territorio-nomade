// Motor compartido por los modos "lugar -> puntos de interés" (Viaje, Deporte, Naturaleza).
// Cada página carga su propio *-data.js (que define CIUDADES) y declara un LUGAR_CONFIG
// con color e ícono antes de este script.

let mapaLugares, capaPois;

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function iconoPoi() {
  return L.divIcon({
    className: '',
    html: `<div class="poi-pin" style="background:${LUGAR_CONFIG.color}"><i class="fas ${LUGAR_CONFIG.icono}"></i></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

function abrirPanelLugar(poi, ciudad) {
  document.getElementById('panelCiudad').textContent = `${ciudad.nombre}, ${ciudad.pais}`;
  document.getElementById('panelNombre').textContent = poi.nombre;
  document.getElementById('panelDesc').textContent = poi.descripcion;
  document.getElementById('panelWiki').href = `https://es.wikipedia.org/wiki/${poi.wiki}`;
  document.getElementById('panelDetalle').classList.add('open');
}

function cerrarPanel() {
  document.getElementById('panelDetalle').classList.remove('open');
}

function renderPois(ciudad) {
  capaPois.clearLayers();
  ciudad.pois.forEach((poi) => {
    L.marker([poi.lat, poi.lng], { icon: iconoPoi() })
      .on('click', () => abrirPanelLugar(poi, ciudad))
      .addTo(capaPois);
  });
}

function seleccionarCiudad(ciudad) {
  mapaLugares.flyTo([ciudad.lat, ciudad.lng], ciudad.zoom, { duration: 0.8 });
  renderPois(ciudad);
  document.querySelectorAll('.ciudad-pill').forEach((el) => {
    el.classList.toggle('active', el.dataset.ciudad === ciudad.id);
  });
  cerrarPanel();
}

function initCiudades() {
  const wrap = document.getElementById('ciudadesWrap');
  wrap.innerHTML = CIUDADES.map((c) => `<button class="ciudad-pill" data-ciudad="${c.id}"><i class="fas fa-location-dot"></i> ${escapeHtml(c.nombre)}, ${escapeHtml(c.pais)}</button>`).join('');
  wrap.querySelectorAll('.ciudad-pill').forEach((el) => {
    el.addEventListener('click', () => {
      const ciudad = CIUDADES.find((c) => c.id === el.dataset.ciudad);
      seleccionarCiudad(ciudad);
    });
  });
}

function initMapaLugares() {
  mapaLugares = L.map('mapa', { zoomControl: true, worldCopyJump: false });
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19,
  }).addTo(mapaLugares);
  mapaLugares.attributionControl.setPosition('topright');
  capaPois = L.layerGroup().addTo(mapaLugares);
}

document.addEventListener('DOMContentLoaded', () => {
  initMapaLugares();
  initCiudades();
  document.getElementById('panelClose').addEventListener('click', cerrarPanel);
  seleccionarCiudad(CIUDADES[0]);
});
