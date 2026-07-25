// Ciudades y estadios para el Modo Deporte. Mismo criterio que eventos.js: coordenadas reales
// y enlaces "wiki" verificados uno por uno contra la API de Wikipedia antes de cargarlos.
const CIUDADES = [
  {
    id: 'sevilla',
    nombre: 'Sevilla',
    pais: 'España',
    lat: 37.3891, lng: -5.9845, zoom: 13,
    pois: [
      {
        id: 'sanchez-pizjuan',
        nombre: 'Estadio Ramón Sánchez-Pizjuán',
        lat: 37.3841, lng: -5.9709,
        descripcion: 'Estadio del Sevilla FC, inaugurado en 1958, escenario de partidos del Mundial de 1982 y de varias finales europeas.',
        wiki: 'Estadio_Ramón_Sánchez-Pizjuán',
      },
      {
        id: 'benito-villamarin',
        nombre: 'Estadio Benito Villamarín',
        lat: 37.3564, lng: -5.9819,
        descripcion: 'Estadio del Real Betis Balompié, uno de los recintos con mayor capacidad de Andalucía.',
        wiki: 'Estadio_Benito_Villamarín',
      },
    ],
  },
  {
    id: 'santiago',
    nombre: 'Santiago',
    pais: 'Chile',
    lat: -33.4489, lng: -70.6693, zoom: 11,
    pois: [
      {
        id: 'estadio-nacional',
        nombre: 'Estadio Nacional Julio Martínez Prádanos',
        lat: -33.4642, lng: -70.6114,
        descripcion: 'El estadio más grande de Chile, sede habitual de la selección nacional y de eventos deportivos y culturales masivos.',
        wiki: 'Estadio_Nacional_Julio_Martínez_Prádanos',
      },
      {
        id: 'estadio-monumental',
        nombre: 'Estadio Monumental',
        lat: -33.5175, lng: -70.6039,
        descripcion: 'Estadio de Colo-Colo, el club con más hinchada del país, ubicado en la comuna de Macul.',
        wiki: 'Estadio_Monumental_(Chile)',
      },
    ],
  },
];
