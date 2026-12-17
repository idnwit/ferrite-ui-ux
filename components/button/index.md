# Button

Triggers an action. Each region gets at most one `fe-btn--primary`. All other buttons are secondary or ghost.

- **Category:** Actions
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-btn` · **JS:** optional (`data-fe-busy`, `data-fe-open`)

## When to use

- Use a button for an action that changes state or opens a dialog, such as Deploy, Restart or Drain node.
- To navigate somewhere, use `<a class="fe-btn">` only when the link has to look like an action in a toolbar. Otherwise use a plain link.
- **Not** for filters or toggles that stay on. Use a [Segmented control](../segmented/index.md) or a [Switch](../switch/index.md) for those.

## Anatomy

`[ label ]`: a short verb or verb + noun. If the button has an icon, it is a 16px outline icon before the label. An icon-only button needs `aria-label` and a `data-tip` tooltip.

## Variants

| Class | Use for |
|---|---|
| `fe-btn` | Secondary, the default for most actions (Restart, Refresh, Export). |
| `fe-btn--primary` | The main action of a region (Deploy, Save, Apply). **At most one per region.** |
| `fe-btn--ghost` | Low-emphasis actions in table rows and toolbars (Logs, Copy ID). |
| `fe-btn--danger` | Destructive actions (Drain, Delete, Kill). Always confirm with a [Dialog](../dialog/index.md). |
| `fe-btn--sm` / `fe-btn--lg` | 24px in tables and dense toolbars. 32px in standalone forms such as login or a config dialog. |

## States

State is set with attributes, not classes, so server templates only need to toggle attributes.

| State | Markup | Behavior |
|---|---|---|
| Disabled | `disabled` or `aria-disabled="true"` | Shown at 45% opacity. Wrap it in `[data-tip="why"]` so the user can find out what unlocks it. |
| Busy | `aria-busy="true"`; htmx adds `.htmx-request` automatically | The label hides and a spinner shows. Clicks are blocked so the request can't be sent twice. |
| Focus | `:focus-visible` | 2px `--focus` outline with a 2px offset. Never remove it. |

## UX rules

1. **Say what will happen.** Write "Drain node", not "OK" or "Submit". Put the primary button on the right end of a button group.
2. **Make destructive actions harder.** A danger button opens a confirm dialog that names the resource and its impact ("12 jobs will be rescheduled"). For irreversible actions such as delete cluster, the user must type the resource name to confirm.
3. **Give feedback for every action.** While waiting, show the busy state. When done, show a [Toast](../toast/index.md) with the outcome and its numbers ("restarted in 4.2 s"). If it fails, show an error toast or inline alert that says what failed and where.
4. **Don't move the layout.** Busy state keeps the button's width. Don't swap the label for "Loading…".
5. **Use the right size.** Use `--sm` inside tables. Don't mix sizes in one group.

## Accessibility

- Use a native `<button>`. Give it `type="button"` unless it submits a form.
- Icon-only buttons need `aria-label`.
- Every button can be reached with Tab and activated with Enter or Space.
- Busy buttons expose `aria-busy="true"`.

## Markup

```html
<div class="fe-btn-group">
  <button class="fe-btn">Cancel</button>
  <button class="fe-btn fe-btn--primary" hx-post="/nodes/7/restart" hx-target="#node-7" hx-swap="outerHTML">Restart</button>
</div>
<button class="fe-btn fe-btn--danger" data-fe-open="#confirm-drain">Drain node</button>
```

## Tokens

`--surface-raised`, `--line-strong`, `--line-control` (hover), `--accent` / `--on-accent` (primary), `--err` / `--err-soft` (danger), `--control-sm|md|lg`, `--radius-md`, `--space-2|3|4`, `--focus`.

## Do / Don't

- **Do:** Write verbs: Deploy, Drain node, Rotate key.
- **Do:** Put one primary per panel, dialog or page header.
- **Don't:** Put two primaries side by side.
- **Don't:** Fire a destructive action without a confirm step.
- **Don't:** Use emoji or exclamation marks in labels.

## Related

[Dialog](../dialog/index.md) · [Toast](../toast/index.md) · [Dropdown menu](../dropdown/index.md) · [Spinner](../spinner/index.md)
