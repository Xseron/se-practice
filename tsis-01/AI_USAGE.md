# AI Usage Disclosure — TSIS #01

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced. Every claim on your website is yours.

| Tool / platform | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code v2.1.332, headless `claude -p --safe-mode --tools "" --no-session-persistence`, neutral system prompt, one fresh session per prompt | claude-opus-5-5 (Claude Opus 5.5), David's Claude Max subscription (paid, not a free tier; see report §1). All AI work in this TSIS was done in Claude Code | first version (Task 4): exchange 2 in `ai-evidence.md` | none directly (no tools). Its answer `chat/resp_impl.md` was split into the files of `site/` by a script and committed unchanged as `b55dc98` |
| the same headless setup | claude-opus-5-5 | agentic review (Task 7): exchange 6 | none; `chat/turn_review.txt`, `chat/resp_review.*`. The fixes are in `59e6973` |
| Claude Code (VS Code extension), agentic session | claude-opus-5-5 | translations (Task 5): every Kazakh and Russian text was written by the AI (first version, then edits in this session); no machine-translation service was used | `site/i18n/kk.json`, `site/i18n/ru.json` |
| the same headless setup | claude-opus-5-5 | planning, debugging, testing and refactoring reviews: exchanges 1, 3, 4, 5 | none; `chat/turn_*.txt`, `chat/resp_*` |
| Claude Code (VS Code extension), agentic session, run at David's request to do the whole assignment ("you ask, I decide, you write the text") | claude-opus-5-5 | Everything else. The session asked David the questions (audience, what to publish, contacts, design, watches, stacks, Black Ice, photo, the review decisions); David answered and decided. The session wrote all the text of `report.md` (§1–§9) from those answers, the design files, all site edits after `b55dc98`, the tests and tools, the six prompts above, the *My evaluation* texts in `ai-evidence.md`, this file (except the lines left for David) and `submission.yml`, and it made the git commits. It also deployed the site to David's VPS over SSH at his request (nginx server block, Let's Encrypt certificate via certbot, file upload) and ran the checks on the live site | `report.md`, `ai-evidence.md`, `AI_USAGE.md`, `submission.yml`, `design/*`, `chat/*`, `deploy/*`, `evidence/*`, every file in `site/` except `site/img/me.webp` (David's photo) and `site/img/vcss-blue.png` (the W3C badge) |

The reflection (§10) is **not** written by the AI. David dictated it in Russian in the chat; the session copied his sentences into §10 without adding content. Edits: one swear word and filler words removed, two verbs changed to the past tense ("переехать" → "переехал", "ставить" → "оставил"), and the last sentence is taken from an earlier message of his. It is 57 words as the checker counts them, below the 400-word minimum (L15); David chose to submit it as it is.

**I used only free plans and free tokens; I bought no subscription, host or domain:** no

No host or domain was bought: the site runs on David's existing VPS and his existing domain
(`se.dtorossyan.dev`). The assistant ran on David's existing Claude Max subscription, not on free
tokens.

**Every fact about me on the website is true, and I checked every sentence the AI wrote about me:** yes

Every fact on the site comes from David's answers (report §3.1); invented content found in the
first version was removed (§5.2). David read the pages and confirmed them on 2026-12-06.

**No student ID, home address, phone number, grades or documents are published:** yes

Checked by the TSIS checker (W3) and by a search of `site/` and the git history.

**I have permission for every photo or detail about another person on the site:** yes

There is no other person on the site. The only photo is David's own (`img/me.webp`); he confirmed
he holds the rights.

**I reviewed every translation myself; automated translation only assisted:** yes

The Kazakh and Russian texts were written by the AI (claude-opus-5-5); the checker and the tests
confirm that every key exists, none is empty or left in English, and the Kazakh letters are
correct. David read the Kazakh and Russian texts on 2026-12-06 and approved them (report §6.2).

**Every important finding of the agentic review was verified by me before I acted on it:** no

Each finding was verified before acting (measurements, tests T-22 to T-24, the sync run), but by
the agentic Claude Code session. David made the decisions on findings #3, #7, #1 and on the
refactoring (report §8.3).

**The requirements, the privacy decisions, the design decisions, the test verdicts, the review
decisions and the reflection are my own judgement, written by me:** no

The decisions are David's (his answers to the session's questions). The text of report §1–§9 was
written by the AI from those decisions, and the test verdicts are the observed outputs of the
tools the AI ran. The reflection (§10) is David's own words (see above).

**Every prompt and response in ai-evidence.md is pasted unedited, and every test result in report.md
was observed:** yes

Prompts and responses are copied by a script from `chat/` (raw JSON kept in `chat/resp_*.json`);
the only cut is the code in exchange 2, marked as the brief allows. Every result in §7 is from a
real run; the logs are reproduced in §7.3.

**No credentials of any kind (hosting, e-mail, platform, test accounts) are anywhere in `tsis-01/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. You will be asked to explain your code at the defence. -->

Signed: <your name>
Date:
