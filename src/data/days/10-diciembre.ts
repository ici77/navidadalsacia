import type { Status, TripDay } from '../../types/travel';

/* =====================================================
   JUEVES 10 DE DICIEMBRE
   EGUISHEIM · RIQUEWIHR · TURCKHEIM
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

export const day10: TripDay = {
  day: '10',

  date: 'Jueves · 10 diciembre',

  fullDate: '2026-12-10',

  title: 'Pueblos de cuento',

  tagline:
    'Calles circulares, casas de colores, murallas medievales y una ventana mágica de Adviento.',

  drive:
    'Colmar → Eguisheim → Riquewihr → Turckheim → Colmar. Aproximadamente 55–65 km durante toda la jornada, según el recorrido elegido.',

  accommodation:
    'Apartamento de Colmar. Segunda noche en el mismo alojamiento, sin necesidad de trasladar el equipaje.',

  parkingIds: [
    'eguisheim-millenaire',
    'riquewihr-mequillet',
    'turckheim-republique',
  ],

  /* ===================================================
     ALTERNATIVAS Y PRIORIDADES
     =================================================== */

  weatherPlan:
    'Con lluvia, alternar paseos con iglesias, tiendas y winstubs. Con hielo o nieve, evitar caminos entre viñedos y ampliar los tiempos de conducción. Comprobar posibles cambios de la ceremonia.',

  trimPlan:
    'Si hay retrasos, reducir las visitas secundarias de Eguisheim y Riquewihr. Mantener la salida de Riquewihr a las 15:45 y priorizar el calendario de Turckheim.',

  towns: [

    /* =================================================
       EGUISHEIM
       ================================================= */

    {
      name: 'Eguisheim',

      country: 'Francia',

      description:
        'Eguisheim pertenece a Les Plus Beaux Villages de France. Su trazado circular nació alrededor de un castillo medieval y sus recintos defensivos. Rodeado por los viñedos de Eichberg y Pfersigberg, está vinculado tradicionalmente al papa León IX. En Navidad destaca por su ambiente artesanal e íntimo.',

      highlights: [
        'Mercado artesanal: 12:00–19:00, según el programa recopilado.',
        'Buscar nidos de cigüeña en los tejados; no se garantiza ver ejemplares en diciembre.',
      ],

      monuments: [
        {
          id: 'rempart',

          name: 'Rue du Rempart · calles concéntricas',

          priority: 1,

          description:
            'El trazado sigue las antiguas defensas medievales. Las viviendas estrechas, curvas y patios se adaptan a los anillos del recinto. Fíjate en las puertas de las bodegas y las vigas de madera.',
        },

        {
          id: 'pigeonnier',

          name: 'Le Pigeonnier',

          priority: 1,

          description:
            'Pequeña casa de entramado situada en una bifurcación. Fotografiarla desde cierta distancia permite apreciar las dos calles que la enmarcan.',
        },

        {
          id: 'saint-leon',

          name: 'Place du Château Saint-Léon',

          priority: 1,

          description:
            'Núcleo histórico del pueblo, asociado al castillo y al papa León IX. Contrasta la arquitectura defensiva de piedra con las casas tradicionales del entorno.',
        },

        {
          id: 'chateau-saint-leon',

          name: 'Château Saint-Léon',

          priority: 2,

          description:
            'Su recinto poligonal explica el crecimiento circular de Eguisheim. El conjunto ha sufrido reconstrucciones a lo largo de los siglos; basta contemplar el exterior.',
        },

        {
          id: 'chapelle-saint-leon',

          name: 'Capilla de Saint-Léon IX',

          priority: 2,

          description:
            'Dedicada a León IX, papa entre 1049 y 1054, figura de la reforma eclesiástica medieval. El edificio actual es de inspiración neorrománica.',
        },

        {
          id: 'pierre-paul',

          name: 'Iglesia Saints-Pierre-et-Saint-Paul',

          priority: 2,

          description:
            'Conserva una antigua portada románica y una imagen medieval de la Virgen. Visita interior breve si está abierta.',
        },

        {
          id: 'fontaine-saint-leon',

          name: 'Fuente de Saint-Léon',

          priority: 2,

          description:
            'Dedicada a León IX, recuerda la función de las fuentes en el abastecimiento de agua. Buen punto para fotografiar el conjunto de la plaza.',
        },

        {
          id: 'maisons-eguisheim',

          name: 'Casas de entramado y antiguas bodegas',

          priority: 2,

          description:
            'Las plantas bajas alojaban bodegas y almacenes; las superiores, las viviendas. Observar los portones, símbolos grabados y patios sin acceder a espacios privados.',
        },
      ],

      walk: [
        'Parking du Millénaire → Rue du Rempart → Le Pigeonnier.',
        'Place du Château Saint-Léon → fuente → castillo y capilla.',
        'Iglesia Saints-Pierre-et-Saint-Paul → mercado → aparcamiento.',
      ],
    },

    /* =================================================
       RIQUEWIHR
       ================================================= */

    {
      name: 'Riquewihr',

      country: 'Francia',

      description:
        'Ciudad fortificada de la Ruta del Vino, con edificios de los siglos XV al XVII. Su prosperidad vitivinícola y su vinculación con Horbourg y Württemberg explican su patrimonio de influencia germánica. Las decoraciones navideñas realzan su calle principal.',

      highlights: [
        'Mercado navideño: 10:00–18:30, según la información recopilada.',
        'Dulces locales: pain d’épices, kougelhopf, bredele y chocolate artesanal.',
      ],

      monuments: [
        {
          id: 'general-gaulle',

          name: 'Rue du Général de Gaulle',

          priority: 1,

          description:
            'Eje histórico entre la entrada inferior y el Dolder. Las casas de comerciantes de los siglos XVI y XVII conservan portones, patios y miradores; mirar especialmente los pisos superiores.',
        },

        {
          id: 'dolder',

          name: 'Torre del Dolder',

          priority: 1,

          description:
            'Torre defensiva de 1291, de unos 25 metros. Su fachada exterior es austera y la interior presenta entramado ornamental. Funcionaba como puerta y puesto de vigilancia.',
        },

        {
          id: 'porte-haute',

          name: 'Porte Haute y antiguas murallas',

          priority: 2,

          description:
            'Reforzaba la entrada superior de la ciudad y controlaba el tránsito de personas y mercancías. Permite apreciar el contraste entre el recinto y los viñedos.',
        },

        {
          id: 'maison-cloutier',

          name: 'Maison du Cloutier',

          priority: 2,

          description:
            'Vivienda renacentista que refleja la prosperidad de artesanos y comerciantes. Observar la relación entre los espacios comerciales inferiores y las viviendas superiores.',
        },

        {
          id: 'fontaine-sinne',

          name: 'Fontaine de la Sinne',

          priority: 2,

          description:
            'Fuente próxima al Dolder, vinculada históricamente al comercio y al control de recipientes de vino.',
        },

        {
          id: 'hansi',

          name: 'Maison de Hansi',

          priority: 2,

          description:
            'Hansi era el nombre artístico de Jean-Jacques Waltz, ilustrador de pueblos, trajes y costumbres alsacianas. Nuestra visita será exterior.',
        },

        {
          id: 'tour-voleurs',

          name: 'Tour des Voleurs · Torre de los Ladrones',

          priority: 3,

          description:
            'Parte del recinto defensivo, recuerda las funciones judiciales y penitenciarias medievales. Visita secundaria.',
        },

        {
          id: 'feerie-noel',

          name: 'Féerie de Noël',

          priority: 2,

          description:
            'Tienda especializada en adornos tradicionales de Navidad centroeuropea. Entrar solo si no hay una cola considerable.',
        },
      ],

      walk: [
        'Parking Méquillet → entrada inferior → Rue du Général de Gaulle.',
        'Féerie de Noël → Fontaine de la Sinne → Dolder → Porte Haute (opcional).',
        'Regreso por la calle principal y los puestos hasta el aparcamiento.',
      ],
    },

    /* =================================================
       TURCKHEIM
       ================================================= */

    {
      name: 'Turckheim',

      country: 'Francia',

      description:
        'Antigua ciudad fortificada a la entrada del valle de Munster. Ciudad imperial desde 1312 y miembro de la Décapole, conserva tres puertas medievales y una tradición vitivinícola. También es conocida por su vigilante nocturno.',

      highlights: [
        'Mercado navideño: comprobar el cierre del jueves.',
        'Ronda del vigilante nocturno: no confirmada para nuestra fecha.',
      ],

      monuments: [
        {
          id: 'calendar',

          name: 'Calendario gigante de Adviento',

          priority: 1,

          description:
            'Cada postigo descubre una ilustración dedicada al patrimonio, las leyendas o las costumbres alsacianas. La celebración tiene lugar en el entorno de Place Turenne.',
        },

        {
          id: 'porte-france',

          name: 'Porte de France',

          priority: 1,

          description:
            'Una de las tres puertas medievales, utilizada para controlar el acceso de personas y mercancías. Su torre y arco forman un conjunto fotogénico.',
        },

        {
          id: 'place-turenne',

          name: 'Place Turenne y Corps de Garde',

          priority: 1,

          description:
            'La plaza reúne edificios administrativos y de vigilancia, como el Corps de Garde, testimonio del pasado imperial de Turckheim.',
        },

        {
          id: 'hotel-ville',

          name: 'Hôtel de Ville',

          priority: 2,

          description:
            'El ayuntamiento refleja los privilegios y la tradición administrativa de la ciudad imperial. Contemplar su fachada.',
        },

        {
          id: 'sainte-anne',

          name: 'Iglesia Sainte-Anne',

          priority: 2,

          description:
            'El campanario recuerda construcciones medievales anteriores; el resto del templo refleja reformas posteriores. Entrar si está abierto y hay margen.',
        },

        {
          id: 'porte-munster',

          name: 'Porte de Munster',

          priority: 3,

          description:
            'Puerta que comunicaba la ciudad con el valle de Munster y las rutas hacia los Vosgos.',
        },

        {
          id: 'porte-brand',

          name: 'Porte du Brand',

          priority: 3,

          description:
            'Puerta vinculada al sector vitivinícola; Brand da nombre también a un grand cru alsaciano.',
        },

        {
          id: 'maisons-turckheim',

          name: 'Casas históricas y calles del recinto',

          priority: 2,

          description:
            'Las casas de entramado y antiguos accesos a bodegas reflejan la vida de comerciantes, artesanos y viticultores.',
        },
      ],

      walk: [
        'Parking Place de la République → Porte de France → Place Turenne.',
        'Corps de Garde → Hôtel de Ville → Sainte-Anne (si hay margen).',
        'Tras la ceremonia: mercado y, opcionalmente, Porte de Munster o Porte du Brand → aparcamiento.',
      ],
    },
  ],

  /* ===================================================
     EXPERIENCIA NAVIDEÑA PRINCIPAL
     =================================================== */

  experience:
    'Calendario gigante de Adviento de Turckheim. A las 17:00 se abrirá la ventana dedicada a los bredalas, según el programa municipal recopilado. Estas galletas navideñas se elaboran tradicionalmente con mantequilla, almendras, canela o anís. Ceremonia gratuita; estar en Place Turenne antes de las 16:40.',

  /* ===================================================
     PLANNING DETALLADO
     =================================================== */

  activities: [
    activity(
      '09:00',
      'Desayuno y preparativos',
      'Apartamento de Colmar',
      '30 min',
      'previsto',
      1,
      'Desayunar en el apartamento. Presupuesto orientativo de 60 € para desayunos y tentempiés del grupo.',
    ),

    activity(
      '09:30',
      'Salida hacia Eguisheim',
      'Colmar → Eguisheim',
      '15–20 min estimados',
      'previsto',
      1,
      'Aparcar en Parking du Millénaire.',
    ),

    activity(
      '10:00–12:00',
      'Recorrido cultural y fotográfico',
      'Eguisheim',
      '2 h',
      'previsto',
      1,
      'Seguir el recorrido a pie antes de la apertura del mercado.',
    ),

    activity(
      '12:00–13:00',
      'Mercado de Navidad de Eguisheim',
      'Centro histórico',
      '1 h',
      'previsto',
      1,
      'Artesanía y productos regionales. Fuente: eguisheim.com.',
    ),

    activity(
      '13:00–14:00',
      'Almuerzo tradicional alsaciano',
      'Eguisheim',
      '1 h',
      'pendiente',
      2,
      'Opciones: L’Atelier de Béné, Caveau d’Eguisheim y Les Épicuriens du Rempart. Sin reserva; consultar /gastronomia/.',
    ),

    activity(
      '14:00',
      'Salida hacia Riquewihr',
      'Eguisheim → Riquewihr',
      '25–35 min estimados',
      'previsto',
      1,
      'Priorizar vías principales.',
    ),

    activity(
      '14:30–15:15',
      'Recorrido por el pueblo fortificado',
      'Riquewihr',
      '45 min',
      'previsto',
      1,
      'Seguir la ruta a pie; evitar visitas largas.',
    ),

    activity(
      '15:15–15:30',
      'Mercado y dulces navideños',
      'Riquewihr',
      '15 min',
      'previsto',
      2,
      'Comprar dulces y adornos durante el regreso.',
    ),

    activity(
      '15:30–15:45',
      'Regreso al aparcamiento',
      'Riquewihr',
      '15 min',
      'previsto',
      1,
      'Regresar al vehículo sin retrasar la salida.',
    ),

    activity(
      '15:45',
      'Salida hacia Turckheim',
      'Riquewihr → Turckheim',
      '25–35 min estimados',
      'previsto',
      1,
      'Priorizar carreteras principales.',
    ),

    activity(
      '16:10–16:40',
      'Llegada y primer recorrido',
      'Turckheim',
      '30 min estimados',
      'previsto',
      1,
      'Aparcar en Place de la République; si hay retraso, ir directamente al calendario.',
    ),

    activity(
      '16:40–17:00',
      'Preparativos para la ceremonia',
      'Place Turenne',
      '20 min',
      'previsto',
      1,
      'Buscar una buena posición en la plaza.',
    ),

    activity(
      '17:00',
      'Apertura del calendario de Adviento',
      'Turckheim · Place Turenne',
      'Duración según ceremonia',
      'previsto',
      1,
      'Consultar la experiencia destacada. Fuente: turckheim.fr.',
    ),

    activity(
      'Después del calendario',
      'Mercado, dulces y paseo iluminado',
      'Turckheim',
      'Hasta las 19:00',
      'previsto',
      2,
      'Probar bredalas y recorrer los puestos abiertos.',
    ),

    activity(
      '19:00',
      'Regreso a Colmar',
      'Turckheim → Colmar',
      '15–25 min estimados',
      'previsto',
      1,
      'Volver al apartamento; comprobar el desplazamiento al restaurante de rue Curie.',
    ),

    activity(
      '20:30–22:00',
      'Cena en Ô Tour du Grill',
      '8 rue Curie, Colmar',
      '1 h 30 min',
      'pendiente',
      1,
      'Buffet libre: 24,90 € por persona (124,50 € para cinco), bebidas por confirmar. Cierra a las 22:00; confirmar reserva y servicio del buffet hasta el cierre. Tel. +33 3 89 24 00 62. Consultar /gastronomia/.',
    ),

    activity(
      '22:00',
      'Último paseo por Colmar',
      'Casco histórico',
      'Opcional',
      'opcional',
      3,
      'Solo si tenemos energía.',
    ),

    activity(
      '22:30',
      'Regreso y preparación del equipaje',
      'Apartamento de Colmar',
      '—',
      'previsto',
      1,
      'Preparar el equipaje para la salida del viernes.',
    ),

    activity(
      'Opcional',
      'Ronda del vigilante nocturno',
      'Turckheim',
      'Sin horario confirmado',
      'opcional',
      3,
      'No retrasar el regreso contando con esta actividad.',
    ),
  ],
};

/* =====================================================
   FUENTES DE CONSULTA
   =====================================================

   EGUISHEIM

   Oficina de Turismo:
   https://www.eguisheim.com/

   Mercado de Navidad:
   https://www.eguisheim.com/Fr/Faire/Agenda-manifestations/Marche-Noel-authentique-f253000413.html

   RIQUEWIHR

   Oficina de Turismo:
   https://www.ribeauville-riquewihr.com/

   Mercado de Navidad:
   https://tourisme-colmar.com/fr/toutes-les-fiches/F229002783_marche-de-noel-traditionnel-de-riquewihr-riquewihr

   TURCKHEIM

   Ayuntamiento:
   https://www.turckheim.fr/

   Programa municipal de Navidad 2026:
   https://www.turckheim.fr/wp-content/uploads/2026/10/plan-noel-26-bd.pdf

   Los tiempos de conducción son estimaciones.
   Los horarios comerciales, las condiciones de acceso
   y la disponibilidad de restaurantes deben comprobarse.

   ===================================================== */
