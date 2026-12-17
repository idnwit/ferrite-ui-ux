# Search & filter

A filter bar above a list: a search box with a keyboard hint, an "Add filter" menu, removable filter chips, and a live result count.

- **Category:** Inputs
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-filterbar`, `.fe-search`, `.fe-chip`, `.fe-kbd`, `.fe-empty` · **JS:** `data-fe-menu` for the filter menu; filtering itself is server-side (htmx) or page-local

## When to use

- Above any table or list longer than ~20 rows: nodes, jobs, logs, keys.
- **Not** for jumping to another page or action — that is the [Command palette](../command-palette/index.md) (⌘K). Not for 2–5 fixed views — use [Segmented](../segmented/index.md).

## Anatomy

`fe-filterbar` → `label.fe-search` (input + `fe-kbd` hint `/`) → "Add filter" `fe-dropdown` → `fe-chip`s (`key <b>value</b> ×`) → "Clear all" (only when something is active) → spacer → count ("13 of 48 nodes").

## Variants

| Markup | Use for |
|---|---|
| `fe-search` + `fe-kbd` "/" | Page search for the list below. |
| `fe-search` + `fe-kbd` "⌘K" | Global search / command palette trigger in the top bar. |
| `fe-chip` | One active filter. Same key with several values = OR; different keys = AND. |

## States

| State | Behavior |
|---|---|
| Empty | Placeholder says what is searchable ("Search name or IP"). No "Clear all". |
| Active | Chips shown, count shows "N of total", "Clear all" visible. |
| No results | Table replaced by `fe-empty`: echoes the query + filters, offers "Clear filters". |
| Loading | Keep old rows, dim nothing; update count when the response lands. Debounce typing ~200ms. |

## UX rules

1. **Always show the count** as "N of total" so users know the filter is on and how much it hides.
2. **Every filter is visible and removable.** A hidden filter is the top cause of "where did my nodes go". Chips show key and value; × removes one, "Clear all" removes all.
3. **State lives in the URL** (`?q=sg&f=region:sg-core`). Reload, Back and shared links reproduce the view.
4. **Keyboard first.** `/` focuses search from anywhere (not while typing in another field), `Esc` clears it. Show the hint inside the box.
5. **Empty result is a dead end unless you help.** Echo what was searched and offer one-click clear.
6. **Search what users paste.** Match names, IPs and IDs; case-insensitive; substring.

## Accessibility

- The search input has a visually hidden label (`fe-sr`). The hint `fe-kbd` is `aria-hidden`.
- Count is `role="status"` / `aria-live="polite"`, so changes are announced.
- Each chip's × has `aria-label="Remove filter region sg-core"`. Focus returns to the search after removal.

## Markup

```html
<div class="fe-filterbar">
  <label class="fe-search"><span class="fe-sr">Search nodes</span>
    <input class="fe-input fe-input--mono" name="q" placeholder="Search name or IP"
           hx-get="/nodes" hx-trigger="input changed delay:200ms" hx-target="#rows" hx-push-url="true">
    <span class="fe-kbd" aria-hidden="true">/</span></label>
  <span class="fe-chip">region <b>sg-core</b><button aria-label="Remove filter region sg-core">×</button></span>
  <span class="fe-spacer"></span>
  <span class="fe-help fe-mono" role="status">13 of 48 nodes</span>
</div>
```

## Tokens

`--line-control`, `--ink-faint` (search glyph, placeholder), `--surface-raised` + `--line-strong` (chip), `--ink-muted` (chip value), `--font-mono`, `--control-sm`, `--radius-md`.

## Do / Don't

- **Do:** Show "N of total" next to the filters.
- **Do:** Put query and filters in the URL.
- **Don't:** Apply filters the user can't see.
- **Don't:** Show a bare "No results".

## Related

[Table](../table/index.md) · [Command palette](../command-palette/index.md) · [Dropdown menu](../dropdown/index.md) · [Empty state](../empty-state/index.md) · [Segmented](../segmented/index.md)
