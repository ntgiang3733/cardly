# Gom "Xác nhận tham dự" và "Lời chúc" về Google Sheet

Mỗi lần khách bấm **Gửi xác nhận** trên thiệp, một dòng sẽ được ghi vào Google Sheet của bạn.
Sheet **Thống kê** tự tính tổng số phản hồi và tổng số người tham dự.
Lời chúc khách viết trong sổ lưu bút được ghi vào tab **Lời chúc** (tab tự tạo khi có lời chúc đầu tiên).

## Cài đặt (khoảng 5 phút, làm 1 lần)

1. Vào https://sheets.new tạo một Google Sheet mới, đặt tên ví dụ `Khách mời Minh Quân & Thu Hà`.
2. Trên menu chọn **Tiện ích mở rộng → Apps Script** (Extensions → Apps Script).
3. Xoá hết code mẫu, dán toàn bộ nội dung file [`Code.gs`](Code.gs), bấm biểu tượng **Lưu**.
4. Bấm **Triển khai → Tùy chọn triển khai mới** (Deploy → New deployment):
   - Bấm bánh răng cạnh "Chọn loại" → **Ứng dụng web** (Web app)
   - **Thực thi với tư cách**: *Tôi* (Me)
   - **Người có quyền truy cập**: *Bất kỳ ai* (Anyone) ← bắt buộc, nếu không khách sẽ không gửi được
   - Bấm **Triển khai**, cấp quyền cho tài khoản Google của bạn
     (nếu hiện "Google chưa xác minh ứng dụng này" → *Nâng cao* → *Đi tới … (không an toàn)* — đây là script của chính bạn).
5. Chép **URL ứng dụng web** (dạng `https://script.google.com/macros/s/…/exec`).
6. Mở `js/config.js`, dán vào:
   ```js
   rsvp: {
     ...
     endpoint: "https://script.google.com/macros/s/…/exec",
   },
   ```
7. Deploy lại thiệp lên Vercel.

**Kiểm tra:** mở URL `/exec` trên trình duyệt, thấy `{"ok":true,...}` và Sheet có thêm 2 tab
**Phản hồi** và **Thống kê** là đã thông. Sau đó vào thiệp gửi thử một xác nhận.

## Dữ liệu trong Sheet

Tab **Phản hồi** — mỗi khách một dòng:

| Thời gian | Họ và tên | Tham dự | Số người | Tên trên link mời | Số lần gửi | Mã thiết bị |
|---|---|---|---|---|---|---|

- *Tên trên link mời*: tên lấy từ `?to=` của link, giúp đối chiếu khi khách gõ tên khác.
- Khách gửi lại trên cùng điện thoại → dòng cũ được cập nhật (cột *Số lần gửi* tăng), không bị trùng.

Tab **Thống kê**: tổng phản hồi, số phản hồi tham dự / không tham dự, **tổng số người tham dự**.

## Tải về file Excel

Trong Google Sheet chọn **Tệp → Tải xuống → Microsoft Excel (.xlsx)** (File → Download → Microsoft Excel).
Mỗi lần tải là bản mới nhất, gồm cả 2 tab **Phản hồi** và **Thống kê**.

## Sửa Code.gs sau này

Sửa xong phải **Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản: Phiên bản mới → Triển khai**
thì mới có hiệu lực. Làm cách này URL `/exec` giữ nguyên, không cần sửa config.
