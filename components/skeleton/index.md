# Skeleton

Grey placeholder blocks in the shape of the content that is loading.

- **Category:** Feedback
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-skel`, `.fe-skel--text|num|block` · **JS:** none

## When to use

- First load of a table, panel or drawer body when the layout is known.
- **Not** for refreshes of data already on screen. Keep the data and show a small [Spinner](../spinner/index.md).
- **Not** for loads under ~300 ms. Render nothing extra; a flash of skeleton is worse than a short wait.

## Anatomy

Real frame (panel header, column titles) + `fe-skel` bars at the size of the expected values: `--text` 60% width, `--num` 48px right-aligned, `--block` 120px for charts.

## Variants

| Class | Use for |
|---|---|
| `fe-skel--text` | Names, labels. |
| `fe-skel--num` | Numeric cells, right-aligned like the real numbers. |
| `fe-skel--block` | Chart or map area. |

## States

| State | Behavior |
|---|---|
| Loading | Container `aria-busy="true"`; bars pulse (opacity, 1.4 s linear). |
| Resolved | Rows swap in place, same row height, so nothing shifts. |
| Failed | Replace with [Empty state](../empty-state/index.md) error variant. |
| Reduced motion | No pulse. |

## UX rules

1. **Match the real layout.** Same columns, same row height, same alignment. The swap should not move anything.
2. **Real labels stay real.** Panel titles and column headers render immediately; only values are placeholders.
3. **5 rows is enough.** Don't fill the screen with skeleton rows.
4. **Time out into an error.** If data doesn't arrive (e.g. 10 s), show the error state with Retry.

## Accessibility

- Set `aria-busy="true"` on the loading container and remove it when done.
- Skeleton bars are empty spans; screen readers skip them.

## Markup

```html
<div class="fe-table-wrap" aria-busy="true" hx-get="/nodes/table" hx-trigger="load" hx-swap="outerHTML">
  <table class="fe-table"><thead><tr><th>Node</th><th>Status</th><th>CPU</th></tr></thead>
    <tbody><tr><td><span class="fe-skel fe-skel--text"></span></td><td><span class="fe-skel" style="width:72px"></span></td>
               <td><span class="fe-skel fe-skel--num"></span></td></tr></tbody></table>
</div>
```

## Tokens

`--surface-raised` (bar), `--radius-sm`.

## Do / Don't

- **Do:** Keep headers real.
- **Do:** Match row height.
- **Don't:** Skeleton a refresh.
- **Don't:** Use shimmer gradients.

## Related

[Spinner](../spinner/index.md) · [Empty state](../empty-state/index.md) · [Table](../table/index.md)
