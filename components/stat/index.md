# Stat

A strip of headline numbers with unit and delta. The first thing an operator reads on a dashboard.

- **Category:** Data display
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-stats`, `.fe-stat` · **JS:** optional (live refresh via htmx or script)

## When to use

- 3–6 key numbers at the top of a page: throughput, latency, error rate, healthy count.
- **Not** for long lists of metrics (use [Key-value](../key-value/index.md) or a table) or trends (use a chart).

## Anatomy

`LABEL (mono caps) → value + unit → delta "vs <window>"`

## Variants

| Variant | Use for |
|---|---|
| Ratio value | `41 / 48` healthy — total in the unit slot. |
| Missing | `—` value + reason in the delta slot ("exporter offline"). |

## States

| State | Markup | Behavior |
|---|---|---|
| Good / bad delta | `data-trend="good|bad"` | Color by meaning, not by sign. |
| Neutral | no `data-trend` | Muted. |
| Live | refresh every 2–10 s | Value swaps in place; no count-up animation. Reduced motion: start paused. |
| Paused / stale | "paused" / "updated 40 s ago" | Always show freshness when live. |

## UX rules

1. **Units always, next to the number.** "4.81 ms", not "4.81" with ms in a tooltip.
2. **Delta names its window** ("+4.2% vs 1h"). A delta without a baseline is noise.
3. **Color by meaning.** Latency up is bad; errors down is good. The server decides `data-trend`.
4. **No animated count-ups.** They delay reading and lie about intermediate values.
5. **Tabular numerals** so updating values don't shimmy.
6. **Missing is —, with a reason.** Never 0.

## Accessibility

- Don't put the strip in `aria-live`; announcing every 2 s is hostile. Offer Pause.
- Arrow glyphs (▲▼) are paired with signed text.

## Markup

```html
<div class="fe-stats" hx-get="/overview/stats" hx-trigger="every 5s" hx-swap="outerHTML">
  <div class="fe-stat"><span class="fe-stat__label">p99 latency</span>
    <span class="fe-stat__value">4.81<span class="fe-stat__unit">ms</span></span>
    <span class="fe-stat__delta" data-trend="bad">+0.62 ms vs 1h</span></div>
</div>
```

## Tokens

`--font-mono`, `--ink`, `--ink-muted`, `--ok`, `--err`, `--line`, `--space-4`.

## Do / Don't

- **Do:** 3–6 stats, each with unit and windowed delta.
- **Don't:** Color by sign.
- **Don't:** Animate numbers.

## Related

[Meter](../meter/index.md) · [Key-value](../key-value/index.md) · [Badge](../badge/index.md)
