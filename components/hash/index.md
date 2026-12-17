# Hash

Long identifiers (digests, peer IDs, CIDs, addresses) truncated in the middle with copy.

- **Category:** Data display
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `assets/css/ferrite.css` → `.fe-hash` · **JS:** optional (`data-fe-copy`)

## When to use

- Any opaque id longer than ~16 chars.
- **Not** for human names or short ids (`node-007`), which show in full.

## Anatomy

`[prefix muted][head]…[tail][copy]` — e.g. `sha256:9f86d081…b0f00a08 copy`.

## Variants

Prefix optional (`sha256:`, `0x`). Head 8 chars, tail 8 (addresses 4/4).

## States

Copy → "copied" for 1.2 s. Full value in `title`.

## UX rules

1. **Truncate the middle, not the end.** People verify both ends.
2. **Copy always copies the full value**, never the displayed string.
3. **Same length everywhere** in one product so columns align.
4. **Keep the scheme prefix muted**; it's context, not identity.

## Accessibility

- Copy button: `aria-label="Copy <full value>"`.
- `title` gives the full value on hover; also expose it in a detail view.

## Markup

```html
<span class="fe-hash" title="sha256:9f86…0a08"><span class="fe-hash__pre">sha256:</span><span>9f86d081</span><span class="fe-hash__mid">…</span><span>b0f00a08</span><button class="fe-hash__copy" data-fe-copy="sha256:9f86…0a08" aria-label="Copy digest">copy</button></span>
```

## Tokens

`--font-mono`, `--ink-faint`, `--surface-raised` (copy hover), `--focus`.

## Do / Don't

- **Do:** Middle truncation with copy.
- **Don't:** Use CSS ellipsis at the end for hashes.

## Related

[Key-value](../key-value/index.md) · [Table](../table/index.md) · [Code](../code/index.md)
