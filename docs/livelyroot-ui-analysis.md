---
title: 'Phân Tích Giao Diện & Luồng E-Commerce Lively Root'
description: 'Tài liệu phân tích UI/UX trang chủ và luồng mua hàng cốt lõi (PLP, Filter, PDP, Cart) của Lively Root làm chuẩn tham khảo cho dự án potolife.'
version: v2.0.0
last_updated: '2026-12-09'
status: approved
---

# Phân Tích Giao Diện & Luồng E-Commerce Lively Root

- **URL tham khảo:** `https://www.livelyroot.com/`
- **Nền tảng:** Shopify (sử dụng progressive hydration `is-land`, Flickity carousel, Klaviyo Reviews)
- **Phạm vi khảo sát:** Trang chủ (`/`), Danh sách & Lọc sản phẩm (`/collections/all-plants`), Chi tiết sản phẩm (`/products/...`), Slide-over Cart Drawer & Trang giỏ hàng (`/cart`) — bỏ qua luồng đăng nhập và checkout/thanh toán.
- **Ngày ghi nhận:** 2026-12-09

---

## 1. Luồng mua hàng cốt lõi (Core E-Commerce Flow)

```mermaid
flowchart LR
  Home["Trang chủ (/)"] -->|"Click danh mục / CTA"| PLP["All Plants (/collections/all-plants)"]
  PLP -->|"Lọc 8 nhóm facet / Sort / Show more"| PLP
  PLP -->|"Chọn 1 cây"| PDP["Chi tiết sản phẩm (/products/handle)"]
  PDP -->|"Chọn Size -> Kiểu chậu -> Màu chậu -> Add to cart"| Drawer["Slide-Over Cart Drawer"]
  Drawer -->|"Chỉnh SL / Upsell / Free Gift $75+ / Gift Note"| Cart["Trang giỏ hàng (/cart)"]
  Cart -->|"Check out"| Checkout["Checkout (ngoài phạm vi)"]
```

- **Trang chủ** đóng vai trò điều hướng cảm hứng & gợi ý nhanh (không cho chọn biến thể trên card).
- **Collection PLP** gánh toàn bộ nhiệm vụ thu hẹp lựa chọn qua 8 nhóm filter đặc thù cho cây cảnh (ánh sáng, thú cưng, độ khó chăm sóc, kích thước, loại chậu...).
- **PDP** tập trung cấu hình 3 tầng biến thể (**Size → Pot Style → Pot Color**) và hướng dẫn chăm sóc chi tiết.
- **Cart Drawer** xử lý toàn bộ bước tinh chỉnh số lượng, quà tặng (`To / From / Message`), tùy chọn giao dịp lễ, upsell phụ kiện chăm sóc và ngưỡng quà tặng miễn phí (`$75+`).

---

## 2. Cấu trúc Trang chủ từ trên xuống dưới (20 phân khu)

Trang chủ được xây dựng theo bố cục **Editorial + E-commerce**, kết hợp nhịp nhàng giữa các dải sản phẩm dày đặc và các block kể chuyện / hướng dẫn chọn cây:

1. **Announcement Bar (`47px`):** Thanh thông báo xoay vòng ở trên cùng (*The Holiday Shop - Up to 30% OFF*, *30 Day Happiness Guarantee*, *Free Holiday Tote Bag on Orders $75+*).
2. **Header & Primary Navigation (Sticky):** Cố định ở top khi cuộn trang, gồm 2 tầng + Mega-menu.
3. **Hero Slideshow (`399px`):** Carousel full-bleed 2 slide tự chuyển (`9000ms`, hiệu ứng fade).
4. **Trust / Value Proposition Bar (`160px`):** Thanh 4 cột nền xanh rừng đậm (`#343f32`) với icon nét mảnh (*Shipped Direct from the Nursery*, *30 Day Happiness Guarantee*, *Expert Customer Support*, *Care Instructions Provided*).
5. **Shop By Collection (`291px`):** Hàng 6 thẻ danh mục bo góc (*Best Sellers*, *Gifting Favorites*, *Personalized Gifts*, *Pet Friendly*, *Easy Care*, *Holiday*).
6. **Best Selling Plants (`542px`):** Lưới 5 cột thẻ sản phẩm + nút pill `View all` căn giữa.
7. **New Arrivals (`481px`):** Lưới 5 cột thẻ sản phẩm theo mùa + nút pill `View all`.
8. **Split Promotional Banner #1 — "Personalized Gifts" (`450px`):** Bố cục chia bất đối xứng (~40% chữ bên trái / ~60% ảnh lifestyle bên phải).
9. **Personalized Plant Gifts (`542px`):** Lưới 5 cột sản phẩm quà tặng cá nhân hóa + nút `View all`.
10. **Split Promotional Banner #2 — "Gift Plant Subscription" (`450px`):** Bố cục chia đôi giới thiệu trải nghiệm mở hộp + hộp giao hàng `#livelyroot`.
11. **Shop By Plant Type (`291px`):** Hàng 6 thẻ danh mục theo loại cây (*Orchids*, *Snake Plants*, *Bromeliads*, *Air Plants*, *Ficus*, *Succulents*).
12. **Plant Quiz Banner — "Find Your Perfect Plant" (`448px`):** Ảnh phòng khách toàn chiều rộng kèm thẻ nổi nền kem bo góc ở bên phải (`Take the Quiz`).
13. **Press Strip — "You've Probably Seen Us On" (`236px`):** Hàng 6 thẻ logo báo chí đơn sắc (*The Spruce*, *BuzzFeed*, *Men's Journal*, *mindbodygreen*, *Martha Stewart*, *Who What Wear*).
14. **Shoppable Lifestyle Section — "Get Inspired" (`866px`):** Ảnh không gian sống (~65% bên trái) gắn các điểm hotspot tương tác (`<hot-spots>`) + thẻ sản phẩm đồng bộ (~35% bên phải).
15. **Loyalty Rewards — "The Garden Club" (`366px`):** Minh họa line-art thực vật + nội dung quyền lợi + nút pill `Create my account`, kết thúc bằng đường kẻ ngang 1px.
16. **Dual Category Promo Grid (`319px`):** 2 thẻ lớn bo góc đặt cạnh nhau (*Indoor Plants* nền xanh rừng đậm, *Patio Plants* nền xanh ô-liu) kèm ảnh cây cắt tròn.
17. **Social Proof — "What Our Customers Say" (`596px`):** Carousel 3 thẻ đánh giá trên nền be ấm, thẻ ở giữa được nâng lên với bóng đổ nhẹ + 3 chấm phân trang.
18. **Editorial Blog — "From the journal" (`788px`):** Bố cục 2 cột bất đối xứng (1 bài viết nổi bật lớn bên trái + danh sách 4 bài mới nhất dạng thumbnail nhỏ bên phải) + link `View all`.
19. **Newsletter Signup Bar:** Dải nền kem có viền trên (*Grow your Roots...*) với ô nhập email và nút `Subscribe` bo tròn liền khối bên phải.
20. **Footer:** Lưới 4 cột (*Shop*, *Learn*, *Help*, và cột Monogram `LR` / liên hệ / 7 icon MXH) + dòng bản quyền `© 2026 Lively Root` căn giữa.

---

## 3. Điều hướng & Header

- **Hành vi Sticky:** Cả Announcement Bar (`0–47px`) và Header (`site-header`) đều bám cố định ở cạnh trên khi người dùng cuộn trang.
- **Tầng 1 — Utility & Branding (`69px`):**
  - **Trái:** Wordmark `LIVELY ROOT` dùng font serif nét mảnh độ tương phản cao.
  - **Giữa:** Thanh tìm kiếm dạng pill (`#f7f7f7`) có icon kính lúp bên phải.
  - **Phải:** Nút `ACCOUNT` và `CART` dạng icon + chữ in hoa giãn cách.
- **Tầng 2 — Primary Navigation:**
  - Các mục menu in hoa: `HOLIDAY` (nổi bật bằng màu `#b0185f`), `SHOP PLANTS`, `GIFTS`, `SUBSCRIPTIONS`, `CORPORATE GIFTING`, `GARDEN CLUB`.
- **Mega-Menu (`<lr-nav-images class="lr-nav">`):**
  - Kích hoạt khi hover (`data-hover="true"`), mở panel toàn chiều rộng nền `#f6f5ee` và gạch chân đen dưới mục đang chọn.
  - **Bên trái:** 3 cột link phân loại (*SHOP BY NEED*, *SHOP BY ROOM*, *SHOP BY TYPE*).
  - **Bên phải:** Lưới ảnh `2×2` bo góc (*Best Sellers >*, *New Arrivals >*, *Pet Friendly Plants >*, *Shop All Plants >*).
  - **Chân Mega-menu:** Đường kẻ mảnh phân cách với các liên kết nhanh (*Shop All Plants ->*, *Bundle & Save*, *Plant Care & Accessories*) và gợi ý làm Quiz ở bên phải.

---

## 4. Hệ thống thiết kế (Design System)

### 4-1. Bảng màu (Color Tokens)

| Vai trò | Mã màu | CSS Token / Ghi chú |
| --- | --- | --- |
| Nền trang chính | `#f6f5ee` | `--color-body` (kem ấm / alabaster) |
| Nền phụ / Card / Band đánh giá | `#edebdd` | `--color-body-dim` (be cát nhạt) |
| Nền Footer | `#efece4` | `--color-footer` (chữ `#1c1d1d`) |
| Nền ô tìm kiếm | `#f7f7f7` | `--color-nav-search` |
| Viền / Đường kẻ | `#e8e8e1` | `--color-border` |
| Chữ chính & Nền xanh đậm | `#343f32` | `--color-text-body`, `--color-scheme-1-bg`, `--color-toolbar` |
| Nút CTA chính (Editorial) | `#c99383` | `--color-button-primary` (hover `#d8b2a7` / `#c18471`, chữ `#f6f5ee`) |
| Nhấn Sale / Holiday / Cart Dot | `#bc106a` | `--color-sale-tag`, `--color-text-savings` (nav Holiday `#b0185f`) |
| Nhãn phụ Sage Green | `#d6e1b2` | `--color-scheme-2-bg` (chữ `#374932`, dùng cho `Best Seller`, `New this year!`) |
| Nhãn phụ Olive Green | `#818b5e` | `--color-scheme-3-bg` (chữ `#ffffff`, dùng cho Patio Plants & chat FAB) |

### 4-2. Typography (Typekit)

- **Display / Tiêu đề:** `"ivymode", sans-serif` (weights `400`, `700`) — font display mang hơi hướng serif hiện đại, dùng cho logo chữ, tiêu đề `<h2>` của các section và Split Banner.
- **Body / UI / Navigation:** `"sofia-pro", sans-serif` (weights `400`, `400 italic`, `500`, `700`) — font sans-serif hình học sạch sẽ, dùng cho menu in hoa, tên sản phẩm, giá, badge và văn bản thân bài.

### 4-3. Bo góc, Bóng đổ & Nhịp khoảng cách

- **Border Radius:**
  - `9999px` (pill): các nút CTA, thanh tìm kiếm, tag `Personalizable`, nút chọn Size tròn trên PDP.
  - `8px – 16px`: thẻ sản phẩm, thẻ danh mục, thẻ báo chí, tile ảnh trong Mega-menu, thẻ Dual Promo.
  - `50%` (tròn): ảnh minh họa trong Dual Promo Grid, nút chat nổi và swatch màu chậu.
- **Shadows:** Thiết kế phẳng, phân tầng chủ yếu dựa vào sự tương phản giữa các mảng màu nền; bóng đổ chỉ dùng cho thẻ Testimonial ở trung tâm, nút chat nổi và slide-over drawer.
- **Spacing Tokens:**
  - `--page-width-padding: 40px`
  - `--grid-gutter: 22px`
  - `--index-section-padding: 60px`
  - `--section-header-bottom: 40px`
  - `--product-grid-padding: 12px`
  - `--page-narrow: 780px`

---

## 5. Trang Danh Mục & Lọc Sản Phẩm (`/collections/all-plants`)

### 5-1. Bố cục tổng thể
- **Collection Hero Banner:** Banner toàn chiều ngang với tiêu đề H1 **`All Plants`** (không hiển thị breadcrumb trên trang PLP).
- **Cấu trúc 2 cột (Sidebar trái + Lưới sản phẩm phải):**
  - Phía trên cột trái có khối link **`Shop by Collection`** (*All Plants*, *Pet Friendly Plants*, *Best Selling Plants*, *New Arrivals*, *Plant Gifts, Delivered*).
  - Đầu lưới sản phẩm hiển thị bộ đếm số lượng theo bộ lọc hiện tại (ví dụ: **`184 products`** khi chưa lọc, **`67 products`** khi lọc *Moderate*).

### 5-2. Bộ lọc (8 nhóm Facet đóng/mở kèm số đếm)

| Nhóm bộ lọc | Các tùy chọn & số lượng ghi nhận |
| --- | --- |
| **Plant Size** | Small (101), Medium (134), Large (21), Extra Large (39) |
| **Pet Friendly** | Pet Safe (72) |
| **Care Levels** | Easy (89), Moderate (67), Advanced (1) |
| **Personalizable Pot** | Personalizable Pot (32) |
| **Smart Watering Pot** | Smart Watering (25) |
| **Pot Type** | Grower (141), Eco Pot (134), Smart Watering (25), Personalizable (32) |
| **Light Levels** | Low / Shade (36), Bright Indirect (123), Direct Sunlight (87) |
| **Water Needs** | Low (57), Medium (98), High (13) |

- **Hành vi lọc:** Khi tích chọn một bộ lọc (ví dụ *Care Levels → Moderate*), hệ thống cập nhật query params trên URL (`?filter.p.m.custom_filters.care_level=Moderate`), cập nhật lại số lượng sản phẩm và hiển thị **active filter chip** ngay trong sidebar để người dùng gỡ nhanh.

### 5-3. Sắp xếp, Chế độ xem & Phân trang
- **Sort Dropdown (10 tùy chọn):** *Sort*, *Featured* (mặc định), *Most relevant*, *Best selling*, *Alphabetically, A-Z*, *Alphabetically, Z-A*, *Price, low to high*, *Price, high to low*, *Date, old to new*, *Date, new to old*.
- **Layout View Toggles (3 chế độ):**
  - **Large:** Lưới 2 cột (thẻ lớn `~472px`).
  - **Small (mặc định):** Lưới 3 cột desktop (`~311px`).
  - **List:** Danh sách 1 cột dạng hàng ngang (`~954px`).
- **Product Card trên PLP:** Hiển thị ảnh, badge góc trên trái (*UP TO 25% OFF*, *Best Seller*, *New Arrival*), nút tim Wishlist góc trên phải, tên, giá `"from $XX.XX"` + giá gạch ngang, sao đánh giá + số lượng review, và các nhãn *Pet Friendly*, *✎ Personalizable* (vẫn **không** hiển thị swatch màu chậu ngoài danh sách).
- **Phân trang:** Tải mặc định **24 sản phẩm/lần**; bấm nút **`Show more`** (`?page=2`) để nối tiếp trang sau bằng AJAX mà giữ nguyên URL `/collections/all-plants`.

---

## 6. Trang Chi Tiết Sản Phẩm (`/products/<handle>`)

Tham chiếu trực tiếp từ trang **`Monstera Plant`** (`/products/split-leaf-philodendron`):

### 6-1. Gallery Ảnh (Cột trái)
- Thanh **7 thumbnail dọc** nằm cạnh khung ảnh chính lớn kèm mũi tên điều hướng **`< / >`**.
- Ảnh chính tự động cập nhật theo **kiểu chậu** và **màu chậu** người dùng vừa chọn ở cột phải.

### 6-2. Purchase Box (Cột phải)
- **Header & Meta:** Breadcrumb (`Home > All Plants`), H1 **`Monstera Plant`** kèm nút tim Wishlist, tên khoa học H2 (*Monstera deliciosa*), dòng *"Also known as..."*, badge giảm giá (*25% Off* / *10% Off*), giá gốc gạch ngang + giá bán hiện tại, 5 sao đánh giá (*59 reviews*).
- **Holiday Callout:** Nhắc nhở theo mùa (*"Gift shopping? Choose Christmas delivery in cart!"*).
- **Bộ chọn biến thể 3 tầng:**
  1. **Plant Size + Size Chart Modal:** Các nút tròn **`S`**, **`M`**, **`L`** (gạch chéo khi hết hàng), **`XL`** — thay đổi `?variant=...` và giá trực tiếp (ví dụ: *S Grower* `$41.00 → $30.75`, *M Grower* `$58.00 → $43.50`). Bấm **`Size chart`** mở modal minh họa đường kính chậu và chiều cao cây (*Petite* 2" / ≤7", *Small* 4" / ≤18", *Medium* 6" / ≤24", *X-Large* 10" / ≤39").
  2. **Pot Style:** *Grower*, *Eco Pot*, và *Smart Watering* (mở khóa ở Size `M` với badge *New* + icon thông tin; ví dụ *M Smart Watering* `$83.00 → $74.70`).
  3. **Pot Color Swatches:** *Varies* (Grower); *Coconut*, *Earl Grey*, *Chai*, *Macadamia* (Eco Pot); *Coconut*, *Earl Grey* (Smart Watering).
- **CTA & Quy tắc đặt hàng:**
  - Không có ô chỉnh số lượng ngay trên PDP (có thông báo giới hạn *"All sales are limited to 4 items per customer"* — chỉnh số lượng trong Cart).
  - Không đặt input lời chúc trực tiếp trên PDP mẫu này mà dẫn hướng *"Gift options available in the cart"*.
  - Nút chính **`Add to cart`** kèm cam kết **`30 Day Happiness Guarantee`** và thông báo vận chuyển theo vùng (*"No expedited shipping options..."*).

### 6-3. Các khu vực bên dưới (Below-the-Fold)
- **Description & Quick-Jump Links:** Accordion mô tả mở rộng kèm 3 link nhảy nhanh (*Care Guide*, *Plants You May Also Like*, *Customer Reviews and Photos*).
- **Care Guide (9 Accordions):** Minh họa thực vật bên cạnh 9 mục đóng/mở: *Light*, *Water*, *Humidity*, *Temperature*, *Hardiness Zones*, *Fertilizing*, *Re-potting*, *Cleaning*, *Propagation*.
- **Cross-sell & Recently Viewed:** Khối *"You might also like..."* và carousel **"Recently viewed"** (*Peace Lily*, *Monstera Plant*, *Money Tree*).
- **Customer Reviews (Klaviyo Reviews):** Điểm trung bình **`4.83/5`** (`59 reviews`), thanh phân bố tỷ lệ sao (*88%* 5★, *7%* 4★, *5%* 3★), dải ảnh thực tế từ khách hàng, bộ lọc theo thuộc tính (*Gift*, *Plant experience*, *Location*), tìm kiếm & sắp xếp review.

---

## 7. Giỏ Hàng: Slide-Over Cart Drawer & Trang `/cart`

### 7-1. Slide-Over Cart Drawer (Mở ngay sau khi bấm `Add to cart`)
- **Danh sách sản phẩm:** Thumbnail, tên sản phẩm, tóm tắt biến thể (*Medium, Smart Watering, Coconut*), bộ tăng/giảm số lượng **`- / 1 / +`**, link **`Remove`**, giá gạch ngang + giá bán (`$83.00 → $74.70`) và nhãn chiết khấu (`10% OFF (-$8.30)`).
- **Upsell phụ kiện (`Goes great with`):** Hàng ngang 3 thẻ kèm nút `+` thêm nhanh — *House Plant Invigorator* (`$5.00`), *Instant Plant Food* (`$17.95`), *Leaflet® Plant Monitor* (`$68.00`).
- **Ngưỡng quà tặng miễn phí (`FREE GIFT ON ORDERS $75+`):** Tính dựa trên giá trước chiết khấu (`$83.00`), tự động thêm **Lively Root Holiday Tote Bag** (`$20.00 → Free :)`, badge `FREE TOTE`).
- **Tùy chọn giao hàng & Quà tặng:**
  - Công tắc gạt **`Christmas Delivery (Arrives between 12/21 – 12/24.)`**.
  - **`Gifting? Add gift options.`** mở rộng form **`To:`**, **`From:`**, **`Message...`**, bản xem trước thiệp **Lively Root Gift Message Card**, và tùy chọn **Email a Gift Preview**.
- **Tổng kết:** **Subtotal** (`$83.00 $74.70`), nút **`Check out`**, kèm ghi chú thuế/phí vận chuyển tính ở bước Checkout.

### 7-2. Trang Giỏ Hàng Riêng (`/cart`)
- Bố cục **2 cột**: bên trái là danh sách sản phẩm + khối upsell *Goes great with*; bên phải là thẻ tóm tắt nền xám (toggle Christmas Delivery, Subtotal, nút **`Check out`**, link **`Continue shopping`** và **`Add gift options.`**).
- Phía dưới hiển thị carousel **"Recently viewed"** (ghi nhận thực tế: thanh thông báo `FREE GIFT ON ORDERS $75+` hiển thị ở Cart Drawer nhưng không hiện lại trên `/cart`).

---

## 8. Các mẫu Component tái sử dụng trên Trang chủ

- **Hero Banner:** Ảnh tràn viền (`399px`), chữ trắng căn giữa, CTA pill `#bc106a` (Slide 1) hoặc `#c99383` (Slide 2).
- **Product Card (Trang chủ 5 cột / PLP 3 cột):** Tỷ lệ ảnh **1:1** trên nền `#edebdd` bo góc; tim Wishlist góc trên phải; badge xếp chồng (`#bc106a` + `#d6e1b2`); `from $XX.XX` + giá gạch ngang; 5 sao terracotta; `Pet Friendly` & `✎ Personalizable`.
- **Split Banners:** Tỷ lệ ~40/60 trên `#f6f5ee`. *(Lưu ý lỗi responsive trên web gốc ở `1123px`: chữ `"d"` cuối của `"Personalized"` bị đè nhẹ bởi ảnh — khi làm trên `potolife` dùng `min-w-0` để tránh).*
- **Get Inspired Hotspots (`<hot-spots>`):** Ảnh phòng khách gắn các điểm `+` tương tác cập nhật thẻ sản phẩm bên cạnh.
- **Dual Promo Grid:** 2 thẻ khối màu (`#343f32` và `#818b5e`) kèm ảnh cắt tròn.
- **Footer:** 4 cột (*Shop* 10 links, *Learn* 8 links, *Help* 8 links, Brand/Social 7 icons) trên nền `#efece4`.

---

## 9. Áp dụng Token & Kiến trúc cho dự án `potolife`

### 9-1. Token `@theme` (Tailwind CSS v4) trong `src/assets/main.css`

```css
@theme {
  --color-cream: #f6f5ee;
  --color-sand: #edebdd;
  --color-linen: #efece4;
  --color-border-warm: #e8e8e1;
  --color-forest: #343f32;
  --color-terracotta: #c99383;
  --color-terracotta-dark: #c18471;
  --color-berry: #bc106a;
  --color-sage: #d6e1b2;
  --color-sage-text: #374932;
  --color-olive: #818b5e;
}
```

### 9-2. Đề xuất Routes & Stores cho luồng E-Commerce `potolife`

| Thành phần | Route / File đề xuất | Trách nhiệm chính |
| --- | --- | --- |
| Trang chủ | `/` (`HomeView.vue`) | 20 phân khu editorial, danh mục, best sellers, hotspots |
| Danh sách & Lọc | `/collections/:slug` (`CollectionView.vue`) | 8 nhóm filter sidebar, sort, 3 layout toggle, phân trang `Show more` |
| Chi tiết sản phẩm | `/products/:slug` (`ProductDetailView.vue`) | Gallery ảnh theo chậu, chọn Size / Pot / Color, Size Chart modal, Care Guide |
| Giỏ hàng | `CartDrawer.vue` + `/cart` (`CartView.vue`) | Stepper số lượng, tiến trình quà tặng/freeship, upsell phụ kiện, gift note |
| Pinia Stores | `useCatalogStore`, `useShopStore` | Dữ liệu cây, lọc/sắp xếp, wishlist, giỏ hàng & tính tổng trước/sau giảm |
