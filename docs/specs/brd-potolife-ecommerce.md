---
title: 'potolife E-commerce — Tài liệu Yêu cầu Nghiệp vụ (BRD)'
description: 'Đặc tả tổng thể mục tiêu kinh doanh, phạm vi, quy tắc vận hành và yêu cầu chức năng cho hệ thống Backend và Admin Portal của nền tảng thương mại điện tử cây cảnh potolife.'
version: v1.0.0
last_updated: '2026-12-12'
status: approved
---

# potolife E-commerce — Tài liệu Yêu cầu Nghiệp vụ (BRD)

Tài liệu này xác định mục tiêu kinh doanh, phạm vi sản phẩm, quy tắc nghiệp vụ cốt lõi và danh sách yêu cầu chức năng/phi chức năng cho hệ thống Backend và phân hệ Quản trị (Admin Portal) của nền tảng thương mại điện tử cây cảnh **potolife**. Đối tượng đọc gồm Chủ sản phẩm (Product Owner / PM), nhóm Thiết kế, Kỹ thuật và Kiểm thử (QA).

---

## 1. Tóm tắt điều hành (Executive Summary)

**potolife** đang chuyển đổi từ bản giao diện mẫu (Storefront mock chạy dữ liệu giả lập) sang hệ thống thương mại điện tử vận hành thực tế (production) phục vụ thị trường Việt Nam.

- **Mục tiêu cốt lõi:** Xây dựng hệ thống Backend tin cậy đáp ứng đầy đủ các luồng mua sắm đã định nghĩa trên Storefront, đồng thời bổ sung **Admin Portal** giúp đội ngũ vận hành quản lý danh mục, tồn kho theo biến thể thành phần (Cây + Chậu), đơn hàng, khuyến mãi, đánh giá và yêu cầu khách hàng doanh nghiệp.
- **Lộ trình triển khai:** Chia thành 2 giai đoạn rõ ràng — **Phase 1 (MVP Production)** tập trung vào lõi bán hàng + quản trị đầy đủ; **Phase 2 (Mở rộng)** triển khai gói giao cây định kỳ, tạp chí nội dung và chương trình tích điểm thành viên.
- **Điểm đặc thù nghiệp vụ:** Mô hình **tồn kho tách thành phần** (tồn kho Cây theo kích thước riêng và tồn kho Chậu theo loại/kích thước/màu riêng, trừ đồng thời khi đặt mua) cùng kiến trúc **thanh toán thực tế tách lớp** sẵn sàng tích hợp cổng thanh toán Việt Nam/quốc tế.

---

## 2. Mục tiêu kinh doanh & Tiêu chí thành công

| Mã | Mục tiêu kinh doanh | Tiêu chí đo lường thành công (Success Criteria) |
| --- | --- | --- |
| BG-01 | Vận hành bán hàng trực tuyến ổn định trên môi trường thực tế | 100% luồng mua sắm cốt lõi trên Storefront (tìm kiếm, lọc, xem chi tiết, giỏ hàng, thanh toán, theo dõi đơn) chạy trên dữ liệu thật thay cho dữ liệu mẫu. |
| BG-02 | Kiểm soát chính xác tồn kho Cây và Chậu | Không xảy ra tình trạng bán vượt tồn kho (overselling) khi nhiều khách đặt cùng lúc; hủy đơn hoặc thanh toán thất bại tự động hoàn kho 100%. |
| BG-03 | Tự chủ vận hành cửa hàng qua Admin Portal | Quản trị viên có thể tự tạo/sửa sản phẩm, nhập/điều chỉnh tồn kho, xử lý đơn hàng, quản lý mã giảm giá và duyệt đánh giá mà không cần can thiệp kỹ thuật. |
| BG-04 | Sẵn sàng mở rộng thanh toán thực tế | Hỗ trợ thanh toán khi nhận hàng (COD) ngay từ đầu và kiến trúc cho phép cắm cổng thanh toán trực tuyến thực tế (VNPay, MoMo, PayOS hoặc Stripe) mà không sửa đổi lõi đơn hàng. |

