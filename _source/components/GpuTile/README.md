# GpuTile

Ô tóm tắt một GPU: chỉ số, model, % util lớn, thanh util, và ba số liệu (bộ nhớ, nhiệt độ, công suất).

**Consumer cung cấp:** `fe-gpus` (lưới tự co) chứa các `div.fe-gpu`, mỗi cái có `fe-gpu__head` (`__id`, `__model`), `fe-gpu__util`, `fe-gpu__bar[data-kind=util] > i` với `--v`, và `fe-gpu__facts` gồm ba `<span><b>giá trị</b>đơn vị</span>`.

- `data-state="warn"` trên tile: throttling, ECC correctable tăng; `"err"`: XID error, rơi khỏi bus, util 0 trong job đang chạy.
- `b[data-level="warn|err"]` cho số liệu vượt ngưỡng (nhiệt ≥80°C warn, ≥88°C err).
- Dùng cho một node (8 GPU). Toàn cluster: dùng Heatgrid.
- Nguồn dữ liệu: NVML / DCGM exporter; cập nhật `hx-trigger="every 5s"` trên `fe-gpus`.
