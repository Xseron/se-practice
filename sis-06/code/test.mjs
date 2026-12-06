// test.mjs - runs T1-T11 (report.md section 5) in order against logic.js. node test.mjs
import { submit } from './logic.js';

const TODAY = '2026-12-06';
let saved = [];
const memory = { load: () => saved, save: (e) => { saved = e; } };
const broken = { load: () => saved, save: () => { throw new Error('QuotaExceededError'); } };

const base = { name: 'Ana Test', email: 'ana@example.com', topic: 'Web development', date: '2027-02-15', start: '10:00', duration: 30 };
const cases = [
  ['T1', base, memory],
  ['T2', { name: 'Eve Test', email: 'eve@example.com', topic: 'Backend', date: '2027-02-15', start: '18:00', duration: 60 }, memory],
  ['T3', { name: 'Bob Test', email: 'bob@example.com', topic: 'Security', date: '2027-02-15', start: '18:30', duration: 60 }, memory],
  ['T4', { name: '', email: 'ana2@example.com', topic: 'Other', date: '2027-02-16', start: '11:00', duration: 30 }, memory],
  ['T5', { name: 'Fay Test', email: 'fay@', topic: 'Other', date: '2027-02-16', start: '11:00', duration: 30 }, memory],
  ['T6', { name: 'Cara Test', email: 'cara@example.com', topic: 'Backend', date: '2027-02-13', start: '12:00', duration: 30 }, memory],
  ['T7', base, memory],
  ['T8', { name: 'Gus Test', email: 'gus@example.com', topic: 'Security', date: '2027-02-17', start: '14:00', duration: 30 }, broken],
  ['T9', { name: 'Hal Test', email: 'hal@example.com', topic: 'Backend', date: '2026-01-05', start: '12:00', duration: 30 }, memory],
  ['T10', { name: 'Ivy Test', email: 'ivy@example.com', topic: 'Other', date: '2027-02-16', start: '09:30', duration: 30 }, memory],
  ['T11', { name: 'Dan Test', email: 'dan@example.com', topic: 'Other', date: '2027-02-15', start: '10:00', duration: 60 }, memory],
];

for (const [id, input, store] of cases) {
  const out = submit(input, store, TODAY);
  console.log(`${id}: ${out.message} | entries: ${saved.length}`);
}