---

## 3. Đối tượng sử dụng & Phân quyền (Stakeholders & RBAC)

### 3-1. Nhóm người dùng bên ngoài (Storefront)

| Vai trò | Mô tả | Quyền hạn chính |
| --- | --- | --- |
| **Khách vãng lai (Guest)** | Người truy cập chưa đăng nhập | Xem danh mục/sản phẩm, tìm kiếm, lọc, làm Quiz chọn cây, thêm vào giỏ hàng, áp mã giảm giá, đặt hàng không cần tài khoản (Guest Checkout), tra cứu đơn bằng mã đơn + email/SĐT, đăng ký Newsletter, gửi yêu cầu Quà tặng doanh nghiệp. |
| **Khách hàng thành viên (Customer)** | Người dùng đã đăng ký tài khoản bằng Email & Mật khẩu | Toàn bộ quyền của Khách vãng lai; đồng bộ giỏ hàng & danh sách yêu thích (Wishlist) đa thiết bị; quản lý hồ sơ cá nhân; xem lịch sử & chi tiết đơn hàng; tự hủy đơn khi đơn chưa xác nhận; viết đánh giá cho sản phẩm đã mua và nhận hàng thành công. |

### 3-2. Nhóm người dùng nội bộ (Admin Portal — RBAC)

| Vai trò | Mô tả | Quyền hạn chính |
| --- | --- | --- |
| **Super Admin** | Chủ cửa hàng / Quản trị cấp cao | Toàn quyền hệ thống: quản lý tài khoản nhân sự & phân quyền, cấu hình cửa hàng (phí ship, ngưỡng quà tặng, phí khắc tên), quản lý sản phẩm, tồn kho, đơn hàng, mã giảm giá, đánh giá, khách hàng và báo giá doanh nghiệp. |
| **Staff (Nhân viên vận hành)** | Nhân viên xử lý đơn, kho và CSKH | Xem & cập nhật trạng thái đơn hàng, quản lý sản phẩm & điều chỉnh tồn kho (có ghi nhận lịch sử), duyệt/ẩn đánh giá, xử lý yêu cầu báo giá doanh nghiệp; không được thay đổi cấu hình hệ thống hoặc phân quyền tài khoản. |

---

## 4. Phạm vi dự án & Phân kỳ triển khai

### 4-1. So sánh Trước / Sau (Storefront Mock → Hệ thống Production)

| Hạng mục | Hiện tại (Mock) | Sau thay đổi (Phase 1 Production) |
| --- | --- | --- |
| Dữ liệu sản phẩm & bộ sưu tập | Lưu cứng trong ứng dụng giao diện | Quản lý tập trung trên máy chủ qua Admin Portal |
| Tồn kho biến thể | Không kiểm soát tồn kho | Kiểm soát tồn kho tách thành phần (Cây theo Size + Chậu theo Loại/Size/Màu) theo thời gian thực |
| Đơn vị tiền tệ | Hiển thị mẫu theo USD (`$`) | Chuẩn hóa toàn bộ sang **VND** (số nguyên) cho thị trường Việt Nam |
| Hình ảnh sản phẩm | Ảnh minh họa đồ họa cố định | Hỗ trợ tải lên và hiển thị ảnh chụp thực tế nhiều góc độ (có ảnh dự phòng nếu chưa tải) |
| Giỏ hàng & đơn hàng | Lưu cục bộ trên trình duyệt người dùng | Lưu trên máy chủ, đồng bộ khi đăng nhập, có quy trình xử lý và theo dõi trạng thái thực tế |
| Quản trị sản phẩm & vận hành | Chưa có giao diện | Có **Admin Portal** đầy đủ phân quyền RBAC |

### 4-2. Trong phạm vi — Phase 1 (MVP Production)

