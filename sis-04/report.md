# SIS #04 — Report: Evolving the Smart Campus Room Availability Checker

<!-- The ONLY file you write prose in. Keep every numbered heading (## 1. … ## 10.), every
     ### sub-heading and every **Label:** word — the checker finds your answers by them.
     Replace every "(write here)" and "(paste here)". Delete these <!-- --> comments if you like. -->

## 1. Setup and starting point

<!-- Model: the exact model with its version, as the tool shows it ("ChatGPT" is a tool, not a
     model). If the tool does not show it, write: not displayed
     Starting point: week-08 | week-07 | sis-03 | starter   (README section 3)
     Baseline commit: the commit that brings your starting point into sis-04/app/ UNCHANGED —
     git rev-parse --short HEAD right after that commit. It is your "initial version". -->

| Item | Value |
| --- | --- |
| Assistant (tool) | Claude Code v2.1.332: headless `claude -p --safe-mode --tools "" --no-session-persistence` for the analysis and plan exchanges; the agentic Claude Code session (VS Code) for the code, tests and report, at David's request (AI_USAGE.md) |
| Assistant model | claude-opus-5-5 |
| Starting point | starter |
| Baseline commit | 19fb407 |
| Language (ts or js) | ts |
| Vitest version | 3.2.7 |
| Where I ran the tests | David's Windows 10 PC, Node.js v22.16.0, `npx vitest run` in `sis-04/app` |

The baseline commit holds the starter files byte for byte, plus the `package-lock.json` that `npm install` wrote.

### 1.1 Baseline run

<!-- Before you change anything: run the tests of your starting point inside app/ and paste the
     REAL output. No tests yet (starter, sis-03)? Paste the run anyway: Vitest prints
     "No test files found". That is your honest "original" number, 0/0. -->

```text
$ npx vitest run
 RUN  v3.2.7 C:/Temp/claude/s/056868497019/scratchpad/wts04/sis-04/app

No test files found, exiting with code 1

include: **/*.{test,spec}.?(c|m)[jt]s?(x)
exclude:  **/node_modules/**, **/dist/**, **/cypress/**, **/.{idea,git,cache,output,temp}/**, **/{karma,rollup,webpack,vite,vitest,jest,ava,babel,nyc,cypress,tsup,build,eslint,prettier}.config.*
```

## 2. Context for the assistant

### 2.1 Repository map

<!-- The concise map you gave the assistant: the files that matter and one line each on what
     they do. A tree is fine:  src/App.tsx — the page, holds the rooms and the form … -->

```text
- `app/src/App.tsx` (89 lines): the whole application. Holds the room data (`ROOMS`, 2 rooms: id, name, blocked, bookings), the time helpers `toMinutes` and `fmt`, the form state, and `check()`, which validates the inputs and decides Available / Unavailable (AC1-AC5) inline.
- `app/src/main.tsx`: mounts `App` into `#root`.
- `app/src/index.css`: page styles (one `.row` flex layout, result colours).
- `app/index.html`, `app/vite.config.ts`, `app/tsconfig.json`: Vite + React + TypeScript setup.
- `app/package.json`: scripts `dev`, `build`, `preview`, `test` (`vitest run`); no test files exist yet.
```

### 2.2 The context message as sent

<!-- The whole first message of your analysis chat: the map, AC1–AC6, F1–F5 and the constraints
     (no login, payments, live APIs or database; fictional data only). Unedited. -->

Sent to a fresh headless session (`chat/prompt1_analysis.txt`); the answer is `chat/resp1_analysis.md`
(exchange 1 in §8).

```text
Context for a code change. Please read all of it before answering.

Repository map (a Smart Campus Room Availability Checker, Vite + React + TypeScript):
- `app/src/App.tsx` (89 lines): the whole application. Holds the room data (`ROOMS`, 2 rooms: id, name, blocked, bookings), the time helpers `toMinutes` and `fmt`, the form state, and `check()`, which validates the inputs and decides Available / Unavailable (AC1-AC5) inline.
- `app/src/main.tsx`: mounts `App` into `#root`.
- `app/src/index.css`: page styles (one `.row` flex layout, result colours).
- `app/index.html`, `app/vite.config.ts`, `app/tsconfig.json`: Vite + React + TypeScript setup.
- `app/package.json`: scripts `dev`, `build`, `preview`, `test` (`vitest run`); no test files exist yet.

Acceptance criteria that must keep holding:
AC1 Reject start ≥ end and requests in the past.
AC2 Enforce the maximum allowed duration (120 minutes).
AC3 Reject a blocked room.
AC4 Reject overlaps; allow bookings that only touch at endpoints.
AC5 Return Available / Unavailable without changing booking data.
AC6 Clear, responsive feedback on desktop and mobile.

New feature (room selection): a fictional catalog of at least four rooms, each with ID, name, capacity, equipment list, blocked status and its own bookings. Show only rooms that satisfy the user's requirements. The availability check must use the chosen room's bookings.
F1 Capacity filter: room capacity must be greater than or equal to the requested attendees.
F2 Equipment filter: the room must contain ALL selected required items.
F3 A blocked room cannot be reported as available.
F4 Show a clear empty state when no rooms match.
F5 Changing the selected room must refresh the availability result appropriately.

Constraints: fictional data only; no login, payments, live APIs, database, network calls or browser storage. Target layout: src/rooms.ts (Room type + ROOMS), src/booking.ts (canBook({ start, end, now, blocked, bookings }) and checkRoom(rooms, roomId, request)), src/filter.ts (filterRooms(rooms, { attendees, equipment })), the page imports the rules and holds none. Tests with Vitest.

The current App.tsx:
import { useState } from 'react';

// Starter for SIS #04, for students with no Week 07 / Week 08 project (declare: starter).
// The availability decision lives INSIDE this component on purpose: your refactoring (Task 3)
// moves it into src/booking.ts as canBook({ start, end, now, blocked, bookings }), the rooms into
// src/rooms.ts and the new filter into src/filter.ts, without changing what AC1-AC6 decide.

type Interval = { start: number; end: number };
type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

const ROOMS: Room[] = [
  { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
];

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState('');

  const room = ROOMS.find(r => r.id === roomId)!;

  function check() {
    setResult(null);
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }
    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const n = toMinutes(now);
    if (!(s < e)) {
      setError('The end time must be after the start time.');
    } else {
      setError('');
    }

    let ok = true;
    if (!(0 <= s && s < e && e <= 1440)) ok = false;
    else if (!(s > n)) ok = false;
    else if (e - s > 120) ok = false;
    else if (blocked) ok = false;
    else {
      for (const b of room.bookings) {
        if (s < b.end && e > b.start) {
          ok = false;
          break;
        }
      }
    }
    setResult(ok);
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <div className="row">
        <label>Room
          <select value={roomId} onChange={e => setRoomId(e.target.value)}>
            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label>Current time<input type="time" value={now} onChange={e => setNow(e.target.value)} /></label>
        <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>End<input type="time" value={end} disabled={endOfDay} onChange={e => setEnd(e.target.value)} /></label>
        <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => setEndOfDay(e.target.checked)} /> Ends at 24:00</label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => setBlocked(e.target.checked)} /> Room blocked</label>
      </div>
      <button onClick={check}>Check availability</button>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <p className={`result ${result ? 'available' : 'unavailable'}`}>{result ? 'Available' : 'Unavailable'}</p>
      )}
      <h2>Existing bookings</h2>
      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>none</li>}</ul>
    </main>
  );
}

