# Review: code-based vs. low-code Room A-101 availability check

## Bottom line

Both builds pass the same eight tests. **The eight tests are too weak to separate them.** They check `reasonCode` on mostly mid-range inputs. They don't check message text, boundaries at booking edges, or the inputs that come from outside. Reading the low-code formulas line by line turns up more defects than the worksheet reports.

The code-based build's source isn't included here. So every code-side claim (37 tests, `textContent`, frozen array, whole-number parsing) is a **report, not evidence I could check**. The low-code side can be checked, because the formulas are pasted in full. That asymmetry flatters the code build.

Both security reviews say `ok` almost everywhere. Some of that is real: there's no network, no secrets and no HTML rendering. But the review never asks the main trust question. **`now` and `roomBlocked` are typed in by the same student the check is supposed to constrain.** Neither build is secure or insecure here because of its platform. The risks come from the design and the distribution model.

---

## 1. Correctness

### 1.1 Defects found in the low-code formulas (not in §5.3 / §7.2)

| # | Finding | Why it matters | Observable evidence to confirm |
| --- | --- | --- | --- |
| L1 | **`E7` is hard-wired to `Bookings.E2:E3` / `D2:D3`.** §5.3 says `overlapCount` "scales to any rows". It doesn't: a booking appended in row 4 is outside the range. | With a third booking, a real overlap returns **`available`**. That is worse than the declared defect (which only names the wrong booking). It is a silent false positive on SC3. | Add `B3 16:00 17:00` in `Bookings` row 4, set `B4=16:30`, `B5=30` → expect `available` (wrong). Then insert a row *between* 2 and 3 instead and show the range auto-expands. This shows the result depends on *how* the row is added. |
| L2 | **`B9` returns the text `"true"`/`"false"`.** §3.3 says it returns the boolean `TRUE`/`FALSE`. | Contract deviation. Anything that tests `=B9=TRUE`, or reads the `.xlsx`/`.csv` as a boolean, gets the wrong answer. | `=TYPE(B9)` → `2` (text) instead of `4` (logical). `=B9=TRUE()` → `FALSE` on T1. |
| L3 | **Message text differs from the code build and from the contract.** SC6 says the cell "holds the same sentences". The `invalid_time` and `past_time` sentences differ between builds, and both differ from the §3.2 examples. | SC6 is claimed "PASS" but **no test checks message text**. The Expected column only has `reasonCode`. | Put the §6 observed messages side by side (already visible: T4 and T6 differ). Add an expected-message column and re-run. |
| L4 | **An empty `B6` means "not blocked".** Data validation only fires on GUI entry. Script writes, paste-special and cleared cells bypass it. | Unknown room status is treated as **available** (fail-open). | Clear `B6`, run T3's inputs → `available`. Write `B6="maybe"` through UNO → no validation error. |
| L5 | **An oversized duration may produce an error, not `invalid_time`.** A very long digit string passes the regex `^[+-]?[0-9]+$`, and `VALUE()` may overflow. | The error would propagate through `E6` → `OR(...)` → `B10`/`B11`, so the student sees `Err:`/`#VALUE!`. That would fail SC6. Unverified; needs a test. | Put a 400-digit `1…1` in `B5` and record `B9:B11`. |
| L6 | **A `B3` (now) error is reported as a user input error.** The message talks about duration/HH:MM. | It's misleading when the fault is configuration. | Set `B3=9:00` (no leading zero) → `invalid_time` with a duration-focused message. |

### 1.2 Risks on the code side that can't be ruled out from what's shown

| # | Risk | Observable evidence to confirm |
| --- | --- | --- |
| C1 | **Whole-number parsing may diverge from the workbook.** If the code uses `Number()`/`parseInt()`, then `"1e2"` → 100, `"0x10"` → 16, `"60.0"` → 60, `"60abc"` → 60 (with `parseInt`), and `" "` → 0. The workbook's regex rejects all of these except the blank (which is `invalid_time` either way). | Run both builds on `1e2`, `0x10`, `60.0`, `60abc`, `" "`, `+60`, `٦٠` and compare `reasonCode`. Show the parsing line in `availability.js`. |
| C2 | **`Object.freeze(BOOKINGS)` is shallow.** The array is frozen, but the booking objects may not be. | In the test runner: `Object.isFrozen(BOOKINGS[0])`. Try `BOOKINGS[0].start = "09:00"` in strict mode and confirm it throws. |
| C3 | **`<input type="time">` can return `""` or `HH:MM:SS`.** It returns `""` when cleared, and `HH:MM:SS` when `step` < 60 or in some browsers. | Clear `#start` and submit. Set `step="1"` and submit. Do the same in Firefox and Safari, not only Chromium. |
| C4 | **The `invalid_time` message for "ends after 24:00" talks about duration.** A start of 23:30 with 60 minutes has a valid duration, so this fails SC6's "understandable". | Enter 23:30 / 60 and read `#result`. |
| C5 | **"37 tests" is a count, not coverage.** | A coverage report. A mutation check: change `<` to `<=` in the overlap test, and `<=` to `<` in `past_time`, then show which tests fail. |
| C6 | **Only `innerHTML`-free *result* rendering was shown.** The bookings list and other DOM writes weren't. | `grep -nE "innerHTML\|outerHTML\|insertAdjacentHTML\|document.write\|eval\(\|new Function" app/` |

