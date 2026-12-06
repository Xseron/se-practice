// filter.ts - F1 (capacity) and F2 (all selected equipment). Pure, returns a new array.
import type { Room } from './rooms';

export function filterRooms(rooms: Room[], criteria: { attendees: number; equipment: string[] }): Room[] {
  return rooms.filter(
    (room) =>
      room.capacity >= criteria.attendees && // F1
      criteria.equipment.every((item) => room.equipment.includes(item)), // F2: all, not any
  );
}