Task: list the maintainability risks in this code, each with the file/function it is in and the evidence. Then propose a plan of small, safe steps (smallest first) to add the feature and reach the target layout without breaking AC1-AC6. I want a plan, not a full rewrite: do not write any code yet.
```

## 3. Codebase analysis (Task 1)

### 3.1 Maintainability risks

<!-- At least three, found in YOUR starting code. "Where" names a file or a function(),
     e.g. src/App.tsx, check(). Evidence is what you saw, not what the assistant said.
     Priority: High / Medium / Low. -->

| # | Risk | Where (file / function) | Evidence | Priority |
| --- | --- | --- | --- | --- |
| 1 | The AC1-AC5 decision is inline in the component, so no unit test can reach it | `src/App.tsx`, `check()` | Lines 49-62 decide `ok` with inline `if`s and end in `setResult(ok)`; there is no exported function and no test file (baseline run: "No test files found") | High |
| 2 | "Blocked" is a page checkbox, not a property of the room: `Room.blocked` is never read, and the tick stays when the room changes, so F3 cannot hold per room | `src/App.tsx`, `check()` and the `blocked` state | `const [blocked, setBlocked] = useState(false)` (line 25), `else if (blocked) ok = false;` (line 53); `room.blocked` appears nowhere in `check()` | High |
| 3 | The result is not cleared or recomputed when the room changes: "Available" for one room stays on screen after picking another (F5) | `src/App.tsx`, the room `<select>` `onChange` | `onChange={e => setRoomId(e.target.value)}` (line 70) does not touch `result` | High |
| 4 | `start < end` is checked twice, for the message and for the decision, so both an error and "Unavailable" show together | `src/App.tsx`, `check()` | `if (!(s < e))` at line 43 and again inside `!(0 <= s && s < e && e <= 1440)` at line 50 | Medium |
| 5 | The room lookup uses a non-null assertion; once a filter can hide the selected room, `room` can be undefined | `src/App.tsx`, `const room = ROOMS.find(...)!` | line 32 | Medium |

### 3.2 Improvement plan — before editing

<!-- Numbered, in the order you will do it, smallest safe step first. Written BEFORE you change
     code: the commit that adds this section comes before the commit that changes app/src. -->

1. Extract `canBook({ start, end, now, blocked, bookings })` into `src/booking.ts`, copying the conditions of `check()` unchanged; the page calls it.
2. Add tests for AC1-AC5 and B1-B4 against `canBook`, from the criteria (not from the code), and run them green before anything else moves.
3. Move `Room` and `ROOMS` into `src/rooms.ts`; add `capacity` and `equipment`; grow the catalog to five fictional rooms (one blocked).
4. Add `checkRoom(rooms, roomId, request)` to `src/booking.ts`, test first (F3, F5 and an unknown id).
5. Replace the "Room blocked" checkbox with the room's own `blocked` (risk 2, F3).
6. Add `filterRooms` in `src/filter.ts`, test first (F1, F2, B5, B6, F4), then the filter controls and the empty state in the page.
7. Keep the selection valid when the filter hides it, and recompute the result for the selected room on every change (risk 3, risk 5, F5); add the INT test.
8. Show one message, either the input error or the result (risk 4); responsive layout for the new controls (AC6); `app/README.md`; diagrams.

### 3.3 One AI suggestion I rejected or modified

| Suggestion (as the assistant made it) | Decision | Why — with the AC, F-rule, test or file behind it |
| --- | --- | --- |
| "Optionally have the rules return a reason (\"in the past\", \"exceeds 120 min\", \"blocked\", \"overlaps 10:00–11:00\") alongside the boolean." (plan step 9) | Rejected | The interface of `canBook` is fixed as returning a boolean, "unchanged from Practice #07/#08" (README §7), and the checker reads it (A1, A6). A reason object would change every caller and every test. AC6 is met instead by one clear message in the page (plan step 8). |
| "Step 12 (optional): Component test for F4/F5. This needs new dev dependencies (`@testing-library/react`, `jsdom`)" | Rejected | INT is satisfied without new packages by a test that calls `filterRooms` and then `checkRoom` on its result (README §9 allows either); F4 is tested on `filterRooms` returning `[]`. Fewer dependencies, smaller supply chain. |

## 4. Feature extension (Task 2)

### 4.1 What I added

<!-- Short: the catalog (how many rooms, which equipment), how the filter is chosen on the page,
     what the empty state says, what happens to an old result when the room changes. -->

- **Catalog** (`src/rooms.ts`): five fictional rooms with every field filled: A-101 (8 seats,
  whiteboard, booking 10:00-11:00), B-204 (20, projector + whiteboard, free), Lab C-310 (30,
  projector + computers, booking 11:00-13:00), Studio D-012 (12, projector + video-conf +
  whiteboard, **blocked**), Meeting E-115 (4, video-conf, booking 12:00-12:30). Equipment names:
  `projector`, `whiteboard`, `video-conf`, `computers`.
- **Filter** (top of the page, "What do you need?"): a number input for attendees (minimum 1) and one
  checkbox per equipment item. The room list shows only rooms that pass `filterRooms`.
- **Empty state** (F4): instead of the room and time controls, an orange box: "No room has 40+ seats
  with projector. Lower the attendees or clear some equipment."
- **Changing the room** (F5): the result is computed during render as `checkRoom(ROOMS, room.id,
  request)` for the room selected now, so switching rooms recomputes it for the new room's own
  bookings; the result line names the room and the times. Editing a time clears the result until
  "Check availability" is pressed again. If the filter hides the selected room, the first matching
  room is selected.
- The "Room blocked" checkbox is gone: blocked now comes from the room (risk 2, F3).

### 4.2 Demonstration

<!-- One row per screenshot in evidence/. Say what is on it: the filter values, the rooms shown,
     the room selected, the times entered and the result. -->

| Screenshot | What it shows |
| --- | --- |
| `evidence/filter-match.png` | Attendees 10, `projector` ticked: the list holds exactly B-204 (20 seats), Lab C-310 (30) and Studio D-012 (12, blocked). A-101 (8 seats) and E-115 (4 seats, no projector) are gone. |
| `evidence/filter-empty.png` | Attendees 40, `projector` ticked: no room has 40 seats, so the orange empty-state message (F4) replaces the room and time controls. |
| `evidence/switch-a.png` | No filter (1 attendee). Room A-101, current time 09:00, 10:30-11:30, checked: "Room A-101, 10:30–11:30: Unavailable" (overlaps its 10:00-11:00 booking). |
| `evidence/switch-b.png` | The same times, room switched to B-204 without pressing the button again: "Room B-204, 10:30–11:30: Available" (B-204 has no bookings), F5. |
| `evidence/narrow.png` | 375 px wide, portrait: the fieldsets stack in one column, B-204 10:30-11:30 Available; nothing is cut off (AC6). |

## 5. Refactoring (Task 3)

<!-- The diagrams are diagrams/before.puml and diagrams/after.puml (README section 8). -->

### 5.1 Module responsibilities after

| Module or component | Responsibility |
| --- | --- |
| `src/rooms.ts` | Data only: the `Room` type, `ROOMS` (5 rooms), `EQUIPMENT` (the checkbox list) |
| `src/booking.ts` | The rules: `canBook` (AC1-AC5, unchanged interface), `checkRoom` (finds the room, passes its own `blocked` and `bookings`, unknown id → false), constants `MAX_DURATION`, `DAY_END` |
| `src/filter.ts` | `filterRooms`: F1 capacity ≥ attendees, F2 every selected item present; returns a new array |
| `src/App.tsx` | The page: form state, filter controls, empty state, the result line; converts HH:MM to minutes; imports the rules and the data, holds neither |

### 5.2 Design decisions

<!-- At least two. The alternative is what you could have done instead (often what the assistant
     proposed). The why names an AC, an F-rule, a test or a risk from 3.1. -->

| Decision | Alternative I did not take | Why |
| --- | --- | --- |
| Blocked comes only from the room's data; the "Room blocked" checkbox was removed. Blocked rooms stay in the filtered list, labelled "blocked" | Keep the checkbox as an override, or hide blocked rooms | F3 is a property of each room; a page-wide checkbox applied to whatever room was selected (risk 2). Showing the room labelled tells the user why it is never Available instead of making it vanish |
| The result is derived during render from the stored request and the room selected now | Store the boolean result in state on click (the starter's way) and clear it on room change | A stored result went stale when the room changed (risk 3). Deriving it makes F5 hold by construction: there is no state to forget to reset |
| No per-rule reason text in the page | A `reason()` helper beside `canBook` that repeats its conditions to explain the decision (written, then removed before commit) | It would have been a second copy of AC1-AC4, exactly the duplication §5.3 removes; the result line names room, times and decision instead (AC6) |

### 5.3 Duplication removed

<!-- One row per duplicated location that is gone. Count what you can point at, nothing else. -->

| Before (file / function, what was repeated) | After (where it lives now) |
| --- | --- |
| `src/App.tsx` `check()`: `s < e` tested twice, line 43 for the error message and line 50 inside the decision | Once, in `canBook` (`src/booking.ts`); the page no longer tests the order of times |
| `src/App.tsx`: the room data (`ROOMS`) and the `Room`/`Interval` types defined inside the page module | `src/rooms.ts` (`Room`, `ROOMS`) and `src/booking.ts` (`Interval`), imported by the page, the filter and the tests |
| `src/App.tsx`: the literals `1440` (lines 41 and 50) and `120` (line 52) | `DAY_END` and `MAX_DURATION` in `src/booking.ts`, used by `canBook` and the page |

## 6. Automated tests (Task 4)

### 6.1 Test plan

<!-- One row per required ID. A test may carry several IDs in its title,
     e.g. test('T06 B1 AC2: exactly 120 minutes is available', …) covers B1 and AC2. -->

| ID | Test title (as in the file) | Input → expected |
| --- | --- | --- |
| AC1 | `AC1: start equal to end (720-720) is rejected` (+ reversed, before now, exactly now, one minute after now, ending at 24:00) | 720-720, now 540 → false; 750-720 → false; 480-510 → false; 540-570 → false; 541-571 → true; 1380-1440 → true |
| AC2 | `AC2 B1: exactly 120 minutes (720-840) is available` | 720-840 → true |
| AC3 | `AC3: a blocked room is rejected even when free (660-720)` | blocked, 660-720 → false |
| AC4 | `AC4 B4: a partial overlap (630-690) is rejected` (+ touching before, containing, same interval, two bookings) | booking 600-660; 630-690 → false; 570-600 → true; 570-690 → false; 600-660 → false; bookings 600-660 and 720-780, 750-800 → false |
| AC5 | `AC5: an Available check leaves the bookings unchanged` (+ `AC5: an Unavailable check (630-690) …`, `AC5: checkRoom does not change the catalog`) | 660-720 → true and 630-690 → false, bookings equal the clone taken before each call |
| F1 | `F1: capacity must be at least the attendees (10 people -> 12 and 20 seats)` | 8/12/20 seats, 10 attendees → [m12, l20] |
| F2 | `F2: the room must have ALL selected items (projector + whiteboard -> only M12)` | projector + whiteboard → [m12] (l20 has only a projector); also `F1+F2: rooms failing only one criterion are excluded`: 10 people + whiteboard → [m12] |
| F3 | `F3: a blocked room is never available, even with no bookings` | room z blocked, 720-780 → false |
| F4 | `F4: no room matches 50 attendees, the result is an empty list` | 50 attendees → [] |
| F5 | `F5: the same request uses each room's own bookings (x busy, y free)` | 630-690: room x (booking 600-660) → false, room y → true |
| B1 | `AC2 B1: exactly 120 minutes (720-840) is available` | 720-840 → true |
| B2 | `AC2 B2: 121 minutes (720-841) is rejected` | 720-841 → false |
| B3 | `AC4 B3: touching the booking after it ends (660-720) is available` | 660-720 next to 600-660 → true |
| B4 | `AC4 B4: a partial overlap (630-690) is rejected` | 630-690 → false |
| B5 | `F1 B5: capacity exactly equal to attendees (8) includes the 8-seat room` | 8 attendees → exactly [s8, m12, l20] |
| B6 | `F1 B6: capacity one below attendees (9) excludes the 8-seat room` | 9 attendees → exactly [m12, l20] |
| INT | `INT: filterRooms then checkRoom on the returned rooms (projector, 11:00-12:00)` | 10 attendees + projector → [m12, l20]; 660-720: m12 → true, l20 (blocked) → false, s8 (filtered out) → false |

