# Thiệp mời Lễ Tốt Nghiệp — THPT Phan Châu Trinh

HTML/CSS/JS thuần + GSAP 3 (CDN). Mở bằng Live Server hoặc `python3 -m http.server` ở thư mục `card/`.

| File | Vai trò |
|---|---|
| `js/config.js` | **Toàn bộ nội dung**: tên, lớp, niên khóa, ngày giờ, lịch trình, ảnh, bản đồ, RSVP, nhạc |
| `js/main.js` | Kịch bản chuyển động + album + form lưu bút |
| `css/style.css` | Giao diện, phân lớp cổng 3D, phong bì, thiệp |
| `assets/` | Ảnh đã tối ưu (webp). `gate-left/right.webp`: 2 cánh cổng tách nền từ ảnh cổng đóng. `gate-open.webp`: ảnh cổng mở đã khoét lòng cổng để thấy `yard.webp` (sân trường) phía sau |
| `google-sheet/` | Apps Script gom RSVP/lưu bút về Google Sheet |

## Việc cần làm
1. Sửa các chỗ `← SỬA` trong `js/config.js` (họ tên, lớp, niên khóa, ngày giờ, địa chỉ/toạ độ).
2. Ảnh kỷ yếu: chép vào `assets/photos/`, liệt kê trong `photos`.
3. Nhạc nền: đặt file `assets/bgm.mp3` (không có thì nút nhạc tự ẩn).
4. Google Sheet: làm theo `google-sheet/README.md`, dán link `/exec` vào `rsvp.endpoint`.

Link mời đích danh: `…/ngoc_totnghiep/?to=Cô%20Lan`

Các file ảnh gốc (`*.png`, `school-yard.jpg`, `Gemini_Generated_Image_*.png`) ở thư mục này không được trang dùng tới — có thể xoá trước khi deploy cho nhẹ.