1. **Storefront — Danh mục & Sản phẩm:** Bộ sưu tập, tìm kiếm, sắp xếp, lọc đa tiêu chí, trang chi tiết sản phẩm (kích thước, kiểu chậu, màu chậu, khắc chữ có phí, hướng dẫn chăm sóc, gợi ý sản phẩm liên quan), Quiz gợi ý cây dựa trên thuộc tính sản phẩm.
2. **Storefront — Giỏ hàng & Thanh toán:** Giỏ hàng, giới hạn số lượng mỗi món, mã giảm giá, quà tặng kèm tự động theo ngưỡng giá trị đơn, ghi chú thiệp quà tặng, tùy chọn giao hàng dịp lễ, thanh toán COD & sẵn sàng kết nối cổng thanh toán trực tuyến, Guest Checkout và tra cứu đơn hàng.
3. **Storefront — Tài khoản & Tương tác:** Đăng ký, đăng nhập (Email + Mật khẩu), quên mật khẩu, hồ sơ cá nhân, danh sách yêu thích, lịch sử đơn hàng, tự hủy đơn, đánh giá sản phẩm (xác thực đã mua), đăng ký Newsletter, gửi yêu cầu Quà tặng doanh nghiệp (Corporate Gifting).
4. **Admin Portal:** Đăng nhập & phân quyền RBAC (`Super Admin`, `Staff`), quản lý Sản phẩm & Bộ sưu tập (hỗ trợ song ngữ Việt bắt buộc / Anh tùy chọn), quản lý Tồn kho thành phần & lịch sử xuất/nhập kho, quản lý Đơn hàng, quản lý Mã giảm giá, kiểm duyệt Đánh giá, quản lý yêu cầu Báo giá doanh nghiệp & danh sách Newsletter, cấu hình tham số cửa hàng.

### 4-3. Ngoài phạm vi Phase 1 (Chuyển sang Phase 2)

- **Gói giao cây định kỳ (Subscriptions):** Thanh toán định kỳ, quản lý chu kỳ giao hàng, tạm dừng/hủy gói.
- **Tạp chí / Blog (Journal CMS):** Hệ thống soạn thảo, phân loại và quản lý bài viết chuyên sâu.
- **Câu lạc bộ tích điểm (Garden Club):** Tích điểm theo đơn hàng, hạng thành viên, đổi điểm lấy ưu đãi.
- **Đăng nhập mạng xã hội:** OAuth qua Google / Facebook.
- **Đa tiền tệ (USD / quốc tế):** Mở rộng thị trường ngoài Việt Nam và quy đổi tỷ giá.

---

## 5. Quy tắc nghiệp vụ cốt lõi (Core Business Rules)

### 5-1. Mô hình sản phẩm & Tồn kho tách thành phần (Component Inventory)

- **BR-01 (Phân loại mặt hàng tồn kho):** Hệ thống quản lý 2 nhóm tồn kho độc lập:
  1. **Tồn kho Cây theo Kích thước** (`Small`, `Medium`, `Large`, `Extra Large`).
  2. **Tồn kho Chậu theo Tổ hợp** (`Loại chậu` × `Kích thước tương thích` × `Màu sắc`).
  - Đối với sản phẩm bán lẻ không ghép chậu (chậu bán rời, hoa, phụ kiện), tồn kho được quản lý trực tiếp theo từng biến thể của sản phẩm đó.
- **BR-02 (Quy tắc tương thích cấu hình):**
  - Kiểu chậu *Tự tưới (Smart Watering)* chỉ khả dụng cho những cây có hỗ trợ thuộc tính tự tưới **và** kích thước khác `Small`.
  - Tùy chọn *Khắc chữ lên chậu* chỉ áp dụng với các kiểu chậu cho phép cá nhân hóa, giới hạn độ dài ký tự và cộng thêm phụ phí khắc chữ (cấu hình trong Admin).
