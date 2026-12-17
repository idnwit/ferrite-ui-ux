# Timeline

A vertical, newest-first list of events or audit entries with level and time.

- **Category:** Data display
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-timeline` · **JS:** none

## When to use

- Incident and deploy events, audit trails ("who did what to which object").
- **Not** for raw output (use [Log](../log/index.md)) or step progress (use [Steps](../steps/index.md)).

## Anatomy

`ts (mono, right) | rail + level dot | title + level badge / meta (mono)`

## Variants

| Variant | Content |
|---|---|
| Events | Title, level badge, meta numbers. |
| Audit | **actor** verb `object`, meta: request id · channel · source. |

## States

`data-level="ok|warn|err|info|off"` colors the dot; the badge or title carries the word. Empty filter: "No events at this level in the last 24 h."

## UX rules

1. **Newest first** in operational views; humans care about now.
2. **Absolute time, same format** throughout; group by day with a header if it spans days.
3. **Audit entries are sentences:** actor, verb, object, old → new.
4. **Meta holds proof:** request id, numbers, thresholds ("7.20 ms > 5.00 ms").
5. **Filter, don't paginate first.** Level filter is the fastest triage.

## Accessibility

- Use `<ol>`; the order is meaningful.
- Dot is decorative; level is in text.

## Markup

```html
<ol class="fe-timeline">
  <li class="fe-timeline__item" data-level="err">
    <span class="fe-timeline__ts">14:02:11</span><span class="fe-timeline__rail"><span class="fe-dot"></span></span>
    <div><div class="fe-timeline__title">sg-core-07 unreachable <span class="fe-badge fe-badge--err">error</span></div>
      <div class="fe-timeline__meta">health check failed 3/3</div></div>
  </li>
</ol>
```

## Tokens

`--line` (rail), `--ok|warn|err|info`, `--ink-faint`, `--font-mono`, `--space-3|4`.

## Do / Don't

- **Do:** Pair each dot with a word.
- **Don't:** Write vague titles ("Something happened").

## Related

[Log](../log/index.md) · [Badge](../badge/index.md) · [Pagination](../pagination/index.md)
