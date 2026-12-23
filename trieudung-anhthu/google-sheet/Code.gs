/**
 * Nhận xác nhận tham dự từ thiệp cưới Triệu Dũng & Anh Thư và ghi vào Google Sheet này.
 * Cài đặt: xem google-sheet/README.md.
 */

const SHEET_NAME = "Xác nhận";
const HEADERS = ["Tên", "Lời chúc", "Tham dự", "Đi cùng", "Khách của"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const data = JSON.parse(e.postData.contents);
    const name = clean_(data.name, 60);
    if (!name) return json_({ ok: false, error: "missing name" });

    sheet_().appendRow([
      name,
      clean_(data.message, 1000),
      clean_(data.attend, 10),
      clean_(data.companions, 20),
      clean_(data.guestOf, 20),
    ]);
    return json_({ ok: true });
  } catch (error) {
    return json_({ ok: false, error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

/** Mở link Web App trên trình duyệt để kiểm tra đã triển khai đúng. */
function doGet() {
  sheet_();
  return json_({ ok: true });
}

function sheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

// Thêm dấu ' trước =, +, -, @ để khách không chèn được công thức vào Sheet.
function clean_(value, maxLength) {
  const text = String(value == null ? "" : value).trim().slice(0, maxLength);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
