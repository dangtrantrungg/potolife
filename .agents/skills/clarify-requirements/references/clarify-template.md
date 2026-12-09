---
title: '{Feature} — Làm rõ yêu cầu'
source_spec: '{đường dẫn hoặc mô tả nguồn yêu cầu}'
generated: 'YYYY-MM-DD'
status: pending-answers
---

# {Feature} — Câu hỏi làm rõ yêu cầu

## Đã hiểu — Không cần hỏi lại

- {Tóm tắt ngắn gọn các điểm đã rõ bằng ngôn ngữ nghiệp vụ}

---

## PHẦN A: Câu hỏi nghiệp vụ (cho PM / Chủ sản phẩm)

> Cần xác nhận {N} điểm trước khi triển khai. Các mục 🟢 sẽ dùng theo đề xuất mặc định nếu không có thay đổi.

### 🔴 Cần trả lời trước khi bắt đầu

1. **{Tên vấn đề ngắn gọn}**
   - **Tình huống:** Khi {hành động người dùng} thì {điều kiện}...
   - **Ví dụ cụ thể:** {ví dụ dễ hiểu bằng dữ liệu thực tế}
   - **Quyết định cần chọn:** Phương án A hay Phương án B?

### 🟡 Cần làm rõ thêm

1. **{Tên vấn đề}**
   - **Tình huống:** ...
   - **Quyết định cần chọn:** ...

### 🟢 Assumption đề xuất — Xin xác nhận

1. **Giả định:** {Hành vi mặc định đề xuất}
   - **Lý do:** {Dựa trên pattern sẵn có trong app}
   - **Nếu sai:** {Ảnh hưởng với người dùng cuối}

---

## PHẦN B: Ghi chú kỹ thuật (nội bộ dev)

### Phát hiện từ codebase (`src/`)

- {File/component/store liên quan và ràng buộc kỹ thuật phát hiện được}

### Technical assumptions

- {Giả định về state, routing, responsive hoặc API}
