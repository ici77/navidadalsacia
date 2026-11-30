
import type { Status, TripDay } from '../../types/travel';

/* =====================================================
   VIERNES 11 DE DICIEMBRE
   KAYSERSBERG · ESTRASBURGO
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

export const day11: TripDay = {
  day: '11',

  date: 'Viernes · 11 diciembre',

  fullDate: '2026-12-11',

  title: 'La capital de la Navidad',

  tagline:
    'Artesanía entre casas medievales por la mañana y la magia de Estrasburgo iluminada al caer la noche.',

  drive:
    'Colmar → Kaysersberg → P+R Baggersee → Estrasburgo → Bischoffsheim. Priorizar carreteras principales y la A35; el último tramo es estimado.',

  accommodation:
    'Alsacia vista desde arriba · Chez Fanny et Sébastien, Bischoffsheim. Reserva confirmada para cinco, con desayuno casero y aparcamiento gratuito. Entrada desde las 17:00; llegada pendiente de acordar con Fanny.',

  parkingIds: [
    'kaysersberg-malgre-nous',
    'strasbourg-baggersee',
    'bischoffsheim-fanny',
  ],

  /* ===================================================
     ALTERNATIVAS Y PRIORIDADES
     =================================================== */

  weatherPlan:
    'Con lluvia, priorizar Sainte-Croix, la catedral y la merienda. Evitar el castillo de Kaysersberg si hay hielo y reducir los paseos junto al río.',

  trimPlan:
    'Mantener el mercado artesanal, la catedral, Petite France y el árbol de las 18:00. Si hay retrasos, omitir Vauban, patinaje y mercados secundarios. Respetar la llegada acordada con Fanny.',

  towns: [

    /* =================================================
       KAYSERSBERG
       ================================================= */

    {
      name: 'Kaysersberg',

      country: 'Francia',

      description:
        'Kaysersberg, cuyo nombre significa montaña del emperador, es una antigua ciudad medieval situada en el valle del río Weiss, entre los viñedos alsacianos y las montañas de los Vosgos. Su posición estratégica permitió controlar una importante vía de comunicación entre Alsacia y Lorena. Durante la Edad Media estuvo vinculada al Sacro Imperio Romano Germánico y formó parte de la Décapole, alianza de diez ciudades imperiales alsacianas. Las ruinas de su castillo, el puente fortificado y las viviendas de entramado de madera recuerdan ese pasado defensivo y comercial. Kaysersberg es también conocida por ser la localidad natal de Albert Schweitzer, médico, músico, filósofo y premio Nobel de la Paz. Durante el Adviento destaca por su mercado artesanal, de carácter tradicional, donde la decoración navideña y los productos elaborados por artesanos adquieren especial protagonismo.',

      highlights: [
        'Mercado artesanal: 10:00–20:00 según horario recopilado.',
        'Buscar adornos de madera, cerámica, bredalas, berawecka y manalas.',
        'Castillo opcional; reservar la tarde para Estrasburgo.',
      ],

      monuments: [
        {
          id: 'pont',

          name: 'Pont Fortifié · Puente fortificado',

          priority: 1,

          description:
            'Puente de piedra del siglo XVI sobre el Weiss, con pequeña capilla y vistas a las casas tradicionales y al castillo.',
        },

        {
          id: 'grand-rue',

          name: 'Rue du Général de Gaulle',

          priority: 1,

          description:
            'Eje histórico de casas de comerciantes, bodegas y fachadas de entramado de madera.',
        },

        {
          id: 'croix',

          name: 'Iglesia de Sainte-Croix',

          priority: 1,

          description:
            'Portada románica y retablo tallado de principios del siglo XVI. Entrar si está abierta.',
        },

        {
          id: 'faller-brief',

          name: 'Maison Faller-Brief',

          priority: 2,

          description:
            'Casa del siglo XVI junto al río, ejemplo de la prosperidad de las familias acomodadas.',
        },

        {
          id: 'fontaine-constantin',

          name: 'Fontaine Constantin',

          priority: 2,

          description:
            'Fuente renacentista coronada por el emperador Constantino, junto a Sainte-Croix.',
        },

        {
          id: 'hotel-ville',

          name: 'Hôtel de Ville · Ayuntamiento',

          priority: 2,

          description:
            'Edificio renacentista que recuerda los privilegios de la antigua ciudad imperial.',
        },

        {
          id: 'schweitzer',

          name: 'Casa natal de Albert Schweitzer',

          priority: 2,

          description:
            'Aquí nació en 1875 el médico y filósofo Albert Schweitzer, Nobel de la Paz de 1952. Visita exterior.',
        },

        {
          id: 'castillo',

          name: 'Castillo de Kaysersberg',

          priority: 3,

          description:
            'Ruinas defensivas sobre el valle del Weiss. Subida opcional solo con terreno seco y tiempo suficiente.',
        },

        {
          id: 'marche-artisanal',

          name: 'Mercado artesanal de Navidad',

          priority: 1,

          description:
            'Artesanía regional en Cour de l’Arsenal y junto a Sainte-Croix: madera, cerámica y adornos tradicionales.',
        },
      ],

      walk: [
        'Desde Malgré-Nous, recorrer el puente, Rue du Général de Gaulle y las casas junto al Weiss.',
        'Visitar Sainte-Croix, la fuente y el mercado artesanal.',
        'Almorzar y regresar al coche antes de las 12:45.',
      ],
    },

    /* =================================================
       ESTRASBURGO
       ================================================= */

    {
      name: 'Estrasburgo',

      country: 'Francia',

      description:
        'Estrasburgo es la capital histórica de Alsacia y una de las ciudades europeas donde mejor se aprecia la convivencia entre las culturas francesa y germánica. Su origen se remonta al asentamiento romano de Argentoratum. Durante la Edad Media se convirtió en una importante ciudad comercial del Sacro Imperio Romano Germánico y posteriormente pasó a formar parte de Francia. Su casco histórico, conocido como Grande Île, está rodeado por brazos del río Ill y fue inscrito en la Lista del Patrimonio Mundial de la UNESCO en 1988. La ciudad conserva un extraordinario patrimonio gótico, renacentista y clásico, además de los canales y antiguas viviendas artesanales de Petite France. Su mercado navideño, el Christkindelsmärik, tiene su origen en 1570 y constituye una de las tradiciones navideñas más antiguas de Europa. Actualmente, la ciudad combina este legado histórico con su papel como sede de importantes instituciones europeas. Nuestra visita se centrará en la catedral, los barrios históricos y la Navidad iluminada.',

      highlights: [
        'Mercados gratuitos: viernes 11 de 11:30 a 22:00, según la guía actualizada el 27/11/2026.',
        'Compras auténticas: pequeños productores de Place Louise Weiss, cerámica de Soufflenheim en Place du Château y cristal de Meisenthal en Benjamin Zix.',
        'Puestos recomendados por Laurène Philippot: Mireille Oster (pan de especias), Le Moulin de Hurtigheim (bredele), Humanis (sopa solidaria). Ubicaciones por confirmar.',
        'Controles de seguridad y posibles paradas de tranvía cerradas; consultar CTS.',
      ],

      monuments: [
        {
          id: 'cathedral',

          name: 'Catedral de Notre-Dame',

          priority: 1,

          description:
            'Obra gótica de arenisca rosada de los Vosgos, con torre de 142 m, rosetón, vidrieras y órgano. Buscar también el belén navideño.',
        },

        {
          id: 'clock',

          name: 'Reloj astronómico de la catedral',

          priority: 2,

          description:
            'Mecanismo astronómico del siglo XIX de Jean-Baptiste Schwilgué. El espectáculo principal es al mediodía; por la tarde contemplaremos el conjunto si es accesible.',
        },

        {
          id: 'kammerzell',

          name: 'Maison Kammerzell',

          priority: 1,

          description:
            'Casa renacentista con tallas alegóricas, religiosas y mitológicas en su fachada de madera.',
        },

        {
          id: 'place-cathedrale',

          name: 'Place de la Cathédrale y Rue Mercière',

          priority: 1,

          description:
            'La perspectiva desde Rue Mercière enmarca la fachada gótica. Mercados en las plazas de la Catedral y del Castillo.',
        },

        {
          id: 'orfevres',

          name: 'Rue des Orfèvres',

          priority: 1,

          description:
            'Antigua calle de orfebres, hoy destacada por sus luces y escaparates del Carré d’Or.',
        },

        {
          id: 'maroquin',

          name: 'Rue du Maroquin',

          priority: 2,

          description:
            'Calle de antiguos artesanos del cuero, especialmente atractiva por sus fachadas navideñas.',
        },

        {
          id: 'rohan',

          name: 'Palais Rohan',

          priority: 2,

          description:
            'Residencia episcopal del siglo XVIII. Novedad 2026: pista de hielo en el patio, acceso por Place du Château; 8 € por persona con patines incluidos, 40 € los cinco. Hasta las 22:00 el día 11, según el artículo. Opcional.',
        },

        {
          id: 'poissons',

          name: 'Place du Marché-aux-Poissons',

          priority: 2,

          description:
            'Junto al río se encuentra el Quai des Délices, recomendado por sus productos gastronómicos locales. Buscar La Tribu des Gourmets y la tienda Arts et collections d’Alsace (n.º 4).',
        },

        {
          id: 'gutenberg',

          name: 'Place Gutenberg',

          priority: 2,

          description:
            'Estatua de Gutenberg y arquitectura renacentista. Buscar el árbol azul iluminado al anochecer.',
        },

        {
          id: 'petite-france',

          name: 'Petite France',

          priority: 1,

          description:
            'Antiguo barrio de pescadores, molineros y curtidores. Sus canales y tejados de secado forman parte del paisaje histórico de la Grande Île.',
        },

        {
          id: 'tanneurs',

          name: 'Maison des Tanneurs',

          priority: 1,

          description:
            'Antigua casa de curtidores con galerías de secado de pieles; hoy restaurante.',
        },

        {
          id: 'benjamin-zix',

          name: 'Place Benjamin Zix',

          priority: 2,

          description:
            'Buscar las bolas de cristal artesanal de Meisenthal, con un diseño nuevo cada año.',
        },

        {
          id: 'ponts',

          name: 'Ponts Couverts · Puentes cubiertos',

          priority: 2,

          description:
            'Puentes defensivos y torres medievales sobre el Ill; parada opcional según tiempo.',
        },

        {
          id: 'vauban',

          name: 'Barrage Vauban',

          priority: 3,

          description:
            'Defensa hidráulica del siglo XVII con terraza panorámica; opcional según acceso y horario.',
        },

        {
          id: 'broglie',

          name: 'Place Broglie · Christkindelsmärik',

          priority: 1,

          description:
            'Mercado histórico de 1570. Buscar el pan de especias de Mireille Oster y Chez Mathilde; ubicaciones de ediciones anteriores, por confirmar.',
        },

        {
          id: 'kleber',

          name: 'Place Kléber · Gran Árbol de Navidad',

          priority: 1,

          description:
            'Abeto de unos 30 m. Música e iluminación cada hora de 16:00 a 21:00 según el artículo de 2026. Buscar también la sopa solidaria Humanis.',
        },

        {
          id: 'halle-bardes',

          name: 'Rue des Hallebardes',

          priority: 2,

          description:
            'En el Carré d’Or, buscar las lámparas de cristal de Baccarat y continuar hacia Place du Temple-Neuf.',
        },
        { id: 'carre-or', name: 'Carré d’Or · Place du Temple-Neuf', priority: 1, description: 'Mercado de artesanía y gastronomía entre fachadas muy decoradas. Buscar las lámparas de Baccarat en las calles próximas.' },
        { id: 'louise-weiss', name: 'Place Louise Weiss · productores locales', priority: 1, description: 'Quesos, miel, mermeladas y galletas de productores alsacianos. Cerca están Suzanne Lacore y el Village de l’Avent.' },
        { id: 'bateliers', name: 'Quai des Bateliers y arco de Navidad', priority: 2, description: 'Paseo iluminado junto al Ill y fotografía bajo el arco de Vieux-Marché-aux-Poissons, si queda margen.' },
        { id: 'christian', name: 'Chez Christian · Rue de l’Outre', priority: 2, description: 'Pastelería tradicional con fachada pintada y decoración navideña; nuestra parada de merienda.' },
      ],

      walk: [
        'Desde la parada CTS operativa, recorrer Rue Mercière, catedral, Kammerzell, Rue du Maroquin y Palais Rohan.',
        'Continuar por el Carré d’Or, Temple-Neuf y Chez Christian (Rue de l’Outre); después Gutenberg y Petite France, incluyendo Louise Weiss si hay margen.',
        'Llegar a Kléber antes de las 18:00; después Broglie y, si queda tiempo, arco de Vieux-Marché-aux-Poissons y muelles de Bateliers antes de cenar.',
      ],
    },
    {
      name: 'Bischoffsheim',
      country: 'Francia',
      description: 'Una noche con una familia alsaciana. Disfrutaremos de su hospitalidad y comenzaremos nuestra última jornada navideña con un desayuno casero y vistas a la llanura de Alsacia.',
      highlights: [
        'Habitación familiar con altillo, baño privado y balcón.',
        'Desayuno casero incluido; acordar horario con Fanny.',
        'Detalle opcional: dulces navideños de Sevilla.',
      ],
      monuments: [],
      walk: [
        'Confirmar acceso privado y hora de llegada con Fanny.',
      ],
    },
  ],

  /* ===================================================
     EXPERIENCIAS NAVIDEÑAS PRINCIPALES
     =================================================== */

  experience:
    'Dos Navidades en un día: artesanía de Kaysersberg y el espectáculo musical del Gran Árbol de Estrasburgo a las 18:00. Terminaremos con una estancia familiar en Bischoffsheim.',

  /* ===================================================
     PLANNING DETALLADO
     =================================================== */

  activities: [
    activity(
      '08:00–08:45',
      'Desayuno y preparación del equipaje',
      'Apartamento de Colmar',
      '45 min',
      'previsto',
      1,
      'Devolver llaves y guardar el equipaje fuera de la vista.',
    ),

    activity(
      '08:45',
      'Salida hacia Kaysersberg',
      'Colmar → Kaysersberg',
      '25–35 min estimados',
      'previsto',
      1,
      'Vías principales; evitar caminos entre viñedos con hielo.',
    ),

    activity(
      '09:15–09:30',
      'Llegada y aparcamiento',
      'Parking Malgré-Nous',
      '15 min estimados',
      'previsto',
      1,
      'Seguir señalización navideña.',
    ),

    activity(
      '09:30–10:30',
      'Recorrido cultural por Kaysersberg',
      'Puente fortificado y centro histórico',
      '1 h',
      'previsto',
      1,
      'Seguir el recorrido cultural de la localidad.',
    ),

    activity(
      '10:30–11:45',
      'Mercado artesanal de Navidad',
      'Cour de l’Arsenal y entorno de Sainte-Croix',
      '1 h 15 min',
      'previsto',
      1,
      'Priorizar los puestos de artesanía regional.',
    ),

    activity(
      '11:45–12:00',
      'Chocolate artesanal y dulces',
      'Centro histórico de Kaysersberg',
      '15 min',
      'previsto',
      2,
      'Vincent Strackar si está abierto.',
    ),

    activity(
      '12:00–12:45',
      'Almuerzo en Kaysersberg',
      'Centro histórico',
      '45 min',
      'pendiente',
      2,
      'Au 119; alternativas en /gastronomia/. Sin reserva.',
    ),

    activity(
      '12:45–14:00',
      'Traslado hacia Estrasburgo',
      'Kaysersberg → P+R Baggersee',
      '1 h 15 min estimados',
      'previsto',
      1,
      'A35; comprobar Crit’Air y ZFE antes de entrar al P+R.',
    ),

    activity(
      '14:00–14:30',
      'Aparcamiento y tranvía',
      'P+R Baggersee → centro de Estrasburgo',
      '30 min estimados',
      'previsto',
      1,
      'Tarifa orientativa 4,20 €; confirmar cobertura para cinco y parada CTS operativa.',
    ),

    activity(
      '14:30–15:45',
      'Catedral y casco histórico',
      'Grande Île',
      '1 h 15 min',
      'previsto',
      1,
      'Interior de Notre-Dame y belén si accesibles; después Maroquin y Quai des Délices.',
    ),

    activity(
      '15:45–16:15',
      'Merienda especial',
      'Centro histórico de Estrasburgo',
      '30 min',
      'previsto',
      2,
      'Chez Christian, Rue de l’Outre, pasando por Carré d’Or y Temple-Neuf.',
    ),

    activity(
      '16:15–17:15',
      'Petite France y canales iluminados',
      'Petite France',
      '1 h',
      'previsto',
      1,
      'Gutenberg, Benjamin Zix y Louise Weiss; Ponts Couverts solo si hay margen.',
    ),

    activity(
      '17:15–17:50',
      'Calles navideñas y mercado histórico',
      'Rue des Orfèvres y Place Broglie',
      '35 min',
      'previsto',
      1,
      'Regresar hacia Kléber por calles iluminadas. Dejar Broglie para después del árbol si hay retraso.',
    ),

    activity(
      '17:50–18:15',
      'Gran Árbol de Navidad',
      'Place Kléber',
      '25 min',
      'previsto',
      1,
      'Espectáculo musical de las 18:00 según la guía actualizada; llegar con margen.',
    ),

    activity(
      '18:15–19:00',
      'Último paseo por los mercados',
      'Centro histórico de Estrasburgo',
      '45 min',
      'previsto',
      2,
      'Broglie si queda pendiente; arco de Navidad o Bateliers solo si sobra tiempo.',
    ),

    activity(
      '19:00–20:15',
      'Cena en Flam’s Strasbourg – Rue des Frères',
      '29 rue des Frères, Estrasburgo',
      '1 h 15 min',
      'pendiente',
      1,
      'Fórmula Navidad: 23,90 € por persona (119,50 € los cinco), saladas ilimitadas, aperitivo y entrante o postre. Confirmar fórmula y reservar; alternativas en /gastronomia/.',
    ),

    activity(
      '20:15–20:45',
      'Tranvía y recogida del vehículo',
      'Centro → P+R Baggersee',
      '30 min estimados',
      'previsto',
      1,
      'Consultar CTS y recoger el coche.',
    ),

    activity(
      '20:45–21:30',
      'Traslado hacia Bischoffsheim',
      'Estrasburgo → Bischoffsheim',
      '30–45 min estimados',
      'previsto',
      1,
      'A35 y vías principales; avisar a Fanny de la llegada.',
    ),

    activity(
      '21:30–22:00',
      'Llegada al alojamiento',
      'Bischoffsheim · Chez Fanny et Sébastien',
      'Horario orientativo',
      'pendiente',
      1,
      'Confirmar hora e instrucciones de acceso.',
    ),

    activity(
      '22:00',
      'Descanso y preparación del día siguiente',
      'Chez Fanny et Sébastien · Bischoffsheim',
      '—',
      'previsto',
      1,
      'Descansar y preparar la salida del sábado.',
    ),

    activity(
      'Opcional',
      'Patinaje en Palais Rohan o concierto',
      'Estrasburgo',
      'Según programa',
      'opcional',
      3,
      'Patinaje o concierto solo si hay margen y horario confirmado; no sacrificar el árbol ni la llegada acordada.',
    ),
  ],
};

