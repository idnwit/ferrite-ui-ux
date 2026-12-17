Ferrite là design system cho giao diện quản trị hệ thống hiệu năng cao: cluster, node, service, pipeline. Nó được viết cho HTML render phía server — htmx, Maud/Askama, Leptos, Dioxus — nên mọi component là HTML + CSS thuần, không cần JavaScript runtime. Tinh thần: chính xác như một công cụ đo, im lặng cho tới khi có điều cần chú ý.

## Nguyên tắc

1. **Dữ liệu là giao diện.** Mỗi pixel phục vụ việc đọc trạng thái hệ thống. Không minh hoạ, không gradient, không trang trí.
2. **Trung tính trước, màu sau.** Gần như toàn bộ màn hình là thang xám `bg` → `surface` → `surface-raised`. Màu chỉ xuất hiện khi mang nghĩa: `accent` cho hành động chính, `ok` / `warn` / `err` / `info` cho trạng thái.
3. **Mật độ cao, nhịp đều.** Lưới 4px, hàng bảng 32px (`row`), điều khiển 28px (`control-md`). Người vận hành muốn thấy 40 node trên một màn hình, không phải 8 thẻ to.
4. **Số là công dân hạng nhất.** Mọi con số, ID, hash, IP đặt trong `font-mono` với `tabular-nums` để cột thẳng hàng và số không nhảy khi cập nhật.
5. **Trạng thái nằm trong thuộc tính.** Component đọc `aria-selected`, `aria-current`, `aria-invalid`, `aria-busy`, `data-level`, `disabled` — server chỉ cần render thuộc tính đúng, không phải quản lý class.

## Giọng văn

- Ngắn, kỹ thuật, khẳng định. Viết như log tốt: *cái gì*, *ở đâu*, *từ khi nào*. "sg-core-07 không phản hồi health check từ 14:02:11", không phải "Đã xảy ra lỗi!".
- Nhãn nút là động từ cụ thể: **Deploy**, **Drain node**, **Restart** — không "OK", "Submit".
- Giữ nguyên thuật ngữ kỹ thuật tiếng Anh khi đó là từ người vận hành dùng hằng ngày (node, replica, deploy, P99); câu giải thích có thể bằng tiếng Việt.
- Giá trị máy (`running`, `v2.14.0`, `10.0.4.11`) viết thường, mono, đúng như hệ thống trả về. Thiếu giá trị: em dash `—`.
- Không emoji, không dấu chấm than, không "Oops".
- Số: dấu chấm thập phân, khoảng trắng phân nhóm nghìn (`18 442 019`), luôn có đơn vị (`1.84 ms`, `12.1 GiB`, `482k req/s`).

## Màu

Theme mặc định là **Dark** (`data-theme="dark"`); **Light** dùng cùng tên token. Không bao giờ viết mã màu trực tiếp — chỉ `var(--token)`.

- **Nền:** `bg` cho trang, `surface` cho panel/bảng/sidebar, `surface-raised` cho hover, header bảng, nút secondary và lớp nổi.
- **Đường kẻ:** `line` cho hairline trang trí (viền panel, phân cách hàng), `line-strong` cho phân cách nhấn mạnh, `line-control` cho viền input và switch (≥3:1).
- **Chữ:** `ink` cho nội dung chính, `ink-muted` cho nhãn và metadata, `ink-faint` cho placeholder, timestamp, disabled. Cả ba đạt ≥4.5:1 trên `bg`, `surface`, `surface-raised` ở cả hai theme.
- **Accent — Oxide:** `accent` là màu thương hiệu duy nhất, màu gỉ sắt. Dùng cho một nút primary mỗi vùng, tab và mục nav đang chọn, link. Chữ trên nền accent luôn là `on-accent`. Nền tint phía sau chữ accent là `accent-soft`.
- **Trạng thái:** `ok`, `warn`, `err`, `info`, mỗi màu có `-soft` làm nền. Màu trạng thái luôn đi kèm một từ (`running`, `down`) hoặc thẻ mức độ — người mù màu đỏ-lục phải đọc được mọi trạng thái mà không cần màu.
- **Focus:** `focus` — outline 2px solid, offset 2px, ≥5:1 trên mọi surface. Không bao giờ `outline: none` mà không thay thế.
- `overlay` là scrim phía sau dialog.

## Chữ

Hai họ chữ, cả hai là IBM Plex, file woff2 có sẵn trong `fonts/` (Latin + tiếng Việt).

- `font-sans` (**IBM Plex Sans**) cho mọi chữ giao diện. Style: `title` (tiêu đề trang, một lần mỗi màn hình), `heading` (panel), `subheading`, `body` (mặc định 14/20), `body-sm` (ô bảng, nút, input), `caption` (help text).
- `font-mono` (**IBM Plex Mono**) cho máy: `code`, `code-sm` (ID, hash trong bảng), `label` (nhãn 11px VIẾT HOA, tracking 0.06em — header cột, nhãn stat), `metric` và `metric-lg` cho giá trị chỉ số.
- Chỉ ba độ đậm: 400, 500, 600. Không italic. Không chữ lớn hơn `metric-lg` 32px.
- Tiêu đề không dùng màu; phân cấp bằng cỡ và độ đậm.

