---
name: clarify-requirements
description: >-
  Use this skill when the user provides a new feature request, requirement, or
  specification that has ambiguities, missing edge cases, or unconfirmed behavior
  and needs structured clarification questions before implementation.
---

# Làm Rõ Yêu Cầu (Requirement Clarification)

Chuyển hóa mô tả tính năng hoặc spec còn mơ hồ thành danh sách câu hỏi **có giá trị cao**, tách bạch giữa câu hỏi nghiệp vụ (cho PM/chủ sản phẩm) và ghi chú kỹ thuật (cho dev).

## Quy trình 5 bước

### Bước 1: Phân loại thông tin đầu vào
Đọc toàn bộ yêu cầu/spec và gắn nhãn từng điểm thành 4 nhóm:
- ✅ **Rõ ràng:** Logic/behavior đã đủ để implement.
- ❓ **Mơ hồ:** Có nhắc đến nhưng thiếu quy tắc cụ thể.
- ❌ **Thiếu:** Edge case, trạng thái rỗng/lỗi, hoặc luồng bắt buộc bị bỏ sót.
- ⚠️ **Mâu thuẫn:** Xung đột nội tại hoặc lệch với hành vi hiện có trong app.

### Bước 2: Đối chiếu tài liệu hiện có (`docs/`)
Kiểm tra các file trong `docs/` để tránh hỏi lại những quyết định thiết kế hoặc UI/UX đã thống nhất trước đó.

### Bước 3: Kiểm tra code hiện tại (`src/`)
Tìm và đọc các view, component, router và Pinia store liên quan trong `src/` để biết cấu trúc dữ liệu và pattern đang có. Nếu không tìm thấy trong code, đánh dấu `[Cần xác nhận]`.

### Bước 4: Xác định khoảng trống (Gaps)
- Yêu cầu nhắc X nhưng code chưa có -> Câu hỏi về phạm vi implement mới.
- Yêu cầu nói Y nhưng code đang làm Z -> Hỏi ý định thay đổi hay giữ song song.
- Yêu cầu giống feature đã có -> Đề xuất assumption theo pattern cũ để người dùng xác nhận nhanh.
- Edge case (rỗng, lỗi mạng, phân quyền, validation) chưa nêu -> Hỏi hành vi mong muốn.

### Bước 5: Trình bày tách 2 luồng
Áp dụng mẫu [clarify-template.md](./references/clarify-template.md):
- **Phần A — Câu hỏi nghiệp vụ (cho PM / Stakeholder):** Viết bằng ngôn ngữ người dùng, nêu rõ **Scenario** ("Khi ... thì ...") và **Quyết định cần chọn**; tuyệt đối không nhắc tên file, biến hay kỹ thuật.
- **Phần B — Ghi chú kỹ thuật (nội bộ dev):** Ghi nhận phát hiện từ `src/`, tác động tới store/router/component và các assumption kỹ thuật.

## Kiểm tra đầu ra
- Không hỏi những câu đã có câu trả lời rõ ràng trong `docs/` hoặc `src/`.
- Phân loại mức ưu tiên rõ ràng: 🔴 Blocking (phải chốt trước khi code), 🟡 Quan trọng, 🟢 Assumption (đề xuất mặc định).
