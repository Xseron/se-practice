"""Build the low-code checker as a LibreOffice Calc workbook (cell formulas only, no macros),
then set the inputs of T1-T8 into its input cells, recalculate and read what its formulas produce."""
import sys, time, subprocess, os
import uno
from com.sun.star.beans import PropertyValue

OUT = sys.argv[1]            # week-12 folder (forward slashes)
SOFFICE = r"C:\Program Files\LibreOffice\program\soffice.exe"

def prop(n, v):
    p = PropertyValue(); p.Name = n; p.Value = v; return p

proc = subprocess.Popen([SOFFICE, "--headless", "--norestore", "--nologo",
                         "--accept=pipe,name=w12lowcode;urp;"])
local = uno.getComponentContext()
resolver = local.ServiceManager.createInstanceWithContext("com.sun.star.bridge.UnoUrlResolver", local)
for _ in range(60):
    try:
        ctx = resolver.resolve("uno:pipe,name=w12lowcode;urp;StarOffice.ComponentContext"); break
    except Exception:
        time.sleep(1)
smgr = ctx.ServiceManager
desktop = smgr.createInstanceWithContext("com.sun.star.frame.Desktop", ctx)
doc = desktop.loadComponentFromURL("private:factory/scalc", "_blank", 0, (prop("Hidden", True),))
sheets = doc.Sheets
check = sheets.getByIndex(0); check.Name = "Check"
sheets.insertNewByName("Bookings", 1)
book = sheets.getByName("Bookings")

# text number format, so "09:00" typed by a person stays text instead of becoming a time value
fmts = doc.NumberFormats
loc = uno.createUnoStruct("com.sun.star.lang.Locale")
TEXT_FMT = fmts.queryKey("@", loc, False)
if TEXT_FMT == -1:
    TEXT_FMT = fmts.addNew("@", loc)

def cell(sh, a): return sh.getCellRangeByName(a)

# --- Bookings sheet: the fixed data ---
for a, v in {"A1": "id", "B1": "start", "C1": "end", "D1": "startMin", "E1": "endMin",
             "A2": "B1", "B2": "10:00", "C2": "11:00", "A3": "B2", "B3": "14:00", "C3": "15:00"}.items():
    c = cell(book, a); c.NumberFormat = TEXT_FMT; c.String = v
for r in (2, 3):
    cell(book, "D%d" % r).Formula = "=VALUE(LEFT(B%d;2))*60+VALUE(RIGHT(B%d;2))" % (r, r)
    cell(book, "E%d" % r).Formula = "=VALUE(LEFT(C%d;2))*60+VALUE(RIGHT(C%d;2))" % (r, r)

# --- Check sheet ---
labels = {"A1": "Smart Campus availability - Room A-101 (fictional)", "A2": "Inputs (type here)",
          "A3": "now", "A4": "start", "A5": "durationMinutes", "A6": "roomBlocked",
          "A8": "Outputs (formulas)", "A9": "isAvailable", "A10": "reasonCode", "A11": "message",
          "D2": "Helpers", "D3": "nowMin", "D4": "startMin", "D5": "duration", "D6": "endMin",
          "D7": "overlapCount", "D8": "overlapWith"}
for a, v in labels.items():
    cell(check, a).String = v
for a, v in {"B3": "09:00", "B4": "11:30", "B5": "60", "B6": "no"}.items():
    c = cell(check, a); c.NumberFormat = TEXT_FMT; c.String = v

TIME_RE = '"^([01][0-9]|2[0-3]):[0-5][0-9]$"'
FORMULAS = {
    "E3": '=IF(ISNA(REGEX(B3;%s));-1;VALUE(LEFT(B3;2))*60+VALUE(RIGHT(B3;2)))' % TIME_RE,
    "E4": '=IF(ISNA(REGEX(B4;%s));-1;VALUE(LEFT(B4;2))*60+VALUE(RIGHT(B4;2)))' % TIME_RE,
    "E5": '=IF(ISNA(REGEX(TRIM(B5);"^[+-]?[0-9]+$"));"";VALUE(TRIM(B5)))',
    "E6": '=IF(OR(E4<0;E5="");"";E4+E5)',
    "E7": '=IF(E6="";0;SUMPRODUCT((E4<Bookings.E2:E3)*(E6>Bookings.D2:D3)))',
    "E8": '=IF(E7=0;"";IF(AND(E4<Bookings.E2;E6>Bookings.D2);Bookings.A2&" "&Bookings.B2&"-"&Bookings.C2;Bookings.A3&" "&Bookings.B3&"-"&Bookings.C3))',
    "B10": '=IF(OR(E3<0;E4<0;E5="";E5<=0;E6>1440);"invalid_time";IF(E4<=E3;"past_time";IF(E5>120;"too_long";IF(B6="yes";"room_blocked";IF(E7>0;"overlap";"available")))))',
    "B9": '=IF(B10="available";"true";"false")',
    "B11": '=IF(B10="invalid_time";"Enter a duration from 1 to 120 minutes as a whole number, times as HH:MM, ending by 24:00.";IF(B10="past_time";"Choose a start time later than now ("&B3&").";IF(B10="too_long";"A booking can last at most 120 minutes.";IF(B10="room_blocked";"Room A-101 is blocked.";IF(B10="overlap";"Overlaps the existing booking "&E8&".";"Room A-101 is available "&B4&"-"&TEXT(E6/1440;"[HH]:MM")&".")))))',
}
for a, f in FORMULAS.items():
    cell(check, a).Formula = f

