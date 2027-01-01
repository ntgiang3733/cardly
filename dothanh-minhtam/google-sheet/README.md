# Nối thiệp với Google Sheet

1. Tạo một Google Sheet mới tại <https://sheets.new>.
2. Trong Sheet: **Tiện ích mở rộng → Apps Script**. Xoá hết code có sẵn, dán toàn bộ nội dung `Code.gs`, bấm **Lưu**.
3. **Triển khai → Tuỳ chọn triển khai mới → ⚙️ → Ứng dụng web**:
   - *Thực thi dưới danh nghĩa*: **Tôi**
   - *Người có quyền truy cập*: **Bất kỳ ai** (không phải "Bất kỳ ai có Tài khoản Google")
4. Bấm **Triển khai** và cấp quyền. Nếu Google cảnh báo ứng dụng chưa xác minh: **Nâng cao → Đi tới… → Cho phép**.
5. Chép URL kết thúc bằng `/exec`, dán vào `sheetEndpoint` trong `js/config.js`.
6. Mở URL đó trên trình duyệt, thấy `{"ok":true,"wishes":[]}` là đúng. Gửi thử từ thiệp để kiểm tra.

Hai tab tự tạo ở lần gửi đầu tiên, mỗi lần khách gửi là một dòng mới:

| Tab | Cột |
|---|---|
| **Xác nhận tham dự** | Họ và tên · Tham dự (Có/Không) · Số người |
| **Lời chúc** | Tên · Lời chúc |

- Thiệp hiển thị 100 lời chúc mới nhất trong tab **Lời chúc**. Xoá một dòng thì lời chúc đó cũng biến mất khỏi thiệp (khi khách mở lại trang).
- Không đổi tên tab và thứ tự cột.
- Sửa `Code.gs` về sau: **Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản mới → Triển khai** để giữ nguyên URL.