- **BR-03 (Kiểm tra & Giữ/Trừ kho khi đặt hàng):**
  - Khi khách đặt mua tổ hợp **Cây + Chậu**, hệ thống kiểm tra và trừ đồng thời **1 đơn vị tồn kho Cây** (đúng kích thước) và **1 đơn vị tồn kho Chậu** (đúng loại, kích thước, màu).
  - Nếu một trong hai thành phần hết hàng, khách không thể chọn hoặc hoàn tất đặt mua tổ hợp đó và nhận thông báo rõ thành phần nào đang tạm hết.
  - Mọi thay đổi tồn kho (đặt hàng, hủy đơn, nhập kho, điều chỉnh kiểm kê) đều phải ghi lại nhật ký biến động tồn kho (ai thực hiện, thời điểm, số lượng trước/sau, lý do).
- **BR-04 (Hoàn kho tự động):** Khi đơn hàng bị hủy (bởi khách hoặc Admin) hoặc hết thời hạn thanh toán trực tuyến mà chưa thanh toán thành công, hệ thống tự động cộng lại đúng số lượng tồn kho đã trừ cho cả Cây và Chậu.

### 5-2. Thị trường, Tiền tệ & Song ngữ

- **BR-05 (Tiền tệ VND):** Toàn bộ giá bán, giá gạch ngang (so sánh), phụ phí khắc chữ, phí vận chuyển, giá trị giảm giá và ngưỡng quà tặng được lưu và tính toán bằng **VND** (số nguyên dương, không làm tròn thập phân).
- **BR-06 (Nhập liệu song ngữ):** Khi Admin tạo/cập nhật Sản phẩm hoặc Bộ sưu tập:
  - **Tiếng Việt** là ngôn ngữ bắt buộc.
  - **Tiếng Anh** là tùy chọn. Khi khách chuyển giao diện sang Tiếng Anh mà sản phẩm chưa có bản dịch, hệ thống tự động hiển thị nội dung Tiếng Việt làm phương án dự phòng (không hiển thị chuỗi rỗng).

### 5-3. Giỏ hàng, Khuyến mãi & Thanh toán

- **BR-07 (Giới hạn số lượng):** Mặc định mỗi dòng sản phẩm trong giỏ hàng giới hạn tối đa **4 đơn vị** (giá trị cấu hình được trong Admin).
- **BR-08 (Quà tặng kèm tự động):** Khi tổng giá trị hàng hóa đủ điều kiện đạt ngưỡng cấu hình (ví dụ: từ 1.500.000 VND trở lên), hệ thống tự động thêm quà tặng miễn phí vào đơn hàng và gỡ bỏ nếu khách giảm số lượng xuống dưới ngưỡng.
- **BR-09 (Mã giảm giá & Cộng dồn khuyến mãi):** Mỗi đơn hàng áp dụng tối đa **1 mã giảm giá** tại một thời điểm. Cho phép áp mã giảm giá lên cả sản phẩm đang giảm giá sẵn (giá trị giảm tính trên giá thực bán sau sale). Mã giảm giá kiểm tra điều kiện: trạng thái hoạt động, thời hạn hiệu lực, giá trị đơn hàng tối thiểu và giới hạn lượt sử dụng (tổng lượt và/hoặc mỗi khách).
- **BR-10 (Vận chuyển qua bên thứ 3):** Ở Phase 1, cửa hàng đặt giao hàng qua đơn vị vận chuyển bên thứ 3 (Grab, Ahamove, Lalamove hoặc xe vận chuyển riêng). Tổng tiền thanh toán trên web chỉ tính tiền hàng sau khuyến mãi (không áp phí ship cố định hay chương trình miễn phí vận chuyển ở Phase 1) và hiển thị rõ thông báo phí giao hàng theo đơn vị vận chuyển. Admin cập nhật trạng thái giao hàng kèm thông tin đơn vị vận chuyển / mã hoặc liên kết theo dõi (nếu có) để thông báo cho khách.
- **BR-11 (Tách biệt Thanh toán & Đơn hàng):**
  - Hệ thống quản lý độc lập **Trạng thái đơn hàng** và **Trạng thái thanh toán** (`Chưa thanh toán`, `Đang xử lý`, `Đã thanh toán`, `Thất bại`, `Đã hoàn tiền`).
  - Với hình thức **COD**, đơn hàng tạo ra chuyển thẳng sang trạng thái `Chờ xác nhận` (thanh toán: `Chưa thanh toán`).
  - Với **Thanh toán trực tuyến** (cổng thanh toán sẽ chốt cụ thể ở giai đoạn tích hợp), đơn hàng tạo ra ở trạng thái `Chờ thanh toán` và giữ tồn kho trong một khoảng thời gian quy định (mặc định 15 phút); nếu quá hạn không nhận được xác nhận thanh toán thành công, hệ thống tự động chuyển đơn sang `Đã hủy` và hoàn kho.

