# Code

Khối code/cấu hình `fe-code`, code nội dòng `fe-inline-code`, phím tắt `fe-kbd`.

**Consumer cung cấp:** `<pre class="fe-code">` với nội dung đã escape; highlight tối giản bằng 5 span: `.c` comment, `.k` keyword/section, `.s` string, `.n` number, `.p` prompt (không chọn được khi copy).

- Highlight phía server (ví dụ `syntect` trong Rust) và map về 5 class trên — không dùng theme nhiều màu.
- Do: lệnh copy được nguyên vẹn; prompt `$` dùng `.p`.
- Don't: nền đen cứng trong theme sáng; số dòng trừ khi cần trỏ tới dòng.
