
export interface DrivingSegment {
  day: string;
  from: string;
  to: string;
  distance: string;
  usual: string;
  winter: string;
  roads: string;
  roadType: string;
  difficulty: 1 | 2 | 3;
  light: string;
  notes: string;
  source: string;
  mapQuery: string;
}

/* =====================================================
   GUÍA DE CONDUCCIÓN
   ALSACIA Y SELVA NEGRA · DICIEMBRE 2026

   NIVELES DE DIFICULTAD

   1: Baja
      Autopistas, vías principales y accesos sencillos.

   2: Moderada
      Carreteras locales, travesías urbanas, circulación
      nocturna o accesos con mayor afluencia.

   3: Alta
      Carreteras de montaña, pendientes pronunciadas
      o recorridos especialmente complicados.

   La dificultad indicada corresponde a condiciones
   normales de circulación. Puede aumentar con nieve,
   hielo, niebla o tráfico intenso.

   Los kilómetros y tiempos son orientativos.
   ===================================================== */

const estimated =
  'Estimación de planificación. Verificar en navegación antes de salir.';

export const drivingSegments: DrivingSegment[] = [

  /* ===================================================
     MIÉRCOLES 9 DE DICIEMBRE
     BASILEA · LÖRRACH · COLMAR
     =================================================== */

  {
    day: '09',

    from: 'EuroAirport Basilea-Mulhouse-Friburgo',

    to: 'Sucursal SIXT Lörrach',

    distance: '≈ 15–25 km',

    usual: '≈ 20–35 min',

    winter: 'Reservar 40–45 min para el traslado',

    roads:
      'Acceso aeroportuario, vías principales del entorno de Basilea y acceso a Lörrach según la ruta elegida por el conductor.',

    roadType:
      'Vías principales y accesos urbanos. Traslado contratado en taxi.',

    difficulty: 1,

    light: 'Luz natural · alrededor de las 12:50',

    notes:
      'Traslado privado con Top Car para cinco personas. No conducimos nosotros. El avión aterriza a las 12:15 y la recogida del coche está prevista a las 13:30. Confirmar el punto de encuentro del taxi, el sector de salida del aeropuerto y la dirección exacta de la sucursal SIXT indicada en la reserva. Avisar al conductor si el vuelo se retrasa.',

    source: estimated,

    mapQuery:
      'EuroAirport Basel Mulhouse Freiburg to SIXT Lörrach Germany',
  },

  {
    day: '09',

    from: 'Sucursal SIXT Lörrach',

    to: 'Apartamento de Colmar · entorno de Place de la Gare',

    distance: '≈ 70–80 km',

    usual: '≈ 55–65 min',

    winter:
      'Reservar 1 h 15 min–1 h 30 min, incluyendo margen para tráfico y acceso al alojamiento.',

    roads:
      'A5 y conexión hacia la A35 por un cruce autorizado del Rin, según navegación. Acceso final urbano a Colmar.',

    roadType:
      'Principalmente Autobahn alemana, autoroute francesa y acceso urbano.',

    difficulty: 1,

    light: 'Luz natural · salida prevista a las 14:00',

    notes:
      'Primer trayecto con el coche de alquiler. Antes de salir de SIXT, comprobar neumáticos de invierno, luces, limpiaparabrisas, combustible, documentación, cobertura internacional y funcionamiento de la navegación. Es un recorrido principalmente por la llanura del Rin, sin necesidad de atravesar los Vosgos. Evitar itinerarios que introduzcan innecesariamente el vehículo en Suiza. Llegar directamente al apartamento y utilizar el aparcamiento indicado por el anfitrión. Montagne Verte queda como alternativa, no como destino principal.',

    source:
      'Estimación basada en la planificación anterior Lörrach–Colmar, adaptada al alojamiento definitivo.',

    mapQuery:
      'SIXT Lörrach Germany to Place de la Gare Colmar France',
  },

  /* ===================================================
     JUEVES 10 DE DICIEMBRE
     EGUISHEIM · RIQUEWIHR · TURCKHEIM
     =================================================== */

  {
    day: '10',

    from: 'Apartamento de Colmar',

    to: 'Parking du Millénaire · Eguisheim',

    distance: '≈ 7–10 km',

    usual: '≈ 15–20 min',

    winter:
      'Reservar 25–30 min, incluyendo acceso y aparcamiento.',

    roads:
      'Red principal de salida de Colmar y carreteras departamentales hacia Eguisheim. Seguir la señalización del aparcamiento.',

    roadType:
      'Carreteras departamentales, accesos urbanos y entorno de viñedos.',

    difficulty: 2,

    light: 'Luz natural · salida a las 09:30',

    notes:
      'Trayecto corto por la llanura alsaciana y el entorno de los viñedos. No es necesario atravesar carreteras de montaña. Evitar atajos por caminos agrícolas o vías estrechas. En diciembre puede existir hielo a primera hora de la mañana, especialmente en zonas sombrías. Llegar alrededor de las 10:00 para comenzar la visita cultural antes de la apertura del mercado.',

    source: estimated,

    mapQuery:
      'Place de la Gare Colmar to Parking du Millénaire Eguisheim France',
  },

  {
    day: '10',

    from: 'Parking du Millénaire · Eguisheim',

    to: 'Parking Avenue Méquillet · Riquewihr',

    distance: '≈ 17–22 km',

    usual: '≈ 20–30 min',

    winter:
      'Reservar 30–40 min, incluyendo el acceso al aparcamiento.',

    roads:
      'Carreteras departamentales de la Ruta del Vino, con posibilidad de utilizar la D83 en parte del recorrido según navegación.',

    roadType:
      'Carreteras departamentales, travesías de pueblos y accesos al viñedo.',

    difficulty: 2,

    light: 'Luz natural · salida alrededor de las 14:00',

    notes:
      'Recorrido entre localidades vitivinícolas. Priorizar las carreteras departamentales principales frente a los atajos entre viñedos. La dificultad habitual es moderada por las travesías, cruces y posibles retenciones de Navidad, no por la existencia de puertos de montaña. Seguir las indicaciones de aparcamiento antes de entrar en el centro histórico de Riquewihr.',

    source:
      'Distancias de referencia del archivo anterior, con margen adicional para los accesos.',

    mapQuery:
      'Parking du Millénaire Eguisheim to 4 Avenue Méquillet Riquewihr France',
  },

  {
    day: '10',

    from: 'Parking Avenue Méquillet · Riquewihr',

    to: 'Parking Place de la République · Turckheim',

    distance: '≈ 13–17 km',

    usual: '≈ 20–30 min',

    winter:
      'Reservar 35–45 min, incluyendo búsqueda de aparcamiento.',

    roads:
      'Red departamental y carreteras locales principales hacia Turckheim. Evitar caminos agrícolas y atajos por el interior del viñedo.',

    roadType:
      'Carreteras departamentales y travesías de pequeñas localidades.',

    difficulty: 2,

    light:
      'Últimas horas de luz natural y comienzo del crepúsculo.',

    notes:
      'Es el desplazamiento más condicionado por un horario fijo de esta jornada. Debemos salir de Riquewihr alrededor de las 15:45 y procurar estar en Turckheim antes de las 16:30. La apertura del calendario está prevista a las 17:00. Si existe tráfico intenso o mal tiempo, reducir la visita de Riquewihr antes que comprometer la llegada al calendario.',

    source:
      'Distancias de referencia del archivo anterior. Tiempos ajustados con margen de invierno.',

    mapQuery:
      '4 Avenue Méquillet Riquewihr to Place de la République Turckheim France',
  },

  {
    day: '10',

    from: 'Parking Place de la République · Turckheim',

    to: 'Apartamento de Colmar',

    distance: '≈ 7–10 km',

    usual: '≈ 15–20 min',

    winter:
      'Reservar 25–30 min para el regreso nocturno.',

    roads:
      'Carreteras departamentales principales hacia Colmar y acceso urbano al alojamiento.',

    roadType:
      'Carreteras locales principales y circulación urbana.',

    difficulty: 2,

    light: 'Noche · regreso alrededor de las 19:00',

    notes:
      'Trayecto corto y sin necesidad de utilizar carreteras de montaña. Evitar caminos entre viñedos sin iluminación. Si la cena es en el centro de Colmar, resulta preferible dejar primero el coche en el aparcamiento del apartamento y continuar a pie. Así evitaremos buscar un segundo aparcamiento y podremos disfrutar de la cena con tranquilidad.',

    source: estimated,

    mapQuery:
      'Place de la République Turckheim to Place de la Gare Colmar France',
  },

  /* ===================================================
     VIERNES 11 DE DICIEMBRE
     KAYSERSBERG · ESTRASBURGO · SÉLESTAT
     =================================================== */

  {
    day: '11',

    from: 'Apartamento de Colmar',

    to: 'Parking Malgré-Nous · Kaysersberg',

    distance: '≈ 12–15 km',

    usual: '≈ 20–25 min',

    winter:
      'Reservar 30–45 min, incluyendo aparcamiento y señalización navideña.',

    roads:
      'D415 y accesos principales hacia Kaysersberg.',

    roadType:
      'Carretera departamental principal y acceso urbano.',

    difficulty: 1,

    light:
      'Luz natural · salida prevista a las 08:45',

    notes:
      'Abandonamos definitivamente el apartamento de Colmar. Llevar todo el equipaje preparado y guardado en el maletero antes de salir. El acceso a Kaysersberg desde Colmar no requiere atravesar los puertos de montaña de los Vosgos. Aunque la localidad se encuentra próxima a las montañas, nuestro recorrido termina en el valle. Evitar desvíos innecesarios por carreteras secundarias.',

    source: estimated,

    mapQuery:
      'Place de la Gare Colmar to Parking Malgré-Nous Kaysersberg France',
  },

  {
    day: '11',

    from: 'Parking Malgré-Nous · Kaysersberg',

    to: 'P+R Baggersee · Illkirch-Graffenstaden',

    distance: '≈ 72–79 km',

    usual: '≈ 55–70 min',

    winter:
      'Reservar 1 h 20 min–1 h 30 min de conducción, más aparcamiento y tranvía.',

    roads:
      'D415, conexión con D83 y A35. Acceso final al P+R Baggersee según navegación y señalización de CTS.',

    roadType:
      'Carretera departamental, autoroute y acceso periurbano.',

    difficulty: 1,

    light: 'Luz natural · salida alrededor de las 12:45',

    notes:
      'Priorizar la autopista A35 y evitar entrar con el coche en el centro histórico de Estrasburgo. Baggersee permite continuar la visita en transporte público. Antes del viaje es imprescindible comprobar si el acceso al aparcamiento atraviesa la zona de bajas emisiones y qué certificado Crit’Air necesita el coche de alquiler alemán. Confirmar con SIXT y con la normativa vigente. Llevar todo el equipaje oculto en el maletero y los objetos de valor con nosotros.',

    source:
      'Estimación del archivo anterior. Acceso y transporte pendientes de comprobación en CTS y normativa ZFE.',

    mapQuery:
      'Parking Malgré-Nous Kaysersberg to Parking Relais Baggersee Illkirch Graffenstaden France',
  },

  {
    day: '11',

    from: 'P+R Baggersee · Illkirch-Graffenstaden',

    to: 'Apartamento de Sélestat',

    distance: '≈ 40–50 km',

    usual: '≈ 35–45 min',

    winter:
      'Reservar 50–60 min de conducción nocturna, además del regreso en tranvía.',

    roads:
      'A35 en dirección sur hacia Sélestat y acceso urbano final al alojamiento.',

    roadType:
      'Principalmente autoroute y acceso urbano.',

    difficulty: 1,

    light: 'Noche · salida prevista alrededor de las 20:45',

    notes:
      'Regresar primero desde el centro de Estrasburgo al aparcamiento en tranvía. El tiempo de transporte público no está incluido en la duración de conducción. Una vez recogido el coche, utilizar la A35 hacia Sélestat. Es un recorrido principalmente llano, sin puertos de montaña. Comprobar posibles bancos de niebla y temperaturas próximas a cero. Confirmar previamente la aceptación del apartamento, su dirección exacta, el aparcamiento y la posibilidad de llegada entre las 21:30 y las 22:00.',

    source: estimated,

    mapQuery:
      'Parking Relais Baggersee Illkirch Graffenstaden to Selestat France',
  },

  /* ===================================================
     SÁBADO 12 DE DICIEMBRE
     RIBEAUVILLÉ · GENGENBACH · HÜGELSHEIM
     =================================================== */

  {
    day: '12',

    from: 'Apartamento de Sélestat',

    to: 'P+R Cordon-Schmidt · Bergheim',

    distance: '≈ 12–18 km',

    usual: '≈ 15–25 min',

    winter:
      'Reservar 30–40 min y llegar al aparcamiento entre las 09:00 y las 09:30.',

    roads:
      'A35/D83 y acceso local hacia Bergheim, según señalización especial del mercado medieval.',

    roadType:
      'Autopista o vía principal y tramo local final.',

    difficulty: 1,

    light: 'Luz natural · salida alrededor de las 08:30',

    notes:
      'No introducir Ribeauvillé centro como destino del navegador. Debemos dirigirnos directamente al aparcamiento disuasorio de Cordon-Schmidt, en Bergheim. La planificación anterior recoge unas 750 plazas y lanzaderas cada 20 minutos desde las 09:50, datos que debemos reconfirmar en el programa oficial. Comprobar también la tarifa, la ubicación de la parada y el servicio de regreso. Guardar todo el equipaje fuera de la vista antes de llegar.',

    source:
      'Estimación de trayecto y programa de aparcamiento recopilado anteriormente.',

    mapQuery:
      'Selestat France to 22 Route de Colmar 68750 Bergheim France',
  },

  {
    day: '12',

    from: 'P+R Cordon-Schmidt · Bergheim',

    to: 'P1 Schneckenmatt · Gengenbach',

    distance: '≈ 95–110 km',

    usual: '≈ 1 h 30 min–1 h 45 min',

    winter:
      'Reservar hasta 2 h de conducción, más tiempo de aparcamiento.',

    roads:
      'Priorizar A35, cruce autorizado del Rin, A5 y conexión con la B33 hacia Gengenbach. Elegir el cruce fronterizo según tráfico y navegación.',

    roadType:
      'Principalmente autoroute francesa, Autobahn alemana y carretera federal.',

    difficulty: 1,

    light:
      'Luz natural · salida prevista a las 13:30',

    notes:
      'Es el desplazamiento más largo de la última jornada. Debemos regresar en lanzadera desde Ribeauvillé antes de recoger el vehículo. Gengenbach está situado en el valle del Kinzig, por lo que no necesitamos atravesar puertos de montaña ni recorrer el interior montañoso de la Selva Negra. Priorizar autopistas y carreteras federales, aunque el navegador ofrezca alternativas aparentemente más cortas. Llevar accesible la documentación personal y del vehículo. Si el tráfico retrasa la llegada, reducir la visita cultural de Gengenbach y mantener el calendario de las 18:00.',

    source:
      'Estimación de distancia del archivo anterior. Trazado exacto pendiente de comprobación cartográfica.',

    mapQuery:
      '22 Route de Colmar Bergheim France to Parkplatz Schneckenmatt Gengenbach Germany',
  },

  {
    day: '12',

    from: 'P1 Schneckenmatt · Gengenbach',

    to: 'Hotel Schwan · Hügelsheim',

    distance: '≈ 60–70 km',

    usual: '≈ 50–60 min',

    winter:
      'Reservar 1 h 10 min–1 h 30 min, incluyendo margen para repostar.',

    roads:
      'B33 hacia el entorno de Offenburg, A5 en dirección norte y acceso local a Hügelsheim según navegación.',

    roadType:
      'Carretera federal, Autobahn y acceso local al alojamiento.',

    difficulty: 2,

    light: 'Noche · salida prevista a las 19:30',

    notes:
      'Último trayecto largo del viaje. Aunque se realiza de noche, la ruta recomendada discurre principalmente por vías de alta capacidad y por el corredor del Rin. No necesitamos atravesar carreteras de montaña de la Selva Negra. Evitar atajos por localidades pequeñas. Repostar antes de llegar al hotel para devolver el coche con el depósito lleno a la mañana siguiente. Comprobar previamente qué gasolineras permanecen abiertas a esa hora. La llegada prevista al alojamiento es entre las 20:30 y las 21:00, aunque podría retrasarse por tráfico o meteorología.',

    source:
      'Estimación adaptada al Hotel Schwan de Hügelsheim, en sustitución del alojamiento anterior de Sinzheim.',

    mapQuery:
      'Parkplatz Schneckenmatt Gengenbach to Hotel Schwan Hügelsheim Germany',
  },

  /* ===================================================
     DOMINGO 13 DE DICIEMBRE
     REGRESO A SEVILLA
     =================================================== */

  {
    day: '13',

    from: 'Hotel Schwan · Hügelsheim',

    to: 'Karlsruhe/Baden-Baden Airport · devolución SIXT',

    distance: '≈ 3–6 km',

    usual: '≈ 5–10 min',

    winter:
      'Reservar 15–20 min de conducción y margen adicional para la devolución del vehículo.',

    roads:
      'Carreteras locales de acceso a Baden-Airpark. Seguir la señalización de devolución de vehículos de alquiler.',

    roadType:
      'Carretera local y acceso aeroportuario.',

    difficulty: 2,

    light: 'Noche cerrada · madrugada',

    notes:
      'Despertador previsto a las 03:10 y salida del hotel alrededor de las 03:30. Procurar llegar al aeropuerto antes de las 03:50. La devolución del coche SIXT está contratada para las 04:00 y el vuelo de Ryanair sale a las 06:05. Confirmar previamente que existe devolución fuera del horario de oficina, dónde debemos estacionar el vehículo y dónde se depositan las llaves. Fotografiar el estado exterior e interior del coche, el nivel de combustible y el kilometraje antes de entregarlo. No depender de una gasolinera abierta de madrugada: el repostaje debe realizarse la noche anterior. Comprobar el acceso a la terminal y dirigirnos inmediatamente al control de seguridad.',

    source:
      'Estimación desde el alojamiento de Hügelsheim. Horarios de vuelo y devolución procedentes de la planificación de reservas.',

    mapQuery:
      'Hotel Schwan Hügelsheim to SIXT Car Rental Return Karlsruhe Baden Baden Airport Germany',
  },
];

