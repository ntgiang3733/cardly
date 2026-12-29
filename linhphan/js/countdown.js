/** Đếm ngược tới event.start; số đổi thì trượt lên. */
window.Countdown = (function () {
  const cfg = window.CARD_CONFIG;
  const { $, $$, onceVisible } = window.Utils;
  const FLIP_MS = 520; // khớp transition của .timer__number

  const pad = (n) => String(n).padStart(2, "0");

  function remaining(ms) {
    const seconds = Math.floor(ms / 1000);
    return {
      days: String(Math.floor(seconds / 86400)),
      hours: pad(Math.floor(seconds / 3600) % 24),
      minutes: pad(Math.floor(seconds / 60) % 60),
      seconds: pad(seconds % 60),
    };
  }

  function flip(el, value) {
    el.classList.add("is-leaving");
    setTimeout(() => {
      el.textContent = value;
      el.classList.replace("is-leaving", "is-entering");
      el.getBoundingClientRect(); // ép trình duyệt vẽ vị trí bắt đầu trước khi trượt vào
      el.classList.remove("is-entering");
    }, FLIP_MS);
  }

  function init() {
    const timer = $("#timer");
    if (!timer) return;
    const target = new Date(cfg.event.start).getTime();
    const numbers = $$("[data-unit]", timer);
    const shown = {};

    function tick() {
      const left = target - Date.now();
      if (!(left > 0)) {
        clearInterval(interval);
        timer.classList.add("timer--finished");
        timer.textContent = cfg.countdown.finished;
        return;
      }
      const values = remaining(left);
      numbers.forEach((el) => {
        const { unit } = el.dataset;
        if (shown[unit] === values[unit]) return;
        if (shown[unit] === undefined) el.textContent = values[unit];
        else flip(el, values[unit]);
        shown[unit] = values[unit];
      });
    }

    const interval = setInterval(tick, 1000);
    tick();
    onceVisible([timer], () => timer.classList.add("is-visible"), 0.4);
  }

  return { init };
})();
