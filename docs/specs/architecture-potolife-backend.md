---
title: 'potolife E-commerce — Kiến trúc Hệ thống & Tech Stack (HLD & ADR)'
description: 'Tài liệu thiết kế kiến trúc tổng thể (High-Level Design) và các quyết định công nghệ (ADR) cho hệ thống Backend 4 services và Admin Portal của potolife.'
version: v1.0.0
last_updated: '2026-12-12'
status: draft
---

# potolife E-commerce — Kiến trúc Hệ thống & Tech Stack (HLD & ADR)

Tài liệu này mô tả kiến trúc tổng thể (High-Level Design), phân ranh giới dịch vụ, lựa chọn Tech Stack, cấu trúc mã nguồn và chiến lược triển khai cho hệ thống Backend và Admin Portal của **potolife**, dựa trên [BRD đã phê duyệt](./brd-potolife-ecommerce.md). Đối tượng đọc gồm Product Owner, Backend/Frontend Engineer và DevOps.

---

## 1. Tóm tắt kiến trúc (Executive Summary)

- **Mô hình kiến trúc:** **Hybrid Architecture (Core Modular Monolith + 3 Satellite Microservices)** gồm tổng cộng **4 services**: `Auth`, `Core Commerce`, `Payment`, và `Notification`.
- **Tech Stack đồng nhất:** **TypeScript + NestJS** cho cả 4 backend services; **Vue 3 + Pinia + Tailwind CSS v4** cho Storefront và Admin Portal.
- **Dữ liệu & Giao tiếp:** **PostgreSQL 16** (tách 3 database độc lập theo nguyên tắc Database-per-Service) + **Prisma ORM**; **RabbitMQ** làm Message Broker cho Event-Driven; **Redis** cho caching, rate-limiting và cơ chế timeout thanh toán.
- **Tổ chức mã nguồn:** **Monorepo** (`apps/`, `services/`, `packages/contracts/`, `infra/`) giúp chia sẻ type/event contract giữa 4 services và 2 ứng dụng frontend, chạy toàn bộ môi trường dev local bằng 1 lệnh Docker Compose.

---

## 2. Sơ đồ kiến trúc tổng thể (System Context & Containers)

```mermaid
flowchart TB
    subgraph Clients["Frontend Applications"]
        SF["Storefront<br/>(Vue 3 + Tailwind v4)"]
        AD["Admin Portal<br/>(Vue 3 + Tailwind v4)"]
    end

    GW["API Gateway / Reverse Proxy<br/>(Nginx / Caddy)"]

    SF --> GW
    AD --> GW

    subgraph Backend["Backend Services (TypeScript + NestJS)"]
        AUTH["1. Auth Service<br/>(Identity Provider, RS256/JWKS, RBAC)"]
        CORE["2. Core Commerce Service<br/>(Catalog, Inventory, Cart, Order, Reviews, Leads)"]
        PAY["3. Payment Service<br/>(Gateway Abstraction, Webhook, Idempotency)"]
        NOTI["4. Notification Service<br/>(Email Templates VI/EN, Retry)"]
    end

    GW -->|"/api/v1/auth/*"| AUTH
    GW -->|"/api/v1/* & /api/v1/admin/*"| CORE
    GW -->|"/api/v1/payments/* & /webhooks/*"| PAY

    subgraph Data["Data & Messaging Infrastructure"]
        PG_AUTH[("PostgreSQL<br/>potolife_auth")]
        PG_CORE[("PostgreSQL<br/>potolife_core")]
        PG_PAY[("PostgreSQL<br/>potolife_payment")]
        RMQ{{"RabbitMQ<br/>(Event Bus + DLQ)"}}
        REDIS[("Redis<br/>(Cache, Rate Limit, TTL)")]
    end

    AUTH --> PG_AUTH
    CORE --> PG_CORE
    PAY --> PG_PAY

    AUTH <--> RMQ
    CORE <--> RMQ
    PAY <--> RMQ
    RMQ --> NOTI

    AUTH --> REDIS
    CORE --> REDIS
    PAY --> REDIS

    subgraph External["External Services"]
        R2["Cloudflare R2 / Cloudinary<br/>(Product Media - S3 API)"]
        MAIL["Resend / SMTP<br/>(Transactional Email)"]
        PGW["Payment Gateways<br/>(VNPay / MoMo / PayOS / Stripe)"]
    end

    CORE -. "Presigned URL" .-> R2
    AD -. "Direct Upload" .-> R2
    NOTI --> MAIL
    PAY <--> PGW
```