/* =====================================================
   FUENTES DE CONSULTA
   =====================================================

   KAYSERSBERG

   Oficina de Turismo:
   https://www.kaysersberg.com/

   ESTRASBURGO

   Oficina de Turismo:
   https://www.visitstrasbourg.fr/

   Programa oficial de Navidad:
   https://noel.strasbourg.eu/

   Catedral de Estrasburgo:
   https://www.cathedrale-strasbourg.fr/

   Patrimonio Mundial UNESCO:
   https://whc.unesco.org/en/list/495/

   TRANSPORTE Y APARCAMIENTO

   Compagnie des Transports Strasbourgeois:
   https://www.cts-strasbourg.eu/

   Certificado medioambiental Crit’Air:
   https://www.certificat-air.gouv.fr/

   Fuente complementaria: Laurène Philippot, Mon week-end en Alsace,
   guía del mercado navideño de Estrasburgo, actualizada 27/11/2026.
   Ubicaciones de comerciantes de ediciones anteriores: por confirmar.

   Los tiempos de conducción son estimaciones.

   Comprobar antes del viaje los horarios de mercados,
   el espectáculo del Gran Árbol, el acceso a la
   catedral, las restricciones medioambientales,
   el funcionamiento de los tranvías y los horarios
   de los establecimientos gastronómicos.

   ===================================================== */
