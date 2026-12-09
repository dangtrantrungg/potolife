---
name: poto-frontend
description: >-
  Use this skill when designing, building, or styling Vue 3 pages, components,
  Pinia stores, or UI layouts for the potolife storefront using Tailwind CSS v4
  and the Lively Root-inspired design system.
---

# potolife Frontend & Design System

Hướng dẫn thiết kế và implement giao diện Vue 3 + Tailwind CSS v4 cho dự án **potolife**.

## 1. Tech Stack & Quy chuẩn

- **Vue 3 (`<script setup>`):** Dùng JavaScript, Composition API; tách component khi vượt ~200 dòng hoặc có logic lặp lại.
- **Pinia:** Đặt store tại `src/stores/` (`use*Store`). Khi destructure state/getters trong component, luôn bọc bằng `storeToRefs(store)`.
- **Vue Router:** Đặt view tại `src/views/*View.vue`, reusable component tại `src/components/`.
- **Tailwind CSS v4:**
  - Tokens màu và font khai báo trong `@theme` ở `src/assets/main.css`.
  - Mọi CSS reset/base phải đặt bên trong `@layer base { ... }`, không viết selector trần (`*`, `a`, `body`) ở ngoài layer vì sẽ ghi đè utility classes.

## 2. Design System (Tham khảo `docs/livelyroot-ui-analysis.md`)

### Bảng màu chuẩn

| Token đề xuất | Hex | Mục đích sử dụng |
| --- | --- | --- |
| `--color-cream` | `#f6f5ee` | Nền trang chính (warm alabaster) |
| `--color-sand` | `#edebdd` | Nền phụ, nền card sản phẩm, band đánh giá |
| `--color-linen` | `#efece4` | Nền Footer (chữ `#1c1d1d`) |
| `--color-border-warm` | `#e8e8e1` | Viền và đường phân cách |
| `--color-forest` | `#343f32` | Chữ chính, giá tiền, Trust Bar, nền card tối |
| `--color-terracotta` | `#c99383` | CTA editorial chính (hover `#c18471`, chữ `#f6f5ee`) |
| `--color-berry` | `#bc106a` | Badge sale, CTA khuyến mãi, chấm giỏ hàng |
| `--color-sage` | `#d6e1b2` | Tag trạng thái (`Best Seller`, `Mới`), chữ `#374932` |
| `--color-olive` | `#818b5e` | Nền phụ (Patio Plants / chat button) |

### Typography (`fonts/`)

- **Display / Headings:** `SVN-Ivy Mode` (`fonts/SVN-Ivy Mode (10 fonts)/`) — dùng cho wordmark và tiêu đề section `<h2>`.
- **Body / UI / Nav:** `SVN-Sofia Pro` (`fonts/SVN-Sofia Pro (16 fonts)/`) — dùng cho navigation in hoa giãn chữ, tên sản phẩm, giá, badge và nội dung.

### Component Patterns

1. **Header 2 tầng sticky:** Announcement bar xoay vòng ở top -> Tier 1 (Logo, Search pill, Account/Cart) -> Tier 2 (Primary nav + Mega-menu).
2. **Product Card:** Ảnh vuông `1:1` trên nền `#edebdd` bo góc; nút Wishlist ở góc trên phải; badge xếp chồng ở góc dưới trái (`Sale` `#bc106a` + `Best Seller` `#d6e1b2`); tên, giá (`from ...` + giá gạch ngang), đánh giá sao, nhãn `Pet Friendly` / `Personalizable`.
3. **Section Rhythm:** Padding ngang hợp lý, gutter `~22px`, bo góc `9999px` cho pill CTA và `8px–16px` cho card/ảnh; tránh lạm dụng box-shadow, ưu tiên phân tầng bằng tương phản màu nền.

## 3. Quy trình thực hiện & Kiểm tra

1. Đọc 1–2 component/view tương tự trong `src/` và `src/assets/main.css` để khớp pattern hiện tại.
2. Phác thảo cấu trúc component & Pinia state trước khi viết code.
3. Bảo đảm đủ trạng thái loading, empty, error và responsive (mobile / tablet / desktop).
4. Sau khi chỉnh sửa, chạy kiểm tra và xác nhận không có lỗi:
   ```powershell
   npm run lint
   npm run build
   ```
