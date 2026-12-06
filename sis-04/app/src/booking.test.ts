import { describe, expect, test } from 'vitest';
import { canBook } from './booking';

// Fixed fixture, fresh per test: now 09:00, one booking 10:00-11:00, room not blocked.
const base = () => ({ now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });

describe('canBook - AC1-AC5 regression and boundaries', () => {
  test('AC1: start equal to end (720-720) is rejected', () => {
    expect(canBook({ ...base(), start: 720, end: 720 })).toBe(false);
  });
  test('AC1: reversed interval (750-720) is rejected', () => {
    expect(canBook({ ...base(), start: 750, end: 720 })).toBe(false);
  });
  test('AC1: a request starting before now (480-510, now 540) is rejected', () => {
    expect(canBook({ ...base(), start: 480, end: 510 })).toBe(false);
  });
  test('AC1: a request starting exactly now (540-570) is rejected', () => {
    expect(canBook({ ...base(), start: 540, end: 570 })).toBe(false);
  });
  test('AC1: a request starting one minute after now (541-571) is available', () => {
    expect(canBook({ ...base(), start: 541, end: 571 })).toBe(true);
  });
  test('AC1: ending at 24:00 (1380-1440) is available', () => {
    expect(canBook({ ...base(), start: 1380, end: 1440 })).toBe(true);
  });
  test('AC2 B1: exactly 120 minutes (720-840) is available', () => {
    expect(canBook({ ...base(), start: 720, end: 840 })).toBe(true);
  });
  test('AC2 B2: 121 minutes (720-841) is rejected', () => {
    expect(canBook({ ...base(), start: 720, end: 841 })).toBe(false);
  });
  test('AC3: a blocked room is rejected even when free (660-720)', () => {
    expect(canBook({ ...base(), blocked: true, start: 660, end: 720 })).toBe(false);
  });
  test('AC4 B3: touching the booking after it ends (660-720) is available', () => {
    expect(canBook({ ...base(), start: 660, end: 720 })).toBe(true);
  });
  test('AC4: touching the booking before it starts (570-600) is available', () => {
    expect(canBook({ ...base(), start: 570, end: 600 })).toBe(true);
  });
  test('AC4 B4: a partial overlap (630-690) is rejected', () => {
    expect(canBook({ ...base(), start: 630, end: 690 })).toBe(false);
  });
  test('AC4: a request containing the booking (570-690) is rejected', () => {
    expect(canBook({ ...base(), start: 570, end: 690 })).toBe(false);
  });
  test('AC4: the same interval as the booking (600-660) is rejected', () => {
    expect(canBook({ ...base(), start: 600, end: 660 })).toBe(false);
  });
  test('AC4: with two bookings, overlapping only the second (750-800) is rejected', () => {
    const bookings = [{ start: 600, end: 660 }, { start: 720, end: 780 }];
    expect(canBook({ ...base(), bookings, start: 750, end: 800 })).toBe(false);
  });
  test('AC5: an Unavailable check (630-690) leaves the bookings unchanged', () => {
    const input = base();
    const before = structuredClone(input.bookings);
    expect(canBook({ ...input, start: 630, end: 690 })).toBe(false);
    expect(input.bookings).toEqual(before);
  });
  test('AC5: an Available check leaves the bookings unchanged', () => {
    const input = base();
    const before = structuredClone(input.bookings);
    expect(canBook({ ...input, start: 660, end: 720 })).toBe(true);
    expect(input.bookings).toEqual(before);
  });
});
