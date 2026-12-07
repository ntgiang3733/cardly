/**
 * Hiệu ứng: ảnh cưới trượt ra khỏi phong bì xanh, hiện dần khi cuộn, đồng hồ đếm ngược, nhạc nền.
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const F = window.Format;

  /* ---------- 1. Ảnh cưới trượt lên khỏi phong bì khi vừa mở trang ---------- */
  //     Có màn mở phong bì (js/opener.js) thì đợi lúc trang chính bắt đầu trượt lên mới chạy.
  const openInvite = () => document.getElementById("invite").classList.add("is-open");
  if (window.WEDDING_OPENER) document.addEventListener("wedding:open", openInvite, { once: true });
  else requestAnimationFrame(openInvite);

  /* ---------- 2. Hiện dần khi cuộn tới ([data-anim]) ---------- */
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

  /* ---------- 3. Đếm ngược tới tiệc chung vui (22.01; có giờ trên link/config thì đếm tới giờ đó) ---------- */
  const target = window.WEDDING_VIEW.reception.getTime();
  const cells = {};
  document.querySelectorAll("#countdown [data-unit]").forEach((el) => (cells[el.dataset.unit] = el));

  function tick() {
    const s = Math.floor(Math.max(0, target - Date.now()) / 1000);
    const values = {
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60,
    };
    for (const unit in values) {
      const text = F.pad(values[unit]);
      if (cells[unit].textContent !== text) cells[unit].textContent = text;
    }
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- 4. Nhạc nền ---------- */
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("btn-music");
  if (!cfg.music) return;

  audio.src = encodeURI(cfg.music); // tên file có dấu cách
  musicBtn.hidden = false;
  audio.addEventListener("play", () => musicBtn.classList.add("is-playing"));
  audio.addEventListener("pause", () => musicBtn.classList.remove("is-playing"));
  const play = () => audio.play().catch(() => {});

  // Trình duyệt chặn tự phát nhạc: phát ở lần chạm/nhấn phím đầu tiên (trừ khi chạm vào chính nút nhạc).
  const firstPlay = (e) => {
    stopFirst();
    if (!musicBtn.contains(e.target)) play();
  };
  const stopFirst = () => {
    document.removeEventListener("pointerdown", firstPlay);
    document.removeEventListener("keydown", firstPlay);
  };
  document.addEventListener("pointerdown", firstPlay);
  document.addEventListener("keydown", firstPlay);

  musicBtn.addEventListener("click", () => {
    stopFirst();
    if (audio.paused) play();
    else audio.pause();
  });

  // Rời tab / khoá màn hình → tạm dừng; quay lại thì phát tiếp nếu lúc rời đi nhạc đang phát.
  let resumeOnReturn = false;
  const pauseForHidden = () => {
    if (!audio.paused) { resumeOnReturn = true; audio.pause(); }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pauseForHidden();
    else if (resumeOnReturn) { resumeOnReturn = false; play(); }
  });
  window.addEventListener("pagehide", pauseForHidden);
})();
