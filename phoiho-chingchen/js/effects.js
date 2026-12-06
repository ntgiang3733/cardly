/**
 * Hiệu ứng: hiện dần khi cuộn, đồng hồ đếm ngược, trình chiếu ảnh, nhạc nền, tự động cuộn.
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

  /* ---------- 2. Đếm ngược tới lễ vu quy ---------- */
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
      const text = String(values[unit]);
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

  /* ---------- 3. Trình chiếu ảnh (tự chuyển mỗi 4 giây) ---------- */
  const slides = document.querySelectorAll("#slideshow img");
  const dots = document.querySelectorAll("#slideshow-dots button");
  let current = 0;
  let timer = null;

  function show(i) {
    slides[current].classList.remove("is-active");
    dots[current].classList.remove("is-active");
    current = (i + slides.length) % slides.length;
    slides[current].classList.add("is-active");
    dots[current].classList.add("is-active");
  }
  function restart() {
    clearInterval(timer);
    timer = setInterval(() => show(current + 1), 4000);
  }
  dots.forEach((d, i) => d.addEventListener("click", () => { show(i); restart(); }));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (slides.length > 1 && !reduceMotion) restart();

  // Vuốt trái/phải trên điện thoại
  let touchX = null;
  const box = document.getElementById("slideshow");
  box.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
  box.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) { show(current + (dx < 0 ? 1 : -1)); restart(); box.dataset.swiped = "1"; }
    touchX = null;
  });

  /* ---------- 4. Nhạc nền ---------- */
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("btn-music");

  if (cfg.music) {
    audio.src = encodeURI(cfg.music); // tên file có dấu cách
    musicBtn.hidden = false;

    // Trạng thái nút theo đúng trạng thái nhạc (kể cả khi bị tạm dừng từ chỗ khác, vd. video bật tiếng)
    audio.addEventListener("play", () => musicBtn.classList.add("is-playing"));
    audio.addEventListener("pause", () => musicBtn.classList.remove("is-playing"));
    const play = () => audio.play().catch(() => {});

    musicBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (audio.paused) play();
      else audio.pause();
    });

    // Trình duyệt chặn tự phát nhạc: phát ở lần chạm/nhấn phím đầu tiên (thường là lúc bấm mở thiệp).
    // Bỏ qua khi lần chạm đầu là vào chính nút nhạc, để nút đó tự xử lý.
    const firstPlay = (e) => {
      if (musicBtn.contains(e.target)) return;
      play();
      document.removeEventListener("pointerdown", firstPlay);
      document.removeEventListener("keydown", firstPlay);
    };
    document.addEventListener("pointerdown", firstPlay);
    document.addEventListener("keydown", firstPlay);
    musicBtn.addEventListener("click", () => {
      document.removeEventListener("pointerdown", firstPlay);
      document.removeEventListener("keydown", firstPlay);
    });

    // Rời tab / thu nhỏ trình duyệt / chuyển app / khoá màn hình → tạm dừng nhạc.
    // Quay lại thì phát tiếp, nhưng chỉ khi nhạc đang phát lúc rời đi (khách tự tắt thì giữ nguyên tắt).
    let resumeOnReturn = false;
    const pauseForHidden = () => {
      if (!audio.paused) { resumeOnReturn = true; audio.pause(); }
    };
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pauseForHidden();
      else if (resumeOnReturn) { resumeOnReturn = false; play(); }
    });
    window.addEventListener("pagehide", pauseForHidden); // dự phòng cho Safari iOS / in-app browser
  }

  /* ---------- 5. Tự động cuộn ---------- */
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

  window.Slideshow = { current: () => slides[current] };
})();
