
import type { Parking } from '../types/travel';

/* =====================================================
   GUÍA DE APARCAMIENTOS
   ALSACIA Y SELVA NEGRA · DICIEMBRE 2026

   Actualización: 29 de noviembre de 2026

   Prioridades:
   - Evitar entrar en los centros históricos.
   - Utilizar aparcamientos oficiales.
   - Disponer siempre de una alternativa.
   - Reducir desplazamientos innecesarios.
   - Facilitar la navegación desde el móvil.

   Las tarifas pendientes o estimadas se indican
   expresamente en cada ficha.
   ===================================================== */

export const parkings: Parking[] = [

  /* ===================================================
     COLMAR · 9 Y 10 DE DICIEMBRE
     =================================================== */

  {
    id: 'colmar-apartamento',

    day: '09',

    town: 'Colmar',

    name: 'Aparcamiento del apartamento · Primera opción',

    address: 'Entorno de Place de la Gare, Colmar',

    price: 'Sin coste adicional previsto',

    hours: 'Según instrucciones del anfitrión',

    notes:
      'Nuestra primera opción durante las dos noches en Colmar. Al llegar desde Lörrach debemos dirigirnos directamente al apartamento, dejar el equipaje y estacionar el coche. Según las instrucciones recibidas, la llave permite acceder también al recinto de aparcamiento. El estacionamiento se encuentra en el primer nivel, siguiendo la rampa. Confirmar las instrucciones definitivas del anfitrión antes de llegar. No necesitamos utilizar el coche para recorrer el centro histórico ni los mercados navideños. El jueves, después de visitar Turckheim, podemos dejar nuevamente el coche aquí y salir a cenar a pie.',

    transport:
      'Acceso a pie al centro histórico desde el entorno de la estación. Reservar aproximadamente 15–20 minutos, dependiendo de la ubicación exacta del apartamento.',

    alternative:
      'Parking Gare/Bleylé · 3 €/24 h · 803 plazas.',

    mapQuery:
      'Place de la Gare Colmar France',
  },

  {
    id: 'colmar-gare-bleyle',

    day: '09',

    town: 'Colmar',

    name: 'Parking Gare / Bleylé',

    address: 'Entorno de la estación de Colmar',

    price: 'Primera hora gratuita · 3 € hasta 24 h',

    hours: '24 h · Todos los días',

    spaces: '803 plazas',

    notes:
      'Alternativa económica especialmente adecuada para nuestro alojamiento. Si el acceso al aparcamiento privado resulta complicado, el coche no cabe cómodamente o las plazas están ocupadas, esta será nuestra alternativa preferente. La tarifa municipal de 3 € hasta 24 horas permite dejar el vehículo estacionado durante una jornada completa sin asumir el coste de los aparcamientos más céntricos. Confirmar las condiciones de acceso y altura máxima del vehículo.',

    transport:
      'A pie hacia el apartamento y el centro histórico. Aproximadamente 15–20 minutos hasta los principales mercados, según destino.',

    alternative:
      'Parking del apartamento o Parking Saint-Josse.',

    mapQuery:
      'Parking Gare Bleylé Colmar France',

    officialUrl:
      'https://colmar.fr/stationnement',
  },

  {
    id: 'colmar-montagne-verte',

    day: '09',

    town: 'Colmar',

    name: 'Parking Montagne Verte',

    price:
      'Primera hora gratuita. De 07:00 a 19:00: 3,60 € hasta 1 h 15 min; después 0,30 €/15 min. Tarifa nocturna reducida.',

    hours: '24 h · Todos los días',

    spaces: '690 plazas',

    notes:
      'Aparcamiento municipal céntrico, especialmente cómodo para visitar Petite Venise, Quai de la Poissonnerie, Marché Couvert y los mercados del casco histórico. Ya no constituye nuestra primera opción porque disponemos de aparcamiento en el apartamento. Utilizarlo únicamente si resulta necesario desplazarnos al centro en coche. La tarifa nocturna publicada entre las 19:00 y las 07:00 es de 1 € hasta 1 h 15 min, después de la primera hora gratuita, más 0,20 € por cada cuarto de hora adicional.',

    transport:
      'Aproximadamente 5–10 minutos a pie de Petite Venise y los principales puntos del centro histórico.',

    alternative:
      'Parking Rapp · 900 plazas · 24 h. Para estancias largas, Gare/Bleylé resulta más económico.',

    mapQuery:
      'Parking Montagne Verte Colmar France',

    officialUrl:
      'https://colmar.fr/stationnement',
  },

  {
    id: 'colmar-rapp',

    day: '09',

    town: 'Colmar',

    name: 'Parking Rapp',

    address: 'Entorno de Place Rapp y Champ de Mars',

    price:
      'Primera hora gratuita. Tarifa diurna y nocturna equivalente a Montagne Verte.',

    hours: '24 h · Todos los días',

    spaces: '900 plazas',

    notes:
      'Aparcamiento céntrico de gran capacidad situado junto al entorno del parque Champ de Mars. Buena alternativa si Montagne Verte está completo. Permite acceder andando a la parte histórica de Colmar sin necesidad de circular por las calles más estrechas del centro. No es la opción más económica para dejar el coche durante todo el día.',

    transport:
      'Aproximadamente 5–10 minutos a pie de Rue des Marchands y Place des Dominicains.',

    alternative:
      'Parking Montagne Verte o Parking Gare/Bleylé.',

    mapQuery:
      'Parking Rapp Colmar France',

    officialUrl:
      'https://colmar.fr/stationnement',
  },

  {
    id: 'colmar-saint-josse',

    day: '09',

    town: 'Colmar',

    name: 'Parking Saint-Josse',

    price:
      'Primera hora gratuita · 3 € hasta 24 h',

    hours: '24 h · Todos los días',

    spaces: '487 plazas',

    notes:
      'Otra alternativa económica para estacionamientos prolongados. Puede resultar útil si los aparcamientos próximos a la estación están completos. Permite visitar Colmar caminando sin asumir las tarifas por horas de los aparcamientos más céntricos.',

    transport:
      'Acceso a pie al casco histórico. Consultar el recorrido según el lugar que deseemos visitar.',

    alternative:
      'Parking Gare/Bleylé.',

    mapQuery:
      'Parking Saint Josse Colmar France',

    officialUrl:
      'https://colmar.fr/stationnement',
  },

  /* ===================================================
     EGUISHEIM · JUEVES 10
     =================================================== */

  {
    id: 'eguisheim-millenaire',

    day: '10',

    town: 'Eguisheim',

    name: 'Parking du Millénaire · Alternativa por comprobar',

    price: 'Gratuidad no confirmada',

    notes:
      'Aparcamiento incluido inicialmente en nuestro itinerario. No obstante, el Ayuntamiento de Eguisheim identifica oficialmente los aparcamientos Mairie y Marronniers como principales estacionamientos para visitantes. No debemos dar por supuesto que Millénaire permite actualmente el estacionamiento turístico gratuito. Utilizarlo únicamente si la señalización confirma que podemos aparcar y permanecer durante toda la visita.',

    alternative:
      'Parking de la Mairie · Primera opción recomendada · 5 €/día.',

    mapQuery:
      'Parking du Millénaire Eguisheim France',

    officialUrl:
      'https://www.ville-eguisheim.fr/cadre-de-vie/232-stationnement',
  },

  {
    id: 'eguisheim-mairie',

    day: '10',

    town: 'Eguisheim',

    name: 'Parking de la Mairie · Primera opción',

    price: '5 € por jornada',

    hours: 'Tarifa municipal de 09:00 a 19:00',

    notes:
      'Aparcamiento oficial para visitantes recomendado por el Ayuntamiento. Es nuestra primera opción para el jueves 10 de diciembre. Llegaremos alrededor de las 10:00 y permaneceremos hasta aproximadamente las 14:00. El importe diario resulta razonable para las cuatro horas de visita previstas. No introducir las calles interiores del casco medieval como destino del navegador, ya que existen restricciones de estacionamiento para visitantes.',

    transport:
      'Aproximadamente 5–10 minutos a pie hasta las calles históricas y el mercado navideño.',

    alternative:
      'Parking de la Salle des Marronniers · 5 €/día.',

    mapQuery:
      'Parking de la Mairie Eguisheim France',

    officialUrl:
      'https://www.ville-eguisheim.fr/cadre-de-vie/232-stationnement',
  },

  {
    id: 'eguisheim-marronniers',

    day: '10',

    town: 'Eguisheim',

    name: 'Parking de la Salle des Marronniers',

    price: '5 € por jornada',

    hours: 'Tarifa municipal de 09:00 a 19:00',

    notes:
      'Segunda opción oficial para visitantes de Eguisheim. Utilizarla si el Parking de la Mairie está completo o si las indicaciones navideñas nos dirigen hacia este acceso. Comprobar las condiciones de pago en el parquímetro y conservar el justificante cuando corresponda.',

    transport:
      'Acceso a pie al casco histórico. Reservar alrededor de 5–10 minutos.',

    alternative:
      'Parking de la Mairie.',

    mapQuery:
      'Parking Salle des Marronniers Eguisheim France',

    officialUrl:
      'https://www.ville-eguisheim.fr/cadre-de-vie/232-stationnement',
  },

  /* ===================================================
     RIQUEWIHR · JUEVES 10
     =================================================== */

  {
    id: 'riquewihr-mequillet',

    day: '10',

    town: 'Riquewihr',

    name: 'Parking Avenue Méquillet',

    address: '4 Avenue Méquillet, Riquewihr',

    price:
      'Tarifa específica pendiente de confirmar. Reservar 5–6 €.',

    notes:
      'Primera opción prevista para nuestra visita de la tarde. Llegaremos aproximadamente a las 14:30 y debemos regresar al coche antes de las 15:45. El Ayuntamiento publica tarifas de 4 € por una hora y 5 € por dos horas para el Parking du Vignoble, pero no se ha confirmado que sean aplicables exactamente a este estacionamiento. Consultar el parquímetro y la señalización navideña. No perder demasiado tiempo buscando una plaza: nuestra llegada al calendario de Turckheim es prioritaria.',

    transport:
      'Acceso a pie al casco histórico, reservando aproximadamente 5–10 minutos.',

    alternative:
      'Parking du Vignoble o Place des Charpentiers, según señalización y disponibilidad.',

    mapQuery:
      '4 Avenue Méquillet Riquewihr France',

    officialUrl:
      'https://www.riquewihr.fr/fr/rb/724791/circulation-et-stationnement-1',
  },

  {
    id: 'riquewihr-vignoble',

    day: '10',

    town: 'Riquewihr',

    name: 'Parking du Vignoble',

    price:
      '1 h: 4 € · 2 h: 5 € · 3 h: 6 € · 4 h: 7 €',

    hours:
      'Tarifa de 09:00 a 19:00 · Todos los días',

    notes:
      'Alternativa con tarifa publicada por el Ayuntamiento de Riquewihr. Para nuestra visita de aproximadamente una hora y cuarto, el estacionamiento de dos horas sería suficiente en condiciones normales. Seguir siempre la señalización municipal, ya que durante el Adviento pueden establecerse restricciones especiales de acceso.',

    alternative:
      'Aparcamientos de Avenue Méquillet y Place des Charpentiers.',

    mapQuery:
      'Parking du Vignoble Riquewihr France',

    officialUrl:
      'https://www.riquewihr.fr/fr/rb/724791/circulation-et-stationnement-1',
  },

  /* ===================================================
     TURCKHEIM · JUEVES 10
     =================================================== */

  {
    id: 'turckheim-republique',

    day: '10',

    town: 'Turckheim',

    name: 'Parc du marché · Place de la République',

    address: 'Place de la République, Turckheim',

    price:
      'Habitualmente gratuito según planificación anterior; reconfirmar',

    notes:
      'Aparcamiento previsto para asistir a la apertura del calendario de Adviento a las 17:00. Debemos procurar estar estacionados antes de las 16:30. Es preferible llegar con margen, ya que durante la ceremonia pueden aumentar la afluencia de visitantes y la ocupación de los aparcamientos. Desde aquí continuaremos caminando hacia Porte de France, Place Turenne y el entorno del calendario. Si no encontramos plaza rápidamente, utilizar una alternativa señalizada.',

    transport:
      'Aproximadamente 5–10 minutos a pie hasta el entorno de Place Turenne.',

    alternative:
      'Entorno de Rue des Cigognes o aparcamientos habilitados para Navidad.',

    mapQuery:
      'Place de la République Turckheim France',

    officialUrl:
      'https://www.turckheim.fr/',
  },

  /* ===================================================
     KAYSERSBERG · VIERNES 11
     =================================================== */

  {
    id: 'kaysersberg-malgre-nous',

    day: '11',

    town: 'Kaysersberg',

    name: 'Parking Malgré-Nous',

    address: 'Rue du 18 Décembre, Kaysersberg',

    price:
      'Tarifa pendiente de confirmar. Reservar aproximadamente 5–8 €.',

    notes:
      'Primera opción para visitar Kaysersberg durante la mañana del viernes. Llegaremos aproximadamente a las 09:30, antes de nuestra visita al mercado artesanal. Seguir las indicaciones específicas de Navidad y comprobar si el acceso está autorizado ese día. Estacionaremos hasta aproximadamente las 12:45. A partir de esta jornada llevaremos todo el equipaje en el vehículo, por lo que debe permanecer completamente oculto antes de abandonar el coche. Llevar con nosotros documentación, dinero y dispositivos electrónicos.',

    transport:
      'Acceso a pie al casco histórico y al entorno del puente fortificado. Reservar aproximadamente 5–10 minutos.',

    alternative:
      'Parking Gebwiller · Rue Jérôme Gebwiller.',

    mapQuery:
      'Parking Malgré Nous Kaysersberg France',

    officialUrl:
      'https://www.kaysersberg.com/',
  },

  {
    id: 'kaysersberg-gebwiller',

    day: '11',

    town: 'Kaysersberg',

    name: 'Parking Gebwiller',

    address: 'Rue Jérôme Gebwiller, Kaysersberg',

    price:
      'Pendiente de confirmar',

    notes:
      'Alternativa prevista si Malgré-Nous está completo o si la organización del mercado artesanal modifica los accesos habituales. Seguir la señalización municipal y comprobar las condiciones de estacionamiento. No circular por el centro histórico buscando plazas libres.',

    transport:
      'Acceso a pie al centro histórico. La distancia depende de la zona habilitada para estacionar.',

    alternative:
      'Aparcamientos oficiales señalizados durante el mercado de Navidad.',

    mapQuery:
      'Parking Rue Jérôme Gebwiller Kaysersberg France',

    officialUrl:
      'https://www.kaysersberg.com/',
  },

  /* ===================================================
     ESTRASBURGO · VIERNES 11
     =================================================== */

  {
    id: 'strasbourg-baggersee',

    day: '11',

    town: 'Estrasburgo',

    name: 'P+R Baggersee · Primera opción',

    address: 'Illkirch-Graffenstaden',

    price:
      '4,20 € por vehículo, incluyendo bus y tranvía para 1–7 personas',

    hours:
      'Aparcamiento abierto 24 h. Tarifa diaria válida de 04:30 a 02:00.',

    transport:
      'Tranvías A y E. Aproximadamente 15 minutos hasta el centro. Para la catedral, valorar línea A hasta Langstross / Grand’Rue.',

    notes:
      'Aparcamiento disuasorio recomendado para llegar desde el sur sin introducir el vehículo en el centro de Estrasburgo. La tarifa de 4,20 € incluye el estacionamiento y el transporte ilimitado por la red CTS durante el periodo correspondiente para los cinco viajeros. Al entrar debemos recoger el ticket, estacionar el coche, validar el título al utilizar el transporte público y abonarlo antes de salir del aparcamiento. Conservar el ticket durante toda la visita. Para regresar, tomar el tranvía en dirección Baggersee utilizando una línea que efectivamente llegue a esta parada. Comprobar las modificaciones especiales de transporte durante los mercados navideños. IMPORTANTE: utilizar un P+R no garantiza quedar fuera de la ZFE. Confirmar previamente el certificado Crit’Air y la normativa aplicable al coche de alquiler alemán.',

    alternative:
      'P+R Elsau · Tranvía B · Aproximadamente 11 minutos hasta el centro.',

    mapQuery:
      'Parking Relais Baggersee Illkirch Graffenstaden France',

    officialUrl:
      'https://cts-strasbourg.eu/fr/nous-connaitre/notre-reseau/parkings/parking-relais/',
  },

  {
    id: 'strasbourg-elsau',

    day: '11',

    town: 'Estrasburgo',

    name: 'P+R Elsau · Alternativa principal',

    price:
      '4,20 € por vehículo para la modalidad ordinaria de turismo, con transporte para 1–7 personas',

    hours: '24 h · Todos los días',

    transport:
      'Tranvía B · Aproximadamente 11 minutos hasta el centro. Valorar parada Homme de Fer.',

    notes:
      'Segunda opción para nuestra visita a Estrasburgo. CTS indica acceso desde la A35 mediante la salida P+R Tram Elsau o Montagne Verte. Utilizar este aparcamiento si Baggersee está completo o si las condiciones de tráfico hacen más conveniente este acceso. La tarifa ordinaria para turismos incluye el transporte de todo nuestro grupo. Comprobar igualmente las restricciones ZFE y Crit’Air antes de circular hasta este aparcamiento.',

    alternative:
      'Consultar la red oficial de parkings relais de CTS según tráfico y disponibilidad.',

    mapQuery:
      'Parking Relais Elsau Strasbourg France',

    officialUrl:
      'https://cts-strasbourg.eu/fr/nous-connaitre/notre-reseau/parkings/parking-relais/',
  },

  /* ===================================================
     SÉLESTAT · NOCHE DEL VIERNES 11
     =================================================== */

  {
    id: 'selestat-apartamento',

    day: '11',

    town: 'Sélestat',

    name: 'Aparcamiento del alojamiento',

    price: 'Pendiente de confirmar con el anfitrión',

    notes:
      'El apartamento de Michel está pendiente de aceptación en nuestra planificación actual. Antes de confirmar definitivamente este alojamiento debemos conocer la ubicación exacta, si dispone de plaza privada o estacionamiento público cercano y si podemos llegar entre las 21:30 y las 22:00. Es importante evitar tener que buscar aparcamiento de noche después de una jornada larga. No incorporar la dirección privada ni los códigos de acceso en una guía web pública.',

    alternative:
      'Aparcamiento nocturno próximo al alojamiento definitivo, pendiente de determinar.',

    mapQuery:
      'Selestat France',
  },

  /* ===================================================
     RIBEAUVILLÉ · SÁBADO 12
     =================================================== */

  {
    id: 'ribeauville-cordon-schmidt',

    day: '12',

    town: 'Ribeauvillé',

    name: 'P+R Cordon-Schmidt · Primera opción',

    address: '22 Route de Colmar, 68750 Bergheim, Francia',

    price:
      '10 € por vehículo según el plano oficial del mercado de 2026',

    spaces:
      '750 plazas según planificación anterior; capacidad de 2026 por reconfirmar',

    transport:
      'Lanzadera especial hacia Ribeauvillé. Primera salida prevista alrededor de las 09:50; frecuencia y condiciones definitivas pendientes de reconfirmar.',

    notes:
      'Aparcamiento prioritario para visitar el mercado medieval de Ribeauvillé el sábado 12. El destino del navegador debe ser Cordon-Schmidt en Bergheim, no el centro de Ribeauvillé. La organización establece restricciones especiales de acceso al casco histórico durante los fines de semana del mercado. Llegaremos entre las 09:00 y las 09:30 para estacionar antes de la apertura del mercado. Comprobar al llegar la ubicación de la parada, la tarifa, la inclusión del traslado para todos los pasajeros y la frecuencia de regreso. A las 13:00 debemos comenzar el retorno al aparcamiento. Si hay mucha cola, adelantar la salida para poder conducir hacia Gengenbach aproximadamente a las 13:30. Todo el equipaje debe quedar oculto antes de estacionar.',

    alternative:
      'Parking Carola o Parking P. de Coubertin, según disponibilidad y señalización oficial.',

    mapQuery:
      '22 Route de Colmar 68750 Bergheim France',

    officialUrl:
      'https://www.ribeauville.fr/web/noel/2026-mnm/programme_mnm_2026_web.pdf',
  },

  {
    id: 'ribeauville-carola',

    day: '12',

    town: 'Ribeauvillé',

    name: 'Parking Carola',

    price:
      'Tarifa específica pendiente de reconfirmar',

    notes:
      'Alternativa incluida en el plano oficial del mercado medieval de 2026. Utilizarla si Cordon-Schmidt está completo o si el personal de tráfico nos dirige hacia este recinto. No se recomienda entrar directamente en Ribeauvillé sin comprobar previamente los accesos habilitados. Valorar el tiempo necesario para llegar al mercado y regresar al vehículo antes de las 13:30.',

    transport:
      'Acceso al mercado según el recorrido peatonal o servicio habilitado por la organización.',

    alternative:
      'Parking P. de Coubertin.',

    mapQuery:
      'Parking Carola Ribeauville France',

    officialUrl:
      'https://www.ribeauville.fr/web/noel/2026-mnm/programme_mnm_2026_web.pdf',
  },

  {
    id: 'ribeauville-coubertin',

    day: '12',

    town: 'Ribeauvillé',

    name: 'Parking P. de Coubertin',

    price:
      'Tarifa específica pendiente de reconfirmar',

    notes:
      'Alternativa recogida en el plano del mercado medieval. Seguir las indicaciones temporales de aparcamiento y comprobar que el recinto señalado está habilitado para turismos. No confundir los accesos destinados a coches con los reservados a autocaravanas u otros vehículos.',

    alternative:
      'Parking Carola o aparcamiento disuasorio Cordon-Schmidt.',

    mapQuery:
      'Pierre de Coubertin Ribeauville France',

    officialUrl:
      'https://www.ribeauville.fr/web/noel/2026-mnm/programme_mnm_2026_web.pdf',
  },

  /* ===================================================
     GENGENBACH · SÁBADO 12

     Enlace al plano oficial de Adviento 2026:
     P1 Schneckenmatt
     P2 Flößermuseum
     P3 Friedrichstraße
     P4 Parkweg / Friedhof
     P7 Kinzigtalhalle
     =================================================== */

  {
    id: 'gengenbach-schneckenmatt',

    day: '12',

    town: 'Gengenbach',

    name: 'P1 Schneckenmatt · Primera opción',

    address: 'Benedikt-von-Nursia-Straße 2, Gengenbach',

    price:
      '2 €/hora hasta las 18:00 según tarifa municipal ordinaria',

    hours:
      'Zona 3: horario de pago habitual los sábados de 08:00 a 18:00',

    notes:
      'Primera opción recomendada para nuestra visita a Gengenbach. Figura como P1 en el plano oficial de Adviento 2026 y pertenece a la zona municipal 3, sin límite ordinario de permanencia. Si estacionamos entre las 15:30 y las 19:15, el coste estimado sería de unos 5 € hasta las 18:00, siempre que no se aplique una tarifa especial del evento. Comprobar el parquímetro. El Ayuntamiento ha anunciado restricciones de circulación los sábados entre las 11:00 y las 21:00 en varias calles céntricas. No debemos introducir Marktplatz como destino de conducción. Si P1 está completo, seguir directamente las indicaciones hacia P2, P3, P4 o P7. El parking Klosterhof permanece cerrado por obras.',

    transport:
      'Acceso a pie al casco histórico. Reservar aproximadamente 5–15 minutos según la ubicación de la plaza y la afluencia.',

    alternative:
      'P2 Flößermuseum, P3 Friedrichstraße, P4 Parkweg / Friedhof o P7 Kinzigtalhalle.',

    mapQuery:
      'Parkplatz Schneckenmatt Gengenbach Germany',

    officialUrl:
      'https://www.gengenbach.info/_Resources/Persistent/df5fddaf70bef78515cf5d0d21d6854838b8b409/Park-_und_Marktflyer_2026_DINlang_ansicht.pdf',
  },

  {
    id: 'gengenbach-floessermuseum',

    day: '12',

    town: 'Gengenbach',

    name: 'P2 Flößermuseum',

    price:
      'Consultar señalización y tarifa aplicable',

    notes:
      'Segunda opción recogida en el plano oficial de Adviento 2026. Se encuentra en el entorno del museo dedicado a la tradición del transporte fluvial de madera. Utilizarlo si Schneckenmatt está completo y el acceso está permitido según las indicaciones municipales.',

    transport:
      'Acceso peatonal al casco histórico.',

    alternative:
      'P3 Friedrichstraße o P7 Kinzigtalhalle.',

    mapQuery:
      'Parkplatz Flößermuseum Gengenbach Germany',

    officialUrl:
      'https://www.gengenbach.info/',
  },

  {
    id: 'gengenbach-friedrichstrasse',

    day: '12',

    town: 'Gengenbach',

    name: 'P3 Friedrichstraße',

    price:
      'Consultar señalización y tarifa aplicable',

    notes:
      'Aparcamiento incluido en el plano oficial de Navidad de 2026 y recomendado por el Ayuntamiento entre los grandes aparcamientos habilitados. Comprobar si existe límite de permanencia, ya que nuestra visita durará aproximadamente cuatro horas. Seguir las indicaciones del personal de tráfico y no intentar acceder al centro por calles restringidas.',

    transport:
      'Acceso a pie hacia Marktplatz.',

    alternative:
      'P2 Flößermuseum, P4 Parkweg o P7 Kinzigtalhalle.',

    mapQuery:
      'Parkplatz Friedrichstraße Gengenbach Germany',

    officialUrl:
      'https://www.gengenbach.info/',
  },

  {
    id: 'gengenbach-parkweg',

    day: '12',

    town: 'Gengenbach',

    name: 'P4 Parkweg / Friedhof',

    price:
      'Consultar señalización y tarifa aplicable',

    notes:
      'Aparcamiento alternativo situado en el entorno de Parkweg y el cementerio. Forma parte de las opciones recomendadas por el Ayuntamiento para gestionar la afluencia de visitantes durante el Adviento. Utilizarlo si los aparcamientos más próximos al centro están completos.',

    transport:
      'Acceso peatonal al centro. Reservar margen adicional para el regreso al coche.',

    alternative:
      'P7 Kinzigtalhalle.',

    mapQuery:
      'Parkplatz Parkweg Friedhof Gengenbach Germany',

    officialUrl:
      'https://www.gengenbach.info/',
  },

  {
    id: 'gengenbach-kinzigtalhalle',

    day: '12',

    town: 'Gengenbach',

    name: 'P7 Kinzigtalhalle',

    price:
      'Consultar tarifa y señalización temporal',

    notes:
      'Alternativa oficial recomendada durante el mercado de Adviento de 2026. El recinto dispone también de espacios relacionados con el estacionamiento de autobuses, por lo que debemos seguir las indicaciones y utilizar exclusivamente las plazas autorizadas para turismos. Es una opción especialmente útil si los estacionamientos próximos al casco histórico están completos. No prolongar la búsqueda de aparcamiento: debemos estar en Marktplatz antes de las 17:30.',

    transport:
      'Acceso a pie al centro histórico. Reservar aproximadamente 10–20 minutos, según punto de estacionamiento y recorrido habilitado.',

    alternative:
      'P1, P2, P3 y P4 según indicaciones oficiales.',

    mapQuery:
      'Parkplatz Kinzigtalhalle Gengenbach Germany',

    officialUrl:
      'https://www.gengenbach.info/',
  },

  /* ===================================================
     HÜGELSHEIM · NOCHE DEL SÁBADO 12
     =================================================== */

  {
    id: 'hugelsheim-hotel-schwan',

    day: '12',

    town: 'Hügelsheim',

    name: 'Hotel Schwan · Aparcamiento nocturno',

    price:
      'Pendiente de confirmar con el hotel',

    hours:
      'Necesitamos salida permitida alrededor de las 03:30',

    notes:
      'Aparcamiento correspondiente a nuestra última noche en Alemania. La reserva del Hotel Schwan está realizada, con cobro previsto el 9 de diciembre. Debemos confirmar que dispone de estacionamiento para nuestro vehículo y que podremos salir de madrugada sin depender de la apertura de una barrera o de la recepción. Llegaremos aproximadamente entre las 20:30 y las 21:00. Repostar antes de estacionar. Descargar todo el equipaje y dejarlo preparado para la salida del día siguiente.',

    alternative:
      'Estacionamiento autorizado próximo al hotel, pendiente de indicaciones del establecimiento.',

    mapQuery:
      'Hotel Schwan Hügelsheim Germany',
  },

  /* ===================================================
     AEROPUERTO BADEN-AIRPARK · DOMINGO 13
     =================================================== */

  {
    id: 'baden-airpark-sixt',

    day: '13',

    town: 'Rheinmünster · Baden-Airpark',

    name: 'Devolución de vehículos SIXT · Aeropuerto',

    price:
      'No utilizar un parking ordinario de pasajeros',

    hours:
      'Devolución contratada a las 04:00. Procedimiento nocturno pendiente de confirmar.',

    notes:
      'Nuestro destino final es la zona específica de devolución de vehículos de alquiler de SIXT en el aeropuerto Karlsruhe/Baden-Baden. No debemos dirigirnos directamente a los aparcamientos destinados a pasajeros. Confirmar con SIXT la ubicación exacta de las plazas de devolución, el procedimiento fuera del horario comercial y el buzón de llaves. Llegar aproximadamente entre las 03:40 y las 03:50. Antes de entregar el vehículo, fotografiar el exterior, el interior, el kilometraje y el indicador de combustible. Retirar todas las pertenencias y conservar el justificante de repostaje. Después de devolver las llaves, dirigirnos a la terminal para el vuelo de Ryanair de las 06:05.',

    transport:
      'Recorrido a pie desde la zona de devolución hasta la terminal. Confirmar ubicación y acceso nocturno.',

    alternative:
      'Seguir exclusivamente las instrucciones de devolución proporcionadas por SIXT.',

    mapQuery:
      'SIXT Car Rental Return Karlsruhe Baden Baden Airport Germany',

    officialUrl:
      'https://www.baden-airpark.de/',
  },
];

