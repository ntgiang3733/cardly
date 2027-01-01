# Nối thiệp với Google Sheet

Khách gửi form trên thiệp thì thông tin được ghi vào Google Sheet của bạn, mỗi lần gửi một dòng:

- Sheet **Xác nhận tham dự**: Thời gian, Họ và tên, Tham dự, Địa điểm, Số người, Khách của (nhà trai/nhà gái).
- Sheet **Lời chúc**: Thời gian, Tên, Lời chúc. Phần "Sổ lưu bút" trên thiệp đọc từ sheet này.

Thiệp nhà gái (`ngocthao-viethoang`) và thiệp nhà trai (`viethoang-ngocthao`) dùng chung một file Sheet,
nên lời chúc gửi từ thiệp nào cũng hiện ở cả hai.

## Cài đặt (làm 1 lần)

1. Vào https://sheets.new tạo một Google Sheet mới.
2. Chọn **Tiện ích mở rộng → Apps Script**, xoá code mẫu, dán toàn bộ file [`Code.gs`](Code.gs), bấm **Lưu**.
3. Bấm **Triển khai → Tùy chọn triển khai mới**, bấm bánh răng chọn **Ứng dụng web**:
   - **Thực thi với tư cách**: *Tôi*
   - **Người có quyền truy cập**: *Bất kỳ ai* (bắt buộc, nếu không khách sẽ không gửi được)
4. Bấm **Triển khai** và cấp quyền. Nếu hiện "Google chưa xác minh ứng dụng này" thì chọn
   *Nâng cao → Đi tới … (không an toàn)*; đây là script của chính bạn.
5. Chép **URL ứng dụng web** (`https://script.google.com/macros/s/…/exec`), dán vào `sheetEndpoint`
   trong `js/config.js`, rồi deploy lại thiệp.

**Kiểm tra:** mở URL `/exec` trên trình duyệt, thấy `{"ok":true,"wishes":[]}` là được.
Hai sheet tự tạo khi có khách gửi lần đầu.

## Lưu ý

- Lời chúc hiện trên thiệp ngay sau khi gửi. Muốn gỡ lời chúc nào thì xoá dòng đó trong sheet **Lời chúc**.
- Đừng đổi tên 2 sheet hoặc thứ tự cột.
- Sửa `Code.gs` xong phải vào **Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản mới → Triển khai**
  thì mới có hiệu lực. URL giữ nguyên.
