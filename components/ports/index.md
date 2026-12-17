# Ports

Front-panel grid of a switch or NIC: one cell per port with number and speed, state through `data-state`.

- **Category:** Visualization
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-ports`, `.fe-port` · `ferrite.css` → selected ring, `.fe-inspect` · **JS:** none for tooltips

## When to use

- One switch or NIC where physical position matters: a technician has to find "port 7" on the faceplate.
- **Not** for comparing many switches. Use a [Heatgrid](../heatgrid/index.md) (switch × port). Not for traffic over time. Use [Chart](../chart/index.md).

## Anatomy

`.fe-ports` with `--cols` = ports per faceplate row → `span.fe-port` holding the port number and `<small>` speed → [legend](../chart/index.md) → optional inspector.

| `data-state` | Look |
|---|---|
| `up` | ok border + ok-soft fill |
| `warn` | high utilisation, flapping |
| `err` | CRC/FCS errors, link errors |
| `down` | admin/oper down: dashed border, no colour |

## States

| State | Behavior |
|---|---|
| Hover / focus | Ink ring + tooltip "Eth1/7 · crc errors · 25G / rx … / crc 1 200/s". |
| Selected | `aria-pressed="true"`, accent ring, inspector with counters and actions. |
| Filtered out | 25% opacity; never removed, so positions stay physical. |
| Live change | Update `data-state` in place. No animation. |

## UX rules

1. **Physical order.** Match the faceplate (odd ports top row on most switches). Operators map screen to hardware.
2. **Speed is text, not colour.** Colour is reserved for state.
3. **State has a word.** The tooltip and inspector say "crc errors", the header counts "1 err", so colour is never the only cue.
4. **Filter by dimming, not hiding.** Hiding reflows the grid and breaks the physical map.
5. **Destructive port actions confirm.** "Shut port" opens a [Dialog](../dialog/index.md) naming the peer that will lose its link.
6. **Don't move the focused port.** Live updates skip while a port has keyboard focus.

## Accessibility

- Each port: `tabindex="0"`, `role="button"` when clickable, `aria-label` with number, state and speed.
- The header meta gives counts per state in text.

## Markup

```html
<div class="fe-ports" style="--cols:24">
  <span class="fe-port" data-state="err" tabindex="0" role="button"
        data-tip="Eth1/7 · crc errors · 25G" aria-label="Eth1/7, crc errors, 25G"
        hx-get="/switches/leaf-a1/ports/7" hx-target="#port-detail">7<small>25G</small></span>
</div>
```

## Tokens

`--ok` / `--ok-soft`, `--warn` / `--warn-soft`, `--err` / `--err-soft`, `--line-strong`, `--bg`, `--ink-faint`, `--accent` (selected), `--radius-sm`.

## Do / Don't

- **Do:** Mirror the physical layout.
- **Do:** Show counts per state in the head.
- **Don't:** Colour by speed.
- **Don't:** Reorder ports by status.

## Related

[Heatgrid](../heatgrid/index.md) · [Topology](../topology/index.md) · [Key-value](../key-value/index.md) · [Dialog](../dialog/index.md)
