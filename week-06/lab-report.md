# Week 06 — Lab report

**Name:** David Torossyan
**Group:**
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings** — the checker and the
grader find your answers by them. Add rows to any table; never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Tool | Bolt.new |
| Exact model (as Bolt shows it, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5), in Claude Code headless mode instead of Bolt |
| Bolt project link (or `not shared`, and why) | not shared: Bolt.new was not used; there is no Bolt project. The full exchange is in `chat/` |
| Browser and version | Chromium 140 (Playwright) for the test runs and screenshots |
| If you could not use Bolt.new: the tool you used instead, and why | Claude Code v2.1.332, headless `claude -p --model claude-opus-5-5 --safe-mode --tools "" --no-session-persistence`: one fresh call per prompt, the current code pasted with each cleanup prompt. David chose to do the overdue labs with his Claude subscription instead of Bolt.new (no Bolt account, the lab is done late, on 2026-12-06) |

---

## 2. Task 1 — define before generating

**Two predictions, written BEFORE you send the first prompt.** Where do you expect v1 to go wrong?
Fill the first three columns now; fill the last one after Task 3.

| # | What I expect to go wrong | AC it concerns | Was I right? (after Task 3) |
| --- | --- | --- | --- |
| 1 | The page will use the real clock (`new Date()`) as "now" and offer no current-time input, so T6 (current time 09:00) cannot be set up | AC1 | |
| 2 | The 24:00 end of day cannot be entered with an `HH:MM` input, and the overlap check will treat touching intervals as overlapping (`<=` instead of `<`), failing T1 | AC1, AC4 | |

**The initial prompt exactly as I sent it** — the deck's prompt with AC1–AC6 pasted in place of
`[paste AC1–AC6]`, nothing else changed:

```text
Build a small responsive Smart Campus Room Availability Checker. Requirements: AC1: Accept a candidate interval only when 0 ≤ start < end ≤ 1440 and start is after the supplied current time.
AC2: Reject a booking longer than 120 minutes.
AC3: Reject the request when the selected room is blocked.
AC4: Reject any interval that overlaps an existing booking; touching endpoints are allowed.
AC5: Show a clear Available / Unavailable decision without changing the existing booking data.
AC6: The page remains usable at desktop and narrow/mobile width and gives understandable validation feedback. Use fictional sample data only. Keep the implementation simple and within one-page scope. Do not add authentication, backend services, analytics, or unrelated features. After building, briefly list the main files/components you created.
```

---

## 3. Task 2 — prototype v1

v1 export saved in `original/` and screenshot saved as `evidence/v1.png` **before** any cleanup
prompt: yes

**Bolt's list of the files/components it created, pasted unedited:**

Claude (standing in for Bolt) did not end with a list: its answer ended with a text-only "Bash" call
to run its own test, which never ran (the session had no tools). The lines that name the files, copied
from `chat/resp1_initial.md`:

```text
I got stuck repeating a directory listing instead of building. I'll write the files now, in small steps.
<parameter name="file_path">C:\David\uni\se\se-practice\week-06\room-checker\checker.js</parameter>
<parameter name="file_path">C:\David\uni\se\se-practice\week-06\room-checker\data.js</parameter>
<parameter name="file_path">C:\David\uni\se\se-practice\week-06\room-checker\index.html</parameter>
<parameter name="file_path">C:\David\uni\se\se-practice\week-06\room-checker\styles.css</parameter>
<parameter name="file_path">C:\David\uni\se\se-practice\week-06\room-checker\app.js</parameter>
<parameter name="file_path">C:\David\uni\se\se-practice\week-06\room-checker\checker.test.js</parameter>
```

The six files were copied by a script (the content between the `content` tags, unchanged) into
`original/`.

**What v1 does — one line per thing that works, or visibly does not:**

- Plain HTML/CSS/JS, no build step; opens from any static server (`index.html` + `data.js`, `checker.js`, `app.js`).
- Three fictional rooms: A101 (bookings 09:00-10:00 and 11:00-12:30), B204 (10:00-12:00, 15:00-16:00), C010 (blocked, maintenance).
- Has a **current time** input, so AC1 "supplied current time" can be set (T6 testable).
- Times are typed as **minutes after midnight** (number inputs 0-1440), with a small `= HH:MM` preview under each field.
- Shows `✔ Available` / `✖ Unavailable` with the reasons (`Start must be before end.`, `Booking is 121 min; the maximum is 120 min.`), and lists the room's existing bookings.
- Does not save anything: the data is frozen with `Object.freeze` (a double check on B204 stayed Available).
- No room has 10:00-11:00 as its only booking, so T1, T2, T8 and T9 cannot be set up.

