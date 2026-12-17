# Chart

Biểu đồ đường render sẵn thành SVG phía server, hover bằng CSS thuần (không cần JS): crosshair dọc + tooltip liệt kê mọi series tại điểm đó.

**Consumer cung cấp:** `<div class="fe-chart">` chứa `fe-legend` (khi ≥2 series) và một `<svg viewBox>` gồm:

| Phần tử | Class |
|---|---|
| Gridline ngang / baseline | `line.grid` / `line.base` |
| Nhãn trục | `text.tick` |
| Đường series n (1–4) | `polyline.ln.sN` — nét 2px |
| Vùng tô dưới series 1 | `polygon.area.s1` — opacity 10% |
| Điểm cuối + nhãn giá trị cuối | `circle.end.sN` (r=4, viền surface 2px) + `text.lbl-strong` |
| Ngưỡng (capacity, SLO) | `line.limit` + `text.limit-lbl` |
| Cột hover mỗi điểm X | `g.hit > rect.zone + line.xh + g.tip` |

- Màu series lấy theo thứ tự cố định `series-1` → `series-4`; màu theo *thực thể*, không theo thứ hạng — filter bớt series không được tô lại màu.
- Tối đa 4 series. Nhiều hơn: gộp "other" hoặc tách small multiples.
- **Một trục Y.** Hai đại lượng khác đơn vị (Gbps và pps) → hai chart.
- Chữ (tick, nhãn, legend) dùng `ink-*`, không bao giờ dùng màu series.
- Rust: sinh SVG bằng `format!`/Maud — hàm mẫu nhận `&[Vec<f64>]`, nhãn trục X, `ymax`. Cập nhật bằng `hx-get` + `hx-trigger="every 10s"` trên `.fe-chart`, `hx-swap="outerHTML"`.
- Light theme: `series-2`, `series-4` dưới 3:1 trên surface — legend và nhãn cuối đường là bắt buộc.
