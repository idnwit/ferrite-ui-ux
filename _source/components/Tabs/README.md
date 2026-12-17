# Tabs

Chuyển giữa các khía cạnh của cùng một resource; gạch chân 2px `accent` dưới tab đang chọn.

**Consumer cung cấp:** `div.fe-tabs[role=tablist]` chứa `button.fe-tab[role=tab]`, tab đang chọn có `aria-selected="true"`; số đếm tuỳ chọn trong `span.fe-count`.

Mẫu htmx — server trả về cả tablist + nội dung, nên trạng thái chọn luôn đúng:

```html
<div id="node-tabs" hx-target="#node-tabs" hx-swap="outerHTML">
  <div class="fe-tabs" role="tablist">
    <button class="fe-tab" role="tab" aria-selected="true" hx-get="/nodes/7/overview" hx-push-url="true">Overview</button>
    …
  </div>
  <div role="tabpanel">…</div>
</div>
```

- Do: `hx-push-url` để mỗi tab có URL riêng.
- Don't: quá 7 tab; tab trong tab.
