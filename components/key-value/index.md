# Key-value

Properties of one resource as a definition list: muted keys, precise values.

- **Category:** Data display
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-kv` · **JS:** none

## When to use

- Detail panels and drawers for a single node, job or key.
- **Not** for comparing many records (use [Table](../table/index.md)).

## Anatomy

`<dl>` grid: `dt` muted, `dd` ink. Mono for machine values. Optional copy, badges, inline edit.

## Variants

| Variant | Use for |
|---|---|
| Single column | Drawers, narrow panels. |
| Two pairs per row | Wide panels; set `grid-template-columns: max-content 1fr max-content 1fr`. |

## States

Missing value is `—`. Editable values show a ghost Edit button; save confirms with a toast.

## UX rules

1. **Machine values mono, lowercase, copyable.** IDs and addresses get a copy button.
2. **Times are absolute plus relative** ("14:02:11 UTC · 4 min ago").
3. **Order by what the operator needs first:** identity, health, location, version, then the rest.
4. **Edit inline only for safe fields.** Risky fields go through a dialog with a [Diff](../diff/index.md).

## Accessibility

- Use real `<dl>/<dt>/<dd>` so pairs are announced together.

## Markup

```html
<dl class="fe-kv">
  <dt>Address</dt><dd class="mono">10.2.0.7:7400</dd>
  <dt>Uptime</dt><dd>—</dd>
</dl>
```

## Tokens

`--ink-muted` (keys), `--font-mono`, `--space-2|5`.

## Do / Don't

- **Do:** — for missing values.
- **Don't:** Right-align values.

## Related

[Hash](../hash/index.md) · [Badge](../badge/index.md) · [Accordion](../accordion/index.md)
