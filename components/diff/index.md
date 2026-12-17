# Diff

Line diff of config or manifests, shown before applying a change.

- **Category:** Data display
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-diff` · **JS:** optional (changes-only toggle)

## When to use

- Review step before apply/deploy/rollback; audit detail of a config change.
- **Not** for two unrelated documents side by side; not for single value changes (write "128 → 256").

## Anatomy

Summary `file · +3 −2` + actions, then hunk header `@@ … @@`, rows: `old ln | new ln | sign | code`.

## Variants

Unified (default). Changes-only hides context lines.

## States

| Op | Markup | Look |
|---|---|---|
| Added | `data-op="add"` | `--ok-soft` row, `+` sign |
| Deleted | `data-op="del"` | `--err-soft` row, `−` sign |
| Context | `data-op="ctx"` | plain |

## UX rules

1. **Show the diff before destructive or config actions.** The apply button names the count ("Apply 5 changes").
2. **Signs as well as color.** + and − survive colorblindness and copy/paste.
3. **Line numbers for both sides** so reviewers can reference them.
4. **Three lines of context by default**; changes-only for long files.
5. **Never apply silently on toggle**; the primary button is the only commit point.

## Accessibility

- Sign column is real text; screen readers read "+" / "−".
- Line numbers `user-select:none` so copy gets code only.

## Markup

```html
<div class="fe-diff">
  <div class="fe-diff__hunk">@@ -4,8 +4,9 @@ spec</div>
  <div class="fe-diff__line" data-op="del"><span class="fe-diff__ln">5</span><span class="fe-diff__ln"></span><span class="fe-diff__sign">−</span><span class="fe-diff__code">  image: ingest:v2.13.2</span></div>
  <div class="fe-diff__line" data-op="add"><span class="fe-diff__ln"></span><span class="fe-diff__ln">5</span><span class="fe-diff__sign">+</span><span class="fe-diff__code">  image: ingest:v2.14.0</span></div>
</div>
```

## Tokens

`--ok`, `--ok-soft`, `--err`, `--err-soft`, `--info-soft` (hunk), `--bg`, `--font-mono`.

## Do / Don't

- **Do:** Summary counts next to the apply button.
- **Don't:** Rely on red/green alone.

## Related

[Code](../code/index.md) · [Key-value](../key-value/index.md) · [Button](../button/index.md)
