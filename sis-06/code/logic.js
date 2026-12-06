// logic.js - core logic: overlap rule (R11), building the accepted entry, saving.
// No DOM. The store is passed in: { load(): entry[], save(entries) } (save may throw).
import { validate, MESSAGES } from './validate.js';

function pad(n) { return String(n).padStart(2, '0'); }
export function fromMinutes(min) { return pad(Math.floor(min / 60)) + ':' + pad(min % 60); }

// Half-open intervals [a1, a2) and [b1, b2) overlap when each starts before the other ends.
export function overlaps(a1, a2, b1, b2) { return a1 < b2 && b1 < a2; }

// -> { ok: true, entry } or { ok: false, error }, without saving.
export function decide(raw, accepted, today) {
  const v = validate(raw, today);
  if (!v.ok) return v;
  const { name, email, topic, date, start, startMin, duration } = v.value;
  const endMin = startMin + duration;
  const clash = accepted.some((e) => e.date === date && overlaps(startMin, endMin, e.startMin, e.endMin));
  if (clash) return { ok: false, error: MESSAGES.taken };
  return { ok: true, entry: { name, email, topic, date, start, end: fromMinutes(endMin), startMin, endMin } };
}

// Decide and, if accepted, save. -> { ok, message, entries }
export function submit(raw, store, today) {
  const accepted = store.load();
  const d = decide(raw, accepted, today);
  if (!d.ok) return { ok: false, message: d.error, entries: accepted };
  const next = [...accepted, d.entry];
  try {
    store.save(next);
  } catch {
    return { ok: false, message: MESSAGES.save, entries: accepted };
  }
  const e = d.entry;
  return { ok: true, message: `Accepted: ${e.date} ${e.start}-${e.end}, ${e.topic}`, entries: next };
}