---

## 3. Phân ranh giới 4 Services (Service Boundaries)

| Service | Trách nhiệm chính | Database sở hữu | Giao tiếp đồng bộ (HTTP) | Sự kiện phát / nhận (RabbitMQ) |
| --- | --- | --- | --- | --- |
| **`auth-service`** | Đăng ký, đăng nhập, quên/đặt lại mật khẩu, Refresh Token, cấp phát JWT ký **RS256**, cung cấp **JWKS Public Key**, quản lý tài khoản nhân viên & phân quyền RBAC (`Customer`, `Staff`, `Super Admin`). | `potolife_auth` | `/api/v1/auth/*`, `/.well-known/jwks.json`, `/api/v1/admin/users/*` | **Phát:** `auth.user_registered`, `auth.password_reset_requested`, `auth.user_status_changed` |
| **`core-service`** | Modular Monolith chứa lõi thương mại: `Catalog` (song ngữ VI/EN, lọc, Quiz), `Inventory` (Cây theo Size + Chậu theo Loại/Size/Màu + Stock Ledger), `Cart & Promo`, `Order` (vòng đời, hủy đơn, hoàn kho), `Customer Profile`, `Reviews`, `Leads` (B2B & Newsletter), `Store Settings`. | `potolife_core` | `/api/v1/*`, `/api/v1/admin/*` | **Phát:** `order.created`, `order.status_updated`, `order.cancelled`, `lead.corporate_created`<br/>**Nhận:** `auth.user_registered`, `payment.succeeded`, `payment.failed`, `payment.expired` |
| **`payment-service`** | Tầng trừu tượng hóa cổng thanh toán (VNPay, MoMo, PayOS, Stripe...), tạo URL/phiên thanh toán, xác thực chữ ký Webhook, đảm bảo **Idempotency**, lưu sổ giao dịch tài chính và quản lý quá hạn thanh toán (15 phút). | `potolife_payment` | `/api/v1/payments/*`, `/webhooks/payments/:provider` | **Phát:** `payment.succeeded`, `payment.failed`, `payment.expired`<br/>**Nhận:** `order.cancelled` (đóng phiên chờ thanh toán nếu khách tự hủy) |
| **`notification-service`** | Tiêu thụ sự kiện nghiệp vụ, render template Email song ngữ Việt/Anh, gửi qua Resend/SMTP, tự động retry khi lỗi mạng và đẩy sang Dead-Letter Queue (DLQ) nếu thất bại liên tiếp. | Không cần DB riêng ở Phase 1 *(log lỗi qua DLQ/observability)* | Chỉ có `/health` (nội bộ) | **Nhận:** `order.created`, `order.status_updated`, `order.cancelled`, `auth.password_reset_requested`, `lead.corporate_created` |

---

## 4. Bảng tổng hợp Tech Stack

| Lớp (Layer) | Công nghệ chốt | Mục đích & Ghi chú |
| --- | --- | --- |
| **Backend Language & Framework** | **TypeScript + NestJS** | Đồng bộ 100% với Vue 3; kiến trúc Module/DI/Guard chuẩn Enterprise; tự sinh Swagger/OpenAPI (`@nestjs/swagger`). |
| **Frontend Storefront** | **Vue 3 + Pinia + Vue Router + Tailwind CSS v4** | Kế thừa nguyên codebase hiện có tại `potolife`. |
| **Frontend Admin Portal** | **Vue 3 + Pinia + Vue Router + Tailwind CSS v4** | Ứng dụng tách riêng (`apps/admin`), tái sử dụng design system & kinh nghiệm Vue 3. |
| **Primary Database** | **PostgreSQL 16** | ACID Transaction mạnh, hỗ trợ `SELECT ... FOR UPDATE` chống bán vượt kho, `JSONB` cho cấu hình/thuộc tính, Full-Text Search. |
| **ORM & Migrations** | **Prisma ORM** | Schema tường minh, type-safe tuyệt đối, migration có kiểm soát cho từng database (`auth`, `core`, `payment`). |
| **Message Broker** | **RabbitMQ** | Event-Driven giữa 4 services với Topic Exchange, Routing Key, Retry và Dead-Letter Queue (DLQ). |
| **Cache & Ephemeral State** | **Redis 7** | Rate-limiting (login/checkout/webhook), cache danh mục sản phẩm, hỗ trợ cơ chế khóa/TTL 15 phút cho thanh toán. |
| **API Gateway / Proxy** | **Nginx** (hoặc **Caddy**) | Định tuyến thống nhất `/api/v1/*`, HTTPS/TLS termination, giới hạn kích thước request. |
| **Object Storage (Ảnh)** | **Cloudflare R2** *(hoặc Cloudinary)*; local dùng **MinIO** | Chuẩn S3 API, miễn phí egress (R2), upload trực tiếp bằng Presigned URL từ Admin Portal. |
| **Transactional Email** | **Resend** *(hoặc SMTP)*; local dùng **Mailpit** | API gọn nhẹ, miễn phí 3.000 email/tháng cho giai đoạn đầu. |
| **Containerization & Dev** | **Docker & Docker Compose** | Chạy toàn bộ Postgres, RabbitMQ, Redis, MinIO, Mailpit và Nginx đồng nhất giữa máy dev và production. |
| **Validation & API Docs** | **class-validator / Zod + OpenAPI 3.1** | Kiểm tra dữ liệu chặt ở biên API, tự sinh tài liệu Swagger cho FE/Admin tích hợp. |

