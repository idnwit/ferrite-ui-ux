# Heatgrid

Lưới ô màu cho dữ liệu hai chiều: GPU × node, port × switch, DHT k-bucket × thời gian. Thang tuần tự một hue `heat-0` → `heat-4` (oxide), sáng→đậm theo độ lớn.

**Consumer cung cấp:** `fe-heat > fe-heat__grid` với `--cols`, một ô trống đầu, các `fe-heat__collbl`, rồi mỗi hàng: `fe-heat__rowlbl` + các `span.fe-heat__cell`.

| Thuộc tính ô | Ý nghĩa |
|---|---|
| `data-v="0"`…`"4"` | Mức: 0 ≈ 0%, 1 <25%, 2 <50%, 3 <75%, 4 ≥75% (server tính) |
| `data-v="x"` | Không có dữ liệu / lỗi — ô rỗng viền `err` |
| `data-tip` | Tooltip hover/focus — `\n` xuống dòng |

- Luôn kèm `fe-heat__scale` (chú giải thang).
- Mỗi ô có `tabindex="0"` và `aria-label` bằng nội dung tooltip, để dùng bàn phím.
- Don't: thang cầu vồng; dùng màu trạng thái (đỏ/xanh) cho độ lớn.
