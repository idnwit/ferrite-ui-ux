# Create wizard

A multi-step create flow with per-step validation, a review step that summarizes every choice, a cost estimate and a manifest diff before anything is created.

- **Category:** Layout · Create flow
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `ferrite.css` → `.fe-steps`, `.fe-panel`, `.fe-kv`, `.fe-diff`, `.fe-alert` · `ferrite.css` → `.fe-wizard`, `.fe-wizard__foot`, `.fe-options`, `.fe-option` · **JS:** page script (step state, validation, review)

## When to use

- Creating a resource with 8+ fields in distinct groups (source, resources, network), where later choices depend on earlier ones.
- **Not** for 1–5 fields; use a [Dialog](../../components/dialog/index.md) or a single form page.

## Regions

```
crumbs / Create deployment                                      Cancel
01 Source ── 02 Resources ── 03 Network ── 04 Review     ← steps, current in accent
┌ Step panel: title · "step 2 of 4"                          ┐
│ fields / option cards                                       │
└─────────────────────────────────────────────────────────────┘
[Back]                                  Draft saved locally  [Continue]
```

Review step: info alert with monthly cost, key-value summary with an **edit** link per row, manifest diff vs template with copy.

## Interaction flow

1. **Continue** validates the current step only. Errors show inline with focus on the first bad field. Users cannot skip ahead past an invalid step.
2. **Enter** in a field = Continue.
3. **Back** never loses values.
4. Dependent fields enable only when their parent is set (Hostname enables when "Expose publicly" is on), and the help text says so.
5. **Review** shows every value; each **edit** link jumps to its step. Returning to Review recomputes summary, cost and diff.
6. **Create deployment** shows busy, then a toast with the outcome, ETA and a "View deployment" action.
7. **Cancel** asks before discarding a draft.

## Components used

[Steps](../../components/steps/index.md) · [Field](../../components/field/index.md) · [Checkbox / radio](../../components/checkbox-radio/index.md) · [Switch](../../components/switch/index.md) · [Key-value](../../components/key-value/index.md) · [Diff](../../components/diff/index.md) · [Alert](../../components/alert/index.md) · [Dialog](../../components/dialog/index.md) · [Toast](../../components/toast/index.md)

## States

- Step states via attributes: `aria-current="step"` (current), `data-state="done"` (completed), default (upcoming).
- Invalid step: `aria-invalid` on fields + `fe-help--err` text.
- Creating: primary busy. Failed create: error alert at top of the Review step with the server message; values remain.

## UX rules

1. **4 steps maximum**, the last always Review. More steps means the resource model is too complex for a wizard.
2. **Show the cost and the diff before the commit.** The review step is where users catch mistakes; make it scannable (mono values, edit links).
3. **Option cards for choices with trade-offs** (size: vCPU · memory · price on one line). Radios alone hide the trade-off.
4. **Name rules up front** ("cannot change later"), not after the error.
5. **Primary label changes on the last step** from "Continue" to the actual verb ("Create deployment").

## Responsive

Max width 880px. Option cards wrap with `auto-fill, minmax(200px, 1fr)`. Under 600px steps show numbers only.

## Accessibility

- Steps are an `<ol>`; current step uses `aria-current="step"`.
- Option cards are labels wrapping real radios (keyboard and screen readers work natively).
- On step change, focus moves to the first field of the new step.

## Markup

```html
<ol class="fe-steps"><li data-state="done">Source</li><li aria-current="step">Resources</li><li>Network</li><li>Review</li></ol>
<section class="fe-panel"><header class="fe-panel__head"><h2 class="fe-panel__title">Resources</h2><span class="fe-panel__meta">step 2 of 4</span></header>
  <div class="fe-panel__body"><div class="fe-options">
    <label class="fe-option"><span class="fe-option__head"><input type="radio" class="fe-radio" name="size" value="medium" checked>medium</span><span class="fe-option__meta">4 vCPU · 8 GiB · $0.16/h</span></label>
  </div></div></section>
<div class="fe-wizard__foot"><button class="fe-btn">Back</button><span class="fe-spacer"></span><button class="fe-btn fe-btn--primary" hx-post="/deployments/draft/step/2" hx-target=".fe-wizard">Continue</button></div>
```

## Tokens

`--accent` (current step, selected option border), `--accent-soft` (selected option), `--ok-soft`/`--err-soft` (diff lines), `--line-strong`.

## Do / Don't

- **Do** persist the draft so a reload does not lose work.
- **Don't** validate future steps on the current step.
- **Don't** hide Back on the review step.

## Related

[List page](../list-page/index.md) · [Settings](../settings/index.md) · [Detail page](../detail-page/index.md)
