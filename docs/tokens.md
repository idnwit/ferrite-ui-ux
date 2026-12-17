# Ferrite — tokens

Tokens are the only source of values. `tokens/tokens.json` is the source of truth. `assets/css/tokens.css` is generated from it (`python3 scripts/build-tokens.py`). In CSS, every token is `var(--<name>)`.

**Rules:** never write a raw color, shadow or font size in a component. If no token fits, the design is probably wrong. If it truly is missing, add a token here first.

## Themes

`<html data-theme="dark">` (default) or `"light"`. The token names are the same in both themes; only the values change. Every text token reaches at least 4.5:1 contrast on `bg`, `surface` and `surface-raised` in both themes.

## Color

| Token | Dark | Light | Usage |
|---|---|---|---|
| `--bg` | `#0d0e10` | `#f5f6f7` | Page background, behind panels. Also input and code-block fill. |
| `--surface` | `#141619` | `#ffffff` | Panels, tables, sidebar, dialogs, menus. |
| `--surface-raised` | `#1b1e22` | `#eef0f2` | Hover rows, table header, secondary button, chips, nested layers. |
| `--line` | `#272b31` | `#dde0e4` | Hairlines: panel borders, row separators, dividers. |
| `--line-strong` | `#3a4049` | `#b9bfc7` | Emphasized separators, button borders, overlay borders. |
| `--line-control` | `#646b76` | `#7d848e` | Borders of inputs, checkboxes, switches (≥3:1 against surface). |
| `--ink` | `#e4e6e9` | `#15171a` | Primary text. |
| `--ink-muted` | `#9ba2ac` | `#565d67` | Labels, metadata, secondary text. |
| `--ink-faint` | `#858c97` | `#636a74` | Placeholders, timestamps, disabled text (still ≥4.5:1). |
| `--accent` | `#ee8a45` | `#b04d0c` | Oxide, the only brand color: one primary button per region, selected tab/nav item, links. |
| `--accent-soft` | `#33200f` | `#fbeadd` | Tint behind accent text: current nav item, selected row, change flash. |
| `--on-accent` | `#0d0e10` | `#ffffff` | Text/icons on accent fills. |
| `--focus` | `#6cb0ff` | `#0b62cc` | Focus ring: 2px solid, 2px offset, ≥5:1 on every surface. |
| `--ok` | `#4cc26a` | `#1b7a3a` | Healthy / succeeded. Always paired with a word. |
| `--ok-soft` | `#10281a` | `#e2f3e7` | Background for ok alerts and diff additions. |
| `--warn` | `#d9a53a` | `#8a5c00` | Degraded / needs attention soon. |
| `--warn-soft` | `#2d230c` | `#f8eed5` | Background for warn alerts. |
| `--err` | `#f2675e` | `#c4282b` | Failed / down / destructive actions. |
| `--err-soft` | `#33150f` | `#fbe5e3` | Background for err alerts, danger hover, diff deletions. |
| `--info` | `#6cb0ff` | `#0b62cc` | Neutral information, in-progress. |
| `--info-soft` | `#0f2236` | `#e1ecfa` | Background for info alerts. |
| `--overlay` | `rgba(0, 0, 0, 0.6)` | `rgba(21, 23, 26, 0.4)` | Scrim behind dialogs, drawers, and the command palette. |
| `--series-1` | `#3987e5` | `#2a78d6` | Chart series 1 (identity, fixed order). |
| `--series-2` | `#199e70` | `#1baf7a` | Chart series 2. Light theme <3:1: legend and end labels are mandatory. |
| `--series-3` | `#9085e9` | `#6250d6` | Chart series 3. |
| `--series-4` | `#d55181` | `#e87ba4` | Chart series 4. Light theme <3:1: legend and end labels are mandatory. |
| `--heat-0` | `#1b1e22` | `#eef0f2` | Magnitude 0 / empty cell. |
| `--heat-1` | `#4a2a14` | `#f6d3b8` | Magnitude low. |
| `--heat-2` | `#7f4119` | `#eaa26e` | Magnitude medium-low. |
| `--heat-3` | `#b8611f` | `#c96a26` | Magnitude medium-high. |
| `--heat-4` | `#ee8a45` | `#8f3d06` | Magnitude high. |

### Color roles at a glance

- **Surfaces:** `bg` (page) → `surface` (panels) → `surface-raised` (hover, header, nested). Show depth with borders, not shadows.
- **Text:** `ink` → `ink-muted` → `ink-faint`. Headings get no color; hierarchy comes from size and weight.
- **Accent:** one primary action per region, plus the current selection and links. Text on an accent fill uses `on-accent`.
- **Status:** `ok`/`warn`/`err`/`info`, plus `-soft` versions for backgrounds. Always pair them with a word.
- **Data:** `series-1..4` for identity (max 4; group the rest as "other"), `heat-0..4` for magnitude. Never use status colors for data.

