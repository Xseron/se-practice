// booking.ts - the availability rules (AC1-AC5). No React, no room data.

export type Interval = { start: number; end: number };

export const MAX_DURATION = 120; // AC2, minutes
export const DAY_END = 1440; // 24:00

// start, end, now: minutes after midnight on the same day (600 = 10:00).
// Returns true (Available) or false (Unavailable). Reads its inputs, never changes them (AC5).
export function canBook({ start, end, now, blocked, bookings }: {
  start: number; end: number; now: number; blocked: boolean; bookings: Interval[];
}): boolean {
  if (!(0 <= start && start < end && end <= DAY_END)) return false; // AC1
  if (!(start > now)) return false; // AC1: not in the past, not "now"
  if (end - start > MAX_DURATION) return false; // AC2
  if (blocked) return false; // AC3
  for (const b of bookings) {
    if (start < b.end && end > b.start) return false; // AC4: strict, touching is allowed
  }
  return true;
}

// Finds the chosen room and decides with THAT room's blocked flag and bookings (F3, F5).
// An unknown id is not available. Changes nothing (AC5).
export function checkRoom(
  rooms: { id: string; blocked: boolean; bookings: Interval[] }[],
  roomId: string,
  request: { start: number; end: number; now: number },
): boolean {
  const room = rooms.find((r) => r.id === roomId);
  if (!room) return false;
  return canBook({ ...request, blocked: room.blocked, bookings: room.bookings });
}