### 5-4. Vòng đời đơn hàng & Hủy đơn

```mermaid
stateDiagram-v2
    [*] --> ChoThanhToan : Thanh toán trực tuyến
    [*] --> ChoXacNhan : Thanh toán COD
    ChoThanhToan --> ChoXacNhan : Thanh toán thành công
    ChoThanhToan --> DaHuy : Quá hạn / Thanh toán thất bại / Khách hủy
    ChoXacNhan --> DaXacNhan : Admin xác nhận
    ChoXacNhan --> DaHuy : Khách tự hủy / Admin hủy
    DaXacNhan --> DangGiao : Bàn giao vận chuyển
    DaXacNhan --> DaHuy : Admin hủy (có lý do)
    DangGiao --> DaGiao : Giao hàng thành công
    DaGiao --> [*]
    DaHuy --> [*]
```

- **BR-12 (Quyền tự hủy của khách):** Khách hàng chỉ được tự hủy đơn khi đơn đang ở trạng thái `Chờ thanh toán` hoặc `Chờ xác nhận`. Khi đơn đã sang `Đã xác nhận` hoặc `Đang giao`, khách cần liên hệ CSKH để Admin xử lý.
- **BR-13 (Đồng bộ Guest → Member):** Khi khách vãng lai đã thêm sản phẩm vào giỏ hàng hoặc danh sách yêu thích rồi thực hiện đăng nhập/đăng ký, hệ thống tự động gộp các sản phẩm đó vào tài khoản của họ (ưu tiên không vượt giới hạn số lượng tối đa mỗi món).
- **BR-14 (Thuế VAT, Đổi trả & Thông báo Email):** Giá bán hiển thị đã bao gồm VAT; luồng xuất hóa đơn VAT và yêu cầu đổi trả/hoàn tiền (bảo hành cây 30 ngày) tạm xử lý thủ công qua CSKH ở Phase 1 (có thể điều chỉnh tự động hóa ở các đợt sau). Hệ thống gửi **Email tự động** cho các sự kiện: xác nhận đơn hàng, cập nhật trạng thái giao hàng (kèm thông tin theo dõi nếu có), hủy đơn, quên mật khẩu, và thông báo cho Admin khi có đơn hàng mới hoặc yêu cầu báo giá doanh nghiệp mới.

### 5-5. Đánh giá sản phẩm (Reviews)

- **BR-15 (Xác thực người mua):** Chỉ khách hàng đã đăng nhập và có đơn hàng ở trạng thái `Đã giao` chứa sản phẩm đó mới được phép gửi đánh giá (mỗi khách tối đa 1 đánh giá cho mỗi sản phẩm trên mỗi đơn hàng).
- **BR-16 (Kiểm duyệt):** Admin có quyền duyệt hiển thị hoặc ẩn đánh giá vi phạm; điểm trung bình và tổng số lượt đánh giá trên trang sản phẩm chỉ tính các đánh giá đang ở trạng thái hiển thị.

---

## 6. Yêu cầu chức năng (Functional Requirements)

