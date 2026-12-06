/*
 * Validation (README §3.3, rule 1): turns the raw form values into numbers, or returns the
 * invalid_time decision. No DOM, no clock. Loaded as a classic <script> (window.Validation)
 * and by Node via require(). Adapted from the assistant's booking-rules.js (see lab-report §4.4).
 */
(function (root) {
  'use strict';

  const MINUTES_PER_DAY = 24 * 60;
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

  /** Whole number of minutes (number or text such as "60"), or null. A sign is allowed so "-5" is caught as <= 0. */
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

  function invalid(message) {
    return { ok: false, decision: Object.freeze({ isAvailable: false, reasonCode: 'invalid_time', message }) };
  }

  /**
   * Rule 1, invalid_time: an unreadable time, a duration that is not a whole number or is <= 0,
   * or an end after 24:00. Returns { ok: true, value } or { ok: false, decision }.
   */
  function validateRequest(request) {
    const blocked = parseBlocked(request.roomBlocked);
    const nowMin = parseTime(request.now);
    const startMin = parseTime(request.start);
    const duration = parseDuration(request.durationMinutes);
    if (nowMin === null) return invalid('Enter the current time as HH:MM.');
    if (startMin === null) return invalid('Enter a start time as HH:MM.');
    if (duration === null || duration <= 0) return invalid('Enter a duration from 1 to 120 minutes, as a whole number.');
    const endMin = startMin + duration;
    if (endMin > MINUTES_PER_DAY) return invalid('A booking must end by 24:00. Choose an earlier start or a shorter duration.');
    return { ok: true, value: { nowMin, startMin, endMin, duration, blocked } };
  }

  const api = Object.freeze({ validateRequest, parseTime, formatTime, parseDuration });
  if (typeof module === 'object' && module && module.exports) module.exports = api;
  else root.Validation = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
