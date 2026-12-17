# Panel

Khối nội dung có viền hairline `line` trên `surface`, bán kính `radius-lg`; không đổ bóng.

**Consumer cung cấp:** `<section class="fe-panel">` với tuỳ chọn `fe-panel__head` (title `h2.fe-panel__title` + `fe-panel__meta` hoặc nút bên phải), `fe-panel__body` (padding `space-4`; `--flush` khi chứa bảng) và `fe-panel__foot`.

- Panel là đơn vị swap tự nhiên của htmx: `hx-get="/panels/replication" hx-trigger="every 10s"` trên `<section>`.
- Đặt meta thời gian ("updated 4s ago") ở head để người vận hành biết dữ liệu tươi hay cũ.
- Do: lưới panel cách nhau `space-5`.
- Don't: panel lồng panel; header màu; bóng đổ.
