
import type { Status, TripDay } from '../../types/travel';

/* =====================================================
   MIÉRCOLES 9 DE DICIEMBRE
   COLMAR · COMIENZA LA MAGIA
   ===================================================== */

const activity = (
  time: string,
  title: string,
  place: string,
  duration: string,
  status: Status = 'previsto',
  priority: 1 | 2 | 3 = 1,
  note?: string,
) => ({
  time,
  title,
  place,
  duration,
  status,
  priority,
  note,
});

export const day09: TripDay = {
  day: '09',

  date: 'Miércoles · 9 diciembre',

  fullDate: '2026-12-09',

  title: 'Colmar, comienza la magia',

  tagline:
    'Casas de cuento, canales iluminados y villancicos desde las barcas: nuestra primera Navidad en Alsacia.',

  drive:
    'EuroAirport de Basilea → Lörrach → Colmar · aproximadamente 1 h 15 min de conducción desde Lörrach, sujeto al tráfico.',

  accommodation:
    'Apartamento de Colmar, próximo a la estación. Reserva confirmada. Entrada desde las 15:00. Aparcamiento disponible según las instrucciones del anfitrión.',

  parkingIds: [
    'colmar-montagne-verte',
  ],

  reservationIds: [
    'vuelo-ida',
    'taxi-top-car',
    'coche-sixt',
    'colmar',
  ],

  /* ===================================================
     ALTERNATIVAS Y PRIORIDADES
     =================================================== */

  weatherPlan:
    'Con lluvia, alternar el paseo con el Marché Couvert, el mercado interior del Koïfhus y las chocolaterías, según apertura. Comprobar si se mantienen los villancicos. Con lluvia intensa, reducir el recorrido.',

  trimPlan:
    'Si hay retrasos, dejar el equipaje e ir directamente a Petite Venise antes del espectáculo. Prescindir de los monumentos secundarios y reducir el número de mercados.',

  /* ===================================================
     GUÍA CULTURAL DE COLMAR
     =================================================== */

  towns: [
    {
      name: 'Colmar',

      country: 'Francia',

      description:
        'Colmar fue una ciudad imperial del Sacro Imperio Romano Germánico y un importante centro comercial y artesanal. Su patrimonio medieval y renacentista refleja la convivencia de tradiciones francesas y germánicas. Durante el Adviento, sus canales y casas de entramado de madera se llenan de luces y decoraciones.',

      /* ===============================================
         MERCADOS Y EXPERIENCIAS IMPRESCINDIBLES
         =============================================== */

      highlights: [




        'MERCADO DE PETITE VENISE · Place des Six Montagnes Noires. Mercado especialmente orientado a las familias, con decoraciones, dulces y ambiente de cuento. Es el más próximo a nuestra experiencia de los villancicos.',

        'MERCADO DE LA ANTIGUA ADUANA · Place de l’Ancienne Douane. Uno de los escenarios más atractivos por su arquitectura histórica, iluminación y proximidad al canal.',

        'MERCADO INTERIOR DEL KOÏFHUS · Artesanía y productos elaborados por creadores locales. Buena alternativa para resguardarnos del frío o de la lluvia durante su horario de apertura.',

        'MERCADO DE LOS DOMINICOS · Place des Dominicains. Puestos instalados junto a la iglesia gótica de los Dominicos. Destaca por el contraste entre la arquitectura religiosa y las decoraciones navideñas.',

        'MERCADO DE JEANNE D’ARC · Inspirado en las tradiciones rurales alsacianas. Interesante para descubrir productos regionales, quesos, dulces y especialidades gastronómicas.',

        'MERCADO GOURMET · Espacio dedicado a la gastronomía. Consultar el plano oficial de 2026 para confirmar su ubicación y sus horarios específicos, que pueden ser diferentes a los de los demás mercados.',



      ],

      /* ===============================================
         MONUMENTOS Y LUGARES DE INTERÉS
         =============================================== */

      monuments: [
        {
          id: 'petite-venise',

          name: 'Petite Venise · canales de la Lauch',

          priority: 1,

          description:
            'La Pequeña Venecia recibe su nombre de las viviendas situadas a ambos lados del río Lauch. Antiguamente pertenecía a un barrio habitado por agricultores, viticultores y barqueros. Hoy constituye la imagen más conocida de Colmar. Las fachadas de colores, los tejados inclinados y sus reflejos sobre el agua crean una estampa especialmente atractiva durante la Navidad. Nuestra visita coincidirá con el espectáculo de villancicos infantiles. Conviene observar el canal tanto desde los puentes como desde sus orillas y disfrutar del ambiente sin precipitarnos.',

          photo: {
            src: '/images/colmar1.jpg',
            alt: 'Petite Venise de Colmar durante la Navidad',
          },
        },

        {
          id: 'pont-turenne',

          name: 'Pont de Turenne',

          priority: 1,

          description:
            'El puente de la Rue Turenne es uno de los puntos más conocidos para contemplar la Petite Venise. Desde él se obtiene una perspectiva del canal enmarcado por viviendas alsacianas de diferentes colores. Es una parada fundamental para nuestras primeras fotografías familiares. Durante la celebración de los villancicos puede concentrarse mucha gente, por lo que conviene llegar con antelación y buscar una posición segura que permita observar el agua sin bloquear el paso de otros visitantes.',
        },

        {
          id: 'quai-poissonnerie',

          name: 'Quai de la Poissonnerie',

          priority: 1,

          description:
            'El antiguo muelle de la pescadería recuerda la época en que los pescadores vendían aquí sus capturas. Un incendio en 1706 destruyó numerosas viviendas y el barrio recuperó parte de su aspecto histórico gracias a las restauraciones del siglo XX. Hay que fijarse especialmente en la sucesión de fachadas, las estructuras de madera y la escasa anchura de algunas viviendas. Es uno de los mejores lugares para pasear junto al agua, contemplar las decoraciones navideñas y buscar una buena perspectiva de las barcas.',
        },

        {
          id: 'marche-couvert',

          name: 'Marché Couvert · Mercado cubierto',

          priority: 2,

          description:
            'Construido entre 1864 y 1865, el mercado cubierto representa una arquitectura diferente a la de las casas medievales. Combina ladrillo y una estructura metálica característica del siglo XIX. En su interior podemos descubrir productos regionales, panes, quesos, embutidos y otras elaboraciones gastronómicas. Su ubicación junto al canal lo convierte en una parada práctica durante el recorrido. Si está abierto, podemos aprovechar para entrar en calor y comprar productos para el desayuno del día siguiente.',
        },

        {
          id: 'maison-pfister',

          name: 'Maison Pfister',

          priority: 1,

          description:
            'Construida en 1537 para el comerciante Ludwig Scherer, combina elementos medievales con la arquitectura del Renacimiento. Destacan el mirador que sobresale de la esquina, la galería de madera y las pinturas que decoran sus muros con escenas religiosas y figuras alegóricas. Su riqueza ornamental refleja la posición social de la burguesía mercantil de la época. Debemos observar la fachada desde ambos lados de la esquina. No necesitamos visitar el interior: su principal interés está en los detalles exteriores.',
        },

        {
          id: 'koifhus',

          name: 'Koïfhus · Antigua Aduana',

          priority: 1,

          description:
            'La Antigua Aduana, terminada en 1480, refleja la importancia de Colmar como núcleo comercial. Las mercancías que llegaban a la ciudad pasaban por este edificio, que también desempeñó funciones administrativas. Durante nuestro paseo debemos fijarnos en su cubierta, las arcadas y los espacios que conectan la Grand’Rue con Rue des Marchands. La plaza situada junto al edificio constituye uno de los principales escenarios navideños y combina patrimonio arquitectónico, puestos de mercado y rincones iluminados.',
        },

        {
          id: 'saint-martin',

          name: 'Colegiata de Saint-Martin',

          priority: 2,

          description:
            'La colegiata es uno de los edificios góticos más destacados de Colmar. Su tamaño contrasta con las calles estrechas y las viviendas del entorno. Conviene observar sus portadas, los contrafuertes, las ventanas ojivales y los tonos cálidos de la piedra arenisca. Aunque suele recibir popularmente el nombre de catedral, su denominación histórica es colegiata. Si encontramos el templo abierto y disponemos de tiempo, podemos realizar una breve visita interior. De lo contrario, merece igualmente la pena contemplar su exterior iluminado.',
        },

        {
          id: 'maison-tetes',

          name: 'Maison des Têtes · Casa de las Cabezas',

          priority: 2,

          description:
            'Edificio de 1609 representativo del Renacimiento de influencia germánica. Su nombre procede de las numerosas cabezas y máscaras esculpidas que decoran la fachada. Destacan también su mirador central y la figura de un tonelero realizada por Auguste Bartholdi, el escultor nacido en Colmar que diseñó la Estatua de la Libertad. Es una parada exterior especialmente interesante para observar detalles escultóricos. La visitaremos únicamente si tenemos tiempo y energía después de recorrer los mercados principales.',
        },

        {
          id: 'maison-adolph',

          name: 'Maison Adolph',

          priority: 3,

          description:
            'Vivienda histórica que conserva elementos arquitectónicos de la segunda mitad del siglo XIV, especialmente en sus ventanas góticas. Las partes superiores reflejan modificaciones efectuadas posteriormente. Su interés consiste en mostrar cómo han evolucionado las viviendas urbanas de Colmar a lo largo de los siglos. Podemos identificarla durante nuestro paso por la plaza de la colegiata, sin necesidad de realizar un desplazamiento específico ni dedicarle demasiado tiempo.',
        },

        {
          id: 'rue-marchands',

          name: 'Rue des Marchands',

          priority: 2,

          description:
            'Calle histórica que reúne numerosas viviendas tradicionales y conecta varios puntos esenciales del casco antiguo. Su nombre recuerda la importancia que tuvo la actividad mercantil en la formación de Colmar. Durante el recorrido podemos observar estructuras de madera, ventanas ornamentadas, antiguos miradores y letreros comerciales. En Navidad, las decoraciones de los establecimientos y las luces crean un ambiente especialmente atractivo. Es una calle para recorrer despacio, mirando también hacia los pisos superiores de las casas.',
        },
      ],

      /* ===============================================
         RECORRIDO RECOMENDADO A PIE
         =============================================== */

      walk: [
        'Apartamento → Place de la Gare → Champ de Mars.',
        'Pont de Turenne → Place des Six Montagnes Noires.',
        'Quai de la Poissonnerie → Marché Couvert.',
        'Place de l’Ancienne Douane → Koïfhus.',
        'Rue des Marchands → Maison Pfister.',
        'Place de la Cathédrale → Saint-Martin y Maison Adolph.',
        'Dominicos, Jeanne d’Arc y Maison des Têtes: desvíos opcionales según tiempo y apertura.',
        'Regreso al apartamento a pie.',
      ],
    },
  ],

  /* ===================================================
     EXPERIENCIA NAVIDEÑA PRINCIPAL
     =================================================== */

  experience:
    'Coros infantiles interpretan canciones navideñas desde las barcas del río Lauch. Los reflejos de las luces sobre el agua convierten esta tradición en el momento más especial del día. Actividad gratuita al aire libre; consultar el programa municipal y la meteorología.',

  /* ===================================================
     PLANNING DETALLADO
     =================================================== */

  activities: [
    activity(
      '07:30',
      'Llegada al aeropuerto de Sevilla',
      'Aeropuerto de Sevilla',
      '2 h aproximadamente',
      'previsto',
      1,
      'Documentación, tarjetas de embarque y equipaje de mano.',
    ),

    activity(
      '09:35–12:15',
      'Vuelo Sevilla → Basilea',
      'easyJet EJU1034',
      '2 h 40 min',
      'confirmado',
      1,
      'Vuelo confirmado.',
    ),

    activity(
      '12:15–12:50',
      'Llegada y encuentro con el conductor',
      'EuroAirport de Basilea',
      '35 min',
      'previsto',
      1,
      'Salir por el sector francés; el conductor contactará por teléfono.',
    ),

    activity(
      '12:50',
      'Traslado privado a Lörrach',
      'EuroAirport → SIXT Lörrach',
      'Orientativo',
      'confirmado',
      1,
      'Traslado acordado para cinco personas: 55 €.',
    ),

    activity(
      '13:30',
      'Recogida del coche de alquiler',
      'SIXT Lörrach',
      '30 min estimados',
      'confirmado',
      1,
      'Revisar cobertura internacional, depósito, neumáticos de invierno y requisitos ambientales. Fotografiar el coche.',
    ),

    activity(
      '14:00',
      'Salida hacia Colmar',
      'Lörrach → Colmar',
      '1 h 15 min estimados',
      'previsto',
      1,
      'Priorizar vías principales.',
    ),

    activity(
      '15:15–15:30',
      'Llegada al apartamento',
      'Colmar · entorno de la estación',
      '15–30 min',
      'previsto',
      1,
      'Recoger llaves, aparcar según instrucciones del anfitrión y dejar equipaje.',
    ),

    activity(
      '15:45',
      'Salida hacia el casco histórico',
      'Apartamento → Champ de Mars → Petite Venise',
      '15–25 min estimados',
      'previsto',
      1,
      'Realizar toda la visita a pie.',
    ),

    activity(
      '16:00–16:30',
      'Primer paseo navideño',
      'Petite Venise y entorno',
      '30 min',
      'previsto',
      2,
      'Puestos y fachadas próximas al canal.',
    ),

    activity(
      '16:30–17:00',
      'Fotografías y búsqueda de ubicación',
      'Pont de Turenne y Quai de la Poissonnerie',
      '30 min',
      'previsto',
      1,
      'Buscar una posición segura para ver las barcas.',
    ),

    activity(
      '17:00–18:00',
      'Villancicos infantiles desde las barcas',
      'Pequeña Venecia · río Lauch',
      'Hasta 1 h prevista',
      'previsto',
      1,
      'Llegar con 30 min de antelación. Consultar https://colmar.fr/actualites/noel-pratique',
    ),

    activity(
      '18:00–18:55',
      'Mercados navideños imprescindibles',
      'Petite Venise y Place de l’Ancienne Douane',
      '55 min',
      'previsto',
      1,
      'Priorizar puestos cercanos antes del cierre previsto a las 19:00.',
    ),

    activity(
      '19:00–21:00',
      'Paseo por Colmar iluminada',
      'Koïfhus, Rue des Marchands, Maison Pfister y Saint-Martin',
      '2 h',
      'previsto',
      2,
      'Recorrer los monumentos principales; los secundarios son opcionales.',
    ),

    activity(
      '21:00–22:30',
      'Primera cena alsaciana',
      'Colmar',
      '1 h 30 min',
      'pendiente',
      2,
      'Flamm’Anna, Schwendi o Wistub Brenner. Consultar /gastronomia/. Sin reserva.',
    ),

    activity(
      '22:30',
      'Regreso al apartamento',
      'Colmar',
      '15–25 min estimados',
      'previsto',
      1,
      'Preparar la jornada siguiente.',
    ),

    activity(
      'Opcional',
      'Chocolate artesanal y dulces navideños',
      'Centro histórico de Colmar',
      'Según disponibilidad',
      'opcional',
      3,
      'L’Artémise u otras chocolaterías de la guía; trasladar al jueves si falta tiempo.',
    ),
  ],
};

/* =====================================================
   FUENTES DE CONSULTA
   =====================================================

   Patrimonio arquitectónico:
   https://colmar.fr/patrimoine-architectural

   Oficina de Turismo de Colmar:
   https://www.tourisme-colmar.com/

   Maison Pfister:
   https://www.tourisme-colmar.com/fr/toutes-les-fiches/F235008787_maison-pfister-colmar

   Información práctica de Navidad:
   https://colmar.fr/actualites/noel-pratique

   Los horarios comerciales, las actividades navideñas,
   las ubicaciones de los puestos y los tiempos de
   desplazamiento deben revisarse antes del viaje.

   ===================================================== */