### 6.2 Commands

<!-- The commands exactly as you typed them, from app/. -->

```text
npm install
npx vitest run
npx vitest run --reporter=verbose
npx tsc --noEmit -p .
npm run build
```

### 6.3 Final run

<!-- The REAL output of the full run on your final code. Every test passes, and the number of
     tests equals what your test files hold (R2). -->

```text
$ npx vitest run
 RUN  v3.2.7 C:/Temp/claude/s/056868497019/scratchpad/wts04/sis-04/app

 ✓ src/checkRoom.test.ts (4 tests) 6ms
 ✓ src/filter.test.ts (7 tests) 6ms
 ✓ src/booking.test.ts (17 tests) 10ms

 Test Files  3 passed (3)
      Tests  28 passed (28)
   Start at  22:44:20
   Duration  795ms (transform 113ms, setup 0ms, collect 231ms, tests 21ms, environment 1ms, prepare 712ms)
```

## 7. Quality evaluation (Task 5)

<!-- Original = your baseline commit. Final = what you submit. "How I obtained it" says how you
     measured, so someone else could repeat it: "1.1 and 6.3 runs", "counted in 5.3",
     "git ls-files app/src". Do not invent a metric. Tests: write passed/total, e.g. 19/19. -->

| Measure | Original | Final | How I obtained it |
| --- | --- | --- | --- |
| Automated tests passed / total | 0/0 | 28/28 | The `Tests` lines of the runs in §1.1 (no test files) and §6.3 |
| Duplicated logic locations removed | 0 | 3 | The rows of §5.3, each visible in `git diff 19fb407 -- sis-04/app/src` |
| Code structure: modules and their responsibilities | 3 files in `src`: `App.tsx` (data + rules + UI), `main.tsx`, `index.css` | 6 source files + 3 test files: `rooms.ts`, `booking.ts`, `filter.ts`, `App.tsx`, `main.tsx`, `index.css` | `git ls-files sis-04/app/src` at `19fb407` and at the final commit, read against §5.1 |
| Remaining limitation | everything untested | No test renders the page: F4's message and F5's re-computation on room switch are shown only by the screenshots (`filter-empty.png`, `switch-a/b.png`), not by an automated test; `toMinutes` does not reject malformed input | Reading the test files: only `canBook`, `checkRoom`, `filterRooms` are called |

