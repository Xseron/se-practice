# Smart Campus Availability Contract: Implementation

I can't run Node or a browser here, so **I have not executed these tests and I am not reporting any results.** The section "How to run" below lists what to run and what to check.

## Design

```
app/
  index.html          ← loads the two classic scripts (rules first)
  style.css           ← small additions for the result states
  booking-rules.js    ← deterministic rules: no DOM, no clock, no globals except one namespace
  app.js              ← presentation only: reads the form, calls the rules, renders text
tests/
  booking-rules.test.js  ← node:test suite: T1–T8, rule order, edges, SC6 messages
```

- **`booking-rules.js`** is a pure function: `checkAvailability({ start, durationMinutes, roomBlocked, now, bookings }) → { isAvailable, reasonCode, message }`.
  - It never reads `Date`, so `now` is always an input.
  - It never touches the DOM.
  - It never mutates `bookings`, and the fixed list is also frozen.
  - It works as a classic `<script>`, where it exposes `window.BookingRules`. It also works under `require()` in Node, so the browser and the tests run the same file.
- **`app.js`** only converts form values to the contract's input, then renders the output and the bookings list.
- The field names and the six codes are spelled exactly as in §3.2 and §3.3. The tests compare against string literals, not internal constants, so a renamed code makes the tests fail.

Before building, copy the Input and Expected columns of §3.5 into worksheet §6, as the lab requires. The suite below encodes the same table.

---

## `app/booking-rules.js`

```js
/*
 * Smart Campus availability rules (README §3). Deterministic and DOM-free.
 * Loaded as a classic <script> (exposes window.BookingRules) and by Node via require().
 * Fictional data only.
 */
(function (root) {
  'use strict';

  const ROOM_NAME = 'Room A-101';
  const MAX_DURATION_MINUTES = 120;
  const MINUTES_PER_DAY = 24 * 60;

  // The six reason codes, spelled exactly as in README §3.3.
  const REASON = Object.freeze({
    INVALID_TIME: 'invalid_time',
    PAST_TIME: 'past_time',
    TOO_LONG: 'too_long',
    ROOM_BLOCKED: 'room_blocked',
    OVERLAP: 'overlap',
    AVAILABLE: 'available',
  });

  // Fixed bookings (README §3.1), same day as the request. Frozen: a check can never change them.
  const BOOKINGS = Object.freeze([
    Object.freeze({ id: 'B1', start: '10:00', end: '11:00' }),
    Object.freeze({ id: 'B2', start: '14:00', end: '15:00' }),
  ]);

  const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

  /** "HH:MM" -> minutes since 00:00, or null if not a valid time. */
  function parseTime(value) {
    if (typeof value !== 'string') return null;
    const match = TIME_PATTERN.exec(value.trim());
    if (!match) return null;
    return Number(match[1]) * 60 + Number(match[2]);
  }

  /** minutes since 00:00 -> "HH:MM" (1440 -> "24:00"). */
  function formatTime(minutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  }

  /** Whole number of minutes (number or text such as "60"), or null. Sign allowed so "-5" is caught as <= 0. */
  function parseDuration(value) {
    if (typeof value === 'number') return Number.isInteger(value) ? value : null;
    if (typeof value !== 'string') return null;
    const text = value.trim();
    if (!/^[+-]?\d+$/.test(text)) return null;
    return Number(text);
  }

  /** roomBlocked accepts true/false or "yes"/"no". Anything else is a programming error, not user input. */
  function parseBlocked(value) {
    if (value === true || value === 'yes') return true;
    if (value === false || value === 'no') return false;
    throw new TypeError('roomBlocked must be true, false, "yes" or "no"');
  }

  function decision(isAvailable, reasonCode, message) {
    return Object.freeze({ isAvailable, reasonCode, message });
  }

  /**
   * Applies the rules of README §3.3 in the fixed order. The first rule that matches wins.
   * Never reads the clock, never touches the DOM, never mutates `bookings`.
   */
  function checkAvailability(request) {
    const { start, durationMinutes, roomBlocked, now, bookings = BOOKINGS } = request;
    const blocked = parseBlocked(roomBlocked);
    const nowMin = parseTime(now);
    const startMin = parseTime(start);
    const duration = parseDuration(durationMinutes);

    // Rule 1: invalid_time. Unreadable times, a duration that is not a whole number or is <= 0,
    // or an end after 24:00.
    if (nowMin === null) {
      return decision(false, REASON.INVALID_TIME, 'Enter the current time as HH:MM.');
    }
    if (startMin === null) {
      return decision(false, REASON.INVALID_TIME, 'Enter a start time as HH:MM.');
    }
    if (duration === null || duration <= 0) {
      return decision(false, REASON.INVALID_TIME,
        'Enter a duration from 1 to 120 minutes, as a whole number.');
    }
    const endMin = startMin + duration;
    if (endMin > MINUTES_PER_DAY) {
      return decision(false, REASON.INVALID_TIME,
        'A booking must end by 24:00. Choose an earlier start or a shorter duration.');
    }

    // Rule 2: past_time. The start must be strictly after now.
    if (startMin <= nowMin) {
      return decision(false, REASON.PAST_TIME,
        `Choose a start time later than now (${formatTime(nowMin)}).`);
    }

    // Rule 3: too_long.
    if (duration > MAX_DURATION_MINUTES) {
      return decision(false, REASON.TOO_LONG,
        `A booking can last at most ${MAX_DURATION_MINUTES} minutes.`);
    }

    // Rule 4: room_blocked.
    if (blocked) {
      return decision(false, REASON.ROOM_BLOCKED, `${ROOM_NAME} is blocked.`);
    }

    // Rule 5: overlap. start < booking.end and end > booking.start. Touching is not overlapping.
    for (const booking of bookings) {
      const bStart = parseTime(booking.start);
      const bEnd = parseTime(booking.end);
      if (startMin < bEnd && endMin > bStart) {
        return decision(false, REASON.OVERLAP,
          `Overlaps the existing booking ${booking.id} ${booking.start}-${booking.end}.`);
      }
    }

    // Rule 6: available.
    return decision(true, REASON.AVAILABLE,
      `${ROOM_NAME} is available ${formatTime(startMin)}-${formatTime(endMin)}.`);
  }

  const api = Object.freeze({
    ROOM_NAME, MAX_DURATION_MINUTES, REASON, BOOKINGS,
    checkAvailability, parseTime, formatTime,
  });

  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;          // Node / node:test
  } else {
    root.BookingRules = api;       // browser, classic <script>
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
```

