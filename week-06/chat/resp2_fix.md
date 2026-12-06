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