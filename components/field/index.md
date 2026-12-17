# Field

A labelled input: `fe-field` wraps a `<label>`, one control (`fe-input`, `fe-select`, `fe-textarea`) and a `fe-help` line.

- **Category:** Inputs
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-field`, `.fe-input`, `.fe-select`, `.fe-textarea`, `.fe-input-group` (suffix unit: `assets/css/ferrite.css` → `.fe-addon--suffix`) · **JS:** none (validation is server-side or page-local)

## When to use

- Any free value the user types or picks from a short list: names, hostnames, ports, timeouts, paths.
- Use `fe-select` for 2–15 known options. Above that, use a searchable [Dropdown](../dropdown/index.md).
- **Not** for on/off settings ([Switch](../switch/index.md)) or 2–5 mutually exclusive views ([Segmented](../segmented/index.md)).

## Anatomy

`label` (13px, 500, noun, optional `*`) → control (28px, `--line-control` border) → `fe-help` (12px, muted; turns into the error text when invalid).

## Variants

| Markup | Use for |
|---|---|
| `fe-input` | Human text: names, descriptions. |
| `fe-input fe-input--mono` | Machine values: hostname, IP, path, key, port, numbers. Add `spellcheck="false"`. |
| `fe-select` | Short fixed lists. |
| `fe-textarea` | Multi-line config, flags, notes. Mono by default. |
| `fe-input-group` + `fe-addon` | Fixed prefix (`/var/`, `https://`). Suffix unit (`ms`, `GiB`): `fe-addon fe-addon--suffix` after the input. |

## States

| State | Markup | Behavior |
|---|---|---|
| Hover | — | Border goes to `--ink-muted`. |
| Focus | `:focus-visible` | 2px `--focus` outline. |
| Invalid | `aria-invalid="true"` + `fe-help fe-help--err` | Red border; help text replaced by how to fix it. |
| Disabled / read-only | `disabled` / `readonly` | 50% opacity; say why in help text. |
| Required | `required` + visual `*` | Error on blur if empty. |

## UX rules

1. **Labels are always visible.** Placeholders are examples ("e.g. sg-core-07"), never the label: they vanish while typing.
2. **Validate on blur, re-validate on input.** Errors during first typing punish the user for being unfinished. Once shown, an error clears the moment the value is valid.
3. **Error text says how to fix it** and echoes the bad value: "Port must be 1024–65 535. Got 80800." Not "Invalid input".
4. **Units are never typed.** Put them in a suffix addon or the label; the value stays a bare number the backend can parse.
5. **Submit validates everything** and moves focus to the first invalid field, with a count near the button.
6. **Server is the source of truth.** Client checks are a courtesy; return the field from the server with htmx for real validation.

## Accessibility

- `<label for>` matches the control `id`. The help line is linked with `aria-describedby`.
- Invalid controls carry `aria-invalid="true"`; the summary line uses `role="status"`.
- The `*` is `aria-hidden`; `required` carries the semantics.

## Markup

```html
<div class="fe-field" hx-target="this" hx-swap="outerHTML">
  <label for="port">Port</label>
  <input id="port" name="port" class="fe-input fe-input--mono" required aria-describedby="port-h"
         hx-post="/validate/port" hx-trigger="change">
  <span class="fe-help" id="port-h">1024–65 535.</span>
</div>
<!-- server reply when invalid: same block with aria-invalid="true" and class="fe-help fe-help--err" -->
```

## Tokens

`--line-control`, `--ink-muted` (hover), `--focus`, `--err`, `--ink-faint` (placeholder), `--surface-raised` (addon), `--font-mono`, `--radius-md`, `--space-1`.

## Do / Don't

- **Do:** Short noun labels: "Request timeout", "Data path".
- **Do:** Mono for anything a machine reads.
- **Don't:** Validate on every keystroke before first blur.
- **Don't:** Write "Invalid value" — name the rule and the bad value.

## Related

[Form layout](../form-layout/index.md) · [Checkbox & radio](../checkbox-radio/index.md) · [Switch](../switch/index.md) · [Search & filter](../search-filter/index.md)
