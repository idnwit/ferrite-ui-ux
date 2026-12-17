# Badge

Compact categorical labels and status dots. Color always paired with a word.

- **Category:** Data display
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-badge`, `.fe-status`, `.fe-dot` · **JS:** none

## When to use

- `fe-badge`: tags, versions, states inside dense rows (running, canary, v2.14.0).
- `fe-status`: dot + word for health in tables and headers.
- **Not** for counts on navigation (use `fe-count`), not as buttons.

## Anatomy

`[ (dot) label ]` — mono 11px, 20px tall, soft background per level.

## Variants

| Class | Meaning |
|---|---|
| `fe-badge` | Neutral metadata. |
| `--ok` / `--warn` / `--err` / `--info` | Health levels. |
| `--accent` | Product emphasis (canary, beta). Use rarely. |
| `fe-status--ok|warn|err|info|off` | Dot + word in cells. `off` = drained, stopped, unknown. |
| `fe-dot--pulse` | In-progress only (deploying). Off under reduced motion. |

## States

Static. When state changes, change the word and the level together; announce in an `aria-live` region if it changes live.

## UX rules

1. **Word first, color second.** Every colored mark carries a word ("Unreachable"), so meaning survives colorblindness and screenshots.
2. **Five levels only.** ok, warn, err, info, off. More colors means nobody remembers them.
3. **Lowercase mono for machine states** (`running`), sentence case for human labels (Healthy).
4. **Pulse means work in progress**, never "important".
5. **One badge per meaning per row.** Two red badges in one row dilute both.

## Accessibility

- Text has contrast on the soft background in both themes; don't put badges on colored surfaces.
- Dots are decorative; the word is the content.

## Markup

```html
<span class="fe-badge fe-badge--warn">degraded</span>
<span class="fe-status fe-status--err"><span class="fe-dot"></span>Unreachable</span>
```

## Tokens

`--ok|warn|err|info|accent` and their `-soft` pairs, `--surface-raised`, `--ink-faint` (off), `--radius-sm`.

## Do / Don't

- **Do:** `<span class="fe-status fe-status--ok">…Healthy</span>`
- **Don't:** Use a bare colored dot.
- **Don't:** Invent new colors for categories.

## Related

[Table](../table/index.md) · [Stat](../stat/index.md) · [Timeline](../timeline/index.md)
