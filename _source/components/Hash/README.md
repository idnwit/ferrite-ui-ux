# Hash

Hiển thị định danh dài (peer ID, CID, block hash, commit, fingerprint) cắt giữa: giữ đầu và đuôi, bản đầy đủ ở `title`, nút copy.

**Consumer cung cấp:** `<span class="fe-hash" title="<full>">` chứa phần đầu, `span.fe-hash__mid` (…), phần đuôi, tuỳ chọn `button.fe-hash__copy`.

- Mặc định 8 ký tự đầu + 6 ký tự cuối; trong bảng dày đặc 6 + 4.
- Nút copy dùng một dòng JS nhỏ (`navigator.clipboard.writeText(el.title)`) hoặc `hx-on:click`.
- Don't: cắt đuôi bằng ellipsis CSS (mất phần cuối dùng để đối chiếu); viết hoa hash.
