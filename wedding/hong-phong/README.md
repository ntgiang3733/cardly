# Thiệp cưới "Hồng Phong"

Trang tĩnh thuần HTML/CSS/JS, không cần build. Mở `index.html` bằng trình duyệt là chạy, hoặc deploy thẳng lên Vercel/Netlify.

```
hong-phong/
├── index.html          # Bố cục 9 phần của thiệp (chỉ khung, không chứa dữ liệu)
├── css/style.css       # Toàn bộ giao diện, biến màu/font ở đầu file
├── js/
│   ├── config.js       # ← SỬA FILE NÀY: tên, ngày giờ, gia đình, địa chỉ, ảnh, tài khoản mừng cưới, nhạc
│   ├── format.js       # Định dạng ngày giờ, tự tính thứ trong tuần và ngày âm lịch
│   ├── render.js       # Đổ dữ liệu config vào trang
│   ├── effects.js      # Hiện dần khi cuộn, đếm ngược, trình chiếu ảnh, nhạc nền, tự cuộn
│   └── interactions.js # Thêm vào lịch, xác nhận tham dự, hộp mừng cưới, xem ảnh lớn
├── assets/photos/      # Ảnh cưới
└── assets/decor/       # Ảnh trang trí gốc của template: phong bì, hoa, lâu đài, nền giấy, tim, icon nhạc
```

## Các phần của thiệp

0. **Màn hình mở thiệp** – tên, ngày, "Kính mời {khách}", nút "Mở thiệp" (tắt bằng `opener: false` hoặc thêm `#noi-dung` vào link)
1. **Save the date** – phong bì đỏ rượu, ảnh cưới, hoa, tên cô dâu chú rể
2. **Thông tin lễ cưới** – bố mẹ hai bên, lời báo tin, giờ/thứ/ngày lễ thành hôn + ngày âm lịch
3. **Trình chiếu ảnh** – tự chuyển ảnh, vuốt/bấm chấm để đổi, bấm để phóng to
4. **Thông tin tiệc cưới** – lời mời {khách}, giờ đón khách/khai tiệc, đếm ngược, lịch tháng có tim đánh dấu, nút "Thêm vào lịch" (Google Calendar / file .ics)
5. **Địa điểm** – địa chỉ, bản đồ Google nhúng, nút mở Google Map
6. **Dress code** – các ô màu gợi ý
7. **Xác nhận tham dự** – form RSVP
8. **Mừng cưới** – bấm trái tim để xem số tài khoản (có nút sao chép, ảnh QR tuỳ chọn); tự ẩn khi `gift.accounts` rỗng
9. **Cảm ơn** – ảnh ngang + lời cảm ơn

## Tuỳ chỉnh

- **Nội dung**: sửa `js/config.js`. Thứ trong tuần và ngày âm lịch được tính tự động từ ngày dương.
- **Tên khách**: thêm `?to=` vào link, ví dụ `index.html?to=Anh Minh`. Trong config, chỗ nào ghi `{guest}` sẽ được thay bằng tên khách.
- **Ảnh**: thay file trong `assets/photos/` (ảnh hiện tại là ảnh mẫu của template gốc, có watermark — nên thay bằng ảnh của bạn trước khi gửi).
- **Tài khoản mừng cưới**: điền `gift.accounts`. Để `[]` (mặc định) thì phần này bị ẩn.
- **Dress code**: sửa `dressCode` (mã màu), để `[]` để ẩn.
- **Nhạc**: đặt file vào `assets/music/` và điền `music: "assets/music/ten-bai.mp3"`.
- **Font / màu**: sửa biến trong `:root` ở đầu `css/style.css`.

## Lưu ý

- Xác nhận tham dự chỉ lưu trong `localStorage` trên máy người xem (không có server). Muốn gom phản hồi cần nối thêm Google Form/Firebase...
- Font gốc (BaskervilleBook, Times New Normal, Monsieur La Doulaise...) đã thay bằng Google Fonts có hỗ trợ tiếng Việt (Lora, Noto Serif, Viaoda Libre, The Nautigal, Moon Dance).
- Ảnh trang trí (phong bì, hoa, lâu đài mờ, nền giấy, tim, đường kẻ tim, icon nhạc) là ảnh gốc của template, lưu sẵn trong `assets/decor/` (không tải từ CDN khi chạy). Đường dẫn khai báo trong `index.html`/`css/style.css`; thay file cùng tên để đổi.
- Template này không dùng mask cắt ảnh nên không cần `css/masks.css`.
