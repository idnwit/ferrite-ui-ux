# Segmented

A row of 2–5 mutually exclusive buttons that changes how the current view is shown: time range, view mode, unit.

- **Category:** Inputs
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-seg` · **JS:** `ferrite.js` sets single `aria-pressed` and fires `fe:change` (detail = button `value` or text)

## When to use

- Time range on a chart or stat panel (1h / 6h / 24h / 7d).
- View mode (Table / Map), unit (ops/s / MiB/s), level filter (all / warn / error).
- **Not** for navigation between pages — use [Tabs](../tabs/index.md). **Not** for saved settings — use [Radio](../checkbox-radio/index.md) in a form or a [Switch](../switch/index.md). More than 5 options → `fe-select`.

## Anatomy

`div.fe-seg[role=group][aria-label]` → `button[aria-pressed]` × 2–5. 26px tall, mono 12px labels, selected segment on `--surface-raised`.

## Variants

Only one size. Place it in a panel head (right side) or a toolbar.

## States

| State | Markup | Behavior |
|---|---|---|
| Selected | `aria-pressed="true"` | Raised background, full ink. Exactly one per group. |
| Unselected | `aria-pressed="false"` | Muted ink. |
| Focus | `:focus-visible` | Inset 2px `--focus` ring. |

## UX rules

1. **A view filter, not a setting.** Changing it never writes to the server; it re-queries or re-renders.
2. **Put the choice in the URL** (`?range=6h`) so a shared link shows the same view and Back works.
3. **Update in place.** Keep layout stable; swap numbers, don't re-mount the panel. If data takes longer than 300ms, show skeletons in the values only.
4. **Short labels.** One word or a value with unit; mono so ranges line up.
5. **Say what the data is** after switching: a footer like "range=6h · 72 points · 5 min step" removes guessing about resolution.
6. **Sensible default** — 6h or 24h for ops dashboards, never the most expensive range.

## Accessibility

- `role="group"` + `aria-label` names the control; `aria-pressed` announces the selected segment.
- Native buttons: Tab to reach, Enter/Space to select.

## Markup

```html
<div class="fe-seg" role="group" aria-label="Time range"
     hx-get="/panels/latency" hx-trigger="fe:change" hx-vals='js:{range: event.detail}' hx-target="#latency">
  <button type="button" value="1h" aria-pressed="false">1h</button>
  <button type="button" value="6h" aria-pressed="true">6h</button>
  <button type="button" value="24h" aria-pressed="false">24h</button>
</div>
```

## Tokens

`--line-strong` (border, dividers), `--surface-raised` (selected), `--ink`, `--ink-muted`, `--focus`, `--font-mono`, `--radius-md`.

## Do / Don't

- **Do:** Keep 2–5 segments with short mono labels.
- **Do:** Reflect the choice in the URL.
- **Don't:** Use it to navigate between pages.
- **Don't:** Let zero segments be selected.

## Related

[Tabs](../tabs/index.md) · [Checkbox & radio](../checkbox-radio/index.md) · [Switch](../switch/index.md) · [Search & filter](../search-filter/index.md)
