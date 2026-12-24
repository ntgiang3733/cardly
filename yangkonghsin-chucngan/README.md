# Thiệp cưới "Wedding Flight · SGN ✈ TPE" — Dương Cung Minh & Lê Thị Chúc Ngân

Trang tĩnh HTML/CSS/JS, không cần build. Dựng lại từ mẫu NA04.

```
yangkonghsin-chucngan/
├── index.html          # khung trang (các phần tử đặt toạ độ trên khung 380px)
├── css/style.css       # giao diện
├── js/config.js        # ← SỬA FILE NÀY: tên, ngày giờ, địa điểm, ảnh, nhạc
├── js/main.js          # đổ nội dung từ config + tương tác
├── js/lunar.js         # đổi ngày âm lịch 
├── assets/img/         # hình trang trí (đã cắt sẵn từ sprite gốc)
├── assets/photos/      # ảnh cưới — thay bằng ảnh thật
└── google-sheet/       # nhận xác nhận tham dự vào Google Sheet
```

## Thứ tự trên trang

| # | Phần | Ghi chú |
|---|---|---|
| 1 | Hero: phong bì **đóng**, tên khách, đếm ngược | Bấm phong bì (hoặc bất kỳ đâu ở phần này): tim bung ra, nắp phong bì lật lên, ảnh + hộ chiếu + vé trượt ra, máy bay cất cánh theo đường nét đứt; sau đó mới cuộn được thiệp, nhạc phát, tim bắt đầu rơi |
| 2 | Ảnh bìa "Chuyến bay tình yêu của" + tên | |
| 3 | Chú rể, cô dâu, bố mẹ hai bên | |
| 4 | Chuyến bay: bản đồ Việt Nam ↔ Đài Loan có máy bay bay qua lại, tên khách (chữ đỏ), giờ, thứ, ngày, âm lịch, địa điểm | Nút **Chỉ đường** mở `event.mapUrl`; bản đồ nhúng ngay bên dưới lấy từ `event.mapEmbed` |
| 5 | Đoạn "Chúng con" (`story`) | |
| 6 | Ảnh ngang | |
| 7 | Passport + dải ảnh + tờ lịch | Lịch tự vẽ theo tháng cưới, khoanh tim ngày cưới |
| 8 | Album dạng slide ngang, lặp vòng | Vuốt, bấm mũi tên hoặc dấu chấm để chuyển; bấm ảnh để xem lớn (vuốt/phím ← →) |
| 9 | Xác nhận tham dự | Lời nhắn và xác nhận lưu vào Google Sheet |
| 10 | Cảm ơn | |

## Sửa nội dung

Mọi chữ và ảnh nằm trong [js/config.js](js/config.js). Thứ, ngày âm lịch, tên tháng trên lịch và đồng hồ đếm ngược đều tự tính từ `event.date`. Giờ làm lễ lấy từ link (`&gio=10:00`) hoặc `event.time`; không có cả hai thì hiện "...". Chỗ ghi `[ … ]` là thông tin còn thiếu (tên bố mẹ…).

Những chỗ **không** đọc từ config.js, phải sửa thẳng:

- `index.html`: `<title>`, `description` và các thẻ `og:*` (Facebook/Zalo không chạy JS). `og:image` phải là link đầy đủ.
- Chữ trên con dấu (SAIGON ✈ TAIPEI).

## Ảnh

- Ảnh cưới trong `assets/photos/` (webp/jpg đều được), nên nén còn khoảng 200–400 KB mỗi ảnh.
- Album: thêm/bớt ảnh trong `album`, số dấu chấm tự đổi theo số ảnh; ảnh dọc tỉ lệ 2:3 hiện trọn, tỉ lệ khác bị cắt bớt. `pos` là phần ảnh giữ lại khi cắt (`"50% 0%"` = giữ phần trên).
- `assets/photos/og-garden.jpg` (1200×630): ảnh xem trước khi gửi link.

## Gửi cho từng khách

Mở trang [get-links/](get-links/index.html), nhập tên khách, chọn giờ mời rồi bấm **Lấy link và sao chép**. Các link đã lấy được giữ ở danh sách bên dưới (lưu trên trình duyệt đang dùng), mỗi link có nút Sao chép, Truy cập, Xoá. Giờ mời (`&gio=10:00`) hiện ở dòng **Lễ thành hôn tổ chức lúc** trên thiệp.

Thêm `?to=Tên` vào link: `…/yangkonghsin-chucngan/?to=Anh%20Minh`. Tên hiện trên phong bì, ở dòng chữ đỏ ở phần Chuyến bay và tự điền vào ô tên của form xác nhận.

## Xác nhận tham dự

Cài theo [google-sheet/README.md](google-sheet/README.md) rồi dán link vào `rsvp.endpoint`. Chưa cài thì form báo "Chưa gửi được".

## Font

Bản gốc dùng font thương mại (VNI-Springtime, UVN Kể Chuyện, VKUNN). Bản này thay bằng Google Fonts có hỗ trợ tiếng Việt: **Great Vibes** (chữ bay) và **Dancing Script** (chữ viết tay). Muốn đổi thì sửa biến `--f-script` / `--f-hand` ở đầu [css/style.css](css/style.css).

## Xem thử trên máy

```bash
cd yangkonghsin-chucngan && python3 -m http.server 8000
# mở http://localhost:8000/?to=Anh%20Minh
```
