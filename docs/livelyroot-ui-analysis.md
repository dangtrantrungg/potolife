# Phân Tích Giao Diện Trang Chủ Lively Root

- **URL tham khảo:** `https://www.livelyroot.com/`
- **Nền tảng:** Shopify (sử dụng progressive hydration `is-land` + Flickity carousel)
- **Viewport kiểm tra:** `1123 × 914`
- **Ngày ghi nhận:** 2026-12-09

---

## 1. Cấu trúc tổng thể từ trên xuống dưới (20 phân khu)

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

## 2. Điều hướng & Header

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

## 3. Hệ thống thiết kế (Design System)

### Bảng màu (Color Tokens)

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

### Typography (Typekit)

- **Display / Tiêu đề:** `"ivymode", sans-serif` (weights `400`, `700`) — font display mang hơi hướng serif hiện đại, dùng cho logo chữ, tiêu đề `<h2>` của các section và Split Banner.
- **Body / UI / Navigation:** `"sofia-pro", sans-serif` (weights `400`, `400 italic`, `500`, `700`) — font sans-serif hình học sạch sẽ, dùng cho menu in hoa, tên sản phẩm, giá, badge và văn bản thân bài.

### Bo góc, Bóng đổ & Nhịp khoảng cách

- **Border Radius:**
  - `9999px` (pill): các nút CTA, thanh tìm kiếm, tag `Personalizable`.
  - `8px – 16px`: thẻ sản phẩm, thẻ danh mục, thẻ báo chí, tile ảnh trong Mega-menu, thẻ Dual Promo.
  - `50%` (tròn): ảnh minh họa trong Dual Promo Grid và nút chat nổi.
- **Shadows:** Thiết kế phẳng, phân tầng chủ yếu dựa vào sự tương phản giữa các mảng màu nền; bóng đổ chỉ dùng cho thẻ Testimonial ở trung tâm và nút chat nổi.
- **Spacing Tokens:**
  - `--page-width-padding: 40px`
  - `--grid-gutter: 22px`
  - `--index-section-padding: 60px`
  - `--section-header-bottom: 40px`
  - `--product-grid-padding: 12px`
  - `--page-narrow: 780px`

---

## 4. Chi tiết các mẫu Component

### Hero Banner
- Ảnh chụp tràn viền toàn chiều ngang (`399px`), nội dung chữ trắng căn giữa phủ lên trên gồm: eyebrow in hoa giãn chữ (`UP TO 30% OFF`), tiêu đề `ivymode` lớn (`The Holiday Shop`), mô tả ngắn và nút pill nổi bật (`#bc106a`).
- Slide 2 chuyển sang thông điệp thương hiệu chung (*Bring life to your space*) kèm hai liên kết `Shop All Plants` và `Shop Gifts`.

### Product Card (Lưới 5 cột)
- **Kích thước & Ảnh:** Tỷ lệ **1:1 vuông** (`~200×200px`), đặt trong khung thẻ nền `#edebdd` bo góc (`~200×405px`).
- **Badge & Nút phủ lên ảnh:**
  - Góc trên phải: nút trái tim Wishlist (Swishlist).
  - Góc dưới trái: badge chữ nhật xếp chồng — tag giảm giá `#bc106a` (`Up to 25% OFF`) và tag trạng thái `#d6e1b2` (`Best Seller` / `New this year!`).
- **Thông tin bên dưới:**
  - Tên cây (`sofia-pro`).
  - Giá bán dạng `from $XX.XX` + giá gốc gạch ngang mờ.
  - 5 sao đánh giá màu đất nung + số lượng review.
  - Dòng `Pet Friendly` kèm icon dấu chân thú (nếu phù hợp thú cưng).
  - Pill viền mảnh `✎ Personalizable`.
- **Điểm cần lưu ý về UX:** Thẻ sản phẩm ngoài trang chủ **không có** bộ chọn màu chậu/kích thước (swatches) và **không có** nút thêm nhanh vào giỏ (Quick Add); người dùng cần bấm vào trang chi tiết sản phẩm (PDP) để cấu hình.

### Category & Promo Blocks
- **Category Rows:** 6 cột đều nhau, ảnh dọc bo góc, nhãn tên đặt gọn bên dưới.
- **Split Banners:** Tỷ lệ ~40/60 trên nền `#f6f5ee`, ảnh bo góc và nút CTA `#c99383`.
  - *Lỗi hiển thị nhỏ được ghi nhận ở viewport `1123px`:* chữ `"d"` cuối của tiêu đề lớn `"Personalized"` trong banner *"Personalized Gifts"* bị đè/cắt nhẹ bởi cạnh trái của ảnh bên phải.
- **Dual Promo Grid:** 2 thẻ ngang bằng nhau (*Indoor Plants* / *Patio Plants*) dùng khối màu đậm làm nền, text căn trái và ảnh cắt hình tròn bên phải.

### Footer
- 4 cột không đều nhau:
  - `Shop` (10 link)
  - `Learn` (8 link)
  - `Help` (8 link)
  - Cột thương hiệu (`LR` monogram, `livelyroot.com / @livelyroot`, `GET IN TOUCH` -> `Email us`, và 7 icon mạng xã hội: Facebook, X, Pinterest, Instagram, TikTok, LinkedIn, YouTube).
- Dòng bản quyền `© 2026 Lively Root` căn giữa ở đáy; không hiển thị dải icon phương thức thanh toán.

---

## 5. Điểm nhấn tương tác & E-Commerce UX

- **Merchandising tự động:** Thanh thông báo (3 thông điệp) và Hero Carousel (2 slide) tự động luân phiên.
- **Shop-the-room Hotspots (`<hot-spots>`):** Khu vực *Get Inspired* cho phép bấm vào 3 điểm `+` màu hồng trên ảnh phòng khách để cập nhật động thẻ sản phẩm tương ứng ngay bên cạnh (ví dụ: *Monstera Plant*).
- **Guided Discovery (Plant Finder Quiz):** Xuất hiện nhất quán ở 3 điểm chạm (chân Mega-menu, Banner giữa trang và Footer) nhằm dẫn dắt khách hàng mới chọn đúng loại cây.
- **Widget hỗ trợ & Tích hợp:** Nút chat Gorgias cố định ở góc dưới phải (`60×60px`, hình tròn); tích hợp Wishlist trên từng thẻ sản phẩm và chương trình khách hàng thân thiết *The Garden Club* (TYB).
- **Popup:** Tài nguyên Klaviyo có được nạp trong DOM nhưng không tự bật popup gây gián đoạn khi cuộn trang chủ.

---

## 6. Gợi ý token Tailwind CSS v4 cho dự án `potolife`

Nếu tái tạo phong cách này trong [src/assets/main.css](file:///d:/poto/src/assets/main.css) với Tailwind v4, có thể khai báo khối `@theme`:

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
