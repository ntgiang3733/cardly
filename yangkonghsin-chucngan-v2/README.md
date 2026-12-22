# Thiệp cưới "Wedding Flight · SGN ✈ TPE" — Yang Kong Hsin & Chúc Ngân

Trang tĩnh HTML/CSS/JS, không cần build. Dựng lại từ mẫu NA04.

```
sgn-tpe-v2/
├── index.html          # khung trang (các phần tử đặt toạ độ trên khung 380px)
├── css/style.css       # giao diện
├── js/config.js        # ← SỬA FILE NÀY: tên, ngày giờ, địa điểm, ảnh, quà mừng, nhạc
├── js/main.js          # đổ nội dung từ config + tương tác
├── js/lunar.js         # đổi ngày âm lịch (vi + 農曆)
├── assets/img/         # hình trang trí (đã cắt sẵn từ sprite gốc)
├── assets/photos/      # ảnh cưới — thay bằng ảnh thật
└── google-sheet/       # nhận xác nhận tham dự vào Google Sheet
```

## Thứ tự trên trang

| # | Phần | Ghi chú |
|---|---|---|
| 1 | Hero: phong bì **đóng**, tên khách, đếm ngược | Bấm con dấu (hoặc bất kỳ đâu ở phần này): con dấu bật ra kèm tim, nắp phong bì lật lên, ảnh + hộ chiếu + vé trượt ra, máy bay cất cánh theo đường nét đứt; sau đó mới cuộn được thiệp, nhạc phát, tim bắt đầu rơi |
| 2 | Ảnh bìa "The love flight of" + tên | |
| 3 | Boarding pass: bố mẹ hai bên, tên khách (chữ đỏ), giờ, thứ, ngày, âm lịch, địa điểm | Nút **Chỉ đường** mở `event.mapUrl` |
| 4 | Ảnh ngang | |
| 5 | Passport + dải ảnh + tờ lịch | Lịch tự vẽ theo tháng cưới, khoanh tim ngày cưới |
| 6 | Timeline (4 mốc) + Dresscode (màu) | |
| 7 | The Moments: chú rể, cô dâu, câu chuyện | |
| 8 | Album 2 cột | Bấm ảnh để xem lớn, vuốt/phím ← → để chuyển |
| 9 | Xác nhận tham dự + Gửi quà mừng cưới | Quà mừng: hộp số tài khoản, có nút sao chép, mã QR tuỳ chọn |
| 10 | Cảm ơn | |

## Sửa nội dung

Mọi chữ và ảnh nằm trong [js/config.js](js/config.js). Ngày, giờ, thứ, ngày âm lịch, tên tháng trên lịch và đồng hồ đếm ngược đều tự tính từ `event.date`. Chỗ ghi `[ … ]` là thông tin còn thiếu (tên bố mẹ, số tài khoản…).

**Song ngữ:** chữ viết dạng `{ vi: "…", zh: "…" }` (tiếng Trung phồn thể). Khách bấm nút 中文 / Tiếng Việt ở góc trên, hoặc gửi link kèm `&lang=zh` cho khách Đài Loan.

Những chỗ **không** đọc từ config.js, phải sửa thẳng:

- `index.html`: `<title>`, `description` và các thẻ `og:*` (Facebook/Zalo không chạy JS). `og:image` phải là link đầy đủ.
- Chữ trên con dấu (SAIGON ✈ TAIPEI) và chữ "Wedding Invitation · 婚禮邀請" ở đầu thiệp.

## Ảnh

- Ảnh cưới trong `assets/photos/` (webp/jpg đều được), nên nén còn khoảng 200–400 KB mỗi ảnh.
- Album: thêm/bớt ảnh trong `album`, chiều cao album tự co giãn theo số ảnh. `pos` là phần ảnh giữ lại khi cắt (`"50% 0%"` = giữ phần trên).
- `assets/photos/og-image.jpg` (1200×630): ảnh xem trước khi gửi link.

## Gửi cho từng khách

Thêm `?to=Tên` vào link: `…/sgn-tpe-v2/?to=Anh%20Minh` (khách Đài Loan: `…/sgn-tpe-v2/?to=王先生&lang=zh`). Tên hiện trên phong bì, ở dòng chữ đỏ trên Boarding Pass và tự điền vào ô tên của form xác nhận.

## Xác nhận tham dự

Cài theo [google-sheet/README.md](google-sheet/README.md) rồi dán link vào `rsvp.endpoint`. Chưa cài thì form chỉ lưu trên máy khách.

## Font

Bản gốc dùng font thương mại (VNI-Springtime, UVN Kể Chuyện, VKUNN). Bản này thay bằng Google Fonts có hỗ trợ tiếng Việt: **Great Vibes** (chữ bay) và **Dancing Script** (chữ viết tay). Muốn đổi thì sửa biến `--f-script` / `--f-hand` ở đầu [css/style.css](css/style.css).

## Xem thử trên máy

```bash
cd sgn-tpe-v2 && python3 -m http.server 8000
# mở http://localhost:8000/?to=Anh%20Minh
```
