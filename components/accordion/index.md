# Accordion

Collapsible sections built on native details/summary for secondary detail.

- **Category:** Data display
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-accordion` · **JS:** none (native); optional expand/collapse all

## When to use

- Long detail panels where most sections are rarely needed: env vars, labels, advanced settings.
- **Not** for primary content users always need, and not for navigation between views (use [Tabs](../tabs/index.md)).

## Anatomy

`summary: › title ··· meta/status` → body.

## Variants

| Variant | Markup |
|---|---|
| Independent | `<details>` (default) |
| Exclusive | `<details name="group">` — one open at a time |

## States

Open/closed (`open` attribute). Chevron rotates 90° in 120ms linear; no rotation under reduced motion.

## UX rules

1. **Summary must tell the user whether to open it**: counts ("12 vars") or status ("1 failing").
2. **Open sections with problems by default.** A failing health check should never hide.
3. **Don't nest accordions.**
4. **Offer Expand all** when there are 4+ sections, so Ctrl+F works.

## Accessibility

- Native `<details>`: Enter/Space toggle, state announced, no ARIA needed.
- Focus ring on summary.

## Markup

```html
<div class="fe-accordion">
  <details open><summary>Health checks <span class="fe-spacer"></span><span class="fe-status fe-status--err"><span class="fe-dot"></span>1 failing</span></summary>
    <div class="fe-accordion__body">…</div></details>
</div>
```

## Tokens

`--line`, `--surface`, `--surface-raised` (hover), `--ink-faint`, `--dur-fast`, `--ease`, `--focus`.

## Do / Don't

- **Do:** Put counts/status in summaries.
- **Don't:** Hide errors in collapsed sections.

## Related

[Key-value](../key-value/index.md) · [Tabs](../tabs/index.md)
