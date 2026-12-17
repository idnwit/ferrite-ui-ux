# Panel

A bordered content block on `--surface`: optional head (title, freshness meta, actions), body, and foot. No shadow.

- **Category:** Structure
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-panel` · **JS:** none

## When to use

- Group one topic on a dashboard or detail page: Replication, Nodes, Alerts.
- As the htmx swap unit: one panel = one endpoint = one refresh.
- **Not** for a single number. Use [Stat](../stat/index.md). Not nested inside another panel.

## Anatomy

`head` (min 44px): `h2.fe-panel__title` + `.fe-panel__meta` on the left, toolbar on the right → `body` (padding `--space-4`, or `--flush` for tables and logs) → `foot` (12px muted: source, totals, "View all" link).

## Variants

| Class | Use for |
|---|---|
| `fe-panel__body` | Text, key-value lists, charts. |
| `fe-panel__body--flush` | Tables, logs, lists that run edge to edge. The table drops its own border. |
| Without head | Rare. Only when the content is self-titled, such as a stat strip. |

## States

| State | Body content | Head meta |
|---|---|---|
| Loaded | data | "updated 4 s ago" |
| Loading | [Skeleton](../skeleton/index.md) rows sized like the real content | "loading…" |
| Empty | [Empty state](../empty-state/index.md): why it's empty + next step | unchanged |
| Error | [Alert](../alert/index.md) err with what failed + Retry | "last data 14:02:11" |
| Refreshed | brief `fe-flash` background (skip with reduced motion) | resets to "updated just now" |

## UX rules

1. **Always show freshness.** Operators must know whether they are looking at live or stale data. Put it in the head meta and keep it ticking.
2. **One panel, one source.** The panel refreshes as a unit (`hx-trigger="every 10s"`), so partial failures are contained and say which source failed.
3. **Don't lie on error.** Show the error and the last-good timestamp. Don't show a blank or zero that looks like real data.
4. **Keep the size while loading.** Skeletons match the real content height so the grid doesn't jump.
5. **Actions live in the head**, right aligned, ghost or small. The page's primary action belongs in the page header, not in a panel.
6. **Flat structure.** No panels inside panels, no coloured headers, no shadows. Separate panels with `--space-5` gaps.

## Accessibility

- Use `<section class="fe-panel">` with an `h2` title, so screen readers can jump by region and heading.
- For auto-refreshing panels, don't announce every refresh. Announce only state changes (e.g. via a toast) when they matter.

## Markup

```html
<section class="fe-panel" hx-get="/panels/replication" hx-trigger="every 10s" hx-swap="outerHTML">
  <div class="fe-panel__head">
    <div><h2 class="fe-panel__title">Replication</h2><span class="fe-panel__meta">updated 4 s ago</span></div>
    <button class="fe-btn fe-btn--sm fe-btn--ghost" hx-get="/panels/replication" hx-target="closest .fe-panel">Refresh</button>
  </div>
  <div class="fe-panel__body">…</div>
  <div class="fe-panel__foot">Raft term 812</div>
</section>
```

## Tokens

`--surface`, `--line`, `--radius-lg`, `--space-2|4|5`, `--ink-faint` (meta), `--ink-muted` (foot), `--accent-soft` (refresh flash).

## Do / Don't

- **Do:** Put "updated 4 s ago" in every live panel.
- **Do:** Use the flush body for tables.
- **Don't:** Nest panels.
- **Don't:** Add shadows or coloured header bars.

## Related

[Table](../table/index.md) · [Stat](../stat/index.md) · [Empty state](../empty-state/index.md) · [Skeleton](../skeleton/index.md) · [Alert](../alert/index.md)
