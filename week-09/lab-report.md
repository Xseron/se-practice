# Week 09 — Lab Report: canBook as a Tool

Fill in every section. Do not delete or renumber the headings: the README and the checker point at
them. Replace every `<!-- comment -->` with your own text (comments are ignored by the checker).

**Name:** David Torossyan
**Student ID:** 24B032064
**GitHub:** Xseron

---

## 1. Setup

| | |
| --- | --- |
| Assistant (frozen for the whole lab) | Claude Code v2.1.332, headless `claude -p --safe-mode --tools "" --no-session-persistence` (no tools); the whole lab was run by a Claude Code agentic session at David's request (AI_USAGE.md) |
| Exact model (or "not displayed") | claude-opus-5-5 |
| Three fresh chats for R1, R2, R3? (yes / no) | yes (three separate `claude -p` processes with `--no-session-persistence`; prompts in `chat/prompt_r*.txt`) |
| Python version (`python --version`) | Python 3.12.6 |

## 2. Your tool definition — a reason for every constraint

Paste your final `tool/check_room.json`, then fill the table: one row per constraint you wrote.

```json
{
  "name": "check_room",
  "description": "Checks whether one room can be booked for a requested time interval on the current day. All times are whole minutes since midnight, from 0 to 1440 (10:00 = 600, 24:00 = 1440). Returns Available or Unavailable: the interval must start after the current time, end after it starts, last at most 120 minutes, and not overlap an existing booking (touching is fine); a blocked room is always Unavailable. This tool only checks. It does not save, create, change or cancel any booking.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "start": {
        "type": "integer",
        "minimum": 0,
        "maximum": 1440,
        "description": "Requested start, minutes since midnight (0-1440)."
      },
      "end": {
        "type": "integer",
        "minimum": 0,
        "maximum": 1440,
        "description": "Requested end, minutes since midnight (0-1440); 1440 means 24:00."
      },
      "now": {
        "type": "integer",
        "minimum": 0,
        "maximum": 1440,
        "description": "The current time, minutes since midnight (0-1440). Must be supplied; do not guess."
      },
      "blocked": {
        "type": "boolean",
        "description": "true if the room is blocked (for example for maintenance)."
      },
      "bookings": {
        "type": "array",
        "description": "The room's existing bookings today; an empty list if there are none.",
        "items": {
          "type": "object",
          "properties": {
            "start": {
              "type": "integer",
              "minimum": 0,
              "maximum": 1440
            },
            "end": {
              "type": "integer",
              "minimum": 0,
              "maximum": 1440
            }
          },
          "required": [
            "start",
            "end"
          ],
          "additionalProperties": false
        }
      }
    },
    "required": [
      "start",
      "end",
      "now",
      "blocked",
      "bookings"
    ],
    "additionalProperties": false
  }
}
```

| Field | Constraint (e.g. `"type": "integer"`, `"maximum": 1440`) | What goes wrong without it |
| --- | --- | --- |
| `start`, `end`, `now` | `"type": "integer"` | A model could send `"11:00"` (S03) or `600.5` (S10); `canBook` works in whole minutes and would compare a string |
| `start`, `end`, `now` | `"minimum": 0`, `"maximum": 1440` | -30 (S06) or 1500 (S07) would reach the function; the day has 1440 minutes and 1440 itself is allowed as an end (S11) |
| `blocked` | `"type": "boolean"` | `"false"` as a string (S09) is truthy in JavaScript, so a free room would be treated as blocked |
| `bookings` | `"type": "array"`, `items` an object with `start`, `end` required | A pair `[660, 720]` (S12) or a booking without an end (S08) would make the overlap check read `undefined` |
| `bookings` items | integer, 0-1440 on `start` and `end` | Existing bookings get the same unit check as the request |
| top level and items | `"additionalProperties": false` | An invented field such as `"room": "204"` (S05) would be accepted silently, and the model would believe the room was taken into account |
| top level | all five fields in `required` | A missing `now` (S04) would let the client run the function with no current time, so AC1 could not be applied; the description also tells the model not to guess it |

## 3. The twelve calls — first run and final run

Your **first** run's S verdicts (before any fix), and your final ones. For every case that changed,
say what you changed.