## Typography

Families: `--font-sans` = IBM Plex Sans (UI text), `--font-mono` = IBM Plex Mono (anything a machine produces: numbers, IDs, code, labels). Font files are in `assets/fonts/` and cover Latin and Vietnamese. Only weights 400/500/600 are used. No italics. Nothing larger than 32px.

| Style | Family | Size / line | Weight | Tracking | Usage |
|---|---|---|---|---|---|
| `title` | sans | 20px / 28px | 600 | -0.01em | Page title, once per screen. |
| `heading` | sans | 16px / 24px | 600 | — | Panel and dialog titles. |
| `subheading` | sans | 14px / 20px | 600 | — | Section headings inside panels. |
| `body` | sans | 14px / 20px | 400 | — | Default UI text (14/20). |
| `body-sm` | sans | 13px / 18px | 400 | — | Dense table cells, buttons, inputs, nav. |
| `caption` | sans | 12px / 16px | 400 | — | Help text, footnotes. |
| `label` | mono | 11px / 16px | 500 | 0.06em | Stat labels, column headers, eyebrows. Always UPPERCASE. |
| `code` | mono | 13px / 20px | 400 | — | Code blocks, logs, commands, config. |
| `code-sm` | mono | 12px / 16px | 400 | — | IDs, hashes, addresses, numbers in table cells. |
| `metric` | mono | 24px / 28px | 500 | -0.01em | Stat values in a metric strip. |
| `metric-lg` | mono | 32px / 36px | 500 | -0.02em | One headline metric per screen at most. |

## Spacing (4px grid)

| Token | Value | Usage |
|---|---|---|
| `--space-1` | `4px` | Icon–text gap, dot–label gap. |
| `--space-2` | `8px` | Button gaps, cell horizontal padding, badge padding. |
| `--space-3` | `12px` | Button/input horizontal padding, label–field gap. |
| `--space-4` | `16px` | Panel padding, gap between form fields. |
| `--space-5` | `24px` | Gap between panels, content margin. |
| `--space-6` | `32px` | Gap between page sections. |
| `--space-7` | `48px` | Page top margin, empty states. |

## Radius

| Token | Value | Usage |
|---|---|---|
| `--radius-sm` | `2px` | Badges, kbd, checkboxes, meter bars. |
| `--radius-md` | `4px` | Buttons, inputs, selects, code blocks. |
| `--radius-lg` | `6px` | Panels, dialogs, popovers (the largest radius). |
| `--radius-full` | `9999px` | Status dots and switch tracks only. |

## Size

| Token | Value | Usage |
|---|---|---|
| `--control-sm` | `24px` | Buttons/inputs inside table rows and dense toolbars. |
| `--control-md` | `28px` | Default control height. |
| `--control-lg` | `32px` | Standalone forms (login, config dialog). |
| `--row` | `32px` | Default table row height. |
| `--sidebar` | `224px` | Navigation sidebar width. |

## Elevation

| Token | Value | Usage |
|---|---|---|
| `--shadow-overlay` | dark `0 8px 24px rgba(0, 0, 0, 0.5)` · light `0 8px 24px rgba(21, 23, 26, 0.12)` | Floating layers only (menu, popover, dialog, drawer, toast). Panels use borders. |

## Motion

| Token | Value | Usage |
|---|---|---|
| `--dur-fast` | `120ms` | Color/opacity transitions. The only UI transition duration. |
| `--dur-spin` | `700ms` | One spinner rotation. |
| `--ease` | `linear` | Only easing. No bounce, no spring. |

## Z-index

| Token | Value | Usage |
|---|---|---|
| `--z-sticky` | `10` | Sticky table headers, save bars. |
| `--z-dropdown` | `100` | Menus, popovers. |
| `--z-drawer` | `200` | Side sheets. |
| `--z-dialog` | `300` | Modal dialogs, command palette. |
| `--z-toast` | `400` | Toasts. |
| `--z-tooltip` | `500` | Tooltips, always on top. |

Motion rule: transition only color and opacity, at 120ms linear. No slide, scale or bounce. Under `prefers-reduced-motion: reduce`, stop decorative animation, and script code must check `Ferrite.reducedMotion()`.

## Using tokens outside CSS

Read `tokens/tokens.json`. Every family except `type` is `{"tokens":[{name,value,usage}]}`. Theme-aware values are `{"dark":…, "light":…}`. Use it to generate Tailwind theme config, native app constants or chart palettes.
