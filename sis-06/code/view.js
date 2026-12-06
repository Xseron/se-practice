// view.js - user-facing output: reads the form, shows the result and the list.
// All text goes through textContent, never innerHTML.
import { submit, normalize } from './logic.js';
import { TOPICS, MESSAGES } from './validate.js';

const KEY = 'consultation-requests';

const store = {
  // Throws if the saved data is not valid JSON; logic.normalize checks the rest.
  load() { return JSON.parse(localStorage.getItem(KEY) || '[]'); },
  save(entries) { localStorage.setItem(KEY, JSON.stringify(entries)); },
};

// Today's date in Almaty as "YYYY-MM-DD".
function todayAlmaty() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Almaty' }).format(new Date());
}

const form = document.getElementById('request');
const result = document.getElementById('result');
const list = document.getElementById('accepted');
const topic = form.elements.topic;

for (const t of TOPICS) topic.append(new Option(t, t));

function renderList(entries) {
  list.replaceChildren();
  const sorted = [...entries].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  for (const e of sorted) {
    const li = document.createElement('li');
    li.textContent = `${e.date} ${e.start}-${e.end} - ${e.topic} (${e.name})`;
    list.append(li);
  }
  document.getElementById('empty').hidden = entries.length > 0;
}

form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const f = form.elements;
  const out = submit({
    name: f.name.value, email: f.email.value, topic: f.topic.value,
    date: f.date.value, start: f.start.value, duration: f.duration.value,
  }, store, todayAlmaty());
  result.textContent = out.message;
  result.className = out.ok ? 'ok' : 'error';
  renderList(out.entries);
});

try {
  renderList(normalize(store.load()));
} catch {
  renderList([]);
  result.textContent = MESSAGES.save;
  result.className = 'error';
}
