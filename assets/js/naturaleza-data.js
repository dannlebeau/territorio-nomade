// Ciudades y espacios naturales para el Modo Naturaleza. Mismo criterio que eventos.js:
// coordenadas reales y enlaces "wiki" verificados uno por uno contra la API de Wikipedia.
const CIUDADES = [
  {
    id: 'sevilla',
    nombre: 'Sevilla',
    pais: 'España',
    lat: 37.3891, lng: -5.9845, zoom: 10,
    pois: [
      {
        id: 'parque-maria-luisa',
        nombre: 'Parque de María Luisa',
        lat: 37.3757, lng: -5.9880,
        descripcion: 'El principal parque público de Sevilla, con jardines de estilo romántico donados por la infanta María Luisa Fernanda en 1893.',
        wiki: 'Parque_de_María_Luisa',
      },
      {
        id: 'donana',
        nombre: 'Parque Nacional de Doñana',
        lat: 37.00, lng: -6.4333,
        descripcion: 'Uno de los humedales más importantes de Europa, refugio de aves migratorias y del lince ibérico, a las puertas de Sevilla.',
        wiki: 'Parque_nacional_y_natural_de_Doñana',
      },
    ],
  },
  {
    id: 'santiago',
    nombre: 'Santiago',
    pais: 'Chile',
    lat: -33.4489, lng: -70.6693, zoom: 10,
    pois: [
      {
        id: 'parque-metropolitano',
        nombre: 'Parque Metropolitano de Santiago',
        lat: -33.4230, lng: -70.6280,
        descripcion: 'El parque urbano más grande de Chile, que se extiende sobre el cerro San Cristóbal y cerros vecinos.',
        wiki: 'Parque_Metropolitano_de_Santiago',
      },
      {
        id: 'cajon-del-maipo',
        nombre: 'Cajón del Maipo',
        lat: -33.6383, lng: -70.3502,
        descripcion: 'Cañón cordillerano al sureste de Santiago, con ríos, termas y cerros, muy popular para excursiones de un día.',
        wiki: 'Cajón_del_Maipo',
      },
    ],
  },
];
