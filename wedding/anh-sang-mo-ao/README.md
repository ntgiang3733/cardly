# Thiệp cưới "Ánh Sáng Mờ Ảo Be"

Trang tĩnh thuần HTML/CSS/JS, không cần build. Mở `index.html` bằng trình duyệt là chạy, hoặc deploy thẳng lên Vercel/Netlify.

```
anh-sang-mo-ao/
├── index.html          # Bố cục 10 phần của thiệp (chỉ khung, không chứa dữ liệu)
├── css/style.css       # Toàn bộ giao diện, biến màu/font ở đầu file
├── css/masks.css       # Tự sinh từ assets/decor/mask-*.png — chạy lại: python3 tools/build-masks.py
├── js/
│   ├── config.js       # ← SỬA FILE NÀY: tên, ngày giờ, địa chỉ, chữ, ảnh, nhạc
│   ├── format.js       # Định dạng ngày giờ, tự tính thứ và ngày âm lịch
│   ├── render.js       # Đổ dữ liệu config vào trang
│   ├── effects.js      # Hiện dần khi cuộn, đếm ngược, nhạc nền, tự cuộn
│   └── interactions.js # Xác nhận tham dự, lời chúc, bắn tim, xem ảnh lớn
├── assets/photos/      # Ảnh cưới (photo-1 … photo-12)
├── assets/decor/       # Hình trang trí gốc: mask ảnh (mờ viền, tròn), tim, icon nhạc / tự cuộn
└── tools/build-masks.py
```

## Các phần của thiệp

1. **Hero** – WELCOME to OUR WEDDING, ảnh lớn mờ viền, GROOM / BRIDE
2. **Our Story** – đoạn tâm sự, tên đôi ♥, ảnh dọc với chữ "love", thư tình
3. **We get married** – ảnh ngang, thơ, cặp ảnh so le
4. **Chúng mình luôn tin rằng** – đoạn văn trên nền ảnh mờ
5. **Ảnh ngang + thơ** "She walks in beauty"
6. **Ảnh lớn** mờ viền
7. **Thư mời** – tên khách, thời gian (thứ + âm lịch tự tính), giờ tiệc, đếm ngược, ảnh tròn + nút Liên hệ
8. **Địa chỉ** – bản đồ Google, địa chỉ nhà trai/nhà gái
9. **Xác nhận tham dự** (RSVP)
10. **Thank you** – lời chúc, bắn tim

## Tuỳ chỉnh

- **Nội dung**: sửa `js/config.js` (mọi đoạn chữ trang trí nằm trong `texts`).
- **Tên khách**: thêm `?to=` vào link, ví dụ `index.html?to=Anh Minh`.
- **Nút Liên hệ**: điền `groom.phone` / `bride.phone`; để trống thì nút bị ẩn.
- **Bản đồ**: sửa `venue.address` (hoặc `venue.mapQuery` nếu muốn tìm chính xác hơn).
- **Ảnh**: thay file trong `assets/photos/` (ảnh hiện tại là ảnh mẫu của template gốc — nên thay bằng ảnh của bạn trước khi gửi).
- **Nhạc**: đặt file vào `assets/music/` và điền `music: "assets/music/ten-bai.mp3"`.
- **Font / màu**: sửa biến trong `:root` ở đầu `css/style.css`.
- **Hình trang trí**: thay file trong `assets/decor/` (giữ nguyên tên). Riêng mask ảnh
  (`mask-fade.png`, `mask-circle.png`) sau khi thay phải chạy `python3 tools/build-masks.py` (cần Pillow).

## Lưu ý

- Xác nhận tham dự, lời chúc, số tim chỉ lưu trong `localStorage` trên máy người xem (không có server).
- Font gốc (Signora, Mallong, BethanWhite) là font thương mại, đã thay bằng Google Fonts có hỗ trợ tiếng Việt.
- Bản đồ nhúng cần có mạng (Google Maps).
- Mask ảnh được nhúng base64 trong `css/masks.css` vì trình duyệt chặn `mask-image` trỏ tới file cục bộ khi mở bằng `file://`.