/* =====================================================
   FUENTES Y COMPROBACIONES ANTES DEL VIAJE

   ESTADO DE LAS CARRETERAS EN FRANCIA
   https://www.bison-fute.gouv.fr/

   ESTADO DE LAS AUTOPISTAS EN ALEMANIA
   https://www.autobahn.de/

   METEOROLOGÍA FRANCIA
   https://meteofrance.com/

   METEOROLOGÍA ALEMANIA
   https://www.dwd.de/

   TRANSPORTE Y PARKING DE ESTRASBURGO
   https://www.cts-strasbourg.eu/

   CERTIFICADO CRIT'AIR
   https://www.certificat-air.gouv.fr/

   MERCADO MEDIEVAL DE RIBEAUVILLÉ
   https://www.ribeauville.fr/

   GENGENBACH
   https://www.gengenbach.info/

   AEROPUERTO BADEN-AIRPARK
   https://www.baden-airpark.de/

   ALQUILER DE VEHÍCULO
   https://www.sixt.de/

   IMPORTANTE

   Comprobar las direcciones exactas de los alojamientos
   y de las sucursales de SIXT con las reservas originales.

   No interpretar los tiempos estimados como información
   de tráfico en tiempo real.

   La ruta definitiva debe adaptarse al estado de las
   carreteras, las restricciones y la meteorología.

   ===================================================== */
