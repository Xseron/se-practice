I got stuck repeating a directory listing instead of building. I'll write the files now, in small steps.

<invoke name="Write">
<parameter name="file_path">C:\David\uni\se\se-practice\week-06\room-checker\checker.js</parameter>
<parameter name="content">// Pure availability logic. No DOM access, no mutation of inputs.
// Times are minutes since midnight (0–1440).

const MAX_DURATION = 120;
const DAY_END = 1440;

function isInt(n) {
  return typeof n === "number" && Number.isInteger(n);
}

/**
 * @param {{roomId:string,start:number,end:number,now:number}} request
 * @param {{rooms:Array, bookings:Array}} data
 * @returns {{available:boolean, reasons:string[]}}
 */
function checkAvailability(request, data) {
  const { roomId, start, end, now } = request;
  const reasons = [];

  if (!isInt(start) || !isInt(end) || !isInt(now)) {
    return { available: false, reasons: ["Start, end and current time must be whole numbers of minutes."] };
  }

  // AC1: 0 ≤ start < end ≤ 1440 and start after current time
  if (start < 0 || end > DAY_END) {
    reasons.push(`Times must be within 0–${DAY_END} minutes.`);
  }
  if (start >= end) {
    reasons.push("Start must be before end.");
  }
  if (start <= now) {
    reasons.push("Start must be after the current time.");
  }

  // AC2: max 120 minutes
  if (end - start > MAX_DURATION) {
    reasons.push(`Booking is ${end - start} min; the maximum is ${MAX_DURATION} min.`);
  }

  // AC3: blocked room
  const room = data.rooms.find((r) => r.id === roomId);
  if (!room) {
    reasons.push("Unknown room.");
  } else if (room.blocked) {
    reasons.push(`${room.name} is blocked${room.blockReason ? ` (${room.blockReason})` : ""}.`);
  }

  // AC4: overlap (half-open intervals, so touching endpoints are fine)
  const clashes = data.bookings.filter(
    (b) => b.roomId === roomId && start < b.end && b.start < end
  );
  for (const b of clashes) {
    reasons.push(`Overlaps existing booking "${b.title}" (${fmt(b.start)}–${fmt(b.end)}).`);
  }

  return { available: reasons.length === 0, reasons };
}

function fmt(min) {
  const h = String(Math.floor(min / 60)).padStart(2, "0");
  const m = String(min % 60).padStart(2, "0");
  return `${h}:${m}`;
}

if (typeof module !== "undefined") {
  module.exports = { checkAvailability, fmt, MAX_DURATION, DAY_END };
}
</parameter>
</invoke>
<invoke name="Write">
<parameter name="file_path">C:\David\uni\se\se-practice\week-06\room-checker\data.js</parameter>
<parameter name="content">// Fictional sample data. Frozen so the UI cannot change it (AC5).
const SAMPLE_DATA = Object.freeze({
  rooms: Object.freeze([
    Object.freeze({ id: "A101", name: "Room A101 (Seminar)", blocked: false }),
    Object.freeze({ id: "B204", name: "Room B204 (Lab)", blocked: false }),
    Object.freeze({ id: "C010", name: "Room C010 (Studio)", blocked: true, blockReason: "maintenance" }),
  ]),
  bookings: Object.freeze([
    Object.freeze({ roomId: "A101", start: 540, end: 600, title: "Intro to Widgets" }),
    Object.freeze({ roomId: "A101", start: 660, end: 750, title: "Study Group Zeta" }),
    Object.freeze({ roomId: "B204", start: 600, end: 720, title: "Robotics Lab" }),
    Object.freeze({ roomId: "B204", start: 900, end: 960, title: "Club Meetup" }),
  ]),
});

if (typeof module !== "undefined") module.exports = { SAMPLE_DATA };
</parameter>
</invoke>
 Write calls queued; continuing with the UI.

