# Meter

A bar for a bounded quantity (used / capacity) colored by threshold.

- **Category:** Data display
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-meter` · **JS:** none

## When to use

- Capacity: CPU cores, memory, disk, quota.
- **Not** for unbounded rates (use [Stat](../stat/index.md)) or task progress (use a progress bar with ETA).

## Anatomy

`label ········ used / total unit · pct%` over a 6px track with fill.

## Variants

| Level | Threshold (default) |
|---|---|
| `data-level="ok"` | < 75% |
| `data-level="warn"` | ≥ 75% |
| `data-level="err"` | ≥ 90% |
| no level | neutral, non-health quantities |

## States

Missing source: empty track and "— / 80 GiB". Thresholds are computed on the server and set via `data-level`.

## UX rules

1. **Print the numbers.** The bar is for glance; the text "51.2 / 64 GiB · 80%" is the fact.
2. **Thresholds, not gradients.** Three discrete levels the operator can learn.
3. **Pair critical with a word** (badge "critical") where the meter is the main signal.
4. **Thresholds are per resource.** Disk at 85% may be fine; memory at 85% may not. Document them.

## Accessibility

- `role="meter"` with `aria-valuenow/min/max` and `aria-label`.

## Markup

```html
<div class="fe-meter" data-level="warn" role="meter" aria-label="memory hn-edge-01" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100">
  <div class="fe-meter__row"><span>memory</span><span>51.2 / 64 GiB · 80%</span></div>
  <div class="fe-meter__track"><div class="fe-meter__fill" style="--value:80%"></div></div>
</div>
```

## Tokens

`--ok`, `--warn`, `--err`, `--surface-raised` (track), `--line`, `--radius-sm`.

## Do / Don't

- **Do:** Show used, total, unit and percent.
- **Don't:** Show 0% when the value is unknown.

## Related

[Stat](../stat/index.md) · [Key-value](../key-value/index.md)
