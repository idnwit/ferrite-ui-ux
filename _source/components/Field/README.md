# Field

Một ô nhập có nhãn: `fe-field` bọc `<label>`, control (`fe-input`, `fe-select`, `fe-textarea`) và help text `fe-help`.

**Consumer cung cấp:** `<label for>` khớp `id` của control, giá trị, và khi lỗi: `aria-invalid="true"` trên control + `fe-help fe-help--err` với câu nói rõ cách sửa.

- `fe-input--mono` cho giá trị máy đọc: hostname, IP, path, key, port.
- `fe-input-group` + `fe-addon` cho tiền tố cố định (`tcp/`, `https://`, `/var/`).
- Viền dùng `line-control` (≥3:1); focus ring `focus` 2px.

Validate phía server và trả lại cả field qua htmx:

```html
<div class="fe-field" hx-target="this" hx-swap="outerHTML">
  <label for="port">Port</label>
  <input id="port" name="port" class="fe-input fe-input--mono" hx-post="/validate/port" hx-trigger="change">
</div>
```

- Do: nhãn ngắn, danh từ; đơn vị nằm trong nhãn hoặc addon ("Timeout (ms)").
- Don't: placeholder thay cho nhãn; validate trong khi đang gõ.
