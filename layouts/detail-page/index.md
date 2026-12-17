# Detail page

Everything about one resource: identity and status in the header, actions on the right, and tabbed sections for overview, metrics, logs, events and config.

- **Category:** Layout · Resource detail
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `ferrite.css` → `.fe-pagehead`, `.fe-tabs`, `.fe-kv`, `.fe-chart`, `.fe-log`, `.fe-timeline`, `.fe-code` · `ferrite.css` → `.fe-livebadge`, `[hidden]` guard · **JS:** tabs (`role="tablist"`), `data-fe-menu`, `data-fe-confirm`, `data-fe-copy`

## When to use

- The destination of a row in a [List page](../list-page/index.md): a node, deployment, volume, job.
- **Not** for quick look-ups; use the list page drawer for that.

## Regions

```
crumbs: prod-apse1 / nodes / hn-edge-02
hn-edge-02  ● High load                       [Restart] [Cordon] [More ▾]
node-002 copy · 10.0.4.12 · created 2026-09-02 by giang
Overview | Metrics | Logs | Events 5 | Config
───────────────────────────────────────────────────────────────────────
stats strip
chart (2/3)                                   │ properties key-value (1/3)
```

## Information hierarchy

1. Name and current status (title line). Status changes when actions run (Cordon → `Cordoned`).
2. Identity line: copyable ID, address, provenance. Faint, mono.
3. Tabs: **Overview** (default, answers "is it ok?"), **Metrics** (trends), **Logs** (live tail), **Events** (what happened), **Config** (what is it set to).

## Interaction flow

- **Tabs** switch with click or ←/→. Panels lazy-render on first view (Metrics draws charts when shown). Keep the active tab in the URL hash (`#logs`) so links land on it.
- **Actions:** frequent, safe actions are buttons (Restart shows busy state, then a toast). Rare or dangerous ones go in **More ▾**. Disabled items carry a tooltip that says why.
- **Destructive:** "Decommission" opens a dialog that names the impact and requires typing the resource name (`data-fe-confirm`).
- **Logs:** tail auto-scrolls only while the user is at the bottom. Pause stops appending. Level filter is a segmented control.
- **Copy:** ID, SSH command and "Copy all" properties use `data-fe-copy` and confirm with "copied".

## Components used

[Breadcrumb](../../components/breadcrumb/index.md) · [Hash](../../components/hash/index.md) · [Dropdown](../../components/dropdown/index.md) · [Tabs](../../components/tabs/index.md) · [Stat](../../components/stat/index.md) · [Chart](../../components/chart/index.md) · [Key-value](../../components/key-value/index.md) · [Log](../../components/log/index.md) · [Timeline](../../components/timeline/index.md) · [Code](../../components/code/index.md) · [Dialog](../../components/dialog/index.md)

## States

- **Loading:** header renders from the list data you already have; tab content skeletons.
- **Not found / no access:** full-page 404 / 403 from [States](../states/index.md), keeping the shell.
- **Resource busy** (restarting, draining): status word changes, actions that conflict are disabled with a reason.
- **Missing fields:** `—` in key-value (`Owner —`).

## UX rules

1. **Status sits next to the name.** Users read them together; never move status into a panel.
2. **At most 2 buttons + More.** The header stays readable; destructive items live at the bottom of the menu, in red, after a separator.
3. **Overview answers "is it healthy" without scrolling** at 1440×900.
4. **Live data says it is live** (`● live` badge) and can be paused. Paused data says `paused`.
5. **Type-to-confirm for irreversible actions**, with the impact in numbers ("12 running jobs").

## Responsive

- < 1100: overview grid stacks (properties under the chart). Tabs scroll horizontally.
- < 900: header actions wrap under the title; More menu absorbs Restart/Cordon.

## Accessibility

- Tabs use `role="tablist"`/`tab`/`tabpanel` with `aria-controls`; inactive panels are `hidden`.
- Log container is `role="log"`; do not set `aria-live="polite"` on a fast tail (it floods screen readers).
- Menu items that are unavailable use `aria-disabled="true"`, not `disabled`, so they stay focusable and the tooltip is reachable.

## Markup

```html
<div class="fe-tabs" role="tablist">
  <button class="fe-tab" role="tab" aria-selected="true" aria-controls="t-ov">Overview</button>
  <button class="fe-tab" role="tab" aria-selected="false" aria-controls="t-lo"
          hx-get="/nodes/node-002/logs" hx-target="#t-lo" hx-trigger="click once">Logs</button>
</div>
<section id="t-ov" role="tabpanel">…</section>
<section id="t-lo" role="tabpanel" hidden></section>
```

## Tokens

`--accent` (active tab underline), `--surface` (panels), `--bg` (log/code background), `--font-mono`, status tokens `--ok/--warn/--err`.

## Do / Don't

- **Do** show who created/changed the resource and when.
- **Do** keep the same tab order across resource types.
- **Don't** put edit forms in Overview; edits go in Config or a [Settings](../settings/index.md) page.
- **Don't** open the detail page in a new window.

## Related

[List page](../list-page/index.md) · [Logs explorer](../logs-explorer/index.md) · [Settings](../settings/index.md) · [States](../states/index.md)
