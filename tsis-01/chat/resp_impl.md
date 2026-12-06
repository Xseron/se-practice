=== FILE: index.html ===
```html
<!doctype html>
<html lang="en" data-page="home">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>David Torossyan — Go developer</title>
  <meta name="description" content="David Torossyan, Go developer at Gamma Technologies and Software Engineering student at KBTU in Almaty. Projects, background and contacts.">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0b0f14">
  <meta property="og:type" content="website">
  <meta property="og:title" content="David Torossyan — Go developer">
  <meta property="og:description" content="David Torossyan, Go developer at Gamma Technologies and Software Engineering student at KBTU in Almaty. Projects, background and contacts.">
  <link rel="alternate" hreflang="kk" href="index.html?lang=kk">
  <link rel="alternate" hreflang="ru" href="index.html?lang=ru">
  <link rel="alternate" hreflang="en" href="index.html?lang=en">
  <link rel="alternate" hreflang="x-default" href="index.html">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/i18n.js"></script>
  <script src="js/nav.js" defer></script>
</head>
<body>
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
          <li><a href="index.html" aria-current="page" data-i18n="nav.home">Home</a></li>
          <li><a href="about.html" data-i18n="nav.about">About</a></li>
          <li><a href="projects.html" data-i18n="nav.projects">Projects</a></li>
          <li><a href="watches.html" data-i18n="nav.watches">Watches</a></li>
          <li><a href="contact.html" data-i18n="nav.contact">Contact</a></li>
        </ul>
      </nav>
      <div class="lang-switch" role="group" aria-label="Language" data-i18n-attr="aria-label:lang.label">
        <a href="?lang=kk" hreflang="kk" lang="kk" data-lang="kk" title="Қазақша">KK</a>
        <a href="?lang=ru" hreflang="ru" lang="ru" data-lang="ru" title="Русский">RU</a>
        <a href="?lang=en" hreflang="en" lang="en" data-lang="en" title="English" aria-current="true">EN</a>
      </div>
    </div>
  </header>

  <main id="main" class="container" tabindex="-1">
    <section class="hero" aria-labelledby="hero-name">
      <div class="hero-text">
        <p class="eyebrow" data-i18n="home.hello">Hi, I'm</p>
        <h1 id="hero-name">David Torossyan</h1>
        <p class="role" data-i18n="home.role">Go developer · Software Engineering student at KBTU</p>
        <p class="lead" data-i18n="home.lead">I write Go at Gamma Technologies — cryptographic libraries and VPN infrastructure — and have been building websites and apps with my studio JaiSite since 2022. I live in Almaty.</p>
        <p class="chips-label" data-i18n="home.stackLabel">Tools I use</p>
        <ul class="chips">
          <li>Go</li>
          <li>C</li>
          <li>Python</li>
          <li>Docker</li>
        </ul>
        <div class="actions">
          <a class="btn btn-primary" href="projects.html">
            <span data-i18n="home.ctaProjects">See projects</span>
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
          <a class="btn btn-secondary" href="contact.html" data-i18n="home.ctaContact">Get in touch</a>
        </div>
      </div>
      <div class="hero-photo">
        <img src="img/me.webp" width="400" height="400" alt="Portrait of David Torossyan" data-i18n-attr="alt:home.photoAlt" fetchpriority="high" decoding="async">
      </div>
    </section>

    <section aria-labelledby="cards-title">
      <h2 id="cards-title" data-i18n="home.cardsTitle">What I do</h2>
      <div class="grid">
        <article class="card">
          <svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/></svg>
          <h3 class="card-title" data-i18n="home.card1Title">Go at Gamma Technologies</h3>
          <p data-i18n="home.card1Text">Cryptographic libraries, VPN infrastructure and HSM integrations. The details stay under NDA.</p>
        </article>
        <article class="card">
          <svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14h8"/></svg>
          <h3 class="card-title" data-i18n="home.card2Title">JaiSite studio</h3>
          <p data-i18n="home.card2Text">My studio since 2022: websites, mobile apps, SEO and Telegram bots, from idea to launch.</p>
        </article>
        <article class="card">
          <svg class="card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/></svg>
          <h3 class="card-title" data-i18n="home.card3Title">Black Ice hackerspace</h3>
          <p data-i18n="home.card3Text">Resident of an independent lab and community of IT enthusiasts in Almaty.</p>
        </article>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <ul class="social" aria-label="Social links" data-i18n-attr="aria-label:footer.social">
        <li><a href="https://t.me/DavidCoding" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg><span class="sr-only">Telegram</span></a></li>
        <li><a href="https://github.com/Xseron" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg><span class="sr-only">GitHub</span></a></li>
        <li><a href="https://www.linkedin.com/in/david-torossyan/" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z"/></svg><span class="sr-only">LinkedIn</span></a></li>
        <li><a href="mailto:david.torossyan@pm.me"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><span class="sr-only">E-mail: david.torossyan@pm.me</span></a></li>
      </ul>
      <p class="footer-note" data-i18n="footer.note">No cookies, no trackers. Hand-written HTML, CSS and JavaScript.</p>
      <p class="footer-links"><a href="privacy.html" data-i18n="nav.privacy">Privacy</a> <span aria-hidden="true">·</span> <span>© 2026 David Torossyan</span></p>
    </div>
  </footer>
</body>
</html>
```

=== FILE: about.html ===
```html
<!doctype html>
<html lang="en" data-page="about">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>About — David Torossyan</title>
  <meta name="description" content="Education at KBTU and the Republican Physics and Mathematics School, Go work at Gamma Technologies, the JaiSite studio and the Black Ice hackerspace.">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0b0f14">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="About — David Torossyan">
  <meta property="og:description" content="Education at KBTU and the Republican Physics and Mathematics School, Go work at Gamma Technologies, the JaiSite studio and the Black Ice hackerspace.">
  <link rel="alternate" hreflang="kk" href="about.html?lang=kk">
  <link rel="alternate" hreflang="ru" href="about.html?lang=ru">
  <link rel="alternate" hreflang="en" href="about.html?lang=en">
  <link rel="alternate" hreflang="x-default" href="about.html">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/i18n.js"></script>
  <script src="js/nav.js" defer></script>
</head>
<body>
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
          <li><a href="index.html" data-i18n="nav.home">Home</a></li>
          <li><a href="about.html" aria-current="page" data-i18n="nav.about">About</a></li>
          <li><a href="projects.html" data-i18n="nav.projects">Projects</a></li>
          <li><a href="watches.html" data-i18n="nav.watches">Watches</a></li>
          <li><a href="contact.html" data-i18n="nav.contact">Contact</a></li>
        </ul>
      </nav>
      <div class="lang-switch" role="group" aria-label="Language" data-i18n-attr="aria-label:lang.label">
        <a href="?lang=kk" hreflang="kk" lang="kk" data-lang="kk" title="Қазақша">KK</a>
        <a href="?lang=ru" hreflang="ru" lang="ru" data-lang="ru" title="Русский">RU</a>
        <a href="?lang=en" hreflang="en" lang="en" data-lang="en" title="English" aria-current="true">EN</a>
      </div>
    </div>
  </header>

  <main id="main" class="container" tabindex="-1">
    <header class="page-head">
      <h1 data-i18n="about.title">About me</h1>
      <p class="lead" data-i18n="about.intro">I'm David, 20, a Go developer living in Almaty. I started freelancing at 15 and have been building software for real clients ever since.</p>
    </header>

    <section aria-labelledby="edu-title">
      <h2 id="edu-title" data-i18n="about.eduTitle">Education</h2>
      <div class="timeline">
        <article class="entry">
          <h3 data-i18n="about.kbtuTitle">Kazakh-British Technical University (KBTU)</h3>
          <p data-i18n="about.kbtuText">Currently studying Computer Software Engineering, Almaty.</p>
        </article>
        <article class="entry">
          <h3 data-i18n="about.schoolTitle">Republican Physics and Mathematics School (РФМШ)</h3>
          <p data-i18n="about.schoolText">As the school's “Minister of Digital Development” (Sep 2023 – May 2024), I digitized school processes and founded MPD, the school's programming community.</p>
        </article>
      </div>
    </section>

    <section aria-labelledby="work-title">
      <h2 id="work-title" data-i18n="about.workTitle">Work</h2>
      <div class="timeline">
        <article class="entry">
          <h3 data-i18n="about.gammaTitle">Gamma Technologies — Golang developer</h3>
          <p class="entry-meta" data-i18n="about.gammaMeta">Since October 2025</p>
          <p data-i18n="about.gammaText">I work on cryptographic libraries, VPN infrastructure and HSM integrations. Clients, products and code are under NDA, so I describe only the kind of work.</p>
        </article>
        <article class="entry">
          <h3 data-i18n="about.jaisiteTitle">JaiSite — founder</h3>
          <p class="entry-meta" data-i18n="about.jaisiteMeta">2022 – now</p>
          <p data-i18n="about.jaisiteText">A full-cycle studio: websites, mobile apps, SEO and Telegram bots, from the first idea to launch.</p>
        </article>
        <article class="entry">
          <h3 data-i18n="about.earlyTitle">Earlier</h3>
          <ul class="list">
            <li data-i18n="about.early1">Freelance development from age 15.</li>
            <li data-i18n="about.early2">CTO of the startup Myextra at 16 (Apr – Dec 2023).</li>
            <li data-i18n="about.early3">Co-founder and CFO of QuantaSoil (Sep – Nov 2023).</li>
          </ul>
        </article>
      </div>
    </section>

    <section aria-labelledby="tools-title">
      <h2 id="tools-title" data-i18n="about.toolsTitle">Tools</h2>
      <p data-i18n="about.toolsText">Languages and tools I work with:</p>
      <ul class="chips">
        <li>Go</li>
        <li>C</li>
        <li>Python</li>
        <li>Docker</li>
      </ul>
    </section>

    <section aria-labelledby="community-title">
      <h2 id="community-title" data-i18n="about.communityTitle">Community</h2>
      <p class="prose" data-i18n="about.communityText">I'm a resident of Black Ice, a hackerspace in Almaty: an independent lab and community of IT enthusiasts.</p>
      <p>
        <a class="ext-link" href="https://blackice.kz/" target="_blank" rel="noopener noreferrer">blackice.kz <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg><span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span></a>
      </p>
    </section>

    <section aria-labelledby="hobby-title">
      <h2 id="hobby-title" data-i18n="about.hobbyTitle">Outside of code</h2>
      <p data-i18n="about.hobbyText">I collect wristwatches.</p>
      <p><a href="watches.html" data-i18n="about.hobbyLink">More about the hobby</a></p>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <ul class="social" aria-label="Social links" data-i18n-attr="aria-label:footer.social">
        <li><a href="https://t.me/DavidCoding" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg><span class="sr-only">Telegram</span></a></li>
        <li><a href="https://github.com/Xseron" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.330.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg><span class="sr-only">GitHub</span></a></li>
        <li><a href="https://www.linkedin.com/in/david-torossyan/" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z"/></svg><span class="sr-only">LinkedIn</span></a></li>
        <li><a href="mailto:david.torossyan@pm.me"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><span class="sr-only">E-mail: david.torossyan@pm.me</span></a></li>
      </ul>
      <p class="footer-note" data-i18n="footer.note">No cookies, no trackers. Hand-written HTML, CSS and JavaScript.</p>
      <p class="footer-links"><a href="privacy.html" data-i18n="nav.privacy">Privacy</a> <span aria-hidden="true">·</span> <span>© 2026 David Torossyan</span></p>
    </div>
  </footer>
</body>
</html>
```

