# Form layout

A settings section: a label column (name + consequence) beside a control column, with a sticky save bar that appears only when something changed.

- **Category:** Inputs
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-form-row`, `.fe-form-row__label`, `.fe-form-row__control`, `.fe-savebar`, `.fe-field-dirty` (+ `ferrite.css` controls) · **JS:** page-local dirty tracking

## When to use

- Settings pages and edit forms with 3+ related fields that save together (retention, alerting, access).
- **Not** for settings that apply instantly — use [Switch](../switch/index.md) rows without a save bar. Not for create flows with dependent stages — use [Steps](../steps/index.md). Short dialog forms (1–3 fields) stack [Fields](../field/index.md) vertically instead.

## Anatomy

`form.fe-panel` → head (section title, "saved 13:41:02 by giang") → `fe-form-row` × n:
- `fe-form-row__label` (240px): label 13px/500 + `fe-help` saying the consequence.
- `fe-form-row__control` (max 480px): control(s) + field help/error.

→ `fe-savebar` (sticky bottom): "2 unsaved" + list of changed settings, spacer, Discard, Save changes.

## Variants

| Markup | Use for |
|---|---|
| Rows in a `fe-panel` | One section per panel; a page can stack several panels, each with its own save bar. |
| Rows without save bar | Instant-apply settings (switches). |
| `fe-savebar--float` | Long multi-section pages: a detached bar pinned above the viewport bottom (see the settings layout). |
| Single column (< 720px) | Automatic: label stacks above control. |

## States

| State | Behavior |
|---|---|
| Clean | No save bar. Head shows who saved last and when. |
| Dirty | Save bar slides in, counts and names changed settings. |
| Invalid | Field error inline; Save focuses the first invalid field. |
| Saving | Save button `aria-busy`, inputs stay editable. |
| Saved | Bar hides, head timestamp updates, toast with count. |

## UX rules

1. **Explain the consequence, not the field.** The left column says what changes in the system ("Older logs are deleted nightly at 03:00 UTC").
2. **Save bar only when dirty.** A permanently visible Save hides whether anything changed. Name what changed ("log retention, metrics resolution").
3. **Dirty means different from saved**, not "touched". Changing a value back removes it from the count.
4. **Discard is one click and exact.** It restores the last saved values, no confirm needed since nothing was written.
5. **Guard navigation.** Leaving with unsaved changes prompts (`beforeunload`, and in-app route guards).
6. **Show cost inline** in options when it matters ("10 s · 4.1 GiB/day"), so the trade-off is visible before Save.
7. **One section, one save.** Don't mix instant switches and save-bar fields in the same panel.

## Accessibility

- Every control has a `<label for>`; radio groups use `fieldset` + (visually hidden) `legend`.
- The save bar is a `role="region"` with `aria-label="Unsaved changes"`; Save is a real submit button so Enter in a field submits.
- Label column help is plain text; link it with `aria-describedby` when it is critical.

## Markup

```html
<form class="fe-panel" hx-put="/clusters/prod-eu/retention" hx-swap="outerHTML">
  <div class="fe-panel__head"><h3 class="fe-panel__title">Retention</h3></div>
  <div class="fe-panel__body">
    <div class="fe-form-row">
      <div class="fe-form-row__label"><label for="logs">Log retention</label><span class="fe-help">Older logs are deleted nightly.</span></div>
      <div class="fe-form-row__control">
        <div class="fe-input-group"><input id="logs" name="logs" class="fe-input fe-input--mono" value="14"><span class="fe-addon fe-addon--suffix">days</span></div>
      </div>
    </div>
  </div>
  <div class="fe-savebar" hidden><span class="fe-field-dirty">1 unsaved</span><span class="fe-spacer"></span>
    <button type="reset" class="fe-btn">Discard</button><button class="fe-btn fe-btn--primary">Save changes</button></div>
</form>
```

## Tokens

`--line` (row dividers), `--surface-raised` + `--line-strong` (save bar), `--warn` (dirty count), `--ink-muted`, `--space-2|4|5`, `--radius-lg`.

## Do / Don't

- **Do:** Name the changed settings in the save bar.
- **Do:** Keep controls at a sensible width (ports ~200px, not full row).
- **Don't:** Show Save when nothing changed.
- **Don't:** Let users navigate away from unsaved edits silently.

## Related

[Field](../field/index.md) · [Switch](../switch/index.md) · [Checkbox & radio](../checkbox-radio/index.md) · [Steps](../steps/index.md) · [Toast](../toast/index.md)