# roomBlocked: data-validation list yes / no
from com.sun.star.sheet.ValidationType import LIST
from com.sun.star.sheet.ConditionOperator import EQUAL
c = cell(check, "B6")
v = c.Validation
v.Type = LIST
v.setFormula1('"yes";"no"')
v.ShowErrorMessage = True
c.Validation = v

check.Columns.getByIndex(0).Width = 4200
check.Columns.getByIndex(1).Width = 9000
check.Columns.getByIndex(3).Width = 3200
check.Columns.getByIndex(4).Width = 3200
cell(check, "B11").IsTextWrapped = True
check.Rows.getByIndex(10).Height = 1300
for a in ("A1", "A2", "A8", "D2"):
    cell(check, a).CharWeight = 150.0

def store(url_path, filt, extra=()):
    doc.storeToURL(uno.systemPathToFileUrl(url_path), (prop("FilterName", filt),) + tuple(extra))

lc = os.path.join(OUT, "lowcode")
doc.storeAsURL(uno.systemPathToFileUrl(os.path.join(lc, "smart-campus-lowcode.ods")), (prop("FilterName", "calc8"),))

# formulas as text, for the report and for review in a diff
with open(os.path.join(lc, "formulas.txt"), "w", encoding="utf-8", newline="\n") as f:
    for sh in (check, book):
        rng = sh.getCellRangeByName("A1:E11")
        for r in range(11):
            for col in range(5):
                cc = rng.getCellByPosition(col, r)
                if cc.Formula:
                    f.write("%s.%s%d\t%s\n" % (sh.Name, "ABCDE"[col], r + 1, cc.Formula))

# --- run T1-T8 by setting the input cells and reading the formula outputs ---
CASES = [("T1", "11:30", "60", "no"), ("T2", "10:30", "60", "no"), ("T3", "11:30", "60", "yes"),
         ("T4", "11:30", "0", "no"), ("T5", "11:30", "121", "no"), ("T6", "08:00", "30", "no"),
         ("T7", "13:00", "60", "no"),
         ("DAST abc", "11:30", "abc", "no"), ("DAST -5", "11:30", "-5", "no"),
         ("DAST xss", "11:30", "<img src=x onerror=alert(1)>", "no")]
log = []
def run(start, dur, blocked):
    cell(check, "B3").String = "09:00"; cell(check, "B4").String = start
    cell(check, "B5").String = dur; cell(check, "B6").String = blocked
    doc.calculateAll()
    return "%s | %s | %s" % (cell(check, "B9").String, cell(check, "B10").String, cell(check, "B11").String)

def shot(name, sheet):
    # the PNG export renders page 1 of the first visible sheet, so hide the other sheet meanwhile
    other = book if sheet is check else check
    other.IsVisible = False
    store(os.path.join(OUT, "evidence", name), "calc_png_Export")
    other.IsVisible = True

for cid, s, d, b in CASES:
    log.append("%s (start %s, duration %s, blocked %s) -> %s" % (cid, s, d, b, run(s, d, b)))
    if cid == "T2":
        shot("lowcode-overlap.png", check)
    if cid == "T7":
        shot("lowcode-adjacent.png", check)
rows = book.getCellRangeByName("A1:C3").DataArray
log.append("T8 Bookings sheet after the runs -> %s" % [list(r) for r in rows])
run("11:30", "60", "no")
shot("lowcode-form.png", check)
shot("lowcode-bookings.png", book)
doc.store()   # leave the saved workbook in the T1 state
with open(os.path.join(OUT, "..", "w12_lowcode_runs.txt") if False else sys.argv[2], "w", encoding="utf-8", newline="\n") as f:
    f.write("\n".join(log) + "\n")
print("\n".join(log))
doc.close(True)
try:
    desktop.terminate()
except Exception:
    pass
proc.wait(timeout=30)