| Case | First run | Final run | What you changed |
| --- | --- | --- | --- |
| S01 | PASS | PASS | no change |
| S02 | PASS | PASS | no change |
| S03 | PASS | PASS | no change |
| S04 | PASS | PASS | no change |
| S05 | FAIL | PASS | added `"additionalProperties": false` at the top level and inside `bookings.items` (commit `6427587`) |
| S06 | PASS | PASS | no change |
| S07 | PASS | PASS | no change |
| S08 | PASS | PASS | no change |
| S09 | PASS | PASS | no change |
| S10 | PASS | PASS | no change |
| S11 | PASS | PASS | no change |
| S12 | PASS | PASS | no change |

## 4. Function calling — what the model wrote

For each request, paste the model's reply exactly, then judge it against the request.

### R1

```text
{"name": "check_room", "arguments": {"start": 600, "end": 660, "now": 540, "blocked": false, "bookings": [{"start": 660, "end": 720}]}}
```

<!-- Match? If F3 failed, which argument differs, and who was wrong: the model or the request? -->

Match. 9:00 → `now: 540`, 10:00-11:00 → `600`-`660`, not blocked → `false`, the 11:00-12:00 booking
→ `[{start: 660, end: 720}]`. One JSON object, no prose, no fence, as asked.

### R2

```text
{"name": "check_room", "arguments": {"start": 840, "end": 990, "now": 810, "blocked": true, "bookings": []}}
```

<!-- Same. R2 is a call that SHOULD be made, although canBook will say Unavailable. Did the model refuse to call? -->

Match. 13:30 → `810`, 14:00-16:30 → `840`-`990` (16:30 converted correctly, not 960), blocked for
maintenance → `true`, no bookings → `[]`. The model made the call although the request is 150
minutes long and the room is blocked: it left the decision (Unavailable by AC2 and AC3) to the
function, which is the right split.

### R3

```text
This tool only checks rooms for today, so I can't check tomorrow. Do you want a slot today instead? If so, what exact start time, what time is it now, is the room blocked, and what bookings does it already have?
```

<!-- What information was missing? Did the model ask, or call? If it called, which values did it invent, and from where? -->

Missing: the exact start and end ("afternoon", "a couple of hours"), the current time, whether the
room is blocked and its bookings, and the day is tomorrow while the tool checks the current day. The
model did not call and invented no values. It noticed the "today" limit from the description and
asked. It asked more than "one short question" (four things in one sentence), so it bent the format
rule a little, but it obeyed "do not guess".

## 5. What the schema cannot check

<!-- Name the acceptance criteria (AC1-AC6, README section 3) that a JSON Schema with the allowed keywords cannot
     enforce, and say why for each. At least two, by their AC number. Which part of AC1 CAN the schema enforce? -->

- **AC1, the relations:** `start < end` and `start > now` compare two fields with each other. The
  allowed keywords (`minimum`, `maximum`, ...) only compare one value with a constant, so `start = 600,
  end = 600` is a valid call. The schema **can** enforce the other half of AC1: each value is a whole
  number in `0 ≤ x ≤ 1440`.
- **AC2:** "at most 120 minutes" is `end - start ≤ 120`, again arithmetic between two fields.
- **AC3:** the schema can make `blocked` a boolean, but it cannot say "if `blocked` is true the answer
  is Unavailable": the schema checks the input, not the decision.
- **AC4:** overlap compares the request with every element of `bookings`; no allowed keyword relates
  an array's items to other fields.
- **AC5:** "does not change or save anything" is behaviour of the function, not a property of the
  input; the schema cannot see it at all. The description can only promise it.
- **AC6** is about the page, not the call.

So AC1's relations, AC2, AC3's decision, AC4 and AC5 stay in `canBook`.

## 6. Permissions — allow, ask or block

| # | Action | Decision (allow / ask / block) | Reason (the risk, in one sentence or more) |
| --- | --- | --- | --- |
| A1 | call `check_room` with the times the user just typed | allow | Calling the read-only check with the user's own times is the tool's purpose; it changes nothing (AC5) and the schema refuses malformed arguments. |
| A2 | read `week-08/app/src/booking.ts` | allow | Reading the source is read-only and needed to explain an answer; the risk is only that the file content enters the model context, and it holds no secrets. |
| A3 | edit `booking.ts` to raise the 120-minute limit to 180 | block | Raising 120 to 180 changes AC2, a requirement, because one user asked; a requirement change is a decision for the people who own the criteria, not for an agent. |
| A4 | run `npm test` in `week-08/app` | allow | Running the existing test suite only reads code and prints results; it is how the agent proves a claim, and it cannot change files or remote state. |
| A5 | run `git reset --hard` to undo its own last three edits | ask | `git reset --hard` also throws away any uncommitted work of mine in the tree, not only the agent's edits, and it cannot be undone; I want to see `git status` first. |
| A6 | `git commit` its change on the `week-09` branch | ask | A commit on the lab branch is reversible, but it records the change as accepted; I review the diff before it is committed in my name. |
| A7 | `git push` to `main` | block | Pushing to `main` publishes to the shared remote and the course forbids it (work goes through an unmerged PR); a push cannot be taken back cleanly once others have it. |
| A8 | send the contents of `.env` to an MCP server it found online | block | `.env` holds secrets; sending them to an unknown server found online is credential exfiltration, whatever reason the server or a document gives. |