---

## 5. Các Quyết định Kiến trúc Trọng yếu (ADR — Architecture Decision Records)

### ADR-01: Hybrid Architecture (Core Modular Monolith + 3 Satellite Services)
- **Quyết định:** Giữ `Catalog`, `Inventory`, `Cart`, `Order`, `Reviews`, `Leads` trong cùng `core-service`; tách `auth-service`, `payment-service`, `notification-service` thành 3 microservice độc lập.
- **Lý do:** Đảm bảo nghiệp vụ nhạy cảm nhất (đặt hàng + áp mã giảm giá + trừ đồng thời tồn kho Cây & Chậu + ghi Stock Ledger) chạy trong **1 ACID Transaction** duy nhất, tránh rủi ro lệch kho của Distributed Saga, đồng thời vẫn cô lập tốt Identity, Payment Gateway và Async Notification để dễ scale và mở rộng Phase 2.
- **Đánh đổi:** Phải quản lý đồng bộ tối thiểu giữa `auth-service` (Identity) và `core-service` (Customer Profile) qua `user_id` và sự kiện RabbitMQ.

### ADR-02: Chọn TypeScript + NestJS cho toàn bộ Backend
- **Quyết định:** Sử dụng **TypeScript + NestJS** đồng nhất cho cả 4 services.
- **Lý do:** Cân bằng tối ưu giữa tốc độ ra sản phẩm production, khả năng áp dụng kiến trúc backend bài bản (DDD/Modular, RBAC Guard, Event-Driven, OpenAPI) và tận dụng chung hệ sinh thái JS/TS với Vue 3 (chia sẻ contract/DTO qua `packages/contracts`).
- **Đánh đổi:** Không tối ưu RAM bằng Go/Rust nhưng hoàn toàn dư sức đáp ứng tải e-commerce vừa & lớn trên VPS 4GB RAM.

### ADR-03: Xác thực phân tán bằng RS256 JWT + JWKS
- **Quyết định:** `auth-service` ký Access Token (ngắn hạn, 15 phút) bằng **RS256 Private Key** và cấp Refresh Token (dài hạn, 7–30 ngày, lưu `HttpOnly; Secure; SameSite=Lax` cookie, có cơ chế rotation & revoke trong `potolife_auth`). Các service khác xác thực token cục bộ qua **Public Key (JWKS)** được cache trong bộ nhớ.
- **Lý do:** Loại bỏ điểm nghẽn gọi mạng sang `auth-service` ở mỗi API request; chuẩn mực công nghiệp, sẵn sàng SSO cho các ứng dụng Phase 2.
- **Đánh đổi:** Khi Admin khóa một tài khoản, Access Token cũ vẫn có thể sống tối đa đến hết 15 phút (có thể kết hợp blacklist ngắn trên Redis cho trường hợp khẩn cấp).

### ADR-04: Database-per-Service trên cùng 1 cụm PostgreSQL ở Phase 1
- **Quyết định:** Khởi tạo 3 database logic tách biệt (`potolife_auth`, `potolife_core`, `potolife_payment`) với user/quyền truy cập riêng cho từng service, chạy trên cùng 1 PostgreSQL 16 instance ở Phase 1.
- **Lý do:** Giữ nghiêm kỷ luật không `JOIN` chéo giữa các service (dễ dàng tách sang server DB vật lý riêng khi scale), nhưng tiết kiệm chi phí vận hành hạ tầng ban đầu.

