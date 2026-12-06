/*
 * Availability calculation (README §3.3, rules 2-6) on validated input. Deterministic: never reads
 * the clock, never touches the DOM, never changes `bookings`. Loaded as a classic <script>
 * (window.BookingRules) and by Node via require(). Adapted from the assistant's booking-rules.js.
 */
(function (root) {
  'use strict';

  const Validation = (typeof module === 'object' && module && module.exports)
    ? require('./validation.js') : root.Validation;

  const ROOM_NAME = 'Room A-101';
  const MAX_DURATION_MINUTES = 120;

  // The six reason codes, spelled exactly as in README §3.3.
  const REASON = Object.freeze({
    INVALID_TIME: 'invalid_time',
    PAST_TIME: 'past_time',
    TOO_LONG: 'too_long',
    ROOM_BLOCKED: 'room_blocked',
    OVERLAP: 'overlap',
    AVAILABLE: 'available',
  });

  // Fixed fictional bookings (README §3.1), same day as the request. Frozen: a check cannot change them.
  const BOOKINGS = Object.freeze([
    Object.freeze({ id: 'B1', start: '10:00', end: '11:00' }),
    Object.freeze({ id: 'B2', start: '14:00', end: '15:00' }),
  ]);

  function decision(isAvailable, reasonCode, message) {
    return Object.freeze({ isAvailable, reasonCode, message });
  }

  /** Applies the rules in the fixed order; the first rule that matches wins. */
  function checkAvailability(request) {
    const bookings = request.bookings || BOOKINGS;
    const checked = Validation.validateRequest(request);              // rule 1: invalid_time
    if (!checked.ok) return checked.decision;
    const { nowMin, startMin, endMin, duration, blocked } = checked.value;
    const fmt = Validation.formatTime;

    if (startMin <= nowMin) {                                          // rule 2
      return decision(false, REASON.PAST_TIME, `Choose a start time later than now (${fmt(nowMin)}).`);
    }
    if (duration > MAX_DURATION_MINUTES) {                             // rule 3
      return decision(false, REASON.TOO_LONG, `A booking can last at most ${MAX_DURATION_MINUTES} minutes.`);
    }
    if (blocked) {                                                     // rule 4
      return decision(false, REASON.ROOM_BLOCKED, `${ROOM_NAME} is blocked.`);
    }
    for (const booking of bookings) {                                  // rule 5: touching is not overlapping
      const bStart = Validation.parseTime(booking.start);
      const bEnd = Validation.parseTime(booking.end);
      if (startMin < bEnd && endMin > bStart) {
        return decision(false, REASON.OVERLAP, `Overlaps the existing booking ${booking.id} ${booking.start}-${booking.end}.`);
      }
    }
    return decision(true, REASON.AVAILABLE, `${ROOM_NAME} is available ${fmt(startMin)}-${fmt(endMin)}.`);   // rule 6
  }

  const api = Object.freeze({ ROOM_NAME, MAX_DURATION_MINUTES, REASON, BOOKINGS, checkAvailability });
  if (typeof module === 'object' && module && module.exports) module.exports = api;
  else root.BookingRules = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
