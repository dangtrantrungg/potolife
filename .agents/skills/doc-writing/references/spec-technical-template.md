---
title: '{Tính năng} — Đặc tả Kỹ thuật'
description: '{Tóm tắt một dòng về kiến trúc và phạm vi thay đổi kỹ thuật}'
version: v1.0.0
last_updated: 'YYYY-MM-DD'
status: draft
---

# {Tính năng} — Đặc tả Kỹ thuật

Tài liệu kỹ thuật cho **{Tính năng}** trên `potolife` (Vue 3 + Pinia + Vue Router + Tailwind CSS v4).

---

## 1. Tổng quan kiến trúc & Luồng dữ liệu

```mermaid
flowchart LR
  View["View (*View.vue)"] --> Component["UI Components"]
  View --> Store["Pinia Store (use*Store)"]
  Store --> Data["Mock Data / API Client"]
```

---

## 2. Cấu trúc Component & Routing

| File | Loại | Trách nhiệm |
| --- | --- | --- |
| `src/views/{Name}View.vue` | Mới / Sửa | {Mô tả} |
| `src/components/{Name}.vue` | Mới / Sửa | {Mô tả} |
| `src/router/index.js` | Sửa | {Route path và name} |

---

## 3. State Management (Pinia) & Data Shape

- **Store:** `src/stores/{name}.js` (`use{Name}Store`)
- **State / Getters / Actions:**

```javascript
// Shape dữ liệu chính
const sampleItem = {
  id: 'string',
  name: 'string',
  price: 0,
}
```

---

## 4. Đặc tả UI States & Responsive

- **Loading state:** {Skeleton / Spinner}
- **Empty state:** {Thông điệp + CTA}
- **Error state:** {Hiển thị lỗi + nút thử lại}
- **Breakpoints:** Mobile (`<768px`), Tablet (`768px–1023px`), Desktop (`>=1024px`)

---

## 5. Rủi ro & Điểm cần lưu ý

| Rủi ro | Mức độ | Biện pháp xử lý |
| --- | --- | --- |
| {Rủi ro 1} | High / Med / Low | {Biện pháp} |

---

## 6. Thứ tự triển khai & Kiểm tra

1. {Bước 1}
2. {Bước 2}
3. Chạy `npm run lint` và `npm run build` để xác nhận không có lỗi.
