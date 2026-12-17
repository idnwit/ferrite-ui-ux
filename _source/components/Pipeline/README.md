# Pipeline

Chuỗi giai đoạn của một job (training run, deploy, data pipeline) với trạng thái từng bước.

**Consumer cung cấp:** `fe-pipe` chứa các `div.fe-pipe__step[data-state]`, mỗi bước có `fe-pipe__name` (với `fe-dot`) và `fe-pipe__meta` (thời lượng, tiến độ).

| `data-state` | Hiển thị |
|---|---|
| `done` | dot `ok` |
| `running` | nền `info-soft`, dot nhấp nháy |
| `failed` | nền `err-soft`, dot `err` |
| `pending` | chữ muted |

- 3–7 bước. Click một bước: `hx-get` log của bước đó vào panel bên dưới.
