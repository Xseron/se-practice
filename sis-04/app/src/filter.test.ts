import { expect, test } from 'vitest';
import { filterRooms } from './filter';
import { checkRoom } from './booking';
import type { Room } from './rooms';

// Fixed catalog for these tests only (not the page's ROOMS).
const catalog = (): Room[] => [
  { id: 's8', name: 'S8', capacity: 8, equipment: ['whiteboard'], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'm12', name: 'M12', capacity: 12, equipment: ['projector', 'whiteboard'], blocked: false, bookings: [] },
  { id: 'l20', name: 'L20', capacity: 20, equipment: ['projector'], blocked: true, bookings: [] },
];
const ids = (rooms: Room[]) => rooms.map((r) => r.id);

test('F1: capacity must be at least the attendees (10 people -> 12 and 20 seats)', () => {
  expect(ids(filterRooms(catalog(), { attendees: 10, equipment: [] }))).toEqual(['m12', 'l20']);
});
test('F1 B5: capacity exactly equal to attendees (8) includes the 8-seat room', () => {
  expect(ids(filterRooms(catalog(), { attendees: 8, equipment: [] }))).toEqual(['s8', 'm12', 'l20']);
});
test('F1 B6: capacity one below attendees (9) excludes the 8-seat room', () => {
  expect(ids(filterRooms(catalog(), { attendees: 9, equipment: [] }))).toEqual(['m12', 'l20']);
});
test('F2: the room must have ALL selected items (projector + whiteboard -> only M12)', () => {
  expect(ids(filterRooms(catalog(), { attendees: 1, equipment: ['projector', 'whiteboard'] }))).toEqual(['m12']);
});
test('F1+F2: rooms failing only one criterion are excluded (10 people + whiteboard -> only M12)', () => {
  // S8 has a whiteboard but only 8 seats; L20 has 20 seats but no whiteboard.
  expect(ids(filterRooms(catalog(), { attendees: 10, equipment: ['whiteboard'] }))).toEqual(['m12']);
});
test('F4: no room matches 50 attendees, the result is an empty list', () => {
  expect(filterRooms(catalog(), { attendees: 50, equipment: [] })).toEqual([]);
});
test('INT: filterRooms then checkRoom on the returned rooms (projector, 11:00-12:00)', () => {
  const rooms = catalog();
  const matching = filterRooms(rooms, { attendees: 10, equipment: ['projector'] });
  expect(ids(matching)).toEqual(['m12', 'l20']);
  const request = { start: 660, end: 720, now: 540 };
  expect(checkRoom(matching, 'm12', request)).toBe(true);
  expect(checkRoom(matching, 'l20', request)).toBe(false); // blocked (F3)
  expect(checkRoom(matching, 's8', request)).toBe(false); // filtered out: not in the list
});