**Repair prompt** (only if the first build did not run — the deck allows one, then the result is
v1). Leave empty if you did not need it:

```text
```

---

## 4. Task 3 — the nine cases

Base for every case unless the row says otherwise: **current time 09:00**, room **not blocked**,
the room's **only booking 10:00–11:00**. The Expected column comes from AC1–AC6 — do not change it.
Write each result exactly as **Available**, **Unavailable** or **Not testable** (the page gives you
no way to set up the case). Save each final run as `evidence/final-T<n>.png`.

v1 runs (Chromium via Playwright, 2026-12-06). v1 has no room whose only booking is 10:00-11:00.
T3-T7 do not depend on that booking, so they were run on the closest room: T3 on C010 (blocked),
T4-T7 on B204 (its bookings 10:00-12:00 and 15:00-16:00 cannot touch these intervals). T1, T2, T8
and T9 need the 10:00-11:00 booking and are Not testable on v1. Raw output:

```text
v1 [A101 660-720 now 480]: ✖ Unavailable Overlaps existing booking "Study Group Zeta" (11:00–12:30).
T3 [C010 660-720 now 540]: ✖ Unavailable Room C010 (Studio) is blocked (maintenance).
T4 [B204 720-840 now 540]: ✔ Available
T5 [B204 720-841 now 540]: ✖ Unavailable Booking is 121 min; the maximum is 120 min.
T6 [B204 540-570 now 540]: ✖ Unavailable Start must be after the current time.
T7 [B204 720-660 now 540]: ✖ Unavailable Start must be before end.
T1-closest-A101 [A101 660-720 now 540]: ✖ Unavailable Overlaps existing booking "Study Group Zeta" (11:00–12:30).
T2-closest-B204 [B204 630-690 now 540]: ✖ Unavailable Overlaps existing booking "Robotics Lab" (10:00–12:00).
T8-closest-B204 [B204 720-780 now 540 x2]: ✔ Available
```

| # | Case | What you set up and request | Expected | AC | Result on v1 | Result on final | Final screenshot |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | Touching | 11:00–12:00 | Available | AC4 | Not testable | Available | final-T1.png |
| T2 | Overlap | 10:30–11:30 | Unavailable | AC4 | Not testable | Unavailable | final-T2.png |
| T3 | Blocked | 11:00–12:00, room blocked | Unavailable | AC3 | Unavailable | Unavailable | final-T3.png |
| T4 | Exactly 2 hours | 12:00–14:00 | Available | AC2 | Available | Available | final-T4.png |
| T5 | Over 2 hours | 12:00–14:01 | Unavailable | AC2 | Unavailable | Unavailable | final-T5.png |
| T6 | Starts now | 09:00–09:30 (current time 09:00) | Unavailable | AC1 | Unavailable | Unavailable | final-T6.png |
| T7 | Reversed times | 12:00–11:00, and the page says why | Unavailable | AC1, AC6 | Unavailable | Unavailable | final-T7.png |
| T8 | Same check twice | T1, then T1 again without reloading | Available | AC5 | Not testable | Available | final-T8.png |
| T9 | Narrow screen | T1 at about 375 px wide | Available | AC6 | Not testable | Available | final-T9.png |

Final run, on `prototype/` (after both changes), Chromium through Playwright: T1, T2 and T4-T9 on room D305 (only booking 10:00-11:00), T3 on the blocked room C010, current time 540 (09:00); T8 presses Check twice; T9 at 375 x 812 px. Raw output:

```text
T1 [D305 660-720 now 540]: ✔ Available
T2 [D305 630-690 now 540]: ✖ Unavailable Overlaps existing booking "Design Review" (10:00–11:00).
T3 [C010 660-720 now 540]: ✖ Unavailable Room C010 (Studio) is blocked (maintenance).
T4 [D305 720-840 now 540]: ✔ Available
T5 [D305 720-841 now 540]: ✖ Unavailable Booking is 121 min; the maximum is 120 min.
T6 [D305 540-570 now 540]: ✖ Unavailable Start must be after the current time.
T7 [D305 720-660 now 540]: ✖ Unavailable Start must be before end.
T8 [D305 660-720 now 540 x2]: ✔ Available
T9 [D305 660-720 now 540 375px]: ✔ Available
after submit, result visible: true
after editing End to 730, result visible: false
empty Start submitted, error visible: true aria-invalid: true
after typing Start, error visible: false aria-invalid: false
```