## Khoảng cách, bán kính, chiều cao

- Lưới 4px: `space-1` 4 · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-5` 24 · `space-6` 32 · `space-7` 48. Padding panel `space-4`, khoảng cách giữa panel `space-5`.
- Bán kính nhỏ và kiềm chế: `radius-sm` 2px (badge, checkbox), `radius-md` 4px (nút, input), `radius-lg` 6px (panel, dialog). `radius-full` chỉ cho status dot và switch.
- Chiều cao: `control-sm` 24 (trong bảng), `control-md` 28 (mặc định), `control-lg` 32 (form độc lập), `row` 32, `sidebar` 224.

## Chiều sâu và chuyển động

- Phân lớp bằng **viền**, không bằng bóng. Panel: viền `line` trên `surface`. `shadow-overlay` chỉ dành cho popover, dropdown, dialog, toast.
- Chuyển động 120ms `linear` cho màu và opacity; không bounce, không slide, không scale. Spinner xoay 700ms. Tôn trọng `prefers-reduced-motion`.
- Hàng/phần tử vừa được htmx swap vào (`.htmx-added`) chớp nền `accent-soft` một lần — đủ để mắt bắt được thay đổi.

## Icon

Ferrite không kèm bộ icon. Mặc định dùng **chữ**: nhãn, thẻ mức độ mono (`err`, `warn`), status dot. Khi thực sự cần icon (nút chỉ có icon trong toolbar), dùng icon outline 16px, nét 1.5px, `currentColor`, cùng một bộ cho toàn sản phẩm, và luôn có `aria-label`. Dấu nhận diện sản phẩm là ô vuông `accent` 10px với bo `radius-sm` (`.fe-mark`) cạnh tên viết thường — không có logo.

## Dùng với htmx và Rust

- Nạp theo thứ tự: `tokens.css` → `components/bundle.css` → font. Đặt `class="fe-root"` trên `<body>` và `data-theme="dark"` (hoặc `light`) trên `<html>`.
- Mọi component dùng tiền tố `fe-`. Template phía server (Maud, Askama, Leptos `view!`, Dioxus `rsx!`) chỉ cần class tĩnh + thuộc tính trạng thái.
- bundle.css đã style `htmx-request`, `htmx-indicator`, `htmx-swapping`, `htmx-added`: nút đang request tự hiện spinner và chặn click lặp.
- Đơn vị swap tự nhiên: một hàng bảng (`tr` có `id`), một panel, một field. Polling chỉ số dùng `hx-swap="morph"` để không giật layout.
- Log trực tiếp: htmx SSE extension với `hx-swap="beforeend"` vào `.fe-log`.

## Biểu đồ và dữ liệu

- Chart là SVG render phía server; hover (crosshair + tooltip) chạy bằng CSS thuần — không cần thư viện chart JS. Xem `Chart`, `Spark`, `Bars`, `Heatgrid`.
- **Phân loại (identity):** `series-1` → `series-4` theo thứ tự cố định, màu bám theo thực thể chứ không theo thứ hạng. Thứ tự này đã kiểm tra tách biệt cho mù màu ở cả hai theme. Tối đa 4 series; nhiều hơn → gộp "other" hoặc small multiples.
- **Độ lớn (magnitude):** `heat-0` → `heat-4`, một hue oxide từ nhạt tới đậm. Không cầu vồng, không dùng màu trạng thái cho độ lớn.
- **Trạng thái** (`ok`/`warn`/`err`/`info`) không bao giờ là màu series.
- Một trục Y duy nhất. Hai đại lượng khác đơn vị → hai chart.
- Chữ trong chart (tick, nhãn, legend, tooltip) dùng `ink-*`, không dùng màu series. Từ 2 series trở lên luôn có `fe-legend`; nhãn giá trị chỉ ở điểm cuối.
- Light theme: `series-2` và `series-4` dưới 3:1 trên surface — legend + nhãn cuối đường là bắt buộc.

## Component theo lĩnh vực

| Lĩnh vực | Component | Trang mẫu |
|---|---|---|
| Networking | `Ports` (lưới cổng switch), `Topology` (spine-leaf, service graph) | `PageNetwork` |
| P2P | `Hash` (peer ID, CID, block hash), `Topology` dạng mesh với `data-role="self"` | `PageP2P` |
| AI inference | `Waterfall` (trace queue/prefill/decode), `Bars` (phân phối TTFT với p50/p99) | `PageInference` |
| GPU training | `GpuTile`, `Heatgrid` (GPU × node), `Pipeline` (giai đoạn run) | `PageTraining` |

Các trang mẫu dùng `AppShell`; chúng là ví dụ ghép component, dữ liệu trong đó là minh hoạ.

## Bố cục

Sidebar `fe-nav` cố định bên trái (224px), vùng nội dung trên `bg` với lề `space-5`. Trên cùng: `title` + hàng nút; ngay dưới: `fe-stats`; sau đó lưới `fe-panel` và `fe-table`. Chiều rộng nội dung không giới hạn — bảng được phép dùng hết màn hình.
