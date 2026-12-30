# Nhận xác nhận tham dự vào Google Sheet

1. Tạo một Google Sheet mới tại <https://sheets.new>.
2. Trong Sheet: **Tiện ích mở rộng → Apps Script**. Xoá hết code có sẵn, dán toàn bộ nội dung `Code.gs`, bấm **Lưu**.
3. **Triển khai → Tuỳ chọn triển khai mới → ⚙️ → Ứng dụng web**:
   - *Thực thi dưới danh nghĩa*: **Tôi**
   - *Người có quyền truy cập*: **Bất kỳ ai** (không phải "Bất kỳ ai có Tài khoản Google")
4. Bấm **Triển khai** và cấp quyền. Nếu Google cảnh báo ứng dụng chưa xác minh: **Nâng cao → Đi tới… → Cho phép**.
5. Chép URL kết thúc bằng `/exec`, dán vào `rsvp.endpoint` trong `js/config.js`.
6. Mở URL đó trên trình duyệt, thấy `"ok":true` là đúng. Gửi thử một phản hồi từ thiệp để kiểm tra.

Tab **Phản hồi** tự tạo ở lần gửi đầu tiên: `Thời gian | Tên | Tham dự | Lời nhắn`. Khách gửi lại thì thêm dòng mới.

Giờ ghi theo múi giờ của Sheet: **Tệp → Cài đặt → Múi giờ** chọn GMT+7.

Sửa `Code.gs` về sau: **Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản mới → Triển khai** để giữ nguyên URL.
Thêm ô vào `rsvp.fields` thì cũng phải thêm cột tương ứng trong `Code.gs`.