## 8. AI evidence appendix

<!-- At least three exchanges, one ### 8.N block each: the analysis (Task 1), the plan, and at
     least one implementation, refactoring or test exchange. Copy the block for more.
     The prompt as you sent it; the output may be cut to the part you used, with "[…]" where
     you cut. Verified by: the test, run, file or check that confirmed it — not "it looked right". -->

### 8.1 Exchange 1

**Tool and model:** Claude Code v2.1.332, headless `claude -p --safe-mode --tools "" --no-session-persistence`, model claude-opus-5-5
**Date:** 2026-12-06
**Purpose:** Codebase analysis (Task 1) and the improvement plan, from the context message of §2.2 (map, AC1-AC6, F1-F5, the full App.tsx)

**Prompt:**

```text
Context for a code change. Please read all of it before answering.

Repository map (a Smart Campus Room Availability Checker, Vite + React + TypeScript):
- `app/src/App.tsx` (89 lines): the whole application. Holds the room data (`ROOMS`, 2 rooms: id, name, blocked, bookings), the time helpers `toMinutes` and `fmt`, the form state, and `check()`, which validates the inputs and decides Available / Unavailable (AC1-AC5) inline.
- `app/src/main.tsx`: mounts `App` into `#root`.
- `app/src/index.css`: page styles (one `.row` flex layout, result colours).
- `app/index.html`, `app/vite.config.ts`, `app/tsconfig.json`: Vite + React + TypeScript setup.
- `app/package.json`: scripts `dev`, `build`, `preview`, `test` (`vitest run`); no test files exist yet.

