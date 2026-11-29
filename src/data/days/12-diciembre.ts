
import type { Status, TripDay } from '../../types/travel';

/* =====================================================
   SÁBADO 12 DE DICIEMBRE
   RIBEAUVILLÉ · GENGENBACH · SELVA NEGRA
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

  title: 'Navidad medieval y Selva Negra',

  tagline:
    'Juglares, artesanos y castillos medievales en Alsacia; casas de cuento y un calendario gigante en la Selva Negra.',

  drive:
    'Sélestat → Ribeauvillé → Gengenbach → Hügelsheim. Ribeauvillé–Gengenbach: aproximadamente 95–110 km. Gengenbach–Hügelsheim: aproximadamente 60–65 km. Tiempos sujetos al tráfico y la meteorología.',

  accommodation:
    'Hotel Schwan, Hügelsheim. Reserva realizada para cinco personas, con cobro previsto el 9 de diciembre. Mantener esta reserva mientras no se confirme una alternativa mejor próxima al aeropuerto.',

  parkingIds: [
    'ribeauville-cordon-schmidt',
    'gengenbach-schneckenmatt',
  ],

  /* ===================================================
     ALTERNATIVAS Y PRIORIDADES
     =================================================== */

  weatherPlan:
    'Con lluvia moderada, mantener el mercado medieval de Ribeauvillé utilizando ropa impermeable y alternar las visitas exteriores con comercios, iglesias y establecimientos gastronómicos. En Gengenbach, reducir el recorrido cultural y buscar refugio en una cafetería antes de la apertura del calendario. Con nieve, hielo o niebla, priorizar las carreteras principales y aumentar el margen de conducción. Evitar caminos secundarios entre viñedos y carreteras de montaña innecesarias. La llegada a Gengenbach antes de las 17:30 es prioritaria, siempre que las condiciones de circulación sean seguras.',

  trimPlan:
    'Si acumulamos retraso, concentrar la visita de Ribeauvillé en Grand’Rue, el mercado medieval y la Tour des Bouchers. No subir a los castillos ni realizar visitas interiores prolongadas. En Gengenbach, conservar Marktplatz, Rathaus, mercado navideño y apertura del calendario a las 18:00. Podemos prescindir de las torres secundarias y de la visita interior de la abadía. Si estamos cansados, realizar una cena informal en el mercado y salir antes hacia Hügelsheim. Mañana debemos madrugar mucho para devolver el coche y tomar el vuelo.',

  towns: [

    /* =================================================
       RIBEAUVILLÉ
       ================================================= */

    {
      name: 'Ribeauvillé',

      country: 'Francia',

      description:
        'Ribeauvillé es una antigua ciudad medieval situada entre los viñedos alsacianos y las primeras elevaciones de los Vosgos. Su historia está estrechamente vinculada a los señores de Ribeaupierre, una poderosa familia nobiliaria que controló durante siglos este territorio. Los restos de tres castillos situados sobre la localidad recuerdan su importancia estratégica y defensiva. El casco histórico conserva viviendas de entramado de madera, antiguas fortificaciones, fuentes renacentistas y edificios relacionados con la actividad comercial y vitivinícola. Ribeauvillé es también conocida por su tradición de músicos ambulantes, trovadores y juglares, vinculada históricamente a la protección ejercida por los señores de Ribeaupierre. Durante la Navidad, esta herencia medieval inspira un mercado muy diferente de los demás que visitaremos en Alsacia. Los personajes caracterizados, las animaciones, los oficios tradicionales y la ambientación histórica convierten el recorrido en una experiencia especialmente teatral y participativa.',

      highlights: [
        'IMPRESCINDIBLE · Mercado medieval de Navidad. Es una de las experiencias más originales de todo nuestro viaje.',

        'HORARIO · Sábado 12 de diciembre, de 10:00 a 19:00, según el programa municipal recopilado. Nuestra visita se concentrará entre las 10:00 y las 13:00.',

        'AMBIENTACIÓN MEDIEVAL · Buscar músicos, juglares, personajes caracterizados, artesanos y demostraciones de antiguos oficios, según el programa de animaciones.',

        'IMPRESCINDIBLE · Recorrer Grand’Rue, contemplando las casas históricas, los puestos y las decoraciones.',

        'IMPRESCINDIBLE · Tour des Bouchers, uno de los principales testimonios de las antiguas fortificaciones.',

        'PATRIMONIO · Place de la Sinne, Fontaine Friedrich, Hôtel de Ville y Maison des Ménétriers.',

        'PATRIMONIO RELIGIOSO · Iglesia Saint-Grégoire y antiguo conjunto de los Agustinos.',

        'CASTILLOS · Saint-Ulrich, Girsberg y Haut-Ribeaupierre. Contemplarlos desde el pueblo, sin realizar ninguna excursión de montaña.',

        'GASTRONOMÍA MEDIEVAL · Buscar platos calientes, panes, carnes, dulces regionales y elaboraciones tradicionales ofrecidas en los puestos.',

        'PASTELERÍA · Consultar Schaal & Co para comprar dulces o realizar una breve pausa gastronómica, según apertura.',

        'ALMUERZO · Priorizar la comida informal en el mercado medieval. Como alternativa, consultar Pfifferhus y los establecimientos de nuestra guía gastronómica.',

        'FOTOGRAFÍAS · Grand’Rue, Tour des Bouchers, personajes medievales, fachadas decoradas y vistas de los castillos.',

        'TRANSPORTE · Utilizar el aparcamiento disuasorio y la lanzadera prevista para el mercado. Confirmar previamente horarios, frecuencia y tarifa.',

        'IMPORTANTE · No prolongar la visita más allá de las 13:00. Debemos regresar al coche y salir hacia Alemania aproximadamente a las 13:30.',
      ],

      monuments: [
        {
          id: 'grand-rue',

          name: 'Grand’Rue · Calle histórica',

          priority: 1,

          description:
            'Grand’Rue constituye el principal eje histórico de Ribeauvillé y atraviesa buena parte del casco antiguo. Sus viviendas reflejan la prosperidad de comerciantes, artesanos y productores de vino durante los siglos medievales y renacentistas. Debemos observar las estructuras de madera, los miradores, las antiguas puertas de bodegas y los símbolos que decoran algunas fachadas. Durante el mercado medieval, la calle se transforma en un escenario de animaciones, puestos y personajes caracterizados. Es el lugar donde mejor podremos combinar la visita cultural con la experiencia navideña.',
        },

        {
          id: 'bouchers',

          name: 'Tour des Bouchers · Torre de los Carniceros',

          priority: 1,

          description:
            'La Torre de los Carniceros es uno de los monumentos más emblemáticos de Ribeauvillé. Su origen está relacionado con las antiguas fortificaciones medievales que dividían y protegían diferentes sectores de la ciudad. Su nombre recuerda la vinculación histórica del edificio con el gremio de los carniceros. La torre, de considerable altura, domina una de las principales perspectivas de Grand’Rue. Debemos observar su estructura de piedra, el arco de paso y su posición dentro del entramado urbano. Es una parada imprescindible durante el mercado medieval.',
        },

        {
          id: 'sinne',

          name: 'Place de la Sinne',

          priority: 2,

          description:
            'Esta plaza recuerda la importancia que tuvo el comercio del vino en Ribeauvillé. Su nombre está relacionado con antiguas actividades de medición y control de recipientes utilizados en las transacciones comerciales. Las plazas de este tipo desempeñaban un papel fundamental en la organización económica de las ciudades alsacianas. Actualmente, el conjunto de fachadas y la fuente central forman un espacio especialmente agradable para contemplar la arquitectura histórica y disfrutar del ambiente navideño.',
        },

        {
          id: 'fontaine-friedrich',

          name: 'Fontaine Friedrich',

          priority: 2,

          description:
            'Situada en Place de la Sinne, la fuente está vinculada al escultor André Friedrich, nacido en Ribeauvillé. Su presencia recuerda la importancia de las fuentes públicas como elementos funcionales y ornamentales de las ciudades históricas. Conviene observar sus detalles escultóricos y la relación del monumento con las viviendas tradicionales que rodean la plaza. Es una parada breve que podemos realizar durante nuestro recorrido sin alejarnos del mercado medieval.',
        },

        {
          id: 'mairie',

          name: 'Hôtel de Ville · Ayuntamiento',

          priority: 2,

          description:
            'El ayuntamiento representa la evolución de Ribeauvillé como centro administrativo y comercial. Su arquitectura del siglo XVIII contrasta con las viviendas medievales y renacentistas de Grand’Rue. El edificio recuerda la importancia de las instituciones municipales en una ciudad históricamente vinculada al poder de los señores de Ribeaupierre. Durante nuestra visita será suficiente contemplar su fachada y el conjunto urbano que lo rodea. La plaza constituye también un buen punto de referencia para orientarnos.',
        },

        {
          id: 'menetriers',

          name: 'Maison des Ménétriers · Casa de los Juglares',

          priority: 1,

          description:
            'Esta casa histórica, también conocida como Pfifferhus, recuerda una de las tradiciones más singulares de Ribeauvillé: la de los músicos ambulantes y juglares. Los señores de Ribeaupierre estuvieron históricamente vinculados a la protección y organización de estas agrupaciones musicales. La vivienda conserva elementos ornamentales que permiten descubrir esa memoria cultural. Su importancia resulta especialmente evidente durante el mercado medieval, cuando los personajes, músicos y animaciones recuperan simbólicamente el ambiente de aquella época. Conviene observar su fachada durante nuestro paseo.',
        },

        {
          id: 'saint-gregoire',

          name: 'Iglesia Saint-Grégoire',

          priority: 2,

          description:
            'La iglesia de Saint-Grégoire constituye uno de los principales testimonios del patrimonio religioso medieval de Ribeauvillé. Su arquitectura conserva elementos góticos que recuerdan la importancia de la localidad durante aquella etapa histórica. Debemos fijarnos en las ventanas, las portadas y la estructura de piedra del edificio. Si permanece abierta y disponemos de tiempo, podemos realizar una breve visita interior. En caso contrario, será suficiente contemplar su exterior durante el recorrido por el casco antiguo.',
        },

        {
          id: 'saint-augustin',

          name: 'Antigua iglesia y conjunto de los Agustinos',

          priority: 2,

          description:
            'La presencia de los Agustinos en Ribeauvillé recuerda el papel que desempeñaban las comunidades religiosas en la organización de las ciudades medievales. Los conventos y sus iglesias estaban relacionados con la vida espiritual, la asistencia y la actividad cultural de las poblaciones. Este conjunto permite descubrir una dimensión diferente del patrimonio local, más allá de las viviendas comerciales y las fortificaciones. Su visita será breve y dependerá del tiempo disponible durante nuestro recorrido.',
        },

        {
          id: 'castles',

          name: 'Los tres castillos de Ribeaupierre',

          priority: 2,

          description:
            'Sobre Ribeauvillé se levantan las ruinas de tres castillos medievales: Saint-Ulrich, Girsberg y Haut-Ribeaupierre. Su posición elevada permitía controlar el territorio, los accesos al valle y las rutas comerciales. Constituyen uno de los elementos paisajísticos más característicos de la localidad y recuerdan el poder alcanzado por los señores de Ribeaupierre. Durante nuestra visita intentaremos identificarlos desde las calles y plazas del pueblo. No realizaremos ninguna subida, ya que los senderos requieren tiempo y pueden presentar dificultades en invierno.',
        },

        {
          id: 'saint-ulrich',

          name: 'Castillo de Saint-Ulrich',

          priority: 3,

          description:
            'Saint-Ulrich es el más destacado de los tres castillos por la importancia y extensión de sus restos. Fue una de las principales residencias de los señores de Ribeaupierre y conserva elementos que permiten imaginar la organización de una fortaleza nobiliaria medieval. Su posición domina el valle y ofrece una imagen representativa del paisaje histórico alsaciano. Intentaremos reconocer su silueta desde el pueblo, sin realizar el recorrido de montaña.',
        },

        {
          id: 'girsberg',

          name: 'Castillo de Girsberg',

          priority: 3,

          description:
            'El castillo de Girsberg se encuentra sobre una elevación rocosa próxima a Saint-Ulrich. Su posición aprovecha las características naturales del terreno para reforzar la defensa de la construcción. Aunque sus dimensiones son menores que las de otros castillos del conjunto, su emplazamiento resulta especialmente llamativo. Podemos intentar identificarlo desde los puntos del pueblo donde exista una buena perspectiva de las montañas.',
        },

        {
          id: 'haut-ribeaupierre',

          name: 'Castillo de Haut-Ribeaupierre',

          priority: 3,

          description:
            'Haut-Ribeaupierre ocupa una posición más elevada dentro del conjunto de fortificaciones. Su emplazamiento permitía vigilar una amplia extensión del territorio y complementaba el control estratégico ejercido desde los otros castillos. Sus ruinas recuerdan la importancia de las construcciones defensivas en los Vosgos durante la Edad Media. La visita queda limitada a su identificación desde la distancia, siempre que la visibilidad y la meteorología lo permitan.',
        },

        {
          id: 'marche-medieval',

          name: 'Mercado medieval de Navidad',

          priority: 1,

          description:
            'A diferencia de los mercados tradicionales de Colmar, Eguisheim o Estrasburgo, el de Ribeauvillé desarrolla una ambientación inspirada en la Edad Media. Los puestos, los personajes caracterizados, las demostraciones artesanales y las animaciones recuperan simbólicamente la vida de aquella época. La tradición de los músicos y juglares aporta una identidad especialmente propia a esta celebración. Conviene disfrutar de las actuaciones que encontremos durante el paseo, sin intentar seguir un programa demasiado rígido. También es una buena oportunidad para almorzar de manera informal y descubrir productos diferentes.',
        },
      ],

      walk: [
        '1. Llegar al aparcamiento disuasorio Cordon-Schmidt alrededor de las 09:00.',

        '2. Localizar la lanzadera y comprobar los horarios de regreso antes de entrar en Ribeauvillé.',

        '3. Llegar al casco histórico alrededor de las 10:00, coincidiendo con la apertura del mercado medieval.',

        '4. Comenzar el recorrido por Grand’Rue y descubrir los primeros puestos y personajes caracterizados.',

        '5. Contemplar las fachadas tradicionales, las antiguas bodegas y los detalles arquitectónicos de las viviendas.',

        '6. Buscar la Maison des Ménétriers y conocer la tradición de los músicos y juglares.',

        '7. Continuar hacia Place de l’Hôtel de Ville y la Tour des Bouchers.',

        '8. Recorrer Place de la Sinne y contemplar Fontaine Friedrich.',

        '9. Acercarnos a Saint-Grégoire y al antiguo conjunto de los Agustinos si disponemos de tiempo.',

        '10. Buscar perspectivas de los tres castillos desde las calles del pueblo.',

        '11. Disfrutar de las animaciones medievales que encontremos durante el recorrido.',

        '12. Almorzar alrededor de las 12:15 en los puestos del mercado o en un establecimiento cercano.',

        '13. A las 13:00, comenzar el regreso hacia la lanzadera.',

        '14. Recoger el vehículo y salir hacia Gengenbach aproximadamente a las 13:30.',
      ],
    },

    /* =================================================
       GENGENBACH
       ================================================= */

    {
      name: 'Gengenbach',

      country: 'Alemania',

      description:
        'Gengenbach es una pequeña ciudad histórica situada en el valle del río Kinzig, en el estado alemán de Baden-Württemberg y en el entorno occidental de la Selva Negra. Su desarrollo estuvo estrechamente relacionado con una antigua abadía benedictina fundada en la Edad Media. Posteriormente adquirió la condición de ciudad imperial libre dentro del Sacro Imperio Romano Germánico, lo que favoreció su actividad comercial y su autonomía municipal. Conserva un conjunto especialmente atractivo de casas de entramado de madera, calles estrechas, antiguas puertas defensivas y edificios religiosos. Aunque su arquitectura presenta semejanzas con la de los pueblos alsacianos, la cultura, la gastronomía y las tradiciones navideñas muestran claramente su identidad alemana. Durante el Adviento, su ayuntamiento se transforma en un calendario monumental gracias a sus veinticuatro ventanas. Esta celebración constituye una de las experiencias navideñas más conocidas de la Selva Negra y será el broche final de nuestro viaje.',

      highlights: [
        'IMPRESCINDIBLE · Marktplatz, plaza principal de Gengenbach y centro de la celebración navideña.',

        'IMPRESCINDIBLE · Rathaus, cuyo conjunto de veinticuatro ventanas se transforma en un calendario gigante de Adviento.',

        'EXPERIENCIA PRINCIPAL · Apertura de una nueva ventana a las 18:00, según el programa recopilado. Llegar a la plaza antes de las 17:30.',

        'MERCADO ALEMÁN · Horario recopilado para el sábado: 11:30–20:00.',

        'ARTESANÍA Y ARTE · El programa de 2026 recoge una intervención artística de Olaf Hajek en Marktplatz. No atribuirle las ilustraciones de las ventanas sin confirmación específica.',

        'IMPRESCINDIBLE · Engelgasse y Höllengasse, dos de las calles más pintorescas del casco histórico.',

        'PATRIMONIO · Kinzigtorturm, Obertorturm y Niggelturm, testimonios del antiguo recinto defensivo.',

        'PATRIMONIO RELIGIOSO · Iglesia Sankt Marien y antigua abadía benedictina.',

        'GASTRONOMÍA ALEMANA · Bratwurst, Flammkuchen, Lebkuchen, Stollen, almendras garrapiñadas y bebidas calientes.',

        'MERIENDA ESPECIAL · Buscar una auténtica Schwarzwälder Kirschtorte, la conocida tarta Selva Negra. Comprobar disponibilidad en las cafeterías seleccionadas.',

        'BEBIDAS · Kinderpunsch o bebidas sin alcohol para el conductor y el adolescente. La tarta Selva Negra tradicional puede contener licor de cerezas.',

        'CENA · Consultar Zum Turm, Cocotte y los puestos del mercado en nuestra página de gastronomía.',

        'FOTOGRAFÍAS · Rathaus, Marktplatz, Röhrbrunnen, Engelgasse, Höllengasse y fachadas iluminadas.',

        'COMPARACIÓN · El calendario de Turckheim tiene un carácter íntimo y vinculado a las tradiciones alsacianas; el de Gengenbach destaca por su escala monumental y artística.',

        'IMPORTANTE · Salir hacia Hügelsheim alrededor de las 19:30. No prolongar la noche porque nuestro vuelo sale mañana a las 06:05.',
      ],

      monuments: [
        {
          id: 'marktplatz',

          name: 'Marktplatz · Plaza del Mercado',

          priority: 1,

          description:
            'Marktplatz constituye el corazón histórico de Gengenbach y refleja su pasado como ciudad comercial e imperial. La plaza reúne el ayuntamiento, viviendas tradicionales, establecimientos y la fuente histórica. Sus fachadas de diferentes épocas permiten apreciar la evolución arquitectónica de la localidad. Durante el Adviento, los puestos navideños y las decoraciones transforman este espacio en el principal escenario de la celebración. Es el lugar donde terminaremos nuestro recorrido y esperaremos la apertura de la ventana del calendario.',
        },

        {
          id: 'rathaus',

          name: 'Rathaus · Ayuntamiento',

          priority: 1,

          description:
            'El ayuntamiento de Gengenbach, construido a finales del siglo XVIII, destaca por su fachada simétrica de inspiración clásica. Su arquitectura contrasta con las casas de entramado de madera que rodean Marktplatz. El edificio representa la tradición administrativa y la antigua autonomía de la ciudad. Durante el Adviento adquiere una función completamente diferente: sus veinticuatro ventanas se convierten en las casillas de un calendario monumental. Cada tarde se descubre una nueva imagen, transformando progresivamente la fachada en una exposición artística al aire libre.',
        },

        {
          id: 'advent-calendar',

          name: 'Calendario monumental de Adviento',

          priority: 1,

          description:
            'La tradición del calendario de Gengenbach convierte las veinticuatro ventanas del ayuntamiento en una cuenta atrás hasta Navidad. Cada día de diciembre se descubre una nueva ilustración y la fachada va completándose progresivamente. La celebración reúne a vecinos y visitantes frente al Rathaus y combina arquitectura, iluminación y creación artística. Nuestra visita coincide con la apertura de la ventana número doce. Según el programa recopilado, la ceremonia comienza a las 18:00. Debemos situarnos con antelación para contemplar el conjunto completo de la fachada.',
        },

        {
          id: 'lanes',

          name: 'Engelgasse y Höllengasse',

          priority: 1,

          description:
            'Estas dos calles conservan algunas de las perspectivas más características de Gengenbach. Sus estrechos recorridos, viviendas de entramado de madera y pequeños detalles ornamentales recuerdan el trazado de la ciudad medieval. Los nombres Engelgasse y Höllengasse evocan respectivamente a los ángeles y al infierno, un contraste especialmente curioso durante nuestro paseo. Debemos observar las estructuras de madera, las ventanas, los tejados y las decoraciones navideñas. Son lugares ideales para comparar la arquitectura tradicional alemana con la que hemos visto en Alsacia.',
        },

        {
          id: 'engelgasse',

          name: 'Engelgasse · Calle de los Ángeles',

          priority: 2,

          description:
            'Engelgasse es una de las calles más fotografiadas de Gengenbach gracias a la concentración de pequeñas viviendas tradicionales y a su ambiente histórico. El entramado de madera, las fachadas próximas entre sí y los detalles de los accesos crean una perspectiva muy característica. Durante nuestro paseo podemos detenernos para realizar fotografías y descubrir elementos arquitectónicos sin alejarnos demasiado de Marktplatz. Conviene respetar la tranquilidad de las viviendas y no acceder a espacios privados.',
        },

        {
          id: 'hoellengasse',

          name: 'Höllengasse',

          priority: 2,

          description:
            'Höllengasse forma parte del conjunto de pequeñas calles que permiten descubrir la dimensión más doméstica del casco histórico. A diferencia de la plaza principal, estos espacios conservan una escala reducida y una relación más directa con las antiguas viviendas de artesanos y comerciantes. Es un buen lugar para observar los entramados de madera y las diferentes soluciones constructivas utilizadas en parcelas estrechas. La recorreremos brevemente durante nuestra visita cultural.',
        },

        {
          id: 'towers',

          name: 'Las torres medievales de Gengenbach',

          priority: 2,

          description:
            'Las antiguas puertas y torres de Gengenbach recuerdan la existencia de un recinto fortificado que protegía la ciudad y controlaba sus accesos. Entre los elementos conservados destacan Kinzigtorturm, Obertorturm y Niggelturm. Su presencia permite reconstruir mentalmente la organización defensiva medieval y comprender la importancia comercial de la localidad. No es necesario visitar sus interiores ni recorrer todo el perímetro: contemplaremos las torres que mejor encajen en nuestro itinerario.',
        },

        {
          id: 'kinzigtorturm',

          name: 'Kinzigtorturm',

          priority: 2,

          description:
            'La torre de la puerta del Kinzig recuerda uno de los principales accesos históricos de Gengenbach. Su posición estaba relacionada con las comunicaciones a través del valle y con el control de las entradas a la ciudad. La estructura de la torre y el arco inferior permiten apreciar la función defensiva de estas construcciones. Actualmente constituye uno de los elementos más reconocibles del perfil urbano y una buena referencia para orientarnos durante el recorrido.',
        },

        {
          id: 'obertorturm',

          name: 'Obertorturm · Torre de la Puerta Superior',

          priority: 2,

          description:
            'Obertorturm protegía otro de los accesos del antiguo recinto urbano. Su arquitectura recuerda la necesidad de controlar los desplazamientos de personas y mercancías en una ciudad medieval con actividad comercial. La torre forma parte de un conjunto de calles y viviendas tradicionales que permite apreciar la transición entre las antiguas defensas y el espacio residencial. Realizaremos una breve parada exterior si encaja en nuestro recorrido.',
        },

        {
          id: 'niggelturm',

          name: 'Niggelturm',

          priority: 3,

          description:
            'Niggelturm es otra de las torres históricas conservadas en Gengenbach. Su presencia recuerda la importancia de la vigilancia y las fortificaciones en la antigua ciudad imperial. Actualmente está vinculada también al patrimonio cultural de las tradiciones festivas locales. Su visita exterior es opcional, ya que nuestra prioridad será disfrutar del casco histórico, el mercado y el calendario de Adviento. No realizaremos un desplazamiento específico si vamos justos de tiempo.',
        },

        {
          id: 'abbey',

          name: 'Antigua abadía benedictina',

          priority: 2,

          description:
            'La abadía benedictina constituye uno de los elementos fundamentales para comprender el origen de Gengenbach. Las comunidades monásticas desempeñaron durante la Edad Media un papel importante en la organización del territorio, la actividad económica y la transmisión de conocimientos. El conjunto experimentó transformaciones arquitectónicas a lo largo de los siglos, especialmente durante la época barroca. Su visita permite descubrir el contraste entre la arquitectura religiosa y las viviendas comerciales del casco histórico. Contemplaremos principalmente sus exteriores.',
        },

        {
          id: 'sankt-marien',

          name: 'Iglesia Sankt Marien',

          priority: 2,

          description:
            'La iglesia de Santa María está vinculada al antiguo conjunto monástico benedictino. Su arquitectura conserva testimonios de distintas etapas históricas y permite apreciar la importancia que tuvo la comunidad religiosa en el desarrollo de Gengenbach. Si el templo permanece abierto, podemos realizar una breve visita interior para contemplar su decoración y sus elementos artísticos. Es una buena alternativa para resguardarnos del frío durante unos minutos antes de continuar hacia el mercado.',
        },

        {
          id: 'roehrbrunnen',

          name: 'Röhrbrunnen · Fuente histórica',

          priority: 2,

          description:
            'La fuente histórica de Marktplatz constituye uno de los elementos más característicos del espacio público de Gengenbach. Su figura recuerda la tradición cívica y la identidad de la antigua ciudad imperial. Además de su función histórica de abastecimiento de agua, la fuente actúa como elemento central de la composición urbana. Durante la Navidad, su entorno permite obtener buenas perspectivas del ayuntamiento y de las fachadas iluminadas que rodean la plaza.',
        },

        {
          id: 'fachwerk',

          name: 'Arquitectura Fachwerk de la Selva Negra',

          priority: 2,

          description:
            'Fachwerk es el término alemán utilizado para denominar las construcciones de entramado de madera. Esta técnica utiliza una estructura de vigas que distribuye las cargas del edificio y cuyos espacios se rellenan con otros materiales. Las viviendas de Gengenbach muestran numerosas semejanzas con las maisons à colombages de Alsacia, reflejo de una tradición constructiva compartida en las regiones del Alto Rin. Durante el paseo podemos comparar las formas de las vigas, los colores, las ventanas y los tejados con los edificios que hemos visto en Francia.',
        },

        {
          id: 'weihnachtsmarkt',

          name: 'Mercado de Navidad alemán',

          priority: 1,

          description:
            'El mercado de Navidad de Gengenbach nos permitirá descubrir las tradiciones gastronómicas y artesanales alemanas después de varios días recorriendo Alsacia. Entre las especialidades habituales de los mercados alemanes encontramos salchichas, panes especiados, almendras garrapiñadas, dulces navideños y bebidas calientes. Los puestos y las decoraciones se integran en el entorno histórico de Marktplatz. Es una buena ocasión para realizar nuestras últimas compras y disfrutar de una cena informal antes de dirigirnos al alojamiento cercano al aeropuerto.',
        },
      ],

      walk: [
        '1. Aparcar en P1 Schneckenmatt siguiendo la señalización navideña de Gengenbach.',

        '2. Caminar hacia el casco histórico y localizar Marktplatz para conocer la ubicación del calendario.',

        '3. Contemplar la fachada del Rathaus antes de que comience la ceremonia.',

        '4. Recorrer Engelgasse y Höllengasse, observando las casas de entramado de madera.',

        '5. Acercarnos a Kinzigtorturm y Obertorturm según el recorrido más cómodo.',

        '6. Visitar el entorno de la antigua abadía benedictina y la iglesia Sankt Marien.',

        '7. Regresar hacia el centro histórico y contemplar Röhrbrunnen.',

        '8. Realizar una pausa para merendar. Buscar chocolate caliente, pastelería alemana o tarta Selva Negra.',

        '9. Recorrer los puestos del mercado y descubrir las especialidades gastronómicas alemanas.',

        '10. Buscar la intervención artística prevista en Marktplatz según el programa de 2026.',

        '11. Antes de las 17:30, situarnos frente al ayuntamiento para contemplar la ceremonia.',

        '12. A las 18:00, disfrutar de la apertura de la ventana número doce del calendario de Adviento.',

        '13. Realizar nuestras últimas fotografías familiares y disfrutar de la plaza iluminada.',

        '14. Cenar en el mercado o en uno de los establecimientos de nuestra guía gastronómica.',

        '15. Regresar al aparcamiento alrededor de las 19:15.',

        '16. Salir hacia Hügelsheim aproximadamente a las 19:30.',
      ],
    },
  ],

  /* ===================================================
     EXPERIENCIAS NAVIDEÑAS PRINCIPALES
     =================================================== */

  experience:
    'Nuestra última jornada completa combina dos celebraciones muy diferentes. Por la mañana disfrutaremos del mercado medieval de Ribeauvillé, inspirado en la historia de los señores de Ribeaupierre y en la tradición de músicos, artesanos y juglares. Por la tarde cruzaremos a Alemania para conocer Gengenbach, una antigua ciudad imperial de la Selva Negra cuyo ayuntamiento se transforma durante el Adviento en un calendario de veinticuatro ventanas. A las 18:00, según el programa recopilado, asistiremos a la apertura de la ventana número doce. Será una forma especialmente bonita de despedir nuestro viaje navideño, después de haber conocido también el calendario de Turckheim.',

  /* ===================================================
     PLANNING DETALLADO
     =================================================== */

  activities: [
    activity(
      '07:45–08:30',
      'Desayuno y preparación del equipaje',
      'Alojamiento de Sélestat',
      '45 min',
      'previsto',
      1,
      'Recoger todo el equipaje, revisar las habitaciones y devolver las llaves según las instrucciones del alojamiento. Hoy llevaremos todas nuestras pertenencias en el coche.',
    ),

    activity(
      '08:30',
      'Salida hacia Ribeauvillé',
      'Sélestat → Ribeauvillé',
      '25–35 min estimados',
      'previsto',
      1,
      'Dirigirnos hacia el aparcamiento disuasorio previsto para el mercado medieval. Seguir las indicaciones especiales de circulación y evitar entrar directamente en el casco histórico.',
    ),

    activity(
      '09:00–09:30',
      'Llegada y aparcamiento',
      'Cordon-Schmidt · Bergheim',
      '30 min estimados',
      'previsto',
      1,
      'Aparcar en el recinto previsto para el mercado medieval. Confirmar la tarifa vigente, el horario de la primera lanzadera y las condiciones del servicio de regreso. Guardar todo el equipaje fuera de la vista.',
    ),

    activity(
      '09:30–10:00',
      'Espera y traslado en lanzadera',
      'Aparcamiento → Ribeauvillé',
      '30 min orientativos',
      'previsto',
      1,
      'La salida dependerá del horario efectivo de la primera lanzadera. Comprobar el programa oficial y calcular también el tiempo necesario para regresar después del almuerzo.',
    ),

    activity(
      '10:00–11:00',
      'Mercado medieval y primeras animaciones',
      'Grand’Rue · Ribeauvillé',
      '1 h',
      'previsto',
      1,
      'El horario recopilado del mercado es de 10:00 a 19:00. Descubrir los puestos, los personajes caracterizados y las actuaciones que encontremos. No fijar espectáculos concretos sin consultar el programa horario oficial.',
    ),

    activity(
      '11:00–12:15',
      'Recorrido cultural y fotografías',
      'Casco histórico de Ribeauvillé',
      '1 h 15 min',
      'previsto',
      1,
      'Visitar Tour des Bouchers, Maison des Ménétriers, Place de la Sinne, Fontaine Friedrich y el entorno del ayuntamiento. Buscar perspectivas de los tres castillos desde el pueblo. Combinar el paseo con las animaciones medievales.',
    ),

    activity(
      '12:15–13:00',
      'Almuerzo medieval',
      'Mercado de Ribeauvillé',
      '45 min',
      'previsto',
      2,
      'Priorizar una comida informal en los puestos del mercado para disfrutar de la ambientación y evitar una comida demasiado larga. Como alternativa, consultar Pfifferhus. Podemos comprar dulces en Schaal & Co si está abierto. Ver /gastronomia/.',
    ),

    activity(
      '13:00–13:30',
      'Regreso al aparcamiento',
      'Ribeauvillé → Cordon-Schmidt',
      '30 min estimados',
      'previsto',
      1,
      'Regresar a la parada de la lanzadera con margen. Si existe mucha afluencia, comenzar el regreso antes. La prioridad es salir hacia Gengenbach alrededor de las 13:30.',
    ),

    activity(
      '13:30',
      'Traslado hacia Alemania',
      'Ribeauvillé → Gengenbach',
      '1 h 30 min–1 h 45 min estimados',
      'previsto',
      1,
      'Cruzar hacia Alemania utilizando las carreteras principales y las vías recomendadas por la navegación según el tráfico. Evitar rutas de montaña innecesarias. Llevar la documentación personal accesible y comprobar la cobertura internacional del vehículo.',
    ),

    activity(
      '15:15–15:30',
      'Llegada y aparcamiento',
      'P1 Schneckenmatt · Gengenbach',
      '15 min estimados',
      'previsto',
      1,
      'Seguir las indicaciones del mercado navideño. Si el aparcamiento está completo, utilizar las alternativas señalizadas, como el entorno de Kinzigtalhalle, según disponibilidad y regulación vigente.',
    ),

    activity(
      '15:30–16:30',
      'Recorrido cultural por Gengenbach',
      'Casco histórico',
      '1 h',
      'previsto',
      1,
      'Descubrir Marktplatz, Rathaus, Engelgasse, Höllengasse, las torres medievales y el entorno de la antigua abadía. Aprovechar la luz disponible para fotografiar las viviendas tradicionales.',
    ),

    activity(
      '16:30–17:00',
      'Merienda en la Selva Negra',
      'Centro histórico de Gengenbach',
      '30 min',
      'previsto',
      2,
      'Buscar una cafetería tradicional para probar chocolate caliente o Schwarzwälder Kirschtorte. Confirmar si la tarta contiene Kirsch, especialmente para el conductor y el adolescente. Consultar las opciones de /gastronomia/. Si hay demasiada espera, merendar directamente en el mercado.',
    ),

    activity(
      '17:00–17:30',
      'Mercado navideño alemán',
      'Marktplatz y alrededores',
      '30 min',
      'previsto',
      2,
      'Horario recopilado: 11:30–20:00. Buscar Lebkuchen, Stollen, almendras garrapiñadas y recuerdos navideños. Elegir Kinderpunsch u otras bebidas sin alcohol cuando corresponda.',
    ),

    activity(
      '17:30–18:00',
      'Preparativos para el calendario',
      'Marktplatz · Rathaus',
      '30 min',
      'previsto',
      1,
      'Buscar una posición desde la que podamos contemplar toda la fachada del ayuntamiento. Evitar colocarnos demasiado cerca del edificio si dificulta la visión del conjunto.',
    ),

    activity(
      '18:00',
      'Apertura del calendario de Adviento',
      'Rathaus de Gengenbach',
      'Según duración de la ceremonia',
      'previsto',
      1,
      'Experiencia imprescindible de nuestra última tarde. Apertura de la ventana número doce según el horario recopilado. Consultar el programa oficial en gengenbach.info. Disfrutar de la iluminación y de la celebración colectiva.',
    ),

    activity(
      '18:30–19:15',
      'Última cena del viaje',
      'Gengenbach',
      '45 min',
      'pendiente',
      2,
      'Primera opción: cena informal en los puestos del mercado, con Bratwurst, Flammkuchen u otras especialidades alemanas. Alternativas: Zum Turm o Cocotte, únicamente si podemos cenar sin demasiada espera. Consultar /gastronomia/. No hay restaurante reservado.',
    ),

    activity(
      '19:15–19:30',
      'Regreso al vehículo',
      'P1 Schneckenmatt',
      '15 min',
      'previsto',
      1,
      'Finalizar las compras, comprobar que llevamos todas nuestras pertenencias y preparar la navegación hacia Hügelsheim.',
    ),

    activity(
      '19:30',
      'Traslado hacia Hügelsheim',
      'Gengenbach → Hügelsheim',
      '50–60 min estimados',
      'previsto',
      1,
      'Priorizar las vías principales y la autopista A5 cuando resulte conveniente. Conducir con precaución durante la noche y prever una parada para repostar antes de llegar al alojamiento.',
    ),

    activity(
      '20:30–21:00',
      'Repostaje y llegada al hotel',
      'Hügelsheim · Hotel Schwan',
      'Horario orientativo',
      'previsto',
      1,
      'Llenar el depósito en una gasolinera operativa próxima al aeropuerto o al alojamiento. Conservar el justificante. Llegar al hotel y confirmar dónde podemos dejar el vehículo durante la noche.',
    ),

    activity(
      '21:00–21:30',
      'Preparativos para el vuelo',
      'Hotel Schwan',
      '30 min',
      'previsto',
      1,
      'Dejar el equipaje completamente preparado, comprobar las tarjetas de embarque de Ryanair, documentación, dimensiones de las mochilas y procedimiento de devolución del coche SIXT. Verificar el acceso al aeropuerto y la ubicación del buzón de llaves si corresponde.',
    ),

    activity(
      '21:30',
      'Descanso',
      'Hotel Schwan · Hügelsheim',
      'Hasta la madrugada',
      'previsto',
      1,
      'Programar varias alarmas alrededor de las 03:10. Dejar preparada la ropa, las mochilas y la documentación. Mañana debemos devolver el coche a las 04:00 y tomar el vuelo a Sevilla a las 06:05.',
    ),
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