/* =====================================================
   FUENTES Y VERIFICACIONES

   COLMAR
   Ayuntamiento. Tarifas y horarios municipales:
   https://colmar.fr/stationnement

   EGUISHEIM
   Aparcamientos oficiales para visitantes:
   https://www.ville-eguisheim.fr/cadre-de-vie/232-stationnement

   RIQUEWIHR
   Tarifas municipales:
   https://www.riquewihr.fr/fr/rb/724791/circulation-et-stationnement-1

   ESTRASBURGO
   Red oficial CTS:
   https://cts-strasbourg.eu/fr/nous-connaitre/notre-reseau/parkings/parking-relais/

   RIBEAUVILLÉ
   Programa y plano oficial de Navidad 2026:
   https://www.ribeauville.fr/web/noel/2026-mnm/programme_mnm_2026_web.pdf

   GENGENBACH
   Tarifas municipales:
   https://www.stadt-gengenbach.de/unsere-stadt/mobilitaet/oepnv-parken

   Información municipal de Adviento publicada
   el 27 de noviembre de 2026:
   https://www.stadt-gengenbach.de/rathaus/was-gibt-es-neues/aktuelles-aus-gengenbach/1395/paradiesischer-advent-in-gengenbach

   Oficina de turismo:
   https://www.gengenbach.info/

   AEROPUERTO
   https://www.baden-airpark.de/

   IMPORTANTE:
   Los tiempos de acceso a pie son orientativos.
   No representan rutas peatonales medidas.
   Las condiciones temporales y la señalización
   prevalecen sobre esta guía.
   ===================================================== */
