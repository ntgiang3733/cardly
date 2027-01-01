/**
 * Tiện ích định dạng ngày giờ. Không phụ thuộc thư viện ngoài.
 */
window.Format = (function () {
  const VI_WEEKDAYS = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  const EN_WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const pad = (n) => String(n).padStart(2, "0");

  /** "2026-12-29T15:00" hoặc "2026-12-29" -> Date (giờ địa phương). */
  function parse(value) {
    const [d, t = "00:00"] = value.split("T");
    const [y, m, day] = d.split("-").map(Number);
    const [hh, mm] = t.split(":").map(Number);
    return new Date(y, m - 1, day, hh, mm);
  }

  /** 29.12.2026 */
  const dots = (date, sep = ".") =>
    [pad(date.getDate()), pad(date.getMonth() + 1), date.getFullYear()].join(sep);

  /** 12.2026 */
  const monthYear = (date) => `${pad(date.getMonth() + 1)}.${date.getFullYear()}`;

  /** "Tháng 12" */
  const monthVi = (date) => `Tháng ${date.getMonth() + 1}`;

  /** "16:00" -> "16 giờ 00" */
  const viTime = (hhmm) => hhmm.replace(":", " giờ ");

  /** 15:00 */
  const hhmm = (date) => `${pad(date.getHours())}:${pad(date.getMinutes())}`;

  const weekdayVi = (date) => VI_WEEKDAYS[date.getDay()];

  /** "Thứ Sáu", "Chủ Nhật" (viết hoa mỗi chữ) */
  const weekdayTitle = (date) =>
    weekdayVi(date).replace(/(^|\s)(\S)/g, (_, s, c) => s + c.toUpperCase());

  return { parse, dots, monthYear, monthVi, viTime, hhmm, weekdayVi, weekdayTitle, pad, EN_WEEKDAYS };
})();
