# Thiệp cưới "Chữ Viết Tay Đỏ Rượu" · bản chuyến bay SGN ✈ TPE

Cô dâu Chúc Ngân (Việt Nam) & chú rể Yang Kong Hsin (Đài Loan). Các đường chỉ đỏ được thay bằng đường bay nét đứt có máy bay bay theo khi cuộn tới; thêm vé máy bay, trang hộ chiếu, tem thư, dấu xuất nhập cảnh, màn hình mở thiệp và tim rơi.

Trang tĩnh thuần HTML/CSS/JS, không cần build. Mở `index.html` bằng trình duyệt là chạy, hoặc deploy thẳng lên Vercel/Netlify.

```
chu-viet-tay/
├── index.html          # Bố cục các phần của thiệp (chỉ khung, không chứa dữ liệu)
├── css/style.css       # Toàn bộ giao diện, biến màu/font ở đầu file
├── js/
│   ├── config.js       # ← SỬA FILE NÀY: tên, ngày giờ, địa chỉ, lịch trình, chữ, ảnh, nhạc
│   ├── format.js       # Định dạng ngày giờ, tự tính thứ trong tuần
│   ├── render.js       # Đổ dữ liệu config vào trang (lịch, lịch trình, bản đồ, ...)
│   ├── effects.js      # Hiện dần khi cuộn, đếm ngược, nhạc nền, tự cuộn
│   ├── interactions.js # RSVP, lời chúc, bắn tim, xem ảnh lớn
│   └── flight.js       # Đường bay (SVG), màn hình mở thiệp + cất cánh, tim rơi
├── assets/photos/      # Ảnh cưới
└── assets/decor/       # Ảnh trang trí gốc của mẫu: chữ viết tay, đường cong, phong thư, icon
```

## Các phần của thiệp

0. **Mở thiệp** – bìa hộ chiếu có tên khách; bấm để lật bìa, đóng dấu thị thực, máy bay cất cánh rồi vào thiệp
1. **Hero** – tên cô dâu chú rể, chữ viết tay "Wedding Invitation", ảnh nghiêng
2. **Phong thư** – "Trân trọng kính mời {khách}" + lời nhắn
3. **Ngày cưới** – ngày dạng 2027.01.01 và lịch 3 ngày (khoanh tròn ngày cưới)
4. **Save The Date** – ảnh + đoạn thơ
5. **Love – You** – 2 ảnh ngang, đồng hồ đếm ngược, đoạn thơ
6. **Wedding** – ảnh + lịch trình trong ngày (đường cong, icon vẽ tay)
7. **Groom & Bride** – tên, địa chỉ nhà trai / nhà gái
8. **Wedding Address** – tên + địa chỉ địa điểm, bản đồ Google, ảnh
9. **Xác nhận tham dự** (RSVP) và **Thank You**
10. **Thanh dưới** – lời chúc dạng bong bóng, gửi lời chúc, bắn tim, nút RSVP

## Tuỳ chỉnh

- **Nội dung**: sửa `js/config.js`. Thứ trong tuần, lịch 3 ngày, giờ "3:00P.M." đều tự tính từ ngày giờ.
- **Chuyến bay**: mục `flight` (mã sân bay đi/đến, số hiệu chuyến, hãng bay). Ghế trên vé tự tính theo tên khách.
- **Hộ chiếu cô dâu/chú rể**: `groom`/`bride` có `nationality`, `countryCode`, `home`, `photo`.
- **Đường bay**: hình dạng nằm trong `ROUTES` ở `js/flight.js` (path SVG theo px trên khung 430px).
- **Lịch trình**: mục `timeline`; `time` có thể là `"HH:mm"` hoặc `"@ceremony"`, `"@welcome"`, `"@start"` để lấy theo giờ đã khai báo.
- **Bản đồ**: `venue.mapQuery` (địa chỉ hoặc toạ độ `"21.0,105.8"`).
- **Tên khách**: thêm `?to=` vào link, ví dụ `index.html?to=Anh Minh`.
- **Ảnh**: thay file trong `assets/photos/` (ảnh hiện tại là ảnh mẫu của template gốc — nên thay bằng ảnh của bạn trước khi gửi).
- **Nhạc**: đặt file vào `assets/music/` và điền `music: "assets/music/ten-bai.mp3"` (nút nhạc chỉ hiện khi có nhạc).
- **Font / màu**: sửa biến trong `:root` ở đầu `css/style.css`.

## Lưu ý

- RSVP, lời chúc, số tim chỉ lưu trong `localStorage` trên máy người xem (không có server).
- Trang trí dùng ảnh gốc của mẫu trong `assets/decor/` (chữ viết tay "Wedding Invitation", "Save The Date", "Love", "You", "Wedding", "Groom", "Bride", "Wedding Address", "Thank You"; các đường cong đỏ; phong thư; vòng tròn khoanh ngày; icon lịch trình; icon nhạc, bắn tim). Muốn đổi thì thay file cùng tên. Đường dẫn nằm trong `css/style.css`, `js/render.js` và `timeline[].icon` trong `config.js`.
- Tên khách trên phong thư, tên cô dâu chú rể, ngày giờ vẫn là chữ (không phải ảnh) để tự đổi theo config / `?to=`.
- Font: "Nunito" (chữ thường) và "Allison" (tên khách trên phong thư) từ Google Fonts, có hỗ trợ tiếng Việt.
