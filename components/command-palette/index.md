# Command palette

Keyboard-first launcher on ⌘K / Ctrl K: jump to pages, run actions, find resources by name.

- **Category:** Overlays
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-cmdk`, `.fe-cmdk__input|list|group|item|foot` · **JS:** `data-fe-cmdk` on the `<dialog>` (Ctrl/⌘K, filter, ↑ / ↓, Enter)

## When to use

- Every console with more than a handful of pages: power users navigate faster by name than by sidebar.
- Run common actions on resources (Restart sg-core-07) without hunting for the row.
- **Not** a replacement for visible navigation. Everything in the palette also exists in the UI.

## Anatomy

Input (placeholder "Type a command or search…") → list with mono group labels (Navigate, Actions, Resources) → items (label left, mono meta right: shortcut, scope or IP) → foot with key hints.

## Variants

| Group | Items |
|---|---|
| Navigate | "Go to Nodes" + `g n` shortcut |
| Actions | Verb + resource; destructive ones end with … and open the normal confirm dialog |
| Resources | Resource names with mono ID/IP; Enter opens the detail page or drawer |

## States

| State | Behavior |
|---|---|
| Open | Ctrl/⌘K anywhere (toggles). Focus in input, first item selected. |
| Filtering | Substring match; groups with no matches hide; first visible item selected. |
| No match | Empty state "No commands match" with a hint. |
| Run | Enter or click runs, closes, focus returns. Esc closes and clears the query. |

## UX rules

1. **One shortcut, everywhere.** ⌘K / Ctrl K on every page; show the hint in the top bar search.
2. **Verb first.** "Restart sg-core-07", "Go to Logs". Users type the verb.
3. **Group and cap results.** Navigate, Actions, Resources; at most ~8 per group.
4. **Destructive commands still confirm.** The palette is a shortcut to the action, not around its safety.
5. **Show shortcuts in the meta column** so users graduate from the palette to direct keys.
6. **Reset on close.** Opening again starts with an empty query.

## Accessibility

- `<dialog>` with `aria-label="Command palette"`; input `role="combobox"` with `aria-controls` the list.
- List `role="listbox"`, items `role="option"` with `aria-selected` tracking the highlight.
- Fully operable by keyboard; mouse hover does not steal selection.

## Markup

```html
<dialog class="fe-cmdk" data-fe-cmdk aria-label="Command palette">
  <input class="fe-cmdk__input" placeholder="Type a command or search…" role="combobox" aria-controls="cmdk-list" aria-expanded="true">
  <div class="fe-cmdk__list" role="listbox" id="cmdk-list">
    <div class="fe-cmdk__group">Navigate</div>
    <div class="fe-cmdk__item" role="option" aria-selected="true"><span>Go to Nodes</span><span class="fe-meta">g n</span></div>
    <div class="fe-cmdk__group">Actions</div>
    <div class="fe-cmdk__item" role="option" hx-post="/nodes/7/restart"><span>Restart sg-core-07</span><span class="fe-meta">node</span></div>
    <div class="fe-cmdk__empty fe-empty" hidden><p class="fe-empty__title">No commands match</p></div>
  </div>
  <div class="fe-cmdk__foot"><span><span class="fe-kbd">↑</span> <span class="fe-kbd">↓</span> move</span><span><span class="fe-kbd">↵</span> run</span><span><span class="fe-kbd">esc</span> close</span></div>
</dialog>
```

## Tokens

`--surface`, `--surface-raised` (selected), `--line`, `--line-strong`, `--ink-faint` (group, meta), `--overlay`, `--shadow-overlay`, `--radius-lg|md`.

## Do / Don't

- **Do:** Mirror every command in the visible UI.
- **Do:** Show shortcuts in meta.
- **Don't:** Skip confirm for destructive commands.
- **Don't:** Fuzzy-match so loosely that results look random.

## Related

[Dialog](../dialog/index.md) · [Search & filter](../search-filter/index.md)
