# Alert

Thông báo nội tuyến trong trang: thẻ mức độ mono (`err`, `warn`, `info`, `ok`, `note`), tiêu đề, mô tả, và một hành động tuỳ chọn.

**Consumer cung cấp:** `<div class="fe-alert fe-alert--err" role="alert">` với ba con: `fe-alert__tag`, một `div` chứa `fe-alert__title` (+ `fe-alert__body`), và một nút hoặc `<span>` trống.

- Tiêu đề nói *chuyện gì xảy ra với cái gì*; body nói *từ khi nào và hệ thống đã làm gì*.
- `role="alert"` chỉ cho lỗi mới xuất hiện; các mức khác không cần.
- Có thể đẩy từ server qua `hx-swap-oob="afterbegin:#alerts"`.
- Don't: viền trái màu, icon cảm xúc, câu "Oops!".
