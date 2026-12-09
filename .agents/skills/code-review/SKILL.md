---
name: code-review
description: >-
  Use this skill when reviewing pull requests, staged diffs, or newly generated
  Vue 3, Pinia, Vue Router, and Tailwind CSS code for bugs, security issues,
  reactivity pitfalls, and project conventions.
---

# Code Review — potolife (Vue 3 + Tailwind CSS v4)

Review code theo tiêu chuẩn chất lượng, bảo mật, hiệu năng và quy ước của dự án `potolife`.

## Quy trình Review

1. **Xác định phạm vi:** Kiểm tra diff (`git diff` / `git status`) hoặc các file được yêu cầu review trong `src/`.
2. **Kiểm tra theo danh mục tiêu chí bên dưới.**
3. **Phân loại mức độ vấn đề:**
   - 🔴 **Blocker:** Bug logic, lỗ hổng bảo mật (XSS), mất reactivity, vỡ build/lint — phải sửa trước khi merge.
   - 🟡 **Major:** Thiếu loading/empty/error state, CSS ngoài layer đè Tailwind, hiệu năng kém, component quá lớn — nên sửa ngay.
   - 🟢 **Minor:** Đặt tên chưa rõ, import thừa, lặp code nhỏ.
   - 💡 **Suggestion:** Đề xuất cải thiện không bắt buộc.
4. **Chạy kiểm tra thực tế (nếu đang review workspace):**
   ```powershell
   npm run lint
   npm run build
   ```

## Tiêu chí kiểm tra Vue 3 & Tailwind CSS v4

### 🔴 Blockers
- **XSS:** Dùng `v-html` với dữ liệu từ user/API chưa sanitize.
- **Mất Reactivity (Pinia / Props):** Destructure trực tiếp `const { items } = useCartStore()` mà không dùng `storeToRefs(store)`, hoặc mutate trực tiếp `props` từ component con.
- **Key sai trong `v-for`:** Dùng `index` làm `:key` cho danh sách có thêm/xóa/sắp xếp lại.
- **Secrets lộ trong client bundle:** Hardcode API key bí mật hoặc token riêng tư trong `src/`.
- **Lỗi build / lint:** Sai cú pháp Vue SFC, lỗi Oxlint hoặc ESLint.

### 🟡 Major
- **Phá vỡ Tailwind v4 Cascade:** Viết CSS reset hoặc style global (`* { margin: 0 }`, `a { color: ... }`) bên ngoài `@layer base` khiến Tailwind utility classes mất tác dụng.
- **Thiếu trạng thái UI:** Gọi dữ liệu bất đồng bộ nhưng thiếu loading indicator, empty state hoặc xử lý lỗi.
- **Trùng lặp logic:** Copy-paste cùng một khối logic/template thay vì tách composable (`src/composables/`) hoặc component tái sử dụng.
- **Accessibility & Semantic HTML:** Dùng `<div @click>` thay cho `<button>`/`<RouterLink>`, thiếu thuộc tính `alt` trên `<img>`.
- **Responsive:** Bố cục cố định width gây tràn ngang (horizontal overflow) trên mobile/tablet.

### 🟢 Minor
- Component dài >200 dòng nên tách nhỏ.
- Hardcode lặp lại các mã màu/font đã có trong `@theme`.
- Tên biến/component chưa theo quy chuẩn (`PascalCase.vue`, `use*Store`, `camelCase`).

## Định dạng báo cáo kết quả

```markdown
## Code Review — {Phạm vi / Tên tính năng}

### 🔴 Blockers
1. `{file}:{line}` — {Mô tả vấn đề cụ thể}
   > Đề xuất: {Hướng sửa}

### 🟡 Major
...

### 🟢 Minor / 💡 Suggestions
...

### ✅ Điểm làm tốt
- {Ít nhất 1 điểm tốt ghi nhận được trong code}
```

Kết luận:
- Không có blocker: `✅ Approved (với {N} gợi ý nhỏ)`
- Có blocker: `🚫 Changes requested — cần xử lý {N} blockers`
