# P2P swarm

Domain page for a libp2p node: identity, peer counts and bandwidth, gossip mesh, Kademlia k-bucket fill and a peer table. Ported from `_source/components/PageP2P`.

- **Category:** Layout · Domain page
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `ferrite.css` (domain components) + `ferrite.css` (`[hidden]` guard, body reset) · **JS:** `ferrite.js` + a page script (inspector drawer, range relabel, confirm dialogs, live tick)

## When to use

- As a pattern for a resource overview in this domain: copy the composition, swap the data.
- **Not** as a generic dashboard; for cross-domain overviews use [Dashboard](../dashboard/index.md).

## Regions

```
p2p / mainnet / node-hn-07
Swarm [online]                              [15m 1h 6h 24h] [Dial peer] [Announce]
[ Peer ID 12D3KooWFe7X…Eu7Xc2 copy · NAT public · Listen /ip4/… · Agent … ]
[ Connected peers | Inbound | Outbound | DHT routing table | Relay share ]
[ Peer mesh · gossipsub (self in center, direct/relay/failed) ][ Bandwidth by protocol ]
[ Kademlia k-buckets · fill — heat grid b0…b15                                   ]
[ Peers — hash, transport, multiaddr, RTT, throughput, status                     ]
```

All domain pages follow the same skeleton as the [App shell](../app-shell/index.md): crumbs → title + status → toolbar (range, secondary, primary) → stats → one alert if something is wrong → 2-column visual panels → full-width detail tables.

## Information hierarchy

Identity first (which node am I looking at: truncated peer ID with copy, NAT, listen address), then connectivity numbers, then shape of the mesh and bandwidth, then routing-table health, then individual peers.

## Interaction flow

- **Time range** (15m/1h/6h/24h) dims all panels briefly, then relabels panel meta and stat deltas (`/ 1h` → `/ 6h`). In production the server re-renders each panel for the new range.
- **Inspect anything:** click or press Enter on a topology node, port, heat cell, histogram bar, GPU tile or table row to open the inspector [Drawer](../../components/drawer/index.md) with its fields. Hover/focus shows the tooltip first.
- **Live:** the first stat ticks every 2.5 s (disabled under `prefers-reduced-motion`).
- **Nav** items are inert in the reference and toast the destination.
- **Dial peer** opens a dialog with a multiaddr field. Invalid input shows an inline error with an example; valid input connects and toasts the RTT.
- **Announce** shows busy then reports how many provider records were sent.
- **copy** on hashes copies the full ID (the visible text is truncated middle-out).

## Components used

[Hash](../../components/hash/index.md) · [Topology](../../components/topology/index.md) · [Heatgrid](../../components/heatgrid/index.md) · [Chart](../../components/chart/index.md) · [Key-value](../../components/key-value/index.md) · [Stat](../../components/stat/index.md) · [Table](../../components/table/index.md) · [Dialog](../../components/dialog/index.md) · [Drawer](../../components/drawer/index.md) · [Segmented](../../components/segmented/index.md) · [Toast](../../components/toast/index.md)

## States

- **Loading:** stats and each panel skeleton separately; topology/heat grids show their frame with grey cells.
- **Degraded:** status badge next to the title changes word and color; one alert explains cause and automatic response.
- **No data for a cell / metric:** `—` in text, outlined (not filled) cells in grids.
- **Error loading a panel:** message and Retry inside that panel only. See [States](../states/index.md).

## UX rules

1. **Truncate hashes in the middle** (`12D3KooWFe7X…Eu7Xc2`), keep prefix and suffix, always with copy. Users match IDs by their ends.
2. **Relay is dashed, failed is red dashed.** Distinguish "connected but indirect" from "not connected".
3. **Heat grids show a scale** (0 % → 100 %) and every cell has a text tooltip.
4. **Multiaddrs are mono and never wrapped.**
5. **Every visual has a text equivalent** (tooltip, `aria-label`, or the inspector) so values can be read exactly and copied.
6. **Destructive or fleet-wide actions confirm with the blast radius in numbers.**

## Responsive

Two-column panel rows stack below 900px. Port and heat grids keep their column count and scroll horizontally inside the panel rather than reflowing (position carries meaning).

## Accessibility

- Topology nodes, ports, cells and bars are focusable (`tabindex="0"`, `role="button"`) and open the inspector with Enter/Space.
- Charts are `role="img"` with series named in `aria-label`.
- Status always pairs color with a word.

## Markup

```html
<section class="fe-panel">
  <header class="fe-panel__head"><h2 class="fe-panel__title">…</h2><span class="fe-panel__meta">1h</span></header>
  <div class="fe-panel__body" hx-get="/p2p/panel?range=1h" hx-trigger="load, every 15s">…server-rendered SVG / grid…</div>
</section>
```

The full composition is in [index.html](index.html); every block inside `<main>` is copy-pasteable.

## Tokens

`--series-1..3` (protocols), `--heat-0..4` (bucket fill), `--accent-soft` (self node), `--err` (failed peer), `--ink-faint` (relay link).

## Do / Don't

- **Do** put the incident alert above the charts, with a button that jumps to the failing thing.
- **Do** keep units next to every number.
- **Don't** add more than one alert at a time; summarize ("3 alerts") and link to the alerts page.

## Related

[App shell](../app-shell/index.md) · [Dashboard](../dashboard/index.md) · [Detail page](../detail-page/index.md) · [network](../network/index.md) · [inference](../inference/index.md) · [training](../training/index.md)
