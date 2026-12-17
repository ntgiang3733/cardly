/**
 * Nhận "Xác nhận tham dự" và "Lưu bút" từ thiệp Yearbook Day của Minh Nguyệt, ghi vào Google Sheet này.
 * Cài đặt: xem google-sheet/README.md.
 *
 * Sheet "Phản hồi": mỗi khách (mỗi điện thoại/trình duyệt) 1 dòng: Tham dự, Số người, Lời chúc…
 *   Gửi lại (sửa xác nhận) thì cập nhật đúng dòng cũ.
 *   (vẫn nhận type "attend"/"wish" để chỉ cập nhật một phần, nếu sau này tách form)
 * Sheet "Thống kê": tổng số người sẽ đến, ai chưa xác nhận… tự tính bằng công thức.
 * Cột "Hiện lời chúc": đổi thành "Không" để ẩn một lời chúc khỏi trang thiệp.
 */

const SHEET_DATA = "Phản hồi";
const SHEET_STATS = "Thống kê";
const STATS_VERSION = "2"; // tăng số này khi đổi bảng thống kê → tự vẽ lại
const HEADERS = ["Thời gian", "Họ và tên", "Mối quan hệ", "Tham dự", "Số người", "Lời chúc", "Hiện lời chúc", "Tên trên link mời", "Số lần gửi", "Mã thiết bị"];
const RELATIONS = ["Bạn cùng lớp", "Bạn bè", "Thầy cô", "Gia đình", "Khác"]; // giữ giống rsvp.relations trong js/config.js
const MAX_GUESTS = 20;

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const { sheet, col } = setup_();

    const name = clean_(d.name, 60);
    if (!name) return json_({ ok: false, error: "missing name" });
    // bản thiệp cũ không gửi "type" và gửi cả tham dự lẫn lời chúc
    const type = d.type === "attend" || d.type === "wish" ? d.type : "both";

    const vals = {
      "Thời gian": new Date(),
      "Họ và tên": name,
      "Mối quan hệ": clean_(d.relation, 30),
      "Mã thiết bị": clean_(d.deviceId, 64),
    };
    const invitedAs = clean_(d.invitedAs, 80);
    if (invitedAs) vals["Tên trên link mời"] = invitedAs;
    if (type !== "wish") {
      const yes = d.attend === "yes";
      vals["Tham dự"] = yes ? "Có" : "Không";
      vals["Số người"] = yes ? Math.min(MAX_GUESTS, Math.max(1, parseInt(d.guests, 10) || 1)) : 0;
    }
    if (type !== "attend") vals["Lời chúc"] = clean_(d.wish, 500);

    const width = sheet.getLastColumn();
    const last = sheet.getLastRow();
    let at = -1;
    if (vals["Mã thiết bị"] && last > 1) {
      const ids = sheet.getRange(2, col["Mã thiết bị"], last - 1, 1).getValues();
      const i = ids.findIndex((r) => r[0] === vals["Mã thiết bị"]);
      if (i >= 0) at = i + 2;
    }

    if (at > 0) {
      const row = sheet.getRange(at, 1, 1, width).getValues()[0];
      Object.keys(vals).forEach((k) => { row[col[k] - 1] = vals[k]; });
      row[col["Số lần gửi"] - 1] = (Number(row[col["Số lần gửi"] - 1]) || 1) + 1;
      if (!row[col["Hiện lời chúc"] - 1]) row[col["Hiện lời chúc"] - 1] = "Có";
      sheet.getRange(at, 1, 1, width).setValues([row]);
    } else {
      const row = new Array(width).fill("");
      Object.keys(vals).forEach((k) => { row[col[k] - 1] = vals[k]; });
      row[col["Hiện lời chúc"] - 1] = "Có";
      row[col["Số lần gửi"] - 1] = 1;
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

/** Tạo/cập nhật sheet; trả về sheet dữ liệu và vị trí cột theo tên tiêu đề. */
function setup_() {
  const ss = SpreadsheetApp.getActive();
  let data = ss.getSheetByName(SHEET_DATA);
  if (!data) {
    data = ss.insertSheet(SHEET_DATA, 0);
    ss.getSheets().forEach((s) => { if (s.getName() !== SHEET_DATA && s.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s); });
  }

  // Thêm cột còn thiếu vào cuối (sheet tạo từ bản cũ vẫn giữ nguyên dữ liệu)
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

  const props = PropertiesService.getScriptProperties();
  if (!ss.getSheetByName(SHEET_STATS) || props.getProperty("statsVersion") !== STATS_VERSION) {
    buildStats_(ss, col);
    props.setProperty("statsVersion", STATS_VERSION);
  }
  return { sheet: data, col };
}

function buildStats_(ss, col) {
  let st = ss.getSheetByName(SHEET_STATS);
  if (st) st.clear(); else st = ss.insertSheet(SHEET_STATS, 1);

  const R = (k) => `'${SHEET_DATA}'!${colLetter_(col[k])}2:${colLetter_(col[k])}`;
  const NAME = R("Họ và tên"), ATT = R("Tham dự"), NUM = R("Số người"), WISH = R("Lời chúc"), REL = R("Mối quan hệ"), TIME = R("Thời gian");
  // khách xác nhận "Có" mà ô Số người trống (dữ liệu từ bản cũ) được tính là 1 người
  const people = (extra) => `SUMIFS(${NUM},${ATT},"Có"${extra})+COUNTIFS(${ATT},"Có",${NUM},""${extra})`;

  const rows = [
    ["Tổng số người sẽ đến", `=${people("")}`],
    ["Số khách xác nhận sẽ đến", `=COUNTIF(${ATT},"Có")`],
    ["Số khách không đến được", `=COUNTIF(${ATT},"Không")`],
    ["Chưa xác nhận (mới gửi lưu bút)", `=COUNTIFS(${NAME},"?*",${ATT},"")`],
    ["Tổng số phản hồi", `=COUNTIF(${NAME},"?*")`],
    ["Số lời chúc", `=COUNTIF(${WISH},"?*")`],
    ["Cập nhật lần cuối", `=IFERROR(MAX(${TIME}),"")`],
  ];
  st.getRange("A1").setValue("Thống kê khách mời").setFontWeight("bold").setFontSize(13);
  st.getRange(3, 1, rows.length, 1).setValues(rows.map((r) => [r[0]]));
  // setFormulas luôn hiểu dấu phẩy, kể cả Sheet để ngôn ngữ Việt Nam
  st.getRange(3, 2, rows.length, 1).setFormulas(rows.map((r) => [r[1]]));
  st.getRange("A3:B3").setFontWeight("bold").setBackground("#dfe9f3");
  st.getRange(3 + rows.length - 1, 2).setNumberFormat("dd/MM/yyyy HH:mm");

  const top = 3 + rows.length + 1;
  st.getRange(top, 1, 1, 3).setValues([["Theo nhóm khách", "Số người sẽ đến", "Số khách không đến"]]).setFontWeight("bold");
  st.getRange(top + 1, 1, RELATIONS.length, 1).setValues(RELATIONS.map((r) => [r]));
  st.getRange(top + 1, 2, RELATIONS.length, 2).setFormulas(RELATIONS.map((r) => [
    `=${people(`,${REL},"${r}"`)}`,
    `=COUNTIFS(${ATT},"Không",${REL},"${r}")`,
  ]));
  st.setColumnWidth(1, 280);
  st.setColumnWidth(2, 150);
  st.setColumnWidth(3, 160);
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
