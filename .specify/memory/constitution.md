<!--
Sync Impact Report:
- Version change: template -> 1.0.0
- Initialized from: AGENTS.md, package.json, and .agents/skills/ (poto-frontend, code-review, doc-writing, clarify-requirements, git-conventions)
- Added sections: Core Principles (I-V), Technology & Design System Constraints, Development Workflow & Quality Gates, Governance
- Deferred TODOs: None
-->

# potolife Constitution

## Core Principles

### I. Vue 3 Composition & Modular Architecture

All views and components MUST use Vue 3 `<script setup>` with JavaScript and the Composition API; TypeScript MUST NOT be introduced piecemeal without a project-wide decision. Reusable UI components MUST reside in `src/components/` (`PascalCase.vue`) and route-level views in `src/views/` (`*View.vue`). Components exceeding ~200 lines or duplicating logic MUST be extracted into smaller components or `src/composables/`. State and getters destructured from Pinia stores (`src/stores/use*Store`) MUST use `storeToRefs()` to preserve reactivity, and child components MUST NOT mutate `props` directly.

### II. Tailwind CSS v4 & Design System Fidelity

Visual styling MUST use Tailwind CSS v4 (`@tailwindcss/vite`) with design tokens declared inside `@theme` in `src/assets/main.css` rather than duplicating hardcoded hex values or font stacks across components. UI work MUST align with the Lively Root-inspired design system documented in `docs/livelyroot-ui-analysis.md` (palette tokens `--color-cream`, `--color-sand`, `--color-linen`, `--color-border-warm`, `--color-forest`, `--color-terracotta`, `--color-berry`, `--color-sage`, `--color-olive` and local fonts `SVN-Ivy Mode` / `SVN-Sofia Pro` in `fonts/`). Any CSS reset or global base rule MUST live inside `@layer base { ... }` so Tailwind utility classes are never overridden.

### III. Complete UI States, Accessibility & Responsiveness

Every asynchronous or data-driven view MUST explicitly handle loading, empty, and error states. Templates MUST use semantic HTML (`<button>`, `<a>`/`<RouterLink>`, meaningful `alt` text on images), use stable unique keys (never array `index` on mutable lists) in `v-for`, and MUST NOT pass untrusted input to `v-html`. Layouts MUST remain free of horizontal overflow across mobile (`<768px`), tablet (`768px–1023px`), and desktop (`>=1024px`). User-facing UI text MUST remain language-consistent across each screen.

### IV. Spec-First Clarity & Dual-Workflow Interoperability

Non-trivial features with open questions or existing-code dependencies SHOULD be clarified against `docs/` and `src/` before implementation (using `clarify-requirements` or `/speckit-clarify`). Business specifications MUST describe user behavior and acceptance criteria without leaking implementation jargon, while technical plans MUST ground component, router, and Pinia store changes in the existing codebase. Spec Kit pipelines (`specs/<feature>/`) and `potolife` project skills (`.agents/skills/`) MUST obey the same rules and complement rather than contradict each other.

### V. Verification & Clean Git Discipline

Code identifiers MUST be in English (`PascalCase` for components, `camelCase` for variables and functions), and comments SHOULD concisely explain non-obvious *why* rather than restating *what*. Before any code change is declared complete, `npm run lint` (`oxlint` + `eslint`) and `npm run build` MUST run and pass with zero errors. Branching and Conventional Commits against `master` MUST follow `.agents/skills/git-conventions/SKILL.md`.

## Technology & Design System Constraints

- **Runtime & Stack:** Vue `^3.5.42`, Vue Router `^5.3.1`, Pinia `^4.0.3`, Vite `^8.2.2`, Tailwind CSS `^4.3.5` (Node `^22.18.0 || >=24.12.0`).
- **Tooling & Quality:** `oxlint`, `eslint` (`eslint-plugin-vue`, `eslint-config-prettier`), and `prettier` (`npm run format` for `src/`).
- **Secrets & Bundling:** Private secrets or API keys MUST NOT be hardcoded inside `src/` client bundles.
- **Directory Boundaries:** Formal project documentation lives in `docs/`, Spec Kit feature workspaces live in `specs/` (with Spec Kit config/templates/scripts in `.specify/`), and local scratch/reference toolkits in `workspace/` or `_workspace/` remain gitignored.

## Development Workflow & Quality Gates

- **Quick / Brownfield Changes:** Use `potolife` skills directly — `clarify-requirements` (if ambiguous) → `poto-frontend` (implement) → `code-review` (`npm run lint` + `npm run build`) → `git-conventions`.
- **Structured Multi-Step Features (Spec Kit):** Run `/speckit-specify` → `/speckit-clarify` (optional) → `/speckit-plan` → `/speckit-tasks` → `/speckit-analyze` (optional) → `/speckit-implement` (applying `poto-frontend` conventions), followed by `code-review` and `git-conventions`.
- **Documentation & QA:** When authoring standalone docs or QA artifacts under `docs/`, follow `doc-writing` and `.agents/skills/doc-writing/references/doc-standards.md`.

## Governance

This constitution and `AGENTS.md` define the non-negotiable baseline for `potolife`; in any conflict regarding runtime Vue/Tailwind/Git rules, `AGENTS.md` and this constitution supersede ad-hoc prompt preferences. Amendments MUST preserve semantic versioning (`MAJOR.MINOR.PATCH`) and keep `AGENTS.md` and `.specify/memory/constitution.md` aligned. All reviews and Spec Kit `/speckit-plan` / `/speckit-analyze` gates MUST verify compliance with Core Principles I–V; use `AGENTS.md` and `.agents/skills/` for day-to-day execution guidance.

**Version**: 1.0.0 | **Ratified**: 2026-12-09 | **Last Amended**: 2026-12-09