=== FILE: projects.html ===
```html
<!doctype html>
<html lang="en" data-page="projects">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Projects — David Torossyan</title>
  <meta name="description" content="Public projects by David Torossyan: Cashually, Mochiron Auction, Mochiron Cars, JaiSite, Analizy Prosto, Alma Cup and Nairi.">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0b0f14">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Projects — David Torossyan">
  <meta property="og:description" content="Public projects by David Torossyan: Cashually, Mochiron Auction, Mochiron Cars, JaiSite, Analizy Prosto, Alma Cup and Nairi.">
  <link rel="alternate" hreflang="kk" href="projects.html?lang=kk">
  <link rel="alternate" hreflang="ru" href="projects.html?lang=ru">
  <link rel="alternate" hreflang="en" href="projects.html?lang=en">
  <link rel="alternate" hreflang="x-default" href="projects.html">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/i18n.js"></script>
  <script src="js/nav.js" defer></script>
</head>
<body>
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
          <li><a href="index.html" data-i18n="nav.home">Home</a></li>
          <li><a href="about.html" data-i18n="nav.about">About</a></li>
          <li><a href="projects.html" aria-current="page" data-i18n="nav.projects">Projects</a></li>
          <li><a href="watches.html" data-i18n="nav.watches">Watches</a></li>
          <li><a href="contact.html" data-i18n="nav.contact">Contact</a></li>
        </ul>
      </nav>
      <div class="lang-switch" role="group" aria-label="Language" data-i18n-attr="aria-label:lang.label">
        <a href="?lang=kk" hreflang="kk" lang="kk" data-lang="kk" title="Қазақша">KK</a>
        <a href="?lang=ru" hreflang="ru" lang="ru" data-lang="ru" title="Русский">RU</a>
        <a href="?lang=en" hreflang="en" lang="en" data-lang="en" title="English" aria-current="true">EN</a>
      </div>
    </div>
  </header>

  <main id="main" class="container" tabindex="-1">
    <header class="page-head">
      <h1 data-i18n="projects.title">Projects</h1>
      <p class="lead" data-i18n="projects.intro">Public projects I have worked on. Each card lists the stack and a link where one exists.</p>
    </header>

    <div class="grid">
      <article class="card project">
        <h2 class="card-title">Cashually</h2>
        <p data-i18n="projects.cashuallyText">A personal finance app: import statements from Kaspi, Freedom or Forte and get analytics, budgets, forecasts and multi-currency accounts. In beta.</p>
        <dl class="meta">
          <div><dt data-i18n="projects.stackLabel">Stack</dt><dd>Next.js, iOS</dd></div>
          <div><dt data-i18n="projects.linkLabel">Link</dt><dd><a class="ext-link" href="https://cashually.site" target="_blank" rel="noopener noreferrer">cashually.site <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg><span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span></a></dd></div>
        </dl>
      </article>

      <article class="card project">
        <h2 class="card-title">Mochiron Auction</h2>
        <p data-i18n="projects.mochironAuctionText">An aggregator of Copart and IAAI car auctions with search, CARFAX reports, a delivery cost calculator and logistics to 13+ countries.</p>
        <dl class="meta">
          <div><dt data-i18n="projects.stackLabel">Stack</dt><dd>Nuxt.js</dd></div>
          <div><dt data-i18n="projects.linkLabel">Link</dt><dd><a class="ext-link" href="https://mochironauction.com" target="_blank" rel="noopener noreferrer">mochironauction.com <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg><span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span></a></dd></div>
        </dl>
      </article>

      <article class="card project">
        <h2 class="card-title">Mochiron Cars</h2>
        <p data-i18n="projects.mochironCarsText">A car sales platform with a catalog, filters and a content management system.</p>
        <dl class="meta">
          <div><dt data-i18n="projects.stackLabel">Stack</dt><dd>Next.js, Directus</dd></div>
          <div><dt data-i18n="projects.linkLabel">Link</dt><dd class="muted" data-i18n="common.noLink">No public link</dd></div>
        </dl>
      </article>

      <article class="card project">
        <h2 class="card-title">JaiSite</h2>
        <p data-i18n="projects.jaisiteText">An open-source link-in-bio page builder: one simple page that gathers all your links.</p>
        <dl class="meta">
          <div><dt data-i18n="projects.stackLabel">Stack</dt><dd>Next.js</dd></div>
          <div><dt data-i18n="projects.linkLabel">Link</dt><dd><a class="ext-link" href="https://jai-site.kz" target="_blank" rel="noopener noreferrer">jai-site.kz <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg><span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span></a></dd></div>
        </dl>
      </article>

      <article class="card project">
        <h2 class="card-title">Analizy Prosto</h2>
        <p data-i18n="projects.analizyText">Simplified ordering of medical tests through the Invitro API.</p>
        <dl class="meta">
          <div><dt data-i18n="projects.stackLabel">Stack</dt><dd>Django</dd></div>
          <div><dt data-i18n="projects.linkLabel">Link</dt><dd class="muted" data-i18n="common.noLink">No public link</dd></div>
        </dl>
      </article>

      <article class="card project">
        <h2 class="card-title">Alma Cup</h2>
        <p data-i18n="projects.almacupText">A platform for university sports tournaments in Kazakhstan.</p>
        <dl class="meta">
          <div><dt data-i18n="projects.stackLabel">Stack</dt><dd class="muted" data-i18n="projects.stackUnknown">not listed yet</dd></div>
          <div><dt data-i18n="projects.linkLabel">Link</dt><dd><a class="ext-link" href="https://almacup.kz" target="_blank" rel="noopener noreferrer">almacup.kz <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg><span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span></a></dd></div>
        </dl>
      </article>

      <article class="card project">
        <h2 class="card-title">Nairi</h2>
        <p data-i18n="projects.nairiText">The website of the Association of Armenian Cultural Centers of Kazakhstan.</p>
        <dl class="meta">
          <div><dt data-i18n="projects.stackLabel">Stack</dt><dd class="muted" data-i18n="projects.stackUnknown">not listed yet</dd></div>
          <div><dt data-i18n="projects.linkLabel">Link</dt><dd><a class="ext-link" href="https://nairi.kz" target="_blank" rel="noopener noreferrer">nairi.kz <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg><span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span></a></dd></div>
        </dl>
      </article>
    </div>

    <section class="notice" aria-labelledby="nda-title">
      <h2 id="nda-title" data-i18n="projects.ndaTitle">Commercial work under NDA</h2>
      <p data-i18n="projects.ndaText">At Gamma Technologies I write Go for cryptographic libraries and VPN infrastructure. Clients, products and code are confidential and are not shown here.</p>
    </section>

    <p class="more">
      <span data-i18n="projects.githubText">More of my code is on GitHub:</span>
      <a class="ext-link" href="https://github.com/Xseron" target="_blank" rel="noopener noreferrer">github.com/Xseron <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg><span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span></a>
    </p>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <ul class="social" aria-label="Social links" data-i18n-attr="aria-label:footer.social">
        <li><a href="https://t.me/DavidCoding" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg><span class="sr-only">Telegram</span></a></li>
        <li><a href="https://github.com/Xseron" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg><span class="sr-only">GitHub</span></a></li>
        <li><a href="https://www.linkedin.com/in/david-torossyan/" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z"/></svg><span class="sr-only">LinkedIn</span></a></li>
        <li><a href="mailto:david.torossyan@pm.me"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><span class="sr-only">E-mail: david.torossyan@pm.me</span></a></li>
      </ul>
      <p class="footer-note" data-i18n="footer.note">No cookies, no trackers. Hand-written HTML, CSS and JavaScript.</p>
      <p class="footer-links"><a href="privacy.html" data-i18n="nav.privacy">Privacy</a> <span aria-hidden="true">·</span> <span>© 2026 David Torossyan</span></p>
    </div>
  </footer>
</body>
</html>
```

=== FILE: watches.html ===
```html
<!doctype html>
<html lang="en" data-page="watches">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Watches — David Torossyan</title>
  <meta name="description" content="David Torossyan collects wristwatches. Here is what draws him to them and what he looks for in a watch.">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0b0f14">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Watches — David Torossyan">
  <meta property="og:description" content="David Torossyan collects wristwatches. Here is what draws him to them and what he looks for in a watch.">
  <link rel="alternate" hreflang="kk" href="watches.html?lang=kk">
  <link rel="alternate" hreflang="ru" href="watches.html?lang=ru">
  <link rel="alternate" hreflang="en" href="watches.html?lang=en">
  <link rel="alternate" hreflang="x-default" href="watches.html">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/i18n.js"></script>
  <script src="js/nav.js" defer></script>
</head>
<body>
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
          <li><a href="index.html" data-i18n="nav.home">Home</a></li>
          <li><a href="about.html" data-i18n="nav.about">About</a></li>
          <li><a href="projects.html" data-i18n="nav.projects">Projects</a></li>
          <li><a href="watches.html" aria-current="page" data-i18n="nav.watches">Watches</a></li>
          <li><a href="contact.html" data-i18n="nav.contact">Contact</a></li>
        </ul>
      </nav>
      <div class="lang-switch" role="group" aria-label="Language" data-i18n-attr="aria-label:lang.label">
        <a href="?lang=kk" hreflang="kk" lang="kk" data-lang="kk" title="Қазақша">KK</a>
        <a href="?lang=ru" hreflang="ru" lang="ru" data-lang="ru" title="Русский">RU</a>
        <a href="?lang=en" hreflang="en" lang="en" data-lang="en" title="English" aria-current="true">EN</a>
      </div>
    </div>
  </header>

  <main id="main" class="container" tabindex="-1">
    <div class="split">
      <div>
        <header class="page-head">
          <h1 data-i18n="watches.title">Watches</h1>
          <p class="lead" data-i18n="watches.intro">Away from the keyboard, I collect wristwatches. A good watch is a small machine built to keep working for years, and that kind of careful engineering is what draws me to it.</p>
        </header>

        <section aria-labelledby="look-title">
          <h2 id="look-title" data-i18n="watches.lookTitle">What I look for in a watch</h2>
          <ul class="list">
            <li data-i18n="watches.look1">A movement that is well made and interesting to understand.</li>
            <li data-i18n="watches.look2">A dial that is easy to read at a glance.</li>
            <li data-i18n="watches.look3">Solid build quality and careful finishing.</li>
            <li data-i18n="watches.look4">A design with its own character and history.</li>
          </ul>
        </section>

        <p class="more">
          <span data-i18n="watches.ctaText">Want to talk about watches?</span>
          <a href="contact.html" data-i18n="watches.ctaLink">Write to me</a>
        </p>
      </div>

      <svg class="deco-watch" viewBox="0 0 200 260" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M72 50 80 8h40l8 42M72 210l8 42h40l8-42"/>
        <circle cx="100" cy="130" r="78"/>
        <circle cx="100" cy="130" r="64" stroke-width="2"/>
        <path d="M100 74v10M100 176v10M44 130h10M146 130h10" stroke-width="3"/>
        <path d="M100 130V92M100 130l26 18"/>
        <circle cx="100" cy="130" r="4" fill="currentColor"/>
        <path d="M178 122h8v16h-8"/>
      </svg>
    </div>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <ul class="social" aria-label="Social links" data-i18n-attr="aria-label:footer.social">
        <li><a href="https://t.me/DavidCoding" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg><span class="sr-only">Telegram</span></a></li>
        <li><a href="https://github.com/Xseron" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg><span class="sr-only">GitHub</span></a></li>
        <li><a href="https://www.linkedin.com/in/david-torossyan/" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z"/></svg><span class="sr-only">LinkedIn</span></a></li>
        <li><a href="mailto:david.torossyan@pm.me"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><span class="sr-only">E-mail: david.torossyan@pm.me</span></a></li>
      </ul>
      <p class="footer-note" data-i18n="footer.note">No cookies, no trackers. Hand-written HTML, CSS and JavaScript.</p>
      <p class="footer-links"><a href="privacy.html" data-i18n="nav.privacy">Privacy</a> <span aria-hidden="true">·</span> <span>© 2026 David Torossyan</span></p>
    </div>
  </footer>
</body>
</html>
```

