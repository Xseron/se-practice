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

(write here)

### 4.2 Demonstration

<!-- One row per screenshot in evidence/. Say what is on it: the filter values, the rooms shown,
     the room selected, the times entered and the result. -->

| Screenshot | What it shows |
| --- | --- |
| `evidence/filter-match.png` | (write here) |
| `evidence/filter-empty.png` | (write here) |
| `evidence/switch-a.png` | (write here) |
| `evidence/switch-b.png` | (write here) |
| `evidence/narrow.png` | (write here) |

## 5. Refactoring (Task 3)

<!-- The diagrams are diagrams/before.puml and diagrams/after.puml (README section 8). -->

### 5.1 Module responsibilities after

| Module or component | Responsibility |
| --- | --- |
| `src/rooms.ts` | (write here) |
| `src/booking.ts` | (write here) |
| `src/filter.ts` | (write here) |
| (write here) | (write here) |

### 5.2 Design decisions

<!-- At least two. The alternative is what you could have done instead (often what the assistant
     proposed). The why names an AC, an F-rule, a test or a risk from 3.1. -->

| Decision | Alternative I did not take | Why |
| --- | --- | --- |
| (write here) | (write here) | (write here) |
| (write here) | (write here) | (write here) |

### 5.3 Duplication removed

<!-- One row per duplicated location that is gone. Count what you can point at, nothing else. -->

| Before (file / function, what was repeated) | After (where it lives now) |
| --- | --- |
| (write here) | (write here) |

## 6. Automated tests (Task 4)

### 6.1 Test plan

<!-- One row per required ID. A test may carry several IDs in its title,
     e.g. test('T06 B1 AC2: exactly 120 minutes is available', …) covers B1 and AC2. -->

| ID | Test title (as in the file) | Input → expected |
| --- | --- | --- |
| AC1 | (write here) | (write here) |
| AC2 | (write here) | (write here) |
| AC3 | (write here) | (write here) |
| AC4 | (write here) | (write here) |
| AC5 | (write here) | (write here) |
| F1 | (write here) | (write here) |
| F2 | (write here) | (write here) |
| F3 | (write here) | (write here) |
| F4 | (write here) | (write here) |
| F5 | (write here) | (write here) |
| B1 | (write here) | (write here) |
| B2 | (write here) | (write here) |
| B3 | (write here) | (write here) |
| B4 | (write here) | (write here) |
| B5 | (write here) | (write here) |
| B6 | (write here) | (write here) |
| INT | (write here) | (write here) |

### 6.2 Commands

<!-- The commands exactly as you typed them, from app/. -->

```text
(paste here)
```

### 6.3 Final run

<!-- The REAL output of the full run on your final code. Every test passes, and the number of
     tests equals what your test files hold (R2). -->

```text
(paste here)
```

## 7. Quality evaluation (Task 5)

<!-- Original = your baseline commit. Final = what you submit. "How I obtained it" says how you
     measured, so someone else could repeat it: "1.1 and 6.3 runs", "counted in 5.3",
     "git ls-files app/src". Do not invent a metric. Tests: write passed/total, e.g. 19/19. -->

| Measure | Original | Final | How I obtained it |
| --- | --- | --- | --- |
| Automated tests passed / total | (write here) | (write here) | (write here) |
| Duplicated logic locations removed | (write here) | (write here) | (write here) |
| Code structure: modules and their responsibilities | (write here) | (write here) | (write here) |
| Remaining limitation | (write here) | (write here) | (write here) |

## 8. AI evidence appendix

<!-- At least three exchanges, one ### 8.N block each: the analysis (Task 1), the plan, and at
     least one implementation, refactoring or test exchange. Copy the block for more.
     The prompt as you sent it; the output may be cut to the part you used, with "[…]" where
     you cut. Verified by: the test, run, file or check that confirmed it — not "it looked right". -->

### 8.1 Exchange 1

**Tool and model:** (write here)
**Date:** (write here)
**Purpose:** (write here)

**Prompt:**

```text
(paste here)
```

**Output used:**

```text
(paste here)
```

**Problems found:** (write here)
**Changes made:** (write here)
**Verified by:** (write here)

### 8.2 Exchange 2

**Tool and model:** (write here)
**Date:** (write here)
**Purpose:** (write here)

**Prompt:**

```text
(paste here)
```

**Output used:**

```text
(paste here)
```

**Problems found:** (write here)
**Changes made:** (write here)
**Verified by:** (write here)

### 8.3 Exchange 3

**Tool and model:** (write here)
**Date:** (write here)
**Purpose:** (write here)

**Prompt:**

```text
(paste here)
```

**Output used:**

```text
(paste here)
```

**Problems found:** (write here)
**Changes made:** (write here)
**Verified by:** (write here)

## 9. Checker results and known fails

<!-- Every check still FAIL or ERROR in your last run of python tests/check_sis.py, and why.
     The same IDs go in submission.yml known_fails. None left? Write: none. -->

| Check | Why it still fails |
| --- | --- |
| (write here) | (write here) |

## 10. AI reflection (Task 6)

<!-- 200–300 words, your own words, no assistant. Answer all five:
     What context did you provide the AI assistant? Which generated suggestions were useful or
     incorrect? What did you personally verify? How did tests influence your engineering
     decisions? What would you improve next? -->

(write here)