<invoke name="Write">
<parameter name="file_path">C:\David\uni\se\se-practice\week-06\room-checker\index.html</parameter>
<parameter name="content"><!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Smart Campus Room Availability Checker</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <main class="container">
    <h1>Room Availability Checker</h1>
    <p class="hint">Times are in minutes since midnight (0–1440). Example: 600 = 10:00.</p>

    <div class="layout">
      <form id="check-form" novalidate>
        <label for="room">Room</label>
        <select id="room" required></select>

        <label for="now">Current time (min)</label>
        <input id="now" type="number" inputmode="numeric" min="0" max="1440" step="1" value="480" required />
        <small class="time-preview" data-for="now"></small>

        <div class="row">
          <div>
            <label for="start">Start (min)</label>
            <input id="start" type="number" inputmode="numeric" min="0" max="1440" step="1" required />
            <small class="time-preview" data-for="start"></small>
          </div>
          <div>
            <label for="end">End (min)</label>
            <input id="end" type="number" inputmode="numeric" min="0" max="1440" step="1" required />
            <small class="time-preview" data-for="end"></small>
          </div>
        </div>

        <p id="field-error" class="field-error" role="alert" hidden></p>
        <button type="submit">Check availability</button>
      </form>

      <section aria-labelledby="bookings-h">
        <h2 id="bookings-h">Existing bookings</h2>
        <ul id="bookings" class="bookings"></ul>
      </section>
    </div>

    <section id="result" class="result" aria-live="polite" hidden>
      <p id="decision" class="decision"></p>
      <ul id="reasons"></ul>
    </section>
  </main>

  <script src="data.js"></script>
  <script src="checker.js"></script>
  <script src="app.js"></script>