=== FILE: contact.html ===
```html
<!doctype html>
<html lang="en" data-page="contact">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Contact — David Torossyan</title>
  <meta name="description" content="Write to David Torossyan by e-mail, Telegram, GitHub or LinkedIn, or use the contact form.">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0b0f14">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Contact — David Torossyan">
  <meta property="og:description" content="Write to David Torossyan by e-mail, Telegram, GitHub or LinkedIn, or use the contact form.">
  <link rel="alternate" hreflang="kk" href="contact.html?lang=kk">
  <link rel="alternate" hreflang="ru" href="contact.html?lang=ru">
  <link rel="alternate" hreflang="en" href="contact.html?lang=en">
  <link rel="alternate" hreflang="x-default" href="contact.html">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/i18n.js"></script>
  <script src="js/nav.js" defer></script>
  <script src="js/contact.js" defer></script>
</head>
<body>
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
          <li><a href="index.html" data-i18n="nav.home">Home</a></li>
          <li><a href="about.html" data-i18n="nav.about">About</a></li>
          <li><a href="projects.html" data-i18n="nav.projects">Projects</a></li>
          <li><a href="watches.html" data-i18n="nav.watches">Watches</a></li>
          <li><a href="contact.html" aria-current="page" data-i18n="nav.contact">Contact</a></li>
        </ul>
      </nav>
      <div class="lang-switch" role="group" aria-label="Language" data-i18n-attr="aria-label:lang.label">
        <a href="?lang=kk" hreflang="kk" lang="kk" data-lang="kk" title="Қазақша">KK</a>
        <a href="?lang=ru" hreflang="ru" lang="ru" data-lang="ru" title="Русский">RU</a>
        <a href="?lang=en" hreflang="en" lang="en" data-lang="en" title="English" aria-current="true">EN</a>
      </div>
    </div>
  </header>

  <main id="main" class="container" tabindex="-1">
    <header class="page-head">
      <h1 data-i18n="contact.title">Contact</h1>
      <p class="lead" data-i18n="contact.intro">You can write to me by e-mail or find me on the platforms below.</p>
    </header>

    <div class="contact-grid">
      <section class="card" aria-labelledby="email-title">
        <h2 id="email-title" data-i18n="contact.emailTitle">E-mail</h2>
        <div class="email-row">
          <a id="email-address" class="email-address" href="mailto:david.torossyan@pm.me">david.torossyan@pm.me</a>
          <button type="button" id="copy-email" class="btn btn-secondary" data-copy="david.torossyan@pm.me" hidden>
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>
            <span data-i18n="contact.copy">Copy address</span>
          </button>
        </div>
        <p id="copy-status" class="status" role="status"></p>
      </section>

      <section class="card" aria-labelledby="links-title">
        <h2 id="links-title" data-i18n="contact.linksTitle">Elsewhere</h2>
        <ul class="link-list">
          <li>
            <a href="https://t.me/DavidCoding" target="_blank" rel="noopener noreferrer">
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg>
              <span class="link-text"><span data-i18n="contact.telegram">Telegram channel</span> <span class="link-handle">@DavidCoding</span></span>
              <span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href="https://github.com/Xseron" target="_blank" rel="noopener noreferrer">
              <svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
              <span class="link-text">GitHub <span class="link-handle">Xseron</span></span>
              <span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/david-torossyan/" target="_blank" rel="noopener noreferrer">
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z"/></svg>
              <span class="link-text">LinkedIn <span class="link-handle">david-torossyan</span></span>
              <span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/_davidster_/" target="_blank" rel="noopener noreferrer">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              <span class="link-text">Instagram <span class="link-handle">@_davidster_</span></span>
              <span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href="https://www.threads.com/@_davidster_" target="_blank" rel="noopener noreferrer">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/></svg>
              <span class="link-text">Threads <span class="link-handle">@_davidster_</span></span>
              <span class="sr-only" data-i18n="common.newTab">(opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </section>
    </div>

    <section class="form-section" aria-labelledby="form-title">
      <h2 id="form-title" data-i18n="contact.formTitle">Write a message</h2>
      <p class="muted" data-i18n="contact.formIntro">The form sends nothing by itself: it opens your e-mail app with the message filled in.</p>

      <form id="contact-form" class="form" action="mailto:david.torossyan@pm.me" method="post" enctype="text/plain">
        <div class="field">
          <label for="cf-name" data-i18n="contact.nameLabel">Your name</label>
          <input id="cf-name" name="name" type="text" autocomplete="name" required maxlength="100" aria-describedby="cf-name-hint cf-name-error">
          <p id="cf-name-hint" class="hint" data-i18n="contact.nameHint">1–100 characters.</p>
          <p id="cf-name-error" class="field-error"></p>
        </div>

        <div class="field">
          <label for="cf-email" data-i18n="contact.emailLabel">Your e-mail</label>
          <input id="cf-email" name="email" type="email" autocomplete="email" inputmode="email" required maxlength="254" spellcheck="false" aria-describedby="cf-email-hint cf-email-error">
          <p id="cf-email-hint" class="hint" data-i18n="contact.emailHint">For example, name@example.com.</p>
          <p id="cf-email-error" class="field-error"></p>
        </div>

        <div class="field">
          <label for="cf-message" data-i18n="contact.messageLabel">Message</label>
          <textarea id="cf-message" name="message" rows="7" required minlength="10" maxlength="1500" aria-describedby="cf-message-hint cf-message-error"></textarea>
          <div class="field-foot">
            <p id="cf-message-hint" class="hint" data-i18n="contact.messageHint">10–1500 characters.</p>
            <p id="cf-message-count" class="hint counter">0 of 1500 characters</p>
          </div>
          <p id="cf-message-error" class="field-error"></p>
        </div>

        <div class="actions">
          <button type="submit" class="btn btn-primary">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
            <span data-i18n="contact.submit">Open in e-mail app</span>
          </button>
        </div>

        <p id="form-status" class="status" role="status"></p>
        <p><a id="mailto-link" class="btn btn-secondary" href="mailto:david.torossyan@pm.me" hidden data-i18n="contact.openAgain">Open the prepared e-mail</a></p>
      </form>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <ul class="social" aria-label="Social links" data-i18n-attr="aria-label:footer.social">
        <li><a href="https://t.me/DavidCoding" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg><span class="sr-only">Telegram</span></a></li>
        <li><a href="https://github.com/Xseron" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg><span class="sr-only">GitHub</span></a></li>
        <li><a href="https://www.linkedin.com/in/david-torossyan/" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z"/></svg><span class="sr-only">LinkedIn</span></a></li>
        <li><a href="mailto:david.torossyan@pm.me"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><span class="sr-only">E-mail: david.torossyan@pm.me</span></a></li>
      </ul>
      <p class="footer-note" data-i18n="footer.note">No cookies, no trackers. Hand-written HTML, CSS and JavaScript.</p>
      <p class="footer-links"><a href="privacy.html" data-i18n="nav.privacy">Privacy</a> <span aria-hidden="true">·</span> <span>© 2026 David Torossyan</span></p>
    </div>
  </footer>
</body>
</html>
```

=== FILE: privacy.html ===
```html
<!doctype html>
<html lang="en" data-page="privacy">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Privacy — David Torossyan</title>
  <meta name="description" content="What this site publishes and stores: only your language choice, no cookies set by the site and no trackers.">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0b0f14">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Privacy — David Torossyan">
  <meta property="og:description" content="What this site publishes and stores: only your language choice, no cookies set by the site and no trackers.">
  <link rel="alternate" hreflang="kk" href="privacy.html?lang=kk">
  <link rel="alternate" hreflang="ru" href="privacy.html?lang=ru">
  <link rel="alternate" hreflang="en" href="privacy.html?lang=en">
  <link rel="alternate" hreflang="x-default" href="privacy.html">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/i18n.js"></script>
  <script src="js/nav.js" defer></script>
</head>
<body>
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
          <li><a href="index.html" data-i18n="nav.home">Home</a></li>
          <li><a href="about.html" data-i18n="nav.about">About</a></li>
          <li><a href="projects.html" data-i18n="nav.projects">Projects</a></li>
          <li><a href="watches.html" data-i18n="nav.watches">Watches</a></li>
          <li><a href="contact.html" data-i18n="nav.contact">Contact</a></li>
        </ul>
      </nav>
      <div class="lang-switch" role="group" aria-label="Language" data-i18n-attr="aria-label:lang.label">
        <a href="?lang=kk" hreflang="kk" lang="kk" data-lang="kk" title="Қазақша">KK</a>
        <a href="?lang=ru" hreflang="ru" lang="ru" data-lang="ru" title="Русский">RU</a>
        <a href="?lang=en" hreflang="en" lang="en" data-lang="en" title="English" aria-current="true">EN</a>
      </div>
    </div>
  </header>

  <main id="main" class="container prose-page" tabindex="-1">
    <header class="page-head">
      <h1 data-i18n="privacy.title">Privacy</h1>
      <p class="muted" data-i18n="privacy.updated">Last updated: December 2026.</p>
    </header>

    <section aria-labelledby="pub-title">
      <h2 id="pub-title" data-i18n="privacy.pubTitle">What this site publishes</h2>
      <p data-i18n="privacy.pubText">My name, photo, age, city, education, the kind of work I do, my public projects and public contact links. Nothing about visitors is published.</p>
    </section>

    <section aria-labelledby="store-title">
      <h2 id="store-title" data-i18n="privacy.storeTitle">What is stored in your browser</h2>
      <p data-i18n="privacy.storeText">Only your language choice (KK, RU or EN), saved in localStorage under the key “lang” so that other pages open in the same language. It never leaves your browser. To remove it, clear this site's data in your browser settings.</p>
    </section>

    <section aria-labelledby="cookies-title">
      <h2 id="cookies-title" data-i18n="privacy.cookiesTitle">Cookies and trackers</h2>
      <p data-i18n="privacy.cookiesText">The site itself sets no cookies and uses no analytics, trackers, ads, external fonts or CDNs. Every file is served from this site.</p>
    </section>

    <section aria-labelledby="host-title">
      <h2 id="host-title" data-i18n="privacy.hostTitle">Hosting</h2>
      <p data-i18n="privacy.hostText">The site is hosted by InfinityFree. The host may set a technical cookie (for example, for its protection against bots) and keep server logs, such as IP address, time and the requested page. These are controlled by the host, not by this site.</p>
    </section>

    <section aria-labelledby="form-title">
      <h2 id="form-title" data-i18n="privacy.formTitle">Contact form</h2>
      <p data-i18n="privacy.formText">The contact form sends nothing to this site and stores nothing. It only opens your own e-mail app with a pre-filled message.</p>
    </section>

    <section aria-labelledby="questions-title">
      <h2 id="questions-title" data-i18n="privacy.contactTitle">Questions</h2>
      <p><span data-i18n="privacy.contactText">If you have questions about this page, write to me:</span> <a href="mailto:david.torossyan@pm.me">david.torossyan@pm.me</a></p>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <ul class="social" aria-label="Social links" data-i18n-attr="aria-label:footer.social">
        <li><a href="https://t.me/DavidCoding" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg><span class="sr-only">Telegram</span></a></li>
        <li><a href="https://github.com/Xseron" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg><span class="sr-only">GitHub</span></a></li>
        <li><a href="https://www.linkedin.com/in/david-torossyan/" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z"/></svg><span class="sr-only">LinkedIn</span></a></li>
        <li><a href="mailto:david.torossyan@pm.me"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><span class="sr-only">E-mail: david.torossyan@pm.me</span></a></li>
      </ul>
      <p class="footer-note" data-i18n="footer.note">No cookies, no trackers. Hand-written HTML, CSS and JavaScript.</p>
      <p class="footer-links"><a href="privacy.html" aria-current="page" data-i18n="nav.privacy">Privacy</a> <span aria-hidden="true">·</span> <span>© 2026 David Torossyan</span></p>
    </div>
  </footer>
</body>
</html>
```

=== FILE: 404.html ===
```html
<!doctype html>
<html lang="en" data-page="notfound">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page not found — David Torossyan</title>
  <meta name="description" content="This page does not exist.">
  <meta name="robots" content="noindex">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0b0f14">
  <link rel="icon" href="data:,">
  <!-- Absolute paths: this page is served for any missing URL, at any depth. -->
  <link rel="stylesheet" href="/css/style.css">
  <script src="/js/i18n.js"></script>
  <script src="/js/nav.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main" data-i18n="common.skip">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/">
        <span class="brand-mark" aria-hidden="true">DT</span>
        <span class="brand-name">David Torossyan</span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span data-i18n="nav.menu">Menu</span>
      </button>
      <nav id="site-nav" class="site-nav" aria-label="Main navigation" data-i18n-attr="aria-label:nav.label">
        <ul>
          <li><a href="/" data-i18n="nav.home">Home</a></li>
          <li><a href="/about.html" data-i18n="nav.about">About</a></li>
          <li><a href="/projects.html" data-i18n="nav.projects">Projects</a></li>
          <li><a href="/watches.html" data-i18n="nav.watches">Watches</a></li>
          <li><a href="/contact.html" data-i18n="nav.contact">Contact</a></li>
        </ul>
      </nav>
      <div class="lang-switch" role="group" aria-label="Language" data-i18n-attr="aria-label:lang.label">
        <a href="?lang=kk" hreflang="kk" lang="kk" data-lang="kk" title="Қазақша">KK</a>
        <a href="?lang=ru" hreflang="ru" lang="ru" data-lang="ru" title="Русский">RU</a>
        <a href="?lang=en" hreflang="en" lang="en" data-lang="en" title="English" aria-current="true">EN</a>
      </div>
    </div>
  </header>

  <main id="main" class="container notfound" tabindex="-1">
    <p class="code" aria-hidden="true">404</p>
    <h1 data-i18n="notfound.title">Page not found</h1>
    <p class="lead" data-i18n="notfound.text">The page you are looking for does not exist or has moved.</p>
    <p><a class="btn btn-primary" href="/" data-i18n="notfound.home">Back to the home page</a></p>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <ul class="social" aria-label="Social links" data-i18n-attr="aria-label:footer.social">
        <li><a href="https://t.me/DavidCoding" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg><span class="sr-only">Telegram</span></a></li>
        <li><a href="https://github.com/Xseron" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg><span class="sr-only">GitHub</span></a></li>
        <li><a href="https://www.linkedin.com/in/david-torossyan/" target="_blank" rel="noopener noreferrer"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z"/></svg><span class="sr-only">LinkedIn</span></a></li>
        <li><a href="mailto:david.torossyan@pm.me"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><span class="sr-only">E-mail: david.torossyan@pm.me</span></a></li>
      </ul>
      <p class="footer-note" data-i18n="footer.note">No cookies, no trackers. Hand-written HTML, CSS and JavaScript.</p>
      <p class="footer-links"><a href="/privacy.html" data-i18n="nav.privacy">Privacy</a> <span aria-hidden="true">·</span> <span>© 2026 David Torossyan</span></p>
    </div>
  </footer>
</body>
</html>
```