## `app/app.js` (presentation only)

```js
/* Presentation layer: reads the form, calls BookingRules, renders text. No booking rules here. */
(function () {
  'use strict';

  const rules = window.BookingRules;
  const form = document.getElementById('check-form');
  const resultEl = document.getElementById('result');
  const bookingsEl = document.getElementById('bookings');

  function renderBookings() {
    const items = rules.BOOKINGS.map(function (b) {
      const li = document.createElement('li');
      li.textContent = b.id + ' ' + b.start + '-' + b.end;
      return li;
    });
    bookingsEl.replaceChildren.apply(bookingsEl, items);
  }

  function renderResult(result) {
    resultEl.className = 'result ' + (result.isAvailable ? 'available' : 'unavailable');
    resultEl.replaceChildren();

    const verdict = document.createElement('strong');
    verdict.textContent = result.isAvailable ? 'Available' : 'Unavailable';

    const code = document.createElement('code');
    code.textContent = result.reasonCode;

    resultEl.append(verdict, ': ' + result.message + ' ', '(', code, ')');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const result = rules.checkAvailability({
      start: document.getElementById('start').value,
      durationMinutes: document.getElementById('duration').value, // raw text: the rules validate it
      roomBlocked: document.getElementById('blocked').checked,
      now: document.getElementById('now').value,
      bookings: rules.BOOKINGS,
    });
    renderResult(result);
    renderBookings(); // re-render from data, which visibly shows nothing changed (SC5)
  });

  renderBookings();
})();
```

## `app/index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Smart Campus Room Availability</title>
  <link rel="stylesheet" href="style.css">
  <script src="booking-rules.js" defer></script>
  <script src="app.js" defer></script>
</head>
<body>
  <main class="page">
    <h1>Smart Campus Room Availability</h1>
    <p>Room A-101 (fictional). Choose a start time and a duration to check availability.</p>
    <form id="check-form">
      <label>Current time <input type="time" id="now" value="09:00"></label>
      <label>Start <input type="time" id="start" value="11:30"></label>
      <label>Duration (minutes) <input type="text" id="duration" value="60" inputmode="numeric"></label>
      <label class="inline"><input type="checkbox" id="blocked"> Room blocked</label>
      <button type="submit">Check availability</button>
    </form>
    <p id="result" class="result" aria-live="polite">Enter a request and press "Check availability".</p>
    <h2>Existing bookings</h2>
    <ul id="bookings">
      <li>B1 10:00-11:00</li>
      <li>B2 14:00-15:00</li>
    </ul>
  </main>
