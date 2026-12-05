# Thiệp cưới "Chữ In Tối Giản Trắng"

Trang tĩnh thuần HTML/CSS/JS, không cần build. Mở `index.html` bằng trình duyệt là chạy, hoặc deploy thẳng lên Vercel/Netlify.

```
chu-in-toi-gian-trang/
├── index.html          # Bố cục 7 phần của thiệp (chỉ khung, không chứa dữ liệu)
├── css/style.css       # Toàn bộ giao diện, biến màu/font ở đầu file
├── js/
│   ├── config.js       # ← SỬA FILE NÀY: tên, ngày giờ, địa chỉ, ảnh, nhạc
│   ├── format.js       # Định dạng ngày giờ, tự tính thứ trong tuần
│   ├── render.js       # Đổ dữ liệu config vào trang
│   ├── effects.js      # Hiện dần khi cuộn, đếm ngược, nhạc nền, tự cuộn
│   └── interactions.js # Ký tên, lời chúc, bắn tim, xem ảnh lớn
├── assets/photos/      # Ảnh cưới
├── assets/decor/       # Hình trang trí gốc (chữ Hỷ, mask ảnh, icon)
├── css/masks.css       # Tự sinh từ assets/decor/mask-*.png — chạy lại: python3 tools/build-masks.py
└── tools/build-masks.py
```

## Các phần của thiệp

1. **Hero** – Wedding Invitation, tên cô dâu chú rể, ngày cưới
2. **Ảnh bìa** – ảnh lớn + tên gọi tắt
3. **Lời mời** – "Trân trọng kính mời {khách}", lịch tiệc, địa chỉ nhà trai/nhà gái
4. **Lễ thành hôn** – lời mời, ảnh dọc, đồng hồ đếm ngược
5. **Album** – 3 cột so le, bấm để phóng to
6. **Sổ ký tên** – khách vẽ chữ ký vào khung
7. **Cảm ơn** – ảnh nền, lời chúc, nút bắn tim

## Tuỳ chỉnh

- **Nội dung**: sửa `js/config.js`.
- **Tên khách**: thêm `?to=` vào link, ví dụ `index.html?to=Anh Minh`.
- **Ảnh**: thay file trong `assets/photos/` (ảnh hiện tại là ảnh mẫu của template gốc — nên thay bằng ảnh của bạn trước khi gửi).
- **Nhạc**: đặt file vào `assets/music/` và điền `music: "assets/music/ten-bai.mp3"`.
- **Font / màu**: sửa biến trong `:root` ở đầu `css/style.css`.

## Lưu ý

- Chữ ký, lời chúc, số tim chỉ lưu trong `localStorage` trên máy người xem (không có server).
- Font gốc (SVN Desire, Moon Light, Antro Vectra, ...) là font thương mại, đã thay bằng Google Fonts có hỗ trợ tiếng Việt.
