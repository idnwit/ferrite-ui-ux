# Breadcrumb

The path from the root resource to the current page, in mono 12px above the page title.

- **Category:** Navigation
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-crumbs` · **JS:** none

## When to use

- Any page deeper than one level: cluster → region → node → GPU.
- **Not** on top-level pages reached from the nav (one crumb is noise). Not as a history trail. Crumbs show hierarchy, not where the user came from.

## Anatomy

`<nav aria-label="Breadcrumb"><ol class="fe-crumbs">` → `li > a` for ancestors → `li > span[aria-current="page"]` for the current page. Separators are CSS "/" so they aren't read aloud.

## Variants

| Variant | Use for |
|---|---|
| Full path | Up to 5 levels. |
| Collapsed middle `…` with `data-tip` | Deeper paths. Keep root + last two levels visible. |

## States

| State | Behavior |
|---|---|
| Ancestor link | ink-muted, ink on hover. |
| Current | ink, not a link, `aria-current="page"`. |
| Unknown name | Show the id (`node-031`), never an empty crumb. |

## UX rules

1. **Crumbs are machine names.** Use resource ids and names in mono lowercase (`hn-dc1-r12-07`), the same strings users grep for in logs.
2. **The last crumb is not a link.** Linking to the current page is a dead click.
3. **Each crumb is a real URL** the server can render alone, so deep links and reloads work.
4. **Collapse the middle, not the ends.** The root orients; the last levels are what the user is acting on.
5. **Don't duplicate the title.** The crumb trail ends with the current item; the title below may add status (`gpu3 · XID 79`).

## Accessibility

- `<nav aria-label="Breadcrumb">` around an ordered list.
- `aria-current="page"` on the last item.
- Separators are generated content, not text nodes.

## Markup

```html
<nav aria-label="Breadcrumb">
  <ol class="fe-crumbs">
    <li><a href="/clusters">clusters</a></li>
    <li><a href="/clusters/hn-dc1">hn-dc1</a></li>
    <li><span aria-current="page">hn-dc1-01</span></li>
  </ol>
</nav>
```

## Tokens

`--font-mono`, `--ink-faint` (separator), `--ink-muted` (links), `--ink` (current), `--space-1`.

## Do / Don't

- **Do:** Mirror the URL structure.
- **Do:** Put crumbs above the page title, inside the page head.
- **Don't:** Add a "Home" icon.
- **Don't:** Use breadcrumbs on pages one level deep.

## Related

[Nav](../nav/index.md) · [Tabs](../tabs/index.md) · [App shell layout](../../layouts/app-shell/index.md)
