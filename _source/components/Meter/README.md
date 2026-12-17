# Meter

Thanh sử dụng tài nguyên: nhãn trái, giá trị tuyệt đối mono bên phải, track 6px.

**Consumer cung cấp:** `<div class="fe-meter" data-level="ok|warn|err" style="--value:81%">` với `fe-meter__row` (nhãn + "đã dùng / tổng") và `fe-meter__track > fe-meter__fill`. Thêm `role="meter" aria-valuenow aria-valuemax` khi cần đọc màn hình.

- Server tính `data-level` theo ngưỡng (mặc định: <75% ok, 75–90% warn, >90% err).
- Luôn ghi giá trị tuyệt đối, không chỉ phần trăm.
- Don't: gradient, bo tròn pill, animation khi tải.
