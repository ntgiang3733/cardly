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
| 0 | Mở thiệp: phong bì xanh + nơ ren | Chạm nơ → lá thư trượt lên → thẻ mời; nút "Mở cuốn kỷ yếu" (tự phát nhạc) |
| 1 | Player kiểu Spotify (A Letter From My Heart – Paris Phoebe), file mp3 trong `assets/sound/` | Phát/dừng, lùi/tới 10 giây, tua, thích, lặp lại, âm lượng (máy tính). Đổi bài: sửa `music` trong config.js |
| 2 | Sân khấu rạp xiếc + phong thư | Bấm phong thư → nắp mở, lá thư trượt ra, thẻ "18" bật lên; di chuột/vuốt → thẻ nghiêng 3D + sao bay |
| 3 | Scrapbook giấy kem: tên, thẻ hồng, "You're my Shyla!", "Click here !", dải hồng | Click here → pháo giấy + bong bóng lời nhắn |
| 4 | Our Journey (nền đêm) | Bấm phong bì → hiện polaroid (bấm tiếp để hiện ảnh sau, hết thì thu lại); bấm mặt trăng → khung ảnh bí mật |
| 5 | Nostalgic vlog + 2 dải phim tự cuộn + "The end ." | Bấm ảnh trong dải phim để phóng to |
| ✦ | Sticker trang trí vắt ngang ranh giới các phần + sticker ló ở góc thẻ mời | Chạm sticker → nhảy tưng |
| ✦ | Kho sticker (nút tròn trên nút 💌) | Chạm để dán lên thiệp, kéo để di chuyển, chạm rồi bấm × để gỡ; trình duyệt nhớ sticker đã dán |

Nút 💌 góc phải dưới: xem lại thiệp mời.

## Gửi cho từng khách

Thêm `?to=Tên` vào link: `…/minh-nguyet/?to=Lan%20Anh` → "Gửi Lan Anh thân mến,".

## Thay ảnh

Mọi ô ảnh đang là khung giữ chỗ (viền nét đứt). Bỏ ảnh vào `assets/photos/` rồi điền đường dẫn trong `js/config.js`:

- Ô **cutout** (`stage.photo`, `scrapbook.*Photo`, `video.sidePhoto`…): dùng **PNG đã tách nền** (remove.bg…), trang tự thêm viền trắng kiểu sticker.
- `journey.polaroids`, `journey.moonPhoto`, `filmTop`, `filmBottom`: ảnh thường (jpg), nên nén còn ~200–400 KB/ảnh.
- `video.src`: link YouTube hoặc file mp4.

## Sticker (emoji)

- Ảnh gốc: `assets/emoji/*.png` (~12MB, **trang không dùng**). Trang dùng bản nhẹ `assets/emoji/web/e01…e29.webp` (~576KB, đã cắt viền trống, 360px).
- Thêm sticker mới: cắt nền trong suốt → lưu `.webp` (hoặc `.png` nhỏ) vào `assets/emoji/web/` → thêm tên file vào `emoji.tray` trong `js/config.js`.
- Đổi vị trí sticker trang trí: sửa `emoji.deco` (`after`, `left`/`right`, `rot`, `size`, `y`).

## Chạy thử

```
python3 -m http.server 8000   # trong thư mục minh-nguyet, mở http://localhost:8000/?to=Test
```
