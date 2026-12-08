# KẾ HOẠCH TRIỂN KHAI WEB THIỆP TỐT NGHIỆP ONLINE
**Chủ đề:** Cổng trường THPT Phan Châu Trinh (Hiệu ứng mở cổng 3D & Rút thiệp từ phong bì)  
**Công nghệ:** HTML5, CSS3, JavaScript thuần + Thư viện GSAP 3

---

## Giai đoạn 1: Chuẩn bị Môi trường & Cấu trúc Thư mục (15 phút)

### 1. Công cụ cần chuẩn bị
* **Trình soạn thảo code:** Visual Studio Code (VS Code) + cài tiện ích mở rộng **Live Server** để xem trước giao diện thời gian thực.
* **Thư viện nhúng qua CDN:**
  * **GSAP 3 (GreenSock):** Xử lý chuỗi chuyển động 3D (mở cổng, zoom camera, mở nắp phong bì, rút thiệp và hiệu ứng hiện chữ).
  * **Google Fonts:** Các font chữ hỗ trợ tiếng Việt mượt mà như *Cormorant Garamond* (tiêu đề), *Great Vibes* / *Dancing Script* (chữ viết tay), và *Be Vietnam Pro* (nội dung chi tiết).

### 2. Cấu trúc thư mục dự án
Tạo thư mục gốc `thiep-tot-nghiep/` với cấu trúc như sau:

```text
thiep-tot-nghiep/
├── index.html          # Cấu trúc khung xương trang web
├── style.css           # Định dạng giao diện, phối lớp 3D, responsive mobile
├── script.js           # Kịch bản chuyển động GSAP, điều khiển nhạc, xử lý form
└── assets/             # Thư mục chứa hình ảnh & âm thanh đã tối ưu dung lượng
    ├── gate-frame.png  # Khung cổng trường (đã đục rỗng phần giữa, nền trong suốt)
    ├── gate-left.png   # Cánh cổng sắt bên trái (nền trong suốt)
    ├── gate-right.png  # Cánh cổng sắt bên phải (nền trong suốt)
    ├── school-yard.jpg # Sân trường bên trong (tranh màu nước)
    ├── wax-seal.png    # Con dấu sáp dán phong bì (tùy chọn)
    ├── photo-1.jpg     # Ảnh kỷ yếu 1
    ├── photo-2.jpg     # Ảnh kỷ yếu 2
    └── bgm.mp3         # Nhạc nền không lời nhẹ nhàng (30s - 60s)
```

---

## Giai đoạn 2: Thiết kế Kiến trúc Phân lớp & Chuyển động (Core Logic)

Chia giao diện phần mở đầu thành **3 tầng không gian (Z-index)** để tạo chiều sâu 3D giống video mẫu:

| Tầng (Layer) | Thành phần | Kỹ thuật CSS & GSAP áp dụng |
| :--- | :--- | :--- |
| **Tầng 1 (Ngoài cùng)** | **Cổng trường Phan Châu Trinh** | Đặt `perspective: 1200px` cho khung bao ngoài. Đặt `transform-origin: left center` cho cánh trái và `right center` cho cánh phải. Khi bấm nút, dùng GSAP xoay `rotateY(-105deg)` và `rotateY(105deg)` để hai cánh cổng mở bật vào trong như bản lề thật. |
| **Tầng 2 (Trung gian)** | **Zoom xuyên cổng & Sân trường** | Khi cổng mở được 60%, khung cổng phóng to (`scale: 2.8`) và mờ dần (`opacity: 0`), để lộ ảnh nền sân trường (`school-yard.jpg`) phía sau đang thu nhẹ về kích thước chuẩn, tạo cảm giác bước qua cổng vào trường. |
| **Tầng 3 (Trung tâm)** | **Phong bì & Tấm thiệp mời** | Dựng phong bì bằng khối CSS 3D (mặt sau, nắp tam giác trên, hai vạt chéo và tờ thiệp kẹp ở giữa). GSAP điều khiển nắp phong bì lật mở (`rotateX(180deg)`), hạ `z-index` nắp xuống dưới thiệp, kéo tờ thiệp trượt lên (`y: -150px`) và phóng to chiếm trọn màn hình. |

---

## Giai đoạn 3: Lộ trình Code chi tiết theo từng File (2–3 giờ)

### Bước 3.1: Xây dựng `index.html`
Chia bố cục HTML thành 3 khối chính:
1. **Khối `#intro-stage` (Cố định toàn màn hình `100vw x 100vh`):**
   * Chứa lớp sân trường, khung cổng trường, 2 cánh cổng trái/phải và nút bấm tương tác ở giữa cổng: *"Chạm để mở cổng thanh xuân"*.
   * Nút bật/tắt nhạc nền ở góc trên bên phải màn hình.
2. **Khối `#envelope-stage` (Hiện ra sau khi qua cổng):**
   * Chứa phong bì thư màu xanh navy (đồng bộ màu biển trường THPT Phan Châu Trinh) viền vàng kim.
   * Bên trong phong bì chứa mặt chính của thiệp (Tên trường, tiêu đề *Lễ Tốt Nghiệp*, tên nhân vật chính, thời gian, địa điểm).
3. **Khối `#main-content` (Mở khóa thanh cuộn sau khi thiệp mở xong):**
   * Lời ngỏ cảm ơn thầy cô, gia đình, bạn bè.
   * Lịch trình buổi lễ (Giờ đón khách, giờ làm lễ, giờ chụp ảnh tự do).
   * Thư viện ảnh kỷ yếu (3–4 tấm ảnh kỷ niệm).
   * Bản đồ Google Maps nhúng vị trí Trường THPT Phan Châu Trinh.
   * Form xác nhận tham dự (RSVP) & Gửi lời chúc lưu bút.

### Bước 3.2: Viết CSS chuẩn Responsive (`style.css`)
* **Xử lý tỷ lệ màn hình điện thoại & máy tính:** Sử dụng `object-fit: cover` và định vị 2 cánh cổng theo đơn vị phần trăm (`%`) thay vì pixel cố định (`px`) để cổng không bị lệch trên các kích thước màn hình khác nhau.
* **Hiệu ứng trang trí:** Thêm hiệu ứng ánh nắng ấm áp hoặc cánh hoa phượng/lá rơi nhẹ nhàng bằng CSS `@keyframes`.

### Bước 3.3: Lập trình Timeline chuyển động (`script.js`)
Sử dụng `gsap.timeline({ paused: true })` để xâu chuỗi toàn bộ kịch bản:
* **Sự kiện Click nút "Mở cổng":** Kích hoạt `audio.play()` phát nhạc nền + chạy `tl.play()`.
* **`0.0s - 1.8s`:** Hai cánh cổng mở xoay 3D vào trong.
* **`1.2s - 3.0s`:** Camera zoom xuyên qua khung cổng, chuyển cảnh sang sân trường.
* **`2.8s - 3.6s`:** Phong bì bay nhẹ từ dưới lên giữa màn hình.
* **`3.8s - 4.6s`:** Nắp phong bì bật mở.
* **`4.6s - 5.8s`:** Tấm thiệp rút từ trong phong bì lên và phóng to rõ nét.
* **`5.8s - 7.5s`:** Từng dòng chữ trên thiệp hiện dần lên (`stagger: 0.25s`), đồng thời mở khóa cuộn trang (`overflow-y: auto`) để người xem kéo xuống các mục bên dưới.

---

## Giai đoạn 4: Kết nối Form Lưu bút & Xác nhận tham dự (30 phút)

Sử dụng **Google Sheets + Google Apps Script** để lưu dữ liệu miễn phí:
1. Tạo một bảng tính **Google Sheets** mới với các cột: `Thời gian`, `Họ tên`, `Mối quan hệ`, `Tham dự (Có/Không)`, `Lời chúc`.
2. Mở **Tiện ích mở rộng (Extensions) $\rightarrow$ Apps Script**, viết hàm `doPost(e)` nhận dữ liệu từ web và ghi vào dòng mới của bảng tính.
3. Xuất bản Apps Script dưới dạng **Web App** (Quyền truy cập: *Bất kỳ ai / Anyone*) để lấy đường link API.
4. Gắn link API này vào hàm `fetch()` trong `script.js` để gửi dữ liệu form và hiển thị lời chúc trực tiếp lên giao diện web.

---

## Giai đoạn 5: Kiểm thử & Xuất bản lên mạng (15 phút)

1. **Kiểm tra đa thiết bị:** Dùng Chrome DevTools (`F12` $\rightarrow$ Toggle Device Toolbar) để kiểm tra hiển thị trên các dòng điện thoại phổ biến (iPhone, Samsung) và tinh chỉnh tọa độ cánh cổng nếu cần.
2. **Cấu hình thẻ chia sẻ mạng xã hội (Open Graph):** Thêm các thẻ `<meta property="og:title">`, `<meta property="og:description">`, `<meta property="og:image">` trong `index.html` để link hiển thị hình ảnh cổng trường đẹp mắt khi gửi qua Zalo/Messenger.
3. **Deploy miễn phí:** Đẩy mã nguồn lên **GitHub** và kết nối với **Netlify** hoặc **Vercel** (hoặc kéo thả trực tiếp vào **Netlify Drop**) để nhận đường link công khai gửi cho khách mời.