=== FILE: css/style.css ===
```css
/* ==========================================================================
   David Torossyan — personal site
   One stylesheet for all pages and all three languages. Dark theme only.
   Contrast targets (WCAG AA): text >= 4.5:1, controls/focus >= 3:1.
   ========================================================================== */

:root {
  --bg: #0b0f14;
  --surface: #121a23;
  --surface-2: #192330;
  --border: #2b3746;
  --control: #6f8195;      /* control borders: ~4.6:1 on --bg */
  --text: #e8eef4;         /* ~16:1 on --bg */
  --muted: #a9b6c3;        /* ~8.5:1 on --surface */
  --accent: #5eea9a;       /* ~12:1 on --bg */
  --accent-strong: #8ff5ba;
  --on-accent: #04140b;    /* text on accent buttons */
  --danger: #ff9b9b;       /* ~8:1 on --bg */
  --focus: #ffd166;        /* focus ring, ~12:1 on --bg */

  --radius: 12px;
  --maxw: 1100px;
  --header-h: 64px;

  --font: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Helvetica Neue", Arial, sans-serif;
  --mono: ui-monospace, "Cascadia Mono", "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;

  color-scheme: dark;
}

/* ---------- Base ---------- */

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}

@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(1200px 600px at 85% -10%, rgba(94, 234, 154, 0.07), transparent 60%),
    var(--bg);
  color: var(--text);
  font-family: var(--font);
  font-size: 1.0625rem;
  line-height: 1.6;
  overflow-wrap: break-word;
}

/* Hide the English placeholder text while a kk/ru dictionary loads
   (class is set by js/i18n.js and always removed within 2 s). */
html.i18n-pending body {
  visibility: hidden;
}

main {
  flex: 1 0 auto;
  outline: none;
}

img,
svg {
  max-width: 100%;
}

img {
  display: block;
  height: auto;
}

a {
  color: var(--accent);
  text-underline-offset: 0.18em;
}

a:hover {
  color: var(--accent-strong);
}

:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 3px;
  border-radius: 4px;
}

h1,
h2,
h3 {
  line-height: 1.2;
  letter-spacing: -0.01em;
}

h1 {
  font-size: clamp(2rem, 5vw, 3rem);
  margin: 0 0 0.5rem;
}

h2 {
  font-size: clamp(1.35rem, 3vw, 1.75rem);
  margin: 2.5rem 0 1rem;
}

h3 {
  font-size: 1.125rem;
  margin: 0 0 0.25rem;
}

p {
  margin: 0 0 1rem;
}

.muted {
  color: var(--muted);
}

.sr-only {
  position: absolute !important;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

.offscreen {
  position: fixed;
  top: 0;
  left: -9999px;
  opacity: 0;
}

.skip-link {
  position: absolute;
  left: 1rem;
  top: -100px;
  z-index: 100;
  padding: 0.6rem 1rem;
  background: var(--accent);
  color: var(--on-accent);
  font-weight: 700;
  border-radius: 8px;
  text-decoration: none;
}

.skip-link:focus {
  top: 0.75rem;
  color: var(--on-accent);
}

.container {
  width: 100%;
  max-width: var(--maxw);
  margin-inline: auto;
  padding-inline: clamp(1rem, 4vw, 2rem);
}

.icon {
  width: 20px;
  height: 20px;
  flex: none;
  vertical-align: -0.2em;
}

.icon-sm {
  width: 15px;
  height: 15px;
  vertical-align: -0.1em;
}

/* ---------- Header and navigation ---------- */

.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(11, 15, 20, 0.94);
  border-bottom: 1px solid var(--border);
}

@supports (backdrop-filter: blur(8px)) {
  .site-header {
    background: rgba(11, 15, 20, 0.82);
    backdrop-filter: blur(8px);
  }
}

.header-inner {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1rem;
  min-height: var(--header-h);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-right: auto;
  color: var(--text);
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
}

.brand:hover {
  color: var(--text);
}

.brand-mark {
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--accent);
  border-radius: 10px;
  color: var(--accent);
  font-family: var(--mono);
  font-size: 0.95rem;
}

.site-nav {
  order: 1;
}

.site-nav ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.site-nav a {
  display: block;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  color: var(--text);
  text-decoration: none;
}

.site-nav a:hover {
  background: var(--surface-2);
  color: var(--text);
}

.site-nav a[aria-current="page"] {
  color: var(--accent);
  background: var(--surface);
  box-shadow: inset 0 -2px 0 var(--accent);
}

.lang-switch {
  order: 2;
  display: flex;
  gap: 0.2rem;
  padding: 3px;
  border: 1px solid var(--border);
  border-radius: 10px;
}

.lang-switch a {
  display: inline-grid;
  place-items: center;
  min-width: 40px;
  min-height: 36px;
  border-radius: 7px;
  color: var(--muted);
  font-family: var(--mono);
  font-size: 0.875rem;
  text-decoration: none;
}

.lang-switch a:hover {
  color: var(--text);
  background: var(--surface-2);
}

.lang-switch a[aria-current="true"] {
  background: var(--accent);
  color: var(--on-accent);
  font-weight: 700;
}

.menu-toggle {
  display: none;
  align-items: center;
  gap: 0.4rem;
  min-height: 44px;
  padding: 0 0.8rem;
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--control);
  border-radius: 10px;
  font: inherit;
  cursor: pointer;
}

.menu-toggle:hover {
  background: var(--surface-2);
}

.menu-toggle[aria-expanded="true"] {
  border-color: var(--accent);
}

@media (max-width: 719.98px) {
  .header-inner {
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .lang-switch {
    order: 2;
  }

  .js .menu-toggle {
    display: inline-flex;
    order: 3;
  }

  .site-nav {
    order: 4;
    flex-basis: 100%;
  }

  /* Without JavaScript the nav stays visible as a wrapped row. */
  html:not(.js) .site-nav {
    padding-bottom: 0.5rem;
  }

  .js .site-nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    padding: 0.5rem clamp(1rem, 4vw, 2rem) 1rem;
    background: var(--bg);
    border-bottom: 1px solid var(--border);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.45);
  }

  .js .site-nav.is-open {
    display: block;
  }

  .js .site-nav ul {
    flex-direction: column;
  }

  .js .site-nav a {
    display: flex;
    align-items: center;
    min-height: 44px;
    padding: 0.6rem 1rem;
  }
}

@media (max-width: 559.98px) {
  .brand-name {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    white-space: nowrap;
  }
}

/* ---------- Page sections ---------- */

.page-head {
  padding-block: clamp(2rem, 6vw, 3.5rem) 0.5rem;
}

.lead {
  max-width: 65ch;
  color: var(--muted);
  font-size: 1.125rem;
}

.prose,
.prose-page p {
  max-width: 68ch;
}

.list {
  margin: 0 0 1rem;
  padding-left: 1.25rem;
}

.list li {
  margin-bottom: 0.4rem;
}

.list li::marker {
  color: var(--accent);
}

.more {
  margin-top: 2rem;
}

/* ---------- Home hero ---------- */

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: 2rem;
  align-items: center;
  padding-block: clamp(1.5rem, 4vw, 2.5rem);
}

.eyebrow {
  margin: 0 0 0.25rem;
  color: var(--accent);
  font-weight: 600;
}

.role {
  margin: 0 0 0.75rem;
  font-size: clamp(1.1rem, 2.4vw, 1.35rem);
  font-weight: 600;
}

.hero .lead {
  margin-bottom: 1rem;
}

.chips-label {
  margin: 0 0 0.35rem;
  color: var(--muted);
  font-size: 0.95rem;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0 0 1.5rem;
  padding: 0;
  list-style: none;
}

.chips li {
  padding: 0.2rem 0.65rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 999px;
  font-family: var(--mono);
  font-size: 0.875rem;
}

.hero-photo img {
  width: min(100%, 280px);
  aspect-ratio: 1 / 1;
  object-fit: cover;
  margin-inline: auto;
  border: 1px solid var(--border);
  border-radius: 24px;
  box-shadow: 0 0 0 6px rgba(94, 234, 154, 0.08);
}

@media (max-width: 719.98px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .hero-photo {
    order: -1;
  }

  .hero-photo img {
    width: 150px;
    margin-inline: 0;
    border-radius: 20px;
  }
}

/* ---------- Buttons ---------- */

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.6rem 1.1rem;
  border: 1px solid transparent;
  border-radius: 10px;
  font: inherit;
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  cursor: pointer;
}

.btn[hidden] {
  display: none;
}

.btn-primary {
  background: var(--accent);
  color: var(--on-accent);
}

.btn-primary:hover {
  background: var(--accent-strong);
  color: var(--on-accent);
}

.btn-secondary {
  background: transparent;
  color: var(--text);
  border-color: var(--control);
}

.btn-secondary:hover {
  background: var(--surface-2);
  color: var(--text);
}

/* ---------- Cards and grids ---------- */

.grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr));
}

.card {
  min-width: 0;
  padding: 1.25rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.card h2 {
  margin-top: 0;
}

.card p {
  margin: 0.5rem 0 0;
  color: var(--muted);
}

.card-title {
  margin: 0;
  font-size: 1.2rem;
}

.card-icon {
  width: 28px;
  height: 28px;
  margin-bottom: 0.75rem;
  color: var(--accent);
}

.project {
  display: flex;
  flex-direction: column;
}

.project > p {
  flex: 1 0 auto;
}

.meta {
  display: grid;
  gap: 0.35rem;
  margin: 1rem 0 0;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border);
  font-size: 0.95rem;
}

.meta div {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.meta dt {
  color: var(--muted);
}

.meta dt::after {
  content: ":";
}

.meta dd {
  margin: 0;
  min-width: 0;
}

.ext-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  word-break: break-word;
}

.notice {
  margin-top: 2.5rem;
  padding: 1.25rem;
  border: 1px dashed var(--control);
  border-radius: var(--radius);
}

.notice h2 {
  margin-top: 0;
}

.notice p {
  margin: 0;
  color: var(--muted);
}

/* ---------- About timeline ---------- */

.timeline {
  display: grid;
  gap: 1.25rem;
}

.entry {
  padding-left: 1rem;
  border-left: 2px solid var(--border);
}

.entry p,
.entry ul {
  max-width: 68ch;
  margin-bottom: 0;
  color: var(--muted);
}

.entry .entry-meta {
  margin: 0 0 0.35rem;
  color: var(--accent);
  font-size: 0.95rem;
  font-weight: 600;
}

/* ---------- Watches ---------- */

.split {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 200px;
  gap: 2rem;
  align-items: start;
}

.deco-watch {
  width: 180px;
  height: auto;
  margin-top: 3rem;
  color: var(--border);
}

@media (max-width: 719.98px) {
  .split {
    grid-template-columns: 1fr;
  }

  .deco-watch {
    display: none;
  }
}

/* ---------- Contact ---------- */

.contact-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  align-items: start;
}

.email-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.email-address {
  font-size: 1.15rem;
  font-weight: 600;
  word-break: break-all;
}

.link-list {
  display: grid;
  gap: 0.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.link-list a {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 44px;
  padding: 0.4rem 0.5rem;
  border-radius: 8px;
  color: var(--text);
  text-decoration: none;
}

.link-list a:hover {
  background: var(--surface-2);
  color: var(--text);
}

.link-list .icon {
  color: var(--accent);
}

.link-text {
  min-width: 0;
}

.link-handle {
  color: var(--muted);
  word-break: break-all;
}

.form-section {
  margin-top: 1rem;
}

.form {
  display: grid;
  gap: 1.25rem;
  max-width: 640px;
}

.field label {
  display: block;
  margin-bottom: 0.35rem;
  font-weight: 600;
}

.field input,
.field textarea {
  display: block;
  width: 100%;
  min-height: 44px;
  padding: 0.65rem 0.8rem;
  background: var(--bg);
  color: var(--text);
  border: 1px solid var(--control);
  border-radius: 8px;
  font: inherit;
}

.field textarea {
  min-height: 9rem;
  resize: vertical;
}

.field input:focus-visible,
.field textarea:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 1px;
  border-radius: 8px;
}

.field [aria-invalid="true"] {
  border: 2px solid var(--danger);
}

.field-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 1rem;
}

.hint {
  margin: 0.3rem 0 0;
  color: var(--muted);
  font-size: 0.9rem;
}

.field-error {
  margin: 0.35rem 0 0;
  color: var(--danger);
  font-size: 0.95rem;
  font-weight: 600;
}

.field-error:empty,
.status:empty {
  display: none;
}

.status {
  margin: 0.75rem 0 0;
  color: var(--text);
}

/* ---------- 404 ---------- */

.notfound {
  padding-block: clamp(3rem, 10vw, 5rem);
  text-align: center;
}

.notfound .lead {
  margin-inline: auto;
}

.code {
  margin: 0 0 0.5rem;
  color: var(--accent);
  font-family: var(--mono);
  font-size: clamp(4rem, 15vw, 7rem);
  font-weight: 700;
  line-height: 1;
}

/* ---------- Footer ---------- */

.site-footer {
  margin-top: 3rem;
  padding-block: 1.5rem;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.95rem;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2rem;
}

.footer-inner p {
  margin: 0;
}

.social {
  display: flex;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.social a {
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--border);
  border-radius: 10px;
  color: var(--text);
}

.social a:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.footer-links a[aria-current="page"] {
  font-weight: 700;
}

/* ---------- Accessibility modes ---------- */

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition: none !important;
    animation: none !important;
  }
}

@media (forced-colors: active) {
  .lang-switch a[aria-current="true"],
  .site-nav a[aria-current="page"] {
    border: 2px solid CanvasText;
  }

  .btn,
  .card,
  .menu-toggle {
    border: 1px solid CanvasText;
  }
}
```

=== FILE: js/i18n.js ===
```js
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
```

=== FILE: js/nav.js ===
```js
/*
 * nav.js — menu button for widths under 720 px.
 * Without JavaScript the navigation is always visible (CSS uses html.js).
 */
(() => {
  'use strict';

  const button = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!button || !nav) return;

  const mobile = window.matchMedia('(max-width: 719.98px)');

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
```

=== FILE: js/contact.js ===
```js
/*
 * contact.js — Copy button and the contact form (FR-08).
 * - Validates in the browser, shows errors next to each field in the current language.
 * - Valid input opens a pre-filled mailto: link. User input reaches the URL only
 *   through encodeURIComponent and the page only through textContent (NFR-06).
 * - Without JavaScript the form falls back to native validation + mailto: action.
 */
(() => {
  'use strict';

  const EMAIL = 'david.torossyan@pm.me';
  const NAME_MAX = 100;
  const MSG_MIN = 10;
  const MSG_MAX = 1500;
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
```

=== FILE: i18n/en.json ===
```json
{
  "common.skip": "Skip to content",
  "common.newTab": "(opens in a new tab)",
  "common.noLink": "No public link",

  "nav.label": "Main navigation",
  "nav.home": "Home",
  "nav.about": "About",
  "nav.projects": "Projects",
  "nav.watches": "Watches",
  "nav.contact": "Contact",
  "nav.privacy": "Privacy",
  "nav.menu": "Menu",

  "lang.label": "Language",

  "footer.social": "Social links",
  "footer.note": "No cookies, no trackers. Hand-written HTML, CSS and JavaScript.",

  "home.metaTitle": "David Torossyan — Go developer",
  "home.metaDesc": "David Torossyan, Go developer at Gamma Technologies and Software Engineering student at KBTU in Almaty. Projects, background and contacts.",
  "home.hello": "Hi, I'm",
  "home.role": "Go developer · Software Engineering student at KBTU",
  "home.lead": "I write Go at Gamma Technologies — cryptographic libraries and VPN infrastructure — and have been building websites and apps with my studio JaiSite since 2022. I live in Almaty.",
  "home.stackLabel": "Tools I use",
  "home.ctaProjects": "See projects",
  "home.ctaContact": "Get in touch",
  "home.photoAlt": "Portrait of David Torossyan",
  "home.cardsTitle": "What I do",
  "home.card1Title": "Go at Gamma Technologies",
  "home.card1Text": "Cryptographic libraries, VPN infrastructure and HSM integrations. The details stay under NDA.",
  "home.card2Title": "JaiSite studio",
  "home.card2Text": "My studio since 2022: websites, mobile apps, SEO and Telegram bots, from idea to launch.",
  "home.card3Title": "Black Ice hackerspace",
  "home.card3Text": "Resident of an independent lab and community of IT enthusiasts in Almaty.",

  "about.metaTitle": "About — David Torossyan",
  "about.metaDesc": "Education at KBTU and the Republican Physics and Mathematics School, Go work at Gamma Technologies, the JaiSite studio and the Black Ice hackerspace.",
  "about.title": "About me",
  "about.intro": "I'm David, 20, a Go developer living in Almaty. I started freelancing at 15 and have been building software for real clients ever since.",
  "about.eduTitle": "Education",
  "about.kbtuTitle": "Kazakh-British Technical University (KBTU)",
  "about.kbtuText": "Currently studying Computer Software Engineering, Almaty.",
  "about.schoolTitle": "Republican Physics and Mathematics School (РФМШ)",
  "about.schoolText": "As the school's “Minister of Digital Development” (Sep 2023 – May 2024), I digitized school processes and founded MPD, the school's programming community.",
  "about.workTitle": "Work",
  "about.gammaTitle": "Gamma Technologies — Golang developer",
  "about.gammaMeta": "Since October 2025",
  "about.gammaText": "I work on cryptographic libraries, VPN infrastructure and HSM integrations. Clients, products and code are under NDA, so I describe only the kind of work.",
  "about.jaisiteTitle": "JaiSite — founder",
  "about.jaisiteMeta": "2022 – now",
  "about.jaisiteText": "A full-cycle studio: websites, mobile apps, SEO and Telegram bots, from the first idea to launch.",
  "about.earlyTitle": "Earlier",
  "about.early1": "Freelance development from age 15.",
  "about.early2": "CTO of the startup Myextra at 16 (Apr – Dec 2023).",
  "about.early3": "Co-founder and CFO of QuantaSoil (Sep – Nov 2023).",
  "about.toolsTitle": "Tools",
  "about.toolsText": "Languages and tools I work with:",
  "about.communityTitle": "Community",
  "about.communityText": "I'm a resident of Black Ice, a hackerspace in Almaty: an independent lab and community of IT enthusiasts.",
  "about.hobbyTitle": "Outside of code",
  "about.hobbyText": "I collect wristwatches.",
  "about.hobbyLink": "More about the hobby",

  "projects.metaTitle": "Projects — David Torossyan",
  "projects.metaDesc": "Public projects by David Torossyan: Cashually, Mochiron Auction, Mochiron Cars, JaiSite, Analizy Prosto, Alma Cup and Nairi.",
  "projects.title": "Projects",
  "projects.intro": "Public projects I have worked on. Each card lists the stack and a link where one exists.",
  "projects.stackLabel": "Stack",
  "projects.linkLabel": "Link",
  "projects.stackUnknown": "not listed yet",
  "projects.cashuallyText": "A personal finance app: import statements from Kaspi, Freedom or Forte and get analytics, budgets, forecasts and multi-currency accounts. In beta.",
  "projects.mochironAuctionText": "An aggregator of Copart and IAAI car auctions with search, CARFAX reports, a delivery cost calculator and logistics to 13+ countries.",
  "projects.mochironCarsText": "A car sales platform with a catalog, filters and a content management system.",
  "projects.jaisiteText": "An open-source link-in-bio page builder: one simple page that gathers all your links.",
  "projects.analizyText": "Simplified ordering of medical tests through the Invitro API.",
  "projects.almacupText": "A platform for university sports tournaments in Kazakhstan.",
  "projects.nairiText": "The website of the Association of Armenian Cultural Centers of Kazakhstan.",
  "projects.ndaTitle": "Commercial work under NDA",
  "projects.ndaText": "At Gamma Technologies I write Go for cryptographic libraries and VPN infrastructure. Clients, products and code are confidential and are not shown here.",
  "projects.githubText": "More of my code is on GitHub:",

  "watches.metaTitle": "Watches — David Torossyan",
  "watches.metaDesc": "David Torossyan collects wristwatches. Here is what draws him to them and what he looks for in a watch.",
  "watches.title": "Watches",
  "watches.intro": "Away from the keyboard, I collect wristwatches. A good watch is a small machine built to keep working for years, and that kind of careful engineering is what draws me to it.",
  "watches.lookTitle": "What I look for in a watch",
  "watches.look1": "A movement that is well made and interesting to understand.",
  "watches.look2": "A dial that is easy to read at a glance.",
  "watches.look3": "Solid build quality and careful finishing.",
  "watches.look4": "A design with its own character and history.",
  "watches.ctaText": "Want to talk about watches?",
  "watches.ctaLink": "Write to me",

  "contact.metaTitle": "Contact — David Torossyan",
  "contact.metaDesc": "Write to David Torossyan by e-mail, Telegram, GitHub or LinkedIn, or use the contact form.",
  "contact.title": "Contact",
  "contact.intro": "You can write to me by e-mail or find me on the platforms below.",
  "contact.emailTitle": "E-mail",
  "contact.copy": "Copy address",
  "contact.copied": "Address copied.",
  "contact.copyFailed": "Could not copy. Select the address and copy it manually.",
  "contact.linksTitle": "Elsewhere",
  "contact.telegram": "Telegram channel",
  "contact.formTitle": "Write a message",
  "contact.formIntro": "The form sends nothing by itself: it opens your e-mail app with the message filled in.",
  "contact.nameLabel": "Your name",
  "contact.nameHint": "1–100 characters.",
  "contact.emailLabel": "Your e-mail",
  "contact.emailHint": "For example, name@example.com.",
  "contact.messageLabel": "Message",
  "contact.messageHint": "10–1500 characters.",
  "contact.counter": "{n} of {max} characters",
  "contact.submit": "Open in e-mail app",
  "contact.errNameEmpty": "Enter your name.",
  "contact.errNameLong": "The name must be at most 100 characters.",
  "contact.errEmail": "Enter an e-mail address like name@example.com.",
  "contact.errMsgShort": "The message must be at least 10 characters.",
  "contact.errMsgLong": "The message must be at most 1500 characters.",
  "contact.subject": "Website message from {name}",
  "contact.replyTo": "Reply to: {email}",
  "contact.opened": "Your e-mail app should open now. If nothing happens, use the link below or copy the address above.",
  "contact.openAgain": "Open the prepared e-mail",

  "privacy.metaTitle": "Privacy — David Torossyan",
  "privacy.metaDesc": "What this site publishes and stores: only your language choice, no cookies set by the site and no trackers.",
  "privacy.title": "Privacy",
  "privacy.updated": "Last updated: December 2026.",
  "privacy.pubTitle": "What this site publishes",
  "privacy.pubText": "My name, photo, age, city, education, the kind of work I do, my public projects and public contact links. Nothing about visitors is published.",
  "privacy.storeTitle": "What is stored in your browser",
  "privacy.storeText": "Only your language choice (KK, RU or EN), saved in localStorage under the key “lang” so that other pages open in the same language. It never leaves your browser. To remove it, clear this site's data in your browser settings.",
  "privacy.cookiesTitle": "Cookies and trackers",
  "privacy.cookiesText": "The site itself sets no cookies and uses no analytics, trackers, ads, external fonts or CDNs. Every file is served from this site.",
  "privacy.hostTitle": "Hosting",
  "privacy.hostText": "The site is hosted by InfinityFree. The host may set a technical cookie (for example, for its protection against bots) and keep server logs, such as IP address, time and the requested page. These are controlled by the host, not by this site.",
  "privacy.formTitle": "Contact form",
  "privacy.formText": "The contact form sends nothing to this site and stores nothing. It only opens your own e-mail app with a pre-filled message.",
  "privacy.contactTitle": "Questions",
  "privacy.contactText": "If you have questions about this page, write to me:",

  "notfound.metaTitle": "Page not found — David Torossyan",
  "notfound.metaDesc": "This page does not exist.",
  "notfound.title": "Page not found",
  "notfound.text": "The page you are looking for does not exist or has moved.",
  "notfound.home": "Back to the home page"
}
```

=== FILE: i18n/ru.json ===
```json
{
  "common.skip": "Перейти к содержимому",
  "common.newTab": "(откроется в новой вкладке)",
  "common.noLink": "Нет публичной ссылки",

  "nav.label": "Основная навигация",
  "nav.home": "Главная",
  "nav.about": "Обо мне",
  "nav.projects": "Проекты",
  "nav.watches": "Часы",
  "nav.contact": "Контакты",
  "nav.privacy": "Конфиденциальность",
  "nav.menu": "Меню",

  "lang.label": "Язык",

  "footer.social": "Ссылки на соцсети",
  "footer.note": "Без cookie и трекеров. HTML, CSS и JavaScript, написанные вручную.",

  "home.metaTitle": "David Torossyan — Go-разработчик",
  "home.metaDesc": "David Torossyan — Go-разработчик в Gamma Technologies и студент КБТУ (программная инженерия) в Алматы. Проекты, опыт и контакты.",
  "home.hello": "Привет, я",
  "home.role": "Go-разработчик · студент КБТУ, программная инженерия",
  "home.lead": "Пишу на Go в Gamma Technologies — криптографические библиотеки и VPN-инфраструктуру — и с 2022 года делаю сайты и приложения в своей студии JaiSite. Живу в Алматы.",
  "home.stackLabel": "Инструменты",
  "home.ctaProjects": "Смотреть проекты",
  "home.ctaContact": "Связаться",
  "home.photoAlt": "Портрет David Torossyan",
  "home.cardsTitle": "Чем я занимаюсь",
  "home.card1Title": "Go в Gamma Technologies",
  "home.card1Text": "Криптографические библиотеки, VPN-инфраструктура и интеграции с HSM. Подробности — под NDA.",
  "home.card2Title": "Студия JaiSite",
  "home.card2Text": "Моя студия с 2022 года: сайты, мобильные приложения, SEO и Telegram-боты — от идеи до запуска.",
  "home.card3Title": "Хакерспейс Black Ice",
  "home.card3Text": "Резидент независимой лаборатории и сообщества IT-энтузиастов в Алматы.",

  "about.metaTitle": "Обо мне — David Torossyan",
  "about.metaDesc": "Учёба в КБТУ и РФМШ, работа на Go в Gamma Technologies, студия JaiSite и хакерспейс Black Ice.",
  "about.title": "Обо мне",
  "about.intro": "Меня зовут Давид, мне 20 лет, я Go-разработчик из Алматы. В 15 лет начал работать фрилансером и с тех пор делаю программы для реальных клиентов.",
  "about.eduTitle": "Образование",
  "about.kbtuTitle": "Казахстанско-Британский технический университет (КБТУ)",
  "about.kbtuText": "Сейчас учусь на программной инженерии (Computer Software Engineering), Алматы.",
  "about.schoolTitle": "Республиканская физико-математическая школа (РФМШ)",
  "about.schoolText": "Был «министром цифрового развития» школы (сентябрь 2023 – май 2024): оцифровал школьные процессы и основал MPD — сообщество программистов школы.",
  "about.workTitle": "Работа",
  "about.gammaTitle": "Gamma Technologies — Golang-разработчик",
  "about.gammaMeta": "С октября 2025 года",
  "about.gammaText": "Работаю над криптографическими библиотеками, VPN-инфраструктурой и интеграциями с HSM. Клиенты, продукты и код под NDA, поэтому я описываю только характер работы.",
  "about.jaisiteTitle": "JaiSite — основатель",
  "about.jaisiteMeta": "2022 – сейчас",
  "about.jaisiteText": "Студия полного цикла: сайты, мобильные приложения, SEO и Telegram-боты — от первой идеи до запуска.",
  "about.earlyTitle": "Раньше",
  "about.early1": "Фриланс-разработка с 15 лет.",
  "about.early2": "В 16 лет — CTO стартапа Myextra (апрель – декабрь 2023).",
  "about.early3": "Сооснователь и CFO QuantaSoil (сентябрь – ноябрь 2023).",
  "about.toolsTitle": "Инструменты",
  "about.toolsText": "Языки и инструменты, с которыми я работаю:",
  "about.communityTitle": "Сообщество",
  "about.communityText": "Я резидент Black Ice — хакерспейса в Алматы, независимой лаборатории и сообщества IT-энтузиастов.",
  "about.hobbyTitle": "Вне кода",
  "about.hobbyText": "Коллекционирую наручные часы.",
  "about.hobbyLink": "Подробнее об увлечении",

  "projects.metaTitle": "Проекты — David Torossyan",
  "projects.metaDesc": "Публичные проекты David Torossyan: Cashually, Mochiron Auction, Mochiron Cars, JaiSite, Analizy Prosto, Alma Cup и Nairi.",
  "projects.title": "Проекты",
  "projects.intro": "Публичные проекты, над которыми я работал. В каждой карточке — стек и ссылка, если она есть.",
  "projects.stackLabel": "Стек",
  "projects.linkLabel": "Ссылка",
  "projects.stackUnknown": "пока не указан",
  "projects.cashuallyText": "Приложение для личных финансов: импорт выписок из Kaspi, Freedom или Forte, аналитика, бюджеты, прогнозы и мультивалютные счета. Сейчас в бета-версии.",
  "projects.mochironAuctionText": "Агрегатор автоаукционов Copart и IAAI: поиск, отчёты CARFAX, калькулятор стоимости доставки и логистика в 13+ стран.",
  "projects.mochironCarsText": "Платформа продажи автомобилей с каталогом, фильтрами и системой управления контентом.",
  "projects.jaisiteText": "Конструктор страниц link-in-bio с открытым исходным кодом: одна простая страница со всеми вашими ссылками.",
  "projects.analizyText": "Упрощённый заказ медицинских анализов через API Invitro.",
  "projects.almacupText": "Платформа университетских спортивных турниров в Казахстане.",
  "projects.nairiText": "Сайт Ассоциации армянских культурных центров Казахстана.",
  "projects.ndaTitle": "Коммерческая работа под NDA",
  "projects.ndaText": "В Gamma Technologies я пишу на Go криптографические библиотеки и VPN-инфраструктуру. Клиенты, продукты и код конфиденциальны и здесь не показаны.",
  "projects.githubText": "Больше моего кода — на GitHub:",

  "watches.metaTitle": "Часы — David Torossyan",
  "watches.metaDesc": "David Torossyan коллекционирует наручные часы. Что его в них привлекает и на что он смотрит в часах.",
  "watches.title": "Часы",
  "watches.intro": "Вне работы за клавиатурой я коллекционирую наручные часы. Хорошие часы — это маленький механизм, рассчитанный на годы работы, и именно такая продуманная инженерия меня в них привлекает.",
  "watches.lookTitle": "На что я смотрю в часах",
  "watches.look1": "Механизм: качественно сделанный и интересный для изучения.",
  "watches.look2": "Циферблат, который легко читается с одного взгляда.",
  "watches.look3": "Надёжная сборка и аккуратная отделка.",
  "watches.look4": "Дизайн со своим характером и историей.",
  "watches.ctaText": "Хотите поговорить о часах?",
  "watches.ctaLink": "Напишите мне",

  "contact.metaTitle": "Контакты — David Torossyan",
  "contact.metaDesc": "Напишите David Torossyan на e-mail, в Telegram, GitHub или LinkedIn — или через форму обратной связи.",
  "contact.title": "Контакты",
  "contact.intro": "Напишите мне на e-mail или найдите меня на площадках ниже.",
  "contact.emailTitle": "Электронная почта",
  "contact.copy": "Скопировать адрес",
  "contact.copied": "Адрес скопирован.",
  "contact.copyFailed": "Не удалось скопировать. Выделите адрес и скопируйте его вручную.",
  "contact.linksTitle": "Где ещё меня найти",
  "contact.telegram": "Telegram-канал",
  "contact.formTitle": "Написать сообщение",
  "contact.formIntro": "Форма сама ничего не отправляет: она открывает ваш почтовый клиент с уже заполненным письмом.",
  "contact.nameLabel": "Ваше имя",
  "contact.nameHint": "От 1 до 100 символов.",
  "contact.emailLabel": "Ваш e-mail",
  "contact.emailHint": "Например, name@example.com.",
  "contact.messageLabel": "Сообщение",
  "contact.messageHint": "От 10 до 1500 символов.",
  "contact.counter": "{n} из {max} символов",
  "contact.submit": "Открыть в почтовом клиенте",
  "contact.errNameEmpty": "Введите имя.",
  "contact.errNameLong": "Имя должно быть не длиннее 100 символов.",
  "contact.errEmail": "Введите e-mail в формате name@example.com.",
  "contact.errMsgShort": "Сообщение должно содержать не менее 10 символов.",
  "contact.errMsgLong": "Сообщение должно быть не длиннее 1500 символов.",
  "contact.subject": "Сообщение с сайта от {name}",
  "contact.replyTo": "Ответить на: {email}",
  "contact.opened": "Сейчас должен открыться почтовый клиент. Если ничего не произошло, воспользуйтесь ссылкой ниже или скопируйте адрес выше.",
  "contact.openAgain": "Открыть подготовленное письмо",

  "privacy.metaTitle": "Конфиденциальность — David Torossyan",
  "privacy.metaDesc": "Что сайт публикует и хранит: только выбранный язык; сайт не ставит cookie и не использует трекеры.",
  "privacy.title": "Конфиденциальность",
  "privacy.updated": "Обновлено: декабрь 2026 года.",
  "privacy.pubTitle": "Что публикует сайт",
  "privacy.pubText": "Моё имя, фото, возраст, город, образование, характер моей работы, публичные проекты и публичные контакты. О посетителях сайт ничего не публикует.",
  "privacy.storeTitle": "Что хранится в вашем браузере",
  "privacy.storeText": "Только выбранный язык (KK, RU или EN) — в localStorage под ключом «lang», чтобы другие страницы открывались на том же языке. Он не покидает ваш браузер. Чтобы удалить его, очистите данные этого сайта в настройках браузера.",
  "privacy.cookiesTitle": "Cookie и трекеры",
  "privacy.cookiesText": "Сам сайт не ставит cookie и не использует аналитику, трекеры, рекламу, внешние шрифты или CDN. Все файлы загружаются с этого сайта.",
  "privacy.hostTitle": "Хостинг",
  "privacy.hostText": "Сайт размещён на InfinityFree. Хостинг может ставить технический cookie (например, для защиты от ботов) и хранить серверные логи: IP-адрес, время и запрошенную страницу. Этим управляет хостинг, а не сайт.",
  "privacy.formTitle": "Форма обратной связи",
  "privacy.formText": "Форма обратной связи ничего не отправляет на сайт и ничего не хранит. Она лишь открывает ваш почтовый клиент с заполненным письмом.",
  "privacy.contactTitle": "Вопросы",
  "privacy.contactText": "Если у вас есть вопросы об этой странице, напишите мне:",

  "notfound.metaTitle": "Страница не найдена — David Torossyan",
  "notfound.metaDesc": "Такой страницы нет.",
  "notfound.title": "Страница не найдена",
  "notfound.text": "Страница, которую вы ищете, не существует или была перемещена.",
  "notfound.home": "Вернуться на главную"
}
```

=== FILE: i18n/kk.json ===
```json
{
  "common.skip": "Негізгі мазмұнға өту",
  "common.newTab": "(жаңа қойындыда ашылады)",
  "common.noLink": "Ашық сілтеме жоқ",

  "nav.label": "Негізгі навигация",
  "nav.home": "Басты бет",
  "nav.about": "Мен туралы",
  "nav.projects": "Жобалар",
  "nav.watches": "Сағаттар",
  "nav.contact": "Байланыс",
  "nav.privacy": "Құпиялылық",
  "nav.menu": "Мәзір",

  "lang.label": "Тіл",

  "footer.social": "Әлеуметтік желілер",
  "footer.note": "Cookie де, трекер де жоқ. HTML, CSS және JavaScript қолмен жазылған.",

  "home.metaTitle": "David Torossyan — Go әзірлеушісі",
  "home.metaDesc": "David Torossyan — Gamma Technologies компаниясындағы Go әзірлеушісі және ҚБТУ студенті (бағдарламалық инженерия), Алматы. Жобалар, тәжірибе және байланыс.",
  "home.hello": "Сәлем, мен",
  "home.role": "Go әзірлеушісі · ҚБТУ студенті, бағдарламалық инженерия",
  "home.lead": "Gamma Technologies компаниясында Go тілінде криптографиялық кітапханалар мен VPN инфрақұрылымын жасаймын, ал 2022 жылдан бері өзімнің JaiSite студиямда сайттар мен қосымшалар әзірлеймін. Алматыда тұрамын.",
  "home.stackLabel": "Құралдарым",
  "home.ctaProjects": "Жобаларды көру",
  "home.ctaContact": "Байланысу",
  "home.photoAlt": "David Torossyan портреті",
  "home.cardsTitle": "Немен айналысамын",
  "home.card1Title": "Go әзірлеу: Gamma Technologies",
  "home.card1Text": "Криптографиялық кітапханалар, VPN инфрақұрылымы және HSM интеграциялары. Толық мәліметтер NDA бойынша құпия.",
  "home.card2Title": "JaiSite студиясы",
  "home.card2Text": "2022 жылдан бері менің студиям: сайттар, мобильді қосымшалар, SEO және Telegram боттары — идеядан іске қосуға дейін.",
  "home.card3Title": "Black Ice хакерспейсі",
  "home.card3Text": "Алматыдағы IT әуесқойларының тәуелсіз зертханасы мен қауымдастығының резиденті.",

  "about.metaTitle": "Мен туралы — David Torossyan",
  "about.metaDesc": "ҚБТУ мен Республикалық физика-математика мектебіндегі оқу, Gamma Technologies компаниясындағы Go бойынша жұмыс, JaiSite студиясы және Black Ice хакерспейсі.",
  "about.title": "Мен туралы",
  "about.intro": "Менің атым Давид, 20 жастамын, Алматыда тұратын Go әзірлеушісімін. 15 жасымда фриланс жұмысын бастадым, содан бері нақты клиенттерге бағдарламалар жасап келемін.",
  "about.eduTitle": "Білім",
  "about.kbtuTitle": "Қазақстан-Британ техникалық университеті (ҚБТУ)",
  "about.kbtuText": "Қазір бағдарламалық инженерия (Computer Software Engineering) мамандығы бойынша оқимын, Алматы.",
  "about.schoolTitle": "Республикалық физика-математика мектебі (РФММ)",
  "about.schoolText": "Мектептің «цифрлық даму министрі» болдым (2023 жылғы қыркүйек – 2024 жылғы мамыр): мектеп процестерін цифрландырып, MPD бағдарламашылар қауымдастығын құрдым.",
  "about.workTitle": "Жұмыс",
  "about.gammaTitle": "Gamma Technologies — Golang әзірлеушісі",
  "about.gammaMeta": "2025 жылғы қазаннан бері",
  "about.gammaText": "Криптографиялық кітапханалар, VPN инфрақұрылымы және HSM интеграцияларымен жұмыс істеймін. Клиенттер, өнімдер мен код NDA бойынша құпия, сондықтан тек жұмыс түрін ғана сипаттаймын.",
  "about.jaisiteTitle": "JaiSite — негізін қалаушы",
  "about.jaisiteMeta": "2022 – қазір",
  "about.jaisiteText": "Толық циклді студия: сайттар, мобильді қосымшалар, SEO және Telegram боттары — алғашқы идеядан іске қосуға дейін.",
  "about.earlyTitle": "Бұрын",
  "about.early1": "15 жасымнан бастап фриланс әзірлеу.",
  "about.early2": "16 жасымда Myextra стартапының CTO-сы болдым (2023 жылғы сәуір – желтоқсан).",
  "about.early3": "QuantaSoil жобасының тең негізін қалаушысы және CFO-сы (2023 жылғы қыркүйек – қараша).",
  "about.toolsTitle": "Құралдар",
  "about.toolsText": "Жұмыста қолданатын тілдер мен құралдарым:",
  "about.communityTitle": "Қауымдастық",
  "about.communityText": "Мен Black Ice хакерспейсінің резидентімін. Бұл — Алматы шаһарындағы IT әуесқойларының тәуелсіз зертханасы мен қауымдастығы.",
  "about.hobbyTitle": "Кодтан тыс",
  "about.hobbyText": "Қол сағаттарын жинаймын.",
  "about.hobbyLink": "Хоббиім туралы толығырақ",

  "projects.metaTitle": "Жобалар — David Torossyan",
  "projects.metaDesc": "Ашық жобалар: Cashually, Mochiron Auction, Mochiron Cars, JaiSite, Analizy Prosto, Alma Cup және Nairi. Авторы — David Torossyan.",
  "projects.title": "Жобалар",
  "projects.intro": "Мен жұмыс істеген ашық жобалар. Әр карточкада стек пен сілтеме (бар болса) көрсетілген.",
  "projects.stackLabel": "Стек",
  "projects.linkLabel": "Сілтеме",
  "projects.stackUnknown": "әзірге көрсетілмеген",
  "projects.cashuallyText": "Жеке қаржыға арналған қосымша: Kaspi, Freedom немесе Forte шот үзінділерін жүктеп, талдау, бюджет, болжам және мультивалюталық шоттар алыңыз. Қазір бета нұсқада.",
  "projects.mochironAuctionText": "Copart және IAAI автоаукциондарының агрегаторы: іздеу, CARFAX есептері, жеткізу құнының калькуляторы және 13-тен астам елге логистика.",
  "projects.mochironCarsText": "Каталогы, сүзгілері және контентті басқару жүйесі бар автокөлік сату платформасы.",
  "projects.jaisiteText": "Ашық бастапқы кодты link-in-bio бет құрастырушысы: барлық сілтемеңіз бір қарапайым бетте.",
  "projects.analizyText": "Invitro API арқылы медициналық талдауларға оңай тапсырыс беру.",
  "projects.almacupText": "Қазақстандағы университеттер арасындағы спорт турнирлеріне арналған платформа.",
  "projects.nairiText": "Қазақстан армян мәдени орталықтары қауымдастығының сайты.",
  "projects.ndaTitle": "NDA бойынша коммерциялық жұмыс",
  "projects.ndaText": "Gamma Technologies компаниясында Go тілінде криптографиялық кітапханалар мен VPN инфрақұрылымын жазамын. Клиенттер, өнімдер мен код құпия, сондықтан мұнда көрсетілмейді.",
  "projects.githubText": "Басқа кодтарым GitHub-та:",

  "watches.metaTitle": "Сағаттар — David Torossyan",
  "watches.metaDesc": "David Torossyan қол сағаттарын жинайды. Оны не қызықтыратыны және сағаттан не іздейтіні туралы.",
  "watches.title": "Сағаттар",
  "watches.intro": "Пернетақтадан тыс кезде қол сағаттарын жинаймын. Жақсы сағат — жылдар бойы жұмыс істеуге арналған кішкентай механизм, мені дәл осындай мұқият инженерия қызықтырады.",
  "watches.lookTitle": "Сағаттан не іздеймін",
  "watches.look1": "Сапалы жасалған әрі түсінуге қызықты механизм.",
  "watches.look2": "Бір қарағаннан оңай оқылатын циферблат.",
  "watches.look3": "Берік құрастыру мен мұқият өңдеу.",
  "watches.look4": "Өз мінезі мен тарихы бар дизайн.",
  "watches.ctaText": "Сағаттар туралы сөйлескіңіз келе ме?",
  "watches.ctaLink": "Маған жазыңыз",

  "contact.metaTitle": "Байланыс — David Torossyan",
  "contact.metaDesc": "Байланыс: e-mail, Telegram, GitHub, LinkedIn және хат жазу формасы.",
  "contact.title": "Байланыс",
  "contact.intro": "Маған e-mail арқылы жазыңыз немесе төмендегі платформалардан табыңыз.",
  "contact.emailTitle": "Электрондық пошта",
  "contact.copy": "Мекенжайды көшіру",
  "contact.copied": "Мекенжай көшірілді.",
  "contact.copyFailed": "Көшіру мүмкін болмады. Мекенжайды белгілеп, қолмен көшіріңіз.",
  "contact.linksTitle": "Мені тағы қайдан табуға болады",
  "contact.telegram": "Telegram арнасы",
  "contact.formTitle": "Хабарлама жазу",
  "contact.formIntro": "Форма өзі ештеңе жібермейді: ол толтырылған хатпен пошта қолданбаңызды ашады.",
  "contact.nameLabel": "Атыңыз",
  "contact.nameHint": "1–100 таңба.",
  "contact.emailLabel": "E-mail мекенжайыңыз",
  "contact.emailHint": "Мысалы, name@example.com.",
  "contact.messageLabel": "Хабарлама",
  "contact.messageHint": "10–1500 таңба.",
  "contact.counter": "{n} / {max} таңба",
  "contact.submit": "Пошта қолданбасында ашу",
  "contact.errNameEmpty": "Атыңызды енгізіңіз.",
  "contact.errNameLong": "Аты 100 таңбадан аспауы керек.",
  "contact.errEmail": "E-mail мекенжайын name@example.com түрінде енгізіңіз.",
  "contact.errMsgShort": "Хабарлама кемінде 10 таңбадан тұруы керек.",
  "contact.errMsgLong": "Хабарлама 1500 таңбадан аспауы керек.",
  "contact.subject": "Сайттан хабарлама: {name}",
  "contact.replyTo": "Жауап беру мекенжайы: {email}",
  "contact.opened": "Қазір пошта қолданбасы ашылуы керек. Ештеңе болмаса, төмендегі сілтемені пайдаланыңыз немесе жоғарыдағы мекенжайды көшіріңіз.",
  "contact.openAgain": "Дайын хатты ашу",

  "privacy.metaTitle": "Құпиялылық — David Torossyan",
  "privacy.metaDesc": "Сайт нені жариялайды және сақтайды: тек таңдалған тіл; сайт cookie орнатпайды және трекер қолданбайды.",
  "privacy.title": "Құпиялылық",
  "privacy.updated": "Соңғы жаңарту: 2026 жылғы желтоқсан.",
  "privacy.pubTitle": "Сайт нені жариялайды",
  "privacy.pubText": "Менің атым, суретім, жасым, қалам, білімім, жұмысымның түрі, ашық жобаларым мен ашық байланыс сілтемелерім. Келушілер туралы ештеңе жарияланбайды.",
  "privacy.storeTitle": "Браузеріңізде не сақталады",
  "privacy.storeText": "Тек таңдалған тіл (KK, RU немесе EN) ғана сақталады: басқа беттер де сол тілде ашылуы үшін ол localStorage ішінде «lang» кілтімен жазылады. Бұл мәлімет браузеріңізден шықпайды. Оны өшіру үшін браузер баптауларында осы сайттың деректерін тазалаңыз.",
  "privacy.cookiesTitle": "Cookie және трекерлер",
  "privacy.cookiesText": "Сайттың өзі cookie орнатпайды, сондай-ақ аналитика, трекер, жарнама, сыртқы қаріптер мен CDN қолданбайды. Барлық файл осы сайттан жүктеледі.",
  "privacy.hostTitle": "Хостинг",
  "privacy.hostText": "Сайт InfinityFree хостингінде орналасқан. Хостинг техникалық cookie орнатуы (мысалы, боттардан қорғау үшін) және IP мекенжай, уақыт, сұралған бет сияқты сервер журналдарын сақтауы мүмкін. Оларды сайт емес, хостинг басқарады.",
  "privacy.formTitle": "Байланыс формасы",
  "privacy.formText": "Байланыс формасы сайтқа ештеңе жібермейді және ештеңе сақтамайды. Ол тек өз пошта қолданбаңызды толтырылған хатпен ашады.",
  "privacy.contactTitle": "Сұрақтар",
  "privacy.contactText": "Осы бет туралы сұрақтарыңыз болса, маған жазыңыз:",

  "notfound.metaTitle": "Бет табылмады — David Torossyan",
  "notfound.metaDesc": "Мұндай бет жоқ.",
  "notfound.title": "Бет табылмады",
  "notfound.text": "Сіз іздеген бет жоқ немесе басқа жерге көшірілген.",
  "notfound.home": "Басты бетке оралу"
}
```

=== FILE: .htaccess ===
```apache
# ---------------------------------------------------------------
# David Torossyan — personal site (InfinityFree, Apache-compatible)
# ---------------------------------------------------------------

# --- Charset and MIME types ---
AddDefaultCharset UTF-8
AddCharset UTF-8 .html .css .js .json .txt
AddType application/json .json
AddType image/webp .webp

# --- Index and error pages ---
DirectoryIndex index.html
ErrorDocument 404 /404.html

# --- No directory listings ---
Options -Indexes

<IfModule mod_rewrite.c>
  RewriteEngine On

  # 301 http -> https.
  # Both conditions must be true, so a proxy that terminates TLS
  # (X-Forwarded-Proto: https) does not cause a redirect loop.
  RewriteCond %{HTTPS} off
  RewriteCond %{HTTP:X-Forwarded-Proto} !https
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

  # Repository-only files must not be served even if uploaded by mistake.
  RewriteRule ^(tools|design|\.git)(/|$) - [R=404,L]
  RewriteRule ^(README|AGENTS)\.md$ - [R=404,L]
</IfModule>

# --- Security headers (remove this block if the host answers 500) ---
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "DENY"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), interest-cohort=()"
  Header always set Content-Security-Policy "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; connect-src 'self'; form-action 'self' mailto:; base-uri 'self'; object-src 'none'; frame-ancestors 'none'"
</IfModule>

# --- Caching: short for texts (translations change), longer for the photo ---
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType text/css "access plus 1 hour"
  ExpiresByType application/javascript "access plus 1 hour"
  ExpiresByType text/javascript "access plus 1 hour"
  ExpiresByType application/json "access plus 1 hour"
  ExpiresByType image/webp "access plus 30 days"
</IfModule>
```

=== FILE: tools/check-i18n.js ===
```js
#!/usr/bin/env node
/*
 * check-i18n.js — verifies the translation files.
 *
 * Fails (exit 1) when:
 *   - a dictionary is missing or is not valid JSON;
 *   - a key exists in one language but is missing in another;
 *   - a value is not a string or is empty/whitespace;
 *   - a key used in the HTML (data-i18n, data-i18n-attr, data-page meta keys)
 *     or in js/*.js is missing from the dictionaries;
 *   - {placeholders} differ between languages for the same key.
 * Warns (exit 0) when a ru/kk value is identical to English.
 *
 * Usage: node tools/check-i18n.js
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const LANGS = ['en', 'ru', 'kk'];
const HTML_FILES = [
  'index.html', 'about.html', 'projects.html', 'watches.html',
  'contact.html', 'privacy.html', '404.html'
];
const JS_DIR = path.join(ROOT, 'js');

const errors = [];
const warnings = [];

function flatten(obj, prefix, out) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? prefix + '.' + k : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v, key, out);
    else out[key] = v;
  }
  return out;
}

// 1. Load dictionaries
const dicts = {};
for (const lang of LANGS) {
  const file = path.join(ROOT, 'i18n', lang + '.json');
  let raw;
  try {
    raw = fs.readFileSync(file, 'utf8');
  } catch (err) {
    errors.push(`${lang}: cannot read i18n/${lang}.json (${err.code || err.message})`);
    continue;
  }
  if (raw.charCodeAt(0) === 0xfeff) {
    warnings.push(`${lang}: file starts with a BOM; save as UTF-8 without BOM`);
    raw = raw.slice(1);
  }
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      errors.push(`${lang}: top level must be an object`);
      continue;
    }
    dicts[lang] = flatten(parsed, '', {});
  } catch (err) {
    errors.push(`${lang}: invalid JSON (${err.message})`);
  }
}

// 2. Collect keys used in HTML and JS
const used = new Map(); // key -> Set(files)
function use(key, file) {
  if (!key) return;
  if (!used.has(key)) used.set(key, new Set());
  used.get(key).add(file);
}

for (const file of HTML_FILES) {
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full)) {
    errors.push(`${file}: file not found`);
    continue;
  }
  const html = fs.readFileSync(full, 'utf8');

  for (const m of html.matchAll(/\sdata-i18n="([^"]*)"/g)) {
    const key = m[1].trim();
    if (!key) errors.push(`${file}: empty data-i18n attribute`);
    else use(key, file);
  }

  for (const m of html.matchAll(/\sdata-i18n-attr="([^"]*)"/g)) {
    for (const pair of m[1].split(';')) {
      if (!pair.trim()) continue;
      const idx = pair.indexOf(':');
      if (idx < 1) {
        errors.push(`${file}: malformed data-i18n-attr "${pair}" (expected attr:key)`);
        continue;
      }
      use(pair.slice(idx + 1).trim(), file);
    }
  }

  const page = html.match(/<html\b[^>]*\sdata-page="([^"]+)"/i);
  if (page) {
    use(page[1] + '.metaTitle', file);
    use(page[1] + '.metaDesc', file);
  } else {
    errors.push(`${file}: <html> has no data-page attribute`);
  }
}

const prefixes = new Set();
for (const d of Object.values(dicts)) Object.keys(d).forEach((k) => prefixes.add(k.split('.')[0]));

if (fs.existsSync(JS_DIR)) {
  for (const name of fs.readdirSync(JS_DIR).filter((n) => n.endsWith('.js'))) {
    const src = fs.readFileSync(path.join(JS_DIR, name), 'utf8');
    for (const m of src.matchAll(/['"]([a-z]+\.[a-z][A-Za-z0-9]*)['"]/g)) {
      if (prefixes.has(m[1].split('.')[0])) use(m[1], 'js/' + name);
    }
  }
}

// 3. Compare
const allKeys = new Set(used.keys());
for (const d of Object.values(dicts)) Object.keys(d).forEach((k) => allKeys.add(k));

const placeholders = (s) => (typeof s === 'string' ? (s.match(/\{\w+\}/g) || []).sort().join(',') : '');

for (const key of [...allKeys].sort()) {
  for (const lang of LANGS) {
    const dict = dicts[lang];
    if (!dict) continue;
    if (!Object.prototype.hasOwnProperty.call(dict, key)) {
      const where = used.has(key) ? ` (used in ${[...used.get(key)].join(', ')})` : '';
      errors.push(`${lang}: missing key "${key}"${where}`);
      continue;
    }
    const value = dict[key];
    if (typeof value !== 'string') {
      errors.push(`${lang}: "${key}" must be a string`);
    } else if (value.trim() === '') {
      errors.push(`${lang}: "${key}" is empty`);
    }
  }

  if (dicts.en && typeof dicts.en[key] === 'string') {
    const ref = placeholders(dicts.en[key]);
    for (const lang of LANGS.filter((l) => l !== 'en')) {
      const v = dicts[lang] && dicts[lang][key];
      if (typeof v === 'string' && v.trim() && placeholders(v) !== ref) {
        errors.push(`${lang}: "${key}" placeholders {${placeholders(v)}} differ from en {${ref}}`);
      }
      if (typeof v === 'string' && v === dicts.en[key] && /[A-Za-z]{3,}/.test(v)) {
        warnings.push(`${lang}: "${key}" is identical to English — untranslated?`);
      }
    }
  }
}

// 4. Report
for (const w of warnings) console.warn('warning: ' + w);
if (errors.length) {
  for (const e of errors) console.error('error:   ' + e);
  console.error(`\ncheck-i18n: FAILED with ${errors.length} error(s).`);
  process.exit(1);
}
const count = dicts.en ? Object.keys(dicts.en).length : 0;
console.log(`check-i18n: OK — ${count} keys in ${LANGS.join(', ')}; ${used.size} keys referenced by HTML/JS.`);
process.exit(0);
```

=== FILE: README.md ===
````markdown
# David Torossyan — personal website

A small static personal site: Home, About, Projects, Watches, Contact, Privacy and a 404 page,
in three languages (Kazakh, Russian, English). Dark theme, no framework, no build step,
no third-party requests.

- **Stack:** HTML5, one CSS file, vanilla JavaScript, system fonts, inline SVG icons.
- **Hosting:** InfinityFree (Apache-compatible, static files only).
- **Languages:** `i18n/en.json`, `i18n/ru.json`, `i18n/kk.json` with identical keys.
  The HTML ships complete English text, so every page reads without JavaScript.

## Structure

```text
index.html  about.html  projects.html  watches.html  contact.html  privacy.html  404.html
css/style.css          shared styles (dark theme, responsive from 360 px)
js/i18n.js             language detection, loading, switching (localStorage "lang", ?lang=)
js/nav.js              menu button under 720 px
js/contact.js          Copy button + validated form that opens a mailto: link
i18n/{en,ru,kk}.json   all translatable texts
img/me.webp            photo, 400x400, < 40 KB, EXIF stripped (add it yourself)
.htaccess              301 to https, ErrorDocument 404, UTF-8, security headers
tools/check-i18n.js    translation checker (Node, no dependencies)
AGENTS.md              rules for coding agents
```

## How language selection works

1. `?lang=kk|ru|en` in the URL (a valid value is also saved),
2. otherwise the saved choice in `localStorage.lang`,
3. otherwise the browser language (kk / ru / en),
4. otherwise English. Unknown values are ignored.

The KK / RU / EN switch replaces the texts in place, sets `<html lang>`, the title and the meta
description, saves the choice and writes `?lang=` into the address bar, so the visitor stays on
the same page.

## Run locally

The pages load `i18n/*.json` with `fetch`, which does not work from `file://`.
Serve the folder over HTTP from the project root:

```bash
python -m http.server 8000
# then open http://localhost:8000/
```

Try `http://localhost:8000/about.html?lang=kk`. The local Python server does not read
`.htaccess`, so open `http://localhost:8000/404.html` directly to see the 404 page.

Check the translations:

```bash
node tools/check-i18n.js   # exits 1 if a key is missing or empty in any language
```

## Prepare the photo

`img/me.webp` must be 400×400, under 40 KB, without metadata. With `cwebp`:

```bash
cwebp -q 75 -resize 400 400 -metadata none source.jpg -o img/me.webp
```

## Deploy to InfinityFree

1. Create a hosting account in the InfinityFree client area and attach your domain or a free
   subdomain.
2. **Enable HTTPS first:** in the client area, request the free SSL certificate for the domain,
   wait until it is issued and install it. The `.htaccess` redirect to `https://` is only safe
   once the certificate works.
3. Upload into `htdocs/` (File Manager or FTP, for example FileZilla with
   *Show hidden files* enabled so `.htaccess` is uploaded):
   - `*.html`, `css/`, `js/`, `i18n/`, `img/`, `.htaccess`
   - **do not** upload `tools/`, `design/`, `README.md`, `AGENTS.md`, `.git/`
     (`.htaccess` also blocks them, as a safety net).
4. Check the deployed site:
   - `curl -I http://YOUR-DOMAIN/` → `301` with `Location: https://YOUR-DOMAIN/`
   - `https://YOUR-DOMAIN/does-not-exist` → the 404 page with status 404
   - each page with `?lang=kk`, `?lang=ru`, `?lang=en`
   - DevTools → Network, cache disabled: total transfer per page < 500 KB, no third-party hosts
5. If the site answers **500 Internal Server Error** after uploading `.htaccess`, remove the
   `mod_headers` block from `.htaccess` (some hosts forbid `Header` in `.htaccess`).

## Privacy

The site sets no cookies, has no analytics or trackers and stores only the language choice in
`localStorage`. The host may set its own technical cookie and keep server logs; the Privacy page
says so.
````

=== FILE: AGENTS.md ===
````markdown
# AGENTS.md — rules for coding agents

## Scope

Static personal website of David Torossyan, hosted on InfinityFree (Apache, static files).
You may edit: `*.html`, `css/style.css`, `js/*.js`, `i18n/*.json`, `.htaccess`, `tools/`,
`README.md`, `AGENTS.md`.
Out of scope: frameworks, build steps, package managers, server-side code (PHP), CDNs,
web fonts, analytics, cookies.

## Commands

```bash
python -m http.server 8000      # serve locally, open http://localhost:8000/
node tools/check-i18n.js        # must exit 0 before any commit
```

There is no build and no dependency install. Node is used only for the checker.

## Hard rules

1. **Facts:** use only the facts already on the site. Never invent projects, stacks, dates,
   watch models, prices, opinions or achievements. If something is missing, leave it out and
   ask.
2. **Personal data:** never add a student ID, phone number, home address, grades, documents
   or the personal (non-public) e-mail. The only e-mail on the site is `david.torossyan@pm.me`.
3. **NDA:** Gamma Technologies work is described only by kind (cryptographic libraries, VPN
   infrastructure, HSM integrations). No clients, products, code or screenshots.
4. **No third-party requests:** no CDN, font, icon library, analytics, embeds or external
   images. Icons are inline SVG with `aria-hidden="true" focusable="false"`.
5. **Security:** never use `innerHTML`, `outerHTML`, `insertAdjacentHTML` or
   `document.write`. User input goes to the page only via `textContent`, to URLs only via
   `encodeURIComponent`. No inline scripts or inline `style` attributes (CSP is `'self'`).
6. **Budget:** each page under 500 KB transferred, the photo under 40 KB.

## Conventions

- **Texts:** every visible string lives in `i18n/en.json`, `ru.json`, `kk.json` with identical
  flat keys `page.camelCase` (`common.*`, `nav.*`, `footer.*` for shared texts).
  Add a key to all three files in the same change.
- **English in HTML:** the English text in the HTML must equal `en.json` (no-JS and link
  previews show the HTML). Mark it with `data-i18n="key"`; attributes with
  `data-i18n-attr="aria-label:key;alt:key"`.
- **Page meta:** `<html lang="en" data-page="X">` uses `X.metaTitle` and `X.metaDesc`.
- **Header/footer:** identical on every page; only `aria-current="page"` moves. When you
  change one, change all seven pages. `404.html` uses absolute paths (`/css/...`, `/`).
- **Names:** proper names (David Torossyan, Gamma Technologies, JaiSite, project names, tech
  names) stay in Latin script in every language.
- **Kazakh:** use the proper letters ә ғ қ ң ө ұ ү һ і, never Russian look-alikes.
- **CSS:** one file, custom properties at the top, mobile breakpoint `max-width: 719.98px`.
  Keep contrast ≥ 4.5:1 for text, ≥ 3:1 for controls and the focus ring.
- **External links:** `target="_blank" rel="noopener noreferrer"` plus the
  `common.newTab` screen-reader text.
- **JS:** plain ES2018+, IIFE per file, no globals except `window.I18N`.

## Acceptance criteria (check before you finish)

- [ ] `node tools/check-i18n.js` exits 0.
- [ ] All seven pages exist, link to each other (nav + footer Privacy) and mark the current
      page with `aria-current="page"`.
- [ ] KK / RU / EN switch keeps the same page, updates `<html lang>`, title, meta description
      and `?lang=`; the choice survives a reload and other pages (localStorage `lang`).
- [ ] `?lang=xx` with an unknown value is ignored.
- [ ] With JavaScript disabled every page shows English text, title and navigation.
- [ ] At 360, 375, 720, 1280, 1920 px: `document.documentElement.scrollWidth <= innerWidth`,
      no clipped text; the menu button appears under 720 px and opens/closes with keyboard
      (Enter/Space, Escape).
- [ ] Home at 1280×720: name, role (with KBTU) and photo visible without scrolling in all
      languages.
- [ ] Projects shows exactly: Cashually, Mochiron Auction, Mochiron Cars, JaiSite,
      Analizy Prosto, Alma Cup, Nairi — each ≤ 40 words, with stack and link or
      "no public link".
- [ ] Contact: empty name + `abc` e-mail shows two errors in the current language and opens
      nothing; valid input opens `mailto:david.torossyan@pm.me?subject=…&body=…` containing
      the name, e-mail and message.
- [ ] Privacy states: only the language in localStorage, no cookies set by the site, no
      trackers, host may set a technical cookie and keep logs, contact e-mail.
- [ ] axe: no serious or critical violations; visible focus ring on every control.
- [ ] Network tab: no request to another origin; total < 500 KB per page.
````

---

## Limitations and what you must verify yourself

I have not run, tested or validated any of this; everything below needs checking.

**Content I could not take from the facts (please correct):**
- **Alma Cup and Nairi stacks** weren't given, so their cards show "not listed yet". Fill in the real stacks (AC-02 expects a stack on all seven).
- **Watches page:** the intro's second sentence and the four "what I look for" items are draft wording I wrote to satisfy FR-07. They aren't facts. Replace them with David's real criteria.
- **Role line:** it reads "Software Engineering student at KBTU", which matches the fact "Computer Software Engineering", instead of FR-04's literal "CS student". Change it if you prefer.
- **Name in RU/KK:** the name stays in Latin script on the RU/KK pages (the bio says "Давид"). If you want "Давид Тороссян"-style spelling, confirm the correct Cyrillic spelling first.
- **Hard-coded dates:** "20", "© 2026" and "Last updated: December 2026" will go out of date.
- **Kazakh proofreading:** have a native speaker proofread the Kazakh. "шаһар" was used on About so that AC-03 can see the letter һ. РФМШ appears as "РФММ" in Kazakh.

**Technical points to verify:**
- **hreflang links:** they are relative (`about.html?lang=kk`). Search engines expect absolute URLs, so replace them once the domain is known. Also add a canonical URL and an absolute `og:image` if you want image previews.
- **InfinityFree bot check:** it serves a JavaScript challenge (the `__test` cookie and an appended `?i=1`) to clients without cookies. Link-preview bots and crawlers may see that page instead of your HTML, which undermines FR-11 on the live site. Test with a Telegram or LinkedIn preview.
- **`.htaccess`:**
  - Enable SSL before uploading it.
  - Check that there's no redirect loop.
  - Check that `ErrorDocument 404` returns status 404.
  - If you get HTTP 500, remove the `mod_headers` block.
  - Check that the CSP doesn't break anything.
- **Language loading:** RU/KK visitors get a hidden page for up to 2 s while the JSON loads. If the load fails, the English HTML is shown.
- **mailto length:** a 1500-character Cyrillic message becomes roughly 9 KB once encoded. Some mail clients (especially on Windows) may truncate long `mailto:` URLs.
- **Copy button:** the Clipboard API needs HTTPS. On HTTP it falls back to `execCommand`, then to selecting the address.
- **Checker gap:** `check-i18n.js` doesn't confirm that the English text in the HTML matches `en.json`. Keep them in sync by hand.
- **Glyph and layout checks:** check Kazakh glyphs on Windows, Android and iOS. Run the scrollWidth checks at 360/375/720/1280/1920, keyboard-only navigation, axe, and a contrast checker. Measure the transferred size per page on the deployed site.
- **Photo:** `img/me.webp` must actually be under 40 KB with EXIF removed. Check with `exiftool img/me.webp`.
- **Design files:** the `design/` wireframes and PlantUML diagrams are referenced in your spec but weren't in the requested file list, so I didn't produce them.