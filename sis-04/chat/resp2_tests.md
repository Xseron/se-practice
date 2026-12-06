# Test review: room-availability checker

All expected values check out against the code you showed. Most also follow directly from the rules. Three depend on decisions the rules don't cover, and those are marked **(not in rules)**.

## Per-test verdicts

### booking.test.ts (now 540, one booking 600–660, not blocked)

| Test | Follows from rules? | Notes |
|---|---|---|
| AC1 720–720 rejected | ✅ AC1 (start ≥ end) | Only AC1 can reject it, so the cause is isolated. |
| AC1 750–720 rejected | ✅ AC1 | Isolated. |
| AC1 480–510 rejected | ✅ AC1 (past) | Isolated. |
| AC1 540–570 rejected | ✅ AC1 ("start must be *after* now") | Catches `start >= now` and `end > now` mistakes. |
| AC1 1380–1440 available | ⚠️ Consistent, but **not in rules** | The rules say nothing about 24:00. The test checks the code's `DAY_END` bound, not AC1. The "true" is correct only because nothing forbids it. |
| AC2 B1 720–840 available | ✅ AC2 (exactly 120) | |
| AC2 B2 720–841 rejected | ✅ AC2 | Isolated. |
| AC3 blocked 660–720 rejected | ✅ AC3 | Good pairing: the same interval is available in the next test, so `blocked` is the only difference. |
| AC4 B3 660–720 available | ✅ AC4 (touching end) | |
| AC4 570–600 available | ✅ AC4 (touching start) | |
| AC4 B4 630–690 rejected | ✅ AC4 | Duration 60, so only AC4 can reject it. |
| AC4 570–690 rejected | ✅ AC4 (contains booking) | Duration is exactly 120, so AC2 doesn't interfere. Good. |
| AC5 Available leaves bookings unchanged | ✅ AC5 | See weaknesses below. |

### checkRoom.test.ts

| Test | Follows from rules? | Notes |
|---|---|---|
| F3 z blocked, 720–780 → false | ✅ F3 | |
| F5 x false / y true for 630–690 | ✅ F5 | Catches "always uses room[0]", "uses all rooms' bookings", and "uses empty bookings". |
| Unknown id → false | ⚠️ **Not in rules** | A reasonable choice, but it's an implementation decision. The rules don't define it. |
| AC5 catalog unchanged | ✅ AC5 | See weaknesses below. |

### filter.test.ts

| Test | Follows from rules? | Notes |
|---|---|---|
| F1 10 → `['m12','l20']` | ✅ F1, with an ambiguity | It includes blocked `l20`. That fits if filtering covers only F1 and F2, but the rules don't say whether blocked rooms should appear in results. `toEqual` also fixes the order, which the rules don't specify. |
| F1 B5 8 → contains s8 | ✅ F1 (equality) | |
| F1 B6 9 → not contains s8 | ✅ F1 | Weak on its own (see below). |
| F2 projector+whiteboard → `['m12']` | ✅ F2 | Catches the any-instead-of-all mistake: s8 lacks a projector and l20 lacks a whiteboard. |
| F4 50 → `[]` | ✅ F4 | |
| INT | ✅ F1, F2, F3, F5 | The `s8` assertion is well chosen: s8 would actually be available for 660–720 in the full catalog, so `false` proves it was filtered out. But it relies on the unknown-id behaviour, which is **not in rules**. |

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
