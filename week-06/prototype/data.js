// Fictional sample data. Frozen so the UI cannot change it (AC5).
const SAMPLE_DATA = Object.freeze({
  rooms: Object.freeze([
    Object.freeze({ id: "A101", name: "Room A101 (Seminar)", blocked: false }),
    Object.freeze({ id: "B204", name: "Room B204 (Lab)", blocked: false }),
    Object.freeze({ id: "C010", name: "Room C010 (Studio)", blocked: true, blockReason: "maintenance" }),
    Object.freeze({ id: "D305", name: "Room D305 (Meeting)", blocked: false }),
  ]),
  bookings: Object.freeze([
    Object.freeze({ roomId: "A101", start: 540, end: 600, title: "Intro to Widgets" }),
    Object.freeze({ roomId: "A101", start: 660, end: 750, title: "Study Group Zeta" }),
    Object.freeze({ roomId: "B204", start: 600, end: 720, title: "Robotics Lab" }),
    Object.freeze({ roomId: "B204", start: 900, end: 960, title: "Club Meetup" }),
    // Only booking for D305: 10:00–11:00, used to check AC4 touching/overlap cases.
    Object.freeze({ roomId: "D305", start: 600, end: 660, title: "Design Review" }),
  ]),
});

if (typeof module !== "undefined") module.exports = { SAMPLE_DATA };
