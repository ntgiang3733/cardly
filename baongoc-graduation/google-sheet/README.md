# Gom "Xác nhận tham dự" và "Lưu bút" về Google Sheet

## Cài đặt (khoảng 5 phút, làm 1 lần)

1. Vào https://sheets.new tạo Google Sheet mới, đặt tên tuỳ ý (ví dụ "Khách mời lễ tốt nghiệp").
2. Trên Sheet: **Tiện ích mở rộng → Apps Script**. Xoá code mẫu, dán toàn bộ [`Code.gs`](Code.gs), bấm **Lưu**.
3. Bấm **Triển khai → Tùy chọn triển khai mới**, bấm ⚙️ chọn loại **Ứng dụng web**:
   - Thực thi với tư cách: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai** (bắt buộc, để khách không cần đăng nhập Google)
4. Bấm **Triển khai** → **Cấp quyền truy cập** → chọn tài khoản Google của bạn.
   Nếu hiện "Google chưa xác minh ứng dụng này": bấm **Nâng cao → Đi tới … (không an toàn)** → **Cho phép**.
   (Script do chính bạn tạo, chỉ ghi vào Sheet này.)
5. Chép **URL ứng dụng web** dạng `https://script.google.com/macros/s/…/exec`, dán vào `rsvp.endpoint` trong `js/config.js`:
   ```js
   rsvp: {
     endpoint: "https://script.google.com/macros/s/…/exec",
     ...
   ```
6. Kiểm tra: mở URL `/exec` trên trình duyệt thấy `{"ok":true,…}`. Sheet tự tạo 2 tab **Phản hồi** và **Thống kê**.
   Mở thiệp, gửi thử 1 xác nhận → dòng mới hiện trong tab **Phản hồi**.

## Dữ liệu trong Sheet

Tab **Phản hồi**, mỗi khách (mỗi điện thoại) 1 dòng:

`Thời gian | Họ và tên | Mối quan hệ | Tham dự | Số người | Lời chúc | Hiện lời chúc | Tên trên link mời | Số lần gửi | Mã thiết bị`

- Form **Xác nhận tham dự** ghi cột *Tham dự* (Có/Không) và *Số người* (tính cả khách).
- Form **Lưu bút** ghi cột *Lời chúc*. Gửi lưu bút không làm mất xác nhận đã gửi trước đó, và ngược lại.
- Khách gửi lại (đổi ý, sửa số người) thì cập nhật đúng dòng cũ; *Số lần gửi* tăng lên.
- *Tham dự* để trống = khách mới gửi lưu bút, chưa xác nhận.
- *Tên trên link mời* = tên trong link `?to=…` bạn gửi cho khách — để đối chiếu ai đã/chưa trả lời.
- Muốn ẩn một lời chúc khỏi trang thiệp: đổi ô **Hiện lời chúc** của dòng đó thành `Không`.

Tab **Thống kê** tự tính: tổng số người sẽ đến, số khách đến / không đến / chưa xác nhận, số lời chúc,
và số người đến theo nhóm (Thầy cô, Gia đình, Bạn bè, Khác).

## Khi sửa `Code.gs`

**Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản: Phiên bản mới → Triển khai** — giữ nguyên URL, không cần sửa `config.js`.

Sheet đã tạo bằng bản `Code.gs` cũ (chưa có cột *Số người*) vẫn dùng tiếp được: lần gửi đầu tiên sau khi cập nhật,
script tự thêm cột *Số người* vào cuối và vẽ lại tab **Thống kê**, dữ liệu cũ giữ nguyên.
