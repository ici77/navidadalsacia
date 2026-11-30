
import type { Status, TripDay } from '../../types/travel';

/* =====================================================
   SÁBADO 12 DE DICIEMBRE
   RIBEAUVILLÉ · GENGENBACH · BADEN-BADEN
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

export const day12: TripDay = {
  day: '12',

  date: 'Sábado · 12 diciembre',

  fullDate: '2026-12-12',

  title: 'De la Navidad medieval a Baden-Baden',

  tagline:
    'Juglares en Alsacia, un calendario gigante en la Selva Negra y una cena de despedida en Baden-Baden.',

  drive:
    'Bischoffsheim → Bergheim/Ribeauvillé → Gengenbach → Baden-Baden → Rastatt (opcional) → aeropuerto FKB. Trayectos estimados; priorizar vías principales.',

  accommodation:
    'Sin alojamiento contratado para esta noche. Hotel cancelado. La cena y la espera nocturna no sustituyen el descanso del conductor; queda pendiente asegurar una alternativa segura antes de viajar.',

  parkingIds: [
    'ribeauville-cordon-schmidt',
    'gengenbach-schneckenmatt',
  ],

  /* ===================================================
     ALTERNATIVAS Y PRIORIDADES
     =================================================== */

  weatherPlan:
    'Con lluvia, alternar mercados con iglesias y cafeterías. Con hielo o niebla, aumentar los márgenes de conducción y evitar vías secundarias.',

  trimPlan:
    'Priorizar el mercado medieval y la ventana de las 18:00. Si hay retrasos, reducir el paseo por Baden-Baden y adaptar la cena. No conducir con fatiga.',

  towns: [

    /* =================================================
       RIBEAUVILLÉ
       ================================================= */

    {
      name: 'Ribeauvillé',

      country: 'Francia',

      description:
        'Ribeauvillé es una antigua ciudad medieval situada entre los viñedos alsacianos y las primeras elevaciones de los Vosgos. Su historia está estrechamente vinculada a los señores de Ribeaupierre, una poderosa familia nobiliaria que controló durante siglos este territorio. Los restos de tres castillos situados sobre la localidad recuerdan su importancia estratégica y defensiva.',

      highlights: [
        'Horario de referencia: 10:00–19:00; confirmar programa.',
        'Buscar demostraciones de oficios, músicos y personajes medievales.',
        'Probar platos calientes en los puestos; Schaal & Co como pausa opcional.',
        'Contemplar los castillos desde el pueblo, sin subir.',
      ],

      monuments: [
        {
          id: 'grand-rue',

          name: 'Grand’Rue · Calle histórica',

          priority: 1,

          description:
            'Grand’Rue constituye el principal eje histórico de Ribeauvillé y atraviesa buena parte del casco antiguo. Sus viviendas reflejan la prosperidad de comerciantes, artesanos y productores de vino durante los siglos medievales y renacentistas.',
        },

        {
          id: 'bouchers',

          name: 'Tour des Bouchers · Torre de los Carniceros',

          priority: 1,

          description:
            'La Torre de los Carniceros es uno de los monumentos más emblemáticos de Ribeauvillé. Su origen está relacionado con las antiguas fortificaciones medievales que dividían y protegían diferentes sectores de la ciudad.',
        },

        {
          id: 'sinne',

          name: 'Place de la Sinne',

          priority: 2,

          description:
            'Esta plaza recuerda la importancia que tuvo el comercio del vino en Ribeauvillé. Su nombre está relacionado con antiguas actividades de medición y control de recipientes utilizados en las transacciones comerciales.',
        },

        {
          id: 'fontaine-friedrich',

          name: 'Fontaine Friedrich',

          priority: 2,

          description:
            'Situada en Place de la Sinne, la fuente está vinculada al escultor André Friedrich, nacido en Ribeauvillé. Su presencia recuerda la importancia de las fuentes públicas como elementos funcionales y ornamentales de las ciudades históricas.',
        },

        {
          id: 'mairie',

          name: 'Hôtel de Ville · Ayuntamiento',

          priority: 2,

          description:
            'El ayuntamiento representa la evolución de Ribeauvillé como centro administrativo y comercial. Su arquitectura del siglo XVIII contrasta con las viviendas medievales y renacentistas de Grand’Rue.',
        },

        {
          id: 'menetriers',

          name: 'Maison des Ménétriers · Casa de los Juglares',

          priority: 1,

          description:
            'Esta casa histórica, también conocida como Pfifferhus, recuerda una de las tradiciones más singulares de Ribeauvillé: la de los músicos ambulantes y juglares. Los señores de Ribeaupierre estuvieron históricamente vinculados a la protección y organización de estas agrupaciones musicales.',
        },

        {
          id: 'saint-gregoire',

          name: 'Iglesia Saint-Grégoire',

          priority: 2,

          description:
            'La iglesia de Saint-Grégoire constituye uno de los principales testimonios del patrimonio religioso medieval de Ribeauvillé. Su arquitectura conserva elementos góticos que recuerdan la importancia de la localidad durante aquella etapa histórica.',
        },

        {
          id: 'saint-augustin',

          name: 'Antigua iglesia y conjunto de los Agustinos',

          priority: 2,

          description:
            'La presencia de los Agustinos en Ribeauvillé recuerda el papel que desempeñaban las comunidades religiosas en la organización de las ciudades medievales. Los conventos y sus iglesias estaban relacionados con la vida espiritual, la asistencia y la actividad cultural de las poblaciones.',
        },

        {
          id: 'castles',

          name: 'Los tres castillos de Ribeaupierre',

          priority: 2,

          description:
            'Sobre Ribeauvillé se levantan las ruinas de tres castillos medievales: Saint-Ulrich, Girsberg y Haut-Ribeaupierre. Su posición elevada permitía controlar el territorio, los accesos al valle y las rutas comerciales.',
        },

        {
          id: 'saint-ulrich',

          name: 'Castillo de Saint-Ulrich',

          priority: 3,

          description:
            'Saint-Ulrich es el más destacado de los tres castillos por la importancia y extensión de sus restos. Fue una de las principales residencias de los señores de Ribeaupierre y conserva elementos que permiten imaginar la organización de una fortaleza nobiliaria medieval.',
        },

        {
          id: 'girsberg',

          name: 'Castillo de Girsberg',

          priority: 3,

          description:
            'El castillo de Girsberg se encuentra sobre una elevación rocosa próxima a Saint-Ulrich. Su posición aprovecha las características naturales del terreno para reforzar la defensa de la construcción.',
        },

        {
          id: 'haut-ribeaupierre',

          name: 'Castillo de Haut-Ribeaupierre',

          priority: 3,

          description:
            'Haut-Ribeaupierre ocupa una posición más elevada dentro del conjunto de fortificaciones. Su emplazamiento permitía vigilar una amplia extensión del territorio y complementaba el control estratégico ejercido desde los otros castillos.',
        },

        {
          id: 'marche-medieval',

          name: 'Mercado medieval de Navidad',

          priority: 1,

          description:
            'A diferencia de los mercados tradicionales de Colmar, Eguisheim o Estrasburgo, el de Ribeauvillé desarrolla una ambientación inspirada en la Edad Media. Los puestos, los personajes caracterizados, las demostraciones artesanales y las animaciones recuperan simbólicamente la vida de aquella época.',
        },
      ],

      walk: [
        'Grand’Rue → Maison des Ménétriers → Ayuntamiento → Tour des Bouchers.',
        'Place de la Sinne y fuente Friedrich → Saint-Grégoire si hay margen.',
        'Regreso por el mercado hacia la lanzadera.',
      ],
    },

    /* =================================================
       GENGENBACH
       ================================================= */

    {
      name: 'Gengenbach',

      country: 'Alemania',

      description:
        'Gengenbach es una pequeña ciudad histórica situada en el valle del río Kinzig, en el estado alemán de Baden-Württemberg y en el entorno occidental de la Selva Negra. Su desarrollo estuvo estrechamente relacionado con una antigua abadía benedictina fundada en la Edad Media. Posteriormente adquirió la condición de ciudad imperial libre dentro del Sacro Imperio Romano Germánico, lo que favoreció su actividad comercial y su autonomía municipal.',

      highlights: [
        'Mercado: 11:30–20:00, horario de referencia.',
        'Intervención artística de Olaf Hajek en Marktplatz según el programa recopilado.',
        'Probar Schwarzwälder Kirschtorte; puede contener Kirsch. Elegir opciones sin alcohol para conductor y menor.',
        'Comparar la escala monumental del calendario con la tradición de Turckheim.',
      ],

      monuments: [
        {
          id: 'marktplatz',

          name: 'Marktplatz · Plaza del Mercado',

          priority: 1,

          description:
            'Marktplatz constituye el corazón histórico de Gengenbach y refleja su pasado como ciudad comercial e imperial. La plaza reúne el ayuntamiento, viviendas tradicionales, establecimientos y la fuente histórica.',
        },

        {
          id: 'rathaus',

          name: 'Rathaus · Ayuntamiento',

          priority: 1,

          description:
            'El ayuntamiento de Gengenbach, construido a finales del siglo XVIII, destaca por su fachada simétrica de inspiración clásica. Su arquitectura contrasta con las casas de entramado de madera que rodean Marktplatz.',
        },

        {
          id: 'advent-calendar',

          name: 'Calendario monumental de Adviento',

          priority: 1,

          description:
            'La tradición del calendario de Gengenbach convierte las veinticuatro ventanas del ayuntamiento en una cuenta atrás hasta Navidad. Cada día de diciembre se descubre una nueva ilustración y la fachada va completándose progresivamente.',
        },

        {
          id: 'lanes',

          name: 'Engelgasse y Höllengasse',

          priority: 1,

          description:
            'Estas dos calles conservan algunas de las perspectivas más características de Gengenbach. Sus estrechos recorridos, viviendas de entramado de madera y pequeños detalles ornamentales recuerdan el trazado de la ciudad medieval.',
        },

        {
          id: 'engelgasse',

          name: 'Engelgasse · Calle de los Ángeles',

          priority: 2,

          description:
            'Engelgasse es una de las calles más fotografiadas de Gengenbach gracias a la concentración de pequeñas viviendas tradicionales y a su ambiente histórico. El entramado de madera, las fachadas próximas entre sí y los detalles de los accesos crean una perspectiva muy característica.',
        },

        {
          id: 'hoellengasse',

          name: 'Höllengasse',

          priority: 2,

          description:
            'Höllengasse forma parte del conjunto de pequeñas calles que permiten descubrir la dimensión más doméstica del casco histórico. A diferencia de la plaza principal, estos espacios conservan una escala reducida y una relación más directa con las antiguas viviendas de artesanos y comerciantes.',
        },

        {
          id: 'towers',

          name: 'Las torres medievales de Gengenbach',

          priority: 2,

          description:
            'Las antiguas puertas y torres de Gengenbach recuerdan la existencia de un recinto fortificado que protegía la ciudad y controlaba sus accesos. Entre los elementos conservados destacan Kinzigtorturm, Obertorturm y Niggelturm.',
        },

        {
          id: 'kinzigtorturm',

          name: 'Kinzigtorturm',

          priority: 2,

          description:
            'La torre de la puerta del Kinzig recuerda uno de los principales accesos históricos de Gengenbach. Su posición estaba relacionada con las comunicaciones a través del valle y con el control de las entradas a la ciudad.',
        },

        {
          id: 'obertorturm',

          name: 'Obertorturm · Torre de la Puerta Superior',

          priority: 2,

          description:
            'Obertorturm protegía otro de los accesos del antiguo recinto urbano. Su arquitectura recuerda la necesidad de controlar los desplazamientos de personas y mercancías en una ciudad medieval con actividad comercial.',
        },

        {
          id: 'niggelturm',

          name: 'Niggelturm',

          priority: 3,

          description:
            'Niggelturm es otra de las torres históricas conservadas en Gengenbach. Su presencia recuerda la importancia de la vigilancia y las fortificaciones en la antigua ciudad imperial.',
        },

        {
          id: 'abbey',

          name: 'Antigua abadía benedictina',

          priority: 2,

          description:
            'La abadía benedictina constituye uno de los elementos fundamentales para comprender el origen de Gengenbach. Las comunidades monásticas desempeñaron durante la Edad Media un papel importante en la organización del territorio, la actividad económica y la transmisión de conocimientos.',
        },

        {
          id: 'sankt-marien',

          name: 'Iglesia Sankt Marien',

          priority: 2,

          description:
            'La iglesia de Santa María está vinculada al antiguo conjunto monástico benedictino. Su arquitectura conserva testimonios de distintas etapas históricas y permite apreciar la importancia que tuvo la comunidad religiosa en el desarrollo de Gengenbach.',
        },

        {
          id: 'roehrbrunnen',

          name: 'Röhrbrunnen · Fuente histórica',

          priority: 2,

          description:
            'La fuente histórica de Marktplatz constituye uno de los elementos más característicos del espacio público de Gengenbach. Su figura recuerda la tradición cívica y la identidad de la antigua ciudad imperial.',
        },

        {
          id: 'fachwerk',

          name: 'Arquitectura Fachwerk de la Selva Negra',

          priority: 2,

          description:
            'Fachwerk es el término alemán utilizado para denominar las construcciones de entramado de madera. Esta técnica utiliza una estructura de vigas que distribuye las cargas del edificio y cuyos espacios se rellenan con otros materiales.',
        },

        {
          id: 'weihnachtsmarkt',

          name: 'Mercado de Navidad alemán',

          priority: 1,

          description:
            'El mercado de Navidad de Gengenbach nos permitirá descubrir las tradiciones gastronómicas y artesanales alemanas después de varios días recorriendo Alsacia. Entre las especialidades habituales de los mercados alemanes encontramos salchichas, panes especiados, almendras garrapiñadas, dulces navideños y bebidas calientes.',
        },
      ],

      walk: [
        'Marktplatz → Engelgasse y Höllengasse → puertas medievales.',
        'Abadía y Sankt Marien → regreso por Röhrbrunnen.',
        'Merienda y mercado antes de situarnos frente al Rathaus.',
      ],
    },
    {
      name: 'Baden-Baden',
      country: 'Alemania',
      description: 'Ciudad balnearia de tradición europea, conocida por su arquitectura elegante, jardines y vida cultural. Su mercado navideño ocupa el entorno del Kurhaus.',
      highlights: [
        'Mercado navideño: 11:00–21:00, horario de referencia pendiente de comprobación final.',
        'Cena en Leo’s, a las 21:15; reserva pendiente. Carta y horarios en /gastronomia/.',
      ],
      monuments: [
        { id: 'baden-kurhaus', name: 'Kurhaus y mercado navideño', priority: 1, description: 'Edificio emblemático de la ciudad balnearia, rodeado de jardines y puestos navideños durante el Adviento.' },
        { id: 'baden-trinkhalle', name: 'Trinkhalle', priority: 2, description: 'Galería porticada vinculada a la tradición termal; consultar la exposición de belenes y su horario.' },
        { id: 'baden-leopoldsplatz', name: 'Leopoldsplatz', priority: 2, description: 'Plaza céntrica que conecta las calles comerciales con el entorno del Kurhaus.' },
      ],
      walk: ['Desde Citygarage (ubicación y horario pendientes de verificar), caminar hacia Kurhaus y Trinkhalle.', 'Continuar por Leopoldsplatz hacia Leo’s, Luisenstraße 8–10.'],
    },
  ],

  /* ===================================================
     EXPERIENCIAS NAVIDEÑAS PRINCIPALES
     =================================================== */

  experience:
    'Tres ambientes navideños: la tradición de los juglares de Ribeauvillé, la ventana número doce del calendario de Gengenbach y la despedida junto al Kurhaus de Baden-Baden.',

  /* ===================================================
     PLANNING DETALLADO
     =================================================== */

  activities: [
    activity("08:00–08:45", "Desayuno casero y equipaje", "Chez Fanny et Sébastien", "45 min", "previsto", 1, "Desayuno incluido; acordar hora con Fanny. Guardar equipaje fuera de la vista."),
    activity("08:45–09:35", "Traslado a Bergheim", "Bischoffsheim → Cordon-Schmidt", "40–50 min estimados", "previsto", 1, "Priorizar vías principales."),
    activity("09:35–10:00", "Aparcamiento y lanzadera", "Cordon-Schmidt → Ribeauvillé", "25 min orientativos", "previsto", 1, "Confirmar primera lanzadera, tarifa y regreso."),
    activity("10:00–12:15", "Mercado medieval y paseo", "Grand’Rue", "2 h 15 min", "previsto", 1, "Combinar animaciones con el recorrido cultural."),
    activity("12:15–13:00", "Almuerzo medieval", "Mercado de Ribeauvillé", "45 min", "previsto", 2, "Comida informal; alternativa Pfifferhus."),
    activity("13:00–13:30", "Regreso al coche", "Lanzadera a Bergheim", "30 min estimados", "previsto", 1, "Prever colas."),
    activity("13:30–15:15", "Traslado a Alemania", "Bergheim → Gengenbach", "1 h 45 min estimados", "previsto", 1, "Vías principales; ajustar según tráfico."),
    activity("15:15–15:30", "Aparcamiento", "P1 Schneckenmatt", "15 min", "previsto", 1, "Seguir señalización navideña."),
    activity("15:30–16:30", "Paseo cultural", "Gengenbach", "1 h", "previsto", 1, "Seguir la ruta a pie."),
    activity("16:30–17:00", "Merienda Selva Negra", "Centro histórico", "30 min", "previsto", 2, "Tarta Selva Negra o chocolate caliente."),
    activity("17:00–17:30", "Mercado alemán", "Marktplatz", "30 min", "previsto", 2, "Últimas compras."),
    activity("17:30–18:00", "Preparativos del calendario", "Rathaus", "30 min", "previsto", 1, "Buscar una vista completa de la fachada."),
    activity("18:00–18:25", "Ventana número doce", "Rathaus", "25 min orientativos", "previsto", 1, "Confirmar programa oficial."),
    activity("18:25–18:40", "Regreso al coche", "P1 Schneckenmatt", "15 min", "previsto", 1, ""),
    activity("18:40–19:45", "Traslado a Baden-Baden", "Gengenbach → Baden-Baden", "65 min con aparcamiento, estimados", "previsto", 1, "Citygarage como opción provisional."),
    activity("19:45–21:00", "Mercado y paseo iluminado", "Kurhaus · Baden-Baden", "1 h 15 min", "previsto", 1, "Priorizar mercado antes del cierre."),
    activity("21:15–00:30", "Cena de despedida", "Leo’s Restaurant, Café & Wine Bar", "3 h 15 min orientativos", "pendiente", 1, "Reserva pendiente; confirmar cocina, sobremesa y acceso del menor. Presupuesto orientativo 150–200 € dentro de gastronomía."),
    activity("00:30–01:00 (+1 día)", "Traslado opcional a Rastatt", "Baden-Baden → Rastatt", "30 min estimados", "pendiente", 2, "Solo si el conductor está descansado; confirmar plan seguro de madrugada."),
    activity("01:00–02:00 (+1 día)", "Pausa opcional en McCafé", "McDonald’s Rastatt", "1 h", "pendiente", 2, "Según horario facilitado, salón hasta las 02:00 y McDrive hasta las 04:00. Confirmar antes del viaje."),
    activity("02:00–03:30 (+1 día)", "Descanso pendiente de resolver", "Entorno del aeropuerto", "1 h 30 min", "pendiente", 1, "Asegurar descanso real del conductor y espacio interior; no considerar el McDrive una sala de espera."),
    activity("04:00 (+1 día)", "Devolución SIXT", "Aeropuerto FKB", "Hora prevista", "previsto", 1, "Repostar con margen y confirmar buzón de llaves y acceso a terminal. Vuelo a las 06:05."),
  ],
};

