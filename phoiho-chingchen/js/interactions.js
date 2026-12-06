/**
 * Tương tác của khách: thêm vào lịch, xác nhận tham dự, hộp mừng cưới, xem ảnh lớn.
 *
 * Lưu ý: đây là trang tĩnh, không có server — xác nhận tham dự chỉ
 * lưu trong localStorage trên máy của chính khách đó. Muốn gom về một
 * chỗ cần thêm backend (Google Form, Firebase, ...).
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const V = window.WEDDING_VIEW;
  const F = window.Format;
  const KEY = { rsvp: "wedding.rsvp" };

  const store = {
    get: (k, fallback) => {
      try { return JSON.parse(localStorage.getItem(k)) ?? fallback; }
      catch { return fallback; }
    },
    set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  };

  /* ================= Thêm vào lịch ================= */
  const couple = `${cfg.groom.shortName} & ${cfg.bride.shortName}`;
  const start = V.receptionStart;
  const end = new Date(start.getTime() + 3 * 3600 * 1000);
  const stamp = (d) =>
    `${d.getFullYear()}${F.pad(d.getMonth() + 1)}${F.pad(d.getDate())}T${F.pad(d.getHours())}${F.pad(d.getMinutes())}00`;
  const title = `Tiệc cưới ${couple}`;

  document.getElementById("addcal-google").href =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${stamp(start)}/${stamp(end)}&ctz=Asia/Ho_Chi_Minh` +
    `&location=${encodeURIComponent(cfg.venue.address)}`;

  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//wedding-card//VI", "BEGIN:VEVENT",
    `UID:${stamp(start)}-wedding@card`, `DTSTAMP:${stamp(new Date())}`,
    `DTSTART;TZID=Asia/Ho_Chi_Minh:${stamp(start)}`, `DTEND;TZID=Asia/Ho_Chi_Minh:${stamp(end)}`,
    `SUMMARY:${title}`, `LOCATION:${cfg.venue.address.replace(/,/g, "\\,")}`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  document.getElementById("addcal-ics").href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);

  const calBtn = document.getElementById("btn-addcal");
  const calMenu = document.getElementById("addcal-menu");
  calBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    calMenu.hidden = !calMenu.hidden;
    calBtn.setAttribute("aria-expanded", String(!calMenu.hidden));
  });
  document.addEventListener("click", () => { calMenu.hidden = true; calBtn.setAttribute("aria-expanded", "false"); });

  /* ================= Xác nhận tham dự ================= */
  const form = document.getElementById("rsvp-form");
  const done = document.getElementById("rsvp-done");
  const countBox = form.querySelector(".rsvp__count");

  function syncAttend() {
    const yes = form.attend.value === "yes";
    countBox.hidden = !yes;
    form.count.required = yes;
  }
  form.querySelectorAll('input[name="attend"]').forEach((r) => r.addEventListener("change", syncAttend));

  function showDone(r) {
    done.hidden = false;
    done.textContent = r.attend === "yes"
      ? `Cảm ơn ${r.name}! Đã ghi nhận ${r.count} người tham dự.`
      : `Cảm ơn ${r.name} đã phản hồi. Hẹn gặp lại vào dịp khác!`;
  }

  const saved = store.get(KEY.rsvp, null);
  if (saved) {
    form.name.value = saved.name;
    form.attend.value = saved.attend;
    if (saved.count) form.count.value = saved.count;
    showDone(saved);
  }
  syncAttend();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const r = {
      name: form.name.value.trim(),
      attend: form.attend.value,
      count: form.attend.value === "yes" ? Number(form.count.value) : 0,
      at: new Date().toISOString(),
    };
    if (!r.name) return;
    store.set(KEY.rsvp, r);
    showDone(r);
  });

  /* ================= Hộp mừng cưới ================= */
  const giftModal = document.getElementById("gift-modal");
  document.getElementById("btn-gift").addEventListener("click", () => giftModal.showModal());
  giftModal.addEventListener("click", (e) => {
    if (e.target === giftModal || e.target.dataset.action === "close") giftModal.close();
    const num = e.target.dataset.copy;
    if (num) {
      navigator.clipboard?.writeText(num).then(
        () => { e.target.textContent = "Đã chép"; setTimeout(() => (e.target.textContent = "Sao chép"), 1500); },
        () => {}
      );
    }
  });

  /* ================= Video: luôn tắt tiếng, tự phát =================
     Một số trình duyệt trong app (vd. Zalo) chặn tự phát kể cả khi đã tắt tiếng.
     Cách xử lý: thử phát lại khi video cuộn tới và ở mỗi lần khách chạm (lần chạm mở phong bì
     được tính là thao tác của người dùng nên thường gỡ được chặn). Vẫn không được thì hiện
     nút play mặc định để khách tự bấm. */
  const video = document.getElementById("venue-video");
  if (video) {
    video.muted = true; // một số trình duyệt bỏ qua thuộc tính muted trong HTML
    video.defaultMuted = true;
    let gaveUp = false;
    const tryPlay = () => {
      if (!video.paused) return;
      const p = video.play();
      if (p && p.catch) p.catch(() => {
        if (gaveUp) return;
        gaveUp = true;
        video.controls = true; // hiện nút play để khách tự bấm
      });
    };
    const onPlaying = () => {
      video.controls = false;
      document.removeEventListener("touchend", tryPlay);
      document.removeEventListener("click", tryPlay);
    };
    video.addEventListener("playing", onPlaying);
    document.addEventListener("touchend", tryPlay, { passive: true });
    document.addEventListener("click", tryPlay);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) tryPlay();
      }, { rootMargin: "200px" }).observe(video);
    }
    tryPlay();
  }

  /* ================= Xem ảnh lớn ================= */
  const lightbox = document.getElementById("lightbox");
  const open = (src) => { lightbox.querySelector("img").src = src; lightbox.hidden = false; };
  const slideshow = document.getElementById("slideshow");
  slideshow.addEventListener("click", () => {
    if (slideshow.dataset.swiped) { delete slideshow.dataset.swiped; return; }
    open(window.Slideshow.current().src);
  });
  document.querySelectorAll(".envelope__photo, .thanks__photo").forEach((img) =>
    img.addEventListener("click", () => open(img.src))
  );
  lightbox.addEventListener("click", () => (lightbox.hidden = true));
})();
