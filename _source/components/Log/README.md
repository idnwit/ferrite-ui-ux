# Log

Trình xem log mono 12px/20px: cột timestamp, level, message; level tô màu theo mức.

**Consumer cung cấp:** `<div class="fe-log" role="log">` chứa các `fe-log__line` với `data-level="debug|info|warn|error"` và ba span `fe-log__ts`, `fe-log__lvl`, `fe-log__msg`.

Stream trực tiếp qua htmx SSE extension:

```html
<div class="fe-log" role="log" hx-ext="sse" sse-connect="/nodes/7/logs" sse-swap="line" hx-swap="beforeend"></div>
```

- Timestamp tới mili giây, giờ địa phương của cluster, cùng độ rộng (tabular).
- Do: giới hạn số dòng giữ trong DOM (ví dụ 2 000) ở server hoặc bằng `hx-on`.
- Don't: wrap dòng mặc định; tô màu cả dòng trừ `error`.
