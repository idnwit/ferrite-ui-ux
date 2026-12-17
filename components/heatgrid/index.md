# Heatgrid

A grid of shaded cells for two-dimensional data: GPU × node, port × switch, k-bucket × time. Uses a single-hue sequential scale `--heat-0` → `--heat-4`.

- **Category:** Visualization
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-heat` · `ferrite.css` → selected ring, `.fe-inspect` · **JS:** none for tooltips

## When to use

- Many entities × one metric where the pattern matters more than exact values: a whole cluster's GPUs, a fleet's hourly error rate.
- Over ~40 nodes where a [Topology](../topology/index.md) graph or per-GPU [tiles](../gpu-tile/index.md) stop fitting.
- **Not** for status (ok/err). Status needs words; use a table with [status](../badge/index.md). Not for one series over time. Use [Chart](../chart/index.md).

## Anatomy

`.fe-heat__grid` (`--cols`) → empty corner + `.fe-heat__collbl`s → per row `.fe-heat__rowlbl` + `.fe-heat__cell`s → `.fe-heat__scale` legend (always).

| Cell attribute | Meaning |
|---|---|
| `data-v="0"`…`"4"` | Level computed by the server: 0 ≈ 0%, 1 < 25%, 2 < 50%, 3 < 75%, 4 ≥ 75%. |
| `data-v="x"` | No data / error. Empty cell with an `--err` outline. |
| `data-tip` | Hover/focus tooltip, `\n` for a line break. |

## Variants

Metric switch (util / mem / temp) via [Segmented](../segmented/index.md): the grid is re-rendered with new levels, the scale endpoints change with units.

## States

| State | Behavior |
|---|---|
| Hover / focus | 1px ink ring + tooltip with entity and value with unit. |
| Selected | `aria-pressed="true"`, 2px accent ring; inspector shows the details. Selection survives live updates. |
| No data | `data-v="x"`; the inspector says what stopped reporting. |
| Live | Redraw every few seconds; pause while a cell has focus so it doesn't jump under the keyboard. |

## UX rules

1. **One hue, light to dark.** Never a rainbow, never status colours for magnitude: red would read as broken.
2. **No data is not zero.** Missing cells are outlined in err and say why. A dark-empty cell for a dead exporter hides an incident.
3. **Always show the scale** with units at both ends.
4. **Row and column labels are machine names**, mono, in physical or sorted order. Sorting changes the pattern; keep it stable between refreshes.
5. **Hover tells, click inspects.** Tooltip = exact value; click = details and actions for that entity.
6. **Give live grids a pause.**

## Accessibility

- Each cell: `tabindex="0"`, `aria-label` = tooltip text, `role="button"` when clickable.
- The scale gives text endpoints so the level is not colour-only; the inspector shows exact numbers.

## Markup

```html
<div class="fe-heat">
  <div class="fe-heat__grid" style="--cols:8">
    <span></span><span class="fe-heat__collbl">0</span>…
    <span class="fe-heat__rowlbl">gpu-node-01</span>
    <span class="fe-heat__cell" data-v="4" tabindex="0" role="button"
          data-tip="gpu-node-01 · GPU0&#10;94 % util" aria-label="gpu-node-01 · GPU0, 94 % util"
          hx-get="/gpus/gpu-node-01/0" hx-target="#inspect"></span>
  </div>
  <div class="fe-heat__scale"><span>0%</span><i></i><i></i><i></i><i></i><i></i><span>100%</span></div>
</div>
```

## Tokens

`--heat-0..4`, `--err` (no data), `--ink` (hover ring), `--accent` (selected), `--ink-muted` / `--ink-faint` (labels), `--radius-sm`.

## Do / Don't

- **Do:** Keep row order stable across refreshes.
- **Do:** Distinguish no-data from zero.
- **Don't:** Use red/green for magnitude.
- **Don't:** Omit the scale.

## Related

[GPU tile](../gpu-tile/index.md) · [Ports](../ports/index.md) · [Chart](../chart/index.md) · [Bars](../bars/index.md)
