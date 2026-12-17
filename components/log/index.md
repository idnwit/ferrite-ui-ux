# Log

A live tail of log lines with pause, level filter, follow-scroll and wrap.

- **Category:** Data display
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-log`; `ferrite.css` → `.fe-logview`, `.fe-log--tall`, `.fe-log--wrap` · **JS:** page-local stream (SSE / htmx `sse` / WebSocket in production)

## When to use

- Live or recent output from a process, node or job.
- **Not** for curated events (use [Timeline](../timeline/index.md)) or static snippets (use [Code](../code/index.md)).

## Anatomy

Toolbar `[Pause] [all|info+|warn+|error] [follow] [wrap] ··· state` over `pre.fe-log[role=log]`: `ts · level · message` rows.

## Variants

| Class | Use for |
|---|---|
| `fe-log` | Fixed short output. |
| `fe-log--tall` | Live tail with a fixed height. |
| `fe-log--wrap` | Wrap long lines (off by default). |

## States

| State | Behavior |
|---|---|
| Streaming | New lines append; follow keeps the newest in view. |
| Paused | View frozen; incoming lines buffered and counted ("paused · 12 new"). Resume flushes them. |
| Not following | User scrolled up; position held. Scrolling to bottom re-enables follow. |
| Filtered | Lines hidden, not dropped; changing the filter restores them. |
| Disconnected | Show "stream lost · retrying in 5 s" in the state slot. |

## UX rules

1. **Never yank the scroll.** If the user scrolled up to read, stop following until they return.
2. **Pause buffers, it doesn't drop.** Show how many lines arrived.
3. **Cap the DOM** (e.g. 500–2000 lines). Long history goes to search, not the tail.
4. **Timestamps with milliseconds, UTC, tabular.**
5. **Error lines color the message too**; warn colors only the level.
6. **Wrap off by default**: aligned columns scan faster.

## Accessibility

- `role="log"` is polite by default; don't make it assertive.
- Pause button exposes `aria-pressed`.

## Markup

```html
<pre class="fe-log fe-log--tall" role="log" aria-label="hn-edge-02 logs" hx-ext="sse" sse-connect="/nodes/2/logs" sse-swap="line" hx-swap="beforeend">
  <div class="fe-log__line" data-level="warn"><span class="fe-log__ts">14:02:26.000</span><span class="fe-log__lvl">warn</span><span class="fe-log__msg">p99 above slo target=5ms observed=7.2ms</span></div>
</pre>
```

## Tokens

`--bg`, `--font-mono`, `--info`, `--warn`, `--err`, `--ink-faint` (ts), `--surface-raised` (hover).

## Do / Don't

- **Do:** Show line count and stream state.
- **Don't:** Auto-scroll while the user is reading.

## Related

[Code](../code/index.md) · [Timeline](../timeline/index.md) · [Segmented](../segmented/index.md)
