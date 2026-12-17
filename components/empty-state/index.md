# Empty state

What a region shows when it has nothing to list, and why: first run, no results, error, or no permission.

- **Category:** Feedback
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-empty`, `.fe-empty__glyph|title|body` · **JS:** none

## When to use

- Any list, table or panel that can have zero items.
- A region whose data failed to load (error variant).
- **Not** for a loading region. Use a [Skeleton](../skeleton/index.md).
- **Not** for page-wide outages. Use an [Alert](../alert/index.md) at the top of the page.

## Anatomy

`glyph` (mono tag: first run / no results / error / 403) → `title` (what is empty) → `body` (why, one or two sentences) → actions (one primary at most).

## Variants

| Variant | Title | Next step |
|---|---|---|
| First run | "No clusters yet" | Create (primary) + Read the guide |
| No results | "No nodes match “gpu-a100” in hn-edge" | Clear filters |
| Error | "Couldn’t load events" + request and status in mono | Retry |
| Permission | "You can't view audit logs" + required role | Request access |

## States

| State | Behavior |
|---|---|
| Retry busy | Button busy; on failure the error state stays and a toast reports the retry failure. |
| Recovered | Region swaps to data in place. |

## UX rules

1. **Say which kind of empty.** "No results" and "nothing exists yet" need different actions; a generic "No data" helps neither.
2. **Repeat the query and filters** in no-results, and offer Clear filters, not Create.
3. **Errors show the request and status** (`GET /v1/events → 503`) so the user can report it.
4. **Permission states name the role** needed and the user's current role.
5. **Keep the frame.** The panel header and title stay; only the body is empty.
6. **One primary action at most.**

## Accessibility

- Title is a real heading or `<p>` with strong weight; the glyph is decorative text.
- After Clear filters, move focus back to the filter input.

## Markup

```html
<div class="fe-empty">
  <span class="fe-empty__glyph">no results</span>
  <p class="fe-empty__title">No nodes match “gpu-a100” in hn-edge</p>
  <div class="fe-empty__body">Check the spelling or clear filters to search all 48 nodes.</div>
  <div class="fe-btn-group"><a class="fe-btn" href="/nodes" hx-boost="true">Clear filters</a></div>
</div>
```

## Tokens

`--ink`, `--ink-muted`, `--ink-faint`, `--line-strong` (glyph border), `--space-2|5|7`.

## Do / Don't

- **Do:** Pick the variant that matches the cause.
- **Do:** Keep the panel frame.
- **Don't:** Show an empty table header with no rows.
- **Don't:** Use illustrations or emoji.

## Related

[Skeleton](../skeleton/index.md) · [Alert](../alert/index.md) · [Table](../table/index.md) · [Search & filter](../search-filter/index.md)
