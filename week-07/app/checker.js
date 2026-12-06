// Pure availability logic. No DOM access, no mutation of inputs.
// Times are minutes since midnight (0–1440).

const MAX_DURATION = 120;
const DAY_END = 1440;

function isInt(n) {
  return typeof n === "number" && Number.isInteger(n);
}

/**
 * @param {{roomId:string,start:number,end:number,now:number}} request
 * @param {{rooms:Array, bookings:Array}} data
 * @returns {{available:boolean, reasons:string[]}}
 */
function checkAvailability(request, data) {
  const { roomId, start, end, now } = request;
  const reasons = [];

  if (!isInt(start) || !isInt(end) || !isInt(now)) {
    return { available: false, reasons: ["Start, end and current time must be whole numbers of minutes."] };
  }

  // AC1: 0 ≤ start < end ≤ 1440 and start after current time
  if (start < 0 || end > DAY_END) {
    reasons.push(`Times must be within 0–${DAY_END} minutes.`);
  }
  if (start >= end) {
    reasons.push("Start must be before end.");
  }
  if (start <= now) {
    reasons.push("Start must be after the current time.");
  }

  // AC2: max 120 minutes
  if (end - start > MAX_DURATION) {
    reasons.push(`Booking is ${end - start} min; the maximum is ${MAX_DURATION} min.`);
  }

  // AC3: blocked room
  const room = data.rooms.find((r) => r.id === roomId);
  if (!room) {
    reasons.push("Unknown room.");
  } else if (room.blocked) {
    reasons.push(`${room.name} is blocked${room.blockReason ? ` (${room.blockReason})` : ""}.`);
  }

  // AC4: overlap (half-open intervals, so touching endpoints are fine)
  const clashes = data.bookings.filter(
    (b) => b.roomId === roomId && start < b.end && b.start < end
  );
  for (const b of clashes) {
    reasons.push(`Overlaps existing booking "${b.title}" (${fmt(b.start)}–${fmt(b.end)}).`);
  }

  return { available: reasons.length === 0, reasons };
}

function fmt(min) {
  const h = String(Math.floor(min / 60)).padStart(2, "0");
  const m = String(min % 60).padStart(2, "0");
  return `${h}:${m}`;
}

if (typeof module !== "undefined") {
  module.exports = { checkAvailability, fmt, MAX_DURATION, DAY_END };
}