### 1.3 Missing tests

These boundary and coverage tests are absent from both builds:

| Case | Input | Expected | Why |
| --- | --- | --- | --- |
| Start = now | 09:00, 30 | `past_time` | Pins `<=` vs `<` (SC1). |
| Adjacent after B1 | 11:00, 60 | `available` | T7 tests only the *other* edge. |
| Containment | 09:30, 120 | `overlap` (B1) | Request spans the whole booking. |
| Exact match | 10:00, 60 | `overlap` | |
| Duration bounds | 11:30, 1 and 11:30, 120 | `available` | SC2 limits are only tested from outside. |
| Midnight | 23:00, 60 and 23:01, 60 | `available` / `invalid_time` | Pins the `> 1440` rule. |
| Rule precedence | 08:00, 0 min, blocked | `invalid_time` | Proves the rule order both builds claim. |
| Message text | all of the above | exact sentence | Without this, SC6 is untested. |

---

## 2. Unsupported assumptions

| Assumption (where) | Why unsupported | Evidence that would support or refute it |
| --- | --- | --- |
| **`now` is a trustworthy input** (§3.3) | SC1 says "in the future", but both builds compare against a field the student types. A student can set `now=00:00` and pass SC1. | Show whether either build ever reads the system clock (`Date.now()` / `NOW()`). If not, record it as a scope reduction, not a PASS. |
| **`roomBlocked` comes from the requester** (§3.3) | Room status is administrative data. Here the student decides it, so SC4 is self-attested. | Show the data source for room status, or document it as a test harness only. |
| **Same-day, time-only scheduling** (§3.3) | "Future" without a date can't express tomorrow 08:00. | Write the requirement change down, or add a date field and tests. |
| **"T8 proves bookings are unchanged"** (§6) | In Calc, formulas *cannot* write to other cells, so T8 is vacuous for the workbook. The real risk is a human editing `Bookings` (no sheet protection). | Try editing `Bookings.B2` in the GUI: it succeeds. Then enable sheet protection and retry. |
| **The low-code build represents low-code effort** (§5.4, §7) | It was produced by a Python/UNO script, and its tests are that script. The "low-code" result is a code-generated artifact. Nobody measured how a non-programmer builds, changes or debugs it. | One person-timed build and one change (e.g. adding a third booking) done by hand in Calc, with errors logged. |
| **`formulas.txt` reflects the workbook** (§7.3) | It's re-exported by the script. A hand edit in Calc makes it stale with no warning. | Extract formulas from the committed `.ods` (unzip `content.xml`), diff against `formulas.txt`, and add the check to CI. |
| **`.xlsx` export is a working export** (§7.3) | `REGEX()` is LibreOffice-only. Excel has no `REGEX` (365 has `REGEXTEST`/`REGEXEXTRACT`), and Google Sheets uses `REGEXMATCH`. | Save as `.xlsx`, open in Excel 2021/365 and Google Sheets, and run T1–T8. Expect `#NAME?` in `E3:E5`. |
| **Minute timings compare effort** (§7.1, §7.4) | One run, an AI agent, every phase rounded up. The raw gap is about 1.5 min, inside rounding noise. "Code implementation 2:47" includes "the assistant's answer". | Mark §7.4 row 2 as `measured but not comparable`, or repeat with human builders and report raw seconds. |
| **"No dependencies at all"** (§8) | The tests ran in Playwright's Chromium. Playwright is either an undeclared dependency (e.g. `npx` fetching an unpinned version) or it's in `package.json`, in which case "no dependencies" is wrong. | `package.json`, `package-lock.json`, and the exact command used to launch Playwright. |
| **Unresolved defects: code 0, low-code 1** (§7.2) | L1–L4 above are unreported. The code side isn't evidenced at all. | Re-count after the added tests. |

---

## 3. Dimension-by-dimension comparison

