# Network fabric

Domain page for a datacenter fabric: throughput and drops, spine-leaf topology, a switch port grid and BGP neighbors. Ported from `_source/components/PageNetwork`.

- **Category:** Layout · Domain page
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `ferrite.css` (domain components) + `ferrite.css` (`[hidden]` guard, body reset) · **JS:** `ferrite.js` + a page script (inspector drawer, range relabel, confirm dialogs, live tick)

## When to use

- As a pattern for a resource overview in this domain: copy the composition, swap the data.
- **Not** as a generic dashboard; for cross-domain overviews use [Dashboard](../dashboard/index.md).

## Regions

```
network / hn-dc1
Fabric hn-dc1 [2 alerts]                      [15m 1h 6h 24h] [Export] [Push config]
[ Throughput | Packets | Drops | BGP sessions | P99 RTT east-west ]
[ERR leaf-b2 ↔ spine-02 link down · Eth1/49 lost optical signal …   View port]
[ Traffic · fabric aggregate (rx/tx vs capacity) ][ Topology (spine/leaf, LLDP) ]
[ leaf-a1 · ports  — 48-port grid, up / err / hot / down                      ]
[ BGP neighbors — table with state, prefixes, uptime, flaps                    ]
```

All domain pages follow the same skeleton as the [App shell](../app-shell/index.md): crumbs → title + status → toolbar (range, secondary, primary) → stats → one alert if something is wrong → 2-column visual panels → full-width detail tables.

## Information hierarchy

Throughput and drops first (is traffic flowing, is it being lost), then the incident alert with a direct jump to the failing port, then trend (traffic vs capacity line) and shape (topology with busy/down links), then per-port and per-session detail.

## Interaction flow

- **Time range** (15m/1h/6h/24h) dims all panels briefly, then relabels panel meta and stat deltas (`/ 1h` → `/ 6h`). In production the server re-renders each panel for the new range.
- **Inspect anything:** click or press Enter on a topology node, port, heat cell, histogram bar, GPU tile or table row to open the inspector [Drawer](../../components/drawer/index.md) with its fields. Hover/focus shows the tooltip first.
- **Live:** the first stat ticks every 2.5 s (disabled under `prefers-reduced-motion`).
- **Nav** items are inert in the reference and toast the destination.
- **View port** in the alert scrolls to port 49 and opens it in the inspector.
- **Push config** opens a confirm dialog naming the 6 switches and the rollout order.
- **Export** shows busy then a toast with file name and size.

## Components used

[Topology](../../components/topology/index.md) · [Ports](../../components/ports/index.md) · [Chart](../../components/chart/index.md) · [Stat](../../components/stat/index.md) · [Alert](../../components/alert/index.md) · [Table](../../components/table/index.md) · [Spark](../../components/spark/index.md) · [Drawer](../../components/drawer/index.md) · [Segmented](../../components/segmented/index.md) · [Toast](../../components/toast/index.md)

## States

- **Loading:** stats and each panel skeleton separately; topology/heat grids show their frame with grey cells.
- **Degraded:** status badge next to the title changes word and color; one alert explains cause and automatic response.
- **No data for a cell / metric:** `—` in text, outlined (not filled) cells in grids.
- **Error loading a panel:** message and Retry inside that panel only. See [States](../states/index.md).

## UX rules

1. **Links carry state in both color and pattern:** busy = amber solid, down = red dashed. Users with color-vision deficiency still see the dashed link.
2. **Ports show speed inside the cell** (`25G`) and state via border + tooltip text ("CRC 1.2k/s", "92% util").
3. **Capacity is a dashed limit line** on the traffic chart, labelled with its value.
4. **The alert names both ends of a failed link** and what the fabric did about it (ECMP moved traffic).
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
  <div class="fe-panel__body" hx-get="/network/panel?range=1h" hx-trigger="load, every 15s">…server-rendered SVG / grid…</div>
</section>
```

The full composition is in [index.html](index.html); every block inside `<main>` is copy-pasteable.

## Tokens

`--series-1/2` (rx/tx), `--warn` (busy link, hot port), `--err` (down link, error port), `--ok-soft` (up port), `--line-strong` (idle link).

## Do / Don't

- **Do** put the incident alert above the charts, with a button that jumps to the failing thing.
- **Do** keep units next to every number.
- **Don't** add more than one alert at a time; summarize ("3 alerts") and link to the alerts page.

## Related

[App shell](../app-shell/index.md) · [Dashboard](../dashboard/index.md) · [Detail page](../detail-page/index.md) · [p2p](../p2p/index.md) · [inference](../inference/index.md) · [training](../training/index.md)
