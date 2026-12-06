# Week 12 — Lab report

**Name:** David Torossyan
**Group:**
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | `new` |
| Baseline commit — Part 1, step 5 | `fad9dcd` |
| Code-based stack (language, framework, test runner) | plain HTML + JavaScript (classic `<script>` files, no framework, no build step), tests with Node 22's built-in `node:test` |
| Low-code builder | LibreOffice Calc 24 (spreadsheet with cell formulas, data-validation lists, no macros), free and open source |
| Assistant (tool) | Claude Code: headless `claude -p` with tools disabled for the two deck prompts; an agentic Claude Code session (VS Code) for everything else — see `AI_USAGE.md` |
| Its exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5), Claude Code v2.1.332 |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer (Windows 10, Node 22.16.0); the page opened in Playwright's Chromium |

Starting point `new`: Weeks 08, 10 and 11 were not done, so `app/` started as a plain HTML form
with no rules (the baseline commit).

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `fad9dcd` |
| The availability function (file and name) | none yet: `app/index.html` is only the form, the button does nothing (starting point `new`) |
| The booking data the page holds now | Room A-101 (fictional), one booking: B1 10:00-11:00. No B2 yet |
| The behaviour I expect, in one sentence | The page shows the form with now 09:00, start 11:30, duration 60, and "Not implemented yet."; pressing the button reloads the page and decides nothing |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
none: the starting point is a static HTML form with no JavaScript and no package.json,
so there is no test runner and nothing to test yet; node:test files come with the build.
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

`evidence/baseline.png`: the starting page at 1280 px, taken with Playwright's Chromium at `fad9dcd`.
It shows the form (current time 09:00, start 11:30, duration 60, the unticked "Room blocked" box),
the text "Not implemented yet." and one booking, B1 10:00-11:00.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->

As a student, I want to enter a start time and a duration for Room A-101 and see at once whether
the room is available and why not, so that I only ask for a slot that can really be booked.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` ≤ `now` → `isAvailable` false, `reasonCode` `past_time`, message "Choose a start time later than now." (rule 2) | cell `reasonCode` formula: `start<=now` → `past_time`, same message in cell `message` (rule 2) |
| SC2 | Duration must be greater than zero and at most 120 minutes. | not a whole number, ≤ 0 or end after 24:00 → `invalid_time` (rule 1); > 120 → `too_long` (rule 3); each with its message | same two branches in the `reasonCode` formula, in the same order; the duration cell is free text so `0`, `121` and `abc` can be typed |
| SC3 | Overlapping bookings are unavailable. | `start < b.end && end > b.start` for B1 or B2 → `overlap`, message names the booking (rule 5) | `SUMPRODUCT` over the Bookings sheet with the same strict `<` / `>` → `overlap` (rule 5) |
| SC4 | Blocked room is unavailable. | "Room blocked" checkbox ticked → `room_blocked`, "Room A-101 is blocked." (rule 4) | `roomBlocked` cell (list yes/no) = yes → `room_blocked` (rule 4) |
| SC5 | Display a clear decision without changing existing bookings. | result panel shows Available/Unavailable, the code and the message; the bookings list is a frozen array the check only reads | `isAvailable`, `reasonCode`, `message` cells; B1 and B2 sit on a separate Bookings sheet that no formula writes to |
| SC6 | Invalid input receives understandable feedback. | the message is a full sentence shown as text (never HTML), e.g. "Enter a duration from 1 to 120 minutes." | the `message` cell holds the same sentences, chosen by the `reasonCode` |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | a time `HH:MM`, the same day | HTML `<input type="time" id="start">` | cell `Check.B4`, text `HH:MM` |
| `durationMinutes` | a whole number of minutes (anything may be typed; rule 1 rejects non-whole and ≤ 0) | HTML `<input type="text" id="duration">`, free text on purpose so `abc` reaches validation | cell `Check.B5`, free text |
| `roomBlocked` | yes / no | HTML `<input type="checkbox" id="blocked">` | cell `Check.B6`, data-validation list `yes`,`no` |
| `now` | a time `HH:MM` (09:00 in the tests) | HTML `<input type="time" id="now">`, default 09:00 | cell `Check.B3`, default `09:00` |
| `bookings` | the fixed list B1 10:00-11:00, B2 14:00-15:00, never changed by a check | a frozen constant array `BOOKINGS` in `availability.js`, listed under "Existing bookings" | sheet `Bookings`, rows B1 and B2 (id, start, end) |
| `isAvailable` | true / false | result panel: "Available" / "Unavailable" plus `isAvailable: true/false` | cell `Check.B9`, formula, TRUE / FALSE |
| `reasonCode` | one of `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available` | result panel, `reasonCode: …` | cell `Check.B10`, formula |
| `message` | a sentence the student sees | result panel, set with `textContent` | cell `Check.B11`, formula |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/validation.js` — `validateRequest()` (with `parseTime`, `parseDuration`) | rule 1: turns the raw form strings into minutes, or returns the `invalid_time` decision |
| Availability calculation | `app/availability.js` — `checkAvailability()` | rules 2–6 in order on validated input, holds the frozen `BOOKINGS` (B1, B2); no DOM, no clock |
| UI display | `app/ui.js` — `renderResult()`, `renderBookings()` | reads the form, calls `checkAvailability`, writes the verdict, `reasonCode` and message with `textContent` |

