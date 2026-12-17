# Drawer

Side sheet that slides over the right edge to show detail for one resource while the list stays visible.

- **Category:** Overlays
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-drawer` (+ `ferrite.css` for row hover/current) · **JS:** `data-fe-open`, `data-fe-close`; row-to-drawer wiring is page script

## When to use

- Detail of a row: node, job, alert, event. The user scans a list and peeks at items one by one.
- A medium edit form tied to a row (up to one screen).
- **Not** for confirmations. Use a [Dialog](../dialog/index.md).
- **Not** for content the user will work in for minutes (logs, config editor). Link to a full page; the drawer can offer "Open page →".

## Anatomy

`head` (resource name + mono ID/IP + ×) → scrolling `body` (status first, then key/value, then related panels such as recent log) → `foot` (hint + actions, danger last).

## Variants

| Variant | Use for |
|---|---|
| Detail | Read-only key/value + small panels. |
| Edit | Form in body, Save in foot. Closing with unsaved changes asks first. |
| Width | 520px default. Never wider than half the viewport. |

## States

| State | Behavior |
|---|---|
| Open | Modal `<dialog>`; source row gets `aria-current="true"` and stays highlighted. |
| Loading | Head renders immediately from the row's data; body shows [Skeleton](../skeleton/index.md) until detail arrives. |
| Error | [Empty state](../empty-state/index.md) error variant inside the body with Retry. |
| Step | ↑ / ↓ moves to the previous / next row without closing. |
| Closed | Esc, ×, backdrop. Focus returns to the row. |

## UX rules

1. **Keep the list visible.** The drawer's purpose is comparison: open, read, step to next. Don't navigate away.
2. **Head shows what was clicked** from data already on the client, so the drawer never opens blank.
3. **Status first.** Put status (with word) at the top of the body, then the numbers the user came for.
4. **Support stepping.** ↑ / ↓ (or j / k) to the next row saves a close-open cycle per item.
5. **Actions live in the foot**, the destructive one last and in danger style, and go through a confirm dialog.
6. **Deep link it.** Put the open resource in the URL (`?node=node-002`) so it can be shared.

## Accessibility

- `<dialog class="fe-drawer" aria-labelledby>`; focus is trapped while open.
- Rows that open a drawer are focusable (`tabindex="0"`) and open on Enter.
- On close, focus returns to the originating row, not to the page top.

## Markup

```html
<tr data-row-open tabindex="0" hx-get="/nodes/002/drawer" hx-target="#node-drawer .fe-drawer__body"
    onclick="Ferrite.openDialog('#node-drawer')">…</tr>

<dialog class="fe-drawer" id="node-drawer" aria-labelledby="dr-title">
  <div class="fe-drawer__head"><div id="dr-title">hn-edge-02</div><button class="fe-close" data-fe-close aria-label="Close">×</button></div>
  <div class="fe-drawer__body"><dl class="fe-kv">…</dl></div>
  <div class="fe-drawer__foot"><button class="fe-btn">View logs</button><button class="fe-btn fe-btn--danger">Drain node</button></div>
</dialog>
```

## Tokens

`--surface`, `--line`, `--line-strong`, `--overlay`, `--shadow-overlay`, `--accent-soft` (current row), `--space-3|4|5`, `--z-drawer`.

## Do / Don't

- **Do:** Highlight the source row while open.
- **Do:** Render the head from row data instantly.
- **Don't:** Open a drawer from a drawer.
- **Don't:** Put the primary workflow of a page in a drawer.

## Related

[Table](../table/index.md) · [Dialog](../dialog/index.md) · [Key-value](../key-value/index.md) · [Skeleton](../skeleton/index.md)
