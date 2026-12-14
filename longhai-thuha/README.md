# Thiệp cưới Trang Thanh & Matthew Unger

Bản viết lại từ trang lưu của ChungDoi (Next.js đã build, ~900KB HTML + 1MB CSS + tracking).
Giờ là HTML/CSS/JS thuần, không build step, không tracking, nội dung tách khỏi giao diện.

## Chạy

```bash
cd card
python3 serve.py          # http://127.0.0.1:8000  (tắt cache khi dev)
```

> Dùng ES modules nên phải mở qua HTTP server, không mở trực tiếp `file://`.

- Thiệp: `http://127.0.0.1:8000/`
- Thiệp cá nhân hoá theo khách: `http://127.0.0.1:8000/?guest=Anh%20Nam` (tự điền tên vào lưu bút / RSVP)
- Unit test: `http://127.0.0.1:8000/tests/`

## Cấu trúc

```
card/
├── index.html              # khung trang, chỉ có <main id="app">
├── css/
│   ├── base.css            # design tokens (màu, font), reset, layout chung
│   ├── components.css      # button, form, modal, lightbox, toast, nút nhạc
│   ├── sections.css        # style cho từng section (mỗi block = 1 file trong js/sections)
│   └── intro.css           # màn hình mở thiệp, hoa rơi, hiệu ứng hero lúc vào trang
├── js/
│   ├── config.js           # ★ TOÀN BỘ NỘI DUNG: tên, ngày giờ, địa điểm, ảnh, lời chúc, STK…
│   ├── main.js             # ghép section theo thứ tự (mảng SECTIONS), gắn hiệu ứng
│   ├── sections/           # mỗi file: render(config) -> HTML, mount(root) -> sự kiện
│   │   hero, ceremony, gallery, reception (+countdown), calendar (+RSVP),
│   │   venue, dressCode, timeline, guestbook, gift, footer, partials
│   ├── components/         # introCover (màn mở thiệp), fallingPetals (hoa rơi), modal, lightbox, musicPlayer, effects
│   ├── services/storage.js # lưu lời chúc / RSVP (localStorage — thay bằng API khi có backend)
│   └── utils/              # html`` (template tự escape chống XSS), date helpers (pure)
├── tests/                  # unit test chạy trên trình duyệt
└── assets/images/
    ├── decor/              # ảnh trang trí (lâu đài, mây, cây, hoa, khung lịch…)
    ├── gallery/            # photo-01.jpg … photo-20.jpg
    └── gift/               # hộp quà + qr-bride.png
```

## Sửa thường gặp

| Muốn…                          | Sửa ở                                            |
| ------------------------------ | ------------------------------------------------ |
| Đổi tên, giờ, địa chỉ, lời văn | `js/config.js`                                   |
| Thêm/bớt ảnh album             | thêm file vào `assets/images/gallery/`, sửa `gallery.photos` |
| Đổi lời chào / số hoa rơi / tắt màn mở thiệp | `config.intro` (`enabled: false` để bỏ qua) |
| Đổi màu chủ đạo                | `config.theme.primary` (hoặc `--color-primary` trong `base.css`) |
| Ẩn / đổi thứ tự section        | mảng `SECTIONS` trong `js/main.js`               |
| Thêm section mới               | tạo `js/sections/xxx.js` (export `renderXxx`, tuỳ chọn `mountXxx`), thêm vào `SECTIONS`, style trong `sections.css` |
| Lưu lời chúc lên server        | thay thân hàm trong `js/services/storage.js` bằng `fetch()` |

## Khác biệt so với bản gốc

- Bỏ Next.js runtime, Tailwind 1MB, Google Tag Manager, Facebook Pixel, Bing, Lemon Squeezy, thanh điều hướng của ChungDoi.
- Lưu bút & RSVP lưu ở `localStorage` của từng khách (bản gốc gửi về API ChungDoi). Lời chúc cũ được giữ làm dữ liệu mẫu trong `config.guestbook.seed`.
- Màn mở thiệp lúc vào trang được làm lại (bản lưu không kèm phần này): nền xanh, hoa rơi, thẻ mời ghi "Dear / Thương mời {tên khách}". Nhấn "Open / Mở thiệp" → thẻ mờ đi, vào thiệp và bật nhạc.
- Nút 🪄 gợi ý lời chúc từ danh sách có sẵn (bản gốc gọi AI).
- Bản đồ dùng Google Maps embed không cần API key; font tải từ Google Fonts.
- Nhạc nền vẫn lấy từ CDN của ChungDoi (`config.music.src`) — nên tải file mp3 về `assets/` nếu muốn chạy độc lập hoàn toàn.
