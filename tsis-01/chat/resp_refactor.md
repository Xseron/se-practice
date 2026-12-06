# Removing the duplicated header and footer

## Options compared

| | A. JS include (`fetch` or custom element) | B. Server-side include (PHP `include` / SSI) | **C. Partials plus a sync script (recommended)** | D. Static site generator (Hugo, 11ty) |
|---|---|---|---|---|
| Works without JS (FR-11) | ❌ Without JS there's no nav or footer. Crawlers and `curl` also see a bare page. | ✅ The server sends full HTML. | ✅ The files on disk are full HTML. | ✅ |
| No framework | ✅ | ✅ | ✅ About 100 lines of Go, standard library only. | ⚠️ It's a tool with its own templating conventions. |
| Deploy = upload files | ✅ | ⚠️ Depends on the host (see below). | ✅ You upload the same `*.html` files as today. | ⚠️ You upload a generated `public/` folder instead of your sources. |
| Size impact | Extra requests and a layout shift (the header pops in). | None | None. The bytes are identical to today. | None |
| URLs | Unchanged | Change to `.php`, unless you get `.html` parsed as PHP via `.htaccess`. Whether that works on InfinityFree is not guaranteed. | Unchanged | Unchanged |
| Local preview | Needs a local server (`fetch` fails on `file://`). | Needs PHP or Apache locally. | Double-click the file, as now. | Needs the dev server. |
| Host lock-in | None | Tied to PHP or SSI. Many free hosts disable `mod_include`. | None | None |
| Failure mode | Users see a broken page. | Users see a broken page. | You forget to run it, so one page has a stale header. A `-check` flag catches this. | The build breaks. |

**A** is ruled out by FR-11. **B** works, but it ties the site to InfinityFree's PHP setup, changes your URLs (which affects hreflang links and existing links), and makes local preview harder. **D** is too heavy for seven pages and adds a separate output folder.

## Recommendation: C, "single source, synced copies"

- The header and footer live once, in `partials/`.
- Each page marks where they go with HTML comments.
- `go run tools/sync/main.go` rewrites the content between the markers.

The pages stay complete, valid, JS-free HTML. What you upload is exactly what you edit, and the site still works if you never run the script. This isn't really a build step: there's no output folder and nothing to compile before deploying. The script only refreshes copies.

The active nav item, which is the only per-page difference, comes from the `data-page` attribute you already have on `<html>`.

### Layout

```
/
├── index.html, about.html, …      ← deployed (unchanged URLs)
├── css/  js/  img/                ← deployed
├── partials/
│   ├── header.html                ← single source of truth
│   └── footer.html
└── tools/sync/main.go             ← not deployed
```

### 1. `partials/header.html`

This is your current header plus the skip link. The only change is the `{{current NAME}}` placeholders.

```html
  <a class="skip-link" href="#main" data-i18n="common.skip">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html">
        <span class="brand-mark" aria-hidden="true">DT</span>
        <span class="brand-name">David Torossyan</span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span data-i18n="nav.menu">Menu</span>
      </button>
      <nav id="site-nav" class="site-nav" aria-label="Main navigation" data-i18n-attr="aria-label:nav.label">
        <ul>
          <li><a href="index.html"{{current home}} data-i18n="nav.home">Home</a></li>
          <li><a href="about.html"{{current about}} data-i18n="nav.about">About</a></li>
          <li><a href="projects.html"{{current projects}} data-i18n="nav.projects">Projects</a></li>
          <li><a href="watches.html"{{current watches}} data-i18n="nav.watches">Watches</a></li>
          <li><a href="contact.html"{{current contact}} data-i18n="nav.contact">Contact</a></li>
        </ul>
      </nav>
      <div class="lang-switch" role="group" aria-label="Language" data-i18n-attr="aria-label:lang.label">
        <a href="?lang=kk" hreflang="kk" lang="kk" data-lang="kk" title="Қазақша">KK</a>
        <a href="?lang=ru" hreflang="ru" lang="ru" data-lang="ru" title="Русский">RU</a>
        <a href="?lang=en" hreflang="en" lang="en" data-lang="en" title="English" aria-current="true">EN</a>
      </div>
    </div>
  </header>
```

### 2. `partials/footer.html`

Cut the block from `  <footer class="site-footer">` through `  </footer>` out of `index.html` and paste it in **verbatim**. It has no per-page variation, so it needs no placeholders.

### 3. Pages: replace the blocks with markers

Do this once per page. The content between the markers is generated, so you can leave the old content there and the first sync will overwrite it.

```html
<body>
  <!-- include:header -->
  <!-- /include:header -->

  <main id="main" class="container" tabindex="-1">
    …page content…
  </main>

  <!-- include:footer -->
  <!-- /include:footer -->
</body>
```

Make sure every page has `data-page="…"` on `<html>`. Pages with a value that isn't in the nav, such as `privacy`, simply get no `aria-current`.

### 4. `tools/sync/main.go`

