
import type { Status, TripDay } from '../../types/travel';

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

export const day13: TripDay = {
  day: '13',

  date: 'Domingo · 13 diciembre',

  fullDate: '2026-12-13',

  title: 'Hasta pronto, Navidad',

  tagline:
    'De los pueblos de cuento al amanecer en Sevilla. Regresamos a casa con una maleta llena de recuerdos.',

  drive:
    'Baden-Baden → Rastatt → Aeropuerto Karlsruhe/Baden-Baden (FKB). Recorrido provisional sujeto al lugar de descanso definitivo.',

  accommodation:
    'Sin alojamiento contratado para esta última noche. Pendiente de resolver un lugar seguro y climatizado donde descansar antes del vuelo.',

  weatherPlan:
    'Consultar la previsión meteorológica y el estado de las carreteras. Adelantar el traslado al aeropuerto si hay hielo, nieve o niebla.',

  trimPlan:
    'Priorizar el descanso del conductor, el repostaje, la devolución del vehículo y la llegada al aeropuerto con suficiente antelación.',

  towns: [],

  activities: [
    activity(
      '00:30',
      'Despedida de Baden-Baden',
      'Leo’s · Baden-Baden',
      '30 min de traslado estimados',
      'previsto',
      1,
      'Finalizar nuestra cena de despedida y dirigirnos hacia Rastatt si se mantiene esta alternativa.',
    ),

    activity(
      '01:00–02:00',
      'Última pausa de la noche',
      'McDonald’s Rastatt · McCafé',
      '1 h',
      'previsto',
      2,
      'Opción provisional para tomar algo caliente, utilizar los aseos y descansar en el interior. Confirmar el horario del salón.',
    ),

    activity(
      '02:00–03:15',
      'Descanso antes del vuelo',
      'Ubicación pendiente',
      '1 h 15 min',
      'pendiente',
      1,
      'Localizar un establecimiento climatizado abierto durante la madrugada. No considerar el descanso en el coche como sustituto de un descanso adecuado ni conducir con fatiga.',
    ),

    activity(
      '03:15–03:45',
      'Traslado hacia el aeropuerto',
      'Rastatt → FKB',
      '30 min estimados',
      'previsto',
      1,
      'Horario orientativo. Adaptar la salida al lugar definitivo de descanso y a las condiciones de circulación.',
    ),

    activity(
      'Antes de las 04:00',
      'Repostaje y devolución del coche',
      'SIXT · Baden-Airpark',
      'Según procedimiento',
      'pendiente',
      1,
      'Preferiblemente repostar antes del último descanso. Fotografiar el vehículo, comprobar el maletero y confirmar el procedimiento de entrega de llaves fuera de horario.',
    ),

    activity(
      '04:00',
      'Entrada en la terminal',
      'Aeropuerto Karlsruhe/Baden-Baden',
      '2 h de margen aproximado',
      'pendiente',
      1,
      'Confirmar la apertura de la terminal. Tener preparadas las tarjetas de embarque, documentación y equipaje.',
    ),

    activity(
      '04:00–05:35',
      'Controles y embarque',
      'Terminal FKB',
      'Horario orientativo',
      'previsto',
      1,
      'Pasar el control de seguridad y localizar la puerta de embarque. Consultar el horario indicado por Ryanair.',
    ),

    activity(
      '06:05–08:45',
      'Vuelo de regreso a Sevilla',
      'Ryanair · FR1214',
      '2 h 40 min',
      'confirmado',
      1,
      'Último trayecto de nuestra aventura navideña.',
    ),

    activity(
      '08:45',
      '¡De vuelta en casa!',
      'Aeropuerto de Sevilla',
      '—',
      'previsto',
      1,
      'Fin de nuestro viaje por Alsacia y la Selva Negra.',
    ),
  ],
};
