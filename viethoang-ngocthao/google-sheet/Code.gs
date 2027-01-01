/**
 * Nhận xác nhận tham dự và lời chúc từ thiệp, ghi vào 2 sheet riêng của file này;
 * trả danh sách lời chúc về cho thiệp hiển thị.
 * Cài đặt: xem README.md cùng thư mục.
 */
const TABS = {
  rsvp: { name: "Xác nhận tham dự", headers: ["Thời gian", "Họ và tên", "Tham dự", "Địa điểm", "Số người", "Khách của"] },
  wish: { name: "Lời chúc", headers: ["Thời gian", "Tên", "Lời chúc"] },
};
const PLACES = {
  hotel: "Khách sạn DIC Star",
  groomHome: "Tư gia nhà trai",
  both: "Cả hai nơi",
};
const SIDES = { bride: "Nhà gái", groom: "Nhà trai" };
const MAX_WISHES = 200; // thiệp chỉ hiển thị chừng này lời chúc mới nhất
const TIME_ZONE = "Asia/Ho_Chi_Minh";

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const row = toRow_(JSON.parse(e.postData.contents));
    if (!row) return json_({ ok: false, error: "invalid data" });
    lock.waitLock(10000); // nhiều khách gửi cùng lúc thì xếp hàng
    sheet_(TABS[row.type]).appendRow([new Date()].concat(row.values));
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Danh sách lời chúc, mới nhất trước. */
function doGet() {
  const sheet = SpreadsheetApp.getActive().getSheetByName(TABS.wish.name);
  const last = sheet ? sheet.getLastRow() : 1;
  if (last < 2) return json_({ ok: true, wishes: [] });
  const from = Math.max(2, last - MAX_WISHES + 1);
  const wishes = sheet
    .getRange(from, 1, last - from + 1, 3)
    .getValues()
    .map(([time, name, message]) => ({ date: date_(time), name: unquote_(name), message: unquote_(message) }))
    .filter((wish) => wish.name && wish.message)
    .reverse();
  return json_({ ok: true, wishes });
}

/** Chạy tay 1 lần (không bắt buộc) để tạo sẵn 2 sheet trước khi có khách gửi. */
function setup() {
  sheet_(TABS.rsvp);
  sheet_(TABS.wish);
}

/** Đổi dữ liệu thiệp gửi lên thành một dòng; trả null nếu thiếu thông tin. */
function toRow_(data) {
  const name = clean_(data.name, 60);
  if (!name) return null;
  const side = SIDES[data.side] || "";
  if (data.type === "rsvp" && data.attend === "no") {
    return { type: "rsvp", values: [name, "Không", "", "", side] };
  }
  if (data.type === "rsvp" && data.attend === "yes") {
    const guests = Math.min(20, Math.max(1, Math.floor(Number(data.guests)) || 1));
    return { type: "rsvp", values: [name, "Có", PLACES[data.place] || "", guests, side] };
  }
  if (data.type === "wish") {
    const message = clean_(data.message, 500);
    return message ? { type: "wish", values: [name, message] } : null;
  }
  return null;
}

/** Lấy sheet, tạo mới nếu chưa có. Dòng tiêu đề luôn được ghi lại để sheet cũ cũng có các cột mới thêm. */
function sheet_(tab) {
  const ss = SpreadsheetApp.getActive();
  let sheet = ss.getSheetByName(tab.name);
  if (!sheet) {
    sheet = ss.insertSheet(tab.name);
    sheet.setFrozenRows(1);
    sheet.getRange("A2:A").setNumberFormat("dd/MM/yyyy HH:mm");
  }
  sheet.getRange(1, 1, 1, tab.headers.length).setValues([tab.headers]).setFontWeight("bold");
  return sheet;
}

function date_(value) {
  return value instanceof Date ? Utilities.formatDate(value, TIME_ZONE, "dd.MM.yyyy") : String(value);
}

/** Cắt khoảng trắng, giới hạn độ dài; thêm ' để Sheet giữ nguyên chữ, không hiểu thành công thức/ngày tháng. */
function clean_(value, max) {
  const text = String(value == null ? "" : value).trim().slice(0, max);
  return /^[=+\-@\d]/.test(text) ? "'" + text : text;
}

function unquote_(value) {
  return String(value).replace(/^'(?=[=+\-@\d])/, "").trim();
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