### Maintainability
- **Code:** plain-text diffs, a test runner, and per-line history. This is a real advantage, as long as the tests cover the boundaries (C5).
- **Low-code:** a binary `.ods`. The rule lives in one 5-level nested `IF` plus helper cells, and every rule edit means re-reading the whole chain. Adding a booking needs **two** formula edits (`E7` range, `E8` logic), and only one of them is documented. The script-plus-`formulas.txt` workaround adds a second source of truth.
- **Evidence:** time and defects for the same change request ("add booking B3 16:00–17:00") on both builds, with the PR or diff produced.

### Portability
- **Code:** static files, tested in Chromium only. It may fail when opened via `file://` if it uses ES modules. Time-input behaviour varies by browser.
  - *Evidence:* open `index.html` by double-click, then test in Firefox, Safari and mobile.
- **Low-code:** tied to LibreOffice. `REGEX` needs LibreOffice 6.2 or later. The `[HH]:MM` format string and the `;` and `Sheet.Cell` syntax are LibreOffice conventions.
  - *Evidence:* open the file in LibreOffice 6.1, Excel and Google Sheets, and run T1–T8 in each.

### Cost
Both builds are free to run here. Hidden costs, all unmeasured:
- low-code: distribution by file copy, no central update, and reconciling divergent copies;
- code: hosting, if it ever leaves the repo.

### Security

The worksheet's §8 reaches several `ok` results without the test that would justify them.

| Area | Gap in §8 | Code | Low-code | Evidence to collect |
| --- | --- | --- | --- | --- |
| **Trust boundary** | Not reviewed at all. | `now`/`roomBlocked` are client-controlled, and all logic runs client-side. | Same, and the formulas themselves are editable by the recipient. | Show where an authoritative check would run. Until then, label the result "advisory". |
| **Input/output** | Hostile inputs on the low-code side were **written by the script**, not typed in the GUI. That's a different code path. | `textContent` claimed (C6). | Formula injection untested: typing `=WEBSERVICE("http://example.invalid")` into `B5`. Whether the `@` format keeps it as text in the GUI is untested. | GUI-typed `=1+1` and `=WEBSERVICE(...)` in `B3:B6`, plus `=TYPE(B5)` and a network capture. Export to `.csv`, open in Excel, and check whether cell content executes. |
| **Integrity of distributed artifact** | Called "acceptable for fictional data". That covers confidentiality, but the risk is integrity. | The repo controls changes. | "Sharing means sending the file", so anyone can silently change `B10` to always `available`, or add a macro. | Unzip the `.ods` and check `META-INF/manifest.xml` and any `Basic/` or `Scripts/` folder for macros. Record the Calc macro-security level. Publish a hash of the released file. |
| **Metadata / privacy** | Not checked. | Commit author identities, plus repo visibility. | `meta.xml` may contain the creator name, generator string and paths from the UNO build. | `unzip -p file.ods meta.xml`, `git log --format='%an %ae'`, and the repo's visibility setting. |
| **SCA** | Asymmetric scoring. | `npm audit` on zero dependencies is vacuous. The real dependencies are Playwright (C-side tests), Node, and the student's browser. | `issue` for unpinned LibreOffice. Fair, but the browser is equally unpinned. | List the versions of Node, Playwright and Chromium used. Record a minimum LibreOffice version in the file or README, and score both sides on the same basis. |
| **Secrets** | "A2 secret scan passes" has no tool or ruleset named. | | | Tool name, version, patterns, and the raw output, including git history and not only the working tree. |
| **Fail-safe defaults** | Not reviewed. | Checkbox defaults to unchecked, so unknown means unblocked. | Same, via L4. | Results for a blank or unknown `roomBlocked`. |

---

## 4. Suggested corrections to the worksheet

1. **§5.3:** replace "`overlapCount` scales to any rows" with the L1 finding. Raise the unresolved low-code defects to at least 3 (L1, L2, L3), and reassess the code side once its source is evidenced.
2. **§6:** add an *expected message* column and the boundary cases from §1.3. Mark SC6 untested until then.
3. **§5.4:** say plainly that the low-code build and its tests are code (Python/UNO). Treat the low-code effort figures as not representative.
4. **§7.3:** remove `.xlsx` as a working export, or show it working.
5. **§7.4:** keep row 2 as `measured`, but add that a single AI run with rounded-up phases supports no effort comparison.
6. **§8:**
   - add a trust-boundary row (`issue` for both builds);
   - add an artifact-integrity/macro row and a metadata row for the low-code build;
   - redo the low-code hostile inputs through the GUI;
   - list the code side's real runtime and test dependencies.