Acceptance criteria that must keep holding:
AC1 Reject start ≥ end and requests in the past.
AC2 Enforce the maximum allowed duration (120 minutes).
AC3 Reject a blocked room.
AC4 Reject overlaps; allow bookings that only touch at endpoints.
AC5 Return Available / Unavailable without changing booking data.
AC6 Clear, responsive feedback on desktop and mobile.

New feature (room selection): a fictional catalog of at least four rooms, each with ID, name, capacity, equipment list, blocked status and its own bookings. Show only rooms that satisfy the user's requirements. The availability check must use the chosen room's bookings.
F1 Capacity filter: room capacity must be greater than or equal to the requested attendees.
F2 Equipment filter: the room must contain ALL selected required items.
F3 A blocked room cannot be reported as available.
F4 Show a clear empty state when no rooms match.
F5 Changing the selected room must refresh the availability result appropriately.

Constraints: fictional data only; no login, payments, live APIs, database, network calls or browser storage. Target layout: src/rooms.ts (Room type + ROOMS), src/booking.ts (canBook({ start, end, now, blocked, bookings }) and checkRoom(rooms, roomId, request)), src/filter.ts (filterRooms(rooms, { attendees, equipment })), the page imports the rules and holds none. Tests with Vitest.

The current App.tsx:
import { useState } from 'react';

// Starter for SIS #04, for students with no Week 07 / Week 08 project (declare: starter).
// The availability decision lives INSIDE this component on purpose: your refactoring (Task 3)
// moves it into src/booking.ts as canBook({ start, end, now, blocked, bookings }), the rooms into
// src/rooms.ts and the new filter into src/filter.ts, without changing what AC1-AC6 decide.

type Interval = { start: number; end: number };
type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

const ROOMS: Room[] = [
  { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
];

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState('');

  const room = ROOMS.find(r => r.id === roomId)!;

  function check() {
    setResult(null);
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }
    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const n = toMinutes(now);
    if (!(s < e)) {
      setError('The end time must be after the start time.');
    } else {
      setError('');
    }

    let ok = true;
    if (!(0 <= s && s < e && e <= 1440)) ok = false;
    else if (!(s > n)) ok = false;
    else if (e - s > 120) ok = false;
    else if (blocked) ok = false;
    else {
      for (const b of room.bookings) {
        if (s < b.end && e > b.start) {
          ok = false;
          break;
        }
      }
    }
    setResult(ok);
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <div className="row">
        <label>Room
          <select value={roomId} onChange={e => setRoomId(e.target.value)}>
            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label>Current time<input type="time" value={now} onChange={e => setNow(e.target.value)} /></label>
        <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>End<input type="time" value={end} disabled={endOfDay} onChange={e => setEnd(e.target.value)} /></label>
        <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => setEndOfDay(e.target.checked)} /> Ends at 24:00</label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => setBlocked(e.target.checked)} /> Room blocked</label>
      </div>
      <button onClick={check}>Check availability</button>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <p className={`result ${result ? 'available' : 'unavailable'}`}>{result ? 'Available' : 'Unavailable'}</p>
      )}
      <h2>Existing bookings</h2>
      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>none</li>}</ul>
    </main>
  );
}

Task: list the maintainability risks in this code, each with the file/function it is in and the evidence. Then propose a plan of small, safe steps (smallest first) to add the feature and reach the target layout without breaking AC1-AC6. I want a plan, not a full rewrite: do not write any code yet.
```

**Output used:**

```text
  # Maintainability risks

Line numbers refer to the `app/src/App.tsx` you pasted (89 lines).

| # | Risk | Where | Evidence |
|---|------|-------|----------|
| R1 | **Business rules live inside the React component.** They can only be exercised by rendering the page, so no unit test can reach them. | `App.tsx` `check()`, :34–63 | Overlap, duration, past and blocked rules are inline `if`s that call `setError`/`setResult` directly. |
| R2 | **No safety net.** A refactor could silently change AC1–AC5. | `app/package.json` | `test` runs `vitest run`, but no test files exist. Vitest also exits non-zero when it finds no tests. |
| R3 | **"Blocked" comes from a UI checkbox, not from the room.** The `Room.blocked` field is never read. This directly conflicts with F3. | `App.tsx` :9, :12–13, :25, :53, :78 | `if (blocked)` reads component state. `room.blocked` is unused. The checkbox also stays ticked when you switch rooms. |
| R4 | **Stale result after changing the room or inputs.** This conflicts with F5 and weakens AC6. | `App.tsx` :23–30, :70 | `setRoomId` does not touch `result`. "Available" stays on screen after you pick a different room. |
| R5 | **Unsafe room lookup.** Once filtering can hide the selected room, this becomes a crash or wrong-room bug. | `App.tsx` :32 | `ROOMS.find(...)!` uses a non-null assertion. `roomId` is a free string, so nothing keeps it consistent with the list. |
| R6 | **Duplicated, divergent condition.** The error and the result are decided separately, so both can show at once. | `App.tsx` :43–47 vs :50 | `s < e` is checked twice. When start ≥ end, the user sees an error message *and* a red "Unavailable". |
| R7 | **Inconsistent feedback.** Only one rule explains itself. | `App.tsx` :36–47 vs :49–62 | Missing fields and start ≥ end produce messages. "Past", "too long", "blocked" and "overlap" give a bare "Unavailable" with no reason (AC6). |
| R8 | **Magic numbers.** The AC2 limit and the day boundary are scattered. | `App.tsx` :41, :50, :52, :12 | `120`, `1440` (twice), and bookings written as raw minutes (`600`, `660`). |
| R9 | **Boundary semantics are implicit.** A single-character edit would break an AC unnoticed. | `App.tsx` :51, :52, :56 | Strict `<`/`>` makes touching bookings allowed (AC4). `s > n` rejects a start exactly at "now". `e - s > 120` allows exactly 120. None of this is documented or tested. |
| R10 | **Input parsing is unchecked.** Correct behaviour on bad input happens by accident. | `App.tsx` `toMinutes`, :16–19 | Malformed input yields `NaN`. Every comparison with `NaN` is false, so the result is "Unavailable" by coincidence, not by design. |
| R11 | **Data, types and UI share one module.** The `Room` type can't be reused by `booking.ts`/`filter.ts`, and it lacks capacity and equipment. | `App.tsx` :8–14 | The types are local and unexported. `ROOMS` is defined beside the component. |
| R12 | **Layout won't scale to the new controls.** This is a risk to AC6 on mobile. | `index.css` `.row`; `App.tsx` :68–79 | Six controls already sit in one flex row, and the filters add more. I haven't seen the CSS, so check whether it wraps. |
| R13 | Minor: index keys and leftover starter comments. | `App.tsx` :86, :3–6 | `key={i}` on the bookings list, and assignment notes left in production code. |

