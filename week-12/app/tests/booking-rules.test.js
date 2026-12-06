'use strict';
const { describe, test } = require('node:test');
const assert = require('node:assert/strict');
const { checkAvailability, BOOKINGS } = require('../availability.js');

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
