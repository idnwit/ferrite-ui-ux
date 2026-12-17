# Table

Bảng dữ liệu dày đặc — thành phần trung tâm của mọi màn hình quản trị: hàng 32px (`row`), header sticky, số căn phải bằng mono tabular.

**Consumer cung cấp:** `<div class="fe-table-wrap"><table class="fe-table">` với `<thead>`/`<tbody>`; class `num` trên ô số (cả `th`), `id` cho IP/hash phụ.

- Sắp xếp: `aria-sort="ascending|descending"` trên `th` — mũi tên tự hiện.
- Chọn hàng: `aria-selected="true"` trên `tr` → nền `accent-soft`.
- `fe-table--compact`: hàng 26px cho bảng hơn ~50 hàng.
- Giá trị thiếu: em dash `—`, không để trống, không ghi "N/A".

Cập nhật từng hàng thay vì cả bảng — mỗi `tr` có `id` ổn định:

```html
<tr id="node-7" hx-get="/nodes/7/row" hx-trigger="every 5s" hx-swap="outerHTML">…</tr>
```

- Do: đơn vị nhất quán trong một cột (đều ms, đều GiB); làm tròn tới cùng số chữ số.
- Don't: zebra stripes, viền dọc, wrap chữ trong ô — dùng `title` cho giá trị bị cắt.
