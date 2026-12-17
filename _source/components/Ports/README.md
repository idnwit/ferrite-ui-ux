# Ports

Lưới cổng của switch hoặc NIC: mỗi ô là một port với số hiệu và tốc độ, trạng thái qua `data-state`.

**Consumer cung cấp:** `<div class="fe-ports" style="--cols:24">` chứa các `span.fe-port` với số port, `<small>` tốc độ, `data-state`, `data-tip` và `aria-label`.

| `data-state` | Hiển thị |
|---|---|
| `up` | viền + nền `ok` |
| `warn` | util cao, flapping — `warn` |
| `err` | CRC/FCS errors, link lỗi — `err` |
| `down` | admin/oper down — viền đứt, không màu |

- Sắp xếp đúng thứ tự vật lý trên mặt switch (`--cols` = số cổng mỗi hàng).
- Click mở chi tiết port: `hx-get="/switches/leaf-a1/ports/7" hx-target="#port-detail"`.
- Tốc độ là nhãn chữ, không mã hoá bằng màu.