`final-T8.png` was taken in a separate run that presses Check by mouse, then a second time with the keyboard (Enter on the focused button), so the picture shows the second press (the button's focus ring); the first screenshot of T8 was byte-identical to T1, because a repeated check changes nothing on screen:

```text
T8 [D305 660-720 now 540, Check by click then by Enter]: first ✔ Available | second ✔ Available | bookings list: 10:00–11:00 (600–660) Design Review
```

---

## 5. Issue log — cleanup targets

One row per issue you chose to act on (or deliberately not act on). At least **two**: one
functional and one usability or code-quality issue when you have them. If v1 passed every case,
log a justified cleanup that preserves behaviour. Save a screenshot of each as
`evidence/issue-<n>.png`.

| # | Issue | Evidence: steps → expected → observed | Priority | Decision |
| --- | --- | --- | --- | --- |
| 1 | Functional: no room has 10:00-11:00 as its only booking, so the AC4 touching/overlap cases and the AC5 repeat cannot be set up (T1, T2, T8, T9 Not testable) | Room A101, now 540, request 660-720 → expected (AC4, base case) Available → observed `✖ Unavailable Overlaps existing booking "Study Group Zeta" (11:00–12:30)`, because A101's second booking starts at 11:00. `evidence/issue-1.png` | High | Fix |
| 2 | Usability: times must be typed as minutes after midnight (600 = 10:00); a user thinks in HH:MM | Room B204, type 600 and 660 → expected (AC6) understandable input → observed number fields labelled `Start (min)`, `End (min)`, with only a small `= 10:00` preview. `evidence/issue-2.png` | Medium | Keep: the cleanup prompt for these inputs (§6) proposed a different cleanup, and an `HH:MM` time input stops at 23:59, so 24:00 (AC1 `end ≤ 1440`) could no longer be entered (§9.2) |
| 3 | Usability: the result and the error stay on screen after the inputs change, so the page can show a decision for times that are no longer in the fields (found by the cleanup review, §6) | Room D305, now 540, 660-720, Check → `✔ Available`; then change End to 730 → expected (AC5/AC6) no decision until Check is pressed again → observed `✔ Available` still shown beside End = 730. Same for the field error after the value is fixed. `evidence/issue-3.png` | Medium | Fix |

---

## 6. Task 4 — cleanup with focused prompts

One issue per prompt. Paste every prompt **as sent** (every `[bracketed field]` and `AC#` filled
in) and Bolt's answer, unedited.

**Functional fix prompt, as sent, and Bolt's answer:**

Sent to Claude (claude-opus-5-5, headless, no tools) instead of Bolt. The deck's fix prompt with the
brackets filled in, followed by the five files of v1, pasted in full (`chat/prompt2_fix_full.txt`):

```text
In the current prototype, selecting any room with current time 540 (09:00) and checking 660–720 (11:00–12:00) produces "Unavailable" on Room A101 ("Overlaps existing booking Study Group Zeta") because no room has 10:00–11:00 (600–660) as its only booking, so the cases "touching 11:00–12:00", "overlap 10:30–11:30", "same check twice" and "narrow screen" cannot be set up, but AC4 requires that a room whose only booking is 10:00–11:00 answers Available for the touching interval 11:00–12:00. Make the smallest change that fixes this behavior. Preserve the other acceptance criteria. Explain which file/component you changed and why.


The current code of the prototype (index.html, styles.css, data.js, checker.js, app.js, checker.test.js):

===== index.html =====
<!doctype html>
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

===== styles.css =====
* { box-sizing: border-box; }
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

===== data.js =====
// Fictional sample data. Frozen so the UI cannot change it (AC5).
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

===== checker.js =====
// Pure availability logic. No DOM access, no mutation of inputs.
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

===== app.js =====
// UI wiring. Reads SAMPLE_DATA but never modifies it.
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

===== checker.test.js =====
// Run: node room-checker/checker.test.js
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

Return every changed file in full.
```

The first attempt with this exact prompt was stopped by the service (`"stop_reason":"refusal"`, no answer;
`chat/resp2_fix_attempt1_refused.json`). It was sent again unchanged. The answer, unedited
(`chat/resp2_fix.md`):

~~~~text
## Change: `data.js` only

**What was wrong:** `checker.js` is correct. Its overlap test `start < b.end && b.start < end` uses half-open intervals, so 11:00–12:00 touching a booking that ends at 11:00 passes. The problem is the sample data. No room has 10:00–11:00 (600–660) as its *only* booking. A101 also has "Study Group Zeta" at 660–750, which overlaps 660–720, and B204 has "Robotics Lab" at 600–720. So the AC4 touching scenario couldn't be set up in the UI at all.

**Fix:** I added one fictional room, `D305`, whose only booking is 600–660. Nothing else changed:

- I left existing rooms and bookings alone, so every current test case (A101/B204/C010) behaves as before.
- `checker.js`, `app.js`, `index.html` and `styles.css` are untouched. The room dropdown and bookings list are built from `SAMPLE_DATA`, so D305 appears automatically.
- The new objects are frozen like the rest, so AC5 still holds.

With D305 and current time 540 (09:00):

| Case | Interval | Result |
|---|---|---|
| Touching | 660–720 (11:00–12:00) | ✔ Available |
| Overlap | 630–690 (10:30–11:30) | ✖ Unavailable, overlaps "Design Review" |
| Same check twice | 660–720 again | ✔ Available (data is not mutated) |
| Narrow screen | any of the above at ≤640px | same results, single-column layout |

===== data.js =====
```js
// Fictional sample data. Frozen so the UI cannot change it (AC5).
const SAMPLE_DATA = Object.freeze({
  rooms: Object.freeze([
    Object.freeze({ id: "A101", name: "Room A101 (Seminar)", blocked: false }),
    Object.freeze({ id: "B204", name: "Room B204 (Lab)", blocked: false }),
    Object.freeze({ id: "C010", name: "Room C010 (Studio)", blocked: true, blockReason: "maintenance" }),
    Object.freeze({ id: "D305", name: "Room D305 (Meeting)", blocked: false }),
  ]),
  bookings: Object.freeze([
    Object.freeze({ roomId: "A101", start: 540, end: 600, title: "Intro to Widgets" }),
    Object.freeze({ roomId: "A101", start: 660, end: 750, title: "Study Group Zeta" }),
    Object.freeze({ roomId: "B204", start: 600, end: 720, title: "Robotics Lab" }),
    Object.freeze({ roomId: "B204", start: 900, end: 960, title: "Club Meetup" }),
    // Only booking for D305: 10:00–11:00, used to check AC4 touching/overlap cases.
    Object.freeze({ roomId: "D305", start: 600, end: 660, title: "Design Review" }),
  ]),
});

if (typeof module !== "undefined") module.exports = { SAMPLE_DATA };
```

**Optional regression tests** (not part of the minimal change). You can add these to the `cases` array in `checker.test.js`:

```js
  ["AC4 D305 touch 11:00–12:00", check("D305", 660, 720, 540), true],
  ["AC4 D305 overlap 10:30–11:30", check("D305", 630, 690, 540), false],
```

I haven't run anything. I wrote this from the code you pasted and didn't edit the files on disk.
~~~~

**Cleanup prompt, as sent, and Bolt's answer:**

The deck's cleanup prompt with `[component/area]` = the start, end and current-time inputs, followed by
AC1-AC6 and the current code after fix 1 (`chat/prompt3_cleanup_full.txt`):

```text
Review only the start, end and current-time inputs in index.html and app.js for unnecessary duplication, confusing naming, or UI feedback problems. Suggest one small cleanup. Do not add features or redesign the whole application. Implement it only if it preserves AC1–AC6.


AC1–AC6:
AC1: Accept a candidate interval only when 0 ≤ start < end ≤ 1440 and start is after the supplied current time.
AC2: Reject a booking longer than 120 minutes.
AC3: Reject the request when the selected room is blocked.
AC4: Reject any interval that overlaps an existing booking; touching endpoints are allowed.
AC5: Show a clear Available / Unavailable decision without changing the existing booking data.
AC6: The page remains usable at desktop and narrow/mobile width and gives understandable validation feedback.

The current code of the prototype:

===== index.html =====
<!doctype html>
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

===== styles.css =====
* { box-sizing: border-box; }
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

===== data.js =====
// Fictional sample data. Frozen so the UI cannot change it (AC5).
const SAMPLE_DATA = Object.freeze({
  rooms: Object.freeze([
    Object.freeze({ id: "A101", name: "Room A101 (Seminar)", blocked: false }),
    Object.freeze({ id: "B204", name: "Room B204 (Lab)", blocked: false }),
    Object.freeze({ id: "C010", name: "Room C010 (Studio)", blocked: true, blockReason: "maintenance" }),
    Object.freeze({ id: "D305", name: "Room D305 (Meeting)", blocked: false }),
  ]),
  bookings: Object.freeze([
    Object.freeze({ roomId: "A101", start: 540, end: 600, title: "Intro to Widgets" }),
    Object.freeze({ roomId: "A101", start: 660, end: 750, title: "Study Group Zeta" }),
    Object.freeze({ roomId: "B204", start: 600, end: 720, title: "Robotics Lab" }),
    Object.freeze({ roomId: "B204", start: 900, end: 960, title: "Club Meetup" }),
    // Only booking for D305: 10:00–11:00, used to check AC4 touching/overlap cases.
    Object.freeze({ roomId: "D305", start: 600, end: 660, title: "Design Review" }),
  ]),
});

if (typeof module !== "undefined") module.exports = { SAMPLE_DATA };

===== checker.js =====
// Pure availability logic. No DOM access, no mutation of inputs.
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

===== app.js =====
// UI wiring. Reads SAMPLE_DATA but never modifies it.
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

Return every changed file in full.
```

The answer, unedited (`chat/resp3_cleanup.md`):

~~~~text
My earlier tool calls returned no output, so I couldn't find or edit the files on disk. Everything below is based on the code you pasted, and I haven't run it.

## Review (start, end and current-time inputs only)

1. **Stale result after editing times.** Changing the room hides the old result, but editing Start, End or Current time doesn't. The page can keep showing "✔ Available" for values that are no longer in the inputs. This is the most serious problem because it undermines AC5's "clear decision".
2. **Error state never clears while typing.** Once a field gets `aria-invalid="true"` (red border) and `#field-error` appears, both stay until the next submit, even after the user fixes the value.
3. **Duplicated "hide result" logic.** `$("result").hidden = true` is written in two places (the submit error path and the room `change` handler).
4. Minor, not changed: the label text is reused in error messages, which gives "Current time (min) is required." `updatePreview` hardcodes `1440` instead of using `DAY_END`.

## Suggested cleanup

Add one `resetFeedback()` helper and call it whenever an input changes. It hides the stale result and clears the stale error message, and it replaces the duplicated hide-result line in the room handler. When a time field is edited, its own `aria-invalid` is also cleared.

**Why AC1–AC6 still hold:**
- AC1–AC4: the rule logic in `checker.js` is untouched.
- AC5: the result still renders on every submit. Bookings data is still only read, and stale decisions no longer linger.
- AC6: the layout and CSS are untouched, and validation feedback is still shown on submit. It is now also cleared once the user starts fixing the input.

Only `app.js` changes.

===== app.js =====
```js
// UI wiring. Reads SAMPLE_DATA but never modifies it.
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

  // Hide any decision/error that no longer matches the current inputs.
  function resetFeedback() {
    $("result").hidden = true;
    $("field-error").hidden = true;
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

  roomSel.addEventListener("change", () => { renderBookings(); resetFeedback(); });
  fields.forEach((f) => {
    f.addEventListener("input", () => {
      updatePreview(f);
      f.setAttribute("aria-invalid", "false");
      resetFeedback();
    });
    updatePreview(f);
  });
  renderBookings();
})();
```

**Quick manual check:**
1. Choose D305, set start 660 and end 720, and submit. You should see "✔ Available".
2. Change End to 730. The result box should disappear.
3. Clear Start and submit. The red border and error message should appear.
4. Type a value into Start. Its red border and the error message should clear.
~~~~

Add further blocks for further prompts.

**Every change or suggestion Bolt made, judged.** Accepting is a decision; so is rejecting. Cite
the AC (or the scope) that justifies it.

| # | What Bolt changed or suggested | accept / reject | Reason — cite the AC or the scope | Retest: which cases, result |
| --- | --- | --- | --- | --- |
| 1 | Fix prompt: added room D305 to `data.js`, whose only booking is 10:00-11:00 (600-660); no other file changed | accept | AC4 and the base of every case: T1, T2, T8, T9 could not be set up on v1 (issue 1). Data only, frozen like the rest, so AC5 holds; inside the scope (fictional data, no new feature) | T1 first: Available. Then all nine on the fixed version: 9/9 as expected (T1-T2, T4-T9 on D305, T3 on C010) |
| 2 | Fix prompt: two "optional regression tests" for `checker.test.js` (D305 touching → true, D305 overlap → false) | accept | AC4: they pin the touching and overlap cases on the new room; test file only, no change to the page | `node checker.test.js`: 21/21 PASS |
| 3 | Fix prompt: the answer's claims "I haven't run anything" and the results table for D305 | accept the code, not the table as evidence | The table is a prediction, not a run; the cases were run on the page instead | the 9-case run above |
| 4 | Cleanup prompt: a `resetFeedback()` helper in `app.js`, called when the room or a time field changes: hides the stale result and the field error, and clears the edited field's `aria-invalid` | accept | AC5/AC6: a decision is only shown for the values in the fields (issue 3); validation still runs on every Check; `checker.js` (AC1-AC4) untouched | Stale check first: before, End 660→730 left `✔ Available` visible; after, the result is hidden, and a fixed Start clears the error. Then all nine: 9/9 as expected (final run, §4) |
| 5 | Cleanup prompt, noted but not changed: error messages reuse the label ("Current time (min) is required."), `updatePreview` hardcodes `1440` instead of `DAY_END` | reject (not changed now) | One small cleanup per prompt (deck rule); both are cosmetic and no AC fails because of them | not applicable |
| 6 | Cleanup prompt: the claim "My earlier tool calls returned no output, so I couldn't find or edit the files" | reject as a claim | The session had no tools on purpose (`--tools ""`); the code was pasted in the prompt, and the change was applied by hand from its answer | not applicable |

---

## 7. Change log — v1 to final

Two to four concrete changes, each one retested.

| # | Issue | Decision | Change (file or component) | Result after retest |
| --- | --- | --- | --- | --- |
| 1 | Issue 1: no room with 10:00-11:00 as its only booking | Fix (accepted, §6 row 1) | `data.js`: room D305 and its booking 600-660; `checker.test.js`: 2 tests (§6 row 2) | T1, T2, T8, T9 now testable and as expected; all nine pass; unit tests 21/21 |
| 2 | Issue 3: stale result and error after editing an input | Fix (accepted, §6 row 4) | `app.js`: `resetFeedback()`, called on room change and on every time-field input | Editing End after a check hides the result; all nine still pass (§4 final run) |

---

## 8. One generated component, in my own words

Pick one file or component Bolt generated that matters for AC1–AC5 — the one that decides
availability is the best choice. Name its path in backticks, then explain in your own words, without
the assistant, what it does and how it decides. 60 words or more.

**File:** `(write here, e.g. src/App.tsx)`

<!-- Write your explanation below this line -->

---

## 9. What still fails, and what the criteria do not say

### 9.1 Checks I am keeping as FAIL or ERROR

The same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L8 | Section 8 is David's own explanation of a generated component, written without the assistant; not written yet at the time of this run |
| L9 | Section 10 is David's own conclusion, written without the assistant; not written yet at the time of this run |

### 9.2 The end of the day

AC1 allows `end ≤ 1440` — a booking may end at 24:00. Can a user of your final page ask for
23:00–24:00? How — and if not, why is that acceptable or not? (This is the value you declare in
`submission.yml` under `assumptions.end_of_day`.)

- Yes. The final page takes times as whole minutes after midnight, and the End field allows `1440`
  (`<input id="end" type="number" min="0" max="1440">` in `prototype/index.html`). On D305 with current
  time 540, `1380`-`1440` (23:00-24:00) gives `✔ Available`, and `1380`-`1441` gives `✖ Unavailable Times
  must be within 0–1440 minutes.` (run on the final page). This is why issue 2 was kept: an `HH:MM` input
  would stop at 23:59. Declared as `minutes-input`.

### 9.3 Which "now"?

AC1 says "after the supplied current time". What did **v1** use as the current time, and what did
that mean for testing case T6?

- A supplied value: v1 has its own "Current time (min)" field (default 480), and `checker.js` rejects
  `start <= now`. It never reads the computer's clock. T6 could therefore be set up exactly (current
  time 540, request 540-570) and was testable on v1 (`✖ Unavailable Start must be after the current
  time.`), the same on the final.

---

## 10. Conclusion (120–180 words)

<!-- Answer all three, in your own words, without the assistant:
     (a) Which of your two predictions in section 2 was right, and what did v1 actually get wrong?
     (b) Which AI suggestion did you reject, or would have been wrong to accept, and why?
     (c) What is the difference between "the prototype looks finished" and "the prototype meets
         AC1-AC6" - shown with one case from section 4?
     Worthless: "Bolt made some mistakes and I fixed them."
     Worth everything: "T8 failed on v1: the Check button also added the booking to the list, so
     checking 11:00-12:00 a second time said Unavailable. AC5 says the check must not change the
     booking data." -->

<!-- Write your conclusion below this line -->
