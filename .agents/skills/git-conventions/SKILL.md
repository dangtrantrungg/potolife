---
name: git-conventions
description: >-
  Use this skill when creating a new git branch, staging changes, or writing a
  commit message for the potolife repository.
---

# Git Conventions — potolife

Áp dụng quy chuẩn đặt tên nhánh và commit message thống nhất cho repository `potolife`.

## Quy tắc nhánh (Branching)

- **Nhánh chính (Production/Default):** `master`
- **Tên nhánh làm việc:** `<type>/<short-kebab-desc>` (có thể gắn số issue/ticket ở đầu nếu có: `<type>/<id>-<short-kebab-desc>`)

| Prefix | Mục đích | Ví dụ |
| --- | --- | --- |
| `feat/` | Tính năng mới | `feat/home-hero-carousel` |
| `fix/` | Sửa lỗi | `fix/product-card-overflow` |
| `style/` | Cập nhật UI/CSS/Tailwind không đổi logic | `style/theme-tokens` |
| `refactor/` | Tái cấu trúc code | `refactor/cart-store` |
| `docs/` | Tài liệu, phân tích, spec | `docs/livelyroot-analysis` |
| `chore/` | Cấu hình, dependencies, tooling | `chore/setup-agent-skills` |

Lệnh tạo nhánh từ `master`:
```powershell
git checkout -b feat/home-hero-carousel
```

## Quy tắc Commit Message (Conventional Commits)

Định dạng:
```text
<type>(<scope>): <tóm tắt ngắn gọn bằng tiếng Anh, viết thường, không dấu chấm cuối>

[Tùy chọn: mô tả chi tiết lý do thay đổi bằng tiếng Việt hoặc tiếng Anh]
```

**Các `type` chuẩn:** `feat`, `fix`, `style`, `refactor`, `docs`, `test`, `chore`.

**Ví dụ:**
- `feat(home): add hero slideshow and trust bar`
- `fix(card): prevent title truncation on mobile`
- `docs: add livelyroot homepage ui analysis`
- `chore: configure tailwind v4 and workspace skills`

## Quy trình trước khi commit

1. Kiểm tra file thay đổi bằng `git status` và `git diff` (đảm bảo không commit nhầm `workspace/`, `.env`, hoặc file tạm).
2. Chạy kiểm tra build/lint khi có thay đổi trong `src/`:
   ```powershell
   npm run lint
   npm run build
   ```
3. Trả về **commit message / tên nhánh** dạng copy-paste được kèm lệnh `git` sẵn sàng chạy.
