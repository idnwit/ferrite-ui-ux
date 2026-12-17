# Waterfall

A single request's trace as spans on a shared time axis, so you can see where the time went: queue, prefill, decode, network.

- **Category:** Visualization
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-wf` · `ferrite.css` → `.fe-wf__row[aria-pressed]`, `[data-dim]` · **JS:** none to render; optional for select/filter

## When to use

- Debugging one slow or failed request from OpenTelemetry spans.
- Any job made of timed, nested stages (a deploy, a build).
- **Not** for aggregate latency. Use [Bars](../bars/index.md) (histogram) or [Chart](../chart/index.md).

## Anatomy

`.fe-wf` → `.fe-wf__axis` (label · ticks · empty) → `.fe-wf__row` × n: `.fe-wf__name` (indent via `--depth`) · `.fe-wf__track > .fe-wf__span` (`--s` start %, `--w` width %) · `.fe-wf__dur`. Always followed by a legend.

| `data-kind` | Colour |
|---|---|
| `net` | series-1 |
| `queue` | line-control (grey: waiting) |
| `prefill` | series-3 |
| `decode` | series-2 |
| `err` | err |

## States

| State | Behavior |
|---|---|
| Hover row | Raised background. |
| Selected | `aria-pressed="true"`, accent-soft row; inspector shows kind, start, duration, % of request, span id, error. |
| Kind dimmed | Legend toggle; rows get `data-dim` (45% opacity). Rows are never removed so nesting stays readable. |
| Error | Error spans in err colour; the root span becomes err when the request failed; the head shows the status code. |

## UX rules

1. **Grey means waiting.** Queue time is neutral so the eye goes to work spans, and a long grey bar reads as "capacity problem".
2. **Name spans as `service · operation`.** The duration column is mono with units; derived values are allowed ("187 tok") if short — the column is 72px.
3. **Max ~30 rows.** Collapse repeated children ("stream · 187 tokens").
4. **Axis ends with the total and unit.** Switch to seconds above 1000 ms.
5. **Errors explain themselves.** The inspector shows the error message from the span, not only a red bar.

## Accessibility

- Rows are `role="button" tabindex="0"`; ↑ ↓ move between rows, Enter selects.
- Duration is text in every row, so bar length is never the only carrier.

## Markup

```html
<div class="fe-wf">
  <div class="fe-wf__axis"><span class="fe-label-text">span</span><div class="ticks"><span>0</span><span>206</span><span>412 ms</span></div><span></span></div>
  <div class="fe-wf__row" tabindex="0" role="button" hx-get="/traces/8f3a2c/spans/3" hx-target="#span-detail">
    <span class="fe-wf__name" style="--depth:1">scheduler · queue</span>
    <div class="fe-wf__track"><span class="fe-wf__span" data-kind="queue" style="--s:3%;--w:22%"></span></div>
    <span class="fe-wf__dur">92 ms</span>
  </div>
</div>
```

## Tokens

`--series-1|2|3`, `--line-control`, `--err`, `--line` / `--line-strong` (rows, axis), `--surface-raised` (hover), `--accent-soft` (selected), `--font-mono`.

## Do / Don't

- **Do:** Show the total and status in the head.
- **Do:** Keep the legend next to the trace.
- **Don't:** Render hundreds of identical spans.
- **Don't:** Colour queue time like work.

## Related

[Bars](../bars/index.md) · [Pipeline](../pipeline/index.md) · [Log](../log/index.md) · [Key-value](../key-value/index.md)
