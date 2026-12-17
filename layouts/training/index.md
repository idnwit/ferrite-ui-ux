# Training run

Domain page for a distributed training run: pipeline stages, step/loss/throughput/MFU/ETA, loss curves, a GPU utilization heat grid, per-GPU tiles and the run log. Ported from `_source/components/PageTraining`.

- **Category:** Layout · Domain page
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `ferrite.css` (domain components) + `ferrite.css` (`[hidden]` guard, body reset) · **JS:** `ferrite.js` + a page script (inspector drawer, range relabel, confirm dialogs, live tick)

## When to use

- As a pattern for a resource overview in this domain: copy the composition, swap the data.
- **Not** as a generic dashboard; for cross-domain overviews use [Dashboard](../dashboard/index.md).

## Regions

```
training / runs
llama-ft-70b-r42 [● training]               [15m 1h 6h 24h] [Checkpoint now] [Stop run]
[ Data prep ✓ | Tokenize ✓ | Train ● step 18 400 / 50 000 | Eval | Export ]
[ Step | Train loss | Throughput | MFU | ETA ]
[ERR node-05 GPU3 Xid 79 — node-05 removed from job · resumed from ckpt   Cordon node-05]
[ Loss (train / eval) ][ GPU utilization · 8 × 8 H100 heat grid ]
[ node-07 · GPUs — tiles: util, mem, temp, power ]
[ Run log ]
```

All domain pages follow the same skeleton as the [App shell](../app-shell/index.md): crumbs → title + status → toolbar (range, secondary, primary) → stats → one alert if something is wrong → 2-column visual panels → full-width detail tables.

## Information hierarchy

Where the run is in its pipeline, then progress and efficiency numbers, then the incident and what the scheduler already did, then convergence (loss) and hardware health (heat grid, GPU tiles), then the raw log.

## Interaction flow

- **Time range** (15m/1h/6h/24h) dims all panels briefly, then relabels panel meta and stat deltas (`/ 1h` → `/ 6h`). In production the server re-renders each panel for the new range.
- **Inspect anything:** click or press Enter on a topology node, port, heat cell, histogram bar, GPU tile or table row to open the inspector [Drawer](../../components/drawer/index.md) with its fields. Hover/focus shows the tooltip first.
- **Live:** the first stat ticks every 2.5 s (disabled under `prefers-reduced-motion`).
- **Nav** items are inert in the reference and toast the destination.
- **Checkpoint now** shows busy then the saved step, path, size and duration.
- **Stop run** requires typing the run name; the dialog states how many steps are lost since the last checkpoint.
- **Cordon node-05** shows busy and confirms with a toast.
- Heat cells and GPU tiles open the inspector with util, memory, temperature and power.

## Components used

[Pipeline](../../components/pipeline/index.md) · [Stat](../../components/stat/index.md) · [Alert](../../components/alert/index.md) · [Chart](../../components/chart/index.md) · [Heatgrid](../../components/heatgrid/index.md) · [GPU tile](../../components/gpu-tile/index.md) · [Log](../../components/log/index.md) · [Dialog](../../components/dialog/index.md) · [Drawer](../../components/drawer/index.md) · [Segmented](../../components/segmented/index.md) · [Toast](../../components/toast/index.md)

## States

- **Loading:** stats and each panel skeleton separately; topology/heat grids show their frame with grey cells.
- **Degraded:** status badge next to the title changes word and color; one alert explains cause and automatic response.
- **No data for a cell / metric:** `—` in text, outlined (not filled) cells in grids.
- **Error loading a panel:** message and Retry inside that panel only. See [States](../states/index.md).

## UX rules

1. **Pipeline stage state uses dot + background + word**; the running stage pulses (static under reduced motion).
2. **Losses go on the same axes** (train and eval) so divergence is visible.
3. **Dead GPUs are outlined in red, not filled grey,** in the heat grid; "no data" and "0 %" must look different.
4. **Stopping a run states the cost in steps and minutes** since the last checkpoint and requires typing the run name.
5. **Every visual has a text equivalent** (tooltip, `aria-label`, or the inspector) so values can be read exactly and copied.
6. **Destructive or fleet-wide actions confirm with the blast radius in numbers.**

## Responsive

Two-column panel rows stack below 900px. Port and heat grids keep their column count and scroll horizontally inside the panel rather than reflowing (position carries meaning).

## Accessibility

- Topology nodes, ports, cells and bars are focusable (`tabindex="0"`, `role="button"`) and open the inspector with Enter/Space.
- Charts are `role="img"` with series named in `aria-label`.
- Status always pairs color with a word.

## Markup

```html
<section class="fe-panel">
  <header class="fe-panel__head"><h2 class="fe-panel__title">…</h2><span class="fe-panel__meta">1h</span></header>
  <div class="fe-panel__body" hx-get="/training/panel?range=1h" hx-trigger="load, every 15s">…server-rendered SVG / grid…</div>
</section>
```

The full composition is in [index.html](index.html); every block inside `<main>` is copy-pasteable.

## Tokens

`--heat-0..4` (utilization), `--info`/`--info-soft` (running stage), `--err` (failed GPU), `--series-1/2` (train/eval).

## Do / Don't

- **Do** put the incident alert above the charts, with a button that jumps to the failing thing.
- **Do** keep units next to every number.
- **Don't** add more than one alert at a time; summarize ("3 alerts") and link to the alerts page.

## Related

[App shell](../app-shell/index.md) · [Dashboard](../dashboard/index.md) · [Detail page](../detail-page/index.md) · [network](../network/index.md) · [p2p](../p2p/index.md) · [inference](../inference/index.md)
