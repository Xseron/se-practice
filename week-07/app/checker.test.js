// Run: node room-checker/checker.test.js
const assert = require("assert");
const { checkAvailability } = require("./checker");
const { SAMPLE_DATA } = require("./data");

const snapshot = JSON.stringify(SAMPLE_DATA);
const check = (roomId, start, end, now = 480) =>
  checkAvailability({ roomId, start, end, now }, SAMPLE_DATA).available;

const cases = [
  ["AC1 valid interval", check("A101", 600, 660), true],
  ["AC1 start == end", check("A101", 800, 800), false],
  ["AC1 start > end", check("A101", 820, 800), false],
  ["AC1 negative start", check("A101", -10, 30, -20), false],
  ["AC1 end > 1440", check("A101", 1400, 1441), false],
  ["AC1 end == 1440 ok", check("A101", 1380, 1440), true],
  ["AC1 start == now", check("A101", 800, 820, 800), false],
  ["AC1 start before now", check("A101", 790, 820, 800), false],
  ["AC2 exactly 120 ok", check("A101", 780, 900), true],
  ["AC2 121 min", check("A101", 780, 901), false],
  ["AC3 blocked room", check("C010", 600, 660), false],
  ["AC4 overlap", check("A101", 570, 630), false],
  ["AC4 contained", check("A101", 680, 700), false],
  ["AC4 enclosing", check("B204", 590, 710), false],
  ["AC4 touch end", check("A101", 600, 660), true],
  ["AC4 touch start", check("A101", 750, 800), true],
  ["AC4 other room no clash", check("B204", 540, 600), true],
  ["AC4 D305 touch 11:00–12:00", check("D305", 660, 720, 540), true],
  ["AC4 D305 overlap 10:30–11:30", check("D305", 630, 690, 540), false],
  ["Non-integer", checkAvailability({ roomId: "A101", start: 600.5, end: 660, now: 480 }, SAMPLE_DATA).available, false],
];

let failed = 0;
for (const [name, got, want] of cases) {
  const ok = got === want;
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
}
assert.strictEqual(JSON.stringify(SAMPLE_DATA), snapshot, "AC5: data was modified");
console.log("PASS  AC5 data unchanged");
if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log("All tests passed.");
