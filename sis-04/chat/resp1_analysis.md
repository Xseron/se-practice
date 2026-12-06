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

# Plan: small, safe steps (smallest first)

Each step ends with `npm test` and `npm run build` passing, a quick manual check in `npm run dev`, and one commit. That keeps every step independently revertible.

**Step 0: Baseline.**
Confirm `npm run build` passes on `sis-04` as-is. Note that `npm test` currently fails with "no test files". That gets fixed in step 2.

**Step 1: Extract `canBook` as a pure move (R1, R8).**
- Create `src/booking.ts` with `canBook({ start, end, now, blocked, bookings })`, working in minutes and returning `boolean`.
- Copy the logic from :50–61 *verbatim*, including the strict comparisons.
- Add named constants `MAX_DURATION_MIN = 120` and `END_OF_DAY = 1440`.
- `check()` keeps its input and empty-field handling but calls `canBook`.
- There is no behaviour change, so the UI should act identically.

**Step 2: Characterization tests for `canBook` (R2, R9).**
`src/booking.test.ts` pins today's behaviour before anything else moves:
- AC1:
  - start = end is rejected.
  - start > end is rejected.
  - start < now is rejected.
  - start = now is rejected (current behaviour).
- AC2:
  - 120 minutes is accepted.
  - 121 minutes is rejected.
- AC3: blocked is always rejected.
- AC4:
  - A partial overlap is rejected.
  - A booking that contains or is contained by the request is rejected.
  - Touching at either end is accepted.
  - A booking ending at 24:00 (1440) is accepted.
- AC5: the `bookings` array is unchanged after the call (freeze it, or compare against a deep copy).

**Step 3: Move data and types to `src/rooms.ts` (R11).**
- Export `Interval`, `Room` and `ROOMS`, and import them in `App`. This is a pure move.
- Then extend `Room` with `capacity: number` and `equipment: string[]`.
- Grow the catalog to at least 4 fictional rooms. Keep `a101` and `b204` so the defaults still work.
- Include at least one blocked room and varied capacity and equipment, so every filter path is demonstrable.

**Step 4: Add `checkRoom(rooms, roomId, request)` in `booking.ts`, with tests.**
- It looks up the room and delegates to `canBook` with *that room's* `blocked` and `bookings`.
- An unknown id returns `false`, never "available". This removes the need for `!`.
- Tests:
  - The same request against two rooms gives different results based on their own bookings.
  - A blocked room is never available (F3).
  - An unknown id returns false.
  - No input is mutated.

**Step 5: Replace the "Room blocked" checkbox with room data (R3, F3).**
- `App` calls `checkRoom`, and the checkbox is removed.
- AC3 is still covered by step 2's tests and the blocked catalog room.
- This is a visible UI change, so I've kept it as its own commit. See the decisions below.

**Step 6: Add `filterRooms` in `src/filter.ts`, with tests (F1, F2).**
- Capacity must be ≥ attendees. Test the equal-capacity case explicitly.
- Equipment must include ALL selected items:
  - An empty selection matches all rooms.
  - A subset of the room's equipment matches.
  - One missing item excludes the room.
- Original order is preserved, and the input is not mutated.
- Decide how missing or invalid attendees are handled (treat as 0) and test it.

**Step 7: Add the filter UI (F4).**
- Add an attendees number input and equipment checkboxes. Derive the equipment list from the catalog's union so it stays in sync with the data.
- The room `<select>` shows only filtered rooms.
- When nothing matches, show a clear empty-state message and disable "Check availability".

**Step 8: Keep the selection and result consistent (R4, R5, F5).**
- If the selected room drops out of the filtered list, select the first match. If there are no matches, select none.
- My recommendation is to store the *submitted request* on click and derive the result during render as `checkRoom(ROOMS, roomId, submittedRequest)`. With that approach:
  - Changing the room re-evaluates the result automatically for the new room.
  - The result line names the room and time, e.g. "Room B-204, 11:00–12:00: Available", so it can never be mistaken for another room.
  - Editing the times clears the result until the next click.

**Step 9: Tidy feedback (R6, R7, AC6).**
- Show either an error or a result, never both.
- Optionally have the rules return a reason ("in the past", "exceeds 120 min", "blocked", "overlaps 10:00–11:00") alongside the boolean. That improves clarity without changing what is decided.

**Step 10: Make the layout responsive (R12, AC6).**
- Group controls into fieldsets (Request / Requirements / Room) with wrapping flex or grid.
- Check at about 360 px and at desktop width.

**Step 11: Cleanup (R10, R13).**
- Make `toMinutes` reject malformed input explicitly, with a test.
- Use `start-end` keys for the bookings list.
- Remove the starter comments.
- Confirm `App.tsx` contains no rule logic, only imports and presentation.

**Step 12 (optional): Component test for F4/F5.**
This needs new dev dependencies (`@testing-library/react`, `jsdom`), so I'd check with you before adding them.

# Decisions I'd like you to confirm

1. **Remove the "Room blocked" checkbox?** I recommend yes, because F3 means the catalog is the source of truth. If you want it kept as a demo override, it should OR with `room.blocked`, never replace it.
2. **Keep "start exactly at now" as Unavailable?** This is current behaviour, and step 2 would pin it.
3. **Is the F5 approach in step 8 acceptable?** That is, should the result re-evaluate on room change but clear when times change?
