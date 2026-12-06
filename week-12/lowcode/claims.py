"""Check the comparison answer's claims L1, L2, L4, L5 on a COPY of the workbook."""
import sys, time, subprocess, shutil, uno
from com.sun.star.beans import PropertyValue
src, copy = sys.argv[1], sys.argv[2]
shutil.copy(src, copy)
def prop(n, v):
    p = PropertyValue(); p.Name = n; p.Value = v; return p
proc = subprocess.Popen([r"C:\Program Files\LibreOffice\program\soffice.exe", "--headless", "--norestore", "--accept=pipe,name=w12claims;urp;"])
local = uno.getComponentContext()
res = local.ServiceManager.createInstanceWithContext("com.sun.star.bridge.UnoUrlResolver", local)
for _ in range(60):
    try: ctx = res.resolve("uno:pipe,name=w12claims;urp;StarOffice.ComponentContext"); break
    except Exception: time.sleep(1)
desk = ctx.ServiceManager.createInstanceWithContext("com.sun.star.frame.Desktop", ctx)
doc = desk.loadComponentFromURL(uno.systemPathToFileUrl(copy), "_blank", 0, (prop("Hidden", True),))
ch, bk = doc.Sheets.getByName("Check"), doc.Sheets.getByName("Bookings")
c = lambda sh, a: sh.getCellRangeByName(a)
def run(s, d, b):
    c(ch,"B3").String="09:00"; c(ch,"B4").String=s; c(ch,"B5").String=d; c(ch,"B6").String=b
    doc.calculateAll()
    return "%s | %s | %s" % (c(ch,"B9").String, c(ch,"B10").String, c(ch,"B11").String)
c(ch,"F1").Formula = "=TYPE(B9)"
print("L2 T1:", run("11:30","60","no"), "| TYPE(B9) =", c(ch,"F1").Value)
print("L4 blank roomBlocked, T3 times:", run("11:30","60",""))
print("L4 roomBlocked 'maybe' via API:", run("11:30","60","maybe"))
print("L5 400-digit duration:", run("11:30","1"*400,"no"))
# L1: third booking appended in row 4
for a, v in {"A4":"B3","B4":"16:00","C4":"17:00"}.items(): c(bk,a).String = v
c(bk,"D4").Formula="=VALUE(LEFT(B4;2))*60+VALUE(RIGHT(B4;2))"; c(bk,"E4").Formula="=VALUE(LEFT(C4;2))*60+VALUE(RIGHT(C4;2))"
print("L1 B3 16:00-17:00 appended in row 4, request 16:30 30 min:", run("16:30","30","no"), "| E7 =", c(ch,"E7").Formula)
doc.close(True)
try: desk.terminate()
except Exception: pass
proc.wait(timeout=30)
