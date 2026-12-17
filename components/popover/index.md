# Popover

Non-modal panel anchored to a trigger, for a small filter form or a peek at details.

- **Category:** Overlays
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-popover` inside `.fe-dropdown` · **JS:** `data-fe-menu` (same toggle/close behavior as menus); staged-apply logic is page script

## When to use

- Filters with several options (status, region) in a toolbar.
- Peek at an ID's details without leaving the list.
- **Not** for a list of actions. Use a [Dropdown menu](../dropdown/index.md).
- **Not** for anything that must be acknowledged. Use a [Dialog](../dialog/index.md).
- **Not** for one-line hints. Use a [Tooltip](../tooltip/index.md).

## Anatomy

Trigger (label + active count) → panel: title → content (choices or key/value) → foot (Reset, Apply) or one "Open →" link.

## Variants

| Variant | Use for |
|---|---|
| Filter | Checkboxes/radios staged until Apply. |
| Details | Read-only `fe-kv` with 3–5 rows + link to the full page. |

## States

| State | Behavior |
|---|---|
| Closed | `hidden`, `aria-expanded="false"`. |
| Open | Focus moves to the first input or button inside. |
| Dirty | Changes staged; Apply commits, Esc/outside click discards. |
| Applied | Trigger shows the count ("Status · 2"); list updates once. |

## UX rules

1. **Stage, then apply.** Live-filtering on every checkbox reflows the table under the pointer.
2. **Trigger shows the active state** ("Status · 2") so filters are visible when the popover is closed.
3. **Small.** 280px wide, no scrolling. If it needs to scroll, it's a drawer.
4. **Non-modal.** The page stays interactive; clicking elsewhere closes it.
5. **Provide Reset** for filters, so users can get back to the default without guessing.

## Accessibility

- Panel has `role="dialog"` and `aria-label`; trigger has `aria-haspopup="dialog"` and `aria-expanded`.
- Esc closes and returns focus to the trigger.

## Markup

```html
<div class="fe-dropdown" data-fe-menu>
  <button class="fe-btn fe-btn--sm" aria-haspopup="dialog" aria-expanded="false">Status · <span class="fe-num">2</span></button>
  <form class="fe-popover" role="dialog" aria-label="Filter by status" hidden
        hx-get="/nodes" hx-target="#node-table" hx-push-url="true">
    <label class="fe-choice"><input type="checkbox" class="fe-check" name="status" value="ok" checked> Healthy</label>
    <label class="fe-choice"><input type="checkbox" class="fe-check" name="status" value="err"> Unreachable</label>
    <div class="fe-btn-group"><button type="reset" class="fe-btn fe-btn--sm">Reset</button><button class="fe-btn fe-btn--sm fe-btn--primary">Apply</button></div>
  </form>
</div>
```

## Tokens

`--surface`, `--line-strong`, `--shadow-overlay`, `--radius-lg`, `--space-3|4`, `--z-dropdown`.

## Do / Don't

- **Do:** Show active filter count on the trigger.
- **Do:** Put filter state in the URL.
- **Don't:** Put a popover inside a popover.
- **Don't:** Use it for critical confirmations.

## Related

[Dropdown menu](../dropdown/index.md) · [Tooltip](../tooltip/index.md) · [Search & filter](../search-filter/index.md) · [Dialog](../dialog/index.md)
