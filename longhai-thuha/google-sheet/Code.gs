/**
 * Nhận "Xác nhận tham dự" và "Lưu bút" từ thiệp cưới Long Hải & Thu Hà, ghi vào Google Sheet này.
 *
 * Cài đặt (làm 1 lần) — xem chi tiết trong google-sheet/README.md:
 *   1. Tạo Google Sheet mới → Tiện ích mở rộng (Extensions) → Apps Script.
 *   2. Xoá code mẫu, dán toàn bộ file này vào, bấm Lưu.
 *   3. Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment) → loại "Ứng dụng web" (Web app):
 *        - Thực thi với tư cách (Execute as): Tôi (Me)
 *        - Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 *   4. Chép "URL ứng dụng web" (…/exec) dán vào sheet.endpoint trong js/config.js.
 *
 * File Sheet có đúng 2 sheet:
 *   - "Xác nhận tham dự": mỗi khách (mỗi điện thoại/trình duyệt) 1 dòng; gửi lại thì cập nhật dòng cũ.
 *     Bên phải có ô thống kê (tổng phản hồi, tổng số người tham dự) tự tính bằng công thức.
 *   - "Lưu bút": mỗi lời chúc 1 dòng.
 */

const SHEET_RSVP = "Xác nhận tham dự";
const RSVP_HEADERS = ["Thời gian", "Họ và tên", "Tham dự", "Số người", "Tên trên link mời", "Số lần gửi", "Mã thiết bị"];
const COL_DEVICE = RSVP_HEADERS.length; // cột "Mã thiết bị" (cột G)

const SHEET_WISHES = "Lưu bút";
const WISH_HEADERS = ["Thời gian", "Tên", "Lời chúc", "Tên trên link mời", "Mã thiết bị"];

