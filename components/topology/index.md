# Topology

Node–link graph rendered as SVG: spine–leaf fabrics, small peer meshes, service graphs. Link and node state via `data-state`; hover via the native SVG `<title>`.

- **Category:** Visualization
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-topo` · `ferrite.css` → `[aria-pressed]` node, `.link[data-hl]`, `svg[data-focus]` dimming · **JS:** optional, only for click-to-trace

## When to use

- Up to ~40 nodes where the shape of connections is the question: which leaf lost which uplink.
- **Not** for big fleets. Over ~40 nodes switch to a table + [Heatgrid](../heatgrid/index.md). Not for request flow over time. Use [Waterfall](../waterfall/index.md).

## Anatomy

`<div class="fe-topo"><svg viewBox>` → `text.tier` labels (SPINE, LEAF) → `line.link` / `path.link` (drawn first, under nodes) → `g.n` with `rect`/`circle` + `text` + `text.sub` + `<title>`. Always followed by a `.fe-legend` explaining link styles.

| Element | Attribute |
|---|---|
| `.link` | `data-state="busy"` (warn, 2px) · `"down"` (err, dashed) · `"relay"` (faint, dotted) |
| `.n` | `data-state="warn\|err"` · `data-role="self"` (local node, accent) |
| selection | `g.n[aria-pressed="true"]`, `.link[data-hl]`, `svg[data-focus]` dims others |

## States

| State | Behavior |
|---|---|
| Hover / focus node | Ink stroke + native title tooltip. |
| Selected | Accent stroke; its links highlighted, all others dimmed to 30%; inspector lists peers with link state. |
| Clear | Esc or "Clear selection". |
| Node error | err stroke + err-soft fill, and the sub-label says "err". |

## UX rules

1. **Deterministic layout.** Tiers for spine–leaf, a circle for small meshes. Never a moving force layout: operators remember positions.
2. **Line style carries state, not only colour.** Down is dashed, relay dotted, busy thicker. The legend names each.
3. **No labels over lines.** Put details in titles and the inspector.
4. **Click to trace.** Selecting a node answers "what is this connected to and which of those links is bad".
5. **Stop at ~40 nodes.** A hairball is not information.

## Accessibility

- `<svg role="group" aria-label>`; each node is `tabindex="0" role="button"` with an `aria-label` that includes state.
- Provide the inspector table (or a links table) as the non-visual equivalent.

## Markup

```html
<div class="fe-topo">
  <svg viewBox="0 0 720 250" role="group" aria-label="Fabric hn-dc1">
    <text class="tier" x="8" y="44">SPINE</text>
    <line class="link" data-state="down" x1="468" y1="54" x2="668" y2="196"><title>spine-02 ↔ leaf-b2 · down</title></line>
    <g class="n" data-state="err" tabindex="0" role="button" aria-label="leaf-b2, error"
       hx-get="/fabric/leaf-b2" hx-target="#inspect">
      <title>leaf-b2 · 48×25G · err</title>
      <rect x="624" y="196" width="88" height="28" rx="4"/><text x="668" y="214" text-anchor="middle">leaf-b2</text>
    </g>
  </svg>
</div>
```

## Tokens

`--line-strong` (link), `--warn`, `--err` / `--err-soft`, `--ink-faint` (relay, tier), `--surface-raised` (node fill), `--line-control` (node stroke), `--accent` / `--accent-soft` (self, selected), `--font-mono`.

## Do / Don't

- **Do:** Keep tiers fixed and labelled.
- **Do:** Always include the legend.
- **Don't:** Animate the layout.
- **Don't:** Draw more than ~40 nodes.

## Related

[Ports](../ports/index.md) · [Heatgrid](../heatgrid/index.md) · [Waterfall](../waterfall/index.md)
