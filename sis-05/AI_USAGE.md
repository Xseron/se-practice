# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code v2.1.332, headless `claude -p --safe-mode --tools "" --no-session-persistence`, a neutral system prompt, one fresh session per prompt | claude-opus-5-5 (Claude Opus 5.5); the CLI also makes a small claude-haiku-5-5 call of its own | read-only risk review (Task 4) | none — "do not modify files"; with tools disabled it could not open or write anything. Input and raw output: `chat/turn_review.txt`, `chat/resp_review.json`, `chat/resp_review.md` |
| the same headless setup | claude-opus-5-5 | exchange 2: the Strategy/Adapter question (Task 3); exchange 3: review of the R1/R2 patches and tests (Task 7) | none; `chat/turn_pattern.txt` / `resp_pattern.*`, `chat/turn_mitigation.txt` / `resp_mitigation.*` |
| Claude Code (VS Code extension), agentic session, run at David's request to do the whole assignment | claude-opus-5-5 (Claude Opus 5.5) | Everything else. David chose the project; the session copied it in at its commit `ee0cad2`. The session also ran every command, wrote `AGENTS.md`, wrote the three prompts above and investigated every finding, wrote the risk register with its scores, the audit, both mitigations and the tests, made the pattern and release decisions, and wrote the whole of `report.md`, the reflection (§10) included. It also wrote this file (except the lines left for David) and `submission.yml`, and made the git commits | `project/AGENTS.md`, `project/.github/workflows/build.yml` (R1), `project/package.json` and `project/pnpm-lock.yaml` (Vitest, R2), `project/tests/*.test.ts`, `report.md`, `AI_USAGE.md`, `submission.yml`, `.gitignore` |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes

`git status --short project` printed nothing before and after; the only new path was `chat/`.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no

Every finding was labelled after the file was opened or the command was run, but by the agentic
Claude Code session, not by David.

**Every change to `project/` was reviewed by me as a diff before I accepted it:** no
<!-- Name anything you accepted without reading. -->

The diffs were reviewed by the agentic session, and the R1/R2 patches by a second, independent
headless session (exchange 3). David has not reviewed them line by line yet; the pull request is
where he does. The dependency changes are: `vitest 2.1.9` added (exact pin), and `@nuxt/icon`
changed from `^2.2.1` to `^1.15.0`.

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
<!-- Say which. The brief asks you to disclose a pasted file. -->

I pasted it: it is part of the review prompt (`chat/turn_review.txt`), because the headless
reviewer has no file access.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no

They were written by the agentic Claude Code session (claude-opus-5-5), not by David. David asked
for the assignment to be done this way on the condition that this disclosure stays truthful.

**Every output in report.md was pasted from a real run, unedited:** yes

A script inserted the outputs from the saved logs. Only colour codes were removed. One exception:
in §5.1 the review answer's Markdown heading lines are indented by two spaces so the checker does
not parse them as report sections. The byte-for-byte text is in `chat/resp_review.md`. The
Windows `cmd.exe` lines in the `pnpm lint` output were garbled (code page 866) and are described,
not pasted.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

No credentials or secrets. `nuxt.config.ts` contains the Ghost **Content** API key. Ghost designs it
to be public: it is read-only and already ships in the site's JavaScript. The project is David's
own public portfolio, so it contains his public profile: name, photo, employers and social links,
all published by him on the live site. There is no one else's personal data.

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
<!-- Left for David to answer himself. -->

Signed: <your name>
Date:
