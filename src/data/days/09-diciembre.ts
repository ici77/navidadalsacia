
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
    'Con lluvia moderada, mantener el recorrido por Petite Venise utilizando ropa impermeable. Alternar los paseos exteriores con el Marché Couvert, si continúa abierto, las tiendas del centro, chocolaterías y el mercado interior del Koïfhus. Los villancicos se celebran al aire libre: comprobar posibles cambios o cancelaciones. Si llueve intensamente, reducir el recorrido y disfrutar de una merienda o cena en una winstub tradicional.',

  trimPlan:
    'Si el vuelo, el taxi o la recogida del coche se retrasan, ir directamente al apartamento, dejar el equipaje y caminar hacia Petite Venise. La prioridad absoluta es llegar antes de las 17:00 a los villancicos. Después, visitar los mercados que permanezcan abiertos y pasear por el casco antiguo iluminado. Podemos prescindir de Maison des Têtes, Maison Adolph y los mercados secundarios. Si estamos cansados, cenar pronto y regresar al apartamento.',

  /* ===================================================
     GUÍA CULTURAL DE COLMAR
     =================================================== */

  towns: [
    {
      name: 'Colmar',

      country: 'Francia',

      description:
        'Colmar es una de las ciudades históricas más representativas de Alsacia, una región situada entre Francia y Alemania cuya identidad combina ambas tradiciones culturales. Durante la Edad Media fue una ciudad imperial vinculada al Sacro Imperio Romano Germánico y desarrolló una importante actividad comercial y artesanal. Su prosperidad se refleja en las antiguas viviendas de mercaderes, los templos góticos y las plazas del casco histórico. Los canales de la Lauch recuerdan la actividad de pescadores, hortelanos y transportistas. Las casas de entramado de madera, conocidas como maisons à colombages, constituyen uno de sus rasgos más característicos. Durante el Adviento, la iluminación, las decoraciones de las fachadas y los mercados transforman sus calles en uno de los escenarios navideños más reconocibles de Europa. Nuestra visita se centrará en Petite Venise, los mercados y el patrimonio medieval y renacentista.',

      /* ===============================================
         MERCADOS Y EXPERIENCIAS IMPRESCINDIBLES
         =============================================== */

      highlights: [
        'IMPRESCINDIBLE · Villancicos infantiles desde las barcas iluminadas de Petite Venise. Experiencia principal de nuestra primera jornada, prevista entre las 17:00 y las 18:00.',

        'IMPRESCINDIBLE · Pasear junto a los canales de la Lauch y fotografiar las casas de entramado de madera desde Pont de Turenne y Quai de la Poissonnerie.',

        'IMPRESCINDIBLE · Maison Pfister y Koïfhus, dos edificios esenciales para comprender la prosperidad comercial de Colmar durante la Edad Media y el Renacimiento.',

        'MERCADO DE PETITE VENISE · Place des Six Montagnes Noires. Mercado especialmente orientado a las familias, con decoraciones, dulces y ambiente de cuento. Es el más próximo a nuestra experiencia de los villancicos.',

        'MERCADO DE LA ANTIGUA ADUANA · Place de l’Ancienne Douane. Uno de los escenarios más atractivos por su arquitectura histórica, iluminación y proximidad al canal.',

        'MERCADO INTERIOR DEL KOÏFHUS · Artesanía y productos elaborados por creadores locales. Buena alternativa para resguardarnos del frío o de la lluvia durante su horario de apertura.',

        'MERCADO DE LOS DOMINICOS · Place des Dominicains. Puestos instalados junto a la iglesia gótica de los Dominicos. Destaca por el contraste entre la arquitectura religiosa y las decoraciones navideñas.',

        'MERCADO DE JEANNE D’ARC · Inspirado en las tradiciones rurales alsacianas. Interesante para descubrir productos regionales, quesos, dulces y especialidades gastronómicas.',

        'MERCADO GOURMET · Espacio dedicado a la gastronomía. Consultar el plano oficial de 2026 para confirmar su ubicación y sus horarios específicos, que pueden ser diferentes a los de los demás mercados.',

        'GASTRONOMÍA · Buscar una chocolatería artesanal, probar bredele y compartir varias tartes flambées. Consultar las recomendaciones detalladas en nuestra página de gastronomía.',

        'FOTOGRAFÍAS · Pont de Turenne, Quai de la Poissonnerie, Place de l’Ancienne Douane, Maison Pfister y las fachadas iluminadas de Rue des Marchands.',

        'CONSEJO · Los mercados tienen prioridad antes de las 19:00. Después del cierre, podemos seguir disfrutando de las calles, los canales, las fachadas y la iluminación sin depender de los horarios comerciales.',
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
        '1. Salir del apartamento en dirección a Place de la Gare. Comenzar el recorrido sin necesidad de utilizar nuevamente el coche.',

        '2. Atravesar Champ de Mars en dirección al casco histórico. Si vamos justos de tiempo, elegir el camino más directo hacia Petite Venise.',

        '3. Llegar a Pont de Turenne antes de las 16:30, si es posible. Realizar las primeras fotografías del canal.',

        '4. Recorrer el entorno de Place des Six Montagnes Noires y Petite Venise. Visitar los puestos cercanos si disponemos de margen.',

        '5. Buscar una posición adecuada desde Pont de Turenne o Quai de la Poissonnerie para contemplar las barcas.',

        '6. Disfrutar de los villancicos infantiles previstos a las 17:00.',

        '7. Pasear por Quai de la Poissonnerie, contemplar las fachadas y acercarnos al Marché Couvert si continúa abierto.',

        '8. Continuar hacia Place de l’Ancienne Douane y el Koïfhus. Aprovechar los últimos minutos de apertura de los mercados.',

        '9. Si queda tiempo antes del cierre, acercarnos a los puestos de Jeanne d’Arc o los Dominicos. No intentar recorrer todos los mercados.',

        '10. Después de las 19:00, caminar por Rue des Marchands hasta Maison Pfister.',

        '11. Continuar hacia Place de la Cathédrale para contemplar Saint-Martin y Maison Adolph.',

        '12. Visitar Maison des Têtes únicamente si disponemos de tiempo y energía.',

        '13. Cenar en Flamm’Anna, Schwendi o alguna de las alternativas de nuestra guía gastronómica.',

        '14. Regresar caminando al apartamento por las calles iluminadas.',
      ],
    },
  ],

  /* ===================================================
     EXPERIENCIA NAVIDEÑA PRINCIPAL
     =================================================== */

  experience:
    'Villancicos infantiles desde las barcas iluminadas de Petite Venise. Esta tradición navideña reúne a coros infantiles que interpretan canciones de Navidad mientras navegan por los canales de la Lauch. Las luces de las embarcaciones y los reflejos de las viviendas sobre el agua convierten el espectáculo en una de las experiencias más especiales de Colmar. Horario previsto para nuestra visita: 17:00–18:00. Llegar con al menos 30 minutos de antelación. Actividad gratuita, al aire libre y sujeta a las condiciones meteorológicas. Consultar el programa municipal antes de acudir.',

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
      'Llevar documentación, tarjetas de embarque y equipaje preparado conforme a las condiciones de la tarifa contratada.',
    ),

    activity(
      '09:35–12:15',
      'Vuelo Sevilla → Basilea',
      'easyJet EJU1034',
      '2 h 40 min',
      'confirmado',
      1,
      'Comienza nuestro viaje navideño. Viajamos únicamente con equipaje de mano según las reservas contratadas.',
    ),

    activity(
      '12:15–12:50',
      'Llegada y encuentro con el conductor',
      'EuroAirport de Basilea',
      '35 min',
      'previsto',
      1,
      'Seguir las instrucciones de la empresa de taxi. Confirmar previamente el sector de salida del aeropuerto y el punto exacto de recogida.',
    ),

    activity(
      '12:50',
      'Traslado privado a Lörrach',
      'EuroAirport → SIXT Lörrach',
      'Orientativo',
      'pendiente',
      1,
      'Solicitud de traslado para cinco personas realizada a Top Car. Precio acordado de referencia: 55 €. Pendiente confirmar el punto exacto de encuentro y las condiciones en caso de retraso del vuelo.',
    ),

    activity(
      '13:30',
      'Recogida del coche de alquiler',
      'SIXT Lörrach',
      '30 min estimados',
      'confirmado',
      1,
      'Revisar documentación, depósito, cobertura internacional, neumáticos de invierno y procedimiento de devolución. Fotografiar el vehículo antes de salir. Confirmar requisitos medioambientales para circular por Francia.',
    ),

    activity(
      '14:00',
      'Salida hacia Colmar',
      'Lörrach → Colmar',
      '1 h 15 min estimados',
      'previsto',
      1,
      'Priorizar las vías principales y seguir la navegación según tráfico y condiciones meteorológicas. Evitar paradas innecesarias porque queremos llegar a los villancicos.',
    ),

    activity(
      '15:15–15:30',
      'Llegada al apartamento',
      'Colmar · entorno de la estación',
      '15–30 min',
      'previsto',
      1,
      'Recoger las llaves, acceder al aparcamiento siguiendo las instrucciones del anfitrión, guardar el equipaje y preparar ropa de abrigo. Si el vehículo no cabe, consultar las alternativas de aparcamiento indicadas por el anfitrión.',
    ),

    activity(
      '15:45',
      'Salida hacia el casco histórico',
      'Apartamento → Champ de Mars → Petite Venise',
      '15–25 min estimados',
      'previsto',
      1,
      'Dejamos el coche aparcado y realizamos toda la visita caminando. Llevar guantes, móvil cargado y calzado adecuado.',
    ),

    activity(
      '16:00–16:30',
      'Primer paseo navideño',
      'Petite Venise y entorno',
      '30 min',
      'previsto',
      2,
      'Primer contacto con las fachadas decoradas y los puestos próximos al canal. Podemos tomar un chocolate caliente para llevar, pero evitaremos cualquier parada que comprometa la llegada al espectáculo.',
    ),

    activity(
      '16:30–17:00',
      'Fotografías y búsqueda de ubicación',
      'Pont de Turenne y Quai de la Poissonnerie',
      '30 min',
      'previsto',
      1,
      'Buscar una buena posición junto al recorrido de las barcas. Si el puente está saturado, desplazarnos a otro punto seguro de la orilla.',
    ),

    activity(
      '17:00–18:00',
      'Villancicos infantiles desde las barcas',
      'Pequeña Venecia · río Lauch',
      'Hasta 1 h prevista',
      'previsto',
      1,
      'Nuestra experiencia imprescindible del día. Actividad gratuita y exterior. Horario según la planificación recopilada, sujeto al programa definitivo y a la meteorología. Información municipal: https://colmar.fr/actualites/noel-pratique',
    ),

    activity(
      '18:00–18:55',
      'Mercados navideños imprescindibles',
      'Petite Venise y Place de l’Ancienne Douane',
      '55 min',
      'previsto',
      1,
      'Priorizar los mercados próximos al canal y al Koïfhus. Comprar bredele, probar alguna bebida caliente y disfrutar de los puestos antes del cierre general previsto a las 19:00.',
    ),

    activity(
      '19:00–20:00',
      'Paseo por Colmar iluminada',
      'Koïfhus, Rue des Marchands, Maison Pfister y Saint-Martin',
      '1 h',
      'previsto',
      2,
      'Paseo arquitectónico y fotografías nocturnas. Maison Adolph queda de paso. Maison des Têtes es opcional. Si estamos cansados, podemos adelantar la cena.',
    ),

    activity(
      '20:00–21:30',
      'Primera cena alsaciana',
      'Colmar',
      '1 h 30 min',
      'pendiente',
      2,
      'Primera opción propuesta: Flamm’Anna, por su ubicación y sus tartes flambées. Alternativas: Schwendi Bier und Wistub, Wistub Brenner o el mercado gourmet si sigue abierto. Consultar precios, cartas y ubicaciones en /gastronomia/. No hay restaurante reservado.',
    ),

    activity(
      '21:30',
      'Regreso al apartamento',
      'Colmar',
      '15–25 min estimados',
      'previsto',
      1,
      'Regresar caminando, descansar y preparar la jornada del jueves. Dejar móviles cargando y comprobar la previsión meteorológica.',
    ),

    activity(
      'Opcional',
      'Chocolate artesanal y dulces navideños',
      'Centro histórico de Colmar',
      'Según disponibilidad',
      'opcional',
      3,
      'L’Artémise y las chocolaterías seleccionadas en nuestra página gastronómica son buenas opciones. Si no encontramos tiempo esta tarde, trasladar la experiencia a la cena o al regreso a Colmar del jueves.',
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
