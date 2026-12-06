/*
 * i18n.js — language detection, loading and switching.
 * Loaded synchronously in <head> on every page (tiny, no dependencies).
 *
 * Order of precedence (FR-03):
 *   1. ?lang=kk|ru|en in the URL (valid value is also saved)
 *   2. localStorage "lang"
 *   3. the browser language (first of navigator.languages that is kk/ru/en)
 *   4. English
 * Unknown values are ignored at every step.
 *
 * Texts: every element with data-i18n="key" gets textContent = dict[key].
 * Attributes: data-i18n-attr="attr:key;attr2:key2".
 * Page meta: <html data-page="X"> uses keys X.metaTitle and X.metaDesc.
 * Never uses innerHTML.
 */
(() => {
  'use strict';

  const SUPPORTED = ['kk', 'ru', 'en'];
  const DEFAULT_LANG = 'en';
  const STORAGE_KEY = 'lang';
  const PENDING_CLASS = 'i18n-pending';
  const PENDING_TIMEOUT_MS = 2000;

  const root = document.documentElement;
  const scriptSrc = document.currentScript && document.currentScript.src;
  // Resolve dictionaries relative to this script, so 404.html works at any URL depth.
  const dictBase = new URL('../i18n/', scriptSrc || window.location.href);

  root.classList.add('js');

  const isSupported = (value) => SUPPORTED.includes(value);

  const storage = (() => {
    try {
      const probe = '__i18n_probe__';
      window.localStorage.setItem(probe, probe);
      window.localStorage.removeItem(probe);
      return window.localStorage;
    } catch (err) {
      return null;
    }
  })();

  function readSaved() {
    if (!storage) return null;
    try {
      const value = storage.getItem(STORAGE_KEY);
      return isSupported(value) ? value : null;
    } catch (err) {
      return null;
    }
  }

  function save(lang) {
    if (!storage) return;
    try {
      storage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* storage full or blocked: ignore */
    }
  }

  function readUrl() {
    try {
      const raw = new URLSearchParams(window.location.search).get('lang');
      const value = raw ? raw.trim().toLowerCase() : '';
      return isSupported(value) ? value : null;
    } catch (err) {
      return null;
    }
  }

  function readBrowser() {
    const list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ''];
    for (const tag of list) {
      const primary = String(tag).toLowerCase().split('-')[0];
      if (isSupported(primary)) return primary;
    }
    return null;
  }

  function detect() {
    const fromUrl = readUrl();
    if (fromUrl) {
      save(fromUrl);
      return fromUrl;
    }
    return readSaved() || readBrowser() || DEFAULT_LANG;
  }

  const dicts = Object.create(null);
  const inflight = Object.create(null);
  let current = DEFAULT_LANG; // the HTML ships English

  function load(lang) {
    if (dicts[lang]) return Promise.resolve(dicts[lang]);
    if (!inflight[lang]) {
      const url = new URL(lang + '.json', dictBase).href;
      inflight[lang] = fetch(url, { credentials: 'same-origin' })
        .then((res) => {
          if (!res.ok) throw new Error('HTTP ' + res.status + ' for ' + url);
          return res.json();
        })
        .then((data) => {
          if (!data || typeof data !== 'object') throw new Error('Invalid dictionary: ' + url);
          dicts[lang] = data;
          return data;
        })
        .finally(() => {
          delete inflight[lang];
        });
    }
    return inflight[lang];
  }

  /** Translate a key; {name} placeholders are replaced from vars (as plain text). */
  function t(key, vars) {
    let str = (dicts[current] && dicts[current][key]) || (dicts.en && dicts.en[key]);
    if (typeof str !== 'string' || !str) return key;
    if (vars) {
      str = str.replace(/\{(\w+)\}/g, (match, name) =>
        Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match);
    }
    return str;
  }

  function setMeta(selector, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  }

  function isText(value) {
    return typeof value === 'string' && value.trim() !== '';
  }

  // If localStorage is unavailable, carry the language in internal links instead.
  function decorateLinks(lang) {
    if (storage) return;
    document.querySelectorAll('a[href]').forEach((a) => {
      if (a.hasAttribute('data-lang')) return;
      const href = a.getAttribute('href');
      if (!href || /^(mailto:|tel:|#)/i.test(href)) return;
      let url;
      try {
        url = new URL(href, window.location.href);
      } catch (err) {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (!/(\.html|\/)$/.test(url.pathname)) return;
      url.searchParams.set('lang', lang);
      a.setAttribute('href', url.pathname + url.search + url.hash);
    });
  }

  function apply(lang) {
    const dict = dicts[lang];
    if (!dict) return;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = dict[el.getAttribute('data-i18n')];
      if (isText(value)) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.getAttribute('data-i18n-attr').split(';').forEach((pair) => {
        const idx = pair.indexOf(':');
        if (idx < 1) return;
        const attr = pair.slice(0, idx).trim();
        const value = dict[pair.slice(idx + 1).trim()];
        if (attr && isText(value)) el.setAttribute(attr, value);
      });
    });

    root.setAttribute('lang', lang);

    const page = root.getAttribute('data-page');
    if (page) {
      const title = dict[page + '.metaTitle'];
      const desc = dict[page + '.metaDesc'];
      if (isText(title)) {
        document.title = title;
        setMeta('meta[property="og:title"]', title);
      }
      if (isText(desc)) {
        setMeta('meta[name="description"]', desc);
        setMeta('meta[property="og:description"]', desc);
      }
    }

    document.querySelectorAll('a[data-lang]').forEach((a) => {
      if (a.getAttribute('data-lang') === lang) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });

    current = lang;
    decorateLinks(lang);
    document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang } }));
  }

  function updateUrl(lang) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
    } catch (err) {
      /* file:// or very old browser: ignore */
    }
  }

  let pendingTimer = 0;
  function unhide() {
    root.classList.remove(PENDING_CLASS);
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      pendingTimer = 0;
    }
  }

  function setLang(lang, opts) {
    const options = opts || {};
    if (!isSupported(lang)) return Promise.resolve(current);
    return load(lang)
      .then(() => {
        apply(lang);
        if (options.save) save(lang);
        if (options.updateUrl) updateUrl(lang);
        return lang;
      })
      .catch((err) => {
        console.warn('[i18n] could not load "' + lang + '":', err);
        return current;
      })
      .finally(unhide);
  }

  // ---- start-up ----
  const initial = detect();
  if (initial !== DEFAULT_LANG) {
    root.classList.add(PENDING_CLASS);
    pendingTimer = setTimeout(unhide, PENDING_TIMEOUT_MS);
  }
  load(initial).catch(() => null); // start the request while the page parses

  function start() {
    setLang(initial);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }

  // KK / RU / EN links: switch in place and stay on the same page (FR-02).
  document.addEventListener('click', (event) => {
    const target = event.target;
    const link = target && target.closest ? target.closest('a[data-lang]') : null;
    if (!link) return;
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const lang = link.getAttribute('data-lang');
    if (!isSupported(lang)) return;
    event.preventDefault();
    setLang(lang, { save: true, updateUrl: true });
  });

  // Page restored from the back/forward cache: catch up with a newer choice.
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    const saved = readSaved();
    if (saved && saved !== current) setLang(saved, { updateUrl: true });
  });

  window.I18N = Object.freeze({
    t,
    setLang: (lang) => setLang(lang, { save: true, updateUrl: true }),
    get lang() {
      return current;
    },
    supported: SUPPORTED.slice()
  });
})();