```go
// sync — copies partials/*.html into every page between
// <!-- include:NAME --> and <!-- /include:NAME --> markers.
//
//   go run tools/sync/main.go          update pages
//   go run tools/sync/main.go -check   exit 1 if any page is out of date
//
// {{current NAME}} in a partial becomes ` aria-current="page"` when NAME
// equals the page's <html data-page="…">, otherwise it is removed.
package main

import (
	"bytes"
	"errors"
	"flag"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"strings"
)

var (
	pageAttr   = regexp.MustCompile(`<html[^>]*\bdata-page="([a-z0-9-]+)"`)
	openMarker = regexp.MustCompile(`<!-- include:([a-z0-9-]+) -->`)
	currentTag = regexp.MustCompile(`\{\{current ([a-z0-9-]+)\}\}`)
)

func main() {
	root := flag.String("root", ".", "site root")
	check := flag.Bool("check", false, "report out-of-date pages without writing")
	flag.Parse()

	partials, err := loadPartials(filepath.Join(*root, "partials"))
	if err != nil {
		fail(err)
	}

	pages, err := filepath.Glob(filepath.Join(*root, "*.html"))
	if err != nil {
		fail(err)
	}

	stale := 0
	for _, path := range pages {
		src, err := os.ReadFile(path)
		if err != nil {
			fail(err)
		}
		out, err := render(src, partials)
		if err != nil {
			fail(fmt.Errorf("%s: %w", path, err))
		}
		if bytes.Equal(src, out) {
			continue
		}
		stale++
		if *check {
			fmt.Println("out of date:", path)
			continue
		}
		if err := os.WriteFile(path, out, 0o644); err != nil {
			fail(err)
		}
		fmt.Println("updated:", path)
	}

	if *check && stale > 0 {
		os.Exit(1)
	}
}

// loadPartials reads partials/NAME.html with line endings normalised to \n.
func loadPartials(dir string) (map[string]string, error) {
	files, err := filepath.Glob(filepath.Join(dir, "*.html"))
	if err != nil {
		return nil, err
	}
	m := make(map[string]string, len(files))
	for _, f := range files {
		b, err := os.ReadFile(f)
		if err != nil {
			return nil, err
		}
		body := strings.ReplaceAll(string(b), "\r\n", "\n")
		m[strings.TrimSuffix(filepath.Base(f), ".html")] = strings.TrimRight(body, "\n")
	}
	return m, nil
}

func render(src []byte, partials map[string]string) ([]byte, error) {
	m := pageAttr.FindSubmatch(src)
	if m == nil {
		return nil, errors.New(`missing data-page="…" on <html>`)
	}
	page := string(m[1])

	// Keep the page's own line endings (CRLF on Windows checkouts).
	nl := "\n"
	if bytes.Contains(src, []byte("\r\n")) {
		nl = "\r\n"
	}

	out := src
	seen := map[string]bool{}
	for _, sub := range openMarker.FindAllSubmatch(src, -1) {
		name := string(sub[1])
		if seen[name] {
			continue
		}
		seen[name] = true

		body, ok := partials[name]
		if !ok {
			return nil, fmt.Errorf("no partials/%s.html", name)
		}
		body = currentTag.ReplaceAllStringFunc(body, func(tag string) string {
			if currentTag.FindStringSubmatch(tag)[1] == page {
				return ` aria-current="page"`
			}
			return ""
		})
		body = strings.ReplaceAll(body, "\n", nl)

		q := regexp.QuoteMeta(name)
		block := regexp.MustCompile(`(?s)(<!-- include:` + q + ` -->).*?([ \t]*<!-- /include:` + q + ` -->)`)
		if !block.Match(out) {
			return nil, fmt.Errorf("<!-- include:%s --> has no closing marker", name)
		}
		// ReplaceAllFunc, not ReplaceAll: partial bodies may contain "$".
		out = block.ReplaceAllFunc(out, func(match []byte) []byte {
			g := block.FindSubmatch(match)
			var b bytes.Buffer
			b.Write(g[1])
			b.WriteString(nl + body + nl)
			b.Write(g[2])
			return b.Bytes()
		})
	}
	return out, nil
}

func fail(err error) {
	fmt.Fprintln(os.Stderr, "sync:", err)
	os.Exit(1)
}
```

### Workflow

```powershell
# edit partials/header.html, then:
go run tools/sync/main.go
# upload *.html (plus css/ js/ img/ if they changed) as before
```

- **Idempotent:** running the script twice changes nothing, and the output is byte-for-byte what you'd write by hand.
- **Safety net (optional):** add a `.git/hooks/pre-commit` that runs `go run tools/sync/main.go -check`. Then a stale page can't be committed.
- **Don't upload `partials/` or `tools/`.** If they slip onto the server, they're harmless fragments, but excluding them keeps crawlers from indexing headless snippets.
- **Constraints check:** FR-11 holds because every served page is complete HTML and `nav.js` still only enhances. The page weight is unchanged and well under 500 KB. There's no framework and no runtime dependency, and you deploy by uploading files as before.

If you later want to deduplicate the shared `<head>` lines too (stylesheet, scripts, `color-scheme`), add `partials/head-assets.html` and a marker pair in `<head>`. Keep `<title>`, the description and the per-page `hreflang` URLs inline, because those differ per page.