# SIS #06 — Report

**Name:** David Torossyan
**Group:**
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Consultation Request: visitors of David's portfolio site ask for a 30- or 60-minute consultation slot |
| The feature (one line) | Submit a consultation request: it is accepted only on a weekday, 10:00-19:00, in the future, on a :00 or :30 start, and not overlapping an accepted request |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript (ES modules), HTML, CSS; no framework, no dependencies; Node.js only to run the tests |
| Low-code platform and plan | Google Sheets (formulas, data validation), free Google account |
| Assistant (tool) | Claude Code (VS Code extension, agentic session); the read-only review in headless `claude -p` without tools |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5) |
| Environment (OS, browser, editor, runtime versions) | Windows 10 Pro 19045; Chromium (Playwright) and Google Chrome; VS Code; Node.js v22.16.0; Python 3.12.6 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

**User.** A visitor of David's portfolio site (a recruiter, a small-business owner, a student) who
wants a short call with David about web development, backend work or security.

**Problem.** Today the only way is to write an e-mail and agree on a time over several messages.
Requests arrive for weekends, late evenings or times that are already promised to someone else, and
nothing stops two people from asking for the same slot.

**Feature.** A single request form: name, e-mail, topic, date, start time and duration (30 or 60
minutes). The form checks the request against fixed rules and either accepts it, showing the booked
slot and adding it to the list of accepted requests, or rejects it with one clear message that names
the first rule that failed. A request that overlaps an accepted one is rejected, so a double click or
a second visitor cannot take the same time.

**In scope:** validating the six inputs, the opening hours (Monday to Friday, 10:00 to 19:00), the
past-date rule, the :00/:30 start, overlap with accepted requests, one result message, the list of
accepted requests kept on the device, and a clear message when the request cannot be saved.

**Out of scope:** sending e-mails or calendar invites, accounts and log-in, cancelling or editing a
request, time zones other than Almaty, public holidays, payments, and any real personal data: all
names and addresses in the tests are fictional (`example.com`).

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid request (weekday, 10:00-19:00, future date, free slot) shows `Accepted: <date> <start>-<end>, <topic>` and appears once in the list of accepted requests | normal | T1, T2 |
| AC2 | A request that ends after 19:00, starts before 10:00 or not on :00/:30 is rejected with the message for that rule, and the list does not change | invalid input | T3, T10 |
| AC3 | An empty or one-letter name, a malformed e-mail, a weekend date or a past date shows the message for the first failing field, and nothing is added | invalid input | T4, T5, T6, T9 |
| AC4 | Submitting a request whose time overlaps an accepted one (including the same request twice) shows `This time is already taken` and the list still holds one entry for that time | failure | T7, T11 |
| AC5 | When the request cannot be saved (storage unavailable or full), the user sees `Could not save the request. Try again later.` and the list does not change | failure | T8 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `name`: text, 2-60 characters after trimming spaces. `email`: text, at most 100 characters, the form `local@domain.tld` (no spaces, one `@`, a dot in the domain). `topic`: one of `Web development`, `Backend`, `Security`, `Other`. `date`: a calendar date `YYYY-MM-DD`. `start`: a time `HH:MM`. `duration`: 30 or 60 (minutes) |
| Outputs | One result message per submission: `Accepted: YYYY-MM-DD HH:MM-HH:MM, <topic>` or one error message. An accepted request is added to the list of accepted requests (date, start, end, topic, name); a rejected one changes nothing |
| Rules | Checked in this order, and the first rule that fails gives the message: R1 name length; R2 e-mail form; R3 topic in the list; R4 date is a real date; R5 date is not before today (Almaty); R6 date is Monday-Friday; R7 start minutes are 00 or 30; R8 start is 10:00 or later; R9 duration is 30 or 60; R10 start + duration is 19:00 or earlier (R9 and R10 swapped during implementation: the end time cannot be checked before the duration is known); R11 the interval [start, end) does not overlap any accepted request on that date |
| Error feedback | R1 `Enter your name (2-60 characters).` R2 `Enter a valid e-mail address.` R3 `Choose a topic from the list.` R4 `Enter a valid date.` R5 `The date is in the past.` R6 `Choose a weekday (Monday-Friday).` R7 `Start on the hour or half hour (:00 or :30).` R8 `Consultations start at 10:00 or later.` R9 `Choose 30 or 60 minutes.` R10 `The consultation must end by 19:00.` R11 `This time is already taken.` Saving fails: `Could not save the request. Try again later.` |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | Ana Test, ana@example.com, Web development, 2027-02-15 (Mon), 10:00, 30; no accepted requests | `Accepted: 2027-02-15 10:00-10:30, Web development`; list has 1 entry |
| 2 | Bob Test, bob@example.com, Security, 2027-02-15, 18:30, 60 | `The consultation must end by 19:00.`; list unchanged |
| 3 | Cara Test, cara@example.com, Backend, 2027-02-13 (Sat), 12:00, 30 | `Choose a weekday (Monday-Friday).`; list unchanged |
| 4 | Dan Test, dan@example.com, Other, 2027-02-15, 10:00, 60, after row 1 was accepted | `This time is already taken.`; list unchanged |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validate.js: validate` | Rules R1-R10: trims and checks name, e-mail, topic, date (real date, not past, weekday), start (:00/:30, from 10:00), duration, end by 19:00; returns the first failing rule's message |
| Core logic | `code/logic.js: decide, submit, normalize` | R11 overlap with accepted requests (half-open intervals), builds the accepted entry, saves through the injected store, returns the save-failure message if saving throws; `normalize` refuses unreadable stored data |
| User-facing output | `code/view.js` (with `code/index.html`, `code/style.css`) | Reads the form, shows one result message (`textContent` only), renders the list of accepted requests, keeps the list in `localStorage` |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
python -m http.server 8000
# open http://localhost:8000 in a browser

node test.mjs
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

- `evidence/code-accepted.png`: the page in Chromium on this machine (`http://localhost:8765`) right
  after T2: the green message `Accepted: 2027-02-15 18:00-19:00, Backend` and both accepted requests
  (T1 and T2) in the list.
- `evidence/code-taken.png`: the same page after T7 (T1 submitted again): `This time is already
  taken.` in red, and the list still holds the same two entries.

