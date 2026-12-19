# Gom "Xác nhận tham dự & Lưu bút" về Google Sheet

Chưa cài phần này (`rsvp.endpoint` trong `js/config.js` để trống) thì khách vẫn gửi được,
nhưng dữ liệu **chỉ nằm trên điện thoại của khách**, bạn không nhận được gì.

## Cài đặt (khoảng 5 phút, làm 1 lần)

1. Vào https://sheets.new tạo Google Sheet mới, đặt tên tuỳ ý (ví dụ "Yearbook Day – Minh Nguyệt").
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
6. Kiểm tra: mở URL `/exec` trên trình duyệt thấy `{"ok":true,…}`. Sheet tự tạo tab **Phản hồi**.
   Mở thiệp, gửi thử 1 xác nhận → dòng mới hiện trong tab **Phản hồi**, lưu bút hiện trên bảng "Lưu bút" của thiệp.
   Gửi thử xong thì xoá dòng đó trong Sheet là lưu bút thử biến khỏi thiệp
   (riêng máy bạn vẫn còn thấy, vì trình duyệt nhớ bản mình đã gửi).

## Dữ liệu trong Sheet

Tab **Phản hồi**, mỗi khách (mỗi điện thoại) 1 dòng:

`Thời gian | Họ và tên | Mối quan hệ | Tham dự | Số người | Lời chúc | Hiện lời chúc`

- Form gộp **Xác nhận tham dự + Lưu bút**: *Tham dự* (Có/Không), *Số người* (tính cả khách, tối đa 10), *Lời chúc* = lưu bút (không bắt buộc).
- Khách bấm **Sửa lại xác nhận** rồi gửi lại (đổi ý, sửa số người, sửa lưu bút) thì cập nhật đúng dòng cũ.
  Thiệp nhận ra khách nhờ một mã thiết bị ngẫu nhiên, gắn **ẩn** vào dòng (developer metadata, không hiện thành cột).
  Khách gửi từ điện thoại khác sẽ thành dòng mới. Xoá dòng thì mã ẩn cũng mất theo.
- Muốn ẩn một lưu bút khỏi trang thiệp: đổi ô **Hiện lời chúc** của dòng đó thành `Không`.
- Trang thiệp chỉ đọc được *Họ và tên, Mối quan hệ, Lời chúc* (để hiện bảng Lưu bút); *Tham dự, Số người* chỉ bạn thấy trong Sheet.

Đổi số người đi cùng tối đa: sửa **cả hai** chỗ cho giống nhau — `rsvp.maxGuests` trong `js/config.js` và `MAX_GUESTS` trong `Code.gs`.

## Khi sửa `Code.gs`

**Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản: Phiên bản mới → Triển khai** — giữ nguyên URL, không cần sửa `config.js`.
