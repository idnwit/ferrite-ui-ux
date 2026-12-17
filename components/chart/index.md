# Chart

Line chart rendered as SVG markup with a CSS-only hover layer: a vertical crosshair and a tooltip that lists every series at that x.

- **Category:** Visualization
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-chart`, `.fe-legend` · `ferrite.css` → `.fe-legend i.dash` · **JS:** none for hover; the page script only shows how a server would build the SVG

## When to use

- A metric over time where the user needs to read values: throughput, latency, queue depth.
- Up to 4 series that share one unit.
- **Not** for a trend in a table cell. Use [Spark](../spark/index.md). Not for distributions. Use [Bars](../bars/index.md). Not for many entities × time. Use [Heatgrid](../heatgrid/index.md).

## Anatomy

| Element | Class |
|---|---|
| Horizontal grid / baseline | `line.grid` / `line.base` |
| Axis labels | `text.tick` (mono 10px, ink-faint) |
| Series line n (1–4) | `polyline.ln.sN`, 2px |
| Area under series 1 | `polygon.area.s1`, 10% opacity |
| End point + last value | `circle.end.sN` (r=4, 2px surface stroke) + `text.lbl-strong` |
| Threshold (capacity, SLO) | `line.limit` + `text.limit-lbl` (err, dashed) |
| Hover column per x | `g.hit > rect.zone + line.xh + g.tip` |

Put a `.fe-legend` above the SVG whenever there are 2+ series, and a time-range [Segmented](../segmented/index.md) control in the panel head.

## Variants

| Variant | Use for |
|---|---|
| Full (720×220) | Main chart of a panel. |
| Small multiple (420×160) | Related metrics with different units side by side. |
| With limit | Capacity or SLO line. The label states the value and unit. |

## States

| State | Behavior |
|---|---|
| Hover / focus x | Crosshair + tooltip with time and all visible series values with units. |
| Range change | Replace the SVG (`hx-get` with `?range=6h`). Keep the panel size. Update the meta ("last 6h · 36 points"). |
| Series hidden | Legend item `aria-pressed="false"`, dimmed. The remaining series keep their colours. The last visible series can't be hidden. |
| Loading | Skeleton block of the same height. |
| No data | Draw the axes, and say "no samples in the last 1h" in the plot. Never draw a flat 0 line. |
| Gaps | Break the line (separate polylines). Don't interpolate across missing samples. |

## UX rules

1. **Colour follows the entity, not the rank.** Series colours come in fixed order `--series-1` → `--series-4` and stay with their entity when others are filtered out.
2. **Max 4 series, one y-axis.** More series: group into "other" or split into small multiples. Different units: two charts.
3. **Text is ink, never series colour.** Ticks, labels and legend use `--ink-*` for contrast. The end label shows the current value, so the user doesn't need to hover.
4. **Label limits with value and unit** ("link capacity 280 Gbps"). A dashed red line without a label is noise.
5. **Time range is explicit.** The head shows the range and resolution. Ranges are presets (15m, 1h, 6h, 24h); the server picks the step.
6. **No animation on update.** Swapping the SVG is instant; motion on refresh makes operators think values changed more than they did.
7. **In light theme, series-2 and series-4 are below 3:1 on surface**, so the legend and end labels are required.

## Accessibility

- `<svg role="img" aria-label="Uplink throughput, last 1h">`. Offer the raw data as a table or CSV export for screen-reader users.
- Legend toggles are buttons with `aria-pressed`.
- The range control is a `role="group"` with `aria-label`.

## Markup

```html
<section class="fe-panel">
  <div class="fe-panel__head">
    <h2 class="fe-panel__title">Uplink throughput</h2>
    <div class="fe-seg" role="group" aria-label="Time range"
         hx-get="/charts/uplink" hx-target="next .fe-chart" hx-swap="outerHTML" hx-vals='js:{range: event.target.value}'>
      <button aria-pressed="true" value="1h">1h</button><button aria-pressed="false" value="6h">6h</button>
    </div>
  </div>
  <div class="fe-panel__body">
    <div class="fe-chart" hx-get="/charts/uplink?range=1h" hx-trigger="every 10s" hx-swap="outerHTML">
      <div class="fe-legend"><span><i class="s1"></i>rx · inbound</span><span><i class="s2"></i>tx · outbound</span></div>
      <svg viewBox="0 0 720 220" role="img" aria-label="Uplink throughput">…server-rendered…</svg>
    </div>
  </div>
</section>
```

## Tokens

`--series-1..4`, `--line` (grid), `--line-strong` (baseline), `--ink-faint` (ticks), `--ink` / `--ink-muted` (labels), `--err` (limit), `--surface-raised` (tooltip), `--font-mono`.

## Do / Don't

- **Do:** Show the last value at the line end.
- **Do:** Split units into small multiples.
- **Don't:** Add a second y-axis.
- **Don't:** Use gradients, smoothing splines or animated transitions.
- **Don't:** Colour axis text with series colours.

## Related

[Spark](../spark/index.md) · [Bars](../bars/index.md) · [Heatgrid](../heatgrid/index.md) · [Segmented](../segmented/index.md) · [Panel](../panel/index.md)
