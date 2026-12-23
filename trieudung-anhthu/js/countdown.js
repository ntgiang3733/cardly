/** Đếm ngược tới giờ làm lễ. */
(function () {
  const WEDDING_TIME = new Date("2027-01-19T17:00:00+07:00");
  const SECOND = 1000;
  const MINUTE = 60 * SECOND;
  const HOUR = 60 * MINUTE;
  const DAY = 24 * HOUR;

  function show(unit, value) {
    document.querySelector(`[data-countdown="${unit}"]`).textContent = String(value).padStart(2, "0");
  }

  function update() {
    const remaining = Math.max(0, WEDDING_TIME - Date.now());
    show("days", Math.floor(remaining / DAY));
    show("hours", Math.floor((remaining % DAY) / HOUR));
    show("minutes", Math.floor((remaining % HOUR) / MINUTE));
    show("seconds", Math.floor((remaining % MINUTE) / SECOND));
    if (remaining === 0) clearInterval(timer);
  }

  const timer = setInterval(update, SECOND);
  update();
})();
