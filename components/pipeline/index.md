# Pipeline

The stages of one job (training run, deploy, data pipeline) as a connected strip, each with its state and a short meta line.

- **Category:** Visualization
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-pipe` · `ferrite.css` → clickable/selected step · **JS:** none to render

## When to use

- A job with 3–7 ordered stages where the user asks "where is it and did anything fail".
- **Not** for a user-driven multi-step form. Use [Steps](../steps/index.md). Not for timing detail. Use [Waterfall](../waterfall/index.md).

## Anatomy

`.fe-pipe` → `.fe-pipe__step[data-state]` × n → `.fe-pipe__name` (`.fe-dot` + name) + `.fe-pipe__meta` (duration, progress, or the failure reason).

| `data-state` | Look |
|---|---|
| `done` | ok dot |
| `running` | info-soft fill, pulsing info dot |
| `failed` | err-soft fill, err dot |
| `pending` | muted name |

## States

| State | Behavior |
|---|---|
| Selected | `aria-pressed="true"`, 2px accent underline; the panel below loads that stage's log. |
| Running | Meta updates live ("step 18 400 / 50 000"); the log follows. |
| Failed | Meta states the reason ("p99 7.2 ms > 5 ms"); later stages stay pending. A Retry action restarts from the failed stage. |
| Pending | Meta shows what it will do ("48 nodes") or "—". |

## UX rules

1. **The meta line answers the next question:** duration when done, progress when running, reason when failed.
2. **A failure stops the line.** Never show later stages as done or running after a failure.
3. **Retry from the failure, not from scratch**, and name the stage on the button ("Retry from Canary").
4. **Click a stage for its log.** The log panel sits directly under the pipeline.
5. **3–7 stages.** Group sub-steps into one stage with their own detail view.
6. **The pulse is the only motion**, and it stops with reduced motion; the word "running" stays.

## Accessibility

- Steps are `role="button" tabindex="0"` with `aria-label="Train, running"`.
- State is in text via the label and meta; dot colour is supplementary.

## Markup

```html
<div class="fe-pipe" hx-get="/runs/4127/pipeline" hx-trigger="every 5s" hx-swap="outerHTML">
  <div class="fe-pipe__step" data-state="done"><span class="fe-pipe__name"><span class="fe-dot"></span>Tokenize</span><span class="fe-pipe__meta">38m 51s</span></div>
  <div class="fe-pipe__step" data-state="running" role="button" tabindex="0" hx-get="/runs/4127/stages/train/log" hx-target="#stage-log">
    <span class="fe-pipe__name"><span class="fe-dot"></span>Train</span><span class="fe-pipe__meta">step 18 400 / 50 000</span>
  </div>
  <div class="fe-pipe__step" data-state="pending"><span class="fe-pipe__name"><span class="fe-dot"></span>Eval</span><span class="fe-pipe__meta">—</span></div>
</div>
```

## Tokens

`--ok`, `--info` / `--info-soft`, `--err` / `--err-soft`, `--ink-muted`, `--ink-faint`, `--line`, `--surface`, `--accent` (selected), `--radius-md`.

## Do / Don't

- **Do:** Put the failure reason in the failed step.
- **Do:** Keep the log one click away.
- **Don't:** Use a pipeline for a form wizard.
- **Don't:** Show more than 7 stages.

## Related

[Steps](../steps/index.md) · [Waterfall](../waterfall/index.md) · [Log](../log/index.md) · [Progress](../progress/index.md)
