# Spinner

Small rotating ring that says “working” for a specific element.

- **Category:** Feedback
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-spinner`, `.fe-spinner--lg`; built into `.fe-btn[aria-busy]` and `.htmx-indicator` · **JS:** none

## When to use

- Inside a busy button (built in).
- Next to a timestamp while a panel refreshes in the background.
- Inline with a label for a short wait ("Loading 3 regions…").
- **Not** for first load of a structured region. Use a [Skeleton](../skeleton/index.md).
- **Not** for long operations with known size. Use [Progress](../progress/index.md).

## Anatomy

12px ring (16px `--lg`), `--ink-muted` with a transparent segment, 700ms linear rotation, followed by a label.

## Variants

| Class | Size | Use for |
|---|---|---|
| `fe-spinner` | 12px | Inline text, buttons, table cells. |
| `fe-spinner--lg` | 16px | Panel body waiting. |

## States

| State | Behavior |
|---|---|
| Spinning | 700ms linear; reduced motion slows to 2 s. |
| Long wait | After ~10 s, add progress text ("attempt 2/3") or switch to Progress. |

## UX rules

1. **Always label it.** Say what is loading, in the same line.
2. **Never block the page.** No full-screen spinners; spin only the element that is waiting.
3. **Keep old data visible** during refresh; the spinner goes beside the timestamp.
4. **Smallest that works.** 12px is the default; nothing bigger than 16px.

## Accessibility

- Standalone: `role="status"` + `aria-label="Loading"`, or a visible label next to it.
- Busy buttons expose `aria-busy="true"`.

## Markup

```html
<span class="fe-panel__meta"><span class="fe-spinner htmx-indicator"></span> updated 14:02:11</span>
<button class="fe-btn" hx-post="/refresh">Refresh</button>  <!-- busy spinner is automatic -->
```

## Tokens

`--ink-muted`, `--radius-full`, `--dur-spin`.

## Do / Don't

- **Do:** Pair with text.
- **Do:** Use the built-in button busy state.
- **Don't:** Center a big spinner on an empty page.
- **Don't:** Blank data while refreshing.

## Related

[Button](../button/index.md) · [Skeleton](../skeleton/index.md) · [Progress](../progress/index.md)
