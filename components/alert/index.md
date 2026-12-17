# Alert

Inline banner inside the page or panel it concerns, for conditions that persist until something changes.

- **Category:** Feedback
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-alert`, `.fe-alert--ok|warn|err|info` · **JS:** none (dismiss and action are page/htmx wiring)

## When to use

- A condition the user should know about while on this page: node unreachable, cert expiring, deploy in progress.
- Form-level error after a failed submit.
- **Not** for one-off outcomes of an action. Use a [Toast](../toast/index.md).
- **Not** for empty or failed regions. Use an [Empty state](../empty-state/index.md).

## Anatomy

`tag` (mono level word) → `title` (the condition, with resource) → optional `body` (since when, cause, impact) → right slot: action button, × or empty `<span>`.

## Variants

| Class | Use for |
|---|---|
| `fe-alert--err` | Something is broken now. Not dismissible. |
| `fe-alert--warn` | Will break soon or degraded (cert in 6 days). |
| `fe-alert--ok` | Confirm a recovered condition in place. |
| `fe-alert--info` | Ongoing neutral process (rolling deploy). |
| `fe-alert` (note) | Static hint about a setting. |

## States

| State | Behavior |
|---|---|
| With action | Button fixes the condition in place (Renew now); busy state, then the alert updates its level. |
| Dismissible | × only on info/note; dismissal stored per user. |
| Resolved | Swap to `--ok` briefly, or remove when the condition clears. |

## UX rules

1. **Place it where the problem is.** A node alert goes on that node's page or panel, not in a global bar.
2. **Title is the condition, body is the evidence.** "sg-core-07 failed health check" / "3 failures since 14:02:11".
3. **Errors are not dismissible.** They leave when the condition clears.
4. **Offer the fix** as a button when one exists.
5. **Max two alerts per region.** More means summarize ("3 nodes unreachable") and link to the list.
6. **Level in words.** The tag says err/warn/ok/info; color alone is not enough.

## Accessibility

- Error alerts that appear after load use `role="alert"`; static ones need no role.
- × has `aria-label="Dismiss"`.

## Markup

```html
<div class="fe-alert fe-alert--warn">
  <span class="fe-alert__tag">warn</span>
  <div><div class="fe-alert__title">TLS certificate expires in 6 days</div>
       <div class="fe-alert__body">api.ferrite.local · expires 2026-12-23 00:00 UTC</div></div>
  <button class="fe-btn fe-btn--sm" hx-post="/certs/api/renew" hx-target="closest .fe-alert" hx-swap="outerHTML">Renew now</button>
</div>
```

## Tokens

`--ok|warn|err|info` and their `-soft` backgrounds, `--surface-raised` (note), `--line-strong`, `--radius-md`, `--space-3|4`.

## Do / Don't

- **Do:** Put the alert next to the affected content.
- **Do:** Pair level color with the tag word.
- **Don't:** Make errors dismissible.
- **Don't:** Stack more than two alerts in one region.

## Related

[Toast](../toast/index.md) · [Empty state](../empty-state/index.md) · [Badge](../badge/index.md)