</body>
</html>
```

The `defer` attribute keeps both files classic scripts and runs them in order after the DOM is parsed. The static list is a fallback in case JavaScript fails. `app.js` re-renders it from `BOOKINGS`.

## `app/style.css` (append)

```css
.result { margin-top: 16px; padding: 12px; border-radius: 8px; background: #fff; border: 1px solid #d9dde5; }
.result.available { border-color: #2e7d32; background: #edf7ee; }
.result.unavailable { border-color: #c62828; background: #fdecea; }
.result code { font-size: 0.9em; }
```

---

## `tests/booking-rules.test.js`

```js
'use strict';
const { describe, test } = require('node:test');
const assert = require('node:assert/strict');
const { checkAvailability, BOOKINGS } = require('../app/booking-rules.js');

// Fixed data of README §3.1. Expected codes are string literals on purpose (contract spelling).
const EXPECTED_BOOKINGS = [
  { id: 'B1', start: '10:00', end: '11:00' },
  { id: 'B2', start: '14:00', end: '15:00' },
];

function check(overrides, bookings = BOOKINGS) {
  return checkAvailability({
    start: '11:30', durationMinutes: '60', roomBlocked: 'no', now: '09:00', bookings,
    ...overrides,
  });
}

// README §3.5, T1–T7 (Input / Expected columns).
const CASES = [
  { id: 'T1', name: 'valid free interval',                  input: { start: '11:30', durationMinutes: '60' },                     isAvailable: true,  reasonCode: 'available' },
  { id: 'T2', name: 'overlap with an existing booking',     input: { start: '10:30', durationMinutes: '60' },                     isAvailable: false, reasonCode: 'overlap' },
  { id: 'T3', name: 'blocked room',                         input: { start: '11:30', durationMinutes: '60', roomBlocked: 'yes' }, isAvailable: false, reasonCode: 'room_blocked' },
  { id: 'T4', name: 'duration = 0',                         input: { start: '11:30', durationMinutes: '0' },                      isAvailable: false, reasonCode: 'invalid_time' },
  { id: 'T5', name: 'duration = 121 minutes',               input: { start: '11:30', durationMinutes: '121' },                    isAvailable: false, reasonCode: 'too_long' },
  { id: 'T6', name: 'past start time',                      input: { start: '08:00', durationMinutes: '30' },                     isAvailable: false, reasonCode: 'past_time' },
  { id: 'T7', name: 'adjacent, non-overlapping interval',   input: { start: '13:00', durationMinutes: '60' },                     isAvailable: true,  reasonCode: 'available' },
];

describe('README §3.5 shared cases', () => {
  for (const c of CASES) {
    test(`${c.id} ${c.name}`, () => {
      const result = check(c.input);
      assert.equal(result.isAvailable, c.isAvailable);
      assert.equal(result.reasonCode, c.reasonCode);
      assert.equal(typeof result.message, 'string');
      assert.ok(result.message.length > 0);
    });
  }

  test('T8 booking data unchanged after checks (fixed, frozen list)', () => {
    for (const c of CASES) check(c.input);
    assert.deepEqual(structuredClone(BOOKINGS), EXPECTED_BOOKINGS);
  });

  test('T8 booking data unchanged after checks (mutable copy passed in)', () => {
    const mutable = structuredClone(EXPECTED_BOOKINGS);
    for (const c of CASES) check(c.input, mutable);
    assert.deepEqual(mutable, EXPECTED_BOOKINGS);
  });
});

describe('output shape (README §3.2)', () => {
  test('has exactly isAvailable, reasonCode, message', () => {
    assert.deepEqual(Object.keys(check({})).sort(), ['isAvailable', 'message', 'reasonCode']);
  });
});

describe('rule order (README §3.3)', () => {
  test('invalid_time before past_time: 08:00, 0 min', () => {
    assert.equal(check({ start: '08:00', durationMinutes: '0' }).reasonCode, 'invalid_time');
  });
  test('past_time before too_long: 08:00, 121 min', () => {
    assert.equal(check({ start: '08:00', durationMinutes: '121' }).reasonCode, 'past_time');
  });
  test('too_long before room_blocked: 11:30, 121 min, blocked', () => {
    assert.equal(check({ durationMinutes: '121', roomBlocked: 'yes' }).reasonCode, 'too_long');
  });
  test('room_blocked before overlap: 10:30, 60 min, blocked', () => {
    assert.equal(check({ start: '10:30', roomBlocked: 'yes' }).reasonCode, 'room_blocked');
  });
  test('end after 24:00 is invalid_time even when also too long: 23:30, 121 min', () => {
    assert.equal(check({ start: '23:30', durationMinutes: '121' }).reasonCode, 'invalid_time');
  });
});

describe('boundaries', () => {
  test('start equal to now is past_time', () => {
    assert.equal(check({ start: '09:00', durationMinutes: '30' }).reasonCode, 'past_time');
  });
  test('120 minutes is allowed', () => {
    assert.equal(check({ start: '11:00', durationMinutes: '120' }).reasonCode, 'available');
  });
  test('1 minute is allowed', () => {
    assert.equal(check({ durationMinutes: '1' }).reasonCode, 'available');
  });
  test('ending exactly at 24:00 is allowed', () => {
    const r = check({ start: '23:00', durationMinutes: '60' });
    assert.equal(r.reasonCode, 'available');
    assert.match(r.message, /23:00-24:00/);
  });
  test('ending at 24:01 is invalid_time', () => {
    assert.equal(check({ start: '23:01', durationMinutes: '60' }).reasonCode, 'invalid_time');
  });
  test('starting when B1 ends (11:00) does not overlap', () => {
    assert.equal(check({ start: '11:00', durationMinutes: '60' }).reasonCode, 'available');
  });
  test('ending one minute into B2 overlaps', () => {
    assert.equal(check({ start: '13:00', durationMinutes: '61' }).reasonCode, 'overlap');
  });
  test('interval containing B1 overlaps', () => {
    assert.equal(check({ start: '09:30', durationMinutes: '120' }).reasonCode, 'overlap');
  });
});

describe('invalid input gets invalid_time (SC6)', () => {
  for (const bad of ['-5', '1.5', 'abc', '', '  ', '60min']) {
    test(`duration ${JSON.stringify(bad)}`, () => {
      const r = check({ durationMinutes: bad });
      assert.equal(r.reasonCode, 'invalid_time');
      assert.equal(r.isAvailable, false);
      assert.match(r.message, /minutes/);
    });
  }
  test('empty start', () => {
    assert.equal(check({ start: '' }).reasonCode, 'invalid_time');
  });
  test('empty now', () => {
    assert.equal(check({ now: '' }).reasonCode, 'invalid_time');
  });
  test('numeric duration 60 is accepted like "60"', () => {
    assert.equal(check({ durationMinutes: 60 }).reasonCode, 'available');
  });
});

describe('messages are clear (SC5, SC6)', () => {
  test('available names the room and interval', () => {
    assert.match(check({}).message, /Room A-101 is available 11:30-12:30/);
  });
  test('T7 message shows 13:00-14:00', () => {
    assert.match(check({ start: '13:00' }).message, /13:00-14:00/);
  });
  test('overlap names the conflicting booking', () => {
    assert.match(check({ start: '10:30' }).message, /10:00-11:00/);
  });
  test('blocked names the room', () => {
    assert.match(check({ roomBlocked: 'yes' }).message, /Room A-101 is blocked/);
  });
  test('roomBlocked accepts booleans from the checkbox', () => {
    assert.equal(check({ roomBlocked: true }).reasonCode, 'room_blocked');
    assert.equal(check({ roomBlocked: false }).reasonCode, 'available');
  });
});
```

## How to run

```powershell
node --test tests/booking-rules.test.js
```

What to check in the output:
- Every test is reported as passing.
- `# fail 0` appears at the end.

If any test fails, send me the output and I'll fix the code or the test, without changing the expected values from §3.5.

To check the page manually, open `app/index.html` and enter T1–T7 by hand. After each check, the bookings list should still show exactly B1 and B2.

If your project's `package.json` contains `"type": "module"`, rename the test file to `booking-rules.test.cjs`. That keeps `require()` working, and the rules file still loads because CommonJS is detected via `module`.

## Limitations

1. **The presentation layer has no automated tests.** `app.js` has no DOM test because Node has no DOM and you have no jsdom or build step. It is kept very thin to limit risk. Verify it manually with T1–T7 in a browser.
2. **Times must be strict `HH:MM`, same day.** Values like `9:00` or `09:00:00` are rejected as `invalid_time`. Browser `<input type="time">` without a `step` attribute produces `HH:MM`, but the display format depends on the locale. Booking ends of `24:00` in the data are not supported, which the fixed data doesn't need.
3. **Some inputs map to `invalid_time` by my choice.** §3.3 only lists duration and end-after-24:00 under rule 1. I chose to treat an empty or unreadable `start` or `now` as `invalid_time` as well, because it is the closest of the six codes. Tell me if your worksheet says otherwise.
4. **Only the first overlap is reported.** It is the first in list order. This can't come up with B1 and B2, since no request of 120 minutes or less can span both.
5. **`roomBlocked` throws on unexpected values.** It throws a `TypeError` for anything other than `true`, `false`, `"yes"` or `"no"`. That is a programmer error, not user feedback, and the checkbox always supplies a boolean.
6. **Overall scope.** There is no persistence, no login, no real clock, and a single fictional room, as the contract requires. "Explain availability" from Week 11 is not included. Your existing Week 10 AC1–AC6 suite is untouched. The new tests use T1–T8 and SC naming only.