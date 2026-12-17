# Code

Code blocks with copy, inline code and keyboard keys.

- **Category:** Data display
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-code`, `.fe-inline-code`, `.fe-kbd`; `ferrite.css` → `.fe-codeblock` · **JS:** optional (`data-fe-copy`, `Ferrite.copy`)

## When to use

- Commands to paste, config snippets, API examples.
- Inline code for identifiers in prose; kbd for shortcuts.
- **Not** for streaming output (use [Log](../log/index.md)) or changes (use [Diff](../diff/index.md)).

## Anatomy

`.fe-codeblock > [Copy] + pre.fe-code` with token spans `.k` key, `.s` string, `.n` number, `.c` comment, `.p` prompt (not selectable).

## Variants

| Class | Use for |
|---|---|
| `fe-code` | Block. |
| `fe-inline-code` | Identifiers in text. |
| `fe-kbd` | One key per element. |

## States

Copy button shows "copied" for 1.2 s.

## UX rules

1. **Copy copies what runs.** Strip prompts (`$`) and output; prompt span is `user-select:none`.
2. **Minimal highlighting.** Four token colors; color must never be the only cue.
3. **Never wrap commands** silently; scroll horizontally.
4. **Use real values** in examples (`sg-core-07`), not `<foo>`, unless the user must substitute.

## Accessibility

- Copy button is a real button with a text label.
- `<kbd>` per key so screen readers read keys.

## Markup

```html
<div class="fe-codeblock">
  <button class="fe-btn fe-btn--sm fe-btn--ghost fe-codeblock__copy" data-fe-copy="ferrite nodes drain sg-core-07">Copy</button>
  <pre class="fe-code"><span class="p">$ </span>ferrite nodes drain sg-core-07</pre>
</div>
Press <kbd class="fe-kbd">Ctrl</kbd> <kbd class="fe-kbd">K</kbd>.
```

## Tokens

`--bg`, `--line`, `--font-mono`, `--accent` (keys), `--ok` (strings), `--info` (numbers), `--ink-faint` (comments).

## Do / Don't

- **Do:** Copy without the prompt.
- **Don't:** Use rainbow syntax themes.

## Related

[Log](../log/index.md) · [Diff](../diff/index.md) · [Hash](../hash/index.md)
