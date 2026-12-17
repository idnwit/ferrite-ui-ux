# Nav

Sidebar điều hướng chính, rộng `sidebar` (224px), trên `surface` với viền phải `line`.

**Consumer cung cấp:** `<nav class="fe-nav">` chứa `fe-nav__brand` (tên sản phẩm), các `a.fe-nav__item` (mục hiện tại có `aria-current="page"`), tuỳ chọn `fe-nav__section` làm tiêu đề nhóm và `span.fe-count`.

- Dùng `hx-boost="true"` trên `<nav>` để chuyển trang mà không reload toàn bộ; server render lại `aria-current`.
- `fe-nav__brand .fe-mark` là ô vuông `accent` 10px — dấu hiệu duy nhất, không logo.
- Don't: icon cho mọi mục; quá 2 cấp; nav thu gọn thành icon-only.
