# Gom "Xác nhận tham dự & Lưu bút" về Google Sheet

1. Vào https://sheets.new tạo Google Sheet mới.
2. **Tiện ích mở rộng → Apps Script**, xoá code mẫu, dán toàn bộ [`Code.gs`](Code.gs), bấm **Lưu**.
3. **Triển khai → Tùy chọn triển khai mới** → loại **Ứng dụng web**:
   - Thực thi với tư cách: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai** (bắt buộc)
4. Chép URL dạng `https://script.google.com/macros/s/…/exec`, dán vào `rsvp.endpoint` trong `js/config.js`.
5. Kiểm tra: mở URL `/exec` thấy `{"ok":true,…}`; mở `/exec?action=wishes` thấy danh sách lời chúc.

Tab **Phản hồi**: `Thời gian | Họ và tên | Mối quan hệ | Tham dự | Lời chúc | Hiện lời chúc | Tên trên link mời | Số lần gửi | Mã thiết bị`

- Muốn ẩn một lời chúc khỏi trang thiệp: đổi ô **Hiện lời chúc** của dòng đó thành `Không`.
- Sửa `Code.gs` xong: **Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản mới → Triển khai** (giữ nguyên URL).
