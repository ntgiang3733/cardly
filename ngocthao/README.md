# Thiệp cưới ngocthao

Tách từ một trang LadiPage lưu bằng trình duyệt thành HTML/CSS/JS thuần, không cần build.
Tên class `ladi-*` và id phần tử còn giữ từ bản gốc, nhưng trang không còn dùng thư viện LadiPage.

## Chạy

```bash
python3 -m http.server 8000   # rồi mở http://127.0.0.1:8000/
```

## Cấu trúc

```
├── index.html            # nội dung, chia theo section
├── css/
│   ├── base.css          # font, biến màu, khung trang
│   ├── layout.css        # reset và khung chung
│   ├── animations.css    # keyframes dùng chung
│   ├── copy-protection.css
│   └── sections/         # mỗi section một file, cùng tên với comment trong index.html
├── js/
│   ├── scroll-animations.js  # hiệu ứng khi cuộn tới
│   ├── countdown.js      # đếm ngược
│   └── guest-name.js     # điền tên khách từ ?to=... vào thiệp
├── assets/
│   ├── icons/            # icon và hoa trang trí của timeline
│   └── photos/           # ảnh cưới đã cắt và nén
├── get-links/            # trang tạo link mời theo tên khách
└── vendor/               # Google Fonts
```

## Muốn sửa gì thì sửa ở đâu

| Cần sửa | Vị trí |
| --- | --- |
| Tên, ngày giờ, địa điểm, lời mời, tên bố mẹ | `index.html` (tên trang và ảnh chia sẻ nằm trong `<head>`) |
| Ảnh | ghi đè file trong `assets/photos/` (giữ nguyên tên và tỉ lệ) |
| Màu chủ đạo | `--color-blue` trong `css/base.css` |
| Mốc đếm ngược | `WEDDING_TIME` trong `js/countdown.js` |
| Timeline | khối `.schedule` trong `index.html` |
| Link chỉ đường | `GROUP10` trong `index.html` |
| Lời mời khi link không có tên khách | `#guest-name` trong `index.html` |

Không đổi `id` của phần tử: CSS tham chiếu theo `id`.
