# Consultation request - code-based version

Plain HTML, CSS and JavaScript modules, no dependencies. The page must be served over HTTP
(browsers block ES modules from `file://`). Node.js is needed only for the tests.

```text
cd sis-06/code
python -m http.server 8000
# open http://localhost:8000 in a browser

node test.mjs
```

`test.mjs` runs the test cases T1-T11 of `report.md` section 5 against `logic.js`, in order,
with an in-memory store (T8: a store whose save throws).

Files: `validate.js` (input validation), `logic.js` (overlap rule, saving), `view.js` (form and
output), `index.html`, `style.css`.
