# Dropdown menu

Menu of actions attached to a trigger: row actions (⋯) and toolbar overflow.

- **Category:** Overlays
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-dropdown`, `.fe-menu`, `.fe-menu__item`, `.fe-menu__sep`, `.fe-menu__label` (+ `.fe-menu__reason` in `ferrite.css`) · **JS:** `data-fe-menu` (toggle, outside-click and Esc close, ↑ / ↓ nav)

## When to use

- Secondary actions on a table row, behind a ⋯ button, so rows stay scannable.
- Page-level actions that don't deserve their own button (Export ▾).
- **Not** for choosing a value in a form. Use a [Field](../field/index.md).
- **Not** for a single action. Show the button.

## Anatomy

Trigger (`aria-haspopup="menu"`, ⋯ or label + ▾) → menu: optional label (resource name) → items (verb, optional shortcut `fe-kbd`) → separator → danger item.

## Variants

| Item | Markup |
|---|---|
| Normal | `.fe-menu__item role="menuitem"` |
| With shortcut | `<span class="fe-kbd">L</span>` inside |
| Disabled with reason | `aria-disabled="true"` + `<span class="fe-menu__reason">requires admin</span>` |
| Danger | `data-variant="danger"`, label ends with … when it opens a confirm |
| Group label | `.fe-menu__label` |
| Align right edge | `.fe-menu[data-align="end"]` (row menus at the right of a table) |

## States

| State | Behavior |
|---|---|
| Closed | `hidden`; trigger `aria-expanded="false"`. |
| Open | Focus moves to the first enabled item; ↑ / ↓ wrap, skipping disabled items. |
| Select | Enter / click runs the item, closes the menu, returns focus to the trigger. |
| Dismiss | Esc or outside click; opening another menu closes this one. |

## UX rules

1. **Verbs, not nouns.** "Restart", "Copy node ID". Same wording as the equivalent button elsewhere.
2. **Order by frequency, danger last.** Separator before destructive items so they're never hit by accident.
3. **Show disabled items with the reason.** Hiding them makes users think the feature doesn't exist; the reason tells them what unlocks it.
4. **Ellipsis means more input follows.** "Drain node…" opens a confirm; "Restart" runs immediately.
5. **Label the menu with the resource** in row menus, so the user sees which row they're acting on.
6. **Max ~8 items.** More means the page needs a different structure.

## Accessibility

- Trigger: `aria-haspopup="menu"`, `aria-expanded`, `aria-label="Actions for <name>"` when icon-only.
- Menu `role="menu"`, items `role="menuitem"`, separators `role="separator"`.
- Keyboard: Enter/Space opens, ↑ / ↓ move, Enter runs, Esc closes and restores focus.

## Markup

```html
<div class="fe-dropdown" data-fe-menu>
  <button class="fe-btn fe-btn--sm fe-btn--ghost" aria-haspopup="menu" aria-expanded="false" aria-label="Actions for hn-edge-02">⋯</button>
  <div class="fe-menu" role="menu" data-align="end" hidden>
    <button class="fe-menu__item" role="menuitem" hx-post="/nodes/2/restart">Restart</button>
    <button class="fe-menu__item" role="menuitem" aria-disabled="true">Rotate keys <span class="fe-menu__reason">requires admin</span></button>
    <div class="fe-menu__sep" role="separator"></div>
    <button class="fe-menu__item" role="menuitem" data-variant="danger" data-fe-open="#confirm-drain">Drain node…</button>
  </div>
</div>
```

## Tokens

`--surface`, `--surface-raised` (hover), `--line-strong`, `--err` (danger), `--ink-faint` (label, reason), `--shadow-overlay`, `--radius-md|lg`, `--z-dropdown`.

## Do / Don't

- **Do:** Put danger items last after a separator.
- **Do:** Keep disabled items visible with a reason.
- **Don't:** Put a form inside a menu; use a popover.
- **Don't:** Nest submenus.

## Related

[Button](../button/index.md) · [Popover](../popover/index.md) · [Dialog](../dialog/index.md) · [Table](../table/index.md)
