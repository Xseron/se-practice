# AI Usage Disclosure — Week 06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code v2.1.332 headless, `claude -p --safe-mode --tools "" --no-session-persistence`, **instead of Bolt.new** (fallback: David has no Bolt account and did the overdue lab with his Claude subscription) | claude-opus-5-5, David's Claude Max subscription (paid) | prototype v1 (Task 2) | none directly (no tools); its answer is in `chat/resp1_initial.*`, and the files were copied unchanged into `original/` by a script |
| the same, one fresh call per prompt | claude-opus-5-5 | the fix prompt and the cleanup prompt (Task 4); the first fix call was refused by the service and sent again unchanged | none directly; answers in `chat/resp2_fix.*`, `chat/resp3_cleanup.*`; the accepted changes were applied to `prototype/` by the session below |
| Claude Code v2.1.332, agentic session in VS Code, run at David's request to do the lab ("you ask, I decide, you write the text") | claude-opus-5-5 | writing and sending the prompts; judging the answers; copying v1 and applying the accepted changes; running the nine cases and taking all screenshots (Playwright); all text of `lab-report.md` §1-§7 and §9, this file except the lines left for David, and `submission.yml`; the git commits | `original/*`, `prototype/*`, `evidence/*`, `chat/*`, `lab-report.md`, `AI_USAGE.md`, `submission.yml` |

**I used another assistant as well (to explain code, to draft text in lab-report.md, …):** yes

The agentic Claude Code session above (claude-opus-5-5) wrote lab-report.md §1-§7 and §9. Sections
§8 and §10 are left for David's own words.

**`original/` holds Bolt's first version exactly as downloaded, and `evidence/v1.png` shows it:** yes

With Claude standing in for Bolt: `original/` holds the six files of Claude's first answer, copied
unchanged by a script (lab-report §3), and `evidence/v1.png` is a capture of that version.

**Every screenshot in `evidence/` is an unedited capture of the page as it behaved:** yes

All captured with Playwright (Chromium) and not edited. `final-T8.png` was retaken with the second
check made by keyboard, because the first capture was byte-identical to T1 (lab-report §4).

**I can explain the component I chose in lab-report.md section 8 — and how the page decides
availability — without the assistant:** <!-- David answers this line himself: yes / no -->

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: <your name>
Date:
