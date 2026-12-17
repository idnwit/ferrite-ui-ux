# Ferrite: a design system for console UIs

Ferrite is a dense, quiet, data-first design system for admin and ops consoles: clusters, nodes, services, pipelines, models and networks. It is plain HTML and CSS with an optional dependency-free JS file, and comes in dark and light themes.

**Coding agents: read this file first, then follow the reading order.**

## Reading order

1. [docs/principles.md](docs/principles.md): the UI/UX rules. These are non-negotiable and decide reviews.
2. [docs/design-system.md](docs/design-system.md): how the system is built, how to install it, the conventions, the JS API and htmx usage.
3. [docs/tokens.md](docs/tokens.md): every token with values for both themes and its usage.
4. [docs/components.md](docs/components.md): table of every component and layout with a one-line summary.
5. [fleet.html](fleet.html): the visual gallery of every component and layout. [fleet.json](fleet.json) is the same list as data.
6. Before building any UI element, open the matching `components/<slug>/index.md` and copy the markup from it. For a whole screen, start from the closest `layouts/<slug>/`.

## Folder map

```
README.md               ← you are here
docs/                   principles · design-system · tokens · components (generated index)
tokens/tokens.json      source of truth for all values
assets/
  css/tokens.css        generated from tokens.json (both themes)
  css/ferrite.css       all components and layout classes (.fe-*), one section per component
  js/ferrite.js         optional behaviors (data-fe-*), window.Ferrite
  js/ferrite-charts.js  optional chart renderer (window.FeLayout); spec for server-rendered charts
  js/mock.js            demo data for reference pages only. Never ship it.
  css/demo.css          reference-page chrome only. Never ship it.
  fonts/                IBM Plex Sans/Mono woff2 (Latin + Vietnamese)
components/<slug>/      index.md (UI/UX spec) · index.html (live, interactive) · index.dark.png · index.light.png
layouts/<slug>/         same, for full-page patterns
fleet.html · fleet.json gallery and its data (generated)
scripts/                build-tokens.py · build-fleet.py · screenshot.mjs · check-links.py
_source/                original Ferrite export (Vietnamese docs + previews). Reference only; not linked from pages, not shipped
```

## Minimal page

```html
<!doctype html>
<html lang="en" data-theme="dark">
<head>
  <link rel="stylesheet" href="/ferrite/css/tokens.css">
  <link rel="stylesheet" href="/ferrite/css/ferrite.css">
  <script src="/ferrite/js/ferrite.js" defer></script>
</head>
<body class="fe-root">
  <div class="fe-app">
    <nav class="fe-nav" aria-label="Main">
      <div class="fe-nav__brand"><span class="fe-mark"></span>acme</div>
      <a class="fe-nav__item" href="/nodes" aria-current="page">Nodes <span class="fe-count">48</span></a>
    </nav>
    <main class="fe-main">
      <div class="fe-pagehead">
        <div><div class="fe-pagehead__crumb">cluster / hn-dc1</div><h1 class="fe-pagehead__title">Nodes</h1></div>
        <div class="fe-toolbar"><button class="fe-btn">Export</button><button class="fe-btn fe-btn--primary">Add node</button></div>
      </div>
      <!-- fe-stats, fe-panel, fe-table … -->
    </main>
  </div>
</body>
</html>
```

## Checklist before you hand off a screen

- [ ] Only `var(--token)` is used. No raw hex values, no new shadows, no gradients.
- [ ] Both themes look right. Toggle `data-theme` and compare against the PNGs.
- [ ] Every status pairs color with a word. Numbers are mono with units. Missing values show `—`.
- [ ] There is at most one primary button per region. Destructive actions are confirmed and name their impact.
- [ ] Loading, empty, error and no-permission states are designed (see `layouts/states`).
- [ ] Everything works by keyboard and the focus ring is visible. Esc closes layers. ⌘K and `/` work if present.
- [ ] Reduced motion is honored. Live updates don't shift the layout.
- [ ] Copy is short and specific. Buttons are verbs. No emoji and no exclamation marks.

## Maintaining

```bash
python3 scripts/build-tokens.py       # tokens.json → tokens.css
node scripts/screenshot.mjs [slug]    # regenerate PNGs (needs Chrome; CHROME=/path to override)
python3 scripts/build-fleet.py        # regenerate fleet.html / fleet.json / docs/components.md
python3 scripts/check-links.py        # fail on broken relative links in md/html
```

## Live preview

https://idnwit.github.io/ferrite-ui-ux/ is rebuilt by `.github/workflows/pages.yml` on every push to `main`. The workflow regenerates tokens, checks links, re-renders all PNGs and rebuilds the fleet.