Both screenshots were taken by a Playwright script that fills the real form for T1-T11 in order.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | decision | David chose the application and feature (a consultation request for his portfolio site), Google Sheets as the low-code platform, and a standalone HTML/JavaScript version instead of a component inside his Nuxt portfolio | Sheets is free and can express every rule with formulas; a standalone page has no dependencies, so SCA is trivial and the code is easy to review |
| 2 | prompt | David asked the Claude Code session to do SIS 06 from the README; the session wrote the contract, the test cases and then `validate.js`, `logic.js`, `view.js` from that contract | The contract (section 2.3) is the only input to both versions |
| 3 | edit | Rules R9 (duration) and R10 (end by 19:00) were swapped in the contract during implementation | The end time cannot be checked before the duration is known to be 30 or 60 |
| 4 | decision | `logic.js` takes the store and today's date as parameters instead of reading `localStorage` and the clock itself | So `test.mjs` can run T1-T11 in Node with an in-memory store, and T8 with a store whose save throws |
| 5 | edit | After the review: stored data is checked (`normalize`) and never overwritten when unreadable; `test.mjs` got assertions (findings 1, 2, 4) | See sections 6.3 and 6.4 |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets (spreadsheet "SIS 06 - Consultation Request (low-code)", private, not shared) |
| Plan (`free` and its name) | free (personal Google account) |
| Built-in AI used? (`no` / `yes`: what it generated) | no (Gemini in Sheets was not used; the formulas were written by the Claude Code session and pasted into the sheet through the browser) |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `lowcode/consultation-requests.csv`, `lowcode/consultation-requests.xlsx`, `lowcode/formulas.md` (the formulas as entered) |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | One row per submitted request, columns B-G: Name, E-mail, Topic, Date, Start, Duration (A holds the test ID). Date and Start are entered as text (`'2027-02-15`, `'10:00`) so Sheets does not convert them |
| Rules | One formula in column H (`Result`) checks R1-R11 in the contract's order with nested `IF`; R11 uses `SUMPRODUCT` over the rows above whose result starts with `Accepted` |
| Outputs | Column H shows `Accepted: <date> <start>-<end>, <topic>` or the error message; columns I-J hold the booked interval in minutes (`-1` = not booked), used by the overlap check of later rows |
| Sample data | The inputs of T1-T7 and T9-T11 (section 5), typed in submission order in rows 2-11 |
| Expressions | `LET`, `TRIM`, `LEN`, `REGEXMATCH` (e-mail, date and time patterns), `DATE`/`TEXT` (real-date check), `TODAY`, `WEEKDAY(dt,2)`, `MOD`, `MATCH` on an array literal, `SUMPRODUCT`; file locale United States, time zone Almaty. Full text in `lowcode/formulas.md` |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| No way to make one save fail on demand: Sheets saves to Google's servers | T8 is `NOT RUN` on the low-code side (section 5) |
| No real form: requests are rows typed into the sheet, with no submit button and no protection from editing older rows | Accepted for this comparison; a Google Form feeding the sheet would add a form but not the error message shown back to the user |
| Sheets converts `2027-02-15` and `10:00` into date/time values, so the rules cannot see the text the user typed | Columns E-F entered as text with a leading apostrophe; `TO_TEXT` in the formula |
| Pasting tab-separated text turned `""` (empty string) inside formulas into a syntax error | Formulas rewritten without empty strings: `-1` marks "not booked" in I-J |
| The formula must be copied into every new row; one edited row silently changes that row's rule | None in the free plan; noted in section 8.2 (maintainability) |
| `TODAY()` is recalculated on every open, so the result of T9 and every accepted row can change over time | None; the code-based version has the same rule but only at submission time |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

- **Incomplete:** no user-facing form. Each request is a row typed into the sheet; the "user" sees
  the result in column H of that row.
- **Not run:** T8 (save failure). The low-code version cannot be made to fail a save, so nothing
  was observed and it is marked `NOT RUN`, not `PASS`.
- **Simulated / mocked:** none. Every low-code result in section 5 was computed by the formulas in
  the sheet (`lowcode/consultation-requests.csv` is the export of those values).

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

Written and committed before either version (`d0fb83e`, "sis-06: test cases before implementation").
The cases run in order on one empty list (T7 and T11 depend on T1). Code-based: observed in Chromium
on the real page by a Playwright script (2026-12-06, after both fixes, the same results as before
them) and by `node code/test.mjs`. Low-code: the values computed by the sheet, exported to
`lowcode/consultation-requests.csv`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | Ana Test, ana@example.com, Web development, 2027-02-15, 10:00, 30; empty list | `Accepted: 2027-02-15 10:00-10:30, Web development`; 1 entry | `Accepted: 2027-02-15 10:00-10:30, Web development`; stored 1, listed 1 | PASS | `Accepted: 2027-02-15 10:00-10:30, Web development`; I-J = 600-630 | PASS |
| T2 | boundary | Eve Test, eve@example.com, Backend, 2027-02-15, 18:00, 60 (ends exactly 19:00) | `Accepted: 2027-02-15 18:00-19:00, Backend`; 2 entries | `Accepted: 2027-02-15 18:00-19:00, Backend`; stored 2 | PASS | `Accepted: 2027-02-15 18:00-19:00, Backend`; I-J = 1080-1140 | PASS |
| T3 | boundary | Bob Test, bob@example.com, Security, 2027-02-15, 18:30, 60 (ends 19:30) | `The consultation must end by 19:00.`; list unchanged | `The consultation must end by 19:00.`; stored 2 | PASS | `The consultation must end by 19:00.`; I-J = -1 | PASS |
| T4 | invalid | name empty (`""`), ana2@example.com, Other, 2027-02-16, 11:00, 30 | `Enter your name (2-60 characters).`; list unchanged | `Enter your name (2-60 characters).`; stored 2 | PASS | `Enter your name (2-60 characters).`; I-J = -1 | PASS |
| T5 | invalid | Fay Test, `fay@`, Other, 2027-02-16, 11:00, 30 | `Enter a valid e-mail address.`; list unchanged | `Enter a valid e-mail address.`; stored 2 | PASS | `Enter a valid e-mail address.`; I-J = -1 | PASS |
| T6 | invalid | Cara Test, cara@example.com, Backend, 2027-02-13 (Saturday), 12:00, 30 | `Choose a weekday (Monday-Friday).`; list unchanged | `Choose a weekday (Monday-Friday).`; stored 2 | PASS | `Choose a weekday (Monday-Friday).`; I-J = -1 | PASS |
| T7 | repeated | T1 submitted a second time, unchanged | `This time is already taken.`; still exactly 1 entry at 2027-02-15 10:00 | `This time is already taken.`; stored 2, the 10:00 entry once | PASS | `This time is already taken.`; I-J = -1 (only row 2 booked at 10:00) | PASS |
| T8 | error | Gus Test, gus@example.com, Security, 2027-02-17, 14:00, 30, while saving fails (storage unavailable) | `Could not save the request. Try again later.`; list unchanged | `Could not save the request. Try again later.`; stored 2 (`localStorage.setItem` made to throw) | PASS | NOT RUN: Google Sheets saves to Google's servers and a single save cannot be made to fail | NOT RUN |
| T9 | invalid | Hal Test, hal@example.com, Backend, 2026-01-05 (past Monday), 12:00, 30 | `The date is in the past.`; list unchanged | `The date is in the past.`; stored 2 | PASS | `The date is in the past.`; I-J = -1 | PASS |
| T10 | boundary | Ivy Test, ivy@example.com, Other, 2027-02-16, 09:30, 30 (one slot before opening) | `Consultations start at 10:00 or later.`; list unchanged | `Consultations start at 10:00 or later.`; stored 2 | PASS | `Consultations start at 10:00 or later.`; I-J = -1 | PASS |
| T11 | repeated | Dan Test, dan@example.com, Other, 2027-02-15, 10:00, 60, after T1 (overlaps 10:00-10:30) | `This time is already taken.`; list unchanged | `This time is already taken.`; stored 2 | PASS | `This time is already taken.`; I-J = -1 | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

