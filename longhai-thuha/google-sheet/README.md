# Gom "Xác nhận tham dự" và "Lưu bút" về Google Sheet

Khi khách bấm **Gửi** trong form xác nhận tham dự, hoặc **Gửi lời chúc** trong sổ lưu bút, dữ liệu được ghi vào Google Sheet của bạn.
File Sheet có đúng 2 sheet:

- **Xác nhận tham dự**: mỗi khách một dòng. Bên phải có ô **Thống kê** tự tính tổng số phản hồi và tổng số người tham dự.
- **Lưu bút**: mỗi lời chúc một dòng.

## Cài đặt (khoảng 5 phút, làm 1 lần)

1. Vào https://sheets.new tạo một Google Sheet mới, đặt tên ví dụ `Khách mời Long Hải & Thu Hà`.
2. Trên menu chọn **Tiện ích mở rộng → Apps Script** (Extensions → Apps Script).
3. Xoá hết code mẫu, dán toàn bộ nội dung file [`Code.gs`](Code.gs), bấm biểu tượng **Lưu**.
4. Bấm **Triển khai → Tùy chọn triển khai mới** (Deploy → New deployment):
   - Bấm bánh răng cạnh "Chọn loại" → **Ứng dụng web** (Web app)
   - **Thực thi với tư cách**: *Tôi* (Me)
   - **Người có quyền truy cập**: *Bất kỳ ai* (Anyone) ← bắt buộc, nếu không khách sẽ không gửi được
   - Bấm **Triển khai**, cấp quyền cho tài khoản Google của bạn
     (nếu hiện "Google chưa xác minh ứng dụng này" → *Nâng cao* → *Đi tới … (không an toàn)*: đây là script của chính bạn).
5. Chép **URL ứng dụng web** (dạng `https://script.google.com/macros/s/…/exec`).
6. Mở `js/config.js`, dán vào:
   ```js
   sheet: {
     endpoint: 'https://script.google.com/macros/s/…/exec',
   },
   ```
7. Deploy lại thiệp.

**Kiểm tra:** mở URL `/exec` trên trình duyệt. Nếu thấy `{"ok":true,...}` và file Sheet có 2 sheet
**Xác nhận tham dự** và **Lưu bút** là đã thông. Sau đó vào thiệp gửi thử một xác nhận và một lời chúc.

## Dữ liệu trong Sheet

Sheet **Xác nhận tham dự**:

| Thời gian | Họ và tên | Tham dự | Số người | Tên trên link mời | Số lần gửi | Mã thiết bị |
|---|---|---|---|---|---|---|

- *Tên trên link mời*: tên lấy từ `?guest=` của link, giúp đối chiếu khi khách gõ tên khác.
- Khách gửi lại trên cùng điện thoại thì dòng cũ được cập nhật (cột *Số lần gửi* tăng), không bị trùng.
- Ô **Thống kê** (cột I–J): tổng phản hồi, số sẽ tham dự / không tham dự, **tổng số người tham dự**.

Sheet **Lưu bút**:

| Thời gian | Tên | Lời chúc | Tên trên link mời | Mã thiết bị |
|---|---|---|---|---|

## Tải về file Excel

Trong Google Sheet chọn **Tệp → Tải xuống → Microsoft Excel (.xlsx)**. File tải về gồm cả 2 sheet.

## Sửa Code.gs sau này

Sửa xong phải vào **Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản: Phiên bản mới → Triển khai**
thì thay đổi mới có hiệu lực. Làm cách này URL `/exec` giữ nguyên, không cần sửa config.
