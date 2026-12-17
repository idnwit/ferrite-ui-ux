# Checkbox & radio

Checkboxes pick any number of items; radios pick exactly one of a few. Both wrap in `fe-choice` labels inside a `fe-choice-group` fieldset.

- **Category:** Inputs
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-check`, `.fe-radio`, `.fe-choice`, `.fe-choice-group` · **JS:** none for single boxes; select-all in tables via `data-fe-selectable`

## When to use

- Checkbox: multi-select (regions, permissions), or a single opt-in that only takes effect on Save ("Force restart").
- Radio: 2–5 exclusive options that each need explanation (rollout strategy).
- **Not** for a setting that applies immediately — use a [Switch](../switch/index.md). **Not** for view filters — use [Segmented](../segmented/index.md). More than 5 radios → `fe-select` in a [Field](../field/index.md).

## Anatomy

`fieldset.fe-choice-group` → `legend` (group label) → `label.fe-choice` → `input` (14px box/circle) + text + optional faint detail ("· 14 nodes").

## Variants

| Markup | Use for |
|---|---|
| `input.fe-check` | Checkbox. |
| `input.fe-radio` | Radio. |
| Parent `fe-check` + indented child group | Select-all with indeterminate state. |

## States

| State | Markup | Behavior |
|---|---|---|
| Checked | `checked` | Accent fill (check) / accent dot (radio). |
| Indeterminate | `el.indeterminate = true` (JS only) | Accent fill with a dash. Some children selected. |
| Disabled | `disabled` | 45% opacity; wrap label in `data-tip` with the reason. |
| Focus | `:focus-visible` | 2px `--focus` ring. |

## UX rules

1. **The whole label is the hit target.** Always wrap the input in `<label>`; a 14px box alone is too small.
2. **Select-all reflects reality.** Parent is checked only when all children are, indeterminate for some, empty for none. Clicking indeterminate selects all — the common intent.
3. **Show the consequence of the selection.** Update counts and the action label ("Deploy to 26 nodes"). Disable the action when nothing is selected and say why in its label.
4. **Radios always have a default**, and it is the safe option (Rolling, not All at once).
5. **Positive phrasing.** "Enable TLS", not "Disable insecure mode". A checked box means "yes".
6. **Vertical lists.** Stack options; horizontal rows of radios are hard to scan.

## Accessibility

- Group with `<fieldset>` + `<legend>` so screen readers announce the question.
- Native inputs only: Space toggles, arrow keys move between radios.
- Indeterminate is announced as "mixed" by native checkboxes.

## Markup

```html
<fieldset class="fe-choice-group">
  <legend>Rollout strategy</legend>
  <label class="fe-choice"><input type="radio" class="fe-radio" name="strategy" value="rolling" checked> Rolling</label>
  <label class="fe-choice"><input type="radio" class="fe-radio" name="strategy" value="canary"> Canary</label>
</fieldset>
<label class="fe-choice"><input type="checkbox" class="fe-check" name="force"> Force restart</label>
```

## Tokens

`--line-control`, `--accent`, `--on-accent`, `--ink-muted` (hover border), `--focus`, `--radius-sm`, `--radius-full`, `--space-2`.

## Do / Don't

- **Do:** Show item counts next to options when they drive impact.
- **Do:** Use the indeterminate state for partial selection.
- **Don't:** Use a checkbox for a setting that saves instantly.
- **Don't:** Leave a radio group with nothing selected.

## Related

[Switch](../switch/index.md) · [Field](../field/index.md) · [Segmented](../segmented/index.md) · [Form layout](../form-layout/index.md)
