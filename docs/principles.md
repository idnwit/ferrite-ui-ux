# Ferrite — UI/UX principles

Ferrite is for **operators**: people who run clusters, nodes, services, pipelines, models and networks. They scan a lot, act occasionally, and need to trust every number on the screen. The interface should be *precise like a measuring instrument and quiet until something needs attention.*

Read this before building any screen. When a component doc and this file seem to disagree, this file wins.

---

## 1. Data is the interface

Every pixel serves reading the system's state. No illustrations, gradients, decorative icons, hero banners or marketing copy.

- Put the state of the system first and actions second.
- Show the real value and not a vague word: `71.4%`, not "high".
- If a pixel doesn't help someone read state or take an action, remove it.

## 2. Neutral first, color with meaning

Almost the whole screen is the gray ramp `bg` → `surface` → `surface-raised`. Color appears **only when it carries meaning**:

| Color | Meaning | Never use it for |
|---|---|---|
| `accent` (oxide) | The primary action, the current selection, links | Status, decoration |
| `ok` / `warn` / `err` / `info` | System status | Chart series, branding |
| `series-1..4` | Identity of a series in a chart | Status |
| `heat-0..4` | Magnitude | Categories |

**Status always pairs color with a word** (`running`, `unreachable`) or a mono level tag (`err`). A user with red-green color blindness must be able to read every state.

## 3. Dense, on a steady rhythm

Operators want to see 40 nodes on one screen, not 8 big cards.

- Use a 4px grid. Table rows are 32px, controls 28px, and controls inside tables 24px.
- Default to tables. Use cards (`fe-panel`) only to group *different* kinds of information.
- Content width is not capped: tables may use the whole screen.
- Keep space consistent: `space-4` inside panels, `space-5` between panels, `space-6` between sections.

## 4. Numbers are first-class

- Set every number, ID, hash, IP, version and timestamp in `font-mono` with `tabular-nums`. This keeps columns aligned and stops digits from jumping as they update.
- Right-align numeric table columns.
- Always show units: `1.84 ms`, `12.1 GiB`, `482k req/s`. Group thousands with a thin space: `18 442 019`.
- Show a missing value as an em dash `—`, never `0`, `null` or blank. Zero and unknown mean different things.
- Show timestamps as absolute UTC (or local with zone) and give relative time in a tooltip, or the other way round, but stay consistent within a screen.

## 5. State lives in attributes

Components read `aria-selected`, `aria-current`, `aria-expanded`, `aria-invalid`, `aria-busy`, `aria-sort`, `data-level`, `data-state` and `disabled`. Server templates only need to render the right attribute and never manage classes. This also gives correct accessibility for free.

## 6. Every action gets feedback, proportional to its risk

| Action risk | Confirm | Feedback |
|---|---|---|
| Safe, reversible (refresh, filter) | none | instant UI change |
| Mutating (restart, scale, save) | none, or inline | busy button → toast with outcome |
| Disruptive (drain, rollback) | dialog naming resource + impact | busy → toast, undo if possible |
| Irreversible (delete cluster, revoke key) | dialog + **type the resource name** | busy → toast; audit entry |

- Optimistic UI is fine for toggles, but revert visibly and say why if the server rejects the change.
- Never show a success message without the outcome: write "restarted in 4.2 s", not "Success".
- Errors say **what** failed, **where**, **since when** and **what to do next**.

## 7. Make every state explicit

Design all of these for each view: **loading** (a skeleton in the final layout's shape, not a centered spinner), **empty** (why it's empty and the next action), **partial** (some sources failed, so say which), **error** (retry, and what's affected), **no permission** (who to ask), **stale** (last updated N s ago).

## 8. Live data stays calm

- Values update in place and never reflow the layout. Use fixed-width mono numbers and `hx-swap="morph"`.
- When a row changes, flash `accent-soft` once (`.htmx-added`) and then stop.
- Log tails follow the bottom only while the user is already at the bottom. If they scroll up, pause and offer "Jump to latest".
- Honor `prefers-reduced-motion`: there should be no auto-moving content beyond the minimum.

## 9. Keyboard first

- Everything works with the keyboard. Focus is always visible (2px `focus` ring, 2px offset).
- `⌘K` / `Ctrl+K` opens the command palette. `/` focuses search. `Esc` closes the topmost layer.
- Arrow keys move inside tabs, menus and the palette. Enter activates.
- Dialogs trap focus and return it to the trigger when they close.

## 10. Make it easy to recover from mistakes

- Prefer undo (a toast action) to a confirm when the action can be undone.
- Put destructive actions in a separate place: the end of a menu, separated and in `err`, or a "Danger zone" at the end of settings.
- Keep form input on error. Validate on blur, not on every keystroke.
- Show a sticky save bar when a form is dirty. Warn before the user navigates away from unsaved changes.

## Voice and content

- **Short, technical, affirmative.** Write like a good log line: *what*, *where*, *since when*. Write "sg-core-07 not responding to health check since 14:02:11", not "Something went wrong!".
- **Buttons are specific verbs:** Deploy, Drain node, Rotate key. Never OK or Submit. In a confirm dialog, the button repeats the verb in the title.
- Write machine values exactly as the system returns them, lowercase and mono: `running`, `v2.14.0`, `10.0.4.11`.
- Keep the technical terms operators use (node, replica, P99, shard).
- No emoji, no exclamation marks, no "Oops" or "Whoops", and no blaming the user.
- Use sentence case for titles and labels. Use UPPERCASE only for mono `label` style (column headers, stat labels).

## Anti-patterns (reject in review)

- Gradients, glassmorphism, colored-left-border cards, emoji cards, big decorative icons.
- Status shown by color alone, or a red/green pair as the only difference.
- Spinners that replace the whole page. Layout shift when data loads.
- Pie or donut charts for more than 3 parts, dual Y axes, rainbow scales, 3D.
- Modals stacked on modals. A toast for an error that needs action (use an inline alert instead).
- Hard-coded hex colors in components. Use `var(--token)` only.
- "Are you sure?" dialogs that don't name the resource or its impact.
