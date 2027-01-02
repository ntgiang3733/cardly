# Thiệp mời Yearbook Day — Minh Nguyệt

Trang tĩnh HTML/CSS/JS, không cần build. Phong cách scrapbook / collage, cuộn dọc.

```
minh-nguyet/
├── index.html          # khung trang
├── css/style.css       # toàn bộ giao diện (đánh số theo từng phần)
├── js/config.js        # ← SỬA FILE NÀY: chữ, ảnh, nhạc, video
├── js/stickers.js      # sticker vẽ tay bằng SVG (mèo, thỏ, ếch, chuột phù thủy, nơ...)
├── js/main.js          # dựng trang từ config + tương tác
├── assets/photos/      # bỏ ảnh thật vào đây
└── template/           # ảnh mẫu tham khảo (không dùng trên trang)
```

## Thứ tự trên trang

| # | Phần | Tương tác |
|---|---|---|
| 1 | Player kiểu Spotify (A Letter From My Heart – Paris Phoebe), file mp3 trong `assets/sound/` | Vào trang là tự phát (trình duyệt chặn thì phát ở lần chạm đầu tiên); rời tab thì dừng. Phát/dừng, lùi/tới 10 giây, tua, thích, lặp lại, âm lượng (máy tính). Đổi bài: sửa `music` trong config.js |
| 2 | Sân khấu rạp xiếc + phong bì xanh (chìa khóa + nơ) | Bấm phong bì → thiệp mời YEARBOOK DAY phóng to ra từ trong phong bì (ngày, giờ, địa điểm + nút xác nhận tham dự); đóng thì thu lại vào phong bì; di chuột/vuốt → sao bay |
| 3 | Scrapbook giấy kem: tên, thẻ hồng, "You're my Shyla!", "Click here !", dải hồng | Click here → pháo giấy + bong bóng lời nhắn |
| 4 | Our Journey (nền đêm) | Bấm phong bì → hiện polaroid (bấm tiếp để hiện ảnh sau, hết thì thu lại); bấm mặt trăng → khung ảnh bí mật |
| 5 | Nostalgic vlog + 2 dải phim tự cuộn | Bấm ảnh trong dải phim để phóng to |
| 6 | Xác nhận tham dự + Lưu bút (bảng giấy note) | Gửi về Google Sheet: cài theo [google-sheet/README.md](google-sheet/README.md). Chưa cài thì chỉ lưu trên máy khách |
| 7 | "The end ." | — |
| ✦ | Sticker trang trí vắt ngang ranh giới các phần + sticker ló ở góc thẻ mời | Chạm sticker → nhảy tưng |
| ✦ | Kho sticker (nút tròn góc phải dưới) | Chạm để dán lên thiệp, kéo để di chuyển, chạm rồi bấm × để gỡ; trình duyệt nhớ sticker đã dán |

Vào web là vào thẳng thiệp (không còn màn mở phong bì). Thiệp mời chỉ mở từ phong bì trên sân khấu; trong thiệp có nút nhảy tới form xác nhận tham dự.

## Gửi cho từng khách

Thêm `?to=Tên` vào link: `…/minh-nguyet/?to=Lan%20Anh` → "Gửi Lan Anh thân mến,".

Cách nhanh: mở `…/minh-nguyet/get-links/` trên điện thoại → nhập tên → **Tạo link** (tự sao chép, có nút "Gửi qua app khác…"). Link có thêm `&v=…` để Facebook/Zalo lấy lại bản xem trước.

Xem trước khi gửi qua Facebook/Messenger/Zalo nằm ở thẻ `og:*` trong `index.html`. **Không** thêm `og:url` hay `<link rel="canonical">`, nếu không Facebook sẽ bỏ mất `?to=`.

## Thay ảnh

Mọi ô ảnh đang là khung giữ chỗ (viền nét đứt). Bỏ ảnh vào `assets/photos/` rồi điền đường dẫn trong `js/config.js`:

- Ô **cutout** (`scrapbook.*Photo`, `video.sidePhoto`…): dùng **PNG đã tách nền** (remove.bg…), trang tự thêm viền trắng kiểu sticker.
- `journey.polaroids`, `journey.moonPhoto`, `filmTop`, `filmBottom`: ảnh thường (jpg), nên nén còn ~200–400 KB/ảnh.
- Dải phim: thêm bản nhỏ cùng tên (cao ~420px) vào `assets/photos/thumb/` cho nhẹ máy; không có thì trang tự dùng ảnh gốc.
- `video.src`: link YouTube hoặc file mp4.

## Sticker (emoji)

- Trang dùng bản nhẹ `assets/emoji/web/e01…e29.webp` (~576KB, đã cắt viền trống, 360px).
- Thêm sticker mới: cắt nền trong suốt → lưu `.webp` (hoặc `.png` nhỏ) vào `assets/emoji/web/` → thêm tên file vào `emoji.tray` trong `js/config.js`.
- Đổi vị trí sticker trang trí: sửa `emoji.deco` (`after`, `left`/`right`, `rot`, `size`, `y`).

## Chạy thử

```
python3 -m http.server 8000   # trong thư mục minh-nguyet, mở http://localhost:8000/?to=Test
```
