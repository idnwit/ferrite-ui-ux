# Table

The primary surface for fleets of resources: nodes, jobs, keys. Dense, sortable, selectable, scannable.

- **Category:** Data display
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-table`, `.fe-table-wrap`; `assets/css/ferrite.css` → `.fe-bulkbar`, `.fe-table__actions`, `.fe-table__empty`, `.fe-table-wrap--scroll` · **JS:** optional (`data-fe-sortable`, `data-fe-selectable`, `data-fe-bulkbar`)

## When to use

- Many records with the same fields that users compare, sort or act on in bulk.
- **Not** for one record's properties: use [Key-value](../key-value/index.md). Not for time-ordered events: use [Timeline](../timeline/index.md) or [Log](../log/index.md).

## Anatomy

`[bulk bar] → wrap(scroll) → thead(sticky, sortable th) → rows: [check] name · id | status | mono numbers (right) | [row actions on hover]` → [Pagination](../pagination/index.md) or footer count.

## Variants

| Class | Use for |
|---|---|
| `fe-table` | Default, 32px rows. |
| `fe-table--compact` | 26px rows for side panels and drawers. |
| `fe-table-wrap--scroll` | Bounded height; header stays sticky inside. |

## States

| State | Markup | Behavior |
|---|---|---|
| Sorted | `th[data-sort][aria-sort]` | Arrow after label. Missing values sort last. |
| Selected | `tr[aria-selected="true"]` | Accent-soft row; bulk bar shows "N selected". |
| Hover / focus-within | — | Row actions become visible. |
| Empty | `td.fe-table__empty[colspan]` | Says why it's empty and offers the fix ("Clear filter"). |
| Loading | spinner in `fe-table__empty` | Keep the header so the layout does not jump. |
| Missing value | `<td class="num missing">—</td>` | Never 0, never blank. |

## UX rules

1. **Numbers right-aligned, mono, tabular, with the unit in the header** (CPU %, p99 ms) so columns compare at a glance.
2. **Name column first, with the machine id muted beside it.** Humans scan names; agents need ids.
3. **Status is dot + word.** Color alone fails colorblind users and grayscale screenshots.
4. **Row actions hide until hover/focus.** Fifty rows of buttons is noise; keyboard users still reach them via Tab (focus-within).
5. **Bulk bar replaces nothing and moves nothing.** It appears above the table; destructive bulk actions confirm with a count.
6. **Empty is a state, not a blank.** Say what filter hid what, and give one action to undo it.
7. **Sort server-side for paged data.** Client sort only sorts the visible page and lies.

## Accessibility

- Sortable headers expose `aria-sort`; make them reachable (`tabindex="0"`) if not buttons.
- Each row checkbox has `aria-label="Select <name>"`; header checkbox shows indeterminate.
- Do not use tables for layout.

## Markup

```html
<div class="fe-bulkbar" id="bulk" hidden><span class="fe-bulkbar__count">0 selected</span><button class="fe-btn fe-btn--sm">Restart</button></div>
<div class="fe-table-wrap fe-table-wrap--scroll">
  <table class="fe-table" data-fe-sortable data-fe-selectable data-fe-bulkbar="#bulk">
    <thead><tr><th class="fe-table__check"><input type="checkbox" class="fe-check" aria-label="Select all"></th>
      <th data-sort="text" aria-sort="none">Node</th><th>Status</th><th class="num" data-sort="num" aria-sort="none">CPU %</th><th class="fe-table__actions"></th></tr></thead>
    <tbody hx-get="/nodes/rows" hx-trigger="every 10s" hx-swap="innerHTML">
      <tr><td class="fe-table__check"><input type="checkbox" class="fe-check" aria-label="Select hn-edge-01"></td>
        <td>hn-edge-01 <span class="id">· 10.0.4.11</span></td>
        <td><span class="fe-status fe-status--ok"><span class="fe-dot"></span>Healthy</span></td>
        <td class="num">75.2</td>
        <td class="fe-table__actions"><button class="fe-btn fe-btn--sm fe-btn--ghost">Logs</button></td></tr>
    </tbody>
  </table>
</div>
```

## Tokens

`--row`, `--surface`, `--surface-raised` (header, hover), `--accent-soft` (selected), `--line`, `--line-strong`, `--font-mono`, `--ink-muted`, `--ink-faint`.

## Do / Don't

- **Do:** Units in headers, — for missing, thin-space thousands.
- **Do:** Keep the header sticky in scroll containers.
- **Don't:** Zebra-stripe; hover and borders are enough.
- **Don't:** Wrap cells; truncate with a title attribute.

## Related

[Pagination](../pagination/index.md) · [Badge](../badge/index.md) · [Hash](../hash/index.md) · [Button](../button/index.md)
