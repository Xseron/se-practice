// The booking decision, extracted from checkAvailability() in checker.js (Week 06) without
// changing any condition. Pure: reads its arguments, never changes them.
// start, end, now: minutes after midnight on the same day (600 = 10:00, 1440 = 24:00).
// bookings: the selected room's existing bookings, e.g. [{ start: 600, end: 660 }].
// Returns true (Available) or false (Unavailable).

const MAX_DURATION = 120;
const DAY_END = 1440;

function isInt(n) {
  return typeof n === "number" && Number.isInteger(n);
}

export function canBook({ start, end, now, blocked, bookings }) {
  if (!isInt(start) || !isInt(end) || !isInt(now)) return false;
  // AC1: 0 <= start < end <= 1440 and start after current time
  if (start < 0 || end > DAY_END) return false;
  if (start >= end) return false;
  if (start <= now) return false;
  // AC2: max 120 minutes
  if (end - start > MAX_DURATION) return false;
  // AC3: blocked room
  if (blocked) return false;
  // AC4: overlap (half-open intervals, so touching endpoints are fine)
  for (const b of bookings) {
    if (start < b.end && b.start < end) return false;
  }
  return true;
}
