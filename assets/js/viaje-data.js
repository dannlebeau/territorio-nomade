// Ciudades y puntos de interés para el Modo Viaje. Mismo criterio que eventos.js: coordenadas
// reales y enlaces "wiki" verificados uno por uno contra la API de Wikipedia antes de cargarlos.
// Alcance de esta primera versión: pocas ciudades, bien verificadas (ver README.md).
const CIUDADES = [
  {
    id: 'sevilla',
    nombre: 'Sevilla',
    pais: 'España',
    lat: 37.3891, lng: -5.9845, zoom: 14,
    pois: [
      {
        id: 'alcazar-sevilla',
        nombre: 'Real Alcázar de Sevilla',
        lat: 37.3830, lng: -5.9903,
        descripcion: 'Palacio real en uso continuo desde el siglo XIV, con una mezcla única de estilos mudéjar, gótico y renacentista.',
        wiki: 'Real_Alcázar_de_Sevilla',
      },
      {
        id: 'catedral-sevilla',
        nombre: 'Catedral de Sevilla',
        lat: 37.3859, lng: -5.9931,
        descripcion: 'La catedral gótica más grande del mundo, construida sobre la antigua mezquita mayor almohade; su torre, la Giralda, era el antiguo alminar.',
        wiki: 'Catedral_de_Sevilla',
      },
      {
        id: 'plaza-espana-sevilla',
        nombre: 'Plaza de España',
        lat: 37.3772, lng: -5.9869,
        descripcion: 'Gran plaza semicircular construida para la Exposición Iberoamericana de 1929, con azulejos que representan a cada provincia española.',
        wiki: 'Plaza_de_España_(Sevilla)',
      },
      {
        id: 'torre-oro',
        nombre: 'Torre del Oro',
        lat: 37.3826, lng: -5.9963,
        descripcion: 'Torre almohade del siglo XIII construida a orillas del Guadalquivir para controlar el acceso al puerto de la ciudad.',
        wiki: 'Torre_del_Oro',
      },
      {
        id: 'santa-cruz-sevilla',
        nombre: 'Barrio de Santa Cruz',
        lat: 37.3860, lng: -5.9900,
        descripcion: 'Antiguo barrio judío de calles estrechas y patios floridos, uno de los núcleos más visitados del centro histórico.',
        wiki: 'Santa_Cruz_(Sevilla)',
      },
    ],
  },
  {
    id: 'santiago',
    nombre: 'Santiago',
    pais: 'Chile',
    lat: -33.4489, lng: -70.6693, zoom: 12,
    pois: [
      {
        id: 'cerro-san-cristobal',
        nombre: 'Cerro San Cristóbal',
        lat: -33.4257, lng: -70.6329,
        descripcion: 'El segundo cerro más alto de la ciudad, con el santuario de la Virgen de la Inmaculada Concepción y vistas panorámicas de Santiago.',
        wiki: 'Cerro_San_Cristóbal_(Chile)',
      },
      {
        id: 'palacio-la-moneda',
        nombre: 'Palacio de La Moneda',
        lat: -33.4429, lng: -70.6539,
        descripcion: 'Sede del gobierno de Chile, construida a fines del siglo XVIII originalmente como casa de moneda.',
        wiki: 'Palacio_de_la_Moneda',
      },
      {
        id: 'cerro-santa-lucia',
        nombre: 'Cerro Santa Lucía',
        lat: -33.4372, lng: -70.6417,
        descripcion: 'Cerro en pleno centro de Santiago, transformado en parque público en el siglo XIX; en su base fue fundada la ciudad en 1541.',
        wiki: 'Cerro_Santa_Lucía',
      },
      {
        id: 'barrio-bellavista',
        nombre: 'Barrio Bellavista',
        lat: -33.4300, lng: -70.6339,
        descripcion: 'Barrio bohemio al pie del cerro San Cristóbal, conocido por su vida nocturna, murales y la casa de Pablo Neruda, La Chascona.',
        wiki: 'Barrio_Bellavista',
      },
    ],
  },
];
