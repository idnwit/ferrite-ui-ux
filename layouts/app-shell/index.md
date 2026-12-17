# App shell

The frame every console page lives in: sidebar nav, sticky top bar with the command palette, page head, then content. Build every other layout inside it.

- **Category:** Layout · Shell
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `ferrite.css` → `.fe-app`, `.fe-nav`, `.fe-main`, `.fe-pagehead` · `ferrite.css` → `.fe-topbar`, `.fe-avatar`, `.fe-nav__foot` · **JS:** `ferrite.js` (theme, ⌘K, menus) · `ferrite-charts.js` (chart rendering in the demo)

## When to use

- Every authenticated page of a console. One shell per product, never per page.
- **Not** for sign-in, error pages before auth, or print views. Use [Login](../login/index.md) for standalone pages.

## Regions

```
┌ nav (240) ┬ topbar: [search / ⌘K]               env · theme · user ┐
│ brand     ├──────────────────────────────────────────────────────────┤
│ items     │ crumbs                                                   │
│ sections  │ Title  [status]                   [range] [2nd] [PRIMARY]│
│           │ stats strip                                              │
│ footer    │ alert (only when something is wrong)                     │
│ (env/ver) │ content grid: 2-1 / 2 / 3 columns of panels              │
└───────────┴──────────────────────────────────────────────────────────┘
```

| Region | Content | Rule |
|---|---|---|
| Nav | Brand, 5–9 top items, mono section labels, counts | `aria-current="page"` on exactly one item. Counts are mono and faint. |
| Top bar | Search trigger (opens ⌘K), environment badge, theme, user menu | Sticky. The environment badge (`env · prod`) is always visible on production. |
| Page head | Breadcrumb, title + status, toolbar | Toolbar order left→right: filters/time range, secondary actions, one primary at the far right. |
| Stats | 3–5 `.fe-stat` | The numbers someone checks first. Each with a delta and unit. |
| Alert | One `.fe-alert` | Only when there is an incident affecting this page. Names the resource and time. |
| Content | `.fe-grid--2-1` etc. of `.fe-panel` | Primary chart/table left and wide, context (events, properties) right and narrow. |

## Information hierarchy

1. Where am I (crumbs + title), and is it healthy (status next to title).
2. Key numbers (stats strip).
3. What is wrong right now (alert).
4. Trends and detail (panels).

## Interaction flow

- **Ctrl/⌘ K** anywhere opens the [command palette](../../components/command-palette/index.md): jump to pages, find resources, run actions. The top-bar search is the same palette, so mouse users find it too.
- Time range in the page head re-renders every panel on the page; it never scopes to one panel.
- The primary action opens a confirm [dialog](../../components/dialog/index.md) when it changes production.
- Theme toggle persists in `localStorage` (`ferrite-theme`).

## Components used

[Nav](../../components/nav/index.md) · [Breadcrumb](../../components/breadcrumb/index.md) · [Segmented](../../components/segmented/index.md) · [Button](../../components/button/index.md) · [Stat](../../components/stat/index.md) · [Alert](../../components/alert/index.md) · [Panel](../../components/panel/index.md) · [Chart](../../components/chart/index.md) · [Timeline](../../components/timeline/index.md) · [Dropdown](../../components/dropdown/index.md) · [Command palette](../../components/command-palette/index.md) · [Dialog](../../components/dialog/index.md) · [Toast](../../components/toast/index.md)

## States

- **Loading:** keep the shell and page head; skeleton the stats and panels. See [States](../states/index.md).
- **Degraded:** status badge next to the title + one alert. Do not recolor the whole page.
- **Error loading a panel:** the error stays inside that panel; other panels keep working.

## UX rules

1. **The shell never moves.** Nav width, top-bar height and page-head position are identical on every page. Users build muscle memory for where things are.
2. **One primary per page head.** It is the action this page exists for (Deploy, Push config, Scale out).
3. **Show environment on every screen.** Mistakes in prod happen because prod looks like staging.
4. **Everything reachable from the keyboard.** ⌘K is the fastest path; it lists pages, resources and actions in that order.
5. **Status in words, not just color.** `degraded` badge, not a yellow dot alone.

## Responsive

- ≥ 1280: as drawn. 900–1280: grids keep columns, stats wrap.
- < 900: nav hides (`.fe-app` becomes one column), grids collapse to one column, top bar keeps the ⌘K trigger as the way to navigate.

## Accessibility

- `<nav aria-label="Main">`, `<main>`, one `<h1>` per page.
- Breadcrumb is an `<ol aria-label="Breadcrumb">` with `aria-current="page"` on the last item.
- Palette is a modal `<dialog>`; focus returns to the trigger on close.

## Markup

```html
<body class="fe-root">
<div class="fe-app">
  <nav class="fe-nav" aria-label="Main">
    <div class="fe-nav__brand"><span class="fe-mark"></span>ferrite</div>
    <a class="fe-nav__item" href="/" aria-current="page">Overview</a>
    <a class="fe-nav__item" href="/nodes">Nodes <span class="fe-count">48</span></a>
  </nav>
  <main class="fe-main">
    <div class="fe-topbar">
      <button class="fe-topbar__search" data-fe-open="#cmdk">Search or jump to <span class="fe-kbd">Ctrl K</span></button>
      <span class="fe-spacer"></span><span class="fe-badge fe-badge--warn">env · prod</span>
    </div>
    <div class="fe-pagehead">
      <div><ol class="fe-crumbs"><li><a href="/">prod-apse1</a></li><li aria-current="page">overview</li></ol>
        <h1 class="fe-pagehead__title">Cluster prod-apse1</h1></div>
      <div class="fe-toolbar"><button class="fe-btn fe-btn--primary">Deploy</button></div>
    </div>
    <div class="fe-stats">…</div>
    <div class="fe-grid fe-grid--2-1">…panels…</div>
  </main>
</div>
<dialog class="fe-cmdk" id="cmdk" data-fe-cmdk>…</dialog>
</body>
```

With htmx, swap only `<main>` on navigation: `hx-get="/nodes" hx-target="main" hx-select="main" hx-push-url="true"` on nav links.

## Tokens

`--sidebar`, `--space-5` (page padding and grid gap), `--surface` (nav, top bar, panels), `--bg` (canvas), `--line`, `--accent-soft` (current nav item), `--z-sticky`.

## Do / Don't

- **Do** keep page-head actions to 3 or fewer; put the rest in a "More" menu.
- **Do** show "as of 14:05:30" when data is not live.
- **Don't** put a second nav bar or tabs in the top bar. Sub-navigation belongs in the page (tabs under the head).
- **Don't** hide the environment badge on narrow screens.

## Related

[List page](../list-page/index.md) · [Detail page](../detail-page/index.md) · [Dashboard](../dashboard/index.md) · [States](../states/index.md)
