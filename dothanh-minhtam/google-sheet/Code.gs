/**
 * Nhận xác nhận tham dự và lời chúc từ thiệp, ghi vào 2 tab riêng của Google Sheet này;
 * trả danh sách lời chúc về cho thiệp hiển thị.
 * Cài đặt: xem README.md cùng thư mục.
 */
const TABS = {
  rsvp: { name: "Xác nhận tham dự", headers: ["Họ và tên", "Tham dự", "Số người"] },
  wish: { name: "Lời chúc", headers: ["Tên", "Lời chúc"] },
};
const MAX_WISHES = 100; // thiệp chỉ hiển thị chừng này lời chúc mới nhất

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const row = toRow_(JSON.parse(e.postData.contents));
    if (!row) return json_({ ok: false, error: "invalid data" });
    lock.waitLock(10000);
    sheet_(TABS[row.type]).appendRow(row.values);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Danh sách lời chúc, cũ trước mới sau. */
function doGet() {
  const sheet = SpreadsheetApp.getActive().getSheetByName(TABS.wish.name);
  const last = sheet ? sheet.getLastRow() : 1;
  if (last < 2) return json_({ ok: true, wishes: [] });
  const from = Math.max(2, last - MAX_WISHES + 1);
  const wishes = sheet
    .getRange(from, 1, last - from + 1, 2)
    .getDisplayValues()
    .map(([name, text]) => ({ name: unquote_(name), text: unquote_(text) }))
    .filter((w) => w.name && w.text);
  return json_({ ok: true, wishes });
}

/** Đổi dữ liệu thiệp gửi lên thành một dòng; trả null nếu thiếu thông tin. */
function toRow_(data) {
  const name = clean_(data.name, 60);
  if (!name) return null;
  if (data.type === "rsvp" && (data.attend === "yes" || data.attend === "no")) {
    return { type: "rsvp", values: [name, data.attend === "yes" ? "Có" : "Không", clean_(data.count, 5)] };
  }
  if (data.type === "wish") {
    const text = clean_(data.text, 300);
    return text ? { type: "wish", values: [name, text] } : null;
  }
  return null;
}

/** Lấy tab; chưa có thì tạo kèm dòng tiêu đề. */
function sheet_(tab) {
  const ss = SpreadsheetApp.getActive();
  let sheet = ss.getSheetByName(tab.name);
  if (!sheet) {
    sheet = ss.insertSheet(tab.name);
    sheet.appendRow(tab.headers);
    sheet.getRange(1, 1, 1, tab.headers.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Cắt khoảng trắng, giới hạn độ dài; thêm ' để Sheet giữ nguyên chữ, không hiểu thành công thức/ngày tháng. */
function clean_(value, max) {
  const text = String(value == null ? "" : value).trim().slice(0, max);
  return /^[=+\-@\d]/.test(text) ? "'" + text : text;
}

function unquote_(text) {
  return text.replace(/^'(?=[=+\-@\d])/, "").trim();
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
