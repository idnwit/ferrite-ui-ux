# Ferrite — how the system works

Ferrite is a design system for **console UIs**: admin panels, ops dashboards, infrastructure consoles and internal tools. It is plain HTML and CSS with an optional small JS file, so it works with any stack: server-rendered templates (htmx, Askama, Maud, Jinja, ERB, Go templates), SPA frameworks, or static pages.

## Layers

```
tokens        tokens/tokens.json → assets/css/tokens.css      (values: color, type, space, radius, size, motion, z)
   ↓
components    assets/css/ferrite.css  (.fe-*)                 (one class family per component; state in attributes)
   ↓
behaviors     assets/js/ferrite.js   (data-fe-*)              (optional: tabs, dialogs, menus, toasts, sort, select, ⌘K, theme)
   ↓
layouts       layouts/*               (page patterns)          (app shell, list, detail, dashboard, settings, wizard…)
```

Each layer only uses the layer above it. Components never contain raw values, only `var(--token)`. Layouts only compose components and never restyle them.

## Installing in a project

1. Copy `assets/` into the project's static folder. Don't rename the files, so updates can be dropped in.
2. Load these in order:
   ```html
   <html lang="en" data-theme="dark">
   <link rel="stylesheet" href="/static/ferrite/css/tokens.css">
   <link rel="stylesheet" href="/static/ferrite/css/ferrite.css">
   <script src="/static/ferrite/js/ferrite.js" defer></script>   <!-- optional -->
   <script src="/static/ferrite/js/ferrite-charts.js" defer></script>   <!-- optional: client-side chart rendering -->
   <body class="fe-root">
   ```
3. Choose the theme with `data-theme="dark|light"` on `<html>`. `ferrite.js` saves the user's choice. Dark is the default.
4. Project-specific styles go in a separate file that *only* uses tokens. If you need a new component, follow the conventions below and name it with your own prefix, or upstream it.

**Don't load `mock.js` or `demo.css` in production.** They exist only for the reference pages.

### Files in `assets/`

| File | Ship? | Contents |
|---|---|---|
| `css/tokens.css` | yes | Generated from `tokens/tokens.json`. Both themes. |
| `css/ferrite.css` | yes | Every component and layout class, one commented section per component. There are no extension files: add new classes here, in the matching section. |
| `js/ferrite.js` | optional | `data-fe-*` behaviors and `window.Ferrite`. The header comment lists every hook. |
| `js/ferrite-charts.js` | optional | `window.FeLayout` = `lineChart`, `bars`, `spark`, `nf`. Renders the same SVG markup a server should emit for `.fe-chart`, `.fe-bars` and `.fe-spark`, so it is also the spec for server-side rendering. |
| `js/mock.js` | no | `window.FeMock` demo data. |
| `css/demo.css` | no | Reference-page chrome (`.demo-*`) and always-open overlay renderings (`.fe-static`, `.fe-tip-static`, `.fe-toasts--inline`). |
| `fonts/` | yes | IBM Plex Sans / Mono woff2. |

## Conventions

| Topic | Rule |
|---|---|
| Class names | `fe-<block>`, `fe-<block>__<element>`, `fe-<block>--<variant>` (BEM-ish). |
| State | Set with attributes: `aria-selected`, `aria-current`, `aria-expanded`, `aria-pressed`, `aria-invalid`, `aria-busy`, `aria-sort`, `disabled`, `hidden`, `data-level="ok|warn|err|info"`, `data-state`. Never add classes such as `.is-active`. |
| Behavior hooks | `data-fe-*` attributes (see the header of `assets/js/ferrite.js`). Without JS, components still render correctly, and only interactions are lost. |
| Values | Only `var(--token)`. Raw hex values, px colors and new shadows are a review failure. |
| Overlays | Use native `<dialog>` for dialogs, drawers and the command palette. That gives focus trap, Esc and backdrop for free. |
| Icons | None by default: text first. If you need one, use a 16px outline icon with 1.5px stroke in `currentColor`, from one icon set, with an `aria-label`. |
| Brand mark | `.fe-mark`: a 10px `accent` square with `radius-sm`, next to the product name in lowercase. No logo. |

## JS API (`window.Ferrite`)

```js
Ferrite.theme("light");                                  // switch + persist
Ferrite.toast({ level: "ok", title: "hn-edge-01 restarted", body: "4.2 s", action: { label: "Undo", run(){…} } });
Ferrite.openDialog("#confirm-drain");  Ferrite.closeDialog(el);
Ferrite.copy("sha256:…", buttonEl);
Ferrite.reducedMotion();                                 // true → don't animate from script
```

Events: `fe:theme`, `fe:change` (tabs, segmented), `fe:done` (after a `data-fe-busy` demo).

## With htmx / server rendering

- Natural swap units are a table row (`<tr id>`), a panel, and a field.
- Buttons with `hx-*` automatically show a spinner and block double submits (`.htmx-request`).
- Use `hx-swap="morph"` when polling metrics so the layout doesn't jump. New rows flash with `.htmx-added`.
- For a live log, use the SSE extension with `hx-swap="beforeend"` into `.fe-log`.
- Validation errors are rendered by the server as `aria-invalid="true"` plus `.fe-help--err`.

## The reference ("fleet")

- `fleet.html` is a gallery of every component and layout, with a theme toggle and dark/light PNG thumbnails.
- `components/<slug>/` and `layouts/<slug>/` each contain:
  - `index.md`: what it is, when to use it, anatomy, variants, states, **UX rules**, accessibility, markup, tokens, do/don't.
  - `index.html`: a live, interactive reference with mock data. Open it, click around, toggle the theme.
  - `index.dark.png`, `index.light.png`: pixel references. Compare your output to them.

Regenerate the screenshots after changing CSS:

```bash
node scripts/screenshot.mjs            # all
node scripts/screenshot.mjs table      # filter by folder name
python3 scripts/build-fleet.py         # rebuild fleet.html after adding a component/layout
python3 scripts/build-tokens.py        # after editing tokens/tokens.json
```

## Adding a component

1. Check that no existing component or composition already covers it. Composition comes first.
2. Add its CSS to `ferrite.css` under a `/* ---------- Name ---------- */` header. Use tokens only and keep state in attributes.
3. Add its behavior (if any) to `ferrite.js` as a `data-fe-*` hook, delegated on `document`, with no per-element init.
4. Create `components/<slug>/index.html` and `index.md` from the [Button](../components/button/index.md) template, then run the screenshot and fleet scripts.
5. Check: both themes, keyboard only, reduced motion, text contrast at least 4.5:1, and every state from principle 7.
