# Toast

Short, non-blocking message in the bottom-right corner that reports the outcome of an action.

- **Category:** Feedback
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-toasts`, `.fe-toast[data-level]` · **JS:** `Ferrite.toast({level, title, body, action, duration})` or `data-fe-toast='{…}'`

## When to use

- Outcome of an action the user just took: "hn-edge-01 restarted · 4.2 s".
- Undo for reversible bulk actions instead of a confirm dialog.
- **Not** for system conditions that persist (cluster degraded). Use an [Alert](../alert/index.md) on the affected page.
- **Not** for validation errors. Show them next to the field.

## Anatomy

`tag` (mono level word: ok / info / warn / err) → `title` (what happened, with the resource) → optional `body` (numbers, cause) → optional action button → ×.

## Variants

| Level | Use for | Timeout |
|---|---|---|
| `ok` | Action succeeded. | 5 s |
| `info` | Neutral notice, undo offers. | 5 s (undo: 8 s) |
| `warn` | Succeeded with caveats ("paused at 12/48"). | 5 s |
| `err` | Action failed. | Persists until dismissed |

## States

| State | Behavior |
|---|---|
| Enter | 120ms fade; newest at the bottom of the stack. |
| Hover | Pauses the auto-dismiss timer. |
| Action | Runs the callback (Undo, Retry) and removes the toast. |
| Dismiss | × or timeout. |

## UX rules

1. **Report the outcome with numbers.** "12 replicas synced · lag 0 ms", not "Success".
2. **Errors persist.** The user may be looking elsewhere, or needs to copy the error; auto-dismissing it loses it.
3. **Errors name what and where.** "Sync failed on shard 7: disk full (91 %)" plus Retry.
4. **Prefer undo over confirm** for reversible actions. Act immediately, offer Undo for 8 s.
5. **One toast per action.** Bulk actions report one summary toast, not one per item.
6. **Don't toast what the user can already see changing.** If the row updates in place, a toast is noise.

## Accessibility

- The stack is a `role="region"` labelled "Notifications".
- ok/info/warn use `role="status"` (polite); err uses `role="alert"` (assertive).
- Action and × buttons are real buttons reachable by Tab.

## Markup

```html
<button class="fe-btn" hx-post="/nodes/1/restart"
  data-fe-toast='{"level":"ok","title":"hn-edge-01 restarted","body":"Back to healthy in 4.2 s"}'>Restart</button>

<script>
Ferrite.toast({ level: "err", title: "Sync failed on shard 7", body: "replica fra-02-11 refused: disk full (91 %)",
  action: { label: "Retry", run: retrySync } });
Ferrite.toast({ level: "info", title: "3 alerts archived", duration: 8000, action: { label: "Undo", run: undo } });
</script>
```

## Tokens

`--surface`, `--line-strong`, `--shadow-overlay`, `--ok|info|warn|err` (tag), `--radius-lg`, `--space-2|3|4|5`, `--z-toast`.

## Do / Don't

- **Do:** Include the resource and a number in the title or body.
- **Do:** Keep errors until dismissed.
- **Don't:** Toast "Success" or "Error" alone.
- **Don't:** Use toasts for persistent system state.

## Related

[Alert](../alert/index.md) · [Button](../button/index.md) · [Dialog](../dialog/index.md) · [Progress](../progress/index.md)
