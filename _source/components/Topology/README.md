# Topology

Đồ thị node–link render SVG: spine-leaf, peer mesh, service graph. Trạng thái link và node qua `data-state`, tooltip qua `<title>` gốc của SVG.

**Consumer cung cấp:** `<div class="fe-topo"><svg viewBox>` với `line.link` (hoặc `path.link`) và các `g.n` chứa `rect`/`circle` + `text` (+ `text.sub`), mỗi `g.n` có `<title>` và `tabindex="0"`.

| Phần tử | Thuộc tính |
|---|---|
| `.link` | `data-state="busy"` (warn, 2px) · `"down"` (err, đứt) · `"relay"` (faint, chấm) |
| `.n` | `data-state="warn|err"` · `data-role="self"` (node cục bộ, viền accent) |
| `text.tier` | nhãn tầng (SPINE, LEAF) |

- Layout tính ở server (lớp cố định cho spine-leaf, vòng tròn cho mesh nhỏ). Trên ~40 node: chuyển sang bảng + Heatgrid thay vì đồ thị.
- Luôn kèm `fe-legend` giải thích kiểu đường.
- Don't: force-layout chuyển động; nhãn chồng lên đường.