The review ran in a separate headless Claude Code session started with
`claude -p --model claude-opus-5-5 --safe-mode --tools "" --no-session-persistence`: with `--tools ""`
it has no file, shell or edit tools at all, so it could only answer with text. It was given the prompt
below with the five code files pasted in (with line numbers), and nothing else: not the report, not
the test results. `git status --short sis-06` was empty before and after the run (code commit
`f0af89e`). The first attempt was refused by the model's safety filter (`[reasoning_extraction]`);
the only change for the second attempt was deleting the last sentence ("Say plainly if you are
unsure."). The answer below is from the second attempt. Its first sentence mentions tool calls: the
session had no tools, so none ran.

What you sent, exactly:

```text
Review the code-based implementation below. You are a reviewer only: do NOT modify any files, do not propose to apply changes automatically, and do not output rewritten files. Report findings only.

Review these five areas: correctness, security, maintainability, testing, failure handling.

The feature contract: a consultation request (name 2-60 chars, e-mail, topic from a list, date YYYY-MM-DD, start HH:MM, duration 30 or 60) is accepted only on Monday-Friday, start 10:00 or later, end 19:00 or earlier, start on :00 or :30, date not before today in Almaty, and not overlapping an accepted request on that date. The first failing rule gives one error message. If saving fails the user sees "Could not save the request. Try again later." and nothing changes.

For each finding give: a number, the area, the file and line or function, what is wrong, how I can reproduce or verify it, and how severe it is. List at most 10 findings, most important first.


===== validate.js =====
     1	// validate.js - input validation (rules R1-R10 of report.md 2.3).
     2	// Pure functions: no DOM, no storage. Returns the first failing rule's message.
     3	
     4	export const TOPICS = ['Web development', 'Backend', 'Security', 'Other'];
     5	export const OPEN_MIN = 10 * 60;   // 10:00
     6	export const CLOSE_MIN = 19 * 60;  // 19:00
     7	export const DURATIONS = [30, 60];
     8	
     9	export const MESSAGES = {
    10	  name: 'Enter your name (2-60 characters).',
    11	  email: 'Enter a valid e-mail address.',
    12	  topic: 'Choose a topic from the list.',
    13	  date: 'Enter a valid date.',
    14	  past: 'The date is in the past.',
    15	  weekday: 'Choose a weekday (Monday-Friday).',
    16	  minutes: 'Start on the hour or half hour (:00 or :30).',
    17	  open: 'Consultations start at 10:00 or later.',
    18	  close: 'The consultation must end by 19:00.',
    19	  duration: 'Choose 30 or 60 minutes.',
    20	  taken: 'This time is already taken.',
    21	  save: 'Could not save the request. Try again later.',
    22	};
    23	
    24	const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    25	const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
    26	const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;
    27	
    28	// "YYYY-MM-DD" -> day of week (0 = Sunday) or null if not a real date.
    29	function weekdayOf(date) {
    30	  const m = DATE_RE.exec(date);
    31	  if (!m) return null;
    32	  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
    33	  const dt = new Date(Date.UTC(y, mo - 1, d));
    34	  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
    35	  return dt.getUTCDay();
    36	}
    37	
    38	// "HH:MM" -> minutes after midnight, or null.
    39	export function toMinutes(time) {
    40	  const m = TIME_RE.exec(time);
    41	  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
    42	}
    43	
    44	// raw: { name, email, topic, date, start, duration }, today: "YYYY-MM-DD".
    45	// -> { ok: true, value } or { ok: false, error }
    46	export function validate(raw, today) {
    47	  const name = String(raw.name ?? '').trim();
    48	  const email = String(raw.email ?? '').trim();
    49	  const topic = String(raw.topic ?? '');
    50	  const date = String(raw.date ?? '');
    51	  const start = String(raw.start ?? '');
    52	  const duration = Number(raw.duration);
    53	
    54	  if (name.length < 2 || name.length > 60) return { ok: false, error: MESSAGES.name };
    55	  if (email.length > 100 || !EMAIL_RE.test(email)) return { ok: false, error: MESSAGES.email };
    56	  if (!TOPICS.includes(topic)) return { ok: false, error: MESSAGES.topic };
    57	
    58	  const day = weekdayOf(date);
    59	  if (day === null) return { ok: false, error: MESSAGES.date };
    60	  if (date < today) return { ok: false, error: MESSAGES.past };
    61	  if (day === 0 || day === 6) return { ok: false, error: MESSAGES.weekday };
    62	
    63	  const startMin = toMinutes(start);
    64	  if (startMin === null || startMin % 30 !== 0) return { ok: false, error: MESSAGES.minutes };
    65	  if (startMin < OPEN_MIN) return { ok: false, error: MESSAGES.open };
    66	  if (!DURATIONS.includes(duration)) return { ok: false, error: MESSAGES.duration };
    67	  if (startMin + duration > CLOSE_MIN) return { ok: false, error: MESSAGES.close };
    68	
    69	  return { ok: true, value: { name, email, topic, date, start, startMin, duration } };
    70	}

===== logic.js =====
     1	// logic.js - core logic: overlap rule (R11), building the accepted entry, saving.
     2	// No DOM. The store is passed in: { load(): entry[], save(entries) } (save may throw).
     3	import { validate, MESSAGES } from './validate.js';
     4	
     5	function pad(n) { return String(n).padStart(2, '0'); }
     6	export function fromMinutes(min) { return pad(Math.floor(min / 60)) + ':' + pad(min % 60); }
     7	
     8	// Half-open intervals [a1, a2) and [b1, b2) overlap when each starts before the other ends.
     9	export function overlaps(a1, a2, b1, b2) { return a1 < b2 && b1 < a2; }
    10	
    11	// -> { ok: true, entry } or { ok: false, error }, without saving.
    12	export function decide(raw, accepted, today) {
    13	  const v = validate(raw, today);
    14	  if (!v.ok) return v;
    15	  const { name, email, topic, date, start, startMin, duration } = v.value;
    16	  const endMin = startMin + duration;
    17	  const clash = accepted.some((e) => e.date === date && overlaps(startMin, endMin, e.startMin, e.endMin));
    18	  if (clash) return { ok: false, error: MESSAGES.taken };
    19	  return { ok: true, entry: { name, email, topic, date, start, end: fromMinutes(endMin), startMin, endMin } };
    20	}
    21	
    22	// Decide and, if accepted, save. -> { ok, message, entries }
    23	export function submit(raw, store, today) {
    24	  const accepted = store.load();
    25	  const d = decide(raw, accepted, today);
    26	  if (!d.ok) return { ok: false, message: d.error, entries: accepted };
    27	  const next = [...accepted, d.entry];
    28	  try {
    29	    store.save(next);
    30	  } catch {
    31	    return { ok: false, message: MESSAGES.save, entries: accepted };
    32	  }
    33	  const e = d.entry;
    34	  return { ok: true, message: `Accepted: ${e.date} ${e.start}-${e.end}, ${e.topic}`, entries: next };
    35	}

===== view.js =====
     1	// view.js - user-facing output: reads the form, shows the result and the list.
     2	// All text goes through textContent, never innerHTML.
     3	import { submit } from './logic.js';
     4	import { TOPICS } from './validate.js';
     5	
     6	const KEY = 'consultation-requests';
     7	
     8	const store = {
     9	  load() {
    10	    try {
    11	      const data = JSON.parse(localStorage.getItem(KEY) || '[]');
    12	      return Array.isArray(data) ? data : [];
    13	    } catch {
    14	      return [];
    15	    }
    16	  },
    17	  save(entries) { localStorage.setItem(KEY, JSON.stringify(entries)); },
    18	};
    19	
    20	// Today's date in Almaty as "YYYY-MM-DD".
    21	function todayAlmaty() {
    22	  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Almaty' }).format(new Date());
    23	}
    24	
    25	const form = document.getElementById('request');
    26	const result = document.getElementById('result');
    27	const list = document.getElementById('accepted');
    28	const topic = form.elements.topic;
    29	
    30	for (const t of TOPICS) topic.append(new Option(t, t));
    31	
    32	function renderList(entries) {
    33	  list.replaceChildren();
    34	  const sorted = [...entries].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
    35	  for (const e of sorted) {
    36	    const li = document.createElement('li');
    37	    li.textContent = `${e.date} ${e.start}-${e.end} - ${e.topic} (${e.name})`;
    38	    list.append(li);
    39	  }
    40	  document.getElementById('empty').hidden = entries.length > 0;
    41	}
    42	
    43	form.addEventListener('submit', (ev) => {
    44	  ev.preventDefault();
    45	  const f = form.elements;
    46	  const out = submit({
    47	    name: f.name.value, email: f.email.value, topic: f.topic.value,
    48	    date: f.date.value, start: f.start.value, duration: f.duration.value,
    49	  }, store, todayAlmaty());
    50	  result.textContent = out.message;
    51	  result.className = out.ok ? 'ok' : 'error';
    52	  renderList(out.entries);
    53	});
    54	
    55	renderList(store.load());

===== index.html =====
     1	<!DOCTYPE html>
     2	<html lang="en">
     3	<head>
     4	  <meta charset="utf-8">
     5	  <meta name="viewport" content="width=device-width, initial-scale=1">
     6	  <title>Consultation request</title>
     7	  <link rel="stylesheet" href="style.css">
     8	</head>
     9	<body>
    10	  <main>
    11	    <h1>Request a consultation</h1>
    12	    <p>Monday to Friday, 10:00-19:00 (Almaty), 30 or 60 minutes.</p>
    13	    <form id="request" novalidate>
    14	      <label>Name <input name="name" autocomplete="name"></label>
    15	      <label>E-mail <input name="email" type="email" autocomplete="email"></label>
    16	      <label>Topic <select name="topic"><option value="">Choose...</option></select></label>
    17	      <label>Date <input name="date" type="date"></label>
    18	      <label>Start <input name="start" type="time" step="1800"></label>
    19	      <label>Duration
    20	        <select name="duration">
    21	          <option value="30">30 minutes</option>
    22	          <option value="60">60 minutes</option>
    23	        </select>
    24	      </label>
    25	      <button type="submit">Send request</button>
    26	    </form>
    27	    <p id="result" role="status" aria-live="polite"></p>
    28	    <h2>Accepted requests</h2>
    29	    <p id="empty">None yet.</p>
    30	    <ul id="accepted"></ul>
    31	  </main>
    32	  <script type="module" src="view.js"></script>
    33	</body>
    34	</html>

===== test.mjs =====
     1	// test.mjs - runs T1-T11 (report.md section 5) in order against logic.js. node test.mjs
     2	import { submit } from './logic.js';
     3	
     4	const TODAY = '2026-12-06';
     5	let saved = [];
     6	const memory = { load: () => saved, save: (e) => { saved = e; } };
     7	const broken = { load: () => saved, save: () => { throw new Error('QuotaExceededError'); } };
     8	
     9	const base = { name: 'Ana Test', email: 'ana@example.com', topic: 'Web development', date: '2027-02-15', start: '10:00', duration: 30 };
    10	const cases = [
    11	  ['T1', base, memory],
    12	  ['T2', { name: 'Eve Test', email: 'eve@example.com', topic: 'Backend', date: '2027-02-15', start: '18:00', duration: 60 }, memory],
    13	  ['T3', { name: 'Bob Test', email: 'bob@example.com', topic: 'Security', date: '2027-02-15', start: '18:30', duration: 60 }, memory],
    14	  ['T4', { name: '', email: 'ana2@example.com', topic: 'Other', date: '2027-02-16', start: '11:00', duration: 30 }, memory],
    15	  ['T5', { name: 'Fay Test', email: 'fay@', topic: 'Other', date: '2027-02-16', start: '11:00', duration: 30 }, memory],
    16	  ['T6', { name: 'Cara Test', email: 'cara@example.com', topic: 'Backend', date: '2027-02-13', start: '12:00', duration: 30 }, memory],
    17	  ['T7', base, memory],
    18	  ['T8', { name: 'Gus Test', email: 'gus@example.com', topic: 'Security', date: '2027-02-17', start: '14:00', duration: 30 }, broken],
    19	  ['T9', { name: 'Hal Test', email: 'hal@example.com', topic: 'Backend', date: '2026-01-05', start: '12:00', duration: 30 }, memory],
    20	  ['T10', { name: 'Ivy Test', email: 'ivy@example.com', topic: 'Other', date: '2027-02-16', start: '09:30', duration: 30 }, memory],
    21	  ['T11', { name: 'Dan Test', email: 'dan@example.com', topic: 'Other', date: '2027-02-15', start: '10:00', duration: 60 }, memory],
    22	];
    23	
    24	for (const [id, input, store] of cases) {
    25	  const out = submit(input, store, TODAY);
    26	  console.log(`${id}: ${out.message} | entries: ${saved.length}`);
    27	}
```

The answer, pasted unedited (every line indented by two spaces, so the checker does not read the
answer's `### N.` lines as headings of this report; no other change):

```text
  I couldn't check the code against `report.md` §2.3/§5 or run `test.mjs`, because every tool call in this session returned empty output. This review uses only the code you pasted and the contract in your message. Each reproduction step is written so you can run it yourself.

  ---

  ### 1. Failure handling / Correctness: `view.js:9-15` (`store.load`) and `logic.js:17` (`decide`)
  **What's wrong:** `load()` only checks that the stored value is an array, not what's inside it. Bad elements cause two problems:
  - **Overlap check is silently skipped.** If an entry has no `startMin`/`endMin` (or holds strings), `overlaps` compares against `undefined`, which always returns `false`. Overlapping bookings are then accepted.
  - **Uncaught crash.** An entry like `null` makes `e.date` throw a `TypeError` in `decide`, and in `renderList` (`view.js:34`). This happens outside any `try`, so the user gets no message at all. The `renderList` at load time (`view.js:55`) also throws, so the list never appears.

  **Reproduce:** in DevTools, run `localStorage.setItem('consultation-requests', JSON.stringify([{date:'2027-02-15',start:'10:00',end:'11:00'}]))`, reload, and book 2027-02-15 10:00. It is accepted, which is a double booking. Then try `'[null]'`, reload, and submit anything. Nothing happens and the console shows a `TypeError`.

  **Severity:** High. It breaks the "not overlapping" rule, and the user sees no error.

  ### 2. Failure handling: `view.js:13-14` together with `logic.js:27-29`
  **What's wrong:** If the stored JSON can't be parsed, `load()` returns `[]`. The next successful submit then saves `[newEntry]` over the old data. All previously accepted requests are lost without any message. This also undermines "if saving fails… nothing changes": the read failure is hidden, and the write that follows destroys data.

  **Reproduce:** run `localStorage.setItem('consultation-requests','[{"date":"2027-02-15"')` (truncated JSON), reload, and submit a valid request. Then check `localStorage`: only the new entry is left.

  **Severity:** High, because it causes data loss.

  ### 3. Correctness: `validate.js:58-67` (rule order)
  **What's wrong:** The contract lists the rules in this order: weekday, start ≥ 10:00, end ≤ 19:00, :00/:30, not before today. The code checks them in a different order: date validity, **past**, weekday, **minutes**, open, **duration**, close. Since only the first failing rule's message is shown, inputs that break more than one rule get a different message than the contract implies:
  - A past Saturday shows "The date is in the past." instead of the weekday message.
  - 09:15 shows the minutes message instead of "Consultations start at 10:00 or later."
  - An invalid duration combined with a bad start shows the start message.

  `report.md` §2.3 may define this exact order. If it does, this isn't a bug, but the contract you gave me and the code disagree, so check one against the other.

  **Reproduce:** call `validate({...valid, date:'2026-01-03'}, '2026-12-06')` (a past Saturday) and `validate({...valid, start:'09:15'}, ...)`, then compare the messages to the expected order.

  **Severity:** Medium. It is a spec-conformance issue, and graders tend to check it.

  ### 4. Testing: `test.mjs` (whole file)
  **What's wrong:** The file has no assertions. It only prints `message | entries`, so it always exits with code 0 and can never fail. Someone has to compare the output against `report.md` §5 by eye. All cases also share one mutable `saved` array, so they depend on running in order. For example, T7 and T11 only pass if T1 ran first, and one early failure shifts every count after it.

  **Verify:** change `OPEN_MIN` to `9*60` and run `node test.mjs`. T10 now says "Accepted" and the script still exits 0.

  **Severity:** Medium-High. The test runner gives no automatic signal when something regresses.

  ### 5. Testing: coverage gaps in `test.mjs`
  **What's wrong:** Several rules and boundaries are never tested:
  - Invalid topic.
  - Invalid duration (e.g. 45, `''`).
  - Off-grid minutes (10:15).
  - An impossible date (2027-02-30) and a malformed date.
  - Name length boundaries: 1, 2, 60, 61, and whitespace only.
  - `date === today`, which should be accepted.
  - Back-to-back bookings (10:00-10:30, then 10:30) to confirm the half-open interval doesn't produce a false clash.
  - A clash on the *same* time but a *different* date.
  - Corrupt storage (findings 1 and 2).
  - `todayAlmaty()`, which isn't tested at all.

  The `minutes`, `topic`, `duration`, and `date` messages are never produced by any test.

  **Verify:** search the output of `node test.mjs` for each `MESSAGES` value. Four of them never appear.

  **Severity:** Medium.

  ### 6. Failure handling / Correctness: `view.js:21-23` (`todayAlmaty`)
  **What's wrong:** This function depends on `en-CA` locale data formatting dates as `YYYY-MM-DD`. That is a CLDR convention, not a guarantee, and it has changed between ICU versions before. If the output ever becomes something like `12/6/2026`, the string comparison `date < today` (`validate.js:60`) gives meaningless results without any error. Other gaps:
  - If `Asia/Almaty` isn't supported, `Intl` throws a `RangeError` inside the submit handler. Nothing catches it, and the user sees nothing.
  - Kazakhstan changed Almaty from UTC+6 to UTC+5 in March 2024. Browsers with older tzdata will compute "today" one hour off around midnight.

  **Verify:** in Node, compare `new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Almaty'}).format(d)` with `formatToParts` for a time like `2026-12-06T18:30Z`. Also try a runtime built with small-icu.

  **Severity:** Medium.

  ### 7. Maintainability / Correctness: `logic.js:19`, duplicated derived state
  **What's wrong:** Each stored entry keeps both `start`/`end` (strings) and `startMin`/`endMin` (numbers). The overlap check uses only the numbers, while the list display and sorting use only the strings. If the two ever disagree (hand edits, a future schema change, the case in finding 1), the screen shows one time and the clash check uses another.

  **Verify:** store an entry with `start:'10:00', startMin: 900`. The list shows 10:00, but a new 10:00 booking is accepted.

  **Severity:** Medium. It is the root cause behind finding 1.

  ### 8. Security / Privacy: `view.js:6-18`
  **What's wrong:** Rendering through `textContent` handles XSS correctly. However, every applicant's name and e-mail is stored in plain text in `localStorage` with no expiry. Anyone using the same browser profile can read them, and the list shows other applicants' names (`view.js:37`). Also, all checks run on the client, so any user can edit storage to remove other bookings or skip validation. The "accepted" state can't be trusted by anyone other than that browser's user.

  **Verify:** submit a request, open a new tab on the same origin, and look in DevTools → Application → Local Storage.

  **Severity:** Medium. That is acceptable for a classroom prototype, but it should be listed as a known limitation.

  ### 9. Correctness (minor): `validate.js:47, 52, 55`
  **What's wrong:**
  - `name.length` counts UTF-16 code units. A single emoji such as `"😀"` has length 2 and passes the minimum of 2 characters.
  - `Number(raw.duration)` treats `'30.0'`, `' 30 '`, and `'3e1'` as valid.
  - The 100-character e-mail limit isn't in the contract you gave. It's an extra rule that shows the generic e-mail message.
  - `EMAIL_RE` accepts `a@b..c`.

  **Reproduce:** run `validate({...valid, name:'😀'}, today)` and see `ok: true`.

  **Severity:** Low.

  ### 10. Maintainability / Testing: `view.js:8-30, 55`
  **What's wrong:** `view.js` sets up the store and queries the DOM as soon as it is imported. That makes it impossible to load in Node or a test harness, and `store` can't be injected or swapped. As a result, the real `localStorage` adapter (where findings 1 and 2 live) has no test coverage. `logic.js` is cleanly separated and testable, but the storage adapter, not `logic.js`, is where the failures happen.

  **Verify:** try `import('./view.js')` from Node. It throws `ReferenceError: document is not defined`.

  **Severity:** Low-Medium.

  ---

  **Overall:** `logic.js` and `validate.js` are clean and mostly match the contract. The save-failure path in `submit` is correct: storage is untouched and the right message is shown. The weak points are trusting whatever is in `localStorage` (findings 1, 2, 7) and a test runner that can't fail (findings 4, 5).
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Stored entries are not checked: an entry without `startMin`/`endMin` disables the overlap check, `null` crashes the page | failure handling | Put such entries into `localStorage` in Chromium, reloaded, submitted (script, output in 6.3) | confirmed | `code/view.js` `store.load` and `code/logic.js` `decide`: an entry `10:00-11:00` without minutes, then a 10:00 request: `Accepted` (double booking); `[null]`: no message, page error `Cannot read properties of null (reading 'date')` |
| 2 | Unparseable stored JSON is treated as an empty list, so the next accepted request overwrites all saved requests | failure handling | Stored truncated JSON `[{"date":"2027-02-15"`, reloaded, submitted a valid request | confirmed | `code/view.js` `store.load` returned `[]`; after the submit `localStorage` held only the new entry |
| 3 | Rule order differs from the contract (past before weekday, minutes before 10:00) | correctness | Compared `code/validate.js` with report section 2.3; ran `validate` on a past Saturday and on 09:15 | unsupported | The order in `validate.js` is exactly R1-R10 of section 2.3; the reviewer only saw a shorter contract in the prompt. Past Saturday gives `The date is in the past.` (R5 before R6) and 09:15 gives the minutes message (R7 before R8), as specified |
| 4 | `test.mjs` has no assertions and always exits 0 | testing | Changed `OPEN_MIN` to 9:00 in `code/validate.js` and ran `node test.mjs` | confirmed | T10 printed `Accepted: 2027-02-16 09:30-10:00` and the run still exited 0 (`code/test.mjs`) |
| 5 | `todayAlmaty` relies on `en-CA` formatting as `YYYY-MM-DD`; old tz data may give the wrong day around midnight | failure handling | Ran the same `Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Almaty'})` in Node 22 (ICU 77.1) for 2026-12-06T18:30Z | plausible | Output `2026-12-06`, GMT+5: correct on this runtime. A browser with older ICU or tz data was not available to test, so the claim is plausible / unverified |
| 6 | A one-emoji name passes the 2-character minimum; `duration: '3e1'` is accepted; `a@b..c` passes the e-mail check | correctness | Called `validate` in Node with those inputs | confirmed | `code/validate.js`: `name: '😀'` gives `ok: true` (UTF-16 length 2); `'3e1'` and `a@b..c` give `ok: true`. Low impact: the form sends only 30 or 60 for duration |

### 6.3 The first fix

**Finding:** #1 and #2 (both come from trusting whatever `localStorage` holds)

**What I changed, and why:** `store.load` in `code/view.js` no longer swallows a JSON error. A new
`normalize` in `code/logic.js` checks every stored entry and recomputes `startMin`/`endMin` from the
`HH:MM` strings, so the overlap check and the list cannot disagree. If the stored data cannot be read,
`submit` writes nothing and shows the save-failure message, instead of overwriting the saved requests.
Commit `3d20c39`.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/logic.js b/sis-06/code/logic.js
index 87205d4..701e00b 100644
--- a/sis-06/code/logic.js
+++ b/sis-06/code/logic.js
@@ -19,9 +19,36 @@ export function decide(raw, accepted, today) {
   return { ok: true, entry: { name, email, topic, date, start, end: fromMinutes(endMin), startMin, endMin } };
 }
 
+const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;
+const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
+function minutesOf(t) {
+  const m = TIME_RE.exec(t);
+  return m ? Number(m[1]) * 60 + Number(m[2]) : NaN;
+}
+
+// Check what the store returned. The minutes are recomputed from the "HH:MM" strings, so the
+// overlap check and the list can never disagree. Throws on anything unreadable.
+export function normalize(entries) {
+  if (!Array.isArray(entries)) throw new Error('stored data is not a list');
+  return entries.map((e) => {
+    if (!e || typeof e !== 'object' || !DATE_RE.test(e.date)) throw new Error('bad stored entry');
+    const startMin = minutesOf(e.start);
+    const endMin = minutesOf(e.end);
+    if (!(startMin < endMin)) throw new Error('bad stored entry');
+    return { ...e, startMin, endMin };
+  });
+}
+
 // Decide and, if accepted, save. -> { ok, message, entries }
+// If the saved list cannot be read, nothing is written: overwriting it would lose the
+// requests already accepted.
 export function submit(raw, store, today) {
-  const accepted = store.load();
+  let accepted;
+  try {
+    accepted = normalize(store.load());
+  } catch {
+    return { ok: false, message: MESSAGES.save, entries: [] };
+  }
   const d = decide(raw, accepted, today);
   if (!d.ok) return { ok: false, message: d.error, entries: accepted };
   const next = [...accepted, d.entry];
diff --git a/sis-06/code/view.js b/sis-06/code/view.js
index 3302bd5..4107012 100644
--- a/sis-06/code/view.js
+++ b/sis-06/code/view.js
@@ -1,19 +1,13 @@
 // view.js - user-facing output: reads the form, shows the result and the list.
 // All text goes through textContent, never innerHTML.
-import { submit } from './logic.js';
-import { TOPICS } from './validate.js';
+import { submit, normalize } from './logic.js';
+import { TOPICS, MESSAGES } from './validate.js';
 
 const KEY = 'consultation-requests';
 
 const store = {
-  load() {
-    try {
-      const data = JSON.parse(localStorage.getItem(KEY) || '[]');
-      return Array.isArray(data) ? data : [];
-    } catch {
-      return [];
-    }
-  },
+  // Throws if the saved data is not valid JSON; logic.normalize checks the rest.
+  load() { return JSON.parse(localStorage.getItem(KEY) || '[]'); },
   save(entries) { localStorage.setItem(KEY, JSON.stringify(entries)); },
 };
 
@@ -52,4 +46,10 @@ form.addEventListener('submit', (ev) => {
   renderList(out.entries);
 });
 
-renderList(store.load());
+try {
+  renderList(normalize(store.load()));
+} catch {
+  renderList([]);
+  result.textContent = MESSAGES.save;
+  result.className = 'error';
+}
```

The re-test (the real output, or the T-cases run again and their results):

```text
Before the fix (same script, Chromium):
--- finding 1a: entry without startMin/endMin, then book 10:00 the same day
result: Accepted: 2027-02-15 10:00-10:30, Backend
stored: [{"date":"2027-02-15","start":"10:00","end":"11:00","topic":"Other","name":"X"},{"name":"Ana Test","email":"ana@example.com","topic":"Backend","date":"2027-02-15","start":"10:00","end":"10:30","startMin":600,"endMin":630}]
--- finding 1b: [null]
result: ""
page errors: Cannot read properties of null (reading 'date') | Cannot read properties of null (reading 'date')
--- finding 2: truncated JSON, then a valid booking
result: Accepted: 2027-02-17 12:00-12:30, Backend
stored: [{"name":"Ana Test","email":"ana@example.com","topic":"Backend","date":"2027-02-17","start":"12:00","end":"12:30","startMin":720,"endMin":750}]

After the fix:
--- finding 1a: entry without startMin/endMin, then book 10:00 the same day
result: This time is already taken.
stored: [{"date":"2027-02-15","start":"10:00","end":"11:00","topic":"Other","name":"X"}]
--- finding 1b: [null]
result: "Could not save the request. Try again later."
page errors: 
--- finding 2: truncated JSON, then a valid booking
result: Could not save the request. Try again later.
stored: [{"date":"2027-02-15"

T1-T11 in Chromium after the fix: all 11 give the expected message (stored 1, then 2 entries), as before.
```

### 6.4 The second fix

**Finding:** #4

**What I changed, and why:** every case in `code/test.mjs` now carries its expected message and the
expected number of saved entries; the runner prints PASS/FAIL per case and exits 1 if any case
fails, so a broken rule can no longer pass unnoticed. Commit `897004f`.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/test.mjs b/sis-06/code/test.mjs
index 32990d0..40f2a05 100644
--- a/sis-06/code/test.mjs
+++ b/sis-06/code/test.mjs
@@ -8,20 +8,28 @@ const broken = { load: () => saved, save: () => { throw new Error('QuotaExceeded
 
 const base = { name: 'Ana Test', email: 'ana@example.com', topic: 'Web development', date: '2027-02-15', start: '10:00', duration: 30 };
 const cases = [
-  ['T1', base, memory],
-  ['T2', { name: 'Eve Test', email: 'eve@example.com', topic: 'Backend', date: '2027-02-15', start: '18:00', duration: 60 }, memory],
-  ['T3', { name: 'Bob Test', email: 'bob@example.com', topic: 'Security', date: '2027-02-15', start: '18:30', duration: 60 }, memory],
-  ['T4', { name: '', email: 'ana2@example.com', topic: 'Other', date: '2027-02-16', start: '11:00', duration: 30 }, memory],
-  ['T5', { name: 'Fay Test', email: 'fay@', topic: 'Other', date: '2027-02-16', start: '11:00', duration: 30 }, memory],
-  ['T6', { name: 'Cara Test', email: 'cara@example.com', topic: 'Backend', date: '2027-02-13', start: '12:00', duration: 30 }, memory],
-  ['T7', base, memory],
-  ['T8', { name: 'Gus Test', email: 'gus@example.com', topic: 'Security', date: '2027-02-17', start: '14:00', duration: 30 }, broken],
-  ['T9', { name: 'Hal Test', email: 'hal@example.com', topic: 'Backend', date: '2026-01-05', start: '12:00', duration: 30 }, memory],
-  ['T10', { name: 'Ivy Test', email: 'ivy@example.com', topic: 'Other', date: '2027-02-16', start: '09:30', duration: 30 }, memory],
-  ['T11', { name: 'Dan Test', email: 'dan@example.com', topic: 'Other', date: '2027-02-15', start: '10:00', duration: 60 }, memory],
+  ['T1', base, memory, 'Accepted: 2027-02-15 10:00-10:30, Web development', 1],
+  ['T2', { name: 'Eve Test', email: 'eve@example.com', topic: 'Backend', date: '2027-02-15', start: '18:00', duration: 60 }, memory, 'Accepted: 2027-02-15 18:00-19:00, Backend', 2],
+  ['T3', { name: 'Bob Test', email: 'bob@example.com', topic: 'Security', date: '2027-02-15', start: '18:30', duration: 60 }, memory, 'The consultation must end by 19:00.', 2],
+  ['T4', { name: '', email: 'ana2@example.com', topic: 'Other', date: '2027-02-16', start: '11:00', duration: 30 }, memory, 'Enter your name (2-60 characters).', 2],
+  ['T5', { name: 'Fay Test', email: 'fay@', topic: 'Other', date: '2027-02-16', start: '11:00', duration: 30 }, memory, 'Enter a valid e-mail address.', 2],
+  ['T6', { name: 'Cara Test', email: 'cara@example.com', topic: 'Backend', date: '2027-02-13', start: '12:00', duration: 30 }, memory, 'Choose a weekday (Monday-Friday).', 2],
+  ['T7', base, memory, 'This time is already taken.', 2],
+  ['T8', { name: 'Gus Test', email: 'gus@example.com', topic: 'Security', date: '2027-02-17', start: '14:00', duration: 30 }, broken, 'Could not save the request. Try again later.', 2],
+  ['T9', { name: 'Hal Test', email: 'hal@example.com', topic: 'Backend', date: '2026-01-05', start: '12:00', duration: 30 }, memory, 'The date is in the past.', 2],
+  ['T10', { name: 'Ivy Test', email: 'ivy@example.com', topic: 'Other', date: '2027-02-16', start: '09:30', duration: 30 }, memory, 'Consultations start at 10:00 or later.', 2],
+  ['T11', { name: 'Dan Test', email: 'dan@example.com', topic: 'Other', date: '2027-02-15', start: '10:00', duration: 60 }, memory, 'This time is already taken.', 2],
 ];
 
-for (const [id, input, store] of cases) {
+// Each case: [id, input, store, expected message, expected number of saved entries afterwards].
+// The cases share one store and must run in order (T7 and T11 depend on T1), as in report.md.
+let failed = 0;
+for (const [id, input, store, message, count] of cases) {
   const out = submit(input, store, TODAY);
-  console.log(`${id}: ${out.message} | entries: ${saved.length}`);
+  const ok = out.message === message && saved.length === count;
+  if (!ok) failed++;
+  console.log(`${ok ? 'PASS' : 'FAIL'} ${id}: ${out.message} | entries: ${saved.length}` +
+    (ok ? '' : `   (expected: ${message} | entries: ${count})`));
 }
+console.log(`${cases.length - failed}/${cases.length} passed`);
+process.exit(failed ? 1 : 0);
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ node test.mjs
PASS T1: Accepted: 2027-02-15 10:00-10:30, Web development | entries: 1
PASS T2: Accepted: 2027-02-15 18:00-19:00, Backend | entries: 2
PASS T3: The consultation must end by 19:00. | entries: 2
PASS T4: Enter your name (2-60 characters). | entries: 2
PASS T5: Enter a valid e-mail address. | entries: 2
PASS T6: Choose a weekday (Monday-Friday). | entries: 2
PASS T7: This time is already taken. | entries: 2
PASS T8: Could not save the request. Try again later. | entries: 2
PASS T9: The date is in the past. | entries: 2
PASS T10: Consultations start at 10:00 or later. | entries: 2
PASS T11: This time is already taken. | entries: 2
11/11 passed
exit code: 0

With OPEN_MIN changed to 9:00 in validate.js (then restored):
FAIL T10: Accepted: 2027-02-16 09:30-10:00, Other | entries: 3   (expected: Consultations start at 10:00 or later. | entries: 2)
FAIL T11: This time is already taken. | entries: 3   (expected: This time is already taken. | entries: 2)
9/11 passed
exit code: 1
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Visitors' names and e-mail addresses; the list of accepted requests (David's calendar for consultations); the integrity of the "free slot" rule |
| Trust boundaries | Code-based: everything typed into the form and everything read back from `localStorage` is untrusted; the browser is the only place the rules run (no server). Low-code: Google's servers and the sheet's sharing settings; whoever can edit the sheet controls the inputs and the formulas |
| Attack surfaces | The six form fields; `localStorage` (editable in DevTools or by any script on the same origin); in Sheets, the sharing link and edit access |
| Likely misuse | Script or HTML typed into the name to run in the list (XSS); booking every slot to block others; editing `localStorage` to remove other bookings or skip the rules; in Sheets, sharing "anyone with the link" and exposing every name and e-mail |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Every field through `validate.js` (length, pattern, list, range); stored data through `normalize` (after fix 1) | ok | T1-T11 PASS; DAST rows 3-5 below: a 5000-character name and durations -30 and 45 added via DevTools are rejected |
| Injection or XSS | Output sinks in `code/*.js`; hostile names submitted in the browser | ok | No `innerHTML`, `eval` or `document.write` (SAST below); `<img src=x onerror=alert(2)>` is listed as text, 0 `<img>` elements, 0 dialogs (DAST) |
| Permissions | Who can change the accepted list | issue | Code-based: anyone at that browser can edit `localStorage` and remove or add bookings; the rules run only on the client (review finding 8). Acceptable for a single-device prototype; a real deployment needs a server that re-checks the rules |
| Public sharing | Sheets sharing setting; the code-based page | ok | The sheet is private ("Access settings": only the owner); the code-based page runs on `localhost` only and is not deployed |
| Secrets | `sis-06/` for keys, tokens, `.env` | ok | No keys of any kind: neither version calls an API; the checker's C2 scan passes |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Reading the source without running it, looking for dangerous patterns | `grep -nE "innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\(|new Function" code/*.js code/*.html`; plus the AI review (section 6) | One match only: the comment `// All text goes through textContent, never innerHTML.` in `view.js:2`. No dangerous sink |
| DAST | Running my own app and feeding it hostile input while watching what happens | Playwright on `http://localhost:8765` (my machine only): script tag and `<img onerror>` in the name, a 5000-character name, durations -30 and 45 injected through DevTools | No script ran, no dialog; the long name and both durations rejected with the right messages (output below) |
| SCA | Checking the third-party libraries a project depends on for known vulnerabilities | Looked for a dependency manifest in `code/` | n/a: there is no `package.json` and no import outside the three own modules, so there is nothing to audit (`npm audit` has no input). Node and Python are used only to run tests and a local server |

DAST output (2026-12-06):

```text
1 script in name: Accepted: 2027-03-01 10:00-10:30, Other
2 img onerror in name: Accepted: 2027-03-01 11:00-11:30, Other
  list item text: 2027-03-01 11:00-11:30 - Other (<img src=x onerror=alert(2)>) | <img> elements in list: 0 | dialogs: 0
3 name of 5000 chars: Enter your name (2-60 characters).
4 duration -30 (option added via DevTools): Choose 30 or 60 minutes.
5 duration 45 (option added via DevTools): Choose 30 or 60 minutes.
```

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

The building assistant (Claude Code in VS Code, agentic) could read and write every file in the
repository and run shell commands (git, node, python, Playwright) with David's permission settings,
and it drove David's Chrome through the Claude in Chrome extension to build the Google Sheet. The
reviewing assistant had no tools at all (`--tools ""`): it could only read the pasted code and answer.
Neither version contains a model: no text a visitor types is ever sent to an LLM, so there is no
prompt-injection path in the product. The exposure is in the workflow: a web page or file the agent
reads could contain instructions; the agent treated such content as data only.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | 2 |
| Implementation | 2 | 2 |
| Debugging | 5 | 2 |
| Testing | 3 | 1 |

Wall-clock minutes of the Claude Code session, from its time log (2026-12-06, 19:53-20:27), not
David's own working time. Code: setup = branch and folder; implementation = writing the three
modules and the page; debugging = the Playwright import path and the two review fixes; testing = the
Node and Chromium runs. The 22 minutes the read-only review took (two attempts) are not in the table.
Low-code: setup = new sheet, locale and time zone; implementation = pasting inputs and formulas;
debugging = the empty-string paste error and one extra `)`; testing = reading the results and the
export.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 11/11 | 10/11 | Section 5: low-code T8 is `NOT RUN` (no way to fail a save) |
| Customization | Any rule, message, layout or behaviour; a real form with a result line and a list | Rules limited to one formula per row; no form, no styling of the message, the user edits rows | `code/` vs `lowcode/formulas.md`; section 4.3 rows 2 and 5 |
| Maintainability | Three modules with one job each; a rule change is one line in `validate.js` plus a test that fails if it breaks (`test.mjs` exits 1) | One 1105-character nested formula copied into every row; a change must be pasted into all rows, and an edited row changes silently | Section 6.4 re-test; formula length measured in the sheet |
| Security controls | Input validation, `textContent` output (no XSS in DAST), refuses corrupt stored data (fix 1); but data editable in the browser and rules only on the client | Google account access control, sheet private; anyone with edit access can change inputs and formulas; no XSS surface | Section 7.2, DAST output |
| Portability / versioning | Plain files in git: every change has a diff (`git log -- sis-06/code`, 5 commits); runs in any browser | Lives in Google's cloud; versions only in Sheets' version history, no diff in git; export to CSV/XLSX loses the Sheets-only functions (`__xludf.DUMMYFUNCTION`) | `lowcode/consultation-requests.xlsx` |
| Cost | 0: no dependencies, runs from any static host or locally | 0: free Google account | Section 1 |

### 8.3 My selection

**Selected:** low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

David's choice. For this feature the deciding point is where the requests end up. The code-based
version keeps them in the visitor's own `localStorage`, so David would never see them without adding
a server (section 7.2, permissions). The sheet already stores every request in David's Google account,
readable from any device, and it computed the same results for every case it could run (10/11, the
missing one is T8, which the platform cannot fail on purpose). The price is lower maintainability and
no git history (section 8.2), which is acceptable for one small form with eleven rules.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Finding 1 (unchecked stored entries: double booking, crash on `null`), finding 2 (corrupt JSON overwritten, data loss), finding 4 (`test.mjs` could not fail), finding 6 (emoji name, `3e1` duration, `a@b..c` accepted) |
| Fixes | Fix 1, `3d20c39`: `normalize` checks stored data, never overwrites unreadable data (findings 1, 2). Fix 2, `897004f`: assertions and exit code in `test.mjs` (finding 4) |
| Remaining limitations | Finding 6 not fixed; low-code has no form (requests typed as rows) and T8 cannot be run there; the formula is copied per row; `TODAY()` recalculates on every open; no cancellation, no e-mail confirmation |
| Residual security risks | Low-code: anyone given edit access can change rows and formulas, and sharing the sheet by link would expose every name and e-mail. Code-based: rules only on the client, data editable in DevTools. Neither re-checks rules on a server |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

David's decision, for the selected low-code version. Every case it can run gives the expected result
(section 5: T1-T7 and T9-T11 PASS; no code-based case is FAIL). The conditions come from section 7
and 9.1: (1) the sheet stays private, never shared by link, because it holds names and e-mails;
(2) visitors get a Google Form that appends rows, since today requests are typed by hand (section 4.4);
(3) the formula columns are protected so an edit to one row cannot change its rule; (4) T8 stays
open until a failure path can be observed.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude Code (VS Code extension, agentic session), 2026-12-06 |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | Do SIS 06 from the README with David's choices (consultation request, Google Sheets, standalone HTML/JS): write the contract and T1-T11, then the code-based version, then build the sheet |
| Output I used | `code/validate.js`, `code/logic.js`, `code/view.js`, `code/index.html`, `code/test.mjs`; the Sheets formula in `lowcode/formulas.md` |
| Problems I found in it | The first formula had one `)` too many and empty strings `""` that broke on paste (syntax error in all rows); the Playwright import used a `C:/` path that Node's ESM loader rejects; review findings 1, 2, 4 and 6 were in this code |
| Changes I made | Formula rewritten (one `)` removed, `-1` instead of `""`); import path changed to `file:///`; fixes 1 and 2 (sections 6.3-6.4); rule order R9/R10 swapped in the contract |
| Verification sources | T1-T11 in Chromium via Playwright and in Node; the sheet's computed values and CSV export; the browser console for page errors |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude Code headless (`claude -p --safe-mode --tools ""`), 2026-12-06 |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | Read-only review of the five code files in five areas (correctness, security, maintainability, testing, failure handling), at most 10 findings with reproduction steps; no file changes |
| Output I used | Findings 1, 2, 4 (fixed), 6 (confirmed, not fixed), 8 (used in section 7.2 permissions) |
| Problems I found in it | Finding 3 was unsupported: it compared the code to the short contract in the prompt, not to section 2.3. Finding 5 could not be reproduced on Node 22 (plausible). The answer claims its tool calls returned empty output, but the session had no tools. The first attempt was refused by the safety filter |
| Changes I made | Investigated each claim by running it (section 6.2) before labelling; only confirmed findings were fixed |
| Verification sources | `investigate.mjs` runs in Chromium (before and after fix 1); `node test.mjs` with `OPEN_MIN` broken; Node REPL calls of `validate`; report section 2.3 |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L16 | The reflection (§10) must be written by David in his own words, without the assistant; it is not written at the time of this run. |