[…]

**Step 0: Baseline.**
**Step 1: Extract `canBook` as a pure move (R1, R8).**
**Step 2: Characterization tests for `canBook` (R2, R9).**
**Step 3: Move data and types to `src/rooms.ts` (R11).**
**Step 4: Add `checkRoom(rooms, roomId, request)` in `booking.ts`, with tests.**
**Step 5: Replace the "Room blocked" checkbox with room data (R3, F3).**
**Step 6: Add `filterRooms` in `src/filter.ts`, with tests (F1, F2).**
**Step 7: Add the filter UI (F4).**
**Step 8: Keep the selection and result consistent (R4, R5, F5).**
**Step 9: Tidy feedback (R6, R7, AC6).**
**Step 10: Make the layout responsive (R12, AC6).**
**Step 11: Cleanup (R10, R13).**
**Step 12 (optional): Component test for F4/F5.**
[… the bullet points under each step cut …]
```

**Problems found:** R12 says "I haven't seen the CSS" - it guessed about the layout. Step 1 names the constants `MAX_DURATION_MIN`/`END_OF_DAY`, while the starter calls the result Available/Unavailable from a boolean. Step 9 (reasons beside the boolean) and step 12 (RTL + jsdom component test) conflict with the fixed `canBook` interface and add dependencies (§3.3).
**Changes made:** Risks R1, R3, R4, R5, R6 were checked against App.tsx and kept as §3.1 risks 1-5, with my own line numbers (one corrected in 4be7936). The 12 steps were cut to the 8 of §3.2; steps 9 (reason text) and 12 (component test) rejected (§3.3). Constants named `MAX_DURATION` and `DAY_END`.
**Verified by:** Reading `starter/src/App.tsx` line by line for each cited line; the baseline run (§1.1) for R2; `git log`: a662bd0 (plan) comes before b55fb65 (first change to app/src).

### 8.2 Exchange 2

**Tool and model:** Claude Code v2.1.332, headless `claude -p --safe-mode --tools "" --no-session-persistence`, model claude-opus-5-5
**Date:** 2026-12-06
**Purpose:** Review of the tests written in Exchange 3: does each expected value follow from AC1-AC5 / F1-F5, and which boundaries or assertions are missing

**Prompt:**

```text
Review these Vitest tests for a room-availability checker against the rules below. Do not rewrite the files. For each test, say whether its expected value follows from the rules; then list missing boundaries or weak assertions, each with the rule it concerns.

Rules: AC1 reject start >= end and requests in the past (start must be after now). AC2 at most 120 minutes. AC3 reject a blocked room. AC4 reject overlaps; touching at endpoints is allowed. AC5 return Available/Unavailable without changing booking data. F1 capacity >= attendees. F2 the room has ALL selected equipment. F3 a blocked room is never available. F4 empty result when no room matches. F5 the check uses the selected room's own bookings.


===== booking.ts =====
// booking.ts - the availability rules (AC1-AC5). No React, no room data.

export type Interval = { start: number; end: number };

export const MAX_DURATION = 120; // AC2, minutes
export const DAY_END = 1440; // 24:00

// start, end, now: minutes after midnight on the same day (600 = 10:00).
// Returns true (Available) or false (Unavailable). Reads its inputs, never changes them (AC5).
export function canBook({ start, end, now, blocked, bookings }: {
  start: number; end: number; now: number; blocked: boolean; bookings: Interval[];
}): boolean {
  if (!(0 <= start && start < end && end <= DAY_END)) return false; // AC1
  if (!(start > now)) return false; // AC1: not in the past, not "now"
  if (end - start > MAX_DURATION) return false; // AC2
  if (blocked) return false; // AC3
  for (const b of bookings) {
    if (start < b.end && end > b.start) return false; // AC4: strict, touching is allowed
  }
  return true;
}

// Finds the chosen room and decides with THAT room's blocked flag and bookings (F3, F5).
// An unknown id is not available. Changes nothing (AC5).
export function checkRoom(
  rooms: { id: string; blocked: boolean; bookings: Interval[] }[],
  roomId: string,
  request: { start: number; end: number; now: number },
): boolean {
  const room = rooms.find((r) => r.id === roomId);
  if (!room) return false;
  return canBook({ ...request, blocked: room.blocked, bookings: room.bookings });
}


===== filter.ts =====
// filter.ts - F1 (capacity) and F2 (all selected equipment). Pure, returns a new array.
import type { Room } from './rooms';

export function filterRooms(rooms: Room[], criteria: { attendees: number; equipment: string[] }): Room[] {
  return rooms.filter(
    (room) =>
      room.capacity >= criteria.attendees && // F1
      criteria.equipment.every((item) => room.equipment.includes(item)), // F2: all, not any
  );
}

===== booking.test.ts =====
import { describe, expect, test } from 'vitest';
import { canBook } from './booking';

// Fixed fixture, fresh per test: now 09:00, one booking 10:00-11:00, room not blocked.
const base = () => ({ now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] });