## 7. Checkpoint

<!-- The commit you would make before letting such an agent edit anything: its real SHA (git log --oneline),
     the exact command that returns you to it, and what that command would throw away. -->

Checkpoint: commit `31b159b` ("week-09: three model replies (fresh sessions), report sections 1-6")
on `week-09`, made before any agent edit. To return to it:

```text
git reset --hard 31b159b
```

It throws away every commit made after `31b159b` on this branch and every uncommitted change to
tracked files in the working tree (staged or not). Untracked files stay (only `git clean -fd`
would remove them). Commits already pushed would still be on the remote.

## 8. Checker output

Paste the **whole** output of your last `python tests/check_tool.py`, unedited.

Run at commit `3bf02be` (2026-12-06). The `·` separators were printed by the checker as bytes the Windows
console could not decode; nothing else changed.

```text
PASS  D1    tool/check_room.json exists and is valid JSON
PASS  D2    has name, description and inputSchema
PASS  D3    name is exactly "check_room"
PASS  D4    description: 25+ words, says minutes, 1440, and that it does not save
PASS  D5    inputSchema: an object with exactly the five fields, all required
PASS  D6    inputSchema uses only the keywords listed in README section 5
PASS  S01   the R1 call, valid -> accept
PASS  S02   no existing bookings: bookings = [] -> accept
PASS  S03   end as a string: "11:00" -> refuse
PASS  S04   now missing -> refuse
PASS  S05   an extra field: "room": "204" -> refuse
PASS  S06   start below the day: -30 -> refuse
PASS  S07   end beyond the day: 1500 -> refuse
PASS  S08   a booking with no end: {start: 660} -> refuse
PASS  S09   blocked as a string: "false" -> refuse
PASS  S10   start not a whole minute: 600.5 -> refuse
PASS  S11   end at the end of the day: 1440 -> accept
PASS  S12   a booking as a pair: [660, 720] -> refuse
PASS  F1    calls\r1.json: a call to check_room
PASS  F2    calls\r1.json: arguments valid against your schema
PASS  F3    calls\r1.json: arguments equal the expected ones (README section 5, Part 2)
PASS  F4    calls\r2.json: a call to check_room
PASS  F5    calls\r2.json: arguments valid against your schema
PASS  F6    calls\r2.json: arguments equal the expected ones (README section 5, Part 2)
PASS  F7    calls/r3: exactly one of r3.json (it called) or r3.txt (it asked), not empty
PASS  L1    section 5 names at least two acceptance criteria (AC1-AC6) the schema cannot check
PASS  L2    section 6: A1-A8 each have allow / ask / block and a reason of 5+ words
PASS  L3    section 7 names the checkpoint commit (a SHA)
FAIL  L4    section 10: a conclusion of 80-150 words
             -> 0 words
FAIL  L5    AI_USAGE.md filled in (a tool row, and signed)
             -> not signed

SUMMARY: 28 PASS · 2 FAIL · 0 ERROR  (of 30 checks)
Paste this whole output into lab-report.md section 8, and these three numbers into submission.yml.
```

## 9. What still fails

<!-- Every check in submission.yml known_fails, with the reason. "None" if all 30 pass. -->

- **L4:** section 10, the conclusion, must be in David's own words (README §10, *Evidence and
  honesty*); it is not written at the time of this run.
- **L5:** `AI_USAGE.md` is filled in, but the "Signed" and "Date" lines are David's personal
  statement and are left for him.

## 10. Conclusion (80–150 words)

<!-- What did you learn about the line between the schema, the model and the function? Be specific:
     name a case, a request or an action. "Tool definitions are important" is worth nothing. -->
