/**
 * Nhận "Xác nhận tham dự & Lưu bút" từ thiệp tốt nghiệp và ghi vào Google Sheet này.
 * Cài đặt: xem google-sheet/README.md.
 *
 * Sheet "Phản hồi": mỗi khách (mỗi điện thoại/trình duyệt) 1 dòng; gửi lại thì cập nhật dòng cũ.
 * Sheet "Thống kê": tổng phản hồi, số người tham dự… tự tính bằng công thức.
 * Cột "Hiện lời chúc": đổi thành "Không" để ẩn một lời chúc khỏi trang thiệp.
 */

const SHEET_DATA = "Phản hồi";
const SHEET_STATS = "Thống kê";
const HEADERS = ["Thời gian", "Họ và tên", "Mối quan hệ", "Tham dự", "Lời chúc", "Hiện lời chúc", "Tên trên link mời", "Số lần gửi", "Mã thiết bị"];
const COL = Object.fromEntries(HEADERS.map((h, i) => [h, i + 1]));

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const sheet = setup_();
    const row = [
      new Date(),
      clean_(d.name, 60),
      clean_(d.relation, 30),
      d.attend === "yes" ? "Có" : "Không",
      clean_(d.wish, 500),
      "Có",
      clean_(d.invitedAs, 80),
      1,
      clean_(d.deviceId, 64),
    ];
    if (!row[1]) return json_({ ok: false, error: "missing name" });

    const last = sheet.getLastRow();
    let at = -1;
    if (row[8] && last > 1) {
      const ids = sheet.getRange(2, COL["Mã thiết bị"], last - 1, 1).getValues();
      const i = ids.findIndex((r) => r[0] === row[8]);
      if (i >= 0) at = i + 2;
    }
    if (at > 0) {
      row[5] = sheet.getRange(at, COL["Hiện lời chúc"]).getValue() || "Có"; // giữ lựa chọn ẩn/hiện của chủ thiệp
      row[7] = (Number(sheet.getRange(at, COL["Số lần gửi"]).getValue()) || 1) + 1;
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

/** GET …/exec?action=wishes → danh sách lời chúc (mới nhất trước) để hiện trên thiệp.
 *  GET …/exec → kiểm tra đã triển khai đúng. */
function doGet(e) {
  const sheet = setup_();
  if (e && e.parameter && e.parameter.action === "wishes") {
    const last = sheet.getLastRow();
    if (last < 2) return json_({ ok: true, wishes: [] });
    const rows = sheet.getRange(2, 1, last - 1, HEADERS.length).getValues();
    const wishes = rows
      .filter((r) => r[COL["Lời chúc"] - 1] && r[COL["Hiện lời chúc"] - 1] !== "Không")
      .sort((a, b) => b[0] - a[0])
      .slice(0, 50)
      .map((r) => ({ name: r[1], relation: r[2], wish: r[4] }));
    return json_({ ok: true, wishes });
  }
  return json_({ ok: true, message: "RSVP endpoint đang hoạt động" });
}

function setup_() {
  const ss = SpreadsheetApp.getActive();
  let data = ss.getSheetByName(SHEET_DATA);
  if (!data) {
    data = ss.insertSheet(SHEET_DATA, 0);
    data.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
      .setFontWeight("bold").setBackground("#1d3470").setFontColor("#ffffff");
    data.setFrozenRows(1);
    data.getRange("A:A").setNumberFormat("dd/MM/yyyy HH:mm");
    data.setColumnWidth(COL["Họ và tên"], 180);
    data.setColumnWidth(COL["Lời chúc"], 360);
    data.getRange("E:E").setWrap(true);
    data.getRange("F2:F").setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(["Có", "Không"], true).build());
    ss.getSheets().forEach((s) => { if (s.getName() !== SHEET_DATA && s.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s); });
  }
  if (!ss.getSheetByName(SHEET_STATS)) {
    const st = ss.insertSheet(SHEET_STATS, 1);
    const R = `'${SHEET_DATA}'!`;
    st.getRange("A1").setValue("Thống kê khách mời").setFontWeight("bold").setFontSize(13);
    st.getRange("A3:A8").setValues([
      ["Tổng số phản hồi"],
      ["Sẽ tham dự"],
      ["Không tham dự"],
      ["Số lời chúc"],
      ["Thầy cô / Gia đình / Bạn bè tham dự"],
      ["Cập nhật lần cuối"],
    ]);
    // setFormulas luôn hiểu dấu phẩy, kể cả Sheet để ngôn ngữ Việt Nam
    st.getRange("B3:B8").setFormulas([
      [`=COUNTA(${R}B2:B)`],
      [`=COUNTIF(${R}D2:D,"Có")`],
      [`=COUNTIF(${R}D2:D,"Không")`],
      [`=COUNTIF(${R}E2:E,"?*")`],
      [`=COUNTIFS(${R}C2:C,"Thầy cô",${R}D2:D,"Có")&" / "&COUNTIFS(${R}C2:C,"Gia đình",${R}D2:D,"Có")&" / "&COUNTIFS(${R}C2:C,"Bạn bè",${R}D2:D,"Có")`],
      [`=IFERROR(MAX(${R}A2:A),"")`],
    ]);
    st.getRange("A4:B4").setFontWeight("bold").setBackground("#e6ecf7");
    st.getRange("B8").setNumberFormat("dd/MM/yyyy HH:mm");
    st.setColumnWidth(1, 280);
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
