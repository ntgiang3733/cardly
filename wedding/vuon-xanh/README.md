# Thiệp cưới "We Get Married Vườn Xanh"

Trang tĩnh thuần HTML/CSS/JS, không cần build. Mở `index.html` bằng trình duyệt là chạy, hoặc deploy thẳng lên Vercel/Netlify.

```
vuon-xanh/
├── index.html          # Bố cục 11 phần của thiệp (chỉ khung, không chứa dữ liệu)
├── css/style.css       # Toàn bộ giao diện, biến màu/font ở đầu file
├── css/masks.css       # Tự sinh từ assets/decor/mask-*.png — chạy lại: python3 tools/build-masks.py
├── js/
│   ├── config.js       # ← SỬA FILE NÀY: tên, ngày giờ, địa chỉ, chữ, ảnh, nhạc, mừng cưới
│   ├── format.js       # Định dạng ngày giờ, tự tính thứ trong tuần và ngày âm lịch
│   ├── render.js       # Đổ dữ liệu config vào trang (kể cả lịch tháng, bản đồ)
│   ├── effects.js      # Hiện dần khi cuộn, đếm ngược, nhạc nền, tự cuộn
│   └── interactions.js # Ký tên, xác nhận tham dự, lời chúc, bắn tim, mừng cưới, xem ảnh lớn
├── assets/photos/      # Ảnh cưới
├── assets/decor/       # Hình trang trí gốc của mẫu (chữ viết tay, chữ cong, nơ, tim, chữ Hỷ, Thank you, icon, mask ảnh)
└── tools/build-masks.py
```

## Các phần của thiệp

1. **Ảnh bìa** – WE GET MARRIED, ảnh lớn mờ dần, ngày cưới
2. **Mở đầu** – tên cô dâu chú rể, câu viết tay, ảnh ngang, lời mở đầu
3. **Welcome** – chữ cong "Welcome to our wedding", ảnh khung vòm, dải lời mời
4. **Câu chuyện** – 2 ảnh dọc, ảnh lớn kèm lịch tháng (tự đánh dấu ngày cưới)
5. **Lời yêu thương** – các đoạn trích
6. **Đếm ngược** – đồng hồ tới giờ làm lễ, ảnh, "Happy Wedding" + bài thơ
7. **Thời gian & địa điểm** – giờ, thứ, ngày, âm lịch, giờ tiệc, nhà trai/nhà gái, bản đồ Google
8. **Sổ ký tên** – khách vẽ chữ ký vào khung
9. **Ảnh so le** – 2 ảnh, trái tim, chữ Hỷ
10. **Xác nhận tham dự** – form RSVP
11. **Cảm ơn** – lời chúc, nút bắn tim, nút mừng cưới (nếu có tài khoản)

## Tuỳ chỉnh

- **Nội dung**: sửa `js/config.js` (mọi đoạn chữ nằm trong `texts`).
- **Tên khách**: thêm `?to=` vào link, ví dụ `index.html?to=Anh Minh`.
- **Ngày giờ**: chỉ cần sửa `ceremony` / `reception`; thứ, lịch tháng, ngày âm lịch, đồng hồ đếm ngược tự cập nhật. Tắt dòng âm lịch bằng `showLunarDate: false`.
- **Bản đồ**: sửa `venue.address` (hoặc `venue.mapQuery` nếu muốn tìm theo tên địa điểm).
- **Mừng cưới**: thêm tài khoản vào `gift.accounts` (có thể kèm ảnh QR); để trống thì nút bị ẩn.
- **Xác nhận tham dự**: `rsvp.enabled: false` để ẩn form.
- **Ảnh**: thay file trong `assets/photos/` (ảnh hiện tại là ảnh mẫu của template gốc — nên thay bằng ảnh của bạn trước khi gửi).
- **Nhạc**: đặt file vào `assets/music/` và điền `music: "assets/music/ten-bai.mp3"`.
- **Font / màu**: sửa biến trong `:root` ở đầu `css/style.css`.

## Lưu ý

- Chữ ký, lời chúc, xác nhận tham dự, số tim chỉ lưu trong `localStorage` trên máy người xem (không có server).
- Font gốc (Miller Banner, Antro Vectra, Helvetica Now, ...) là font thương mại, đã thay bằng Google Fonts có hỗ trợ tiếng Việt.
- Hình trang trí gốc nằm trong `assets/decor/` (thay file cùng tên để đổi). Các chữ dạng ảnh ("好久不见、婚礼见", "I love you not for who you are…", "Welcome to our wedding", "It such as a song to meet…", "Happy Wedding", "Thank you") là ảnh, không sửa trong `config.js`.
- Mask ảnh (ảnh bìa mờ dần, khung vòm): trình duyệt chặn `mask-image` trỏ tới file cục bộ khi mở qua `file://`, nên mask được nhúng base64 trong `css/masks.css`. Sau khi đổi `assets/decor/mask-*.png`, chạy lại `python3 tools/build-masks.py` (cần Pillow).
