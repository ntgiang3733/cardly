/**
 * Nhận "Xác nhận tham dự" từ thiệp cưới và ghi vào Google Sheet này.
 *
 * Cài đặt (làm 1 lần) — xem chi tiết trong google-sheet/README.md:
 *   1. Tạo Google Sheet mới → Tiện ích mở rộng (Extensions) → Apps Script.
 *   2. Xoá code mẫu, dán toàn bộ file này vào, bấm Lưu.
 *   3. Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment) → loại "Ứng dụng web" (Web app):
 *        - Thực thi với tư cách (Execute as): Tôi (Me)
 *        - Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 *   4. Chép "URL ứng dụng web" (…/exec) dán vào rsvp.endpoint trong js/config.js.
 *
 * Sheet "Phản hồi": mỗi khách (mỗi điện thoại/trình duyệt) là 1 dòng; khách gửi lại thì cập nhật dòng cũ.
 * Sheet "Thống kê": tổng số phản hồi, số người tham dự... tự cập nhật bằng công thức.
 * Sheet "Lời chúc": lời chúc khách gửi từ sổ lưu bút (gửi kèm type: "wish").
 */

const SHEET_DATA = "Phản hồi";
const SHEET_STATS = "Thống kê";
const HEADERS = ["Thời gian", "Họ và tên", "Tham dự", "Số người", "Tên trên link mời", "Số lần gửi", "Mã thiết bị"];
const COL_DEVICE = HEADERS.length; // cột "Mã thiết bị" (cột cuối)
const SHEET_WISHES = "Lời chúc";
const WISH_HEADERS = ["Thời gian", "Tên", "Lời chúc", "Tên trên link mời", "Mã thiết bị"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // nhiều khách gửi cùng lúc thì xếp hàng, không ghi đè nhau
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.type === "wish") return saveWish_(d);
    const attend = d.attend === "yes";
    const sheet = setup_();

    const row = [
      new Date(),
      clean_(d.name, 60),
      attend ? "Có" : "Không",
      attend ? Math.max(1, Math.min(20, Number(d.count) || 1)) : 0,
      clean_(d.invitedAs, 80),
      1,
      clean_(d.deviceId, 64),
    ];
    if (!row[1]) return json_({ ok: false, error: "missing name" });

    // Cùng thiết bị gửi lại → sửa dòng cũ thay vì thêm dòng mới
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
      sheet.appendRow(row);
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Lời chúc trong sổ lưu bút: mỗi lần gửi là một dòng mới. */
function saveWish_(d) {
  const ss = SpreadsheetApp.getActive();
  let sheet = ss.getSheetByName(SHEET_WISHES);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_WISHES);
    sheet.getRange(1, 1, 1, WISH_HEADERS.length).setValues([WISH_HEADERS])
      .setFontWeight("bold").setBackground("#4f6b2a").setFontColor("#ffffff");
    sheet.setFrozenRows(1);
    sheet.getRange("A:A").setNumberFormat("dd/MM/yyyy HH:mm");
    sheet.setColumnWidth(3, 420);
  }
  const row = [new Date(), clean_(d.name, 60), clean_(d.message, 500), clean_(d.invitedAs, 80), clean_(d.deviceId, 64)];
  if (!row[1] || !row[2]) return json_({ ok: false, error: "missing name or message" });
  sheet.appendRow(row);
  return json_({ ok: true });
}

/** Mở link /exec trên trình duyệt sẽ thấy dòng này — dùng để kiểm tra đã triển khai đúng. */
function doGet() {
  setup_();
  return json_({ ok: true, message: "RSVP endpoint đang hoạt động" });
}

/** Tạo 2 sheet + tiêu đề + công thức thống kê nếu chưa có. Có thể chạy tay từ trình soạn Apps Script. */
function setup_() {
  const ss = SpreadsheetApp.getActive();
  let data = ss.getSheetByName(SHEET_DATA);
  if (!data) {
    data = ss.insertSheet(SHEET_DATA, 0);
    data.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
      .setFontWeight("bold").setBackground("#4f6b2a").setFontColor("#ffffff");
    data.setFrozenRows(1);
    data.getRange("A:A").setNumberFormat("dd/MM/yyyy HH:mm");
    data.setColumnWidth(2, 200);
    data.setColumnWidth(5, 200);
    // Sheet mặc định "Trang tính1"/"Sheet1" còn trống thì xoá cho gọn
    ss.getSheets().forEach((s) => { if (s.getName() !== SHEET_DATA && s.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s); });
  }
  if (!ss.getSheetByName(SHEET_STATS)) {
    const st = ss.insertSheet(SHEET_STATS, 1);
    const R = `'${SHEET_DATA}'!`;
    st.getRange("A1:B1").setValues([["Thống kê khách mời", ""]]).setFontWeight("bold").setFontSize(13);
    st.getRange("A3:A7").setValues([
      ["Tổng số phản hồi"],
      ["Số phản hồi sẽ tham dự"],
      ["Số phản hồi không tham dự"],
      ["TỔNG SỐ NGƯỜI THAM DỰ"],
      ["Cập nhật lần cuối"],
    ]);
    // Dùng setFormulas (luôn hiểu cú pháp dấu phẩy) thay vì setValues: Sheet để ngôn ngữ Việt Nam
    // sẽ đọc chuỗi công thức theo dấu ";" và báo "Lỗi phân tích cú pháp".
    st.getRange("B3:B7").setFormulas([
      [`=COUNTA(${R}B2:B)`],
      [`=COUNTIF(${R}C2:C,"Có")`],
      [`=COUNTIF(${R}C2:C,"Không")`],
      [`=SUMIF(${R}C2:C,"Có",${R}D2:D)`],
      [`=IFERROR(MAX(${R}A2:A),"")`],
    ]);
    st.getRange("A6:B6").setFontWeight("bold").setBackground("#e9eedd");
    st.getRange("B7").setNumberFormat("dd/MM/yyyy HH:mm");
    st.setColumnWidth(1, 240);
    st.setColumnWidth(2, 140);
  }
  return data;
}

/** Cắt độ dài, bỏ ký tự đầu =,+,-,@ để Sheet không hiểu nhầm thành công thức. */
function clean_(v, max) {
  return String(v == null ? "" : v).trim().slice(0, max).replace(/^[=+\-@]+/, "");
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
