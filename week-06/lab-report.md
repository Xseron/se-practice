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
| T1 | Touching | 11:00–12:00 | Available | AC4 | Not testable | Available / Unavailable / Not testable | final-T1.png |
| T2 | Overlap | 10:30–11:30 | Unavailable | AC4 | Not testable | Available / Unavailable / Not testable | final-T2.png |
| T3 | Blocked | 11:00–12:00, room blocked | Unavailable | AC3 | Unavailable | Available / Unavailable / Not testable | final-T3.png |
| T4 | Exactly 2 hours | 12:00–14:00 | Available | AC2 | Available | Available / Unavailable / Not testable | final-T4.png |
| T5 | Over 2 hours | 12:00–14:01 | Unavailable | AC2 | Unavailable | Available / Unavailable / Not testable | final-T5.png |
| T6 | Starts now | 09:00–09:30 (current time 09:00) | Unavailable | AC1 | Unavailable | Available / Unavailable / Not testable | final-T6.png |
| T7 | Reversed times | 12:00–11:00, and the page says why | Unavailable | AC1, AC6 | Unavailable | Available / Unavailable / Not testable | final-T7.png |
| T8 | Same check twice | T1, then T1 again without reloading | Available | AC5 | Not testable | Available / Unavailable / Not testable | final-T8.png |
| T9 | Narrow screen | T1 at about 375 px wide | Available | AC6 | Not testable | Available / Unavailable / Not testable | final-T9.png |

---

## 5. Issue log — cleanup targets

One row per issue you chose to act on (or deliberately not act on). At least **two**: one
functional and one usability or code-quality issue when you have them. If v1 passed every case,
log a justified cleanup that preserves behaviour. Save a screenshot of each as
`evidence/issue-<n>.png`.

| # | Issue | Evidence: steps → expected → observed | Priority | Decision |
| --- | --- | --- | --- | --- |
| 1 | Functional: no room has 10:00-11:00 as its only booking, so the AC4 touching/overlap cases and the AC5 repeat cannot be set up (T1, T2, T8, T9 Not testable) | Room A101, now 540, request 660-720 → expected (AC4, base case) Available → observed `✖ Unavailable Overlaps existing booking "Study Group Zeta" (11:00–12:30)`, because A101's second booking starts at 11:00. `evidence/issue-1.png` | High | Fix |
| 2 | Usability: times must be typed as minutes after midnight (600 = 10:00); a user thinks in HH:MM | Room B204, type 600 and 660 → expected (AC6) understandable input → observed number fields labelled `Start (min)`, `End (min)`, with only a small `= 10:00` preview. `evidence/issue-2.png` | Medium | Fix |

---

## 6. Task 4 — cleanup with focused prompts

One issue per prompt. Paste every prompt **as sent** (every `[bracketed field]` and `AC#` filled
in) and Bolt's answer, unedited.

**Functional fix prompt, as sent, and Bolt's answer:**

```text
(paste here)
```

**Cleanup prompt, as sent, and Bolt's answer:**

```text
(paste here)
```

Add further blocks for further prompts.

**Every change or suggestion Bolt made, judged.** Accepting is a decision; so is rejecting. Cite
the AC (or the scope) that justifies it.

| # | What Bolt changed or suggested | accept / reject | Reason — cite the AC or the scope | Retest: which cases, result |
| --- | --- | --- | --- | --- |
| 1 | | accept / reject | | |
| 2 | | accept / reject | | |

---

## 7. Change log — v1 to final

Two to four concrete changes, each one retested.

| # | Issue | Decision | Change (file or component) | Result after retest |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |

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
| | |

### 9.2 The end of the day

AC1 allows `end ≤ 1440` — a booking may end at 24:00. Can a user of your final page ask for
23:00–24:00? How — and if not, why is that acceptable or not? (This is the value you declare in
`submission.yml` under `assumptions.end_of_day`.)

-

### 9.3 Which "now"?

AC1 says "after the supplied current time". What did **v1** use as the current time, and what did
that mean for testing case T6?

-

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
