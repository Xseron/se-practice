/* UI display: reads the form, calls BookingRules, renders text only (textContent, never innerHTML).
   No booking rules here. The assistant's app.js, renamed. */
(function () {
  'use strict';

  const rules = window.BookingRules;
  const form = document.getElementById('check-form');
  const resultEl = document.getElementById('result');
  const bookingsEl = document.getElementById('bookings');

  function renderBookings() {
    const items = rules.BOOKINGS.map(function (b) {
      const li = document.createElement('li');
      li.textContent = b.id + ' ' + b.start + '-' + b.end;
      return li;
    });
    bookingsEl.replaceChildren.apply(bookingsEl, items);
  }

  function renderResult(result) {
    resultEl.className = 'result ' + (result.isAvailable ? 'available' : 'unavailable');
    resultEl.replaceChildren();

    const verdict = document.createElement('strong');
    verdict.textContent = result.isAvailable ? 'Available' : 'Unavailable';

    const code = document.createElement('code');
    code.textContent = result.reasonCode;

    resultEl.append(verdict, ': ' + result.message + ' ', '(', code, ')');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const result = rules.checkAvailability({
      start: document.getElementById('start').value,
      durationMinutes: document.getElementById('duration').value, // raw text: validation decides
      roomBlocked: document.getElementById('blocked').checked,
      now: document.getElementById('now').value,
      bookings: rules.BOOKINGS,
    });
    renderResult(result);
    renderBookings(); // re-rendered from the data: shows that nothing changed (SC5)
  });

  renderBookings();
})();
