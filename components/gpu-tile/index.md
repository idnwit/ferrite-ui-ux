# GPU tile

Summary tile for one GPU: index, model, big util %, util bar, and three facts (memory, temperature, power).

- **Category:** Visualization
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-gpus`, `.fe-gpu` · `ferrite.css` → clickable/selected tile, `.fe-inspect` · **JS:** none to render

## When to use

- The GPUs of one node (typically 8) on a node detail page or a training job page.
- **Not** for a whole cluster. Use [Heatgrid](../heatgrid/index.md) (node × GPU) and link into tiles.

## Anatomy

`.fe-gpus` (auto-fill grid, min 180px) → `.fe-gpu` → `__head` (`__id` · `__model` or a status) → `__util` (20px mono + unit) → `__bar[data-kind="util"] > i` (`--v`) → `__facts`: three `<span><b>value</b>unit</span>`.

## Variants

| Attribute | Meaning |
|---|---|
| `data-state="warn"` on tile | Thermal throttling, rising correctable ECC, memory full. |
| `data-state="err"` on tile | XID error, fell off the bus, 0% util inside a running job. |
| `b[data-level="warn\|err"]` | A single fact over threshold (temp ≥ 80 °C warn, ≥ 88 °C err). |

## States

| State | Behavior |
|---|---|
| Live | Values update in place every 2–5 s; bar width transitions 120ms linear (none with reduced motion). |
| Selected | `aria-pressed="true"`, accent border; inspector shows process, clocks, ECC, actions. |
| Error | err border + soft fill, the head replaces the model with "XID 79"; inspector explains the impact on the job. |
| Paused | Toolbar says "paused". |

## UX rules

1. **Util is the headline**, everything else supports it. A 0% GPU in a running job is an error, not idle.
2. **Mark the fact, not just the tile.** Colour the specific value that crossed a threshold so the cause is visible.
3. **State has a word** in the head ("hot", "XID 79"), never colour only.
4. **Say the blast radius.** The error inspector names the job and ranks affected.
5. **One node only.** Eight tiles fit a row; 512 do not.
6. **Don't move under the cursor.** Live updates skip while a tile has focus; offer Pause.

## Accessibility

- The util bar is `role="meter"` with `aria-valuenow/min/max`.
- Clickable tiles: `role="button" tabindex="0"` with an `aria-label` including util and errors.

## Markup

```html
<div class="fe-gpus" hx-get="/nodes/hn-dc1-07/gpus" hx-trigger="every 5s" hx-swap="outerHTML">
  <div class="fe-gpu" data-state="warn" tabindex="0" role="button" hx-get="/nodes/hn-dc1-07/gpus/2" hx-target="#gpu-detail">
    <div class="fe-gpu__head"><span class="fe-gpu__id">GPU2</span><span class="fe-gpu__model">H100 SXM</span></div>
    <div class="fe-gpu__util">94<small>% util</small></div>
    <div class="fe-gpu__bar" data-kind="util" role="meter" aria-valuenow="94" aria-valuemin="0" aria-valuemax="100" aria-label="Util"><i style="--v:94%"></i></div>
    <div class="fe-gpu__facts"><span><b>79/80</b>GiB</span><span><b data-level="warn">83°C</b>temp</span><span><b>701W</b>power</span></div>
  </div>
</div>
```

## Tokens

`--surface`, `--line`, `--warn`, `--err` / `--err-soft`, `--heat-4` (util bar), `--surface-raised` (bar track), `--accent` (selected), `--font-mono`, `--radius-md`.

## Do / Don't

- **Do:** Treat 0% during a job as an error.
- **Do:** Show the unit with each fact.
- **Don't:** Use tiles for a whole cluster.
- **Don't:** Colour the util number by value.

## Related

[Heatgrid](../heatgrid/index.md) · [Meter](../meter/index.md) · [Pipeline](../pipeline/index.md) · [Stat](../stat/index.md)
