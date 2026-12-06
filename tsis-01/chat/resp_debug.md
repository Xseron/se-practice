# Three failures: 2 test bugs, 1 environment problem, 0 site bugs

## T-01: test is wrong

**Root cause:** On `privacy.html`, the Privacy link is in the footer (`<p class="footer-links">`), not inside a `<nav>`. The site marks it correctly with `aria-current="page"`, but the test only looks for `nav a[aria-current="page"]`. Privacy is the only page not in the header nav, so it is the only one that fails.

**Fix (test):** widen the selector.

```js
const cur = await page.$$eval('a[aria-current="page"]', (a) => a.map((x) => x.getAttribute('href')));
```

`'privacy.html'.includes('privacy')` then passes. If you want to keep it strict, use `'nav a[aria-current="page"], .footer-links a[aria-current="page"]'`.

## T-11: test is wrong

**Root cause:** The only element without a ring is `BODY`. Its `textContent` starts with "Skip to content", which is why the debug line shows that text. Tab wraps around: after the last focusable element, focus leaves the document and `document.activeElement` falls back to `<body>`. With 40 presses and about 27 focusable elements, the loop is guaranteed to hit that state once. `body` is not a focus stop, so it has no focus ring, and the site is fine.

**Fix (test):** ignore the document fallback.

```js
seen.add(`${f.tag}:${f.txt}`); if (f.tag !== 'BODY' && f.tag !== 'HTML' && !f.ring) ring = false;
```

Your size count will drop to 27 real elements. That is expected.

## T-16: neither site nor test; local Edge environment

**Root cause:** `<launched> pid=32344` followed immediately by "Target … closed" means `msedge.exe` started and then exited before Playwright could connect over `--remote-debugging-pipe`. Your page code never ran. The most likely causes on Windows, in order:

1. **An Edge update is pending.** If a `new_msedge.exe` file exists in `C:\Program Files (x86)\Microsoft\Edge\Application\`, Edge relaunches itself, which kills the pipe. Fix: open Edge, go to `edge://settings/help`, and restart Edge or reboot.
2. **A policy blocks automation.** Check `edge://policy` for `RemoteDebuggingAllowed = false` or `HeadlessModeEnabled = false`. This is common on managed machines or with some security software. Fix: remove the policy, or run T-16 on a machine without it.
3. **The installed Edge is too old or too new for Playwright 1.57.** Compare `edge://version` against the Edge/Chromium version that Playwright 1.57 supports. Fix: update Edge, or run `npx playwright install msedge` from an admin shell.

**To confirm which one it is,** capture Edge's own stderr, which Playwright truncates by default:

```powershell
$env:DEBUG="pw:browser*"; node tools/e2e.mjs
```

You can also try `open(bt, { channel: 'msedge', headless: false })`. If headed mode works, the problem is headless-specific or policy-related.

**Optional small test hardening:** move `await b.close()` into a `finally` block. Right now an exception after launch leaks the browser process. This is not the cause of this failure, though.