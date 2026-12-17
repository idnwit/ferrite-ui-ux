# Button

Nút hành động; một `fe-btn--primary` duy nhất cho mỗi vùng, mọi nút khác là secondary hoặc ghost.

**Consumer cung cấp:** phần tử `<button>` (hoặc `<a>` cho điều hướng) với class `fe-btn` + một biến thể, nhãn là động từ ngắn.

| Class | Dùng khi |
|---|---|
| `fe-btn` | Secondary — mặc định cho hầu hết hành động (Restart, Refresh, Export). |
| `fe-btn--primary` | Hành động chính của vùng: Deploy, Save, Apply. Tối đa một. |
| `fe-btn--ghost` | Hành động phụ trong toolbar, hàng bảng: Huỷ, Copy ID. |
| `fe-btn--danger` | Hành động phá huỷ: Drain, Delete, Kill. Viền `err`, nền chỉ tô `err-soft` khi hover. |
| `fe-btn--sm` / `--lg` | `control-sm` 24px trong bảng/toolbar; `control-lg` 32px cho form độc lập. |

**Trạng thái** qua thuộc tính, không qua class: `disabled`, `aria-busy="true"`. Với htmx, class `htmx-request` được tự gắn lên nút khi request đang chạy — nút tự hiện spinner và chặn click lặp:

```html
<button class="fe-btn fe-btn--primary" hx-post="/nodes/7/restart" hx-target="#node-7" hx-swap="outerHTML">Restart</button>
```

- Do: nhãn là động từ cụ thể ("Drain node", không "OK").
- Do: hành động phá huỷ dùng `hx-confirm` hoặc dialog nhập lại tên resource.
- Don't: hai nút primary cạnh nhau; icon-only mà không có `aria-label`.
