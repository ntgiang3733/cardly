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

  /** 2026 12 29 | TUE | 3:00PM */
  function long(date) {
    const h = date.getHours();
    const h12 = h % 12 || 12;
    const ampm = h < 12 ? "AM" : "PM";
    return `${date.getFullYear()} ${pad(date.getMonth() + 1)} ${pad(date.getDate())} | ${EN_WEEKDAYS[date.getDay()]} | ${h12}:${pad(date.getMinutes())}${ampm}`;
  }

  /** "16:00" -> "16 giờ 00" */
  const viTime = (hhmm) => hhmm.replace(":", " giờ ");

  /** 15H00 */
  const hourTag = (date) => `${pad(date.getHours())}H${pad(date.getMinutes())}`;

  const weekdayVi = (date) => VI_WEEKDAYS[date.getDay()];

  return { parse, dots, long, viTime, hourTag, weekdayVi, pad };
})();
