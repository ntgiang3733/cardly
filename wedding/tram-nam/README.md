# Thiệp cưới "Trăm Năm"

Trang tĩnh thuần HTML/CSS/JS, không cần build. Mở `index.html` bằng trình duyệt là chạy, hoặc deploy thẳng lên Vercel/Netlify.

```
tram-nam/
├── index.html          # Bố cục 8 phần của thiệp (chỉ khung, không chứa dữ liệu)
├── css/style.css       # Toàn bộ giao diện, biến màu/font ở đầu file
├── js/
│   ├── config.js       # ← SỬA FILE NÀY: tên, ngày giờ, địa điểm, câu chữ, ảnh, nhạc, tài khoản mừng cưới
│   ├── format.js       # Định dạng ngày giờ, tự tính thứ trong tuần và ngày âm lịch
│   ├── render.js       # Đổ dữ liệu config vào trang
│   ├── effects.js      # Hiện dần khi cuộn, nhạc nền, tự cuộn
│   └── interactions.js # Xác nhận tham dự, lời chúc, bắn tim, hộp mừng cưới, xem ảnh lớn
├── assets/photos/      # Ảnh cưới
└── assets/decor/       # Hình trang trí gốc của mẫu: hoa, ruy băng, phong bì, máy ảnh, máy đánh chữ,
                        # hộp nhẫn, giấy note, trang sổ, 3 tấm thiệp gấp, mép giấy xé, khung ảnh răng cưa,
                        # nền giấy, dải nền album (band-film.svg), icon RSVP / quà / bắn tim / nhạc
```

## Các phần của thiệp

1. **Save The Date** – ảnh nền tối mép giấy xé, 4 ảnh polaroid ở góc, ngày cưới, tên cô dâu chú rể
2. **Chuyện của chúng mình** – khoảng năm yêu nhau, các đoạn kể chuyện kèm ảnh so le trên trang sổ
3. **Chuyện của Cô Dâu** – ảnh lớn, tờ giấy note giới thiệu, ảnh nhỏ
4. **Chuyện của Chú Rể** – bố cục đảo của phần 3
5. **Thiệp mời gấp 3** – "Trân trọng kính mời {khách}", nơi tổ chức + link bản đồ, giờ tiệc, thứ / ngày dương / ngày âm, địa chỉ nhà trai / nhà gái
6. **Phong bì + xác nhận tham dự** (RSVP)
7. **Dải ảnh** – bấm để phóng to
8. **Kết thiệp** – Save The Date, lời nhắn

Thanh dưới cùng: nút tới RSVP, ô gửi lời chúc (lời chúc hiện thành bong bóng xoay vòng), bắn tim, hộp mừng cưới.

## Tuỳ chỉnh

- **Nội dung**: sửa `js/config.js`. Thứ trong tuần và ngày âm lịch được tính tự động từ ngày dương; tắt dòng âm lịch bằng `showLunarDate: false`.
- **Tên khách**: thêm `?to=` vào link, ví dụ `index.html?to=Anh Minh`. Tên cũng được điền sẵn vào form xác nhận.
- **Bản đồ**: điền `venue.mapUrl`, hoặc để trống để tự tạo link Google Maps từ tên + địa chỉ.
- **Mừng cưới**: sửa `gift.accounts` (thông tin hiện tại là MẪU), hoặc `gift: null` để ẩn nút.
- **Ảnh**: thay file trong `assets/photos/` (ảnh hiện tại là ảnh mẫu của template gốc — nên thay bằng ảnh của bạn trước khi gửi).
- **Nhạc**: đặt file vào `assets/music/` và điền `music: "assets/music/ten-bai.mp3"` (để trống thì không hiện nút nhạc).
- **Font / màu**: sửa biến trong `:root` ở đầu `css/style.css`.

## Lưu ý

- Xác nhận tham dự, lời chúc, số tim chỉ lưu trong `localStorage` trên máy người xem (không có server).
- Font gốc (FZ Bohemian, SVN Dayland) là font thương mại, đã thay bằng Google Fonts có hỗ trợ tiếng Việt (Xanh Mono, Pinyon Script).
- Hình trang trí dùng đúng ảnh gốc của mẫu (trong `assets/decor/`), khai báo trong `css/style.css` mục 3 ("Hình trang trí"). Muốn bỏ hình nào thì xoá thẻ `<span class="decor ...">` tương ứng trong `index.html`; muốn đổi thì thay file cùng tên. Mẫu này không dùng mask cắt ảnh nên không cần `css/masks.css`.
