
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
    'Con lluvia moderada, mantener los recorridos principales utilizando ropa impermeable y alternar las visitas exteriores con iglesias, tiendas de artesanía, chocolaterías y winstubs. Las calles empedradas pueden resultar resbaladizas. Con lluvia intensa, reducir las calles secundarias de Riquewihr y Turckheim. Si hay nieve o hielo, utilizar las vías principales, aumentar los márgenes de conducción y evitar caminos entre viñedos. Comprobar posibles modificaciones del calendario de Adviento.',

  trimPlan:
    'Si acumulamos retraso, conservar el recorrido circular de Eguisheim, su mercado y la calle principal de Riquewihr hasta el Dolder. La salida de Riquewihr debe realizarse alrededor de las 15:45 para llegar a Turckheim con margen. En Turckheim podemos omitir Porte de Munster, Porte du Brand y las calles secundarias. La apertura del calendario a las 17:00 es la prioridad absoluta de la tarde. Si estamos cansados, regresar a Colmar después de la ceremonia.',

  towns: [

    /* =================================================
       EGUISHEIM
       ================================================= */

    {
      name: 'Eguisheim',

      country: 'Francia',

      description:
        'Eguisheim es uno de los pueblos más singulares de Alsacia y forma parte de la asociación Les Plus Beaux Villages de France. Su principal característica es su estructura urbana circular, desarrollada alrededor de un castillo medieval y de sucesivos recintos defensivos. Las antiguas murallas dieron lugar a estrechas calles concéntricas bordeadas por casas de entramado de madera. El pueblo está estrechamente vinculado a la producción vitivinícola y rodeado de viñedos, entre los que destacan los grands crus Eichberg y Pfersigberg. También se relaciona tradicionalmente con el nacimiento de Bruno de Eguisheim-Dagsbourg, que llegó a convertirse en el papa León IX en el siglo XI. Durante la Navidad, las fachadas decoradas, los pequeños patios y las fuentes crean un ambiente más íntimo que el de los grandes mercados urbanos. Es un pueblo para recorrer despacio y descubrir sus detalles.',

      highlights: [
        'IMPRESCINDIBLE · Recorrer Rue du Rempart y descubrir la estructura circular del pueblo.',

        'IMPRESCINDIBLE · Fotografiar Le Pigeonnier, uno de los rincones más representativos de la arquitectura alsaciana.',

        'IMPRESCINDIBLE · Place du Château Saint-Léon, la fuente y el conjunto histórico dedicado a León IX.',

        'MERCADO DE NAVIDAD · Jueves 10 de diciembre, de 12:00 a 19:00, según el programa recopilado. Mercado de carácter artesanal y tradicional.',

        'ARQUITECTURA · Observar las vigas de madera, los colores de las fachadas, los patios interiores, las antiguas bodegas y las inscripciones de las viviendas.',

        'CIGÜEÑAS · Buscar los grandes nidos situados sobre algunos tejados. La cigüeña blanca es uno de los símbolos de Alsacia, aunque no está garantizado ver ejemplares en diciembre.',

        'GASTRONOMÍA · Almorzar en una winstub o establecimiento de cocina regional. Consultar L’Atelier de Béné, Caveau d’Eguisheim y Les Épicuriens du Rempart en nuestra guía gastronómica.',

        'FOTOGRAFÍAS · Le Pigeonnier, las curvas de Rue du Rempart, las casas decoradas y la plaza del castillo.',

        'CONSEJO · Aprovechar la mañana para conocer el pueblo antes de la apertura del mercado a las 12:00.',
      ],

      monuments: [
        {
          id: 'rempart',

          name: 'Rue du Rempart · calles concéntricas',

          priority: 1,

          description:
            'Rue du Rempart sigue el trazado de las antiguas defensas medievales de Eguisheim. En lugar de organizarse mediante calles rectas, el pueblo creció formando anillos alrededor de su núcleo fortificado. Las viviendas se adaptaron a esta estructura, dando lugar a fachadas estrechas, curvas y pequeños patios. Durante el paseo debemos fijarnos en las antiguas puertas de las bodegas, las vigas de madera y la forma en que las casas se ajustan al recorrido circular. Es la mejor manera de comprender la singular organización urbana del pueblo.',
        },

        {
          id: 'pigeonnier',

          name: 'Le Pigeonnier',

          priority: 1,

          description:
            'Uno de los rincones más fotografiados de Eguisheim. Una pequeña construcción de entramado de madera situada en una bifurcación de calles crea una perspectiva especialmente característica. La combinación de fachadas tradicionales, tejados inclinados y estrechos pasajes representa muy bien la arquitectura del pueblo. En Navidad, las decoraciones de las viviendas próximas aumentan su atractivo. Conviene fotografiar el conjunto desde cierta distancia para apreciar cómo las calles se abren a ambos lados del edificio.',
        },

        {
          id: 'saint-leon',

          name: 'Place du Château Saint-Léon',

          priority: 1,

          description:
            'La plaza ocupa el núcleo histórico alrededor del cual se desarrolló Eguisheim. El conjunto está asociado al castillo medieval y a la memoria del papa León IX. Su fuente, las construcciones de piedra y las viviendas tradicionales forman uno de los espacios más reconocibles del pueblo. Es un lugar especialmente interesante para comprender el contraste entre la arquitectura defensiva del centro y las casas de entramado de madera de las calles exteriores. Durante el Adviento constituye también un importante punto de encuentro.',
        },

        {
          id: 'chateau-saint-leon',

          name: 'Château Saint-Léon',

          priority: 2,

          description:
            'El castillo recuerda el origen fortificado de Eguisheim y su vinculación con las familias nobiliarias medievales de Alsacia. Su recinto de planta poligonal constituye un elemento fundamental para interpretar el crecimiento circular del pueblo. El conjunto ha experimentado reconstrucciones y transformaciones a lo largo de los siglos. Durante nuestra visita será suficiente contemplar su exterior y relacionar su posición central con el trazado de las calles que acabamos de recorrer.',
        },

        {
          id: 'chapelle-saint-leon',

          name: 'Capilla de Saint-Léon IX',

          priority: 2,

          description:
            'La capilla está dedicada a León IX, papa entre 1049 y 1054 y figura relevante de la reforma de la Iglesia medieval. Su relación con Eguisheim forma parte de la identidad histórica del pueblo. El edificio actual, de inspiración neorrománica, recuerda esa tradición religiosa mediante su arquitectura y decoración. Si se encuentra abierto, podemos realizar una breve visita interior. No es necesario dedicarle mucho tiempo, pero ayuda a comprender la importancia de León IX para los habitantes de Eguisheim.',
        },

        {
          id: 'pierre-paul',

          name: 'Iglesia Saints-Pierre-et-Saint-Paul',

          priority: 2,

          description:
            'La iglesia parroquial conserva elementos de diferentes etapas históricas. Entre sus testimonios más interesantes se encuentra la antigua portada románica, que recuerda la existencia de un templo medieval anterior. El edificio alberga también una imagen medieval de la Virgen que constituye una pieza destacada del patrimonio religioso local. Si está abierta, merece la pena entrar unos minutos para observar su interior. Es una buena parada para combinar patrimonio cultural y descanso durante una mañana fría.',
        },

        {
          id: 'fontaine-saint-leon',

          name: 'Fuente de Saint-Léon',

          priority: 2,

          description:
            'La fuente situada en la plaza del castillo está dedicada al papa León IX, cuya figura aparece representada en el conjunto. Las fuentes desempeñaban antiguamente una función esencial en el abastecimiento de agua de los pueblos alsacianos. Hoy constituyen espacios de encuentro y elementos ornamentales. Desde sus inmediaciones podemos contemplar conjuntamente la capilla, el recinto del castillo y las fachadas tradicionales. Es uno de los mejores lugares para realizar una fotografía general del centro histórico.',
        },

        {
          id: 'maisons-eguisheim',

          name: 'Casas de entramado y antiguas bodegas',

          priority: 2,

          description:
            'Las viviendas tradicionales de Eguisheim muestran la estrecha relación entre arquitectura y producción vitivinícola. Muchas presentan una planta baja destinada antiguamente al almacenamiento, las bodegas o las actividades agrícolas, mientras que las plantas superiores acogían las habitaciones familiares. Las estructuras de madera permitían construir viviendas adaptadas a parcelas pequeñas e irregulares. Debemos observar las puertas de gran tamaño, los símbolos grabados, los patios y las decoraciones navideñas, sin entrar en espacios privados.',
        },
      ],

      walk: [
        '1. Aparcar en Parking du Millénaire. Consultar la señalización especial de Navidad si hubiera cambios.',

        '2. Caminar hacia el centro histórico y localizar el acceso a Rue du Rempart.',

        '3. Recorrer el anillo exterior de calles, observando las viviendas tradicionales y sus antiguas bodegas.',

        '4. Detenernos en Le Pigeonnier para realizar las fotografías imprescindibles.',

        '5. Continuar por las calles circulares y descubrir pequeños patios, fuentes y fachadas decoradas.',

        '6. Entrar hacia el núcleo central del pueblo y llegar a Place du Château Saint-Léon.',

        '7. Contemplar la fuente, el recinto del castillo y la capilla de Saint-Léon IX.',

        '8. Visitar la iglesia Saints-Pierre-et-Saint-Paul si está abierta.',

        '9. Regresar hacia los puestos del mercado de Navidad para aprovechar su apertura a las 12:00.',

        '10. Recorrer los puestos de artesanía, dulces y productos regionales.',

        '11. Almorzar alrededor de las 13:00 en alguno de los establecimientos de nuestra guía gastronómica.',

        '12. Regresar al aparcamiento para salir hacia Riquewihr alrededor de las 14:00.',
      ],
    },

    /* =================================================
       RIQUEWIHR
       ================================================= */

    {
      name: 'Riquewihr',

      country: 'Francia',

      description:
        'Riquewihr es una pequeña ciudad fortificada situada entre los viñedos de la Ruta del Vino de Alsacia. Su patrimonio conserva numerosos edificios de los siglos XV, XVI y XVII, correspondientes a una etapa de prosperidad vinculada al comercio del vino. Durante varios siglos estuvo relacionada con los señores de Horbourg y posteriormente con la casa de Württemberg, lo que explica parte de su herencia cultural germánica. A diferencia de otras localidades alsacianas, conserva buena parte de su trazado histórico y de sus estructuras defensivas. La calle principal asciende desde la entrada inferior hasta la torre del Dolder, atravesando un conjunto de viviendas de comerciantes, antiguas bodegas, fuentes y edificios renacentistas. En Navidad, las decoraciones de las fachadas y los escaparates especializados en adornos convierten el recorrido en uno de los más espectaculares de nuestra ruta.',

      highlights: [
        'IMPRESCINDIBLE · Rue du Général de Gaulle, principal eje histórico y comercial del pueblo.',

        'IMPRESCINDIBLE · Torre del Dolder, símbolo de Riquewihr y testimonio de sus antiguas fortificaciones.',

        'IMPRESCINDIBLE · Fachadas de entramado de madera, antiguos patios de comerciantes y decoraciones navideñas.',

        'MERCADO DE NAVIDAD · Jueves 10 de diciembre, de 10:00 a 18:30, según la información recopilada. Nosotros lo visitaremos entre las 14:30 y las 15:45.',

        'TIENDA ESPECIAL · Féerie de Noël, establecimiento dedicado a las decoraciones navideñas. Consultar apertura y evitar colas excesivas.',

        'DULCES · Buscar pain d’épices, kougelhopf, bredele y chocolate artesanal en las tiendas y puestos del centro.',

        'PATRIMONIO · Porte Haute, Maison du Cloutier, Maison de Hansi y las antiguas murallas.',

        'FOTOGRAFÍAS · Perspectiva ascendente de Rue du Général de Gaulle, torre del Dolder y fachadas decoradas.',

        'CONSEJO · Disponemos de aproximadamente 75 minutos. No realizar visitas largas a museos ni desviarnos hacia los viñedos.',

        'IMPORTANTE · Salir hacia Turckheim a las 15:45. No comprometer el calendario de Adviento por prolongar esta visita.',
      ],

      monuments: [
        {
          id: 'general-gaulle',

          name: 'Rue du Général de Gaulle',

          priority: 1,

          description:
            'La calle principal de Riquewihr atraviesa el pueblo desde su entrada inferior hasta la torre del Dolder. Reúne numerosas casas de entramado de madera construidas durante la prosperidad vitivinícola de los siglos XVI y XVII. Muchas conservan antiguas puertas de bodegas, patios, miradores y símbolos relacionados con sus propietarios. Debemos mirar hacia los pisos superiores, donde se concentran numerosos detalles arquitectónicos. Durante la Navidad, las decoraciones y los escaparates convierten esta calle en el escenario principal de nuestra visita.',
        },

        {
          id: 'dolder',

          name: 'Torre del Dolder',

          priority: 1,

          description:
            'Construida en 1291 como parte del sistema defensivo medieval, la torre del Dolder alcanza aproximadamente 25 metros de altura. Su aspecto cambia según el lado desde el que se observa: hacia el exterior presenta una imagen defensiva, mientras que la fachada orientada al pueblo incorpora entramado de madera y elementos más ornamentales. Funcionaba como puerta de acceso y torre de vigilancia. Es el monumento más emblemático de Riquewihr. Para nuestra visita será suficiente contemplar ambas fachadas y realizar fotografías desde la calle principal.',
        },

        {
          id: 'porte-haute',

          name: 'Porte Haute y antiguas murallas',

          priority: 2,

          description:
            'La Porte Haute formaba parte del sistema de protección situado en el extremo superior de Riquewihr. Su posición, próxima al Dolder, permite comprender cómo se reforzaba la entrada a la ciudad mediante diferentes elementos defensivos. Las puertas controlaban el acceso de personas y mercancías, mientras que las murallas protegían las viviendas y las actividades comerciales. Si disponemos de margen, podemos atravesar brevemente el conjunto para observar la diferencia entre el interior histórico y el paisaje de viñedos que rodea el pueblo.',
        },

        {
          id: 'maison-cloutier',

          name: 'Maison du Cloutier',

          priority: 2,

          description:
            'Esta vivienda histórica es un ejemplo de la riqueza arquitectónica de Riquewihr durante el Renacimiento. Sus elementos de madera y sus proporciones muestran la importancia que alcanzaron las viviendas de artesanos y comerciantes. Conviene fijarse en la composición de la fachada y en la relación entre los espacios comerciales de las plantas inferiores y las zonas residenciales superiores. Es una parada breve que podemos incorporar al paseo por la calle principal sin alterar el itinerario.',
        },

        {
          id: 'fontaine-sinne',

          name: 'Fontaine de la Sinne',

          priority: 2,

          description:
            'Situada cerca del Dolder, esta fuente recuerda la importancia de los espacios públicos en la vida económica de Riquewihr. Históricamente estuvo vinculada a actividades comerciales y al control de recipientes utilizados en el comercio del vino. La fuente y las fachadas que la rodean forman uno de los conjuntos más característicos de la parte alta del pueblo. Es una buena parada para descansar unos minutos y observar la torre desde una perspectiva diferente.',
        },

        {
          id: 'hansi',

          name: 'Maison de Hansi',

          priority: 2,

          description:
            'Hansi fue el nombre artístico de Jean-Jacques Waltz, ilustrador alsaciano conocido por sus representaciones de pueblos, personajes y costumbres regionales. Sus dibujos contribuyeron a difundir una imagen muy reconocible de Alsacia, con casas tradicionales, trajes regionales y escenas de la vida cotidiana. El espacio dedicado a su obra permite descubrir esta tradición gráfica. Dado el tiempo disponible, nuestra parada será principalmente exterior, dejando una eventual visita interior para otra ocasión.',
        },

        {
          id: 'tour-voleurs',

          name: 'Tour des Voleurs · Torre de los Ladrones',

          priority: 3,

          description:
            'La Torre de los Ladrones pertenece al antiguo sistema defensivo de Riquewihr y recuerda las funciones judiciales y penitenciarias que desempeñaban determinadas construcciones medievales. Su arquitectura contrasta con las fachadas comerciales y residenciales del centro. El conjunto permite conocer una faceta menos idealizada de la historia urbana. Solo nos acercaremos si hemos completado los lugares imprescindibles y todavía disponemos de tiempo antes de regresar al aparcamiento.',
        },

        {
          id: 'feerie-noel',

          name: 'Féerie de Noël',

          priority: 2,

          description:
            'Una tienda especializada en decoraciones navideñas que encaja especialmente bien con el carácter de nuestro viaje. Su interés reside en descubrir adornos tradicionales, figuras, motivos de madera y objetos relacionados con la Navidad centroeuropea. No es un monumento histórico, sino una experiencia comercial y decorativa que podemos disfrutar durante el recorrido. Si existe una cola considerable, será preferible continuar por el pueblo para no comprometer nuestra llegada a Turckheim.',
        },
      ],

      walk: [
        '1. Aparcar en el entorno de Avenue Méquillet, siguiendo las indicaciones de estacionamiento navideño.',

        '2. Dirigirnos hacia la entrada inferior del casco histórico y comenzar el recorrido ascendente.',

        '3. Recorrer Rue du Général de Gaulle, observando las fachadas y las decoraciones de Navidad.',

        '4. Detenernos brevemente en las casas históricas y los escaparates más interesantes.',

        '5. Visitar Féerie de Noël si está abierta y no hay demasiada espera.',

        '6. Continuar hasta Fontaine de la Sinne y la torre del Dolder.',

        '7. Contemplar la Porte Haute y las murallas si disponemos de margen.',

        '8. Regresar por la calle principal, visitando los puestos navideños y comprando algún dulce artesanal.',

        '9. A las 15:30 aproximadamente, comenzar el regreso hacia el aparcamiento.',

        '10. Salir hacia Turckheim a las 15:45.',
      ],
    },

    /* =================================================
       TURCKHEIM
       ================================================= */

    {
      name: 'Turckheim',

      country: 'Francia',

      description:
        'Turckheim es una antigua ciudad fortificada situada a la entrada del valle de Munster. En 1312 obtuvo el rango de ciudad imperial y posteriormente formó parte de la Décapole, una alianza de diez ciudades alsacianas vinculadas al Sacro Imperio Romano Germánico. Su patrimonio conserva tres antiguas puertas medievales, viviendas de entramado de madera y edificios relacionados con su actividad administrativa y vitivinícola. También es conocida por la tradición del vigilante nocturno, que recuerda la figura encargada antiguamente de proteger la ciudad durante la noche. En Navidad, Turckheim ofrece una experiencia diferente a la de otros pueblos: cada tarde se abre una ventana de su calendario gigante de Adviento, dedicado a las tradiciones, leyendas y costumbres alsacianas. Nuestra visita estará organizada alrededor de esta ceremonia.',

      highlights: [
        'IMPRESCINDIBLE · Apertura del calendario gigante de Adviento a las 17:00.',

        'ESPECIAL 10 DE DICIEMBRE · Según el programa municipal recopilado, la ventana de este día está dedicada a los bredalas, las tradicionales galletas navideñas alsacianas.',

        'IMPRESCINDIBLE · Porte de France y recorrido hacia Place Turenne.',

        'PATRIMONIO · Corps de Garde, Hôtel de Ville e iglesia Sainte-Anne.',

        'OPCIONAL · Porte de Munster y Porte du Brand, únicamente si disponemos de tiempo antes o después de la ceremonia.',

        'MERCADO NAVIDEÑO · Descubrir los puestos del centro, las decoraciones y las pequeñas construcciones navideñas. Comprobar el horario de cierre específico del jueves.',

        'GASTRONOMÍA · Probar bredalas, chocolate caliente o una bebida navideña sin alcohol para el conductor y el adolescente.',

        'TRADICIÓN · Ronda del vigilante nocturno. No confirmada para nuestra fecha; no organizar la jornada contando con ella.',

        'FOTOGRAFÍAS · Porte de France, Place Turenne, las fachadas iluminadas y la apertura de la ventana del calendario.',

        'CONSEJO · Llegar alrededor de las 16:10 y estar situados en el entorno del calendario antes de las 16:40.',
      ],

      monuments: [
        {
          id: 'calendar',

          name: 'Calendario gigante de Adviento',

          priority: 1,

          description:
            'El calendario de Adviento de Turckheim convierte la cuenta atrás hasta Navidad en una celebración colectiva. Cada tarde se abre uno de sus postigos para descubrir una ilustración relacionada con el patrimonio, las leyendas o las tradiciones de Alsacia. El calendario se encuentra en el entorno de Place Turenne y constituye una de las experiencias navideñas más características de la localidad. El 10 de diciembre, según el programa de 2026 recopilado, el motivo está dedicado a los bredalas. Debemos llegar con antelación para contemplar la ceremonia desde una posición cómoda.',
        },

        {
          id: 'porte-france',

          name: 'Porte de France',

          priority: 1,

          description:
            'Es una de las tres puertas históricas que permitían acceder a la ciudad fortificada de Turckheim. Su estructura recuerda la importancia de controlar la entrada de personas y mercancías durante la Edad Media. A través de ella podemos pasar del entorno exterior al casco histórico y comprender la función de las antiguas murallas. La torre, su arco y las viviendas próximas forman un conjunto especialmente atractivo para fotografiar durante el Adviento.',
        },

        {
          id: 'place-turenne',

          name: 'Place Turenne y Corps de Garde',

          priority: 1,

          description:
            'Place Turenne constituye uno de los principales espacios históricos de la ciudad. En su entorno encontramos edificios relacionados con la administración y la vigilancia urbana, entre ellos el Corps de Garde. Este último recuerda las funciones que desempeñaban los encargados de proteger la localidad y controlar sus accesos. Las fachadas tradicionales y los edificios públicos permiten comprender la importancia histórica de Turckheim como ciudad imperial. Durante la Navidad, la plaza se convierte en el centro de nuestra experiencia de Adviento.',
        },

        {
          id: 'hotel-ville',

          name: 'Hôtel de Ville',

          priority: 2,

          description:
            'El ayuntamiento representa la tradición administrativa de Turckheim y su pasado como ciudad con privilegios propios dentro del Sacro Imperio. Su arquitectura recuerda la importancia que tuvieron las instituciones municipales en las ciudades alsacianas. Conviene observar su fachada y su relación con los edificios históricos de Place Turenne. No necesitamos realizar una visita interior: su interés principal para nosotros está en el conjunto urbano y en el ambiente navideño de sus inmediaciones.',
        },

        {
          id: 'sainte-anne',

          name: 'Iglesia Sainte-Anne',

          priority: 2,

          description:
            'La iglesia parroquial de Sainte-Anne conserva testimonios de diferentes etapas de la historia religiosa de Turckheim. El campanario recuerda la existencia de construcciones medievales anteriores, mientras que otras partes del templo reflejan transformaciones posteriores. Su presencia domina el entorno del casco antiguo y ayuda a comprender la organización tradicional de la ciudad. Si permanece abierta, podemos entrar brevemente, siempre que no comprometa nuestra llegada al calendario.',
        },

        {
          id: 'porte-munster',

          name: 'Porte de Munster',

          priority: 3,

          description:
            'Esta puerta histórica comunicaba Turckheim con el valle de Munster y las rutas que penetraban hacia los Vosgos. Su función estaba relacionada con la defensa y el control de los desplazamientos entre la ciudad y su entorno. Junto con Porte de France y Porte du Brand, permite reconstruir mentalmente el antiguo recinto amurallado. Es una visita secundaria que realizaremos únicamente si disponemos de suficiente tiempo.',
        },

        {
          id: 'porte-brand',

          name: 'Porte du Brand',

          priority: 3,

          description:
            'La tercera puerta histórica de Turckheim se relaciona con el sector de los viñedos y el paisaje vitivinícola que rodea la localidad. El nombre Brand también está asociado a uno de los grands crus de Alsacia. Su visita permite entender la conexión entre las defensas urbanas y las actividades agrícolas exteriores. Podemos prescindir de este desplazamiento si estamos cansados o si la ceremonia del calendario está próxima a comenzar.',
        },

        {
          id: 'maisons-turckheim',

          name: 'Casas históricas y calles del recinto',

          priority: 2,

          description:
            'Las calles de Turckheim conservan viviendas tradicionales que reflejan la prosperidad de comerciantes, artesanos y productores de vino. Sus estructuras de madera, antiguas puertas de acceso a bodegas y fachadas decoradas son testimonios de la vida cotidiana de la ciudad. A diferencia de los grandes monumentos, estos edificios permiten descubrir la historia a través de pequeños detalles. Después del calendario podemos dedicar unos minutos a pasear por las calles próximas y disfrutar de la iluminación.',
        },
      ],

      walk: [
        '1. Llegar al aparcamiento de Place de la République alrededor de las 16:10.',

        '2. Entrar en el casco histórico a través de Porte de France.',

        '3. Caminar directamente hacia Place Turenne para localizar el calendario de Adviento.',

        '4. Contemplar el Corps de Garde, el ayuntamiento y las fachadas próximas.',

        '5. Si todavía disponemos de tiempo, acercarnos brevemente a la iglesia Sainte-Anne.',

        '6. Antes de las 16:40, regresar al entorno del calendario y buscar una buena posición.',

        '7. A las 17:00, disfrutar de la apertura de la ventana dedicada a los bredalas.',

        '8. Después de la ceremonia, recorrer los puestos que permanezcan abiertos y tomar una bebida caliente.',

        '9. Si tenemos tiempo y energía, pasear hacia Porte de Munster o Porte du Brand. No es necesario visitar ambas.',

        '10. Regresar al aparcamiento y salir hacia Colmar alrededor de las 19:00.',
      ],
    },
  ],

  /* ===================================================
     EXPERIENCIA NAVIDEÑA PRINCIPAL
     =================================================== */

  experience:
    'Calendario gigante de Adviento de Turckheim. Cada tarde, a las 17:00, la localidad celebra la apertura de una nueva ventana dedicada a las tradiciones y al patrimonio alsaciano. El jueves 10 de diciembre de 2026, según el programa municipal recopilado, el motivo será el de los bredalas: pequeñas galletas navideñas elaboradas tradicionalmente con mantequilla, almendras, canela, anís y otros ingredientes. Es una oportunidad para descubrir una costumbre familiar profundamente arraigada en Alsacia. La ceremonia es gratuita y constituye nuestra experiencia imprescindible de la tarde. Llegaremos con suficiente antelación y, después, intentaremos probar algunas de estas galletas en los puestos o comercios del pueblo.',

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
      'Priorizar el desayuno en el apartamento de Colmar con compra de supermercado. Reservar un presupuesto orientativo de 60 € para desayunos y tentempiés del grupo. Preparar ropa de abrigo, comprobar la previsión meteorológica y llevar agua, batería externa y una bolsa para las compras navideñas.',
    ),

    activity(
      '09:30',
      'Salida hacia Eguisheim',
      'Colmar → Eguisheim',
      '15–20 min estimados',
      'previsto',
      1,
      'Utilizar las vías principales. Aparcar en Parking du Millénaire o seguir la señalización especial de Navidad.',
    ),

    activity(
      '10:00–12:00',
      'Recorrido cultural y fotográfico',
      'Eguisheim',
      '2 h',
      'previsto',
      1,
      'Recorrer Rue du Rempart, Le Pigeonnier, Place du Château Saint-Léon, la fuente y la iglesia. Aprovechar la tranquilidad de la mañana antes de la apertura del mercado.',
    ),

    activity(
      '12:00–13:00',
      'Mercado de Navidad de Eguisheim',
      'Centro histórico',
      '1 h',
      'previsto',
      1,
      'Horario recopilado para el jueves: 12:00–19:00. Buscar artesanía, dulces tradicionales y productos regionales. Fuente: eguisheim.com.',
    ),

    activity(
      '13:00–14:00',
      'Almuerzo tradicional alsaciano',
      'Eguisheim',
      '1 h',
      'pendiente',
      2,
      'Consultar L’Atelier de Béné, Caveau d’Eguisheim o Les Épicuriens du Rempart. Podemos probar tarte flambée, baeckeoffe o choucroute. Consultar precios y alternativas en /gastronomia/. No hay restaurante reservado.',
    ),

    activity(
      '14:00',
      'Salida hacia Riquewihr',
      'Eguisheim → Riquewihr',
      '25–35 min estimados',
      'previsto',
      1,
      'Seguir las vías principales según tráfico y meteorología. Evitar caminos estrechos entre viñedos. Contemplar el paisaje durante el trayecto sin realizar paradas adicionales.',
    ),

    activity(
      '14:30–15:15',
      'Recorrido por el pueblo fortificado',
      'Riquewihr',
      '45 min',
      'previsto',
      1,
      'Recorrer Rue du Général de Gaulle hasta el Dolder, contemplando las casas renacentistas, las fuentes y las decoraciones. Porte Haute queda como visita breve si disponemos de margen.',
    ),

    activity(
      '15:15–15:30',
      'Mercado y dulces navideños',
      'Riquewihr',
      '15 min',
      'previsto',
      2,
      'Aprovechar el regreso por la calle principal para visitar algunos puestos, comprar pain d’épices o bredele y descubrir las tiendas de Navidad. El mercado permanece abierto hasta las 18:30 según el horario recopilado.',
    ),

    activity(
      '15:30–15:45',
      'Regreso al aparcamiento',
      'Riquewihr',
      '15 min',
      'previsto',
      1,
      'Finalizar las compras y regresar al vehículo. No prolongar esta visita porque debemos llegar a tiempo al calendario de Turckheim.',
    ),

    activity(
      '15:45',
      'Salida hacia Turckheim',
      'Riquewihr → Turckheim',
      '25–35 min estimados',
      'previsto',
      1,
      'Priorizar las carreteras principales. El objetivo es llegar alrededor de las 16:10–16:20, con margen suficiente antes de la ceremonia.',
    ),

    activity(
      '16:10–16:40',
      'Llegada y primer recorrido',
      'Turckheim',
      '30 min estimados',
      'previsto',
      1,
      'Aparcar en el entorno de Place de la République. Entrar por Porte de France y localizar Place Turenne y el calendario. Si llegamos más tarde, ir directamente a la plaza.',
    ),

    activity(
      '16:40–17:00',
      'Preparativos para la ceremonia',
      'Place Turenne',
      '20 min',
      'previsto',
      1,
      'Buscar una posición cómoda para observar la apertura del calendario. Aprovechar para contemplar las decoraciones y realizar fotografías.',
    ),

    activity(
      '17:00',
      'Apertura del calendario de Adviento',
      'Turckheim · Place Turenne',
      'Duración según ceremonia',
      'previsto',
      1,
      'Experiencia imprescindible. La ventana del 10 de diciembre está dedicada a los bredalas según el programa municipal recopilado. Actividad gratuita. Fuente: turckheim.fr.',
    ),

    activity(
      'Después del calendario',
      'Mercado, dulces y paseo iluminado',
      'Turckheim',
      'Hasta las 19:00',
      'previsto',
      2,
      'Recorrer los puestos que permanezcan abiertos, probar galletas navideñas y tomar chocolate caliente. Si tenemos energía, visitar alguna de las puertas medievales secundarias.',
    ),

    activity(
      '19:00',
      'Regreso a Colmar',
      'Turckheim → Colmar',
      '15–25 min estimados',
      'previsto',
      1,
      'Regresar al apartamento, dejar el coche aparcado y salir caminando hacia el restaurante elegido.',
    ),

    activity(
      '19:45–21:15',
      'Cena en Ô Tour du Grill',
      '8 rue Curie, Colmar',
      '1 h 30 min',
      'pendiente',
      1,
      'Recomendado para las 19:45, pendiente de reserva. Buffet libre de cocina francesa, internacional y parrillada, con entrantes, guisos, hamburguesas, carnes, pescados, mariscos y postres. Cena de martes a jueves: 24,90 € por persona; coste estimado para cinco: 124,50 €, más bebidas si no están incluidas. Horario de cena: 18:45–22:00. Teléfono: +33 3 89 24 00 62. Alternativas conservadas: La Soï, Flamm’Anna, Schwendi Bier und Wistub o Wistub Brenner. Consultar /gastronomia/.',
    ),

    activity(
      '21:15',
      'Último paseo por Colmar',
      'Casco histórico',
      'Opcional',
      'opcional',
      3,
      'Aprovechar nuestra última noche en Colmar para visitar alguna calle iluminada que no pudimos recorrer el miércoles. Si estamos cansados, regresar directamente al apartamento.',
    ),

    activity(
      '21:45',
      'Regreso y preparación del equipaje',
      'Apartamento de Colmar',
      '—',
      'previsto',
      1,
      'Preparar el equipaje porque mañana abandonaremos el alojamiento antes de visitar Kaysersberg y Estrasburgo. Dejar documentación, ropa de abrigo y objetos necesarios fácilmente accesibles.',
    ),

    activity(
      'Opcional',
      'Ronda del vigilante nocturno',
      'Turckheim',
      'Sin horario confirmado',
      'opcional',
      3,
      'Tradición histórica de la localidad. No está confirmada para el jueves 10 de diciembre. No retrasar el regreso a Colmar ni modificar el planning contando con esta actividad.',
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
