# Tabs

Switch between views of one resource (Overview, Events, Logs, Config) with a 2px accent underline on the selected tab.

- **Category:** Navigation
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-tabs`, `.fe-tab` · **JS:** `ferrite.js` handles any `[role="tablist"]` (click, ← →, `aria-controls` panels, `fe:change` event)

## When to use

- Several facets of the same object that don't need to be seen at once.
- Status filters over one list (Running / Queued / Failed) where each has a count.
- **Not** for moving between different resources. Use [Nav](../nav/index.md). Not for two options of a setting. Use [Segmented](../segmented/index.md).

## Anatomy

`tablist (hairline bottom border)` → `tab (label · optional count)` → `tabpanel` per tab. The selected tab has ink text and a 2px accent underline.

## Variants

| Markup | Use for |
|---|---|
| Client panels: `aria-controls` + `hidden` | Small panels already in the page. |
| Server panels: `hx-get` per tab, `hx-push-url` | Heavy panels (logs, metrics). The server returns tablist + panel so selection is always correct. |
| With `.fe-count` | Filters and collections: Events 5, Failed 2. |

## States

| State | Markup | Behavior |
|---|---|---|
| Selected | `aria-selected="true"`, `tabindex="0"` | Ink text, accent underline. Others get `tabindex="-1"`. |
| Hover | `:hover` | Ink text, no underline. |
| Focus | `:focus-visible` | Inset focus ring. |
| Loading panel | skeleton in the panel | Keep the tab selected; show [Skeleton](../skeleton/index.md) in the panel, not a spinner on the tab. |
| Empty panel | [Empty state](../empty-state/index.md) | Explain why and what to do. Don't hide the tab. |

## UX rules

1. **Tabs are views, not steps.** Order doesn't imply progress. For sequences use [Steps](../steps/index.md).
2. **Max 7 tabs, no tabs inside tabs.** More than 7 means the resource needs sub-pages in the nav.
3. **Every tab has a URL.** Use `hx-push-url` or a hash, so a reload, a shared link or a back button lands on the same view.
4. **Counts don't shift layout.** Use tabular mono digits. A count that is unknown shows "—", never 0.
5. **Don't hide empty tabs.** Stable positions build muscle memory. An empty Events tab shows an empty state.
6. **Lazy panels load on first open** and keep their content when switching back, so returning is instant.

## Accessibility

- `role="tablist"` with `aria-label`; tabs are `<button role="tab" aria-controls aria-selected>`; panels `role="tabpanel" aria-labelledby`.
- Roving tabindex: Tab enters the selected tab, ← → move and activate, Tab again moves into the panel.

## Markup

```html
<div class="fe-tabs" role="tablist" aria-label="Node hn-edge-02">
  <button class="fe-tab" role="tab" id="tab-ov" aria-controls="p-ov" aria-selected="true">Overview</button>
  <button class="fe-tab" role="tab" id="tab-ev" aria-controls="p-ev" aria-selected="false">Events <span class="fe-count">5</span></button>
</div>
<div role="tabpanel" id="p-ov" aria-labelledby="tab-ov">…</div>
<div role="tabpanel" id="p-ev" aria-labelledby="tab-ev" hidden>…</div>

<!-- server-driven -->
<div id="node-tabs" hx-target="#node-tabs" hx-swap="outerHTML">
  <div class="fe-tabs" role="tablist">
    <button class="fe-tab" role="tab" aria-selected="true" hx-get="/nodes/7/overview" hx-push-url="true">Overview</button>
  </div>
  <div role="tabpanel">…</div>
</div>
```

## Tokens

`--line` (tablist border), `--accent` (underline), `--ink`, `--ink-muted`, `--ink-faint` (count), `--space-4` (gap), `--focus`.

## Do / Don't

- **Do:** Keep labels to one or two words.
- **Do:** Show counts where they change a decision.
- **Don't:** Use tabs as a wizard.
- **Don't:** Colour tab labels by status. Put the status in the panel or in a coloured count.

## Related

[Nav](../nav/index.md) · [Segmented](../segmented/index.md) · [Panel](../panel/index.md) · [Steps](../steps/index.md)
