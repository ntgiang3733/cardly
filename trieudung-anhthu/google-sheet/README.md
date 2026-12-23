# Nhận xác nhận tham dự vào Google Sheet

1. Tạo một Google Sheet mới → **Tiện ích mở rộng → Apps Script**.
2. Xoá code mẫu, dán toàn bộ [Code.gs](Code.gs) → **Lưu**.
3. **Triển khai → Tùy chọn triển khai mới** → loại **Ứng dụng web**:
   - Thực thi dưới dạng: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai**
4. Cấp quyền khi được hỏi, sao chép **URL ứng dụng web** (dạng `https://script.google.com/macros/s/…/exec`).
5. Dán URL đó vào `ENDPOINT` ở đầu file [js/rsvp.js](../js/rsvp.js).

Kiểm tra: mở URL trên trình duyệt, thấy `"ok":true` là được. Mỗi lần khách bấm **Gửi lời nhắn** sẽ thêm một dòng vào trang tính **Xác nhận**, gồm: Tên, Lời chúc, Tham dự, Đi cùng, Khách của.

Sửa Code.gs xong phải vào **Quản lý các lần triển khai → sửa → Phiên bản mới**, nếu không link cũ vẫn chạy code cũ.
