# Logs explorer

Query bar, time range, level filters, a volume histogram and a live log stream with a line-detail side panel.

- **Category:** Layout · Observe
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `ferrite.css` → `.fe-log`, `.fe-bars`, `.fe-seg`, `.fe-kv` · `ferrite.css` → `.fe-query`, `.fe-log--tall`, `.fe-livebadge`, `.fe-log__line[aria-selected]`, `mark` · **JS:** `ferrite-charts.js` (`FeLayout.bars`), page script (stream, filter, select)

## When to use

- Searching and tailing logs across many hosts/services.
- **Not** for a single resource's recent output; use the Logs tab of the [Detail page](../detail-page/index.md).

## Regions

```
Logs                                           ● LIVE [Pause] [Download]
[ service:api level>=warn "timeout"           ] [15m 1h 6h 24h] [Run query]
LEVEL ☑ error ☑ warn ☐ info ☐ debug                       52 of 260 lines
┌ Volume · 30s buckets · click a bar to zoom ─────────────────────────┐
│ ▂▅▃▇█▅▃ … red bars = buckets with errors                             │
└──────────────────────────────────────────────────────────────────────┘
┌ log stream (ts · level · host · message) ──────────┐┌ Line detail ──┐
│ 14:05:06.000 error sg-core-07 health check timeout ││ time, host,   │
│ …selected line highlighted                          ││ trace_id copy │
└─────────────────────────────────────────────────────┘└ Show context ─┘
```

## Interaction flow

- **Query** is plain text in mono (`key:value`, `"phrase"`). Run with Enter or the button; result count and query time in a toast. Quoted phrases are highlighted with `<mark>` in results.
- **Level checkboxes** filter instantly, update the histogram and the `N of M lines` counter.
- **Histogram** bars are focusable; hover shows `time · lines · errors`; click zooms the time range to that bucket.
- **Live:** new lines append every ~0.7 s. Auto-scroll only if the user is already at the bottom. **Pause** freezes (badge changes to `paused`).
- **Select a line** (click, or `j`/`k`/↑/↓ in the stream) → detail panel with fields, copyable `trace_id`, "Show context ±20" and "Filter host" (adds `host:` to the query).

## Components used

[Log](../../components/log/index.md) · [Bars](../../components/bars/index.md) · [Segmented](../../components/segmented/index.md) · [Checkbox](../../components/checkbox-radio/index.md) · [Key-value](../../components/key-value/index.md) · [Empty state](../../components/empty-state/index.md) · [Toast](../../components/toast/index.md)

## States

- **No match:** empty state inside the stream ("Widen the time range or enable more levels"); histogram flat.
- **Query error:** inline `fe-help--err` under the query input with the parser position ("unexpected `>` at col 14").
- **Paused / live:** `.fe-livebadge[data-state]`.
- **Too many results:** show the newest 300 and a note "showing newest 300 of 12 480 · narrow the query".

## UX rules

1. **Timestamps with milliseconds, UTC, mono, tabular.** Logs are compared line to line.
2. **Level color on the level word only**, plus red message for errors. Never color whole rows.
3. **Never steal scroll.** If the user scrolled up to read, the tail does not jump.
4. **Every filter changes the URL** so a query can be shared in an incident channel.
5. **Pivot from a line** (host, trace) instead of retyping.

## Responsive

Detail panel moves below the stream under 1100px. Query bar wraps: input full width, range + Run on the next line.

## Accessibility

- Stream is `role="log"` with `aria-label`; it is not `aria-live` (too fast).
- Bars have `aria-label` with the same text as the tooltip.
- Selected line uses `aria-selected="true"` and receives focus.

## Markup

```html
<form class="fe-query" hx-get="/logs" hx-target="#log" hx-push-url="true">
  <input class="fe-input" name="q" value='service:api level>=warn'>
  <div class="fe-seg" role="group" aria-label="Time range">…</div>
  <button class="fe-btn fe-btn--primary">Run query</button>
</form>
<div class="fe-log fe-log--tall" id="log" role="log" hx-ext="sse" sse-connect="/logs/stream" sse-swap="line" hx-swap="beforeend">
  <div class="fe-log__line" data-level="error"><span class="fe-log__ts">14:05:06.000</span><span class="fe-log__lvl">error</span><span class="fe-log__msg">…</span></div>
</div>
```

## Tokens

`--bg` (stream background), `--info/--warn/--err` (level words), `--warn-soft` (match highlight), `--accent-soft` (selected line), `--series-1` (histogram), `--font-mono`.

## Do / Don't

- **Do** cap DOM lines (here 300–400) and drop the oldest.
- **Don't** wrap long lines by default; allow horizontal scroll and offer wrap as a toggle.

## Related

[Detail page](../detail-page/index.md) · [Dashboard](../dashboard/index.md) · [States](../states/index.md)