const HEADER_BG = "#3a5a2c"; // màu chủ đạo của thiệp

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // nhiều khách gửi cùng lúc thì xếp hàng, không ghi đè nhau
  try {
    const d = JSON.parse(e.postData.contents);
    setup();
    return d.type === "wish" ? saveWish_(d) : saveRsvp_(d);
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Mở link /exec trên trình duyệt sẽ thấy dòng này — dùng để kiểm tra đã triển khai đúng. */
function doGet() {
  setup();
  return json_({ ok: true, message: "Endpoint thiệp cưới đang hoạt động" });
}

/** Xác nhận tham dự: cùng thiết bị gửi lại → sửa dòng cũ thay vì thêm dòng mới. */
function saveRsvp_(d) {
  const sheet = SpreadsheetApp.getActive().getSheetByName(SHEET_RSVP);
  const attend = d.attending === "yes";
  const row = [
    new Date(),
    clean_(d.name, 100),
    attend ? "Có" : "Không",
    attend ? Math.max(1, Math.min(10, Number(d.guests) || 1)) : 0,
    clean_(d.invitedAs, 100),
    1,
    clean_(d.deviceId, 64),
  ];
  if (!row[1]) return json_({ ok: false, error: "missing name" });

  const last = sheet.getLastRow();
  let at = -1;
  if (row[6] && last > 1) {
    const ids = sheet.getRange(2, COL_DEVICE, last - 1, 1).getValues();
    const i = ids.findIndex((r) => r[0] === row[6]);
    if (i >= 0) at = i + 2;
  }
  if (at > 0) {
    row[5] = (Number(sheet.getRange(at, 6).getValue()) || 1) + 1;
    sheet.getRange(at, 1, 1, row.length).setValues([row]);
  } else {
    sheet.getRange(nextRow_(sheet), 1, 1, row.length).setValues([row]);
  }
  return json_({ ok: true });
}

/** Lưu bút: mỗi lần gửi là một dòng mới. */
function saveWish_(d) {
  const sheet = SpreadsheetApp.getActive().getSheetByName(SHEET_WISHES);
  const row = [new Date(), clean_(d.name, 100), clean_(d.message, 2000), clean_(d.invitedAs, 100), clean_(d.deviceId, 64)];
  if (!row[1] || !row[2]) return json_({ ok: false, error: "missing name or message" });
  sheet.appendRow(row);
  return json_({ ok: true });
}

/**
 * Tạo 2 sheet + tiêu đề + ô thống kê nếu chưa có, xoá sheet trống mặc định ("Trang tính1"/"Sheet1").
 * Có thể chạy tay từ trình soạn Apps Script (chọn hàm setup → Chạy) để tạo sẵn trước.
 */
function setup() {
  const ss = SpreadsheetApp.getActive();

  let rsvp = ss.getSheetByName(SHEET_RSVP);
  if (!rsvp) {
    rsvp = ss.insertSheet(SHEET_RSVP, 0);
    styleHeader_(rsvp, RSVP_HEADERS);
    rsvp.setColumnWidth(2, 200);
    rsvp.setColumnWidth(5, 180);
    rsvp.setColumnWidth(7, 120);

    rsvp.getRange("I1:J1").setValues([["Thống kê", ""]]).setFontWeight("bold").setBackground(HEADER_BG).setFontColor("#ffffff");
    rsvp.getRange("I2:I5").setValues([["Tổng số phản hồi"], ["Sẽ tham dự"], ["Không tham dự"], ["TỔNG SỐ NGƯỜI THAM DỰ"]]);
    rsvp.getRange("I5:J5").setFontWeight("bold").setBackground("#e9eedd");
    rsvp.setColumnWidth(8, 24);
    rsvp.setColumnWidth(9, 200);
  }

  writeStatsFormulas_(rsvp);

  let wishes = ss.getSheetByName(SHEET_WISHES);
  if (!wishes) {
    wishes = ss.insertSheet(SHEET_WISHES, 1);
    styleHeader_(wishes, WISH_HEADERS);
    wishes.setColumnWidth(2, 180);
    wishes.setColumnWidth(3, 460);
    wishes.setColumnWidth(4, 180);
    wishes.getRange("C:C").setWrap(true);
  }

  // Xoá sheet mặc định còn trống cho file chỉ còn đúng 2 sheet
  ss.getSheets().forEach((s) => {
    const name = s.getName();
    if (name !== SHEET_RSVP && name !== SHEET_WISHES && s.getLastRow() === 0) ss.deleteSheet(s);
  });
}

/**
 * Công thức ô thống kê (J2:J5). Ghi lại mỗi lần setup() chạy, nên Sheet đã tạo trước đó cũng được sửa.
 *
 * Chỉ dùng hàm 1 tham số (không có dấu phân cách): Sheet để ngôn ngữ Việt Nam dùng ";" thay cho ","
 * nên công thức kiểu COUNTIF(C2:C,"Có") bị lỗi #ERROR!. SUMPRODUCT(1 tham số) chạy được với mọi ngôn ngữ.
 */
function writeStatsFormulas_(sheet) {
  sheet.getRange("J2:J5").setFormulas([
    ["=COUNTA(B2:B)"],
    ['=SUMPRODUCT((C2:C="Có")*1)'],
    ['=SUMPRODUCT((C2:C="Không")*1)'],
    ['=SUMPRODUCT((C2:C="Có")*D2:D)'],
  ]);
}

function styleHeader_(sheet, headers) {
  sheet.getRange(1, 1, 1, headers.length).setValues([headers])
    .setFontWeight("bold").setBackground(HEADER_BG).setFontColor("#ffffff");
  sheet.setFrozenRows(1);
  sheet.getRange("A:A").setNumberFormat("dd/MM/yyyy HH:mm");
}

/** Dòng trống tiếp theo theo cột A (không dùng getLastRow vì ô thống kê ở cột I:J làm sai số dòng). */
function nextRow_(sheet) {
  const col = sheet.getRange("A:A").getValues();
  let n = col.length;
  while (n > 0 && col[n - 1][0] === "") n--;
  return n + 1;
}

/** Cắt độ dài, bỏ ký tự đầu =,+,-,@ để Sheet không hiểu nhầm thành công thức. */
function clean_(v, max) {
  return String(v == null ? "" : v).trim().slice(0, max).replace(/^[=+\-@]+/, "");
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