### 6-1. Phân hệ Khách hàng (Storefront)

| Mã | Nhóm chức năng | Mô tả yêu cầu |
| --- | --- | --- |
| FR-01 | Duyệt & Lọc sản phẩm | Hiển thị sản phẩm theo bộ sưu tập, phân trang, tìm kiếm theo từ khóa, sắp xếp (nổi bật, bán chạy, giá tăng/giảm, mới nhất) và lọc đồng thời theo: kích thước, an toàn thú cưng, độ khó chăm, chậu khắc tên, chậu tự tưới, loại chậu, ánh sáng, nhu cầu nước, khoảng giá, đang giảm giá. |
| FR-02 | Chi tiết sản phẩm | Hiển thị thư viện ảnh, giá theo kích thước & loại chậu, trạng thái còn hàng theo từng tổ hợp Cây + Chậu, tùy chọn khắc chữ có phí, hướng dẫn chăm sóc chi tiết, sản phẩm gợi ý và danh sách sản phẩm vừa xem. |
| FR-03 | Quiz chọn cây | Gợi ý danh sách cây phù hợp dựa trên 5 câu hỏi của khách (thú cưng, kinh nghiệm, tần suất đi vắng, ánh sáng, kích thước) đối chiếu trực tiếp với thuộc tính sản phẩm đang còn hàng. |
| FR-04 | Giỏ hàng | Thêm, tăng/giảm số lượng, xóa món; hiển thị tiến độ nhận quà tặng miễn phí, áp/gỡ mã giảm giá, lưu ghi chú thiệp quà tặng và tùy chọn giao hàng dịp lễ; tự động gộp giỏ khi đăng nhập. |
| FR-05 | Thanh toán & Đặt hàng | Hỗ trợ cả Guest Checkout và tài khoản đã đăng nhập (tự điền thông tin hồ sơ); kiểm tra tồn kho và tổng tiền tại thời điểm đặt; hỗ trợ COD và chuyển hướng/xử lý cổng thanh toán trực tuyến; trả về mã đơn hàng và gửi email xác nhận. |
| FR-06 | Tra cứu & Hủy đơn | Khách vãng lai tra cứu trạng thái đơn bằng `Mã đơn hàng + Email/SĐT`; khách đã đăng nhập xem toàn bộ lịch sử đơn, mở rộng chi tiết món hàng và tự hủy đơn khi đang `Chờ thanh toán` hoặc `Chờ xác nhận`. |
| FR-07 | Tài khoản & Wishlist | Đăng ký, đăng nhập (Email + Mật khẩu), đăng xuất, quên mật khẩu qua email, cập nhật hồ sơ (họ tên, SĐT, địa chỉ mặc định), thêm/xóa sản phẩm yêu thích. |
| FR-08 | Đánh giá sản phẩm | Xem tổng quan điểm số, phân bố sao, lọc theo thẻ chủ đề và tìm kiếm đánh giá; khách đã mua & nhận hàng thành công có thể gửi đánh giá mới (sao, tiêu đề, nội dung, thẻ chủ đề). |
| FR-09 | Newsletter & Báo giá B2B | Đăng ký nhận bản tin qua email (chống trùng lặp); gửi form yêu cầu Quà tặng doanh nghiệp (họ tên, công ty, email, khoảng số lượng, ghi chú) và lưu về hệ thống quản trị. |

### 6-2. Phân hệ Quản trị (Admin Portal)

| Mã | Nhóm chức năng | Mô tả yêu cầu |
| --- | --- | --- |
| FR-10 | Xác thực & Phân quyền | Đăng nhập khu vực Admin tách biệt; quản lý tài khoản nhân viên và gán vai trò `Super Admin` / `Staff` (chỉ `Super Admin` thao tác). |
| FR-11 | Quản lý Sản phẩm & Bộ sưu tập | Tạo, sửa, ẩn/hiện, xóa mềm Sản phẩm và Bộ sưu tập; quản lý ảnh sản phẩm, thuộc tính lọc, hướng dẫn chăm sóc, giá theo kích thước và nội dung song ngữ (Việt bắt buộc, Anh tùy chọn). |
| FR-12 | Quản lý Chậu & Tồn kho thành phần | Quản lý danh mục loại chậu/màu chậu/phụ phí; nhập kho, điều chỉnh tồn kho cho từng **Cây theo Size** và từng **Chậu theo Loại/Size/Màu**; cảnh báo sắp hết hàng và xem nhật ký biến động tồn kho. |
| FR-13 | Quản lý Đơn hàng | Xem danh sách đơn (lọc theo trạng thái đơn, trạng thái thanh toán, ngày đặt, từ khóa); xem chi tiết món hàng, thiệp quà tặng, chữ khắc; cập nhật trạng thái đơn hàng theo vòng đời kèm thông tin vận chuyển bên thứ 3 (tên đơn vị vận chuyển, mã/link theo dõi, ghi chú); hủy đơn kèm lý do và tự động hoàn kho. |
| FR-14 | Quản lý Mã giảm giá | Tạo, sửa, bật/tắt mã giảm giá (loại giảm theo % hoặc số tiền cố định VND, mức giảm tối đa, đơn tối thiểu, thời gian hiệu lực, giới hạn lượt dùng). |
| FR-15 | Kiểm duyệt Đánh giá | Xem danh sách đánh giá mới, duyệt hiển thị hoặc ẩn đánh giá vi phạm. |
| FR-16 | Quản lý Leads (B2B & Newsletter) | Xem, cập nhật trạng thái xử lý (`Mới`, `Đang liên hệ`, `Đã báo giá`, `Đóng`) cho yêu cầu Quà tặng doanh nghiệp; xem và xuất danh sách email đăng ký Newsletter. |
| FR-17 | Cấu hình cửa hàng | Quản lý các tham số vận hành (chỉ `Super Admin`): ngưỡng giá trị đơn nhận quà tặng và sản phẩm quà tặng, phí khắc tên chậu, số lượng tối đa mỗi món trong giỏ, thời gian giữ kho cho đơn chờ thanh toán, danh sách email Admin nhận thông báo. |

---

## 7. Yêu cầu phi chức năng (Non-Functional Requirements)

| Mã | Nhóm | Yêu cầu cụ thể |
| --- | --- | --- |
| NFR-01 | Tính toàn vẹn dữ liệu | Thao tác đặt hàng và trừ tồn kho phải bảo đảm tính nguyên tử (atomic) và chống bán vượt kho khi có nhiều yêu cầu đồng thời trên cùng một biến thể Cây hoặc Chậu. |
| NFR-02 | Bảo mật | Mật khẩu người dùng và Admin được băm an toàn; mọi yêu cầu quản trị bắt buộc kiểm tra xác thực và phân quyền RBAC; dữ liệu đầu vào được kiểm tra hợp lệ ở máy chủ; không tin tưởng giá tiền hay tổng đơn gửi lên từ trình duyệt. |
| NFR-03 | Độ tin cậy thanh toán | Xử lý thông báo kết quả thanh toán (webhook) phải bảo đảm tính lũy đẳng (idempotent — nhận trùng tín hiệu từ cổng thanh toán không gây cập nhật sai hoặc cộng/trừ kho nhiều lần). |
| NFR-04 | Hiệu năng | Thời gian phản hồi các trang danh sách/lọc sản phẩm ở mức mượt mà cho người dùng (mục tiêu dưới 500ms ở tải tiêu chuẩn) và hỗ trợ phân trang đầy đủ ở cả Storefront lẫn Admin. |
| NFR-05 | Khả năng kiểm tra (Auditability) | Lưu vết đầy đủ lịch sử biến động tồn kho và lịch sử thay đổi trạng thái đơn hàng (người thao tác, thời gian, ghi chú). |

---

## 8. Điều kiện nghiệm thu tiêu biểu (Acceptance Criteria)

