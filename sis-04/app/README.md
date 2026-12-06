# Smart Campus Room Availability Checker

Vite + React + TypeScript. One page: filter a fictional room catalog by attendees and equipment,
pick a room, and check a time against that room's own bookings. No backend, no storage, no login.

## Setup, run, test

```text
cd sis-04/app
npm install
npm run dev          # http://localhost:5173
npx vitest run       # the test suite (also: npm test)
npm run build        # type check + production build
```

## Modules

| File | Responsibility |
| --- | --- |
| `src/rooms.ts` | data only: the `Room` type, `ROOMS` (5 fictional rooms), `EQUIPMENT` |
| `src/booking.ts` | the rules: `canBook` (AC1-AC5), `checkRoom` (the chosen room's own data, F3, F5) |
| `src/filter.ts` | `filterRooms` (F1 capacity, F2 all selected equipment) |
| `src/App.tsx` | the page: form, filter controls, empty state (F4), result; no room data, no rule |
| `src/*.test.ts` | Vitest tests, IDs AC1-AC5, F1-F5, B1-B6, INT in the titles |

## Choices the rules do not state

These are implementation decisions, not acceptance criteria; tests pin them so a change is deliberate.

- An unknown room id is "not available" (`checkRoom` returns `false`).
- A blocked room stays in the filtered list (it is labelled "blocked" in the select) and is never available (F3).
- A booking may end at 24:00 (`end` up to 1440); times are minutes after midnight on one day.
