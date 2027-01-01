/**
 * Hiệu ứng: hiện dần khi cuộn, đồng hồ đếm ngược, nhạc nền, tự động cuộn.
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

  /* ---------- 2. Đếm ngược tới lễ thành hôn ---------- */
  const target = window.WEDDING_VIEW.ceremony.getTime();
  const cells = {};
  document.querySelectorAll("#countdown [data-unit]").forEach((el) => (cells[el.dataset.unit] = el));

  function tick() {
    const diff = Math.max(0, target - Date.now());
    const s = Math.floor(diff / 1000);
    const values = {
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60,
    };
    for (const unit in values) {
      const text = window.Format.pad(values[unit]);
      if (cells[unit].textContent !== text) {
        cells[unit].textContent = text;
        cells[unit].classList.remove("flip");
        void cells[unit].offsetWidth; // khởi động lại animation
        cells[unit].classList.add("flip");
      }
    }
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- 3. Nhạc nền ---------- */
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("btn-music");

  if (cfg.music) {
    audio.src = cfg.music;
    musicBtn.hidden = false;

    const setPlaying = (on) => musicBtn.classList.toggle("is-playing", on);
    audio.addEventListener("play", () => setPlaying(true));
    audio.addEventListener("pause", () => setPlaying(false));
    const play = () => audio.play().catch(() => {});

    // Trình duyệt chặn tự phát nhạc: thử phát ở mọi thao tác đầu tiên, kể cả cuộn, tới khi phát được.
    const GESTURES = ["touchstart", "touchmove", "touchend", "pointerdown", "pointerup", "mousedown", "click", "wheel", "scroll", "keydown"];
    const onGesture = (e) => {
      if (!musicBtn.contains(e.target)) play(); // nút nhạc tự xử lý bên dưới
    };
    GESTURES.forEach((ev) => document.addEventListener(ev, onGesture, { passive: true }));
    audio.addEventListener(
      "playing",
      () => GESTURES.forEach((ev) => document.removeEventListener(ev, onGesture)),
      { once: true }
    );

    if (!document.hidden) play(); // một số trình duyệt trong app cho phát luôn, không cần chạm

    musicBtn.addEventListener("click", () => (audio.paused ? play() : audio.pause()));

    // Rời tab / thu nhỏ / khoá màn hình thì tắt nhạc; quay lại thì phát tiếp nếu trước đó đang phát.
    let resume = false;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        resume = !audio.paused;
        audio.pause();
      } else if (resume) {
        resume = false;
        play();
      }
    });
    window.addEventListener("pagehide", () => audio.pause());
  }

  /* ---------- 4. Tự động cuộn ---------- */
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
