import { expect, test } from 'vitest';
import { checkRoom } from './booking';
import type { Room } from './rooms';

// Fixed catalog for these tests only (not the page's ROOMS).
const catalog = (): Room[] => [
  { id: 'x', name: 'X', capacity: 10, equipment: ['projector'], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'y', name: 'Y', capacity: 10, equipment: ['projector'], blocked: false, bookings: [] },
  { id: 'z', name: 'Z', capacity: 10, equipment: ['projector'], blocked: true, bookings: [] },
];
const req = { start: 630, end: 690, now: 540 };

test('F3: a blocked room is never available, even with no bookings', () => {
  expect(checkRoom(catalog(), 'z', { start: 720, end: 780, now: 540 })).toBe(false);
});
test("F5: the same request uses each room's own bookings (x busy, y free)", () => {
  const rooms = catalog();
  expect(checkRoom(rooms, 'x', req)).toBe(false);
  expect(checkRoom(rooms, 'y', req)).toBe(true);
});
test('checkRoom: an unknown room id is not available', () => {
  expect(checkRoom(catalog(), 'nope', { start: 720, end: 780, now: 540 })).toBe(false);
});
test('AC5: checkRoom does not change the catalog', () => {
  const rooms = catalog();
  const before = structuredClone(rooms);
  expect(checkRoom(rooms, 'y', req)).toBe(true);
  expect(rooms).toEqual(before);
});
