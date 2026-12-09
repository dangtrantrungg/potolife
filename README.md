# potolife

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## AI Workflows & Skills (`potolife` + GitHub Spec Kit)

Dự án tích hợp song song hai bộ workflow trong [`.agents/skills/`](.agents/skills/) và dùng chung bộ quy chuẩn gốc từ [`AGENTS.md`](AGENTS.md) và [`.specify/memory/constitution.md`](.specify/memory/constitution.md).

### 1. Bộ skill `potolife` (thay đổi nhanh, brownfield, tài liệu & review)

Kích hoạt tự nhiên theo ngữ cảnh hoặc nhắc tên skill khi làm việc với code/tài liệu sẵn có:

| Skill | Mục đích sử dụng |
|---|---|
| `clarify-requirements` | Soi `docs/` + `src/` và tách câu hỏi làm rõ thành Phần A (PM/nghiệp vụ) & Phần B (dev nội bộ) |
| `doc-writing` | Viết tài liệu chuẩn trong `docs/` (research, business/technical spec, QA test case, QA checklist) |
| `poto-frontend` | Quy chuẩn Vue 3 (`<script setup>`), Pinia (`storeToRefs`), Tailwind CSS v4 (`@theme`, `@layer base`), design tokens & fonts |
| `code-review` | Rà soát lỗi reactivity, XSS, responsive, Tailwind cascade và chạy `npm run lint` / `npm run build` |
| `git-conventions` | Quy chuẩn nhánh từ `master` và commit message theo Conventional Commits |

### 2. GitHub Spec Kit (pipeline Spec-Driven Development trong `specs/`)

Dùng cho tính năng mới nhiều bước cần tách bạch yêu cầu, thiết kế kỹ thuật và danh sách task chi tiết:

1. `/speckit-constitution` — Xem hoặc cập nhật hiến pháp dự án tại [`.specify/memory/constitution.md`](.specify/memory/constitution.md) *(đã đồng bộ sẵn từ `AGENTS.md`)*.
2. `/speckit-specify <mô tả tính năng>` — Sinh `specs/<NNN-feature>/spec.md` (tập trung vào *what* & *why*).
3. `/speckit-clarify` *(tùy chọn)* — Hỏi bổ sung các điểm mơ hồ hoặc edge cases trước khi thiết kế kỹ thuật.
4. `/speckit-plan` — Sinh thiết kế kỹ thuật (`plan.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`).
5. `/speckit-checklist` *(tùy chọn)* — Sinh checklist kiểm tra chất lượng yêu cầu sau khi lập plan.
6. `/speckit-tasks` — Băm nhỏ `plan.md` thành `tasks.md` theo thứ tự phụ thuộc.
7. `/speckit-analyze` *(tùy chọn)* — Kiểm tra chéo tính nhất quán giữa `spec.md`, `plan.md` và `tasks.md`.
8. `/speckit-implement` — Triển khai code tuần tự theo `tasks.md`.
9. `/speckit-converge` — Đối chiếu codebase với spec/plan/tasks để bổ sung các đầu việc còn thiếu vào `tasks.md`.

### 3. Cách chọn và kết hợp linh hoạt

- **Sửa bug, tinh chỉnh UI, hoặc viết spec/QA riêng lẻ trong `docs/`:**
  ```text
  clarify-requirements (nếu cần) → poto-frontend / doc-writing → code-review → git-conventions
  ```
- **Xây dựng tính năng lớn từ đầu theo SDD trong `specs/`:**
  ```text
  /speckit-specify → /speckit-clarify → /speckit-plan → /speckit-tasks → /speckit-analyze → /speckit-implement → code-review → git-conventions
  ```

### Lưu ý khi sử dụng

- **Giữ đồng bộ quy chuẩn:** Khi thay đổi quy tắc kiến trúc hoặc convention cốt lõi, cần giữ [`AGENTS.md`](AGENTS.md) và [`.specify/memory/constitution.md`](.specify/memory/constitution.md) nhất quán với nhau.
- **Kiểm tra trước khi commit:** Luôn chạy `npm run lint` và `npm run build` sau khi chỉnh sửa code trong `src/`.
- **Môi trường AI khác (tùy chọn):** Hiện Spec Kit đang cài integration cho Antigravity (`agy` + PowerShell scripts). Nếu sử dụng thêm Claude Code, chạy:
  ```powershell
  specify integration install claude
  ```
