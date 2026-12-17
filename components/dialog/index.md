# Dialog

Modal window on native `<dialog>` for a short form or a confirm step. It blocks the page until the user decides.

- **Category:** Overlays
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-dialog`, `.fe-dialog--lg` · **JS:** `data-fe-open`, `data-fe-close`, `data-fe-confirm` (built in, `assets/js/ferrite.js`)

## When to use

- Confirm a destructive or disruptive action (Drain, Delete, Rotate keys).
- A short form of at most about 5 fields that belongs to the current context (Edit labels).
- Review a diff before Apply (`fe-dialog--lg`).
- **Not** for reading detail about a row. Use a [Drawer](../drawer/index.md), which keeps the list in view.
- **Not** for long forms or multi-step flows. Use a page.
- **Not** for reporting outcomes. Use a [Toast](../toast/index.md) or an [Alert](../alert/index.md).

## Anatomy

`head` (title as a question or task + × close) → `body` (impact in plain numbers, optional fields) → `foot` (Cancel, then the action verb on the right).

## Variants

| Variant | Use for |
|---|---|
| Standard | Short form. Primary button in the foot. |
| Confirm | Reversible but disruptive actions. `fe-btn--danger` in the foot, focus starts on Cancel. |
| Type-to-confirm | Irreversible actions. An input with `data-fe-confirm="<resource-name>"` enables the button marked `data-fe-confirm-target` only on an exact match. |
| `fe-dialog--lg` | 720px; diff or config review. |

## States

| State | Behavior |
|---|---|
| Open | `showModal()`; backdrop `--overlay`; focus moves to `[autofocus]` or the first input. |
| Busy | Action button gets `aria-busy="true"`; the dialog stays open until the request returns. |
| Error | Keep the dialog open and show an [Alert](../alert/index.md) in the body. Never close and lose the user's input. |
| Closed | Esc, ×, Cancel or backdrop click. Focus returns to the trigger. |

## UX rules

1. **Title is the question, with the resource name.** "Drain hn-edge-02?", not "Are you sure?". The user must be able to answer from the title alone.
2. **Body states the impact in numbers.** "12 running jobs will be rescheduled." If there is no impact worth stating, you probably don't need a dialog.
3. **Button repeats the verb.** "Drain node", never "OK" or "Yes". Cancel on the left, action on the right.
4. **Match friction to risk.** Reversible → no dialog, use undo ([Toast](../toast/index.md)). Disruptive → confirm. Irreversible → type the resource name. Typing a name forces the user to read which resource they are about to destroy.
5. **Default focus on the safe choice** for destructive dialogs, so a stray Enter does nothing harmful.
6. **One dialog at a time.** Never open a dialog from a dialog; move the second step into the same dialog body.
7. **Don't close on failure.** Show the error inside and keep fields filled.

## Accessibility

- Native `<dialog>` with `showModal()` gives focus trapping, Esc and `inert` background for free.
- `aria-labelledby` points at the title. The × button has `aria-label="Close"`.
- Type-to-confirm label states the exact phrase; do not disable paste.

## Markup

```html
<button class="fe-btn fe-btn--danger" data-fe-open="#delete-cluster">Delete cluster</button>

<dialog class="fe-dialog" id="delete-cluster" aria-labelledby="dc-title">
  <div class="fe-dialog__head"><h2 class="fe-dialog__title" id="dc-title">Delete cluster prod-hn-01?</h2>
    <button class="fe-close" data-fe-close aria-label="Close">×</button></div>
  <div class="fe-dialog__body">
    <div>48 nodes and 312 volumes are deleted. This cannot be undone.</div>
    <label class="fe-field"><span class="fe-label-text">Type <b>prod-hn-01</b> to confirm</span>
      <input class="fe-input fe-input--mono" data-fe-confirm="prod-hn-01" autocomplete="off"></label>
  </div>
  <div class="fe-dialog__foot">
    <button class="fe-btn" data-fe-close>Cancel</button>
    <button class="fe-btn fe-btn--danger" data-fe-confirm-target disabled
            hx-delete="/clusters/prod-hn-01" hx-target="body">Delete cluster</button>
  </div>
</dialog>
```

## Tokens

`--surface`, `--surface-raised` (foot), `--line`, `--line-strong`, `--overlay`, `--shadow-overlay`, `--radius-lg`, `--space-3|4`, `--z-dialog`.

## Do / Don't

- **Do:** Name the resource and the impact in the dialog.
- **Do:** Use type-to-confirm for anything irreversible.
- **Don't:** Write "Are you sure?" titles or OK/Cancel buttons.
- **Don't:** Stack dialogs or put a table inside one.
- **Don't:** Use a dialog to show success; use a toast.

## Related

[Button](../button/index.md) · [Drawer](../drawer/index.md) · [Toast](../toast/index.md) · [Alert](../alert/index.md) · [Dropdown menu](../dropdown/index.md)