### 4.2 How to run it

```text
cd week-12/app
npm test                       # node --test: 37 tests, Node 22, no dependencies
# the page: open app/index.html in a browser (classic scripts, works from file:// too)
```

Output of `npm test` at the build commit (tail):

```text
1..6
# tests 37
# suites 6
# pass 37
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 118.5185
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my plain HTML/JavaScript page (classic <script> files loaded from index.html, no framework, no build step; tests with Node 22 node:test). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.

[then, in the same message: README §3 "The common contract" verbatim, app/index.html and
app/style.css as they were at the baseline. The full text is chat/turn_impl.txt]
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
  # Smart Campus Availability Contract: Implementation

I can't run Node or a browser here, so **I have not executed these tests and I am not reporting any results.** The section "How to run" below lists what to run and what to check.

  ## Design

'''
app/
  index.html          ← loads the two classic scripts (rules first)
  style.css           ← small additions for the result states
  booking-rules.js    ← deterministic rules: no DOM, no clock, no globals except one namespace
  app.js              ← presentation only: reads the form, calls the rules, renders text
tests/
  booking-rules.test.js  ← node:test suite: T1–T8, rule order, edges, SC6 messages
'''

- **`booking-rules.js`** is a pure function: `checkAvailability({ start, durationMinutes, roomBlocked, now, bookings }) → { isAvailable, reasonCode, message }`.
  - It never reads `Date`, so `now` is always an input.
  - It never touches the DOM.
  - It never mutates `bookings`, and the fixed list is also frozen.
  - It works as a classic `<script>`, where it exposes `window.BookingRules`. It also works under `require()` in Node, so the browser and the tests run the same file.
- **`app.js`** only converts form values to the contract's input, then renders the output and the bookings list.
- The field names and the six codes are spelled exactly as in §3.2 and §3.3. The tests compare against string literals, not internal constants, so a renamed code makes the tests fail.

Before building, copy the Input and Expected columns of §3.5 into worksheet §6, as the lab requires. The suite below encodes the same table.

---

[... the full code of app/booking-rules.js, app/app.js, app/index.html, the style.css
addition and tests/booking-rules.test.js; unedited in chat/resp_impl.md ...]

  ## How to run

'''powershell
node --test tests/booking-rules.test.js
'''

What to check in the output:
- Every test is reported as passing.
- `# fail 0` appears at the end.

If any test fails, send me the output and I'll fix the code or the test, without changing the expected values from §3.5.

To check the page manually, open `app/index.html` and enter T1–T7 by hand. After each check, the bookings list should still show exactly B1 and B2.

If your project's `package.json` contains `"type": "module"`, rename the test file to `booking-rules.test.cjs`. That keeps `require()` working, and the rules file still loads because CommonJS is detected via `module`.

  ## Limitations

