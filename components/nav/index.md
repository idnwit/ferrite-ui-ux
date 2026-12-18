# Nav

Primary sidebar navigation: product mark, grouped page links with counts, and the current page highlighted.

- **Category:** Navigation
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-nav` · `assets/css/ferrite.css` → `.fe-nav__group`, `.fe-nav__toggle` · **JS:** none required (group collapse is a 6-line page script)

## When to use

- The left rail of every console page inside [App shell](../../layouts/app-shell/index.md). One per page.
- Links between top-level resources: Nodes, Jobs, Alerts, Settings.
- **Not** for switching views of one resource. Use [Tabs](../tabs/index.md). Not for the path to the current item. Use [Breadcrumb](../breadcrumb/index.md).

## Anatomy

`brand (10px accent mark + product name)` → `group header (toggle)` → `items (label · count)` → optional `foot (version · region)`. Width is `--sidebar` (224px), surface background, hairline right border.

## Variants

| Markup | Use for |
|---|---|
| `.fe-nav__section` (static label) | Short navs, under 8 items, that never need collapsing. |
| `.fe-nav__section--accent` | Privileged or elevated group such as Admin; swaps the leading 3px marker to `--accent`. |
| `.fe-nav__group > .fe-nav__toggle + .fe-nav__items` | Longer navs. The user collapses rarely used groups such as Admin. |
| `.fe-count[data-level="warn\|err"]` | A count that needs attention: open alerts, failed jobs. |

## States

| State | Markup | Behavior |
|---|---|---|
| Current | `aria-current="page"` | Accent-soft background, accent text and count. Set by the server. |
| Hover | `:hover` | Raised surface, ink text. |
| Focus | `:focus-visible` | 2px focus ring inset. |
| Group collapsed | `aria-expanded="false"` on the toggle | Items hidden, chevron points right. Persist per user (localStorage or a cookie). |
| Count unknown | `<span class="fe-count">—</span>` | Never show 0 when the value failed to load. |

## UX rules

1. **Two levels maximum.** Group → item. Group headers are visually distinct (`--ink`, uppercase semibold mono, leading marker, top divider between groups) and child items indent beneath them. A third level means the information architecture is wrong. Move it to tabs on the target page.
2. **Counts are signals, not decoration.** Show a count only when it changes a decision (open alerts, failed jobs). Colour it only when it needs attention, and keep the number visible so colour is never the only cue.
3. **Always show where the user is.** The current item is set server-side so it survives reloads and deep links. Never rely on client JS for this.
4. **Text first, no icon soup.** Labels are nouns of the resource ("Nodes", not "Manage nodes"). Icons for every item add scanning cost and no information.
5. **Never collapse to icon-only.** Operators share screenshots and pair on incidents; labels must be readable. On narrow screens the nav hides behind a menu button instead.
6. **Keep the group the user opened.** Collapse state is remembered, and the group holding the current page is always expanded.

## Accessibility

- Wrap in `<nav aria-label="Primary">`. Items are real `<a href>` links, so middle-click and open-in-new-tab work.
- Group toggles are `<button aria-expanded aria-controls>`.
- Counts are read as part of the link text ("Alerts 3"). Add `<span class="fe-sr">open</span>` if the meaning is not obvious.

## Markup

```html
<nav class="fe-nav" aria-label="Primary" hx-boost="true">
  <div class="fe-nav__brand"><span class="fe-mark"></span>ferrite-ops</div>
  <div class="fe-nav__group">
    <button class="fe-nav__toggle" aria-expanded="true" aria-controls="g-infra">Infrastructure</button>
    <div class="fe-nav__items" id="g-infra">
      <a class="fe-nav__item" href="/nodes" aria-current="page"><span>Nodes</span><span class="fe-count">48</span></a>
      <a class="fe-nav__item" href="/alerts"><span>Alerts</span><span class="fe-count" data-level="err">3</span></a>
    </div>
  </div>
</nav>
```

`hx-boost` swaps pages without a full reload; the server re-renders `aria-current`.

## Tokens

`--sidebar`, `--surface`, `--surface-raised` (hover), `--line`, `--line-control`, `--accent` / `--accent-soft` (current), `--ink`, `--ink-muted`, `--ink-faint`, `--err`, `--warn`, `--control-md`, `--radius-md`, `--focus`.

## Do / Don't

- **Do:** Use resource nouns as labels and keep the list under ~15 items.
- **Do:** Put the version and region in the foot so screenshots carry context.
- **Don't:** Nest three levels deep.
- **Don't:** Collapse the nav to an icon rail.
- **Don't:** Colour counts that are just totals.

## Related

[Tabs](../tabs/index.md) · [Breadcrumb](../breadcrumb/index.md) · [Badge](../badge/index.md) · [App shell](../../layouts/app-shell/index.md)
