# Bars

Column chart for distributions: latency or TTFT histograms, batch sizes, request sizes. Columns are at most 24px wide with a 4px top radius and 2px gaps.

- **Category:** Visualization
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-bars`, `.fe-bar` · `ferrite.css` → selected ring · **JS:** none for hover tooltips

## When to use

- How values are distributed: "how many requests took 300–320 ms".
- Counts per category with fewer than ~30 buckets.
- **Not** for time series. Use [Chart](../chart/index.md). Not for two dimensions. Use [Heatgrid](../heatgrid/index.md).

## Anatomy

`.fe-bars` → `.fe-bars__plot` (height via `--h`) holding `span.fe-bar` (height via `--v`, % of the tallest bar) → optional `.fe-bars__marker` (`left: %`) for p50/p99 → `.fe-bars__axis` labels. Pair with a [legend](../chart/index.md) when tones are used.

## Variants

| Attribute | Use for |
|---|---|
| default | series-1 |
| `data-tone="warn"` / `"err"` | Buckets beyond the SLO. Name the threshold in the legend. |
| `data-tone="muted"` | Comparison data (yesterday, baseline). |

## States

| State | Behavior |
|---|---|
| Hover / focus | Brightened bar + CSS tooltip from `data-tip` ("300–320 ms\n3 k req"). |
| Selected | `aria-pressed="true"`, accent ring. The detail panel below lists samples. |
| Empty | Axis + "no requests in the last 1h". |

## UX rules

1. **Markers carry name and value** ("p99 318 ms"). Users read percentiles, not bar shapes.
2. **No numbers on every bar.** Values live in the tooltip and the inspector. Labels on each bar become a wall of digits.
3. **Tone by threshold, not by height.** Only buckets past an SLO get warn/err, and the legend names the threshold.
4. **Narrow bars.** Bars max 24px; don't stretch them to fill space. Width implies nothing.
5. **Click to drill in.** A bucket leads to sample requests or traces, which is the question the user actually has.

## Accessibility

- Each bar has `tabindex="0"`, `role="button"` when clickable, and an `aria-label` that matches the tooltip.
- Enter/Space selects a bar.

## Markup

```html
<div class="fe-bars">
  <div class="fe-bars__plot" style="--h:140px">
    <span class="fe-bar" style="--v:46%" tabindex="0" data-tip="60–80 ms&#10;74 k req" aria-label="60–80 ms, 74 k req"
          hx-get="/ttft/samples?lo=60&hi=80" hx-target="#samples"></span>
    <span class="fe-bar" data-tone="warn" style="--v:2%" tabindex="0" data-tip="300–320 ms&#10;3 k req" aria-label="300–320 ms, 3 k req"></span>
    <span class="fe-bars__marker" style="left:78%"><span>p99 318 ms</span></span>
  </div>
  <div class="fe-bars__axis"><span>0 ms</span><span>200</span><span>400 ms</span></div>
</div>
```

## Tokens

`--series-1`, `--warn`, `--err`, `--line-strong` (baseline, muted), `--ink-faint` (axis, markers), `--surface-raised` (tooltip), `--accent` (selected).

## Do / Don't

- **Do:** Mark p50 and p99.
- **Do:** Link a bucket to example requests.
- **Don't:** Add a second y-axis.
- **Don't:** Make bars fill the whole width.

## Related

[Chart](../chart/index.md) · [Heatgrid](../heatgrid/index.md) · [Waterfall](../waterfall/index.md)
