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
│   └── interactions.js # Xác nhận tham dự, lời chúc, bắn tim, xem ảnh lớn
├── assets/photos/      # Ảnh cưới
├── assets/decor/       # Hình trang trí gốc (con dấu Hỷ, váy cưới, hoa, icon, mask ảnh tròn)
└── tools/build-masks.py
```

## Các phần của thiệp

1. **Save the date** – ngày cưới, tên gọi, ảnh cưới (PNG tách nền) và con dấu Hỷ
2. **Giấy mời** – bố mẹ & địa chỉ nhà trai/nhà gái, ảnh tròn cô dâu chú rể, đồng hồ đếm ngược,
   "Trân Trọng Kính Mời {khách}", 3 ảnh, giờ tiệc, lịch tháng, địa điểm + Google Map, form xác nhận tham dự
3. **Khoảng nghỉ** – hình minh hoạ váy cưới + câu trích dẫn
4. **Tên đôi uyên ương** – tên gọi xếp dọc + ảnh dọc
5. **Album** – câu trích dẫn, ảnh, "Chapter Three"
6. **Cảm ơn** – ảnh nền, lời chúc, nút bắn tim

## Tuỳ chỉnh

- **Nội dung**: sửa `js/config.js`. Thứ trong tuần, lịch tháng và đồng hồ đếm ngược được tính từ ngày giờ trong config.
- **Tên khách**: thêm `?to=` vào link, ví dụ `index.html?to=Anh Minh`.
- **Ảnh**: thay file trong `assets/photos/` (ảnh hiện tại là ảnh mẫu của template gốc — nên thay bằng ảnh của bạn trước khi gửi).
  Ảnh đầu thiệp (`photos.hero`) đẹp nhất khi là PNG đã tách nền; ảnh thường vẫn hiển thị được.
- **Bản đồ**: sửa `venue.mapQuery` (chuỗi tìm kiếm Google Maps, có thể là địa chỉ hoặc toạ độ "21.01,105.85").
- **Nhạc**: đặt file vào `assets/music/` và điền `music: "assets/music/ten-bai.mp3"` (nút nhạc chỉ hiện khi có nhạc).
- **Font / màu**: sửa biến trong `:root` ở đầu `css/style.css`.

## Lưu ý

- Xác nhận tham dự, lời chúc, số tim chỉ lưu trong `localStorage` trên máy người xem (không có server).
  Muốn nhận RSVP thật cần nối form với Google Form/Sheet hoặc backend riêng.
- Font gốc (FaugllinBalseyn, Carlytte, Katty Diona, Right Here, ...) là font thương mại, đã thay bằng Google Fonts có hỗ trợ tiếng Việt.
- Hình trang trí nằm trong `assets/decor/` (con dấu, váy, khăn voan, giày, hộp nhẫn, giấy đăng ký kết hôn, hoa cưới,
  tim trên lịch, icon bản đồ / nhạc / bắn tim). Thay file cùng tên để đổi hình.
- Mask ảnh tròn (`assets/decor/mask-soft-circle.png`) được nhúng base64 vào `css/masks.css` vì trình duyệt chặn
  `mask-image` trỏ tới file cục bộ khi mở bằng `file://`. Đổi file mask xong thì chạy `python3 tools/build-masks.py` (cần Pillow).
