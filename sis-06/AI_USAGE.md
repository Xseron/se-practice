# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code v2.1.332 (VS Code extension, agentic session), run at David's request to do the whole SIS ("you ask, I decide, you write the text") | claude-opus-5-5, David's Claude Max subscription (paid) | code-based implementation (Task 2), and everything else listed in the next rows | `code/*` (all files), `evidence/*` |
| Claude Code v2.1.332 headless: `claude -p --safe-mode --tools "" --no-session-persistence` | claude-opus-5-5 | read-only code review (Task 5) | none — "do not modify files"; it had no tools |
| the agentic session above | claude-opus-5-5 | The contract, acceptance criteria and test cases T1-T11 (from David's choice of feature); the review prompt; investigating and labelling the findings by running them; both fixes; SAST/DAST/SCA runs; the Google Sheet (built in David's Chrome through the Claude in Chrome extension, then exported); the time log; all text of `report.md` §1-§9 and §11, this file except the lines left for David, and `submission.yml`; the git commits | `report.md`, `AI_USAGE.md`, `submission.yml`, `lowcode/*`, `evidence/lowcode-results.jpg` |

**The low-code platform's built-in AI:** not used. (Gemini in Sheets was not used; the formulas were
written by the Claude Code session, see above.)

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes

`--tools ""` gave it no tools; `git status --short sis-06` was empty before and after (report §6.1).

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** no

Each finding was labelled only after it was run (scripts and outputs in §6.2-§6.3), but by the
Claude Code session, not by David.

**The eight test cases in report.md §5 were written before I built either version:** yes

Committed in `d0fb83e` before the first code commit `f0af89e` and before the sheet existed. They were
written by the Claude Code session, not by David.

**No simulated or mocked result is counted as PASS:** yes

The low-code T8, which could not be run, is `NOT RUN`.

**I tested only my own application, on my own machine or my own free account:** yes

The code version on `localhost` only; the sheet in David's own free Google account.

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** no

David chose the feature, the platform, the stack, the selection (low-code) and the release decision
(Ready with conditions). The acceptance criteria, labels, threat model and all text explaining them
were written by the AI; the verdicts are the observed outputs of runs. The reflection (§10) is
David's own.

**Every output in report.md was pasted from a real run, unedited:** yes

Copied by script from the saved run outputs. The one change: the review answer in §6.1 is indented
by two spaces per line (stated there), so the checker does not read its headings as report headings.

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes

All names and addresses are fictional (`example.com`); the XLSX export has no author metadata.

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: <your name>
Date:
