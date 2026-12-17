# Page states

One page showing the six states every data page must design for: ready, loading, empty, error, 403 and 404. Switch between them with the segmented control.

- **Category:** Layout · States
- **Reference:** [index.html](index.html) · [dark](index.dark.png) (loading) · [light](index.light.png) (loading) · open `index.html?state=error` etc.
- **CSS:** `ferrite.css` → `.fe-skel`, `.fe-empty`, `.fe-empty__glyph` · `ferrite.css` → `.fe-state`, `.fe-state__code`, `[hidden]` guard · **JS:** `.fe-seg` (`fe:change`), page script

## When to use

Reference for any page that loads data. Each state replaces only the content area; the shell, nav and page head stay.

## Regions

The [App shell](../app-shell/index.md) + page head (title and primary action) stay fixed. Only the block below the head changes.

## The six states

| State | What it shows | Primary action |
|---|---|---|
| **Ready** | Stats + table. | Create volume |
| **Loading** | Skeleton that mirrors the ready layout: same stat labels, same table header, grey bars where values go. `aria-busy="true"`. | Disabled |
| **Empty** | Glyph (`0 volumes`), title naming the scope, one sentence explaining what the resource is, the create action + a secondary import, a docs link. | Create volume |
| **Error** | Glyph `error · 503`, what failed, when, impact ("Other pages still work"), request ID copy, Retry. `role="alert"`. | Retry |
| **403** | Large mono code, which permission is missing, your current role, who can grant it. | Request access |
| **404** | Large mono code, the ID that was not found, likely reasons, where deleted items go. | Go to volumes |

## Interaction flow

- Segmented control switches state (also `?state=empty|error|403|404|loading` in the URL).
- Retry → loading → ready + toast. Request access → busy → toast naming who is notified.
- Page-head primary is disabled in loading and 403 (nothing to act on / not allowed).

## Components used

[Skeleton](../../components/skeleton/index.md) · [Empty state](../../components/empty-state/index.md) · [Segmented](../../components/segmented/index.md) · [Table](../../components/table/index.md) · [Stat](../../components/stat/index.md) · [Toast](../../components/toast/index.md)

## UX rules

1. **Skeletons mirror the real layout.** Same labels, same columns, so nothing jumps when data arrives. No spinners for page-level loads over 300 ms.
2. **Empty is a first-run moment.** Explain what the thing is and give the next step. Never just "No data".
3. **Errors say what, when, impact and next step**, plus a request ID for support. Never "Something went wrong".
4. **403 names the permission and the people who can grant it.** A dead end with no path is a bug.
5. **404 echoes the ID** so users can spot typos, and points to where deleted items are tracked.
6. **Keep the shell.** Users must be able to navigate away from any state.

## Responsive

States are centered blocks with max 420px text width; they work at any width.

## Accessibility

- Loading region: `aria-busy="true"` and `aria-label="Loading volumes"`.
- Error: `role="alert"` so it is announced once.
- Codes (403/404) are decorative; the title carries the meaning.

## Markup

```html
<div class="fe-stack" aria-busy="true"><div class="fe-stats"><div class="fe-stat"><span class="fe-stat__label">Volumes</span><span class="fe-skel fe-skel--num"></span></div></div></div>

<section class="fe-panel"><div class="fe-empty">
  <span class="fe-empty__glyph">0 volumes</span>
  <p class="fe-empty__title">No volumes in prod-apse1 yet</p>
  <p class="fe-empty__body">Volumes are block devices you attach to nodes.</p>
  <div class="fe-btn-group"><button class="fe-btn fe-btn--primary">Create volume</button></div>
</div></section>

<section class="fe-panel"><div class="fe-state" role="alert">
  <span class="fe-empty__glyph">error · 503</span><p class="fe-empty__title">Could not load volumes</p>
  <button class="fe-btn fe-btn--primary" hx-get="/volumes" hx-target="main" hx-select="main">Retry</button>
</div></section>
```

With htmx: return the empty/error fragment from the server with the right status; use `hx-target-error` or `htmx:responseError` to swap the error block.

## Tokens

`--surface-raised` (skeleton), `--ink-faint` (codes, glyph), `--line-strong` (dashed glyph border), `--err` (error glyph).

## Do / Don't

- **Do** distinguish "no data yet" from "no match for filters" (that one belongs in the [List page](../list-page/index.md) table frame).
- **Don't** show a blank page while loading.
- **Don't** blame the user ("You entered a wrong URL").

## Related

[List page](../list-page/index.md) · [Detail page](../detail-page/index.md) · [Dashboard](../dashboard/index.md) · [App shell](../app-shell/index.md)
