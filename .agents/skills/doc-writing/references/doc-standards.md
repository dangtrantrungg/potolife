# Tiêu chuẩn Format & Chất lượng Tài liệu — potolife

## 1. Frontmatter

Các tài liệu chính thức (spec, research, QA) nên mở đầu bằng YAML frontmatter:

```yaml
---
title: '{Tiêu đề rõ ràng bằng tiếng Việt}'
description: '{Tóm tắt một dòng}'
version: v1.0.0
last_updated: 'YYYY-MM-DD'
status: draft # draft | review | approved
---
```

## 2. Cấu trúc & Trình bày

- **Câu mở đầu dưới H1:** 1–2 câu nêu rõ mục đích tài liệu và đối tượng đọc.
- **Heading đánh số (`## 1.`, `### 1-1.`):** Giúp dễ tham chiếu khi trao đổi; không nhảy cấp heading (ví dụ H2 -> H4); không dùng chữ đậm thay heading.
- **Bảng Trước → Sau (Before/After):** Khi mô tả thay đổi UI hoặc logic, ưu tiên bảng so sánh `Hiện tại` vs `Sau thay đổi`.
- **Code blocks:** Luôn khai báo ngôn ngữ (`javascript`, `vue`, `css`, `json`, `bash`, `mermaid`).
- **Bảng dữ liệu:** Không để ô trống hoàn toàn — dùng `—` hoặc `Không có`.

## 3. Tiêu chuẩn nội dung

- **Tóm tắt độc lập:** Phần mở đầu / Executive Summary đủ ý để đọc nhanh không cần lướt toàn bộ file.
- **Cụ thể, đo lường được:** Tránh từ ngữ mơ hồ như `"TBD"`, `"đơn giản"`, `"tốt nhất"`, `"nhiều"`, `"sớm"`, `"v.v."`. Thay bằng số liệu, điều kiện `Given / When / Then`, hoặc danh sách câu hỏi mở cụ thể.
- **Thuật ngữ IT:** Giữ nguyên tiếng Anh đối với thuật ngữ kỹ thuật chuẩn (`component`, `store`, `route`, `composable`, `API`, `endpoint`, `breakpoint`, `token`, `lint`, `build`).

## 4. Checklist tự kiểm tra

- [ ] Đã điền đủ các section cần thiết, không còn placeholder `...` hay `TBD`?
- [ ] Các đường dẫn file/code được kiểm chứng tồn tại trong repo?
- [ ] Spec nghiệp vụ không trộn jargon code; spec kỹ thuật đủ chi tiết để dev implement ngay?
- [ ] Bảng test cases có đủ happy path, error cases và edge cases?