**Kịch bản 1 — Đặt hàng tổ hợp Cây + Chậu thành công (COD)**
- **Given:** Cây *Trầu Bà Lá Lỗ (Size M)* còn 5 cây; *Chậu tre Bắc Âu (Size M, Màu Tự nhiên)* còn 3 chậu.
- **When:** Khách hàng chọn tổ hợp trên với số lượng 2, áp mã giảm giá hợp lệ, chọn thanh toán COD và xác nhận đặt hàng.
- **Then:** Đơn hàng được tạo ở trạng thái `Chờ xác nhận` với tổng tiền tính bằng VND chính xác; tồn kho Cây Size M giảm còn 3; tồn kho Chậu giảm còn 1; nhật ký tồn kho ghi nhận giao dịch xuất theo mã đơn.

**Kịch bản 2 — Hết hàng một trong hai thành phần (Cây hoặc Chậu)**
- **Given:** Cây *Trầu Bà Lá Lỗ (Size M)* còn 5 cây, nhưng *Chậu gốm trắng (Size M)* còn 0 chậu.
- **When:** Khách chọn Cây Size M và cố chọn Chậu gốm trắng (hoặc bấm đặt hàng khi chậu vừa hết).
- **Then:** Hệ thống chặn đặt hàng, hiển thị thông báo rõ loại chậu đang tạm hết và gợi ý chọn màu/loại chậu khác; tồn kho Cây không bị trừ.

**Kịch bản 3 — Tự hủy đơn & Hoàn kho**
- **Given:** Khách hàng có đơn hàng ở trạng thái `Chờ xác nhận` gồm 1 Cây Size M và 1 Chậu Eco Size M.
- **When:** Khách bấm hủy đơn trong trang lịch sử đơn hàng.
- **Then:** Đơn chuyển sang trạng thái `Đã hủy`; tồn kho Cây Size M và Chậu Eco Size M mỗi loại tăng lại 1; nhật ký tồn kho ghi nhận giao dịch hoàn kho.

**Kịch bản 4 — Chặn đánh giá chưa mua hàng**
- **Given:** Khách hàng đã đăng nhập nhưng chưa từng có đơn hàng `Đã giao` chứa cây *Lan Hồ Điệp*.
- **When:** Khách mở trang chi tiết *Lan Hồ Điệp* và thử gửi đánh giá.
- **Then:** Hệ thống không cho gửi đánh giá và hiển thị thông báo chỉ khách hàng đã mua và nhận sản phẩm mới có thể đánh giá.

---

## 9. Rủi ro & Các điểm cần chốt ở giai đoạn tiếp theo

1. **Cổng thanh toán thực tế:** Sẽ chốt nhà cung cấp cụ thể (VNPay, MoMo, PayOS hoặc Stripe) trước khi bước vào implement phân hệ Thanh toán; ở giai đoạn Thiết kế Kỹ thuật sẽ định nghĩa sẵn giao diện chuẩn (Payment Provider contract).
2. **Chuyển đổi tiền tệ trên Storefront hiện tại:** Các màn hình mock đang hiển thị ký hiệu `$` và các mốc giá USD (`$75+`, `$8`); cần lên kế hoạch đồng bộ toàn bộ định dạng hiển thị sang VND khi tích hợp API.
3. **Vận chuyển bên thứ 3 & Đổi trả/Hoàn tiền:** Phase 1 vận hành giao hàng qua bên thứ 3 (Grab, Ahamove...) theo hình thức Admin cập nhật trạng thái và thông tin theo dõi; luồng đổi trả/hoàn tiền và xuất hóa đơn VAT xử lý thủ công qua CSKH. Cả hai luồng này có khả năng điều chỉnh và mở rộng tự động hóa ở các giai đoạn sau, nên thiết kế cơ sở dữ liệu sẽ chừa sẵn điểm mở rộng (trường phí vận chuyển, trạng thái hoàn tiền).