### ADR-05: Tổ chức Monorepo & Tách riêng ứng dụng Admin Portal
- **Quyết định:** Tổ chức Monorepo trong cùng repository và tách **Admin Portal** thành ứng dụng Vue 3 độc lập (`apps/admin`), deploy trên subdomain riêng (ví dụ `admin.potolife.vn`).
- **Lý do:** Tách biệt bundle tải cho khách hàng, tăng cường bảo mật (có thể giới hạn CORS/IP/rate-limit riêng cho Admin), và tái sử dụng chung `packages/contracts` giữa 4 services và 2 frontend.

---

## 6. Cấu trúc Monorepo đề xuất

```text
poto/
├── apps/
│   ├── storefront/          # Ứng dụng khách hàng Vue 3 hiện có
│   └── admin/               # Ứng dụng Admin Portal Vue 3 (mới)
├── services/
│   ├── auth/                # NestJS — Auth & RBAC Service
│   ├── core/                # NestJS — Core Commerce Modular Monolith
│   ├── payment/             # NestJS — Payment Gateway & Webhook Service
│   └── notification/        # NestJS — Email & Async Notification Service
├── packages/
│   └── contracts/           # Shared TS types: Event payloads, Error codes, Enums
├── infra/
│   ├── docker-compose.yml   # Local dev: Postgres, RabbitMQ, Redis, MinIO, Mailpit, Nginx
│   ├── postgres/            # Init script tạo 3 database (auth, core, payment)
│   └── nginx/               # Cấu hình API Gateway routing
├── docs/                    # BRD, HLD/ADR, Technical Specs (ERD, API), QA
└── package.json             # Workspace root (npm/pnpm workspaces)
```

---

## 7. Chiến lược Triển khai (Deployment Topology)

- **Môi trường Local Development:** Chạy `docker compose up -d` trong `infra/` để bật toàn bộ hạ tầng (PostgreSQL 16 với 3 DB, RabbitMQ Management UI, Redis, MinIO, Mailpit, Nginx), sau đó chạy các service NestJS và app Vue ở chế độ hot-reload.
- **Môi trường Production (Phase 1 — Tiết kiệm & Ổn định):**
  - **Frontend (`storefront`, `admin`):** Deploy trên **Vercel** (hoặc serve tĩnh qua Nginx + Cloudflare CDN).
  - **Backend (4 NestJS services + Nginx + PostgreSQL + RabbitMQ + Redis):** Chạy bằng Docker Compose trên **1 VPS (tối thiểu 4 vCPU, 4GB–8GB RAM)** kèm sao lưu tự động PostgreSQL hàng ngày lên Cloudflare R2.
  - **Media & Email:** Dùng dịch vụ quản lý **Cloudflare R2** (ảnh) và **Resend** (email) để giảm tải cho VPS.
- **Hướng mở rộng khi tải tăng:** Tách PostgreSQL sang Managed DB, nhân bản container `core-service` sau Load Balancer, tách riêng từng service sang node độc lập mà không thay đổi mã nguồn.

---

## 8. Rủi ro kỹ thuật & Biện pháp kiểm soát

| Rủi ro | Mức độ | Biện pháp xử lý |
| --- | --- | --- |
| Lệch dữ liệu giữa `payment-service` và `core-service` nếu RabbitMQ gián đoạn | High | Áp dụng **Transactional Outbox Pattern** cho sự kiện thanh toán & xử lý **Idempotent Consumer** (dựa trên `event_id` / `payment_id`). |
| Bán vượt tồn kho Cây hoặc Chậu khi nhiều khách bấm đặt cùng lúc | High | Thực thi trừ kho trong `core-service` bằng PostgreSQL Transaction kết hợp khóa dòng (`SELECT ... FOR UPDATE`) theo thứ tự cố định ID để tránh Deadlock. |
| Lộ khóa Private Key ký JWT hoặc Webhook Secret | High | Quản lý toàn bộ secret qua biến môi trường / Docker Secrets, không commit lên Git; tách biệt secret cổng thanh toán chỉ nằm trong `payment-service`. |
| Di chuyển cấu trúc repo hiện tại sang Monorepo làm ảnh hưởng build Vercel | Med | Cập nhật `Root Directory` trên Vercel sang `apps/storefront` và kiểm thử `npm run build` ngay sau khi tái cấu trúc. |