describe('canBook - AC1-AC5 regression and boundaries', () => {
  test('AC1: start equal to end (720-720) is rejected', () => {
    expect(canBook({ ...base(), start: 720, end: 720 })).toBe(false);
  });
  test('AC1: reversed interval (750-720) is rejected', () => {
    expect(canBook({ ...base(), start: 750, end: 720 })).toBe(false);
  });
  test('AC1: a request starting before now (480-510, now 540) is rejected', () => {
    expect(canBook({ ...base(), start: 480, end: 510 })).toBe(false);
  });
  test('AC1: a request starting exactly now (540-570) is rejected', () => {
    expect(canBook({ ...base(), start: 540, end: 570 })).toBe(false);
  });
  test('AC1: ending at 24:00 (1380-1440) is available', () => {
    expect(canBook({ ...base(), start: 1380, end: 1440 })).toBe(true);
  });
  test('AC2 B1: exactly 120 minutes (720-840) is available', () => {
    expect(canBook({ ...base(), start: 720, end: 840 })).toBe(true);
  });
  test('AC2 B2: 121 minutes (720-841) is rejected', () => {
    expect(canBook({ ...base(), start: 720, end: 841 })).toBe(false);
  });
  test('AC3: a blocked room is rejected even when free (660-720)', () => {
    expect(canBook({ ...base(), blocked: true, start: 660, end: 720 })).toBe(false);
  });
  test('AC4 B3: touching the booking after it ends (660-720) is available', () => {
    expect(canBook({ ...base(), start: 660, end: 720 })).toBe(true);
  });
  test('AC4: touching the booking before it starts (570-600) is available', () => {
    expect(canBook({ ...base(), start: 570, end: 600 })).toBe(true);
  });
  test('AC4 B4: a partial overlap (630-690) is rejected', () => {
    expect(canBook({ ...base(), start: 630, end: 690 })).toBe(false);
  });
  test('AC4: a request containing the booking (570-690) is rejected', () => {
    expect(canBook({ ...base(), start: 570, end: 690 })).toBe(false);
  });
  test('AC5: an Available check leaves the bookings unchanged', () => {
    const input = base();
    const before = structuredClone(input.bookings);
    expect(canBook({ ...input, start: 660, end: 720 })).toBe(true);
    expect(input.bookings).toEqual(before);
  });
});

===== checkRoom.test.ts =====
import { expect, test } from 'vitest';
import { checkRoom } from './booking';
import type { Room } from './rooms';

// Fixed catalog for these tests only (not the page's ROOMS).
const catalog = (): Room[] => [
  { id: 'x', name: 'X', capacity: 10, equipment: ['projector'], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'y', name: 'Y', capacity: 10, equipment: ['projector'], blocked: false, bookings: [] },
  { id: 'z', name: 'Z', capacity: 10, equipment: ['projector'], blocked: true, bookings: [] },
];
const req = { start: 630, end: 690, now: 540 };

test('F3: a blocked room is never available, even with no bookings', () => {
  expect(checkRoom(catalog(), 'z', { start: 720, end: 780, now: 540 })).toBe(false);
});
test("F5: the same request uses each room's own bookings (x busy, y free)", () => {
  const rooms = catalog();
  expect(checkRoom(rooms, 'x', req)).toBe(false);
  expect(checkRoom(rooms, 'y', req)).toBe(true);
});
test('checkRoom: an unknown room id is not available', () => {
  expect(checkRoom(catalog(), 'nope', { start: 720, end: 780, now: 540 })).toBe(false);
});
test('AC5: checkRoom does not change the catalog', () => {
  const rooms = catalog();
  const before = structuredClone(rooms);
  expect(checkRoom(rooms, 'y', req)).toBe(true);
  expect(rooms).toEqual(before);
});

===== filter.test.ts =====
import { expect, test } from 'vitest';
import { filterRooms } from './filter';
import { checkRoom } from './booking';
import type { Room } from './rooms';

// Fixed catalog for these tests only (not the page's ROOMS).
const catalog = (): Room[] => [
  { id: 's8', name: 'S8', capacity: 8, equipment: ['whiteboard'], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'm12', name: 'M12', capacity: 12, equipment: ['projector', 'whiteboard'], blocked: false, bookings: [] },
  { id: 'l20', name: 'L20', capacity: 20, equipment: ['projector'], blocked: true, bookings: [] },
];
const ids = (rooms: Room[]) => rooms.map((r) => r.id);

test('F1: capacity must be at least the attendees (10 people -> 12 and 20 seats)', () => {
  expect(ids(filterRooms(catalog(), { attendees: 10, equipment: [] }))).toEqual(['m12', 'l20']);
});
test('F1 B5: capacity exactly equal to attendees (8) includes the 8-seat room', () => {
  expect(ids(filterRooms(catalog(), { attendees: 8, equipment: [] }))).toContain('s8');
});
test('F1 B6: capacity one below attendees (9) excludes the 8-seat room', () => {
  expect(ids(filterRooms(catalog(), { attendees: 9, equipment: [] }))).not.toContain('s8');
});
test('F2: the room must have ALL selected items (projector + whiteboard -> only M12)', () => {
  expect(ids(filterRooms(catalog(), { attendees: 1, equipment: ['projector', 'whiteboard'] }))).toEqual(['m12']);
});
test('F4: no room matches 50 attendees, the result is an empty list', () => {
  expect(filterRooms(catalog(), { attendees: 50, equipment: [] })).toEqual([]);
});
test('INT: filterRooms then checkRoom on the returned rooms (projector, 11:00-12:00)', () => {
  const rooms = catalog();
  const matching = filterRooms(rooms, { attendees: 10, equipment: ['projector'] });
  expect(ids(matching)).toEqual(['m12', 'l20']);
  const request = { start: 660, end: 720, now: 540 };
  expect(checkRoom(matching, 'm12', request)).toBe(true);
  expect(checkRoom(matching, 'l20', request)).toBe(false); // blocked (F3)
  expect(checkRoom(matching, 's8', request)).toBe(false); // filtered out: not in the list
});
```

**Output used:**

```text
[… the per-test verdict tables cut; all expected values were judged to follow from the rules except three marked "not in rules" …]

  ## Missing boundaries and weak assertions

  ### AC1
