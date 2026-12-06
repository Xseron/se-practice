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
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | Ana Test, ana@example.com, Web development, 2027-02-15, 10:00, 30; empty list | `Accepted: 2027-02-15 10:00-10:30, Web development`; 1 entry | | | | |
| T2 | boundary | Eve Test, eve@example.com, Backend, 2027-02-15, 18:00, 60 (ends exactly 19:00) | `Accepted: 2027-02-15 18:00-19:00, Backend`; 2 entries | | | | |
| T3 | boundary | Bob Test, bob@example.com, Security, 2027-02-15, 18:30, 60 (ends 19:30) | `The consultation must end by 19:00.`; list unchanged | | | | |
| T4 | invalid | name empty (`""`), ana2@example.com, Other, 2027-02-16, 11:00, 30 | `Enter your name (2-60 characters).`; list unchanged | | | | |
| T5 | invalid | Fay Test, `fay@`, Other, 2027-02-16, 11:00, 30 | `Enter a valid e-mail address.`; list unchanged | | | | |
| T6 | invalid | Cara Test, cara@example.com, Backend, 2027-02-13 (Saturday), 12:00, 30 | `Choose a weekday (Monday-Friday).`; list unchanged | | | | |
| T7 | repeated | T1 submitted a second time, unchanged | `This time is already taken.`; still exactly 1 entry at 2027-02-15 10:00 | | | | |
| T8 | error | Gus Test, gus@example.com, Security, 2027-02-17, 14:00, 30, while saving fails (storage unavailable) | `Could not save the request. Try again later.`; list unchanged | | | | |
| T9 | invalid | Hal Test, hal@example.com, Backend, 2026-01-05 (past Monday), 12:00, 30 | `The date is in the past.`; list unchanged | | | | |
| T10 | boundary | Ivy Test, ivy@example.com, Other, 2027-02-16, 09:30, 30 (one slot before opening) | `Consultations start at 10:00 or later.`; list unchanged | | | | |
| T11 | repeated | Dan Test, dan@example.com, Other, 2027-02-15, 10:00, 60, after T1 (overlaps 10:00-10:30) | `This time is already taken.`; list unchanged | | | | |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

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
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
