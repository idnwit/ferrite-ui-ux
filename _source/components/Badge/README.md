# Badge

Nhãn trạng thái ngắn: `fe-badge` (khối tint, mono, chữ thường) và `fe-status` (dot + chữ, cho cột trạng thái trong bảng).

**Consumer cung cấp:** một từ trạng thái máy đọc được (`running`, `down`, `v2.14.0`) và biến thể khớp nghĩa.

| Biến thể | Nghĩa |
|---|---|
| `--ok` | running, healthy, passed |
| `--warn` | degraded, gần ngưỡng, retrying |
| `--err` | down, failed, OOM |
| `--info` | syncing, pending, draining — thêm `fe-dot--pulse` khi đang tiến triển |
| (mặc định) | version, tag, label trung tính |
| `--accent` | vai trò đặc biệt: leader, primary |

- Do: LUÔN có chữ — màu không bao giờ là tín hiệu duy nhất (ok và err được phân biệt bằng từ).
- Don't: viết hoa, câu dài, hơn hai badge trên một hàng bảng.
