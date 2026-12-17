# Steps

A numbered progress bar for a multi-step task (wizard), with Back / Next in the footer.

- **Category:** Inputs
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-steps` (+ `assets/css/ferrite.css` for `[hidden]` panes) · **JS:** page-local (validate, move, review)

## When to use

- Create flows with 3–5 dependent stages: create cluster, add data source, rotate certificates.
- Read-only progress of a running multi-stage operation (Upload → Verify → Apply → Done).
- **Not** for independent sections — use one [Form layout](../form-layout/index.md) page or [Tabs](../tabs/index.md). Not for 2 steps — use one form. Over 5 steps: the task is too big, split it.

## Anatomy

`ol.fe-steps` → `li` × 3–5 (auto-numbered `01`, `02`… in mono, 2px top bar) → step pane → footer: status text, Back (secondary), Next / final verb (primary, right).

## Variants

| Markup | Use for |
|---|---|
| Wizard (interactive) | Steps + panes + Back/Next. |
| Progress (static) | Steps only, driven by server state of a long operation. |

## States

| State | Markup | Look |
|---|---|---|
| Upcoming | — | Faint number, muted label, `--line-strong` bar. |
| Current | `aria-current="step"` | Accent bar and number, weight 500. |
| Done | `data-state="done"` | `--ink-muted` bar, full ink label; clickable to go back. |

## UX rules

1. **Next validates the current step only**, inline with the [Field](../field/index.md) error pattern, and focuses the first error. Never validate future steps.
2. **Back never loses input.** All panes stay in the DOM; only `hidden` toggles. Save a draft so a reload doesn't lose it either.
3. **Jump back, not forward.** Done steps are clickable; future steps are not, because they may depend on earlier answers.
4. **The last step is a review** of every value in a `fe-kv` list, and the primary button names the real action ("Create cluster"), not "Finish".
5. **Show position in words** ("step 2 of 4") in the header, for people who don't parse the bar.
6. **Finish with an outcome**: toast with numbers and ETA ("12 nodes in fra-02 · about 6 min"), then route to the new resource.

## Accessibility

- Use an ordered list; `aria-current="step"` marks the current item.
- Move focus to the first field of a new step, or to the error on failed validation.
- Back is disabled (not hidden) on step 1 so button positions stay fixed.

## Markup

```html
<ol class="fe-steps">
  <li data-state="done">Basics</li>
  <li aria-current="step">Nodes</li>
  <li>Network</li>
  <li>Review</li>
</ol>
<form hx-post="/clusters/new/step/2" hx-target="#wizard" hx-swap="outerHTML"> … 
  <button class="fe-btn" hx-get="/clusters/new/step/1">Back</button>
  <button class="fe-btn fe-btn--primary">Next</button>
</form>
```

## Tokens

`--line-strong` (upcoming bar), `--ink-muted` (done bar), `--accent` (current), `--ink-faint` (numbers), `--font-mono`, `--space-1|2`.

## Do / Don't

- **Do:** 3–5 steps, short noun labels.
- **Do:** Review step before the irreversible action.
- **Don't:** Let users skip ahead past unvalidated steps.
- **Don't:** Call the final button "Finish" or "Submit".

## Related

[Field](../field/index.md) · [Form layout](../form-layout/index.md) · [Key-value](../key-value/index.md) · [Button](../button/index.md)
