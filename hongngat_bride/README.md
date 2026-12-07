# Thiệp cưới Hồng Ngát & Văn Long

Trang tĩnh thuần HTML/CSS/JS, không cần build. Mở `index.html` là chạy, deploy thẳng lên Vercel.

```
hongngat_bride/
├── index.html           # Khung 4 phần của thiệp
├── css/style.css        # Giao diện; màu/font ở :root đầu file
├── js/
│   ├── config.js        # ← SỬA FILE NÀY: tên, ngày giờ, gia đình, địa chỉ, ảnh, nhạc, RSVP
│   ├── format.js        # Định dạng ngày, tự tính thứ và ngày âm lịch
│   ├── render.js        # Đổ dữ liệu config vào trang
│   ├── opener.js        # Màn hình mở phong bì khi vừa vào trang (chỉnh thời gian ở hằng T)
│   ├── effects.js       # Thiệp trượt ra khỏi phong bì, hiện dần khi cuộn, đếm ngược, nhạc nền
│   └── interactions.js  # Xác nhận tham dự (localStorage + Google Sheet)
├── gen-links/index.html # Tạo link mời theo tên khách
├── google-sheet/        # Apps Script gom phản hồi RSVP về Google Sheet
└── assets/fonts/        # Đặt file UTM-Edwardian.ttf/.woff2 vào đây (chưa có thì dùng Great Vibes)
```

## Các phần (cuộn dọc)

0. **Mở thiệp** – phong bì xanh rêu viền ren (`assets/decor/envelope-closed.png`, túi trước khi mở: `envelope-pocket-green.png`) + con dấu sáp có chữ cái đầu tên hai bạn; chữ "You're invited to / tên / Wedding day / Click to open" chạy lần lượt. Bấm vào thì nắp lật lên, trang chính trượt ra khỏi phong bì. Tắt bằng `opener: false` hoặc thêm `#noi-dung` vào link.
1. **Phong bì** – phong bì xanh olive (`envelope-back.webp` / `envelope-front.webp`), ảnh cưới (`photos.cover`) và bó hoa (`flowers.webp`), lâu đài mờ phía sau (`castle.webp`); bên dưới là Nhà Trai / Nhà Gái.
2. **Thông tin** – lời mời {khách}, tên, giờ hôn lễ, ảnh động cô dâu chú rể (`t13s58vwmxnj.webp`), nơi/ngày tiệc chung vui + âm lịch, nút "Xem bản đồ".
3. **Đếm ngược** – ảnh ngang (`photos.countdown`) phủ đồng hồ đếm ngược tới giờ hôn lễ.
4. **Lịch** – lịch tháng hôn lễ, tim đánh dấu ngày cưới, nút "Thêm vào lịch" (Google Calendar / .ics).
5. **Xác nhận tham dự** – form RSVP.
6. **Cảm ơn** – ảnh ngang (`photos.thanks`) + lời cảm ơn (`thanks` trong config).

## Tuỳ chỉnh

- **Nội dung**: `js/config.js`. Thứ và ngày âm lịch tính tự động từ ngày dương.
- **Ảnh**: `photos.cover` (ảnh dọc trong khung oval), `photos.countdown` (ảnh ngang cho đồng hồ). Ảnh trong `assets/photos/` hiện là ảnh mẫu của template — thay bằng ảnh của hai bạn.
- **Ảnh xem trước khi gửi link** (Zalo/Messenger): `assets/photos/photo-9.jpg` (ảnh ngang 1280×720; đổi ảnh thì sửa cả og:image:width/height trong `index.html`); chữ xem trước nằm trong thẻ `<meta>` đầu `index.html`.
- **Tên khách**: thêm `?to=Tên` vào link, hoặc dùng `gen-links/`.
- **RSVP về Google Sheet**: làm theo [google-sheet/README.md](google-sheet/README.md) rồi dán link `…/exec` vào `rsvp.endpoint`. Để trống thì chỉ lưu trên máy khách.
