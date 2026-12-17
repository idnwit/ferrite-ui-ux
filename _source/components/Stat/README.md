# Stat

Lưới chỉ số: nhãn mono viết hoa, giá trị `metric` 24px tabular, đơn vị nhỏ màu `ink-muted`, và delta.

**Consumer cung cấp:** `fe-stats` chứa 2–6 `fe-stat`, mỗi cái gồm `fe-stat__label`, `fe-stat__value` (+ `fe-stat__unit`), tuỳ chọn `fe-stat__delta` với `data-trend="good|bad"`.

- `data-trend` mô tả *tốt hay xấu*, không phải tăng hay giảm: latency tăng là `bad`, throughput tăng là `good`.
- Delta luôn ghi khung thời gian ("/ 1h").
- Polling: `hx-get="/stats" hx-trigger="every 2s" hx-swap="morph"` (idiomorph) để số đổi mà không giật layout — số tabular giữ nguyên độ rộng.
- Don't: sparkline trang trí, icon, màu nền theo trạng thái.
