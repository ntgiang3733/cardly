# Thiệp cưới "Con Dấu Đỏ Đô"

Trang tĩnh thuần HTML/CSS/JS, không cần build. Mở `index.html` bằng trình duyệt là chạy, hoặc deploy thẳng lên Vercel/Netlify.

```
con-dau-do/
├── index.html          # Bố cục 6 phần của thiệp (chỉ khung, không chứa dữ liệu)
├── css/style.css       # Toàn bộ giao diện, biến màu/font ở đầu file
├── css/masks.css       # Tự sinh từ assets/decor/mask-*.png — chạy lại: python3 tools/build-masks.py
├── js/
│   ├── config.js       # ← SỬA FILE NÀY: tên, ngày giờ, gia đình, địa điểm, ảnh, nhạc
│   ├── format.js       # Định dạng ngày giờ, tự tính thứ trong tuần
│   ├── render.js       # Đổ dữ liệu config vào trang, dựng lịch tháng & bản đồ
│   ├── effects.js      # Hiện dần khi cuộn, đếm ngược, nhạc nền, tự cuộn
│   ├── petals.js       # Cánh hoa, lá, trái tim bay
│   ├── sheet.js        # Gửi/đọc Google Sheet
│   └── interactions.js # Xác nhận tham dự, lời chúc, bắn tim, mừng cưới, xem ảnh lớn
├── get-links/          # Trang tạo link mời theo tên khách
├── google-sheet/       # Code Apps Script + hướng dẫn nối Google Sheet
├── assets/photos/      # Ảnh cưới
├── assets/decor/       # Hình trang trí gốc (con dấu Hỷ, váy cưới, hoa, icon, mask ảnh tròn)
└── tools/build-masks.py
```

## Các phần của thiệp

1. **Mở đầu** – chữ "Welcome to / Our Wedding" (sửa trong `index.html`), tên gọi, ngày cưới, ảnh cưới (PNG tách nền) và con dấu Hỷ
2. **Giấy mời** – bố mẹ & địa chỉ nhà trai/nhà gái, ảnh tròn cô dâu chú rể, đồng hồ đếm ngược,
   "Trân Trọng Kính Mời {khách}", 3 ảnh, tiệc nhà gái và tiệc nhà trai (mỗi phần có giờ, địa chỉ, Google Map riêng), lịch tháng, form xác nhận tham dự
3. **Khoảng nghỉ** – hình minh hoạ váy cưới + câu trích dẫn
4. **Tên đôi uyên ương** – tên gọi xếp dọc + ảnh dọc
5. **Album** – câu trích dẫn, 2 ảnh dọc, "Chapter Three", 1 ảnh lớn + 2 ảnh dọc
6. **Mừng cưới** – mã QR, số tài khoản chú rể & cô dâu
7. **Cảm ơn** – ảnh cưới

Thanh gửi lời chúc, danh sách lời chúc và nút bắn tim luôn nằm ở chân màn hình.

## Tuỳ chỉnh

- **Nội dung**: sửa `js/config.js`. Thứ trong tuần, lịch tháng và đồng hồ đếm ngược được tính từ ngày giờ trong config.
- **Tên khách**: thêm `?to=` vào link, ví dụ `index.html?to=Anh Minh`.
  Trang `get-links/` tạo sẵn link theo tên khách, có sao chép/xóa; danh sách chỉ lưu trên trình duyệt đang dùng.
- **Ảnh**: thay file trong `assets/photos/`.
  Ảnh đầu thiệp (`photos.hero`) đẹp nhất khi là PNG đã tách nền; ảnh thường vẫn hiển thị được.
- **Tiệc & bản đồ**: sửa `parties` (mỗi tiệc có giờ, ngày âm, địa chỉ, `mapEmbed` là `src` của iframe Google Maps, `mapLink` là link mở bản đồ).
- **Hoa lá trái tim bay**: số lượng, màu, tốc độ ở đầu `js/petals.js`.
- **Nhạc**: đặt file vào `assets/music/` và điền `music: "assets/music/ten-bai.mp3"` (nút nhạc chỉ hiện khi có nhạc).
- **Xem trước khi chia sẻ link**: thẻ `meta` ở đầu `index.html` (gõ tay, không lấy từ config) và ảnh `assets/photos/og-image.jpg`.
- **Font / màu**: sửa biến trong `:root` ở đầu `css/style.css`.

## Lưu ý

- Xác nhận tham dự và lời chúc ghi vào Google Sheet qua `sheetEndpoint` trong `js/config.js` (cách tạo: `google-sheet/README.md`).
  Chưa điền thì khách không gửi được. Số tim chỉ lưu trên máy người xem.
- Font gốc (FaugllinBalseyn, Carlytte, Katty Diona, Right Here, ...) là font thương mại, đã thay bằng Google Fonts có hỗ trợ tiếng Việt.
- Hình trang trí nằm trong `assets/decor/` (con dấu, váy, khăn voan, giày, hộp nhẫn, giấy đăng ký kết hôn, hoa cưới,
  tim trên lịch, icon bản đồ / nhạc / bắn tim). Thay file cùng tên để đổi hình.
- Mask ảnh tròn (`assets/decor/mask-soft-circle.png`) được nhúng base64 vào `css/masks.css` vì trình duyệt chặn
  `mask-image` trỏ tới file cục bộ khi mở bằng `file://`. Đổi file mask xong thì chạy `python3 tools/build-masks.py` (cần Pillow).
