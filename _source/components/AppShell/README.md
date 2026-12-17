# AppShell

Khung trang quản trị: sidebar `fe-nav` cố định + vùng `fe-main`, tiêu đề trang `fe-pagehead`, và các lưới `fe-grid` cho panel.

**Consumer cung cấp:** `<div class="fe-app">` chứa `<nav class="fe-nav">` và `<main class="fe-main">`; trong main: `fe-pagehead` (crumb, title, `fe-toolbar` bên phải), rồi stats, rồi `fe-grid` chứa panel.

| Class | Dùng |
|---|---|
| `fe-pagehead__crumb` | đường dẫn mono: `cluster / hn-dc1` |
| `fe-toolbar` | hàng nút, `fe-seg` chọn khung thời gian |
| `fe-grid--2` / `--3` / `--2-1` / `--1-2` | lưới panel, tự xuống một cột dưới 900px |
| `fe-seg` | nhóm nút chọn một (`aria-pressed`) — khung thời gian 15m/1h/6h/24h |

- Filter (khung thời gian, region) nằm một hàng trong `fe-toolbar`, áp dụng cho toàn trang.
- `hx-boost="true"` trên `fe-nav`, `hx-target="main"` để chuyển trang chỉ thay vùng nội dung.
