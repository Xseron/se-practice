# Google Sheets configuration (as entered)

Spreadsheet "SIS 06 - Consultation Request (low-code)", one sheet, private to the owner (not shared).
File settings: locale United States, time zone (GMT+05:00) Almaty.

One row per submitted request, in submission order. Columns A-G are the inputs (A is the test ID);
`Date` and `Start` are entered as text (`'2027-02-15`, `'10:00`) so Sheets does not turn them into
date values. H-J are formulas, the same in every row (row 2 shown; ranges ending in `1` grow with the row).

**H2 `Result`** (rules R1-R11 of report.md 2.3, first failing rule wins):

```text
=LET(n,TRIM(B2),e,TRIM(C2),tp,D2,d,TO_TEXT(E2),t,TO_TEXT(F2),du,G2,
 dt,IFERROR(DATE(VALUE(LEFT(d,4)),VALUE(MID(d,6,2)),VALUE(RIGHT(d,2))),0),
 dok,AND(REGEXMATCH(d,"^\d{4}-\d{2}-\d{2}$"),dt>0,TEXT(dt,"yyyy-mm-dd")=d),
 sm,IF(REGEXMATCH(t,"^([01]\d|2[0-3]):[0-5]\d$"),VALUE(LEFT(t,2))*60+VALUE(RIGHT(t,2)),-1),
 em,sm+du,
 IF(OR(LEN(n)<2,LEN(n)>60),"Enter your name (2-60 characters).",
 IF(OR(LEN(e)>100,NOT(REGEXMATCH(e,"^[^\s@]+@[^\s@]+\.[^\s@]+$"))),"Enter a valid e-mail address.",
 IF(ISNA(MATCH(tp,{"Web development","Backend","Security","Other"},0)),"Choose a topic from the list.",
 IF(NOT(dok),"Enter a valid date.",
 IF(dt<TODAY(),"The date is in the past.",
 IF(WEEKDAY(dt,2)>5,"Choose a weekday (Monday-Friday).",
 IF(OR(sm<0,MOD(sm,30)<>0),"Start on the hour or half hour (:00 or :30).",
 IF(sm<600,"Consultations start at 10:00 or later.",
 IF(AND(du<>30,du<>60),"Choose 30 or 60 minutes.",
 IF(em>1140,"The consultation must end by 19:00.",
 IF(SUMPRODUCT((LEFT(H$1:H1,8)="Accepted")*(E$1:E1=d)*(I$1:I1<em)*(J$1:J1>sm))>0,"This time is already taken.",
 "Accepted: "&d&" "&t&"-"&TEXT(em/1440,"hh:mm")&", "&tp))))))))))))
```

(Line breaks added here for reading; in the cell it is one line.)

**I2 `StartMin`**: `=IF(LEFT(H2,8)="Accepted",VALUE(LEFT(F2,2))*60+VALUE(RIGHT(F2,2)),-1)`

**J2 `EndMin`**: `=IF(I2<0,-1,I2+G2)`

`-1` means "not booked"; only rows whose result starts with `Accepted` take part in the overlap check.

Exports in this folder: `consultation-requests.csv` (values) and `consultation-requests.xlsx` (with
formulas; Excel shows the Sheets-only functions as `__xludf.DUMMYFUNCTION` with the cached values).