</body>
</html>
</parameter>
</invoke>
<invoke name="Write">
<parameter name="file_path">C:\David\uni\se\se-practice\week-06\room-checker\styles.css</parameter>
<parameter name="content">* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #f4f6f8;
  color: #1d2329;
  line-height: 1.4;
}
.container { max-width: 960px; margin: 0 auto; padding: 1rem; }
h1 { font-size: 1.6rem; margin: .5rem 0; }
h2 { font-size: 1.1rem; margin-top: 0; }
.hint { color: #55606b; margin-top: 0; }

.layout { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
form, .layout > section, .result {
  background: #fff; border-radius: 8px; padding: 1rem;
  box-shadow: 0 1px 3px rgba(0,0,0,.08);
}
label { display: block; font-weight: 600; margin-top: .75rem; }
input, select, button { font: inherit; width: 100%; padding: .6rem; margin-top: .25rem; border-radius: 6px; border: 1px solid #b8c1ca; }
input[aria-invalid="true"] { border-color: #c0392b; outline-color: #c0392b; }
.row { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem; }
.time-preview { color: #55606b; }
button { margin-top: 1rem; background: #1f6feb; color: #fff; border: none; cursor: pointer; font-weight: 600; }
button:hover { background: #1658c0; }
.field-error { color: #c0392b; margin: .75rem 0 0; }

.bookings { list-style: none; padding: 0; margin: 0; }
.bookings li { padding: .4rem 0; border-bottom: 1px solid #eef0f2; }
.bookings .blocked { color: #c0392b; font-weight: 600; }

.result { margin-top: 1rem; border-left: 6px solid; }
.result.ok { border-color: #1e8e3e; }
.result.no { border-color: #c0392b; }
.decision { font-size: 1.4rem; font-weight: 700; margin: 0; }
.result.ok .decision { color: #1e8e3e; }
.result.no .decision { color: #c0392b; }

@media (max-width: 640px) {
  .layout, .row { grid-template-columns: 1fr; }
  h1 { font-size: 1.3rem; }
}
</parameter>
</invoke>


<invoke name="Write">
<parameter name="file_path">C:\David\uni\se\se-practice\week-06\room-checker\app.js</parameter>
<parameter name="content">// UI wiring. Reads SAMPLE_DATA but never modifies it.
(function () {
  const $ = (id) => document.getElementById(id);
  const form = $("check-form");
  const roomSel = $("room");
  const fields = ["now", "start", "end"].map($);

  // Populate rooms
  for (const r of SAMPLE_DATA.rooms) {
    const opt = document.createElement("option");
    opt.value = r.id;
    opt.textContent = r.name + (r.blocked ? " — blocked" : "");
    roomSel.appendChild(opt);
  }

  function renderBookings() {
    const list = $("bookings");
    list.innerHTML = "";
    const room = SAMPLE_DATA.rooms.find((r) => r.id === roomSel.value);
    if (room && room.blocked) {
      const li = document.createElement("li");
      li.className = "blocked";
      li.textContent = `Room blocked (${room.blockReason || "unavailable"})`;
      list.appendChild(li);
    }
    const items = SAMPLE_DATA.bookings.filter((b) => b.roomId === roomSel.value);
    if (items.length === 0) {
      const li = document.createElement("li");
      li.textContent = "No bookings.";
      list.appendChild(li);
    }
    for (const b of items) {
      const li = document.createElement("li");
      li.textContent = `${fmt(b.start)}–${fmt(b.end)} (${b.start}–${b.end})  ${b.title}`;
      list.appendChild(li);
    }
  }

  function updatePreview(input) {
    const el = document.querySelector(`.time-preview[data-for="${input.id}"]`);
    const v = Number(input.value);
    el.textContent = input.value !== "" && Number.isInteger(v) && v >= 0 && v <= 1440 ? `= ${fmt(v)}` : "";
  }

  // Basic field validation: present and whole number. Rule checks happen in checker.js.
  function readFields() {
    const errors = [];
    const values = {};
    for (const input of fields) {
      const label = form.querySelector(`label[for="${input.id}"]`).textContent;
      const raw = input.value.trim();
      const n = Number(raw);
      const bad = raw === "" || !Number.isInteger(n);
      input.setAttribute("aria-invalid", bad ? "true" : "false");
      if (raw === "") errors.push(`${label} is required.`);
      else if (!Number.isInteger(n)) errors.push(`${label} must be a whole number.`);
      values[input.id] = n;
    }
    return { errors, values };
  }

  function showResult(result) {
    const box = $("result");
    box.hidden = false;
    box.className = "result " + (result.available ? "ok" : "no");
    $("decision").textContent = result.available ? "✔ Available" : "✖ Unavailable";
    const ul = $("reasons");
    ul.innerHTML = "";
    for (const r of result.reasons) {
      const li = document.createElement("li");
      li.textContent = r;
      ul.appendChild(li);
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const errEl = $("field-error");
    const { errors, values } = readFields();
    if (errors.length) {
      errEl.textContent = errors.join(" ");
      errEl.hidden = false;
      $("result").hidden = true;
      return;
    }
    errEl.hidden = true;
    showResult(checkAvailability({ roomId: roomSel.value, ...values }, SAMPLE_DATA));
  });

  roomSel.addEventListener("change", () => { renderBookings(); $("result").hidden = true; });
  fields.forEach((f) => { f.addEventListener("input", () => updatePreview(f)); updatePreview(f); });
  renderBookings();
})();
</parameter>
</invoke>
<invoke name="Write">
<parameter name="file_path">C:\David\uni\se\se-practice\week-06\room-checker\checker.test.js</parameter>
<parameter name="content">// Run: node room-checker/checker.test.js
const assert = require("assert");
const { checkAvailability } = require("./checker");
const { SAMPLE_DATA } = require("./data");

const snapshot = JSON.stringify(SAMPLE_DATA);
const check = (roomId, start, end, now = 480) =>
  checkAvailability({ roomId, start, end, now }, SAMPLE_DATA).available;

const cases = [
  ["AC1 valid interval", check("A101", 600, 660), true],
  ["AC1 start == end", check("A101", 800, 800), false],
  ["AC1 start > end", check("A101", 820, 800), false],
  ["AC1 negative start", check("A101", -10, 30, -20), false],
  ["AC1 end > 1440", check("A101", 1400, 1441), false],
  ["AC1 end == 1440 ok", check("A101", 1380, 1440), true],
  ["AC1 start == now", check("A101", 800, 820, 800), false],
  ["AC1 start before now", check("A101", 790, 820, 800), false],
  ["AC2 exactly 120 ok", check("A101", 780, 900), true],
  ["AC2 121 min", check("A101", 780, 901), false],
  ["AC3 blocked room", check("C010", 600, 660), false],
  ["AC4 overlap", check("A101", 570, 630), false],
  ["AC4 contained", check("A101", 680, 700), false],
  ["AC4 enclosing", check("B204", 590, 710), false],
  ["AC4 touch end", check("A101", 600, 660), true],
  ["AC4 touch start", check("A101", 750, 800), true],
  ["AC4 other room no clash", check("B204", 540, 600), true],
  ["Non-integer", checkAvailability({ roomId: "A101", start: 600.5, end: 660, now: 480 }, SAMPLE_DATA).available, false],
];

let failed = 0;
for (const [name, got, want] of cases) {
  const ok = got === want;
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
}
assert.strictEqual(JSON.stringify(SAMPLE_DATA), snapshot, "AC5: data was modified");
console.log("PASS  AC5 data unchanged");
if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log("All tests passed.");
</parameter>
</invoke>


<invoke name="Bash">
<parameter name="command">cd "C:/David/uni/se/se-practice/week-06" && node room-checker/checker.test.js</parameter>
</invoke>