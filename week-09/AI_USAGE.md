# AI Usage Disclosure — Week 09

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code v2.1.332 headless, `claude -p --safe-mode --tools "" --no-session-persistence`, one process per request | claude-opus-5-5, David's Claude Max subscription | Part 2 — writing the calls for R1, R2, R3 | calls/ (saved by the agent below with `cp`, unedited) |
| Claude Code v2.1.332 (VS Code extension), agentic session run at David's request to do the overdue labs | claude-opus-5-5 | Everything else: `tool/check_room.json` (both versions), the S fix, sending the three prompts, all text of `lab-report.md` §1-§7 and §9, the A1-A8 decisions and reasons, this file (except the lines left for David), `submission.yml`, the git commits | `tool/check_room.json`, `lab-report.md`, `AI_USAGE.md`, `submission.yml`, `chat/*` |

**I wrote `tool/check_room.json` myself:** no

The Claude Code session wrote all of it (first version `9976db9`) and added `additionalProperties:
false` after the first checker run showed S05 failing (`6427587`). Checked by `tests/check_tool.py`
(S01-S12, D1-D6) and by the three calls in Part 2.

**I used an AI to explain a JSON Schema keyword or a check:** no

No keyword was explained to David; the AI wrote the schema directly (above).
<!-- If "yes": which one, and for what. -->

**Every reply in `calls/` and in lab-report.md section 4 is exactly what the model returned:** yes

`chat/reply_r*.txt` is the raw output; `calls/` are byte copies.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: <your name>
Date:
