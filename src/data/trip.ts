import { day09 } from './days/09-diciembre';
import { day10 } from './days/10-diciembre';
import { day11 } from './days/11-diciembre';
import { day12 } from './days/12-diciembre';
import { day13 } from './days/13-diciembre';
import type { TripDay } from '../types/travel';

export const tripDates = { start: '2026-12-09T00:00:00', end: '2026-12-14T00:00:00' };
export const days: TripDay[] = [day09, day10, day11, day12, day13];

