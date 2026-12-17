# Pagination

Splits long result sets into pages and states exactly which slice is on screen.

- **Category:** Data display
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-pager` · **JS:** page-local (server renders pages; htmx swaps)

## When to use

- Tables over ~50 rows with a known total.
- Cursor variant (Newer / Older only) for streams without a stable total: events, logs, audit.
- **Not** for under one page of data. Not infinite scroll for operational tables: users lose position and can't share a link.

## Anatomy

`[range "16–30 of 48 nodes"] ··· [Rows: select] [Prev] [1 … 2 3 4 … 7] [Next]`

## Variants

| Variant | Use for |
|---|---|
| Numbered | Known total. First, last, current ±1, gaps as …. |
| Cursor | Unknown or moving total. Range shown as time span. |
| Table footer (`fe-pager--footer`) | Pager docked under a table: range left, controls right, top border. |

## States

| State | Markup | Behavior |
|---|---|---|
| Current | `aria-current="page"` | Bordered, ink color. |
| At edge | `disabled` on Prev/Next | Never hide them; layout stays stable. |
| Size change | select | Resets to page 1. |

## UX rules

1. **Range label is the truth.** "16–30 of 48 nodes" beats "Page 2". Announce it (`aria-live="polite"`).
2. **Put page and size in the URL** (`?page=2&size=25`) so views are shareable and back works.
3. **Changing size or filter resets to page 1.** Never leave the user on an empty page 7.
4. **Keep controls in fixed positions.** Disabled Prev stays where it is.
5. **Sort and filter on the server** before paging.

## Accessibility

- Wrap in `<nav aria-label="Pagination">`; page buttons get `aria-label="Page N"`.

## Markup

```html
<nav class="fe-pager" aria-label="Pagination">
  <span class="fe-pager__range" aria-live="polite">16–30 of 48 nodes</span>
  <span class="fe-spacer"></span>
  <label>Rows <select class="fe-select" name="size" hx-get="/nodes" hx-target="#nodes" hx-include="this">…</select></label>
  <button class="fe-btn fe-btn--sm" hx-get="/nodes?page=1" hx-target="#nodes">Prev</button>
  <span class="fe-pager__pages"><button class="fe-pager__page" aria-current="page" aria-label="Page 2">2</button></span>
  <button class="fe-btn fe-btn--sm" hx-get="/nodes?page=3" hx-target="#nodes">Next</button>
</nav>
```

## Tokens

`--control-sm`, `--line-strong`, `--surface-raised`, `--ink-muted`, `--font-mono`, `--focus`.

## Do / Don't

- **Do:** Show total count with the noun.
- **Don't:** Fake a total for cursor-paged streams.
- **Don't:** Render every page number.

## Related

[Table](../table/index.md) · [Timeline](../timeline/index.md) · [Log](../log/index.md)
