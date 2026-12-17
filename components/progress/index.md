# Progress

Thin bar for an operation with measurable progress (upload, rollout) or an unknown-length task.

- **Category:** Feedback
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-progress`, `.fe-progress__track|fill`, `[data-state="indeterminate"]`, `[data-level="ok|err"]` (+ `.fe-progress__row` in `ferrite.css`) · **JS:** none; set `--value` on the fill

## When to use

- Upload, download, snapshot, migration: known total.
- Rollouts across N nodes.
- Unknown-length step longer than ~2 s (indeterminate).
- **Not** for a quantity that isn't a task (CPU 72 %). Use a [Meter](../meter/index.md).

## Anatomy

Row (label left, mono numbers right) → 4px track with fill → optional error help line below.

## Variants

| Variant | Markup |
|---|---|
| Determinate | `style="--value:42%"` on the fill + `aria-valuenow` |
| Indeterminate | `data-state="indeterminate"` |
| Done | `data-level="ok"`, label ends with "done" |
| Failed | `data-level="err"`, label "failed at 31 / 48" + `.fe-help--err` cause |

## States

| State | Behavior |
|---|---|
| Running | Fill animates width 120ms linear; label updates bytes, percent, time left. |
| Cancelled | Bar resets, label "cancelled". |
| Failed | Bar stops where it failed and turns err; Resume continues from there. |
| Done | ok bar, then a toast with the total. |

## UX rules

1. **Numbers in the label.** "512 MiB / 1.2 GiB · 42 % · 18 s left" or "12 / 48 nodes". The bar alone is not precise.
2. **Stop where it failed.** Don't reset to 0 on error; the position tells the user how far it got.
3. **Say the cause and the leftover.** "fra-02-31: image pull timeout. 17 nodes still on v2.14.0."
4. **Cancel is always available** while running; Resume after failure.
5. **Indeterminate only when you truly don't know.** Switch to determinate as soon as a total is known.

## Accessibility

- `role="progressbar"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-label`; omit `aria-valuenow` when indeterminate.
- Completion and failure are also announced by a toast.

## Markup

```html
<div class="fe-progress" role="progressbar" aria-label="Rollout v2.15.0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="25">
  <div class="fe-progress__row"><span>Rollout v2.15.0</span><span class="fe-num">12 / 48 nodes</span></div>
  <div class="fe-progress__track"><div class="fe-progress__fill" style="--value:25%"></div></div>
</div>
```

## Tokens

`--accent` (fill), `--ok`, `--err`, `--surface-raised` (track), `--radius-sm`, `--dur-fast`.

## Do / Don't

- **Do:** Show numbers next to the bar.
- **Do:** Freeze the bar where it failed.
- **Don't:** Fake progress with timers.
- **Don't:** Use progress for resource usage.

## Related

[Meter](../meter/index.md) · [Spinner](../spinner/index.md) · [Toast](../toast/index.md)
