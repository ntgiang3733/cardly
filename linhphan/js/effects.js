/** Hiệu ứng theo cuộn: hiện dần, cánh hoa rơi. */
window.Effects = (function () {
  const { $, $$, onceVisible, reducedMotion } = window.Utils;

  // Đường rơi của từng cánh hoa: [x, y, độ xoay, độ mờ, thời gian tới điểm này (ms)]
  const PETAL_PATHS = {
    1: [[27, 163, -6, 1, 3000], [60, 341, -7, 0.8, 3000], [77, 381, 2, 0, 2000]],
    2: [[-39, 163, -6, 1, 3000], [-69, 341, 2, 0.8, 3000], [-77, 381, 2, 0, 2000]],
    3: [[29, 73, -6, 1, 3000], [57, 204, -6, 1, 4000], [67, 224, -6, 0, 2000]],
    4: [[-39, 133, -6, 1, 3000], [-69, 221, 2, 1, 3000], [-99, 251, 2, 0, 2000]],
    5: [[39, 83, -12, 0, 3000]],
    6: [[-39, 73, -6, 0, 2000]],
  };

  /**
   * Chỉ xét vị trí theo chiều dọc: phần tử trượt ngang đang nằm ngoài màn hình (và bị main cắt)
   * nên IntersectionObserver sẽ không bao giờ báo là nhìn thấy.
   */
  function initReveal() {
    let waiting = $$("[data-reveal]");
    let queued = false;

    function update() {
      queued = false;
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      waiting = waiting.filter((el) => {
        if (!atEnd && el.getBoundingClientRect().top > innerHeight * 0.9) return true;
        el.classList.add("is-visible");
        return false;
      });
      if (!waiting.length) removeEventListener("scroll", queue);
    }

    function queue() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    }

    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    update();
  }

  function dropPetals() {
    Object.entries(PETAL_PATHS).forEach(([n, path]) => {
      const duration = path.reduce((sum, step) => sum + step[4], 0);
      let elapsed = 0;
      const frames = path.map(([x, y, rotate, opacity, ms]) => {
        elapsed += ms;
        return { transform: `translate(${x}px, ${y}px) rotate(${rotate}deg)`, opacity, offset: elapsed / duration };
      });
      $(`.petal--${n}`).animate([{ transform: "none", opacity: 1, offset: 0 }, ...frames], { duration, fill: "forwards" });
    });
  }

  function init() {
    initReveal();
    if ($(".petal") && !reducedMotion()) onceVisible([$(".petal--3")], dropPetals, 1);
  }

  return { init };
})();
