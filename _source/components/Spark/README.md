# Spark

Sparkline 80×20px nằm trong ô bảng hoặc stat: đường `ink-faint` nét 1.5px, chấm cuối là giá trị hiện tại.

**Consumer cung cấp:** `<svg class="fe-spark" viewBox="0 0 80 20">` với một `polyline` và một `circle` ở điểm cuối; `data-level="warn|err"` đổi màu chấm cuối khi giá trị hiện tại vượt ngưỡng.

- Sparkline chỉ cho xu hướng — không trục, không tooltip; giá trị chính xác nằm ở cột bên cạnh.
- Luôn cùng khung thời gian trong một cột (ghi ở header: "Last 1h").
- Don't: tô màu cả đường; sparkline thay cho chart khi cần đọc số.
