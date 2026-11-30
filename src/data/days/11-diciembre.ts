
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
    'Con lluvia moderada, mantener el recorrido por Kaysersberg y alternar el mercado artesanal con la iglesia de Sainte-Croix, chocolaterías y comercios. En Estrasburgo, priorizar la visita interior de la catedral, las calles comerciales y una pausa en una pastelería tradicional. Con lluvia intensa, reducir el recorrido por Petite France y concentrar los mercados en el entorno de la catedral y Place Kléber. Evitar subir al castillo de Kaysersberg o caminar por zonas resbaladizas si hay hielo.',

  trimPlan:
    'Si acumulamos retraso, conservar el puente fortificado y el mercado artesanal de Kaysersberg. En Estrasburgo, las prioridades son la catedral, Petite France, Place Broglie y el Gran Árbol de Place Kléber. Si estamos cansados, adelantar la cena y salir hacia Bischoffsheim a las 20:45 para avisar a Fanny de la llegada estimada.',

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
        'IMPRESCINDIBLE · Pont Fortifié, el puente de piedra sobre el río Weiss y las casas tradicionales situadas junto al agua.',

        'IMPRESCINDIBLE · Rue du Général de Gaulle, principal eje histórico y comercial de Kaysersberg.',

        'IMPRESCINDIBLE · Iglesia de Sainte-Croix, su portada románica y su patrimonio religioso.',

        'MERCADO ARTESANAL · Horario recopilado para el viernes 11 de diciembre: 10:00–20:00. Consultar posibles modificaciones antes de la visita.',

        'ARTESANÍA · Buscar adornos de madera, cerámica, textiles, coronas de Adviento y objetos elaborados por artesanos locales.',

        'PATRIMONIO · Maison Faller-Brief, Fontaine Constantin, Hôtel de Ville y casa natal de Albert Schweitzer.',

        'GASTRONOMÍA · Probar bredalas, pain d’épices, kougelhopf, berawecka y manalas.',

        'CHOCOLATE · Valorar una parada en Chocolaterie Vincent Strackar, según su horario de apertura.',

        'ALMUERZO · Consultar Au 119, La Palme d’Or y Winstub du Chambard en nuestra página de gastronomía.',

        'FOTOGRAFÍAS · El puente fortificado, las fachadas junto al río Weiss y las perspectivas del castillo desde el casco antiguo.',

        'OPCIONAL · Subida al castillo únicamente si el terreno está seco y disponemos de tiempo suficiente.',

        'CONSEJO · No prolongar demasiado la visita. Estrasburgo necesita toda la tarde y queremos llegar antes de que anochezca.',
      ],

      monuments: [
        {
          id: 'pont',

          name: 'Pont Fortifié · Puente fortificado',

          priority: 1,

          description:
            'Construido en piedra en el siglo XVI, el puente fortificado permitía atravesar el río Weiss y proteger uno de los pasos estratégicos de Kaysersberg. Sus muros laterales y su pequeña capilla recuerdan la combinación de funciones defensivas y religiosas propia de la época. Desde sus inmediaciones podemos contemplar las casas de entramado de madera, el río y las ruinas del castillo que domina el valle. Es uno de los rincones más representativos del pueblo y una parada imprescindible para nuestras fotografías familiares.',
        },

        {
          id: 'grand-rue',

          name: 'Rue du Général de Gaulle',

          priority: 1,

          description:
            'La calle principal de Kaysersberg concentra numerosas viviendas históricas, antiguas casas de comerciantes y establecimientos tradicionales. Las fachadas de entramado de madera muestran diferentes formas de construcción, colores y elementos ornamentales. Conviene observar las puertas de las antiguas bodegas, los miradores, las ventanas y los detalles tallados en las vigas. Durante la Navidad, las decoraciones de los comercios y las viviendas convierten esta calle en el eje principal de nuestro paseo.',
        },

        {
          id: 'croix',

          name: 'Iglesia de Sainte-Croix',

          priority: 1,

          description:
            'La iglesia de Sainte-Croix conserva elementos de diferentes etapas de la arquitectura medieval. Su portada románica constituye uno de los principales testimonios de su origen histórico. En el interior destaca un importante retablo de madera tallada de comienzos del siglo XVI, relacionado con la tradición artística del Alto Rin. Si el templo está abierto, merece la pena dedicar unos minutos a observarlo. Su proximidad al mercado artesanal permite combinar fácilmente la visita cultural con el ambiente navideño.',
        },

        {
          id: 'faller-brief',

          name: 'Maison Faller-Brief',

          priority: 2,

          description:
            'Esta vivienda histórica, construida en el siglo XVI, constituye uno de los ejemplos más destacados de la arquitectura tradicional de Kaysersberg. Su estructura de entramado de madera, los elementos decorativos y su posición próxima al río reflejan la prosperidad de las familias acomodadas de la época. Conviene contemplar el edificio desde el exterior y observar su relación con las viviendas próximas. El conjunto resulta especialmente atractivo por la combinación de arquitectura, agua y paisaje medieval.',
        },

        {
          id: 'fontaine-constantin',

          name: 'Fontaine Constantin',

          priority: 2,

          description:
            'La fuente de Constantino, situada en las proximidades de la iglesia de Sainte-Croix, forma parte del patrimonio renacentista de Kaysersberg. Está coronada por una representación del emperador Constantino, relacionado tradicionalmente con la historia del cristianismo. Además de su función ornamental, recuerda la importancia que tenían las fuentes públicas en el abastecimiento de agua de las ciudades históricas. Es una parada breve que podemos incorporar al recorrido sin realizar ningún desplazamiento adicional.',
        },

        {
          id: 'hotel-ville',

          name: 'Hôtel de Ville · Ayuntamiento',

          priority: 2,

          description:
            'El ayuntamiento de Kaysersberg es un edificio renacentista que refleja la importancia política y administrativa de la antigua ciudad imperial. Su arquitectura combina elementos de piedra, ventanas ornamentadas y detalles propios de la tradición germánica del siglo XVI. Nos recuerda que Kaysersberg no fue únicamente un pequeño pueblo agrícola, sino una ciudad con instituciones y privilegios propios. Será suficiente contemplar su fachada durante nuestro recorrido por el centro histórico.',
        },

        {
          id: 'schweitzer',

          name: 'Casa natal de Albert Schweitzer',

          priority: 2,

          description:
            'Albert Schweitzer nació en Kaysersberg en 1875. Fue médico, teólogo, filósofo y músico, especialmente conocido por su trabajo humanitario en Lambaréné, en el actual Gabón. Recibió el Premio Nobel de la Paz correspondiente a 1952 por su labor y su filosofía del respeto a la vida. Su casa natal recuerda la dimensión cultural e intelectual de esta localidad alsaciana. Dado nuestro planning, realizaremos una visita exterior, dejando el museo como alternativa si disponemos de tiempo.',
        },

        {
          id: 'castillo',

          name: 'Castillo de Kaysersberg',

          priority: 3,

          description:
            'Las ruinas del castillo medieval dominan el valle del Weiss desde una elevación situada sobre la localidad. Su función principal era controlar y defender las comunicaciones a través del valle. La torre circular constituye uno de sus elementos más reconocibles. Desde las inmediaciones del castillo se obtienen amplias perspectivas de los tejados, los viñedos y las montañas. Sin embargo, la subida requiere tiempo y puede resultar resbaladiza en invierno. Nuestra recomendación es contemplarlo desde el pueblo y reservar la subida para condiciones especialmente favorables.',
        },

        {
          id: 'marche-artisanal',

          name: 'Mercado artesanal de Navidad',

          priority: 1,

          description:
            'El mercado navideño de Kaysersberg destaca por su orientación hacia la artesanía y las tradiciones regionales. Los puestos se integran en el entorno histórico, especialmente en la Cour de l’Arsenal y las inmediaciones de la iglesia. Es una buena oportunidad para buscar adornos navideños diferentes a los productos más comerciales de los grandes mercados. Conviene observar los trabajos en madera, cerámica y otros materiales, además de descubrir los dulces tradicionales de Alsacia. Es nuestra principal experiencia de la mañana.',
        },
      ],

      walk: [
        '1. Aparcar en Parking Malgré-Nous siguiendo la señalización especial de Navidad.',

        '2. Caminar hacia el centro histórico y el entorno del río Weiss.',

        '3. Localizar el Pont Fortifié y realizar las primeras fotografías del puente, las viviendas y el castillo.',

        '4. Recorrer Rue du Général de Gaulle observando las casas de entramado de madera.',

        '5. Contemplar Maison Faller-Brief y las viviendas históricas próximas.',

        '6. Acercarnos a la iglesia de Sainte-Croix y entrar si está abierta.',

        '7. Fotografiar Fontaine Constantin y el ayuntamiento.',

        '8. Visitar el mercado artesanal de la Cour de l’Arsenal y los puestos próximos a la iglesia.',

        '9. Buscar adornos tradicionales y productos gastronómicos alsacianos.',

        '10. Realizar una breve parada en una chocolatería artesanal si está abierta.',

        '11. Almorzar alrededor de las 12:00 en alguno de los establecimientos seleccionados.',

        '12. Regresar al aparcamiento y salir hacia Estrasburgo aproximadamente a las 12:45.',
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
        'IMPRESCINDIBLE · Catedral de Notre-Dame, su fachada gótica, rosetón y torre de 142 metros.',

        'IMPRESCINDIBLE · Petite France, canales del Ill, casas de curtidores y puentes históricos.',

        'IMPRESCINDIBLE · Gran Árbol de Navidad de Place Kléber y su espectáculo de iluminación.',

        'MERCADO HISTÓRICO · Christkindelsmärik de Place Broglie, heredero de la tradición navideña iniciada en 1570.',

        'MERCADO DE LA CATEDRAL · Puestos navideños rodeados de uno de los conjuntos arquitectónicos más espectaculares de Alsacia.',

        'PETITE FRANCE · Buscar los puestos y decoraciones de Place Benjamin Zix y Place des Meuniers, según el plano navideño vigente.',

        'PLACE KLÉBER · Gran Árbol de Navidad y espacio dedicado a asociaciones y solidaridad.',

        'HORARIOS · Según la planificación recopilada, mercados de 11:30 a 22:00 el viernes 11. Comprobar horarios específicos de cada mercado.',

        'GRAN ÁRBOL · La planificación anterior recoge un espectáculo luminoso y musical cada hora entre las 16:00 y las 21:00. Intentaremos asistir al de las 18:00, previa comprobación del programa oficial.',

        'CALLES NAVIDEÑAS · Rue des Orfèvres, Rue du Maroquin y Rue des Hallebardes.',

        'PATRIMONIO · Maison Kammerzell, Palais Rohan, Place Gutenberg, Ponts Couverts y Barrage Vauban.',

        'MERIENDA ESPECIAL · Chocolate caliente y pastelería en Pâtisserie Christian o Bistrot & Chocolat, según apertura y disponibilidad.',

        'CENA · Flam’s Strasbourg – Rue des Frères es la primera opción a las 19:00; consultar también Le Tire-Bouchon y Fink Stuebel como alternativas en nuestra guía gastronómica.',

        'FOTOGRAFÍAS · Catedral desde Rue Mercière, Maison Kammerzell, canales de Petite France, Rue des Orfèvres y Gran Árbol de Place Kléber.',

        'TRANSPORTE · Dejar el coche en el P+R Baggersee y realizar toda la visita en tranvía y a pie.',

        'IMPORTANTE · Llevamos todo el equipaje en el vehículo. Guardarlo en el maletero antes de llegar al aparcamiento y no dejar objetos de valor visibles.',
      ],

      monuments: [
        {
          id: 'cathedral',

          name: 'Catedral de Notre-Dame',

          priority: 1,

          description:
            'La catedral de Estrasburgo es una de las grandes obras maestras de la arquitectura gótica europea. Construida principalmente con arenisca rosada de los Vosgos, destaca por su extraordinaria fachada occidental, decorada con esculturas, arcos y elementos ornamentales de gran complejidad. Su torre alcanza los 142 metros y durante siglos convirtió a la catedral en uno de los edificios más altos del mundo. Debemos observar el gran rosetón, las portadas escultóricas y la delicadeza de la torre. En el interior destacan las vidrieras medievales, el órgano y el reloj astronómico. La visita interior es prioritaria si encontramos el templo abierto.',
        },

        {
          id: 'clock',

          name: 'Reloj astronómico de la catedral',

          priority: 2,

          description:
            'El reloj astronómico es una extraordinaria combinación de ingeniería, astronomía, arte y tradición religiosa. El mecanismo actual fue realizado en el siglo XIX por Jean-Baptiste Schwilgué, aprovechando elementos de relojes anteriores. Representa ciclos astronómicos, calendarios y diferentes figuras animadas. Su espectáculo principal de autómatas tiene lugar habitualmente al mediodía, por lo que nuestra llegada por la tarde no está pensada para presenciarlo. Si podemos acceder al interior de la catedral, merece la pena contemplar el conjunto y sus detalles ornamentales.',
        },

        {
          id: 'kammerzell',

          name: 'Maison Kammerzell',

          priority: 1,

          description:
            'La Maison Kammerzell es una de las viviendas históricas más famosas de Estrasburgo. Su aspecto actual combina una base de piedra con plantas superiores de entramado de madera ricamente decoradas durante el Renacimiento. Las tallas representan personajes, motivos religiosos, figuras mitológicas y escenas alegóricas. Su ubicación junto a la catedral permite apreciar el contraste entre la arquitectura religiosa gótica y la riqueza de las antiguas viviendas burguesas. Debemos dedicar unos minutos a observar sus ventanas y sus numerosos detalles escultóricos desde la plaza.',
        },

        {
          id: 'place-cathedrale',

          name: 'Place de la Cathédrale y Rue Mercière',

          priority: 1,

          description:
            'La plaza de la catedral constituye el corazón monumental del casco histórico. Desde Rue Mercière se obtiene una de las perspectivas más impresionantes del templo, cuya fachada aparece enmarcada por las estrechas viviendas de la calle. El espacio reúne arquitectura medieval, comercios históricos y ambiente navideño. Durante el Adviento, los puestos y las decoraciones transforman el entorno en uno de los lugares más concurridos de la ciudad. Es una parada imprescindible para realizar fotografías y disfrutar de la primera impresión de Estrasburgo.',
        },

        {
          id: 'orfevres',

          name: 'Rue des Orfèvres',

          priority: 1,

          description:
            'Esta estrecha calle histórica recuerda mediante su nombre la actividad de los antiguos orfebres y artesanos especializados en metales preciosos. Actualmente reúne establecimientos comerciales y viviendas tradicionales próximas a la catedral. Durante la Navidad es conocida por sus decoraciones, luces y escaparates cuidadosamente ornamentados. Su reducido tamaño y la proximidad de las fachadas crean una atmósfera especialmente atractiva. Conviene recorrerla despacio, mirando hacia arriba y buscando los detalles de las decoraciones suspendidas.',
        },

        {
          id: 'maroquin',

          name: 'Rue du Maroquin',

          priority: 2,

          description:
            'Rue du Maroquin conecta el entorno de la catedral con las calles históricas próximas al río. Su nombre recuerda actividades artesanales relacionadas con el trabajo del cuero. Actualmente conserva viviendas tradicionales y numerosos restaurantes instalados en edificios históricos. Durante el Adviento, las fachadas decoradas y los establecimientos gastronómicos convierten esta calle en uno de los recorridos más agradables del centro. Es una buena zona para localizar posibles restaurantes para nuestra cena.',
        },

        {
          id: 'rohan',

          name: 'Palais Rohan',

          priority: 2,

          description:
            'Construido durante el siglo XVIII como residencia de los príncipes-obispos de Estrasburgo, el Palais Rohan representa la influencia de la arquitectura clásica francesa en la ciudad. Su aspecto monumental contrasta con las viviendas medievales de entramado de madera. Actualmente alberga importantes colecciones museísticas relacionadas con las bellas artes, la arqueología y las artes decorativas. En nuestra visita contemplaremos principalmente su exterior y el entorno del río, ya que dedicar tiempo a los museos reduciría demasiado nuestro recorrido navideño.',
        },

        {
          id: 'poissons',

          name: 'Place du Marché-aux-Poissons',

          priority: 2,

          description:
            'La antigua plaza del mercado de pescado recuerda la relación histórica entre Estrasburgo, sus canales y la actividad comercial. Su proximidad al río Ill y al Palais Rohan permite observar cómo las actividades económicas y los edificios representativos de la ciudad compartían el mismo espacio urbano. Actualmente constituye una agradable transición entre el entorno monumental de la catedral y los paseos junto al agua. Podemos detenernos brevemente para contemplar las fachadas y realizar fotografías del conjunto.',
        },

        {
          id: 'gutenberg',

          name: 'Place Gutenberg',

          priority: 2,

          description:
            'La plaza está dedicada a Johannes Gutenberg, figura fundamental en el desarrollo de la imprenta europea de tipos móviles. Gutenberg residió durante varios años en Estrasburgo antes de desarrollar plenamente sus trabajos en Maguncia. Su estatua recuerda la relación de la ciudad con la innovación, la cultura y la difusión del conocimiento. En la plaza destaca también el edificio histórico de la antigua administración municipal, representativo del Renacimiento. Es una parada breve y bien situada durante nuestro recorrido hacia Petite France.',
        },

        {
          id: 'petite-france',

          name: 'Petite France',

          priority: 1,

          description:
            'Petite France es el barrio más pintoresco de Estrasburgo y uno de los conjuntos históricos más representativos de Alsacia. Sus canales estuvieron vinculados a las actividades de pescadores, molineros y curtidores, que necesitaban disponer de agua para sus oficios. Las viviendas conservan tejados inclinados, estructuras de madera y antiguas zonas de secado. El nombre del barrio se relaciona históricamente con un antiguo establecimiento destinado al tratamiento de enfermos de sífilis. Actualmente sus puentes, canales y fachadas forman uno de los escenarios más atractivos de la ciudad, especialmente al anochecer.',
        },

        {
          id: 'tanneurs',

          name: 'Maison des Tanneurs',

          priority: 1,

          description:
            'La antigua Casa de los Curtidores es uno de los edificios más conocidos de Petite France. Su arquitectura recuerda la actividad de los artesanos que trabajaban el cuero utilizando el agua de los canales. Las galerías abiertas y las características de los tejados estaban relacionadas con los procesos de secado de las pieles. Actualmente el edificio alberga un restaurante, pero conserva su atractivo histórico exterior. Desde sus inmediaciones podemos contemplar las viviendas tradicionales, los puentes y los reflejos sobre el agua.',
        },

        {
          id: 'benjamin-zix',

          name: 'Place Benjamin Zix',

          priority: 2,

          description:
            'Esta pequeña plaza constituye uno de los principales puntos de encuentro de Petite France. Está rodeada de casas tradicionales y establecimientos gastronómicos, muy cerca de los canales y de la Maison des Tanneurs. Su escala reducida permite apreciar especialmente bien la arquitectura del barrio. Durante la Navidad, las decoraciones y los posibles puestos del entorno refuerzan su ambiente acogedor. Es una buena parada para descansar unos minutos y disfrutar de la iluminación sin alejarnos del recorrido principal.',
        },

        {
          id: 'ponts',

          name: 'Ponts Couverts · Puentes cubiertos',

          priority: 2,

          description:
            'Los Ponts Couverts forman parte del antiguo sistema defensivo de Estrasburgo. Aunque actualmente carecen de las cubiertas que les dieron nombre, conservan varias torres medievales que recuerdan la protección de los accesos fluviales a la ciudad. El conjunto permite comprender la importancia estratégica de los canales del Ill. Desde sus inmediaciones se obtienen buenas perspectivas de Petite France y de las antiguas defensas urbanas. Nos acercaremos si disponemos de margen suficiente antes de continuar hacia los mercados.',
        },

        {
          id: 'vauban',

          name: 'Barrage Vauban',

          priority: 3,

          description:
            'Construido a finales del siglo XVII, el Barrage Vauban formaba parte del sistema defensivo desarrollado tras la incorporación de Estrasburgo a Francia. Permitía controlar el agua y contribuir a la defensa de la ciudad mediante la inundación de determinados terrenos. Su terraza ofrece una conocida perspectiva panorámica de los Ponts Couverts, Petite France y la torre de la catedral. La visita es opcional y dependerá del horario de acceso, la meteorología y el tiempo disponible.',
        },

        {
          id: 'broglie',

          name: 'Place Broglie · Christkindelsmärik',

          priority: 1,

          description:
            'Place Broglie es uno de los escenarios históricos más importantes de la Navidad de Estrasburgo. Acoge tradicionalmente el Christkindelsmärik, mercado cuyo origen se remonta a 1570, en el contexto de la Reforma protestante. Su nombre hace referencia al Niño Jesús y recuerda la transformación de antiguas celebraciones comerciales y religiosas. Actualmente reúne puestos de decoraciones, productos regionales y especialidades navideñas. Es uno de los mercados que debemos conservar incluso si necesitamos reducir el recorrido por la ciudad.',
        },

        {
          id: 'kleber',

          name: 'Place Kléber · Gran Árbol de Navidad',

          priority: 1,

          description:
            'Place Kléber es una de las plazas principales de Estrasburgo y el escenario del emblemático Gran Árbol de Navidad. El abeto, habitualmente de alrededor de treinta metros, se instala cada año y se decora con luces y motivos navideños. Su iluminación constituye uno de los símbolos más reconocibles de la ciudad durante el Adviento. La plaza también acoge tradicionalmente iniciativas solidarias y asociaciones. Nuestra intención es llegar antes de las 18:00 para disfrutar del espectáculo luminoso y musical, siempre que el horario recopilado se mantenga.',
        },

        {
          id: 'halle-bardes',

          name: 'Rue des Hallebardes',

          priority: 2,

          description:
            'Esta calle comercial del casco antiguo conserva edificios históricos y conecta varias zonas próximas a la catedral. Su nombre recuerda antiguas actividades y denominaciones medievales de la ciudad. Durante el Adviento resulta especialmente agradable por la iluminación de los comercios y las decoraciones que acompañan el recorrido. Podemos utilizarla como conexión entre la zona monumental y las principales plazas navideñas, disfrutando de las fachadas sin necesidad de realizar una visita independiente.',
        },
      ],

      walk: [
        '1. Aparcar en P+R Baggersee. Comprobar las condiciones de acceso, tarifa y restricciones medioambientales.',

        '2. Tomar el tranvía A en dirección al centro. Consultar posibles modificaciones especiales de Navidad en la red CTS.',

        '3. Bajar en una parada céntrica operativa, preferentemente Grand’Rue o la alternativa indicada por CTS.',

        '4. Dirigirnos hacia Rue Mercière para contemplar la primera perspectiva de la catedral.',

        '5. Visitar Place de la Cathédrale, Maison Kammerzell y el interior de Notre-Dame si está abierto.',

        '6. Observar el reloj astronómico, las vidrieras y la arquitectura gótica sin realizar una visita excesivamente larga.',

        '7. Recorrer Rue du Maroquin y acercarnos al exterior del Palais Rohan y Place du Marché-aux-Poissons.',

        '8. Realizar una pausa para tomar chocolate caliente y pastelería tradicional, según disponibilidad.',

        '9. Continuar hacia Place Gutenberg y Petite France.',

        '10. Pasear por Place Benjamin Zix, Maison des Tanneurs y los canales del río Ill.',

        '11. Acercarnos a Ponts Couverts si disponemos de margen. Barrage Vauban queda como visita opcional.',

        '12. Regresar hacia el centro por las calles comerciales y disfrutar de las decoraciones de Rue des Orfèvres.',

        '13. Visitar el mercado histórico de Place Broglie, ajustando el tiempo a la hora del Gran Árbol.',

        '14. Llegar a Place Kléber antes de las 18:00 para disfrutar del Gran Árbol de Navidad.',

        '15. Continuar por los mercados y calles iluminadas hasta la hora de cenar.',

        '16. Cenar en alguno de los establecimientos seleccionados en nuestra guía gastronómica.',

        '17. Regresar en tranvía al P+R Baggersee, recoger el coche y salir hacia Bischoffsheim.',
      ],
    },
    {
      name: 'Bischoffsheim',
      country: 'Francia',
      description: 'Una noche con una familia alsaciana. Disfrutaremos de su hospitalidad y comenzaremos nuestra última jornada navideña con un desayuno casero y vistas a la llanura de Alsacia.',
      highlights: ['RESERVADO · Chez Fanny et Sébastien · 194 € para cinco · valoración 4,84/5.', 'DESAYUNO · Casero incluido para los cinco; hora pendiente de acordar.', 'COMODIDAD · Habitación familiar con altillo, baño privado, balcón y aparcamiento gratuito.', 'RECORDATORIO · Llevar unos dulces navideños de Sevilla como detalle para los anfitriones.'],
      monuments: [],
      walk: ['Confirmar con Fanny la hora de llegada y las instrucciones privadas de acceso.', 'Disfrutar de la estancia y descansar antes de la salida orientativa del sábado a las 08:45.'],
    },
  ],

  /* ===================================================
     EXPERIENCIAS NAVIDEÑAS PRINCIPALES
     =================================================== */

  experience:
    'Dos formas diferentes de vivir la Navidad alsaciana. Por la mañana descubriremos el mercado artesanal de Kaysersberg, centrado en las tradiciones regionales, los adornos y el trabajo de los artesanos. Por la tarde visitaremos Estrasburgo, cuyo Christkindelsmärik se remonta a 1570. Pasearemos por la catedral, las calles decoradas y los canales de Petite France hasta llegar al Gran Árbol de Place Kléber. Intentaremos asistir a su espectáculo luminoso y musical de las 18:00, según el programa oficial vigente. Será el momento culminante de nuestra jornada.',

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
      'Hoy abandonamos el apartamento. Revisar todas las habitaciones, devolver las llaves siguiendo las instrucciones del anfitrión y guardar el equipaje en el maletero.',
    ),

    activity(
      '08:45',
      'Salida hacia Kaysersberg',
      'Colmar → Kaysersberg',
      '25–35 min estimados',
      'previsto',
      1,
      'Utilizar las vías principales. Evitar caminos secundarios entre viñedos si hay niebla, hielo o nieve.',
    ),

    activity(
      '09:15–09:30',
      'Llegada y aparcamiento',
      'Parking Malgré-Nous',
      '15 min estimados',
      'previsto',
      1,
      'Seguir la señalización especial de Navidad. No dejar equipaje ni objetos de valor visibles dentro del vehículo.',
    ),

    activity(
      '09:30–10:30',
      'Recorrido cultural por Kaysersberg',
      'Puente fortificado y centro histórico',
      '1 h',
      'previsto',
      1,
      'Visitar Pont Fortifié, Rue du Général de Gaulle, Maison Faller-Brief, Sainte-Croix, Fontaine Constantin y el ayuntamiento. El castillo queda como visita opcional.',
    ),

    activity(
      '10:30–11:45',
      'Mercado artesanal de Navidad',
      'Cour de l’Arsenal y entorno de Sainte-Croix',
      '1 h 15 min',
      'previsto',
      1,
      'Horario recopilado para el viernes: 10:00–20:00. Buscar adornos tradicionales, cerámica, madera, dulces y productos artesanales. Fuente: kaysersberg.com.',
    ),

    activity(
      '11:45–12:00',
      'Chocolate artesanal y dulces',
      'Centro histórico de Kaysersberg',
      '15 min',
      'previsto',
      2,
      'Consultar Chocolaterie Vincent Strackar. Podemos comprar chocolate, pain d’épices, bredalas o alguna especialidad para compartir durante el viaje.',
    ),

    activity(
      '12:00–12:45',
      'Almuerzo en Kaysersberg',
      'Centro histórico',
      '45 min',
      'pendiente',
      2,
      'Primera opción propuesta: Au 119, para un almuerzo informal. Alternativas: La Palme d’Or o Winstub du Chambard si disponemos de más tiempo. Consultar /gastronomia/. No hay reserva confirmada.',
    ),

    activity(
      '12:45–14:00',
      'Traslado hacia Estrasburgo',
      'Kaysersberg → P+R Baggersee',
      '1 h 15 min estimados',
      'previsto',
      1,
      'Priorizar la A35 y las vías principales. Comprobar antes del viaje los requisitos Crit’Air y las restricciones de la zona de bajas emisiones para nuestro coche de alquiler alemán.',
    ),

    activity(
      '14:00–14:30',
      'Aparcamiento y tranvía',
      'P+R Baggersee → centro de Estrasburgo',
      '30 min estimados',
      'previsto',
      1,
      'Tarifa de referencia recopilada: 4,20 € por vehículo con transporte para sus ocupantes, dentro del límite establecido por CTS. Confirmar precio vigente y condiciones para cinco personas. Consultar la línea A y posibles modificaciones navideñas.',
    ),

    activity(
      '14:30–15:45',
      'Catedral y casco histórico',
      'Grande Île',
      '1 h 15 min',
      'previsto',
      1,
      'Visitar Notre-Dame, Maison Kammerzell, Rue Mercière y el entorno del Palais Rohan. Priorizar el interior de la catedral si está abierto. No contamos con asistir al espectáculo de autómatas del mediodía.',
    ),

    activity(
      '15:45–16:15',
      'Merienda especial',
      'Centro histórico de Estrasburgo',
      '30 min',
      'previsto',
      2,
      'Primera opción: Pâtisserie Christian. Alternativa: Bistrot & Chocolat. Tomar chocolate caliente, pastelería artesanal o pain d’épices. Consultar horarios y disponibilidad en /gastronomia/.',
    ),

    activity(
      '16:15–17:15',
      'Petite France y canales iluminados',
      'Petite France',
      '1 h',
      'previsto',
      1,
      'Recorrer Place Benjamin Zix, Maison des Tanneurs, los canales y Ponts Couverts si disponemos de margen. Aprovechar el comienzo de la iluminación nocturna para realizar fotografías.',
    ),

    activity(
      '17:15–17:50',
      'Calles navideñas y mercado histórico',
      'Rue des Orfèvres y Place Broglie',
      '35 min',
      'previsto',
      1,
      'Disfrutar de las decoraciones y visitar el Christkindelsmärik. Si vamos justos de tiempo, dirigirnos directamente hacia Place Kléber y regresar después a los mercados.',
    ),

    activity(
      '17:50–18:15',
      'Gran Árbol de Navidad',
      'Place Kléber',
      '25 min',
      'previsto',
      1,
      'Buscar una buena posición para contemplar el espectáculo de las 18:00, sujeto a confirmación del programa oficial. Realizar fotografías familiares junto al árbol iluminado.',
    ),

    activity(
      '18:15–19:00',
      'Último paseo por los mercados',
      'Centro histórico de Estrasburgo',
      '45 min',
      'previsto',
      2,
      'Completar los mercados que nos hayan quedado pendientes. Comprar algún recuerdo, disfrutar de las luces y probar especialidades navideñas. No es necesario recorrer todos los mercados de la ciudad.',
    ),

    activity(
      '19:00–20:15',
      'Cena en Flam’s Strasbourg – Rue des Frères',
      '29 rue des Frères, Estrasburgo',
      '1 h 15 min',
      'pendiente',
      1,
      'Primera opción recomendada a las 19:00: Flam’s Strasbourg – Rue des Frères, cerca de la catedral. Propuesta preferida: fórmula Navidad, 23,90 € por persona y 119,50 € para cinco, con flammekueches saladas ilimitadas, bebida de aperitivo y entrante o postre. Pendiente de reserva y de confirmar la disponibilidad de esta fórmula especial. Alternativas conservadas: Le Tire-Bouchon o Fink Stuebel. Consultar enlaces, carta y condiciones en /gastronomia/.',
    ),

    activity(
      '20:15–20:45',
      'Tranvía y recogida del vehículo',
      'Centro → P+R Baggersee',
      '30 min estimados',
      'previsto',
      1,
      'Consultar la parada operativa más próxima al restaurante. Comprobar horarios y posibles modificaciones del servicio de tranvía. Recoger el vehículo y preparar la navegación hacia Bischoffsheim.',
    ),

    activity(
      '20:45–21:30',
      'Traslado hacia Bischoffsheim',
      'Estrasburgo → Bischoffsheim',
      '30–45 min estimados',
      'previsto',
      1,
      'Utilizar la A35 y las carreteras principales. Evitar rutas secundarias nocturnas. Confirmar con Fanny la hora de llegada y las instrucciones antes de salir del P+R.',
    ),

    activity(
      '21:30–22:00',
      'Llegada al alojamiento',
      'Bischoffsheim · Chez Fanny et Sébastien',
      'Horario orientativo',
      'pendiente',
      1,
      'Llegada estimada; confirmar con Fanny la hora concreta y las instrucciones de acceso. Aparcamiento gratuito en la propiedad.',
    ),

    activity(
      '22:00',
      'Descanso y preparación del día siguiente',
      'Chez Fanny et Sébastien · Bischoffsheim',
      '—',
      'previsto',
      1,
      'Una noche con una familia alsaciana: descansar en un entorno tranquilo y dejar preparado el sábado. Recordatorio opcional: llevar dulces navideños de Sevilla como detalle para los anfitriones.',
    ),

    activity(
      'Opcional',
      'Concierto navideño u órgano',
      'Estrasburgo',
      'Según programa',
      'opcional',
      3,
      'Solo incorporar esta actividad si existe un concierto oficialmente confirmado y compatible con nuestra visita. No retrasar la llegada a Bischoffsheim ni renunciar al Gran Árbol por una actividad no confirmada.',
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

   Los tiempos de conducción son estimaciones.

   Comprobar antes del viaje los horarios de mercados,
   el espectáculo del Gran Árbol, el acceso a la
   catedral, las restricciones medioambientales,
   el funcionamiento de los tranvías y los horarios
   de los establecimientos gastronómicos.

   ===================================================== */
