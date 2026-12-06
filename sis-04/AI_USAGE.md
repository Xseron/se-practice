# AI Usage Disclosure — SIS #04

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Date | Used for | Which files it touched |
| --- | --- | --- | --- | --- |
| Claude Code v2.1.332 headless: `claude -p --safe-mode --tools "" --no-session-persistence` | claude-opus-5-5, David's Claude Max subscription (paid) | 2026-12-06 | codebase analysis (Task 1) and improvement plan (report §8.1) | none: it had no tools; its answer is saved in `chat/resp1_analysis.md` |
| Claude Code v2.1.332 headless, as above | claude-opus-5-5 | 2026-12-06 | review of the tests (report §8.2) | none; answer in `chat/resp2_tests.md` |
| Claude Code v2.1.332, agentic session in VS Code, run at David's request to do the whole SIS ("you ask, I decide, you write the text") | claude-opus-5-5 | 2026-12-06 | feature extension (Task 2), refactoring (Task 3), tests (Task 4); the prompts of §8.1-§8.2 and the judgement of their answers; the screenshots (Playwright); the diagrams; all text of `report.md` §1-§9, `app/README.md`, this file except the lines left for David, and `submission.yml`; the git commits | everything in `app/src/`, `app/README.md`, `diagrams/*`, `evidence/*`, `chat/*`, `report.md`, `AI_USAGE.md`, `submission.yml` |

No skill or MCP server was used for this assignment.

**The assistant wrote, or helped write, tests in `app/`:** yes

All 28 tests in `app/src/*.test.ts` were written by the agentic Claude Code session. Their expected
values were taken from the wording of AC1-AC5 and F1-F5 (each title names its rule); a second,
tool-less session then checked each expected value against the rules (report §8.2), which marked
three as choices the rules do not state (now listed in `app/README.md`). One test was checked to
fail on a deliberately broken `canBook` (report §8.2). That checking was done by the AI, not by David.

**Every run pasted in report.md was produced by my code on my machine (or Codespace), unedited:** yes

Run on David's PC by the Claude Code session and copied by script from the saved output. In §8 the
pasted prompts and answers have lines starting with `#` indented by two spaces, so the checker does
not read them as report headings; nothing else was changed.

**Every number in report.md section 7 was measured the way its row says:** yes

**I shared no credentials, keys or private data with any tool:** yes

The prompts hold only the starter code, the criteria and fictional room data.

**Everything I submitted, I can explain and defend in class — including filterRooms, checkRoom and
why each module exists:** <!-- David answers this line himself: yes / no -->

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the line. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: <your name>
Date:
