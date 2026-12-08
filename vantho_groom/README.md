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
│   ├── opener.js       # Màn hình mở thiệp: chạy chữ, chữ trên con dấu, hiệu ứng mở phong bì
│   ├── effects.js      # Hiện dần khi cuộn, đếm ngược, trình chiếu ảnh, nhạc nền, tự cuộn
│   └── interactions.js # Thêm vào lịch, xác nhận tham dự, hộp mừng cưới, xem ảnh lớn
├── gen-links/index.html # Trang tạo link mời theo tên khách (có nút sao chép)
├── assets/photos/      # Ảnh cưới
└── assets/decor/       # Ảnh trang trí gốc của template: phong bì, hoa, lâu đài, nền giấy, tim, icon nhạc
```

## Các phần của thiệp

0. **Màn hình mở thiệp** – phong bì đỏ rượu (`assets/decor/envelope-closed.png`, túi trước khi mở: `envelope-pocket.png`) và con dấu sáp (`wax-seal-blank.webp`, chữ cái đầu tên hai bạn được chèn tự động), chữ "You're invited to / tên / Wedding day / Click to open" chạy lần lượt; bấm vào thì nắp lật lên, trang chính trượt từ trong phong bì ra, thân phong bì trượt xuống. Code ở `js/opener.js` (chỉnh thời gian ở hằng `T`); đường cắt nắp/thân là 2 `clip-path` trong `style.css` — đổi ảnh phong bì khác thì phải đo lại. Tắt bằng `opener: false` hoặc thêm `#noi-dung` vào link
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
- **Tên khách**: thêm `?to=` vào link, ví dụ `index.html?to=Anh Minh`. Hoặc mở `gen-links/index.html` để nhập tên và tạo/sao chép link nhanh (lên server thì vào `<địa chỉ thiệp>/gen-links/`). Trong config, chỗ nào ghi `{guest}` sẽ được thay bằng tên khách.
- **Ảnh**: thay file trong `assets/photos/` (ảnh hiện tại là ảnh mẫu của template gốc, có watermark — nên thay bằng ảnh của bạn trước khi gửi).
- **Tài khoản mừng cưới**: điền `gift.accounts`. Để `[]` (mặc định) thì phần này bị ẩn.
- **Dress code**: sửa `dressCode` (mã màu), để `[]` để ẩn.
- **Nhạc**: đặt file vào `assets/sounds/` và điền `music: "assets/sounds/ten-bai.mp3"` (hiện dùng "Beautiful In White"; nhạc bắt đầu khi khách bấm mở thiệp, nút đĩa nhạc góc trên để bật/tắt).
- **Font / màu**: sửa biến trong `:root` ở đầu `css/style.css`.

## Lưu ý

- Xác nhận tham dự được gom về Google Sheet qua Apps Script khi điền `rsvp.endpoint` trong config — cách cài xem [google-sheet/README.md](google-sheet/README.md). Để trống thì chỉ lưu `localStorage` trên máy khách.
- Font gốc (BaskervilleBook, Times New Normal, Monsieur La Doulaise...) đã thay bằng Google Fonts có hỗ trợ tiếng Việt (Lora, Noto Serif, Viaoda Libre, The Nautigal, Moon Dance).
- Ảnh trang trí (phong bì, hoa, lâu đài mờ, nền giấy, tim, đường kẻ tim, icon nhạc) là ảnh gốc của template, lưu sẵn trong `assets/decor/` (không tải từ CDN khi chạy). Đường dẫn khai báo trong `index.html`/`css/style.css`; thay file cùng tên để đổi.
- Template này không dùng mask cắt ảnh nên không cần `css/masks.css`.
