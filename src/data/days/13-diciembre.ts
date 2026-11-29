import type { TripDay, Status } from '../../types/travel';

const activity = (time: string, title: string, place: string, duration: string, status: Status = 'previsto', priority: 1 | 2 | 3 = 1, note?: string) => ({ time, title, place, duration, status, priority, note });

export const day13: TripDay = {day:'13',date:'Domingo · 13 diciembre',title:'Regreso a casa',tagline:'La última puerta se cierra entre la madrugada y los recuerdos.',drive:'Sinzheim → Karlsruhe/Baden-Baden',accommodation:'—',weatherPlan:'Adelantar salida si hay condiciones adversas; confirmar apertura de terminal y devolución nocturna.',trimPlan:'No hay actividades prescindibles: equipaje, combustible y devolución primero.',towns:[],activities:[activity('03:30','Salida de Sinzheim','Alojamiento','—'),activity('Antes de 04:00','Devolución del coche','Karlsruhe/Baden-Baden','—','pendiente',1,'Confirmar buzón de llaves, repostaje y devolución fuera de horario.'),activity('04:00','Objetivo de llegada a terminal','FKB','—'),activity('06:05–08:45','Vuelo Karlsruhe/Baden-Baden → Sevilla','Ryanair FR1214','2 h 40 min','confirmado')]};