/* =====================================================
   FUENTES DE CONSULTA
   =====================================================

   RIBEAUVILLÉ

   Ayuntamiento:
   https://www.ribeauville.fr/

   Mercado medieval de Navidad:
   https://www.ribeauville.fr/fr/marche-de-noel-medieval-1.html

   Oficina de Turismo:
   https://www.ribeauville-riquewihr.com/

   GENGENBACH

   Oficina de Turismo:
   https://www.gengenbach.info/

   Ayuntamiento:
   https://www.stadt-gengenbach.de/

   Programa de aparcamientos y mercado 2026:
   https://www.gengenbach.info/_Resources/Persistent/df5fddaf70bef78515cf5d0d21d6854838b8b409/Park-_und_Marktflyer_2026_DINlang_ansicht.pdf

   Intervención artística de Olaf Hajek:
   https://www.stadt-gengenbach.de/rathaus/was-gibt-es-neues/aktuelles-aus-gengenbach/1395/paradiesischer-advent-in-gengenbach

   BADEN-BADEN Y RASTATT
   https://www.baden-baden.com/
   https://www.leos-baden-baden.de/
   https://www.mcdonalds-sauer.de/restaurants-sauer/rastatt

   AEROPUERTO

   Baden-Airpark:
   https://www.baden-airpark.de/

   Los horarios, distancias y tiempos de conducción
   deben comprobarse antes del viaje.

   Confirmar especialmente la lanzadera de Ribeauvillé,
   el calendario de Gengenbach, la disponibilidad de
   aparcamientos, el repostaje y la devolución nocturna
   del vehículo de alquiler.

   ===================================================== */
