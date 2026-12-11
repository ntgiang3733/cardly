# Thiệp cưới "White Letter" — Minh Quân & Thu Hà

Trang tĩnh thuần HTML/CSS/JS, không cần build. Mở `index.html` (qua một web server bất kỳ) là chạy, deploy thẳng lên Vercel.
Viết lại từ bản lưu (Save Page As) của một template thiệp Hàn Quốc: bỏ bundle Next.js (~60 file minify, 14 MB),
dịch toàn bộ sang tiếng Việt và đưa hết nội dung vào một file cấu hình.

```
hl/
├── index.html            # Khung trang: thứ tự các <section data-section="..."> = thứ tự hiển thị
├── css/
│   ├── base.css          # Biến màu/font (:root), reset, khung thiệp, nút, hiệu ứng hiện dần
│   ├── intro.css         # Phong bì mở thiệp
│   ├── sections.css      # Giao diện từng phần (đánh số theo thứ tự trên trang)
│   └── components.css    # Hộp thoại, xem ảnh lớn, form, thông báo, nút nhạc
├── js/
│   ├── config.js         # ← SỬA FILE NÀY: tên, ngày giờ, gia đình, địa điểm, ảnh, tài khoản, RSVP...
│   ├── format.js         # Định dạng ngày, thứ, buổi, ngày âm lịch
│   ├── utils.js          # Tiện ích chung: thoát HTML, tên khách, localStorage, toast, hộp thoại, sao chép
│   ├── sections.js       # Mỗi phần một hàm dựng HTML từ config
│   ├── render.js         # Gắn HTML vào trang, gỡ phần bị tắt (enabled: false)
│   ├── widgets.js        # Tương tác: đếm ngược, lật câu hỏi, tab, xem ảnh, video, liên hệ, QR, chia sẻ, nhạc
│   ├── forms.js          # Xác nhận tham dự + sổ lưu bút (localStorage, Google Sheet)
│   ├── intro.js          # Phong bì mở thiệp
│   └── main.js           # Khởi động theo thứ tự: render → widgets → forms → intro
├── google-sheet/         # Apps Script gom RSVP + lời chúc về Google Sheet (xem README trong đó)
└── assets/images/
    ├── decor/            # Hoạ tiết: phong bì ren, khung ren, viền hoa văn, hồ thiên nga, bồ câu, ngôi sao, phong bì lưu bút
    ├── photos/           # Ảnh bìa, chú rể, cô dâu, lời cảm ơn, photobooth, ảnh bìa video
    └── gallery/          # Album 01–09
```

## Các phần (cuộn dọc)

| # | `data-section` | Nội dung | Khoá trong config |
|---|---|---|---|
| 0 | — | Phong bì: nắp lật lên, túi trượt xuống, hai cánh tách ra | `intro` |
| 1 | `cover` | Hoạ tiết + ảnh bìa, tên, ngày giờ | `cover` |
| 2 | `greeting` | "Gửi {khách}," lời mời, gia đình hai bên, nút Liên hệ | `greeting`, `families`, `contacts` |
| 3 | `people` | Ảnh + giới thiệu chú rể, cô dâu | `couple`, `groom`, `bride` |
| 4 | `interview` | 5 câu hỏi – đáp, lật bằng ‹ › | `interview` |
| 5 | `schedule` | Lịch tháng, ngày dương + âm, đếm ngược | `weddingAt`, `schedule` |
| 6 | `gallery` | Album 3 cột, bấm để xem lớn (vuốt / phím mũi tên) | `gallery` |
| 7 | `video` | Ảnh bìa video, bấm để phát YouTube | `video` |
| 8 | `notices` | Tab thông tin: Photobooth / Tiệc cưới / Gửi xe | `notices` |
| 9 | `location` | Địa chỉ, bản đồ Google, Chỉ đường, Sao chép, hướng dẫn đi lại | `venue` |
| 10 | `gift` | Hộp mừng cưới: số tài khoản, nút Sao chép, mã VietQR | `gift` |
| 11 | `guestbook` | Phong bì lưu bút: đọc và gửi lời chúc | `guestbook` |
| 12 | `rsvp` | Xác nhận tham dự | `rsvp` |
| 13 | `guestPhotos` | Mời khách gửi ảnh (link Google Drive/Photos) | `guestPhotos` |
| 14 | `closing` | Lời cảm ơn, ảnh, chữ ký | `closing` |
| 15 | `footer` | Sao chép link, Chia sẻ, hoạ tiết thiên nga | `share` |

## Tuỳ chỉnh thường gặp

- **Nội dung**: chỉ sửa `js/config.js`. Thứ, buổi (sáng/trưa/chiều/tối), ngày âm lịch, lịch tháng, đếm ngược tự tính từ `weddingAt`.
- **Tên khách**: thêm `?to=Tên` vào link → tiêu đề thành "Gửi Tên," và tên được điền sẵn trong form.
- **Ẩn một phần**: `enabled: false` ở khoá tương ứng. **Đổi thứ tự**: di chuyển thẻ `<section>` trong `index.html`.
- **Thêm phần mới**: viết hàm trong `js/sections.js` (trả về HTML), thêm `<section data-section="tênHàm">` vào `index.html`, CSS vào `css/sections.css`.
- **Màu / font**: biến trong `:root` ở đầu `css/base.css`.
- **Bỏ phong bì**: `intro.enabled: false`, hoặc thêm `#thiep` vào cuối link. `intro.tapToOpen: false` để phong bì tự mở.
- **Nhạc nền**: đặt file mp3 vào `assets/` rồi điền `music: "assets/ten-bai.mp3"` (chỉ phát được khi `tapToOpen: true`).
- **Video**: điền `video.youtubeId` (phần sau `v=` trong link YouTube).
- **Mã QR mừng cưới**: `gift.showQr: true` + `bankId` theo mã VietQR (VCB, TCB, MB, ICB, ACB, BIDV, VPB, TPB...).
- **RSVP + lời chúc về Google Sheet**: làm theo [google-sheet/README.md](google-sheet/README.md) rồi dán link `…/exec` vào `rsvp.endpoint`. Để trống thì chỉ lưu trên máy khách.
- **Ảnh xem trước khi gửi link** (Zalo/Messenger): các thẻ `<meta property="og:...">` đầu `index.html`.

## Lưu ý

- Ảnh trong `assets/images/` (ảnh cưới, hoạ tiết, phong bì lưu bút) là **ảnh mẫu của template gốc** — thay bằng ảnh của hai bạn trước khi gửi thiệp.
- Phong bì mở thiệp (`decor/envelope.webp`, nắp viền ren dập nổi) và khung ren ảnh chú rể/cô dâu (`decor/lace-frame.webp`) không có trong bản lưu — đã tải riêng từ máy chủ của template. Khung ren gốc là ren trắng trên nền đen, đã chuyển nền đen thành trong suốt.
- Font: Great Vibes (chữ viết tay), Cormorant Garamond (chữ có chân), Be Vietnam Pro (chữ thường) — cả ba đều hỗ trợ đầy đủ dấu tiếng Việt.
- Bản lưu gốc được giữ ở ngoài repo: `~/Desktop/gnt/hl-original-backup/`.
