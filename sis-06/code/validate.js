// validate.js - input validation (rules R1-R10 of report.md 2.3).
// Pure functions: no DOM, no storage. Returns the first failing rule's message.

export const TOPICS = ['Web development', 'Backend', 'Security', 'Other'];
export const OPEN_MIN = 10 * 60;   // 10:00
export const CLOSE_MIN = 19 * 60;  // 19:00
export const DURATIONS = [30, 60];

export const MESSAGES = {
  name: 'Enter your name (2-60 characters).',
  email: 'Enter a valid e-mail address.',
  topic: 'Choose a topic from the list.',
  date: 'Enter a valid date.',
  past: 'The date is in the past.',
  weekday: 'Choose a weekday (Monday-Friday).',
  minutes: 'Start on the hour or half hour (:00 or :30).',
  open: 'Consultations start at 10:00 or later.',
  close: 'The consultation must end by 19:00.',
  duration: 'Choose 30 or 60 minutes.',
  taken: 'This time is already taken.',
  save: 'Could not save the request. Try again later.',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;

// "YYYY-MM-DD" -> day of week (0 = Sunday) or null if not a real date.
function weekdayOf(date) {
  const m = DATE_RE.exec(date);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  return dt.getUTCDay();
}

// "HH:MM" -> minutes after midnight, or null.
export function toMinutes(time) {
  const m = TIME_RE.exec(time);
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

// raw: { name, email, topic, date, start, duration }, today: "YYYY-MM-DD".
// -> { ok: true, value } or { ok: false, error }
export function validate(raw, today) {
  const name = String(raw.name ?? '').trim();
  const email = String(raw.email ?? '').trim();
  const topic = String(raw.topic ?? '');
  const date = String(raw.date ?? '');
  const start = String(raw.start ?? '');
  const duration = Number(raw.duration);

  if (name.length < 2 || name.length > 60) return { ok: false, error: MESSAGES.name };
  if (email.length > 100 || !EMAIL_RE.test(email)) return { ok: false, error: MESSAGES.email };
  if (!TOPICS.includes(topic)) return { ok: false, error: MESSAGES.topic };

  const day = weekdayOf(date);
  if (day === null) return { ok: false, error: MESSAGES.date };
  if (date < today) return { ok: false, error: MESSAGES.past };
  if (day === 0 || day === 6) return { ok: false, error: MESSAGES.weekday };

  const startMin = toMinutes(start);
  if (startMin === null || startMin % 30 !== 0) return { ok: false, error: MESSAGES.minutes };
  if (startMin < OPEN_MIN) return { ok: false, error: MESSAGES.open };
  if (!DURATIONS.includes(duration)) return { ok: false, error: MESSAGES.duration };
  if (startMin + duration > CLOSE_MIN) return { ok: false, error: MESSAGES.close };

  return { ok: true, value: { name, email, topic, date, start, startMin, duration } };
}
