---
title: '{Tính năng} — QA Checklist'
description: 'Checklist kiểm tra chất lượng trước khi merge hoặc deploy'
version: v1.0.0
last_updated: 'YYYY-MM-DD'
status: draft
---

# {Tính năng} — QA Checklist

## 1. Kiểm tra chức năng

- [ ] Luồng chính (happy path) hoạt động đúng theo spec
- [ ] Validation và thông báo lỗi hiển thị rõ ràng
- [ ] Các đường dẫn Vue Router điều hướng đúng, không lỗi 404 bất thường

## 2. Kiểm tra UI & Responsive

- [ ] Đúng bảng màu, typography (`SVN-Ivy Mode` / `SVN-Sofia Pro`) và spacing
- [ ] Không tràn ngang (horizontal scroll) trên mobile (`375px`), tablet (`768px`), desktop (`1280px+`)
- [ ] Có đủ loading state, empty state và error state
- [ ] Ảnh có `alt`, nút/link dùng semantic HTML

## 3. Kiểm tra kỹ thuật & Hồi quy

- [ ] `npm run lint` pass với 0 errors / 0 warnings
- [ ] `npm run build` tạo bundle thành công
- [ ] Các tính năng liên quan trước đó không bị ảnh hưởng
