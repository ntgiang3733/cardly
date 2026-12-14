/** Các hàm thuần (pure) về ngày giờ — dễ unit test, không đụng DOM. */

/** Chia khoảng thời gian (ms) còn lại thành ngày/giờ/phút/giây. */
export function splitDuration(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

/**
 * Ma trận lịch tháng, tuần bắt đầu từ Thứ Hai.
 * Trả về mảng các ô: số ngày, hoặc null cho ô trống đầu tháng.
 */
export function buildMonthGrid(year, month /* 1-12 */) {
  const first = new Date(year, month - 1, 1);
  const daysInMonth = new Date(year, month, 0).getDate();
  const offset = (first.getDay() + 6) % 7; // CN=0 -> 6, T2=1 -> 0
  return [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
}

export function monthName(year, month) {
  return `Tháng ${month} / ${year}`;
}

/** Định dạng ISO -> 20270124T123000Z (format của Google Calendar). */
export function toGoogleCalendarDate(iso) {
  return new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

export function googleCalendarUrl({ title, start, end, location, details }) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${toGoogleCalendarDate(start)}/${toGoogleCalendarDate(end)}`,
    ctz: 'Asia/Saigon',
    details: details ?? `Trân trọng kính mời đến dự ${title} tại ${location}`,
    location,
  });
  return `https://www.google.com/calendar/render?${params}`;
}

export function formatDateTime(iso) {
  return new Date(iso).toLocaleString('vi-VN');
}
