# List page

A filterable, sortable, selectable table of one resource type, with pagination, bulk actions and a side drawer for quick inspection.

- **Category:** Layout · Resource list
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `ferrite.css` → `.fe-filterbar`, `.fe-table`, `.fe-bulkbar`, `.fe-pager`, `.fe-drawer` · `ferrite.css` → `.fe-table__check`, `.fe-table__actions fe-table__actions--visible`, row cursor · **JS:** `data-fe-sortable`, `data-fe-selectable`, `data-fe-menu`, `data-fe-open`

## When to use

- Index pages for any resource: nodes, volumes, users, deployments, keys.
- **Not** for under ~8 items that rarely change; use a [Panel](../../components/panel/index.md) with a [Key-value](../../components/key-value/index.md) list or cards instead.

## Regions

```
crumbs / Title  count                         [Export] [Add node]
[/ filter….] [status ▾] [region ▾] chips…              48 of 48
[ 3 selected  Restart  Cordon  Drain           Clear selection ]   ← only when rows are selected
┌☐ NAME ↑      STATUS    REGION   CPU   MEM   P99  VERSION  UPTIME ⋯┐
│☐ hn-edge-01  ● Healthy hn-edge  75.2 % …                          │
└ 1–20 of 48                              [20 / page] ‹ 1 2 3 › ────┘
                                                   → row click opens drawer
```

## Information hierarchy

1. Name + identity (first column, never truncated, IP/ID as faint mono suffix).
2. Status (second column, dot + word).
3. Numeric health columns, right-aligned with units.
4. Metadata (version, uptime) last; row actions in a `⋯` menu at the far right.

## Interaction flow

- **Filter:** `/` focuses the search. Typing filters live. Each select becomes a removable chip; "Clear filters" in the empty state resets all.
- **Sort:** click a header (`th[data-sort]`). One sort column at a time, `aria-sort` shows direction. In production, sort and paginate on the server; send `?sort=cpu&dir=desc`.
- **Select:** row checkboxes and header select-all (indeterminate when partial) reveal the bulk bar. Bulk actions name the count in the result toast. Destructive bulk actions open a confirm dialog.
- **Inspect:** clicking anywhere on a row (except checkbox, menu, buttons) opens a [Drawer](../../components/drawer/index.md) with key fields, meters and recent logs. "Open detail" goes to the [Detail page](../detail-page/index.md). Esc closes and returns focus.
- **Paginate:** page size select + numbered pages. Changing filters returns to page 1. Selection resets on page change.

## Components used

[Search / filter](../../components/search-filter/index.md) · [Table](../../components/table/index.md) · [Checkbox](../../components/checkbox-radio/index.md) · [Dropdown](../../components/dropdown/index.md) · [Pagination](../../components/pagination/index.md) · [Drawer](../../components/drawer/index.md) · [Dialog](../../components/dialog/index.md) · [Toast](../../components/toast/index.md) · [Empty state](../../components/empty-state/index.md) · [Meter](../../components/meter/index.md)

## States

| State | Behavior |
|---|---|
| Loading | Table head stays, body shows 5–8 [skeleton](../../components/skeleton/index.md) rows. |
| No results for filters | Empty state inside the table frame with "Clear filters". Keeps filter bar visible. |
| No data at all | First-run empty state with the create action. See [States](../states/index.md). |
| Partial selection | Header checkbox indeterminate; bulk bar shows `N selected`. |
| Missing values | `—`, never blank or `0`. Unreachable nodes show `—` for CPU/Mem/P99. |

## UX rules

1. **The name column is the link and the anchor.** It never wraps, never truncates, and carries the secondary ID in faint mono.
2. **Numbers right-aligned, mono, with units in every cell.** Comparison down a column must be instant.
3. **Bulk bar replaces nothing.** It appears above the table, so the table does not jump under the cursor.
4. **Row click = preview, not navigate.** The drawer keeps list context; the detail page is one more click.
5. **Counts are honest.** Show `48 of 48` / `12 of 48` next to filters so users know a filter is active.
6. **Every bulk action reports its outcome** with the count, and offers Undo where possible.

## Responsive

- < 1100: hide metadata columns (version, uptime) first, then mem. Never hide name or status.
- < 900: table scrolls horizontally inside `.fe-table-wrap`; drawer becomes full width.

## Accessibility

- Checkboxes have `aria-label="Select hn-edge-01"`; header checkbox `aria-label="Select all on page"`.
- Row menu trigger has `aria-label="Actions for hn-edge-01"`, `aria-haspopup="menu"`.
- Sorting uses `aria-sort` on `th`. The drawer is a modal `<dialog>` with a labelled title.

## Markup

```html
<div class="fe-filterbar">
  <label class="fe-search"><input class="fe-input" name="q" placeholder="Filter by name or IP"
    hx-get="/nodes" hx-trigger="input changed delay:200ms" hx-target="#rows" hx-select="#rows"><span class="fe-kbd">/</span></label>
</div>
<div class="fe-bulkbar" data-fe-bulkbar hidden><span class="fe-bulkbar__count">0 selected</span>…</div>
<div class="fe-table-wrap">
  <table class="fe-table" data-fe-selectable data-fe-sortable>
    <thead><tr><th class="fe-table__check"><input type="checkbox" class="fe-check" aria-label="Select all"></th>
      <th data-sort="text" aria-sort="ascending">Name</th><th class="num" data-sort="num" aria-sort="none">CPU</th></tr></thead>
    <tbody id="rows">
      <tr data-row="node-001" hx-get="/nodes/node-001/drawer" hx-target="#drawer-body" hx-trigger="click">
        <td class="fe-table__check"><input type="checkbox" class="fe-check"></td>
        <td>hn-edge-01 <span class="id">· 10.0.4.11</span></td><td class="num">75.2 %</td></tr>
    </tbody>
  </table>
  <div class="fe-pager fe-pager--footer">…</div>
</div>
```

## Tokens

`--row` (row height), `--accent-soft` (selected row, bulk bar), `--surface-raised` (hover, header), `--line`, `--font-mono` (IDs, numbers).

## Do / Don't

- **Do** keep the current filter in the URL so the list is shareable.
- **Do** preserve scroll and selection after a bulk action completes.
- **Don't** put more than 3 inline buttons per row. Use the `⋯` menu.
- **Don't** use color alone for status cells.

## Related

[Detail page](../detail-page/index.md) · [Create wizard](../create-wizard/index.md) · [States](../states/index.md) · [App shell](../app-shell/index.md)
