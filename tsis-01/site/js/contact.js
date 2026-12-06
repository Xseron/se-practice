/*
 * contact.js — Copy button and the contact form (FR-08).
 * - Validates in the browser, shows errors next to each field in the current language.
 * - Valid input opens a pre-filled mailto: link. User input reaches the URL only
 *   through encodeURIComponent and the page only through textContent (NFR-06).
 * - The finished mailto: URL must be at most MAILTO_MAX characters (review finding 1).
 * - Without JavaScript the form falls back to native validation + mailto: action.
 */
(() => {
  'use strict';

  const EMAIL = 'david.torossyan@pm.me';
  const NAME_MAX = 100;
  const MSG_MIN = 10;
  const MSG_MAX = 1500;
  // Some mail handlers (classic Outlook via Windows) cut mailto: URLs at about 2 KB.
  // A Cyrillic letter is 6 characters after encodeURIComponent, so the character
  // limit alone does not keep the URL short; the final URL is checked too.
  const MAILTO_MAX = 2000;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /** Translated text, or '' when the key is not available. */
  function tr(key, vars) {
    if (!window.I18N || typeof window.I18N.t !== 'function') return '';
    const value = window.I18N.t(key, vars);
    return value === key ? '' : value;
  }

  // ---------- Copy button ----------
  const copyBtn = document.getElementById('copy-email');
  const copyStatus = document.getElementById('copy-status');
  const emailNode = document.getElementById('email-address');
  let copyKey = null;

  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.className = 'offscreen';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } finally {
      area.remove();
    }
    if (!ok) throw new Error('copy failed');
  }

  function selectNode(node) {
    if (!node || !window.getSelection) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function renderCopy() {
    if (copyStatus) copyStatus.textContent = copyKey ? tr(copyKey) : '';
  }

  if (copyBtn) {
    copyBtn.hidden = false;
    copyBtn.addEventListener('click', async () => {
      const value = copyBtn.getAttribute('data-copy') || EMAIL;
      try {
        await copyText(value);
        copyKey = 'contact.copied';
      } catch (err) {
        copyKey = 'contact.copyFailed';
        selectNode(emailNode);
      }
      copyBtn.focus();
      renderCopy();
    });
  }

  // ---------- Form ----------
  const form = document.getElementById('contact-form');
  if (!form) {
    document.addEventListener('i18n:change', renderCopy);
    return;
  }

  form.noValidate = true;

  const status = document.getElementById('form-status');
  const mailLink = document.getElementById('mailto-link');
  const counter = document.getElementById('cf-message-count');

  const fields = {
    name: {
      input: form.elements.namedItem('name'),
      check(value) {
        const v = value.trim();
        if (!v) return 'contact.errNameEmpty';
        if (v.length > NAME_MAX) return 'contact.errNameLong';
        return null;
      }
    },
    email: {
      input: form.elements.namedItem('email'),
      check(value) {
        return EMAIL_RE.test(value.trim()) ? null : 'contact.errEmail';
      }
    },
    message: {
      input: form.elements.namedItem('message'),
      check(value) {
        const v = value.trim();
        if (v.length < MSG_MIN) return 'contact.errMsgShort';
        if (v.length > MSG_MAX) return 'contact.errMsgLong';
        return null;
      }
    }
  };

  const names = Object.keys(fields);
  names.forEach((name) => {
    const field = fields[name];
    field.error = document.getElementById(field.input.id + '-error');
    field.key = null;
  });

  let submitted = false;
  let statusKey = null;

  function renderField(field) {
    if (field.key) {
      field.error.textContent = tr(field.key) || field.input.validationMessage || '';
      field.input.setAttribute('aria-invalid', 'true');
    } else {
      field.error.textContent = '';
      field.input.removeAttribute('aria-invalid');
    }
  }

  function validate(name) {
    const field = fields[name];
    field.key = field.check(field.input.value);
    renderField(field);
    return !field.key;
  }

  function renderCounter() {
    if (!counter) return;
    const n = String(fields.message.input.value.length);
    counter.textContent = tr('contact.counter', { n, max: String(MSG_MAX) }) || (n + ' / ' + MSG_MAX);
  }

  function renderStatus() {
    if (status) status.textContent = statusKey ? tr(statusKey) : '';
  }

  names.forEach((name) => {
    const field = fields[name];
    field.input.addEventListener('input', () => {
      if (submitted || field.key) validate(name);
      if (name === 'message') renderCounter();
    });
    field.input.addEventListener('blur', () => {
      if (field.input.value.trim() !== '') validate(name);
    });
  });

  function buildMailto(name, email, message) {
    const subject = tr('contact.subject', { name }) || name;
    const replyTo = tr('contact.replyTo', { email }) || email;
    const body = message + '\r\n\r\n— ' + name + '\r\n' + replyTo;
    return 'mailto:' + EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitted = true;

    const firstInvalid = names.map((name) => (validate(name) ? null : name)).find(Boolean);
    if (firstInvalid) {
      statusKey = null;
      renderStatus();
      if (mailLink) mailLink.hidden = true;
      fields[firstInvalid].input.focus();
      return;
    }

    const url = buildMailto(
      fields.name.input.value.trim(),
      fields.email.input.value.trim(),
      fields.message.input.value.trim()
    );

    if (url.length > MAILTO_MAX) {
      fields.message.key = 'contact.errMsgEncoded';
      renderField(fields.message);
      statusKey = null;
      renderStatus();
      if (mailLink) mailLink.hidden = true;
      fields.message.input.focus();
      return;
    }

    if (mailLink) {
      mailLink.href = url;
      mailLink.hidden = false;
    }
    statusKey = 'contact.opened';
    renderStatus();
    window.location.href = url;
  });

  document.addEventListener('i18n:change', () => {
    names.forEach((name) => renderField(fields[name]));
    renderCounter();
    renderStatus();
    renderCopy();
  });

  renderCounter();
})();