1. **The presentation layer has no automated tests.** `app.js` has no DOM test because Node has no DOM and you have no jsdom or build step. It is kept very thin to limit risk. Verify it manually with T1–T7 in a browser.
2. **Times must be strict `HH:MM`, same day.** Values like `9:00` or `09:00:00` are rejected as `invalid_time`. Browser `<input type="time">` without a `step` attribute produces `HH:MM`, but the display format depends on the locale. Booking ends of `24:00` in the data are not supported, which the fixed data doesn't need.
3. **Some inputs map to `invalid_time` by my choice.** §3.3 only lists duration and end-after-24:00 under rule 1. I chose to treat an empty or unreadable `start` or `now` as `invalid_time` as well, because it is the closest of the six codes. Tell me if your worksheet says otherwise.
4. **Only the first overlap is reported.** It is the first in list order. This can't come up with B1 and B2, since no request of 120 minutes or less can span both.
5. **`roomBlocked` throws on unexpected values.** It throws a `TypeError` for anything other than `true`, `false`, `"yes"` or `"no"`. That is a programmer error, not user feedback, and the checkbox always supplies a boolean.
6. **Overall scope.** There is no persistence, no login, no real clock, and a single fictional room, as the contract requires. "Explain availability" from Week 11 is not included. Your existing Week 10 AC1–AC6 suite is untouched. The new tests use T1–T8 and SC naming only.
```

The answer is pasted unedited except two things: the code blocks are cut (marked), and its
Markdown heading lines are indented two spaces and its ``` fences shown as ''' so they do not
break this worksheet. The byte-for-byte answer is `chat/resp_impl.md`.

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/booking-rules.js` (proposed) → `app/validation.js` + `app/availability.js` | the pure rules: parsing, rule 1–6 in order, frozen B1/B2 | modify | the rules are kept word for word, but split in two so validation and the availability calculation are separate parts (README Part 3.3); `availability.js` `require`s `validation.js` in Node and reads `window.Validation` in the browser. No rule changed |
| `app/app.js` (proposed) → `app/ui.js` | presentation: reads the form, renders with `textContent`, re-renders the bookings | modify | renamed only, so the three parts are named validation / availability / ui; code unchanged |
| `app/index.html` | loads the scripts with `defer`, adds B2, `aria-live` result, `inputmode=numeric` | modify | accepted, but it loads three scripts (`validation.js`, `availability.js`, `ui.js`) instead of two |
| `app/style.css` | four rules for the result panel | accept | colours only, no layout change; the page already fits 375 px |
| `tests/booking-rules.test.js` → `app/tests/booking-rules.test.js` | 37 `node:test` cases: T1–T8, rule order, boundaries, invalid input, messages | modify | moved under `app/` and the `require` path changed to `../availability.js`; no expected value changed |
| `app/package.json` (not proposed) | — | — | added by the session: only a `test` script. The first version `node --test tests/` failed on Node 22 (`MODULE_NOT_FOUND`: a folder is not accepted), changed to `node --test` |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

`code-desktop.png`: 1280 px wide, T1 entered, the panel shows "Available: Room A-101 is available
11:30-12:30. (available)" and the bookings B1, B2. `code-narrow.png`: 375 × 812 (an iPhone-sized
viewport in Playwright's Chromium), T2 entered, "Unavailable: Overlaps the existing booking B1
10:00-11:00. (overlap)". At 375 px `document.documentElement.scrollWidth` was 375, so there is no
sideways scroll. Nothing had to change: the form is a one-column grid with a 640 px max width.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | LibreOffice Calc 24 (desktop spreadsheet): cell formulas, a data-validation list, two sheets; no macros, no Basic |
| Plan (must be a free one: say so) | free: LibreOffice is free and open-source software (MPL 2.0), no account and no plan at all |
| Built-in AI used (`no`, or `yes` and for what) | no (Calc has none). The formulas were written by the agentic Claude Code session, see 5.4 |
| Export (what is in `lowcode/`) | `smart-campus-lowcode.ods` (the workbook itself, open format), `formulas.txt` (every cell's content and formula, dumped from the workbook), `build_and_run.py` (the script that built it through LibreOffice's UNO API and ran T1–T8) |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | cell `Check.B4`, text format `@`, `HH:MM` |
| Duration control | cell `Check.B5`, text format `@`, free text |
| Room-status control | cell `Check.B6`, data-validation list `yes` / `no` (error on anything else) |
| Current-time control | cell `Check.B3`, text, set to `09:00` |
| Bookings data (where B1 and B2 live) | sheet `Bookings`, rows 2–3: id, start, end as text, plus `startMin`/`endMin` formulas. No formula writes to it; requests are never stored as rows |
| Availability workflow (the rules, in order) | helper cells `Check.E3:E8` turn the inputs into minutes; `Check.B10` is one nested `IF` in the order of §3.3: invalid_time → past_time → too_long → room_blocked → overlap → available; `B9` and `B11` follow from `B10` |
| Expressions or scripts (paste each one) | the nine formulas below, and the two `startMin`/`endMin` formulas per booking row; all of them are in `lowcode/formulas.txt` |

```text
Check.E3	=IF(ISNA(REGEX(B3;"^([01][0-9]|2[0-3]):[0-5][0-9]$"));-1;VALUE(LEFT(B3;2))*60+VALUE(RIGHT(B3;2)))
Check.E4	=IF(ISNA(REGEX(B4;"^([01][0-9]|2[0-3]):[0-5][0-9]$"));-1;VALUE(LEFT(B4;2))*60+VALUE(RIGHT(B4;2)))
Check.E5	=IF(ISNA(REGEX(TRIM(B5);"^[+-]?[0-9]+$"));"";VALUE(TRIM(B5)))
Check.E6	=IF(OR(E4<0;E5="");"";E4+E5)
Check.E7	=IF(E6="";0;SUMPRODUCT((E4<Bookings.E2:E3)*(E6>Bookings.D2:D3)))
Check.E8	=IF(E7=0;"";IF(AND(E4<Bookings.E2;E6>Bookings.D2);Bookings.A2&" "&Bookings.B2&"-"&Bookings.C2;Bookings.A3&" "&Bookings.B3&"-"&Bookings.C3))
Check.B9	=IF(B10="available";"true";"false")
Check.B10	=IF(OR(E3<0;E4<0;E5="";E5<=0;E6>1440);"invalid_time";IF(E4<=E3;"past_time";IF(E5>120;"too_long";IF(B6="yes";"room_blocked";IF(E7>0;"overlap";"available")))))
Check.B11	=IF(B10="invalid_time";"Enter a duration from 1 to 120 minutes as a whole number, times as HH:MM, ending by 24:00.";IF(B10="past_time";"Choose a start time later than now ("&B3&").";IF(B10="too_long";"A booking can last at most 120 minutes.";IF(B10="room_blocked";"Room A-101 is blocked.";IF(B10="overlap";"Overlaps the existing booking "&E8&".";"Room A-101 is available "&B4&"-"&TEXT(E6/1440;"[HH]:MM")&".")))))
Bookings.D2	=VALUE(LEFT(B2;2))*60+VALUE(RIGHT(B2;2))
Bookings.E2	=VALUE(LEFT(C2;2))*60+VALUE(RIGHT(C2;2))
Bookings.D3	=VALUE(LEFT(B3;2))*60+VALUE(RIGHT(B3;2))
Bookings.E3	=VALUE(LEFT(C3;2))*60+VALUE(RIGHT(C3;2))
```

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| a time picker for `start` / `now` | none in a cell; a time typed into a normal cell turns into a number, so the cells are text and a `REGEX` checks `HH:MM` |
| naming the overlapping booking for any number of bookings | `overlapCount` (`SUMPRODUCT`) scales to any rows, but `overlapWith` (`E8`) is an `IF` written for exactly two rows; a third booking needs that formula edited |
| automated tests that run on every change | a spreadsheet has no test runner; T1–T8 were run by `build_and_run.py`, which sets the input cells and reads the formula results |
| the one unresolved defect (§7.2) | `overlapWith` assumes exactly two bookings; with a third row it can name the wrong booking. Left as is: the contract has two |
| a page a student opens in a browser | it is a file opened in LibreOffice; sharing it means sending the file | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

No result is mocked: every observed result in §6 is what the workbook's own formulas computed.
Three things to know:

- The workbook was **not clicked together in the Calc window**. The agentic session built it with
  a Python script through LibreOffice's UNO API (`lowcode/build_and_run.py`), which writes the same
  cells, formulas and validation list a person would.
- **T1–T8 were run by the same script**: it writes the inputs into `B3:B6`, recalculates and reads
  `B9:B11`. Nobody typed them into the open window.
- **The screenshots are LibreOffice's own PNG export** of the sheet (page 1 as it would print), not
  screen grabs of the Calc window, so they show cell values, not formulas or the toolbar.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

Code side: T1–T7 entered into the page in Playwright's Chromium (filled the form, pressed the
button, read `#result`). Low-code side: the inputs written into the workbook's input cells by
`lowcode/build_and_run.py`, the outputs read from its formula cells after recalculation.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available: Room A-101 is available 11:30-12:30. `available` | PASS | isAvailable true, `available`: Room A-101 is available 11:30-12:30. | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable: Overlaps the existing booking B1 10:00-11:00. `overlap` | PASS | isAvailable false, `overlap`: Overlaps the existing booking B1 10:00-11:00. | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable: Room A-101 is blocked. `room_blocked` | PASS | isAvailable false, `room_blocked`: Room A-101 is blocked. | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable: Enter a duration from 1 to 120 minutes, as a whole number. `invalid_time` | PASS | isAvailable false, `invalid_time`: Enter a duration from 1 to 120 minutes as a whole number, times as HH:MM, ending by 24:00. | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable: A booking can last at most 120 minutes. `too_long` | PASS | isAvailable false, `too_long`: A booking can last at most 120 minutes. | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable: Choose a start time later than now `09:00`. `past_time` | PASS | isAvailable false, `past_time`: Choose a start time later than now (09:00). | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available: Room A-101 is available 13:00-14:00. `available` | PASS | isAvailable true, `available`: Room A-101 is available 13:00-14:00. | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | after T1–T7 the list still shows B1 10:00-11:00, B2 14:00-15:00 (`BOOKINGS` is frozen; also the T8 tests in `npm test`) · `unchanged` | PASS | after T1–T7 the `Bookings` sheet holds exactly the rows B1 10:00 11:00 and B2 14:00 15:00 · `unchanged` | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

The times are wall-clock timestamps the agentic session logged with `date` at each phase boundary
(09:46:05 to 09:51:55 on 2026-12-06), rounded **up** to whole minutes. They measure an AI agent
working, not a person: a student would need far longer on both sides. Code: setup 0:36,
implementation 2:47 (including the assistant's answer), debugging under a minute, testing 0:16.
Low-code: no setup (LibreOffice was installed, no account), implementation 1:21 including the
T1–T8 run (testing is inside that script, so 0), debugging under a minute.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | 0 |
| Implementation | 3 | 2 |
| Debugging | 1 | 1 |
| Testing | 1 | 0 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 1 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | a `git diff` of plain-text `.js` files in the pull request, plus `npm test` (37 tests) | the `.ods` is a zip: git shows "binary file changed". A reviewer has to diff `formulas.txt` (re-exported by the script) or open both versions in Calc |
| How it is exported | it is already files: copy `app/` anywhere that serves static files | File → Save As (`.ods`, `.xlsx`, `.csv` of values only); the formulas only via a dump such as `formulas.txt` |
| How it is version-controlled | git, line by line | git stores the binary `.ods` whole on each change; meaningful history only for `formulas.txt` and the build script |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both builds returned the expected `reasonCode` for all eight cases (8/8 each), and both kept B1 and B2 unchanged (T8). | measured |
| Implementation + debugging took 4 min for the code build and 3 min for the workbook (§7.1, agent wall-clock). | measured |
| The code build has 37 automated tests; the workbook has none of its own, only the external run script. | measured |
| For a person the spreadsheet would be faster to change once, but slower to review, because its diff is binary. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | typed `abc`, `-5` and `<img src=x onerror=alert(1)>` as the duration; read how the message is written | ok | ok | code: all three → `invalid_time`; the message is set with `textContent` (`ui.js`), and after the XSS input `#result` contained 0 `<img>` elements. Calc: all three → `invalid_time`; a cell shows text, never renders HTML |
| Permissions and public sharing | where each build lives and who can open it | ok | ok | code: a static page in my repo, no server, no login; the repo itself is the only sharing. Calc: a local `.ods` file with no sharing link; anyone who gets the file can edit it (no sheet protection set), which is acceptable for fictional data |
| Secrets | searched both builds and the screenshots for keys and tokens | ok | ok | no key, token or password in `app/`, `lowcode/` or `evidence/`; neither build calls any service. The checker's A2 secret scan passes |
| Connector access | which data sources each build connects to | n/a | n/a | neither connects to anything: code has the bookings as a constant array, the workbook as a sheet; no database, API or external link (`formulas.txt` has no `WEBSERVICE` or external reference) |
| Dependency and platform updates (SCA) | `npm audit` on the code build; who patches the builder | ok | issue | code: `npm audit` → `found 0 vulnerabilities` (no dependencies at all; Node 22 runs the tests). Calc: patched only when the user updates LibreOffice; nothing in the file pins or checks the version, and an old Calc could open it with old bugs |
| Safe manual runtime checks (DAST) | the three hostile inputs above, on my own builds only | ok | ok | code: Playwright run on my local page, results in §8 row 1, no alert fired. Calc: the same inputs written into my own workbook by the run script, all `invalid_time` |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
