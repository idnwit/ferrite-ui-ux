# Spark

An 80×20 inline trend line for table cells and stats: a 1.5px ink-faint line with a dot at the current value.

- **Category:** Visualization
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-spark` · **JS:** none

## When to use

- Direction of a metric beside its exact value: per-interface throughput in a table, a stat tile.
- **Not** when the user needs to read values or compare times. Use [Chart](../chart/index.md).

## Anatomy

`<svg class="fe-spark" viewBox="0 0 80 20">` → one `polyline` (normalised to min–max of the window) → one `circle` r=2.5 at the last point.

## Variants

| Markup | Meaning |
|---|---|
| default | Accent end dot. Value is normal. |
| `data-level="warn"` | Current value crossed the warn threshold. |
| `data-level="err"` | Current value crossed the error threshold. |

## States

| State | Behavior |
|---|---|
| Live update | Shift the window, redraw. No animation. |
| No data | Render "—" instead of the svg. Don't draw a flat line. |
| Paused | The toolbar says "paused". Values stop moving so the operator can read them. |

## UX rules

1. **Trend only.** No axes, no tooltip. The exact number sits in the next column with its unit.
2. **Same window for the whole column**, stated in the header ("Last 1h"). Mixed windows make rows incomparable.
3. **Colour only the dot**, and only when the current value crosses a threshold. Pair it with a status word in the row.
4. **Each spark is scaled to its own min–max.** Say so in docs: it shows shape, not magnitude. Compare magnitudes in the value column.
5. **Live tables need a pause.** Moving numbers can't be read or copied.

## Accessibility

- Sparks are `aria-hidden="true"`. The meaning is carried by the value and status cells.

## Markup

```html
<td class="num">18.2 Gbps</td>
<td><svg class="fe-spark" data-level="warn" viewBox="0 0 80 20" aria-hidden="true">
  <polyline points="2,8.1 5.3,7.1 … 78,11.1"/><circle cx="78" cy="11.1" r="2.5"/>
</svg></td>
```

## Tokens

`--ink-faint` (line), `--accent` / `--warn` / `--err` (end dot).

## Do / Don't

- **Do:** Label the window in the column header.
- **Do:** Keep the value column next to the spark.
- **Don't:** Colour the whole line.
- **Don't:** Use a sparkline when the user needs to read numbers.

## Related

[Chart](../chart/index.md) · [Stat](../stat/index.md) · [Table](../table/index.md)
