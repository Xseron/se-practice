/*
 * nav.js — menu button for widths under 720 px.
 * Without JavaScript the navigation is always visible (CSS uses html.js).
 */
(() => {
  'use strict';

  const button = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!button || !nav) return;

  const mobile = window.matchMedia('(max-width: 1079.98px)');

  const isOpen = () => button.getAttribute('aria-expanded') === 'true';

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  button.addEventListener('click', () => {
    setOpen(!isOpen());
  });

  // Close after choosing a link.
  nav.addEventListener('click', (event) => {
    if (event.target.closest && event.target.closest('a')) setOpen(false);
  });

  // Escape closes the menu and returns focus to the button.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });

  // Click outside closes the menu.
  document.addEventListener('click', (event) => {
    if (!isOpen()) return;
    if (nav.contains(event.target) || button.contains(event.target)) return;
    setOpen(false);
  });

  // Growing past 720 px resets the state.
  const onChange = (event) => {
    if (!event.matches) setOpen(false);
  };
  if (typeof mobile.addEventListener === 'function') mobile.addEventListener('change', onChange);
  else if (typeof mobile.addListener === 'function') mobile.addListener(onChange);
})();
