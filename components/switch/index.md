# Switch

An on/off control that applies immediately. No Save button.

- **Category:** Inputs
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-switch` (row layout from `assets/css/ferrite.css` → `.fe-form-row`) · **JS:** page-local (request + revert)

## When to use

- A single setting that takes effect the moment it flips: maintenance mode, debug logging, feature flags.
- **Not** inside a form that has a Save button — use a [Checkbox](../checkbox-radio/index.md) there. **Not** for choosing between two named values ("TCP / UDP") — use [Segmented](../segmented/index.md).

## Anatomy

`label.fe-switch` → `input[type=checkbox][role=switch]` (28×16 track, 10px thumb) + state word ("On"/"Off"). Setting name and consequence sit in the label column of the row.

## Variants

| Markup | Use for |
|---|---|
| `fe-switch` alone | Inline toggle in a toolbar ("Live tail"). |
| `fe-switch` in `fe-form-row` | Settings list: name + help on the left, switch on the right. |

## States

| State | Markup | Behavior |
|---|---|---|
| Off / On | `checked` | Track fills with `--accent`, thumb slides 12px in 120ms. |
| Saving | `disabled` + `aria-busy="true"` | Locked until the server answers. |
| Failed | JS reverts `checked` | Switch snaps back; error toast with the reason. |
| Disabled | `disabled` | 45% opacity, `data-tip` gives the reason ("Locked by org policy sec-14"). |

## UX rules

1. **Flip means saved.** If the change needs a Save button, it is not a switch.
2. **Optimistic, then honest.** Move the switch instantly; lock it while the request runs; on failure revert it and show an error toast with the server's reason. Never leave the UI showing a state the server rejected.
3. **Confirm with numbers, offer Undo.** "Debug logging off — applied to prod-eu at 14:02:11" + Undo action.
4. **Say the consequence in help text**, not in the label ("Raises log volume about 6×").
5. **Risky switches confirm first.** If flipping drains traffic or loses data, open a [Dialog](../dialog/index.md) before applying.
6. **Show a state word next to the track.** Color alone doesn't say on or off.

## Accessibility

- `role="switch"` on a native checkbox: announced as "switch, on/off". Space toggles.
- The state word is text, so it works without color.
- Error toasts use `role="alert"` (built into `Ferrite.toast` for `level:"err"`).

## Markup

```html
<label class="fe-switch">
  <input type="checkbox" role="switch" name="maintenance"
         hx-put="/clusters/prod-eu/maintenance" hx-trigger="change" hx-swap="none">
  <span>Off</span>
</label>
```

## Tokens

`--surface-raised` (track), `--line-control`, `--accent`, `--on-accent` (thumb on), `--ink-muted` (thumb off), `--focus`, `--radius-full`. Motion: 120ms linear, off under reduced motion.

## Do / Don't

- **Do:** Revert and explain on failure.
- **Do:** Disable while saving so double flips can't race.
- **Don't:** Put switches in a form with a Save button.
- **Don't:** Use a switch without a state word.

## Related

[Checkbox & radio](../checkbox-radio/index.md) · [Form layout](../form-layout/index.md) · [Toast](../toast/index.md) · [Dialog](../dialog/index.md)
