// UI wiring. Reads SAMPLE_DATA but never modifies it.
// The decision comes from canBook (src/booking.js); checker.js only supplies the explanation lines.
import { canBook } from "./src/booking.js";

(function () {
  const $ = (id) => document.getElementById(id);
  const form = $("check-form");
  const roomSel = $("room");
  const fields = ["now", "start", "end"].map($);

  // Populate rooms
  for (const r of SAMPLE_DATA.rooms) {
    const opt = document.createElement("option");
    opt.value = r.id;
    opt.textContent = r.name + (r.blocked ? " — blocked" : "");
    roomSel.appendChild(opt);
  }

  function renderBookings() {
    const list = $("bookings");
    list.innerHTML = "";
    const room = SAMPLE_DATA.rooms.find((r) => r.id === roomSel.value);
    if (room && room.blocked) {
      const li = document.createElement("li");
      li.className = "blocked";
      li.textContent = `Room blocked (${room.blockReason || "unavailable"})`;
      list.appendChild(li);
    }
    const items = SAMPLE_DATA.bookings.filter((b) => b.roomId === roomSel.value);
    if (items.length === 0) {
      const li = document.createElement("li");
      li.textContent = "No bookings.";
      list.appendChild(li);
    }
    for (const b of items) {
      const li = document.createElement("li");
      li.textContent = `${fmt(b.start)}–${fmt(b.end)} (${b.start}–${b.end})  ${b.title}`;
      list.appendChild(li);
    }
  }

  function updatePreview(input) {
    const el = document.querySelector(`.time-preview[data-for="${input.id}"]`);
    const v = Number(input.value);
    el.textContent = input.value !== "" && Number.isInteger(v) && v >= 0 && v <= 1440 ? `= ${fmt(v)}` : "";
  }

  // Hide any decision/error that no longer matches the current inputs.
  function resetFeedback() {
    $("result").hidden = true;
    $("field-error").hidden = true;
  }

  // Basic field validation: present and whole number. Rule checks happen in checker.js.
  function readFields() {
    const errors = [];
    const values = {};
    for (const input of fields) {
      const label = form.querySelector(`label[for="${input.id}"]`).textContent;
      const raw = input.value.trim();
      const n = Number(raw);
      const bad = raw === "" || !Number.isInteger(n);
      input.setAttribute("aria-invalid", bad ? "true" : "false");
      if (raw === "") errors.push(`${label} is required.`);
      else if (!Number.isInteger(n)) errors.push(`${label} must be a whole number.`);
      values[input.id] = n;
    }
    return { errors, values };
  }

  function showResult(result) {
    const box = $("result");
    box.hidden = false;
    box.className = "result " + (result.available ? "ok" : "no");
    $("decision").textContent = result.available ? "✔ Available" : "✖ Unavailable";
    const ul = $("reasons");
    ul.innerHTML = "";
    for (const r of result.reasons) {
      const li = document.createElement("li");
      li.textContent = r;
      ul.appendChild(li);
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const errEl = $("field-error");
    const { errors, values } = readFields();
    if (errors.length) {
      errEl.textContent = errors.join(" ");
      errEl.hidden = false;
      $("result").hidden = true;
      return;
    }
    errEl.hidden = true;
    const room = SAMPLE_DATA.rooms.find((r) => r.id === roomSel.value);
    const bookings = SAMPLE_DATA.bookings.filter((b) => b.roomId === roomSel.value);
    const available = canBook({ ...values, blocked: room.blocked, bookings });
    const { reasons } = checkAvailability({ roomId: roomSel.value, ...values }, SAMPLE_DATA);
    showResult({ available, reasons });
  });

  roomSel.addEventListener("change", () => { renderBookings(); resetFeedback(); });
  fields.forEach((f) => {
    f.addEventListener("input", () => {
      updatePreview(f);
      f.setAttribute("aria-invalid", "false");
      resetFeedback();
    });
    updatePreview(f);
  });
  renderBookings();
})();
