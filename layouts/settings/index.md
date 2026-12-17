# Settings

A long form split into titled sections with a sticky section nav, a save bar that appears only when something changed, and a separated danger zone with type-to-confirm delete.

- **Category:** Layout · Settings
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `ferrite.css` → `.fe-settings`, `.fe-subnav`, `.fe-section`, `.fe-savebar--float`, `.fe-danger`, `.fe-danger__row` · `ferrite.css` → `.fe-field`, `.fe-input`, `.fe-switch`, `.fe-choice` · **JS:** `data-fe-confirm`, `data-fe-open`; page script for dirty tracking

## When to use

- Configuration of a cluster, project, org or user: many fields, edited rarely, saved together.
- **Not** for a single toggle (apply instantly with a toast) or a create flow (use [Create wizard](../create-wizard/index.md)).

## Regions

```
Cluster settings
┌ General       ┐ ┌ General          │ Display name [prod-apse1        ]  ┐
│ Health checks │ │ Name and place…  │ Cluster ID   cl_7f3a… copy          │
│ Notifications │ ├──────────────────┼─────────────────────────────────────┤
│ Access        │ │ Health checks    │ Interval [s|5]  Failure threshold   │
│ Danger zone   │ └──────────────────┴─────────────────────────────────────┘
└───────────────┘ ┌ Danger zone (red border) ─ Transfer · Delete cluster ──┐
                  [ 2 unsaved changes · leaving discards  Discard [Save] ]  ← sticky, only when dirty
```

## Information hierarchy

Section title + one-line description on the left explain *why* the fields exist; fields on the right. Read-only identity (ID) appears as copyable code, not a disabled input. The danger zone is last, visually separated, and never mixed with normal fields.

## Interaction flow

1. Edit any field → save bar slides in showing the number of changed fields. Reverting a value back removes it from the count.
2. **Save** validates first. Invalid fields get `aria-invalid`, an inline message saying what is wrong and what was received, and focus.
3. Busy state on Save, then a toast with what was saved (`Saved 2 changes · rev 15`). Save bar hides.
4. **Discard** resets the form to the last saved values.
5. Leaving with unsaved changes triggers the browser `beforeunload` prompt.
6. Section nav highlights the section in view (scroll-spy) and jumps on click.
7. **Delete cluster** opens a dialog with an error alert listing exactly what will be destroyed; the confirm button enables only when the cluster name is typed exactly.

## Components used

[Field](../../components/field/index.md) · [Form layout](../../components/form-layout/index.md) · [Switch](../../components/switch/index.md) · [Checkbox / radio](../../components/checkbox-radio/index.md) · [Alert](../../components/alert/index.md) · [Dialog](../../components/dialog/index.md) · [Toast](../../components/toast/index.md) · [Button](../../components/button/index.md)

## States

| State | Behavior |
|---|---|
| Clean | No save bar. Nothing to click. |
| Dirty | Save bar visible with count. |
| Invalid | Inline error under the field, red border, focus moved there. Save bar stays. |
| Saving | Save button busy, other buttons stay enabled. |
| Saved | Toast, save bar hides, new values become the baseline. |
| No permission | Fields render read-only with a single alert at top: "You need `cluster.admin` to change settings." |

## UX rules

1. **Explicit save for forms, instant apply for single toggles.** Mixing both on one page confuses; this page saves everything together.
2. **The save bar appears only when there is something to save.** A permanently visible disabled Save button is noise.
3. **Count the changes.** "2 unsaved changes" tells users whether their edit registered.
4. **Danger zone is a separate panel** with a red border, at the bottom, each action with its consequence spelled out.
5. **Type the name to delete.** Not "type DELETE": typing the name proves you are on the right resource.

## Responsive

- < 900: section nav becomes a horizontal scroller on top; section title stacks above fields.

## Accessibility

- Every input has a `<label for>`; help text linked by proximity (add `aria-describedby` in production).
- Radio groups use `<fieldset>` + `<legend>`.
- Save bar is `role="region" aria-label="Unsaved changes"`.

## Markup

```html
<form hx-patch="/clusters/prod-apse1" hx-target="this" hx-swap="outerHTML">
  <section class="fe-panel">
    <div class="fe-section" id="general">
      <div><h2 class="fe-section__title">General</h2><p class="fe-section__desc">Name and placement.</p></div>
      <div class="fe-section__fields">
        <div class="fe-field"><label for="name">Display name</label><input class="fe-input" id="name" name="name"></div>
      </div>
    </div>
  </section>
  <div class="fe-savebar fe-savebar--float" hidden>…<button class="fe-btn fe-btn--primary">Save changes</button></div>
</form>
```

## Tokens

`--err` (danger border, errors), `--shadow-overlay` (save bar, it floats), `--surface-raised` (active section link), `--space-5/6`.

## Do / Don't

- **Do** show the effect of a value in its help text ("Changing region requires a full migration").
- **Don't** auto-save long forms silently.
- **Don't** put destructive actions in the save bar.

## Related

[Detail page](../detail-page/index.md) · [Create wizard](../create-wizard/index.md) · [Login](../login/index.md)
