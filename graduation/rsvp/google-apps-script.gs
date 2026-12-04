/**
 * Nhận xác nhận tham dự từ thiệp và ghi vào Google Sheet.
 *
 * Cài đặt (khoảng 3 phút):
 *  1. Tạo một Google Sheet mới (vd "Khách dự lễ tốt nghiệp").
 *  2. Menu Tiện ích mở rộng → Apps Script. Xoá code mẫu, dán toàn bộ file này vào, bấm Lưu.
 *  3. Bấm Triển khai → Tuỳ chọn triển khai mới → biểu tượng bánh răng → Ứng dụng web.
 *       - Thực thi với tư cách: Tôi
 *       - Người có quyền truy cập: Bất kỳ ai
 *     Bấm Triển khai, cấp quyền cho tài khoản Google của bạn.
 *  4. Sao chép "URL ứng dụng web" (dạng https://script.google.com/macros/s/.../exec)
 *     và dán vào rsvpEndpoint trong graduation/script.js.
 *
 * Mỗi lần khách gửi sẽ thêm một dòng vào trang tính "RSVP".
 * Nếu sửa file này, cần Triển khai → Quản lý triển khai → sửa → Phiên bản mới thì mới có hiệu lực.
 */
const SHEET_NAME = 'RSVP';
const HEADER = ['Thời gian', 'Tên', 'Tham dự', 'Số người đi cùng', 'Tổng số người', 'Lời nhắn', 'Tên trên link mời'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADER);
      sh.getRange(1, 1, 1, HEADER.length).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    const yes = d.attend === 'yes';
    const extra = yes ? Math.max(0, Math.min(10, Number(d.guests) || 0)) : 0;
    sh.appendRow([new Date(), clean(d.name), yes ? 'Có' : 'Không', extra, yes ? 1 + extra : 0, clean(d.note), clean(d.invitee)]);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

// Cắt độ dài và chặn chuỗi bị hiểu nhầm thành công thức (=, +, -, @).
function clean(v) {
  v = String(v || '').slice(0, 300);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
