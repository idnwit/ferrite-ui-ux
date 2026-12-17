# Spinner

Chỉ báo đang tải 12px (hoặc 16px với `fe-spinner--lg`), kết hợp với `htmx-indicator` để chỉ hiện khi có request.

**Consumer cung cấp:** một `<span class="fe-spinner">` cạnh vùng đang tải, kèm chữ mô tả khi chờ lâu hơn ~1s.

bundle.css đã định nghĩa các class htmx:

| Class htmx | Hiệu ứng |
|---|---|
| `.htmx-indicator` | Ẩn (opacity 0) cho tới khi phần tử cha/chính nó có `.htmx-request`. |
| `.htmx-swapping` | Nội dung cũ mờ xuống 40% trong 120ms trước khi bị thay. |
| `.htmx-added` | Nội dung mới chớp nền `accent-soft` rồi tắt dần trong 900ms — để thấy hàng vừa cập nhật. |

```html
<button class="fe-btn" hx-get="/metrics" hx-target="#stats" hx-indicator="#stats-spin">Refresh</button>
<span id="stats-spin" class="fe-spinner htmx-indicator"></span>
```

- Do: với polling (`hx-trigger="every 2s"`) KHÔNG hiện spinner — chỉ cập nhật số.
- Don't: spinner toàn trang, skeleton nhấp nháy. Render server nhanh; giữ nội dung cũ cho tới khi swap.
