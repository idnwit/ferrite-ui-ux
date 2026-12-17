# Switch

Bật/tắt có hiệu lực ngay (`fe-switch`); `fe-check` là checkbox để chọn nhiều hàng hoặc tick trong form có nút Save.

**Consumer cung cấp:** `<label class="fe-switch"><input type="checkbox" role="switch"> Nhãn</label>`; trạng thái bằng `checked` / `disabled` gốc của HTML.

```html
<label class="fe-switch">
  <input type="checkbox" role="switch" name="autoscale" hx-put="/pools/3/autoscale" hx-trigger="change" checked>
  Auto-scale
</label>
```

- Do: switch = áp dụng ngay (gửi request khi `change`); checkbox = chờ Save.
- Don't: switch cho hành động phá huỷ — dùng `fe-btn--danger` + xác nhận.
