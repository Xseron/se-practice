// rooms.ts - data only: the fictional room catalog.
import type { Interval } from './booking';

export type Room = {
  id: string;
  name: string;
  capacity: number;
  equipment: string[];
  blocked: boolean;
  bookings: Interval[]; // minutes after midnight, 600 = 10:00
};

export const EQUIPMENT = ['projector', 'whiteboard', 'video-conf', 'computers'];

export const ROOMS: Room[] = [
  { id: 'a101', name: 'Room A-101', capacity: 8, equipment: ['whiteboard'], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b204', name: 'Room B-204', capacity: 20, equipment: ['projector', 'whiteboard'], blocked: false, bookings: [] },
  { id: 'c310', name: 'Lab C-310', capacity: 30, equipment: ['projector', 'computers'], blocked: false, bookings: [{ start: 660, end: 780 }] },
  { id: 'd012', name: 'Studio D-012', capacity: 12, equipment: ['projector', 'video-conf', 'whiteboard'], blocked: true, bookings: [] },
  { id: 'e115', name: 'Meeting E-115', capacity: 4, equipment: ['video-conf'], blocked: false, bookings: [{ start: 720, end: 750 }] },
];
