/**
 * Tiện ích định dạng ngày giờ. Không phụ thuộc thư viện ngoài.
 */
window.Format = (function () {
  const VI_WEEKDAYS = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  const EN_WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  const pad = (n) => String(n).padStart(2, "0");

  /** "2026-12-29T15:00" hoặc "2026-12-29" -> Date (giờ địa phương). */
  function parse(value) {
    const [d, t = "00:00"] = value.split("T");
    const [y, m, day] = d.split("-").map(Number);
    const [hh, mm] = t.split(":").map(Number);
    return new Date(y, m - 1, day, hh, mm);
  }

  /** 2026.12.29 */
  const ymd = (date, sep = ".") =>
    [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join(sep);

  /** "15:00" | Date -> "3:00P.M." */
  function ampm(value) {
    const [h, m] = typeof value === "string"
      ? value.split(":").map(Number)
      : [value.getHours(), value.getMinutes()];
    return `${h % 12 || 12}:${pad(m)}${h < 12 ? "A.M." : "P.M."}`;
  }

  /** Date -> "15:00" */
  const hhmm = (date) => `${pad(date.getHours())}:${pad(date.getMinutes())}`;

  /** Cộng/trừ ngày (giữ nguyên giờ). */
  const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);

  const weekdayVi = (date) => VI_WEEKDAYS[date.getDay()];
  const weekdayEn = (date) => EN_WEEKDAYS[date.getDay()];

  return { parse, ymd, ampm, hhmm, addDays, weekdayVi, weekdayEn, pad };
})();
