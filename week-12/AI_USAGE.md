# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code v2.1.332, headless `claude -p --safe-mode --tools "" --no-session-persistence`, neutral system prompt, one fresh session | claude-opus-5-5 (Claude Opus 5.5); the CLI also makes a small claude-haiku-5-5 call of its own | the code-based build, with the deck's implementation prompt (Task 3) | none directly: with tools disabled it could only answer. Its proposed `booking-rules.js`, `app.js`, `index.html`, `style.css` addition and test file were applied by the agentic session below, with the changes listed in lab-report §4.4. Prompt and answer: `chat/turn_impl.txt`, `chat/resp_impl.*` |
| — | — | the low-code build: the builder's own AI, if you used it (Task 4) | LibreOffice Calc has no built-in AI; not used. The workbook was built by the agentic session (next rows) |
| the same headless setup | claude-opus-5-5 | the comparison, with the deck's comparison prompt (Part 8) | none — a chat (`chat/turn_compare.txt`, `chat/resp_compare.*`) |
| Claude Code (VS Code extension), agentic session, run at David's request to do the whole lab | claude-opus-5-5 (Claude Opus 5.5) | everything else: the starting-point page, the baseline, the contract and SC1–SC6 table, applying and splitting the assistant's code, `package.json`, the Playwright runs and screenshots, the LibreOffice workbook and its formulas (`lowcode/build_and_run.py`, through the UNO API), running T1–T8 on both builds, the timings, the security review, the claims checks (`lowcode/claims.py`), the matrix, the recommendation, the reflection (§10), this file and `submission.yml`, and the git commits | `app/*`, `lowcode/*`, `evidence/*`, `lab-report.md`, `AI_USAGE.md`, `submission.yml`, `.gitignore` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** no
<!-- Name anything you accepted without reading. -->

Every file was reviewed and decided by the agentic Claude Code session, not by David (§4.4 lists
each decision). David has not read the diffs line by line yet; the pull request is where he does.

**The contract and T1–T8's expected results were committed before either build:** yes

`64172f1` (contract) comes before `542571d` (code build) and `ea53dcd` (low-code build).

**No booking rule was changed to make one build pass:** yes

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes

Code side: the page in Playwright's Chromium, form filled and result read by Playwright. Low-code
side: the workbook's own formulas, with the inputs written into its cells by
`lowcode/build_and_run.py` (lab-report §5.4 says so).

**I tested only my own builds and my own account in §8:** yes

Both builds ran locally; no third-party service was touched.

**I labelled every claim in §9.3 after checking it myself:** no

Every claim was labelled after a real run (the runs are pasted in §9.3), but the agentic session ran
and labelled them, not David.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->

The agentic Claude Code session (claude-opus-5-5) wrote every section of `lab-report.md`, including
§9.4 and the reflection in §10, which the README reserves for the student's own words. David asked
for the lab to be done this way on the condition that this disclosure stays truthful; the §10 text is
not his until he rewrites it.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

Inserted from the saved logs by a script. Three exceptions, all cosmetic: §6's code-side cells show
the reason code in backticks instead of the page's parentheses; §9.3 shows LibreOffice's
"Ошибка:502" as "Err:502" with the original named; §4.2 shows only the last nine lines of
`npm test`. The two AI answers have their `#` heading lines indented (said under each).

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
<!-- Left for David to answer himself. -->

Signed: <your name>
Date:
