My earlier tool calls returned no output, so I couldn't find or edit the files on disk. Everything below is based on the code you pasted, and I haven't run it.

## Review (start, end and current-time inputs only)

1. **Stale result after editing times.** Changing the room hides the old result, but editing Start, End or Current time doesn't. The page can keep showing "✔ Available" for values that are no longer in the inputs. This is the most serious problem because it undermines AC5's "clear decision".
2. **Error state never clears while typing.** Once a field gets `aria-invalid="true"` (red border) and `#field-error` appears, both stay until the next submit, even after the user fixes the value.
3. **Duplicated "hide result" logic.** `$("result").hidden = true` is written in two places (the submit error path and the room `change` handler).
4. Minor, not changed: the label text is reused in error messages, which gives "Current time (min) is required." `updatePreview` hardcodes `1440` instead of using `DAY_END`.

## Suggested cleanup

Add one `resetFeedback()` helper and call it whenever an input changes. It hides the stale result and clears the stale error message, and it replaces the duplicated hide-result line in the room handler. When a time field is edited, its own `aria-invalid` is also cleared.

**Why AC1–AC6 still hold:**
- AC1–AC4: the rule logic in `checker.js` is untouched.
- AC5: the result still renders on every submit. Bookings data is still only read, and stale decisions no longer linger.
- AC6: the layout and CSS are untouched, and validation feedback is still shown on submit. It is now also cleared once the user starts fixing the input.

Only `app.js` changes.

===== app.js =====
```js
// UI wiring. Reads SAMPLE_DATA but never modifies it.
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
    showResult(checkAvailability({ roomId: roomSel.value, ...values }, SAMPLE_DATA));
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
```

**Quick manual check:**
1. Choose D305, set start 660 and end 720, and submit. You should see "✔ Available".
2. Change End to 730. The result box should disappear.
3. Clear Start and submit. The red border and error message should appear.
4. Type a value into Start. Its red border and the error message should clear.