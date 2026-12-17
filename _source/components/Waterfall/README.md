# Waterfall

Trace của một request dưới dạng các span theo thời gian — đọc nhanh request mất thời gian ở đâu (queue, prefill, decode, network).

**Consumer cung cấp:** `fe-wf` chứa một `fe-wf__axis` và các `fe-wf__row`; mỗi hàng gồm `fe-wf__name` (độ sâu qua `--depth`), `fe-wf__track > fe-wf__span` (vị trí `--s`, độ dài `--w` theo % tổng thời gian) và `fe-wf__dur`.

| `data-kind` | Màu |
|---|---|
| `net` | series-1 |
| `queue` | line-control (xám — thời gian chờ) |
| `prefill` | series-3 |
| `decode` | series-2 |
| `err` | err |

- Server tính `--s`/`--w` từ OpenTelemetry span; giữ ≤ 30 hàng, gộp span con lặp lại ("stream · 187 tokens").
- Luôn kèm legend.
