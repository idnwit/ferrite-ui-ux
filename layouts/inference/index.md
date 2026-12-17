# Inference endpoint

Domain page for a model-serving endpoint: request and token rates, TTFT, queue depth, per-model throughput, latency histogram with SLO marker, a request trace waterfall and replicas. Ported from `_source/components/PageInference`.

- **Category:** Layout · Domain page
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `ferrite.css` (domain components) + `ferrite.css` (`[hidden]` guard, body reset) · **JS:** `ferrite.js` + a page script (inspector drawer, range relabel, confirm dialogs, live tick)

## When to use

- As a pattern for a resource overview in this domain: copy the composition, swap the data.
- **Not** as a generic dashboard; for cross-domain overviews use [Dashboard](../dashboard/index.md).

## Regions

```
inference / prod-apse1
Endpoint chat-v2 [healthy]                    [15m 1h 6h 24h] [Rollback] [Scale out]
[ Requests | Output tokens | TTFT p50/p99 | Queue depth | Error rate ]
[WARN replica-3 KV cache 94 % — preempting requests · autoscaler note   Drain replica-3]
[ Output tokens/s by model ][ TTFT distribution with p50 / p99 markers ]
[ Slowest request · last 5m — waterfall: gateway, queue, prefill, decode ]
[ Replicas — GPU, status, req/s, KV cache meter, p99 ]
```

All domain pages follow the same skeleton as the [App shell](../app-shell/index.md): crumbs → title + status → toolbar (range, secondary, primary) → stats → one alert if something is wrong → 2-column visual panels → full-width detail tables.

## Information hierarchy

Throughput and latency SLO numbers first, then the capacity warning with its remediation, then distribution (is the tail over SLO), then one concrete slow request explaining where time goes, then replica-level detail.

## Interaction flow

- **Time range** (15m/1h/6h/24h) dims all panels briefly, then relabels panel meta and stat deltas (`/ 1h` → `/ 6h`). In production the server re-renders each panel for the new range.
- **Inspect anything:** click or press Enter on a topology node, port, heat cell, histogram bar, GPU tile or table row to open the inspector [Drawer](../../components/drawer/index.md) with its fields. Hover/focus shows the tooltip first.
- **Live:** the first stat ticks every 2.5 s (disabled under `prefers-reduced-motion`).
- **Nav** items are inert in the reference and toast the destination.
- **Drain replica-3** and **Rollback** open a confirm dialog stating traffic impact and timing.
- **Scale out** shows busy then reports the new replica count and warm-up ETA.
- Histogram bars over SLO are amber/red and focusable; the inspector shows bucket and count.

## Components used

[Chart](../../components/chart/index.md) · [Bars](../../components/bars/index.md) · [Waterfall](../../components/waterfall/index.md) · [Meter](../../components/meter/index.md) · [Stat](../../components/stat/index.md) · [Alert](../../components/alert/index.md) · [Table](../../components/table/index.md) · [Drawer](../../components/drawer/index.md) · [Segmented](../../components/segmented/index.md) · [Toast](../../components/toast/index.md)

## States

- **Loading:** stats and each panel skeleton separately; topology/heat grids show their frame with grey cells.
- **Degraded:** status badge next to the title changes word and color; one alert explains cause and automatic response.
- **No data for a cell / metric:** `—` in text, outlined (not filled) cells in grids.
- **Error loading a panel:** message and Retry inside that panel only. See [States](../states/index.md).

## UX rules

1. **Show p50 and p99 together** (`112 / 318 ms`); averages hide tail latency.
2. **SLO is a marker on the distribution**, and bars beyond it change tone.
3. **One real trace beats a chart** for explaining latency; show the slowest recent request as a waterfall.
4. **Warnings carry the automatic response** ("Autoscaler adds 1 replica in 3 min") so users know whether to act.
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
  <div class="fe-panel__body" hx-get="/inference/panel?range=1h" hx-trigger="load, every 15s">…server-rendered SVG / grid…</div>
</section>
```

The full composition is in [index.html](index.html); every block inside `<main>` is copy-pasteable.

## Tokens

`--series-1..3` (models, span kinds), `--warn`/`--err` (over-SLO bars), `--line-control` (queue spans), `--ok/--warn/--err` (KV meters).

## Do / Don't

- **Do** put the incident alert above the charts, with a button that jumps to the failing thing.
- **Do** keep units next to every number.
- **Don't** add more than one alert at a time; summarize ("3 alerts") and link to the alerts page.

## Related

[App shell](../app-shell/index.md) · [Dashboard](../dashboard/index.md) · [Detail page](../detail-page/index.md) · [network](../network/index.md) · [p2p](../p2p/index.md) · [training](../training/index.md)
