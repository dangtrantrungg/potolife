# potolife — Project Rules & Context

Dự án web thương mại điện tử cây cảnh **potolife** (tham khảo phong cách UI/UX từ [docs/livelyroot-ui-analysis.md](docs/livelyroot-ui-analysis.md)).

## 1. Tech Stack

- **Framework:** Vue 3 (`<script setup>`, Composition API, JavaScript)
- **Routing:** Vue Router (`src/router/index.js`)
- **State Management:** Pinia (`src/stores/`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`, khai báo trong `src/assets/main.css`)
- **Build & Tooling:** Vite 8, ESLint, Oxlint, Prettier (`npm`)

## 2. Cấu trúc thư mục

- `src/assets/` — CSS (`main.css`, `base.css`) và static assets import trong bundle
- `src/components/` — Reusable UI components (`PascalCase.vue`)
- `src/views/` — Route-level page components (`*View.vue`)
- `src/router/` — Định nghĩa routes
- `src/stores/` — Pinia stores (`use*Store`)
- `fonts/` — Bộ font local (`SVN-Ivy Mode` cho display/heading, `SVN-Sofia Pro` cho body/UI)
- `docs/` — Tài liệu phân tích, spec, research, QA của dự án
- `.agents/skills/` — Antigravity workspace skills đã tùy biến cho `potolife`

## 3. Quy chuẩn code & UI

- **Vue 3:** Luôn dùng `<script setup>` (JavaScript); tách component nếu vượt ~200 dòng hoặc lặp lại logic; dùng `storeToRefs()` khi destructure state/getters từ Pinia store.
- **Tailwind CSS v4:**
  - Không viết CSS reset ngoài `@layer base` (sẽ ghi đè `@layer utilities`).
  - Khai báo biến màu, font, spacing tùy chỉnh trong `@theme` ở `src/assets/main.css` thay vì hardcode lặp lại.
- **Chất lượng UI/UX:**
  - Luôn xử lý đủ trạng thái loading, empty và error cho dữ liệu bất đồng bộ.
  - Bảo đảm semantic HTML (`<button>`, `<a>`, `alt` cho ảnh) và responsive trên mobile / tablet / desktop.
- **Ngôn ngữ:**
  - Giao diện (UI text): nhất quán theo ngôn ngữ sản phẩm (ưu tiên tiếng Việt hoặc tiếng Anh đồng bộ toàn màn hình, không trộn lẫn tùy tiện).
  - Code identifiers: tiếng Anh (`PascalCase` cho component, `camelCase` cho biến/hàm).
  - Comment: ngắn gọn giải thích *tại sao* (non-obvious why), không lặp lại *cái gì*.

## 4. Kiểm tra & Git

- **Lệnh kiểm tra trước khi hoàn thành thay đổi code:**
  - `npm run lint` (chạy `oxlint` + `eslint`)
  - `npm run build` (kiểm tra build production với Vite)
  - `npm run format` (format `src/` bằng Prettier khi cần)
- **Git:** Nhánh chính của repository là `master`. Sử dụng `.agents/skills/git-conventions/SKILL.md` khi tạo nhánh hoặc viết commit message.
