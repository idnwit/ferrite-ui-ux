# Tooltip

CSS-only hint shown on hover or focus via the `data-tip` attribute: names icon buttons, explains disabled controls, reveals truncated values.

- **Category:** Overlays
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `[data-tip]`, `[data-tip-pos="bottom"]` (+ `.fe-truncate`; `.fe-tip-static` in `demo.css` is for docs only) · **JS:** none

## When to use

- Name an icon-only button ("Refresh · R").
- Explain why a control is disabled ("Requires admin role").
- Show the full value of a truncated ID, hash or path.
- **Not** for essential information or anything the user must read to proceed. Put it on the page.
- **Not** for interactive content (links, buttons). Use a [Popover](../popover/index.md).

## Anatomy

One line of 12px text in a raised bubble, 6px above (or below) the anchor. No arrow, no title.

## Variants

| Variant | Markup |
|---|---|
| Above (default) | `data-tip="…"` |
| Below | `data-tip-pos="bottom"` near the top of the viewport |
| Disabled reason | `data-tip` on a focusable wrapper `<span tabindex="0">` around the disabled button |
| Truncated value | `.fe-truncate` + `data-tip` with the full value + `tabindex="0"` |

## States

| State | Behavior |
|---|---|
| Hover | Appears after 300 ms, so it doesn't flash while the pointer crosses a toolbar. |
| Focus | `:focus-visible` shows it too, so keyboard users get the same hint. |
| Reduced motion | No fade. |

## UX rules

1. **One short line.** If it needs a second sentence, the information belongs on the page.
2. **Never the only place a value lives.** Truncated values also get a copy button or a detail view.
3. **Explain disabled, don't hide.** "Requires admin role" teaches the permission model.
4. **Add the shortcut** when there is one ("Refresh · R").
5. **Don't repeat the visible label.** A button that says "Deploy" needs no tooltip "Deploy".

## Accessibility

- `data-tip` is visual only. Icon buttons still need `aria-label`.
- Anchors must be focusable so keyboard users can reveal it.
- For a disabled reason, also add `aria-describedby` to visible help text where the reason is critical.

## Markup

```html
<button class="fe-btn fe-btn--sm" aria-label="Refresh" data-tip="Refresh · R">↻</button>
<span data-tip="Requires admin role" tabindex="0"><button class="fe-btn fe-btn--primary" disabled>Delete cluster</button></span>
<span class="fe-num fe-truncate" style="max-width:140px" tabindex="0" data-tip="sha256:9f2c4e1ab07d33e5c1f0a6b8">sha256:9f2c4e1ab07d33e5c1f0a6b8</span>
```

## Tokens

`--surface-raised`, `--line-strong`, `--ink`, `--shadow-overlay`, `--radius-md`, `--z-tooltip`, `--dur-fast`.

## Do / Don't

- **Do:** Name every icon-only button.
- **Do:** Give every disabled control a reason.
- **Don't:** Put links or buttons in a tooltip.
- **Don't:** Use tooltips on mobile-only flows; there is no hover.

## Related

[Button](../button/index.md) · [Popover](../popover/index.md) · [Hash](../hash/index.md) · [Table](../table/index.md)
