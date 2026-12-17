# Bars

Biểu đồ cột cho phân phối (histogram latency, TTFT, kích thước batch) — cột ≤24px, bo 4px ở đầu, khe 2px giữa các cột.

**Consumer cung cấp:** `fe-bars > fe-bars__plot` (chiều cao qua `--h`) chứa các `span.fe-bar` với `--v` (phần trăm so với cột cao nhất), `data-tip` (tooltip khi hover/focus) và `aria-label`; tuỳ chọn `fe-bars__marker` (`left:%`) cho p50/p99; `fe-bars__axis` cho nhãn trục.

- `data-tone="warn|err"` cho các bucket vượt SLO; `muted` cho dữ liệu so sánh.
- Marker percentile ghi cả nhãn và giá trị ("p99 318 ms").
- Don't: số trên mọi cột; trục Y thứ hai; cột rộng lấp kín khoảng trống.
