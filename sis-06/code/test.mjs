// test.mjs - runs T1-T11 (report.md section 5) in order against logic.js. node test.mjs
import { submit } from './logic.js';

const TODAY = '2026-12-06';
let saved = [];
const memory = { load: () => saved, save: (e) => { saved = e; } };
const broken = { load: () => saved, save: () => { throw new Error('QuotaExceededError'); } };

const base = { name: 'Ana Test', email: 'ana@example.com', topic: 'Web development', date: '2027-02-15', start: '10:00', duration: 30 };
const cases = [
  ['T1', base, memory, 'Accepted: 2027-02-15 10:00-10:30, Web development', 1],
  ['T2', { name: 'Eve Test', email: 'eve@example.com', topic: 'Backend', date: '2027-02-15', start: '18:00', duration: 60 }, memory, 'Accepted: 2027-02-15 18:00-19:00, Backend', 2],
  ['T3', { name: 'Bob Test', email: 'bob@example.com', topic: 'Security', date: '2027-02-15', start: '18:30', duration: 60 }, memory, 'The consultation must end by 19:00.', 2],
  ['T4', { name: '', email: 'ana2@example.com', topic: 'Other', date: '2027-02-16', start: '11:00', duration: 30 }, memory, 'Enter your name (2-60 characters).', 2],
  ['T5', { name: 'Fay Test', email: 'fay@', topic: 'Other', date: '2027-02-16', start: '11:00', duration: 30 }, memory, 'Enter a valid e-mail address.', 2],
  ['T6', { name: 'Cara Test', email: 'cara@example.com', topic: 'Backend', date: '2027-02-13', start: '12:00', duration: 30 }, memory, 'Choose a weekday (Monday-Friday).', 2],
  ['T7', base, memory, 'This time is already taken.', 2],
  ['T8', { name: 'Gus Test', email: 'gus@example.com', topic: 'Security', date: '2027-02-17', start: '14:00', duration: 30 }, broken, 'Could not save the request. Try again later.', 2],
  ['T9', { name: 'Hal Test', email: 'hal@example.com', topic: 'Backend', date: '2026-01-05', start: '12:00', duration: 30 }, memory, 'The date is in the past.', 2],
  ['T10', { name: 'Ivy Test', email: 'ivy@example.com', topic: 'Other', date: '2027-02-16', start: '09:30', duration: 30 }, memory, 'Consultations start at 10:00 or later.', 2],
  ['T11', { name: 'Dan Test', email: 'dan@example.com', topic: 'Other', date: '2027-02-15', start: '10:00', duration: 60 }, memory, 'This time is already taken.', 2],
];

// Each case: [id, input, store, expected message, expected number of saved entries afterwards].
// The cases share one store and must run in order (T7 and T11 depend on T1), as in report.md.
let failed = 0;
for (const [id, input, store, message, count] of cases) {
  const out = submit(input, store, TODAY);
  const ok = out.message === message && saved.length === count;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${id}: ${out.message} | entries: ${saved.length}` +
    (ok ? '' : `   (expected: ${message} | entries: ${count})`));
}
console.log(`${cases.length - failed}/${cases.length} passed`);
process.exit(failed ? 1 : 0);
