# Thiệp tốt nghiệp — Linh Phan

Trang tĩnh HTML/CSS/JS, không cần build. Chạy qua web server bất kỳ, ví dụ `python3 -m http.server`.

```
linhphan/
├── index.html         # Khung trang; thứ tự <section> = thứ tự hiển thị; thẻ og: khi chia sẻ link
├── css/
│   ├── base.css       # Màu, font (:root), chữ dùng chung, hiệu ứng hiện dần
│   ├── intro.css      # Phong bì, nút nhạc
│   ├── sections.css   # Từng phần, đánh số theo thứ tự trên trang
│   └── rsvp.css       # Hộp thoại xác nhận tham dự
├── js/
│   ├── config.js      # ← SỬA FILE NÀY: tên, ngày giờ, địa điểm, dress code, ảnh, nhạc, form
│   ├── utils.js       # Tiện ích chung
│   ├── sections.js    # Mỗi phần một hàm dựng HTML từ config
│   ├── effects.js     # Hiện dần, cánh hoa rơi
│   ├── countdown.js   # Đếm ngược
│   ├── rsvp.js        # Form xác nhận tham dự
│   ├── intro.js       # Mở phong bì, nhạc nền
│   └── main.js        # Khởi động
├── google-sheet/      # Script ghi phản hồi vào Google Sheet
└── assets/
    ├── images/        # Ảnh dùng trên thiệp
    └── music/         # Nhạc nền
```

## Cần làm trước khi gửi thiệp

- **RSVP**: `rsvp.endpoint` đang trống nên phản hồi không gửi về đâu. Làm theo `google-sheet/README.md` để ghi vào Google Sheet.
- **Chia sẻ link**: tên, ngày và ảnh trong các thẻ `<title>`, `og:` của `index.html` phải sửa tay;
  `og-image.jpg` cũng có sẵn tên và ngày trong ảnh.

## Ngày giờ

Chỉ sửa `event` trong config: lịch tháng, thứ, ngày, giờ và đồng hồ đếm ngược đều tính từ đó, theo giờ Việt Nam.

## Màu

Ba tông plum / taupe / cream khai báo ở `:root` trong `css/base.css`; `data-tone` trên từng `<section>` chọn màu chữ.
Giấy xé (`paper-*.webp`), vân nền (`texture-*.webp`) là ảnh đã nhuộm sẵn: đổi tông thì phải nhuộm lại ảnh.
Con dấu "LP" trên phong bì là `envelope-seal.webp` (nền trong suốt, 320×344).

## Hiệu ứng mở phong bì

Dựng bằng CSS 3D từ ba ảnh `envelope-body`, `envelope-flap`, `envelope-seal`.
Chuyển động ở cuối `css/intro.css`, thời gian mở là `OPEN_MS` trong `js/intro.js`.
Muốn dùng video riêng thì điền `intro.video`.

## Nhạc nền

`assets/music/xe-dap.mp3` là đoạn 0:00 – 1:30 cắt từ bài gốc.
Nhạc lặp lại, tự tắt khi khách rời tab và phát tiếp khi quay lại (`js/intro.js`).
