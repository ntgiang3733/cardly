/**
 * Nhận "Xác nhận tham dự" và "Lưu bút" từ thiệp Yearbook Day của Minh Nguyệt, ghi vào Google Sheet này.
 * Cài đặt: xem google-sheet/README.md.
 *
 * Sheet "Phản hồi": mỗi khách (mỗi điện thoại/trình duyệt) 1 dòng: Tham dự, Số người, Lời chúc…
 *   Gửi lại (sửa xác nhận) thì cập nhật đúng dòng cũ: mã thiết bị của khách được gắn ẩn vào dòng
 *   (developer metadata — không hiện thành cột). Xoá dòng thì mã đó cũng mất theo.
 *   (vẫn nhận type "attend"/"wish" để chỉ cập nhật một phần, nếu sau này tách form)
 * Cột "Hiện lời chúc": đổi thành "Không" để ẩn một lời chúc khỏi trang thiệp.
 */

const SHEET_DATA = "Phản hồi";
const HEADERS = ["Thời gian", "Họ và tên", "Mối quan hệ", "Tham dự", "Số người", "Lời chúc", "Hiện lời chúc"];
const MAX_GUESTS = 10; // giữ giống rsvp.maxGuests trong js/config.js
const DEVICE_KEY = "device";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const { sheet, col } = setup_();

    const name = clean_(d.name, 60);
    if (!name) return json_({ ok: false, error: "missing name" });
    const type = d.type === "attend" || d.type === "wish" ? d.type : "both";
    const deviceId = clean_(d.deviceId, 64);

    const vals = {
      "Thời gian": new Date(),
      "Họ và tên": name,
      "Mối quan hệ": clean_(d.relation, 30),
    };
    if (type !== "wish") {
      const yes = d.attend === "yes";
      vals["Tham dự"] = yes ? "Có" : "Không";
      vals["Số người"] = yes ? Math.min(MAX_GUESTS, Math.max(1, parseInt(d.guests, 10) || 1)) : 0;
    }
    if (type !== "attend") vals["Lời chúc"] = clean_(d.wish, 500);

    const width = sheet.getLastColumn();
    const at = deviceId ? findRow_(sheet, deviceId) : -1;

    if (at > 0) {
      const row = sheet.getRange(at, 1, 1, width).getValues()[0];
      Object.keys(vals).forEach((k) => { row[col[k] - 1] = vals[k]; });
      if (!row[col["Hiện lời chúc"] - 1]) row[col["Hiện lời chúc"] - 1] = "Có";
      sheet.getRange(at, 1, 1, width).setValues([row]);
    } else {
      const row = new Array(width).fill("");
      Object.keys(vals).forEach((k) => { row[col[k] - 1] = vals[k]; });
      row[col["Hiện lời chúc"] - 1] = "Có";
      sheet.appendRow(row);
      if (deviceId) sheet.getRange(`${sheet.getLastRow()}:${sheet.getLastRow()}`).addDeveloperMetadata(DEVICE_KEY, deviceId);
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** GET …/exec?action=wishes → danh sách lời chúc (mới nhất trước) để hiện trên thiệp.
 *  GET …/exec → kiểm tra đã triển khai đúng. */
function doGet(e) {
  const { sheet, col } = setup_();
  if (e && e.parameter && e.parameter.action === "wishes") {
    const last = sheet.getLastRow();
    if (last < 2) return json_({ ok: true, wishes: [] });
    const rows = sheet.getRange(2, 1, last - 1, sheet.getLastColumn()).getValues();
    const v = (r, k) => r[col[k] - 1];
    const wishes = rows
      .filter((r) => v(r, "Lời chúc") && v(r, "Hiện lời chúc") !== "Không")
      .sort((a, b) => v(b, "Thời gian") - v(a, "Thời gian"))
      .slice(0, 50)
      .map((r) => ({ name: v(r, "Họ và tên"), relation: v(r, "Mối quan hệ"), wish: v(r, "Lời chúc") }));
    return json_({ ok: true, wishes });
  }
  return json_({ ok: true, message: "RSVP endpoint đang hoạt động" });
}

/** Dòng (≥2) đã gắn mã thiết bị này, hoặc -1. */
function findRow_(sheet, deviceId) {
  const found = sheet.createDeveloperMetadataFinder().withKey(DEVICE_KEY).withValue(deviceId).find();
  for (const m of found) {
    const r = m.getLocation().getRow();
    if (r && r.getRow() > 1) return r.getRow();
  }
  return -1;
}

/** Tạo/cập nhật sheet; trả về sheet dữ liệu và vị trí cột theo tên tiêu đề. */
function setup_() {
  const ss = SpreadsheetApp.getActive();
  let data = ss.getSheetByName(SHEET_DATA);
  if (!data) {
    data = ss.insertSheet(SHEET_DATA, 0);
    ss.getSheets().forEach((s) => { if (s.getName() !== SHEET_DATA && s.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s); });
  }

  // Thêm cột còn thiếu vào cuối
  const width = Math.max(data.getLastColumn(), 1);
  const have = data.getRange(1, 1, 1, width).getValues()[0].map(String);
  const missing = HEADERS.filter((h) => have.indexOf(h) < 0);
  if (missing.length) {
    const start = have.filter(Boolean).length ? data.getLastColumn() + 1 : 1;
    data.getRange(1, start, 1, missing.length).setValues([missing]);
    data.getRange(1, 1, 1, data.getLastColumn()).setFontWeight("bold").setBackground("#536f86").setFontColor("#ffffff");
    data.setFrozenRows(1);
  }
  const headers = data.getRange(1, 1, 1, data.getLastColumn()).getValues()[0].map(String);
  const col = {};
  headers.forEach((h, i) => { if (h && !col[h]) col[h] = i + 1; });

  if (missing.length) {
    const letter = (k) => colLetter_(col[k]);
    data.getRange(`${letter("Thời gian")}:${letter("Thời gian")}`).setNumberFormat("dd/MM/yyyy HH:mm");
    data.setColumnWidth(col["Họ và tên"], 180);
    data.setColumnWidth(col["Lời chúc"], 360);
    data.getRange(`${letter("Lời chúc")}:${letter("Lời chúc")}`).setWrap(true);
    data.getRange(`${letter("Hiện lời chúc")}2:${letter("Hiện lời chúc")}`).setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(["Có", "Không"], true).build());
  }
  return { sheet: data, col };
}

function colLetter_(n) {
  let s = "";
  for (; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
}

/** Cắt độ dài, bỏ ký tự đầu =,+,-,@ để Sheet không hiểu nhầm thành công thức. */
function clean_(v, max) {
  return String(v == null ? "" : v).trim().slice(0, max).replace(/^[=+\-@]+/, "");
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