1. **No positive test just after now.** 540 is rejected, but nothing checks that 541 is accepted. Your nearest accepted start is 570, so a check like `start > now + 29` would pass every test.
2. **The day-bound behaviour isn't in the rules.** The code rejects `start < 0` and `end > 1440`, but there's no test for the rejection side (for example 1380–1441). That behaviour isn't specified at all. Either add the rule or accept that it's untested.

  ### AC4
3. **Only one booking in any canBook fixture.** This is the most important gap. A loop that returns `true` after the first non-overlapping booking, or that checks only `bookings[0]`, passes every test. You need a case with two bookings where only the second one overlaps.
4. **No identical-interval test (600–660).** A common broken overlap check (start inside, or end inside, or strict containment) misses an exact match.
5. **No "request inside booking" test (615–645)** and **no "overlaps only the start of the booking" test (570–630).** The containment test catches some of these mistakes, but not all of them.

  ### AC5
6. **Immutability is only checked on the Available path**, in both canBook and checkRoom. The Unavailable path (overlap found while looping over bookings) is where a mutating bug would most likely sit, and it's never checked. Use x/630–690 for checkRoom, or 630–690 with the base fixture for canBook.
7. **The rule says the function returns "Available/Unavailable".** The functions return booleans, so the label mapping isn't covered by any unit test. If it's tested in the UI, fine. Otherwise it's a gap.

  ### F1
8. **B6 passes if the filter returns `[]`.** `not.toContain('s8')` alone would accept a filter that rejects everything. Asserting the full result (`['m12','l20']`) would fix that. B5's `toContain` is similarly loose, though the F1 test covers it.

  ### F1 + F2 together
9. **No room fails exactly one of the two criteria.** No test has a room that is big enough but missing equipment, or equipped but too small, with both criteria non-trivial. INT's s8 fails both. An OR instead of AND is caught today only by the tests with empty equipment.

  ### F3
10. **The F3 test has no control case.** It doesn't show that the same request on an unblocked, empty room returns `true`. It's implied by the F5 `y` assertion, but not in the same test.

  ### F4
11. **The empty result is only triggered by capacity.** Nothing produces an empty result through equipment alone (for example `equipment: ['videoconf']`). The page's empty state isn't covered at unit level either.

  ### Unspecified behaviour relied on by tests
12. Three tests assert behaviour the rules don't define:
    - the unknown-id test and the INT `s8` assertion (unknown id → unavailable)
    - the 24:00 test
    - the F1 and INT tests that include blocked `l20` in the filter results

    Each is either a requirement to write down or an implementation choice to label as such.
```

**Problems found:** Item 7 (Available/Unavailable labels) is a page concern, not a gap in the boolean functions. Items 2, 10, 11 add little: 1380-1441 is outside the rules, F3's control is the F5 `y` assertion, F4 via equipment alone is the same `[]` path. Item 12 is right that three tests pin choices the rules do not state.
**Changes made:** Added in d14967c: AC1 541-571 → true (item 1); two bookings where only the second overlaps (item 3); same interval 600-660 (item 4); AC5 on the Unavailable path (item 6); B5/B6 assert the exact list (item 8); `F1+F2` test with rooms failing only one criterion (item 9). Item 12: the unknown-id and blocked-in-list behaviours (and the 24:00 end) are written down as choices the rules do not state, in app/README.md; the blocked-in-list choice is also in §5.2. Tests: 23 → 28.
**Verified by:** All 28 pass (§6.3). Mutation check: changing the loop in `canBook` to `bookings.slice(0, 1)` made exactly the new two-booking test fail (1 failed, 27 passed); the original booking.ts was restored and `git diff` was empty.

### 8.3 Exchange 3

**Tool and model:** Claude Code v2.1.332, agentic session in VS Code (file and shell tools), model claude-opus-5-5
**Date:** 2026-12-06
**Purpose:** Implementation, refactoring and tests (Tasks 2-4): carrying out the plan of §3.2 step by step, one commit per step

**Prompt:**

```text
No single prompt for this exchange. David's instruction in the session was:

дальше делай

(continue with the overdue assignments, with Claude instead of Bolt.new). The session then worked from the plan in §3.2 and the README of this assignment.
```

**Output used:**

```text
The commits it produced, oldest first:

b55fb65 sis-04: extract canBook into src/booking.ts (behaviour unchanged)
0128857 sis-04: tests for AC1-AC5 and B1-B4 on canBook
943ee18 sis-04: rooms catalog (5 rooms) and checkRoom, tests first (F3, F5)
0788946 sis-04: filterRooms, tests first (F1, F2, F4, B5, B6, INT)
3d8f5b7 sis-04: page uses rooms, filterRooms and checkRoom; blocked comes from the room; empty state; result follows the selected room
140795b sis-04: app README, diagrams, screenshots
d14967c sis-04: tests added after the test review (Exchange 2)
```

**Problems found:** A first version of the page had a `reason()` helper that repeated the AC1-AC4 conditions to explain the result: a second copy of the rules. The first test set had only one booking in every `canBook` fixture and loose `toContain` assertions (found in Exchange 2).
**Changes made:** `reason()` removed before 3d8f5b7 (§5.2, third row). Tests strengthened after Exchange 2 (d14967c).
**Verified by:** `npx vitest run` after every commit (final: 28/28, §6.3); `npx tsc --noEmit -p .` and `npm run build` with no errors; the five screenshots taken with Playwright from the dev server (§4.2); the mutation check in Exchange 2.

## 9. Checker results and known fails

<!-- Every check still FAIL or ERROR in your last run of python tests/check_sis.py, and why.
     The same IDs go in submission.yml known_fails. None left? Write: none. -->

| Check | Why it still fails |
| --- | --- |
| L10 | Section 10 is David's own reflection, written without the assistant; it was not written yet at the time of this run. (A7 also fails on a local run while the git-ignored `app/node_modules/` is on disk; it is not in the repository, and the run counted here was made with it moved aside.) |

## 10. AI reflection (Task 6)

<!-- 200–300 words, your own words, no assistant. Answer all five:
     What context did you provide the AI assistant? Which generated suggestions were useful or
     incorrect? What did you personally verify? How did tests influence your engineering
     decisions? What would you improve next? -->

(write here)
