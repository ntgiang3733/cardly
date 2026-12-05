/**
 * Hiệu ứng: hiện dần khi cuộn, nhạc nền, tự động cuộn.
 */
(function () {
  const cfg = window.WEDDING_CONFIG;

  /* ---------- 1. Hiện dần khi cuộn tới ([data-anim]) ---------- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll("[data-anim]").forEach((el) => observer.observe(el));

  /* ---------- 2. Nhạc nền ---------- */
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("btn-music");

  if (cfg.music) {
    audio.src = cfg.music;
    musicBtn.hidden = false;

    const setPlaying = (on) => musicBtn.classList.toggle("is-playing", on);
    const play = () => audio.play().then(() => setPlaying(true)).catch(() => {});

    musicBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (audio.paused) play();
      else { audio.pause(); setPlaying(false); }
    });

    // Trình duyệt chặn tự phát nhạc: phát ở lần chạm đầu tiên.
    document.addEventListener("pointerdown", play, { once: true });
  }

  /* ---------- 3. Tự động cuộn ---------- */
  const scrollBtn = document.getElementById("btn-autoscroll");
  const SPEED = 60; // px mỗi giây
  let rafId = null;
  let last = 0;

  function step(now) {
    const dt = last ? (now - last) / 1000 : 0;
    last = now;
    window.scrollBy(0, SPEED * dt);
    const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
    if (atBottom) stopAuto();
    else rafId = requestAnimationFrame(step);
  }

  function startAuto() {
    last = 0;
    scrollBtn.classList.add("is-active");
    rafId = requestAnimationFrame(step);
  }

  function stopAuto() {
    cancelAnimationFrame(rafId);
    rafId = null;
    scrollBtn.classList.remove("is-active");
  }

  scrollBtn.addEventListener("click", () => (rafId ? stopAuto() : startAuto()));
  // Người dùng tự cuộn thì dừng
  ["wheel", "touchstart"].forEach((ev) =>
    window.addEventListener(ev, () => rafId && stopAuto(), { passive: true })
  );
})();
