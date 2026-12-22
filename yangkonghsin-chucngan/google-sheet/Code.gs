/**
 * Nhận "Xác nhận tham dự" từ thiệp cưới Cung Minh & Chúc Ngân và ghi vào Google Sheet này.
 * Cài đặt: xem google-sheet/README.md.
 */

const SHEET_NAME = "Xác nhận";
const HEADERS = ["Thời gian", "Họ và tên", "Tham dự", "Số người", "Khách mời của", "Lời chúc", "Tên trên link mời", "Giờ mời"];
const MAX_GUESTS = 10;

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const name = clean_(d.name, 60);
    if (!name) return json_({ ok: false, error: "missing name" });
    const yes = d.attend === "yes";
    sheet_().appendRow([
      new Date(),
      name,
      yes ? "Có" : "Không",
      yes ? Math.min(MAX_GUESTS, Math.max(1, parseInt(d.guests, 10) || 1)) : 0,
      clean_(d.guestOf, 30),
      clean_(d.message, 500),
      clean_(d.to, 60),
      clean_(d.gio, 5),
    ]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Mở link Web App trên trình duyệt để kiểm tra đã triển khai đúng. */
function doGet() {
  sheet_();
  return json_({ ok: true, message: "RSVP endpoint đang hoạt động" });
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sh;
}

// Chặn công thức (=, +, -, @) để khách không chèn được công thức vào Sheet
function clean_(v, max) {
  const s = String(v == null ? "" : v).trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
