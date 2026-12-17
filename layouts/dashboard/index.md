# Dashboard

An overview page that answers "is everything ok, and if not, where?" in one screen: stat strip, trend chart, firing alerts, distribution, capacity, recent deploys and a top-N table.

- **Category:** Layout · Overview
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `ferrite.css` → `.fe-stats`, `.fe-chart`, `.fe-bars`, `.fe-meter`, `.fe-timeline`, `.fe-table`, `.fe-spark` · **JS:** `ferrite-charts.js` (`FeLayout.lineChart`, `bars`, `spark`) for demo rendering

## When to use

- Landing page of a cluster, project or service.
- **Not** as a place to configure or act on many resources; link out to list and detail pages.

## Regions

```
Overview                       as of 14:05:30 [15m 1h 6h 24h] [● Auto-refresh 10 s]
[ Availability | Requests | P99 | Error budget | Spend ]          ← 5 stats max
[ Traffic chart (2/3)                     ][ Firing alerts (1/3) + Ack ]
[ Latency histogram ][ Capacity meters ][ Deploys timeline ]
[ Top nodes by CPU  (cpu|mem|p99)  table with sparklines ]
```

## Information hierarchy

Top-left is read first. Order panels by how often they change the user's next action:
1. SLO numbers (stats). 2. Trend vs limit (traffic with provisioned line). 3. What needs attention now (alerts, right column, always above the fold). 4. Why (distribution, capacity). 5. Who (top-N).

## Interaction flow

- **Time range** applies to every panel; panel meta updates (`1h · 2m buckets`).
- **Auto-refresh** is a switch, on by default, with the interval in the label. The "as of" timestamp updates on each refresh. Turning it off freezes data.
- **Ack** on an alert removes it with an Undo toast; the count badge and nav count update.
- **Top-N** metric switch re-sorts the table; title follows ("Top nodes by MEM").
- **Hover** chart and bars for exact values (CSS-only tooltips, keyboard-focusable bars).

## Components used

[Stat](../../components/stat/index.md) · [Chart](../../components/chart/index.md) · [Bars](../../components/bars/index.md) · [Meter](../../components/meter/index.md) · [Timeline](../../components/timeline/index.md) · [Table](../../components/table/index.md) · [Spark](../../components/spark/index.md) · [Segmented](../../components/segmented/index.md) · [Switch](../../components/switch/index.md) · [Badge](../../components/badge/index.md) · [Empty state](../../components/empty-state/index.md)

## States

- **Loading:** stats and panels skeleton independently; the page does not wait for the slowest query.
- **No alerts:** the alerts panel shows "No alerts firing · last resolved 14:06:02", not an empty box.
- **Panel error:** error message inside that panel with Retry; other panels unaffected.
- **Stale:** if refresh fails, keep data, show `as of 14:05:30 · refresh failed` in `--warn`.

## UX rules

1. **One screen.** At 1440×900 the stats, main trend and alerts are visible without scrolling.
2. **Every chart has a reference line** (SLO, capacity, limit) so "is this bad?" needs no mental math.
3. **Meters carry numbers and units**, not only the bar: `78 % · 1 497 / 1 920 vCPU`.
4. **Color only for state.** Series colors are neutral; red/amber appear only when a threshold is crossed.
5. **No vanity metrics.** If nobody acts on a number, remove it.

## Responsive

- 3-column row → 2 → 1 below 900. Alerts move directly under the stats on narrow screens (they are more important than the chart).

## Accessibility

- Charts have `role="img"` and `aria-label` listing the series; values are also reachable as focusable bars or table rows.
- Auto-refresh does not move focus or announce every tick.
- Ack buttons announce outcome via toast (`role="status"`).

## Markup

```html
<div class="fe-grid fe-grid--2-1">
  <section class="fe-panel">
    <header class="fe-panel__head"><h2 class="fe-panel__title">Traffic</h2><span class="fe-panel__meta">1h · 2m buckets</span></header>
    <div class="fe-panel__body"><div class="fe-chart" hx-get="/charts/traffic?range=1h" hx-trigger="load, every 10s">…server SVG…</div></div>
  </section>
  <section class="fe-panel">…alerts…</section>
</div>
```

## Tokens

`--series-1..4`, `--err` (limit lines), `--ok/--warn/--err` (meters), `--space-5` (grid gap), `--heat-*` not used here.

## Do / Don't

- **Do** show "as of" when not live.
- **Do** link each panel title or meta to its full page.
- **Don't** stack more than 3 panel rows above the table.
- **Don't** use pie or gauge charts; use meters and bars.

## Related

[App shell](../app-shell/index.md) · [Detail page](../detail-page/index.md) · [Logs explorer](../logs-explorer/index.md)
