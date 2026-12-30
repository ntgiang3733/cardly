/**
 * Nhận form "Xác nhận tham dự" từ thiệp và ghi vào Google Sheet này, mỗi lần gửi một dòng.
 * Cài đặt: xem README.md cùng thư mục.
 */
const SHEET_NAME = "Phản hồi";
const HEADERS = ["Thời gian", "Tên", "Tham dự", "Lời nhắn"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const data = JSON.parse(e.postData.contents);
    const name = clean_(data.name, 200);
    if (!name || (data.attend !== "yes" && data.attend !== "no")) {
      return json_({ ok: false, error: "invalid data" });
    }
    sheet_().appendRow([new Date(), name, data.attend === "yes" ? "Có" : "Không", clean_(data.message, 1000)]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Mở link /exec trên trình duyệt để kiểm tra đã triển khai đúng. */
function doGet() {
  return json_({ ok: true, message: "RSVP endpoint đang hoạt động" });
}

/** Lấy tab dữ liệu; chưa có thì tạo kèm dòng tiêu đề. */
function sheet_() {
  const ss = SpreadsheetApp.getActive();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME, 0);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.getRange("A:A").setNumberFormat("dd/MM/yyyy HH:mm:ss");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Cắt khoảng trắng, giới hạn độ dài; thêm ' để Sheet không hiểu nội dung khách gõ là công thức. */
function clean_(value, max) {
  const text = String(value == null ? "" : value).trim().slice(0, max);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
