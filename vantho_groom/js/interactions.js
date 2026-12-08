/**
 * Tương tác của khách: thêm vào lịch, xác nhận tham dự, hộp mừng cưới, xem ảnh lớn.
 *
 * Xác nhận tham dự: lưu localStorage trên máy khách (để mở lại thiệp vẫn thấy), và nếu có
 * cfg.rsvp.endpoint thì gửi lên Google Sheet qua Apps Script (google-sheet/Code.gs).
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const V = window.WEDDING_VIEW;
  const F = window.Format;
  const KEY = { rsvp: "wedding.rsvp", device: "wedding.deviceId" };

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

  // Mã ngẫu nhiên cho mỗi máy: khách gửi lại thì Sheet sửa dòng cũ thay vì thêm dòng trùng
  function deviceId() {
    let id = localStorage.getItem(KEY.device);
    if (!id) {
      id = (crypto.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`);
      localStorage.setItem(KEY.device, id);
    }
    return id;
  }

  // Gửi dạng text/plain để không bị trình duyệt chặn CORS (Apps Script không trả lời preflight)
  async function sendToSheet(r) {
    const body = JSON.stringify({
      ...r,
      invitedAs: new URLSearchParams(location.search).get("to") || "",
      deviceId: deviceId(),
    });
    const opts = { method: "POST", body, headers: { "Content-Type": "text/plain;charset=utf-8" } };
    try {
      const res = await fetch(endpoint, opts);
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "rejected");
    } catch (err) {
      // Một số webview (Zalo/Facebook) không đọc được phản hồi chuyển hướng của Google:
      // gửi lại kiểu no-cors — vẫn ghi được vào Sheet, chỉ là không biết kết quả.
      if (err instanceof TypeError) await fetch(endpoint, { ...opts, mode: "no-cors" });
      else throw err;
    }
  }

  const endpoint = cfg.rsvp?.endpoint;
  const submitBtn = form.querySelector(".rsvp__submit");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const r = {
      name: form.name.value.trim(),
      attend: form.attend.value,
      count: form.attend.value === "yes" ? Number(form.count.value) : 0,
      at: new Date().toISOString(),
    };
    if (!r.name) return;

    if (endpoint) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Đang gửi...";
      done.hidden = true;
      try {
        await sendToSheet(r);
      } catch {
        done.hidden = false;
        done.textContent = "Gửi chưa được, bạn kiểm tra mạng rồi bấm gửi lại giúp nhé!";
        return;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Gửi xác nhận";
      }
    }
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
     - Trình duyệt thường: tự phát ngay trong trang; nếu bị chặn thì thử lại khi khách chạm/cuộn tới.
     - Một số trình duyệt trong app (vd. Zalo trên iPhone) KHÔNG cho phát trong trang: hễ gọi play()
       là bật toàn màn hình. Ở đó không tự phát nữa, chỉ hiện ảnh bìa + nút play để khách tự bấm. */
  const video = document.getElementById("venue-video");
  if (video) {
    video.muted = true; // một số trình duyệt bỏ qua thuộc tính muted trong HTML
    video.defaultMuted = true;

    const isZalo = /zalo/i.test(navigator.userAgent);
    let auto = !isZalo;          // còn được tự phát hay không
    let userTapped = false;      // khách vừa bấm vào chính video (play bằng tay)

    const manualMode = () => {
      auto = false;
      video.autoplay = false;
      video.removeAttribute("autoplay");
      video.controls = true;
      if (!video.paused) video.pause();
      document.removeEventListener("touchend", tryPlay);
      document.removeEventListener("click", tryPlay);
      io?.disconnect();
    };

    const tryPlay = () => {
      if (!auto || !video.paused) return;
      const p = video.play();
      if (p && p.catch) p.catch(() => { video.controls = true; }); // bị chặn: hiện nút play
    };

    // Lớp bảo vệ: video tự bật toàn màn hình mà khách không bấm vào nó → thoát ra, chuyển sang bấm tay
    video.addEventListener("pointerdown", () => { userTapped = true; });
    video.addEventListener("touchstart", () => { userTapped = true; }, { passive: true });
    video.addEventListener("webkitbeginfullscreen", () => {
      if (userTapped) return;
      try { video.webkitExitFullscreen(); } catch {}
      manualMode();
    });
    video.addEventListener("webkitendfullscreen", () => { userTapped = false; });
    video.addEventListener("playing", () => { if (auto) video.controls = false; });

    let io = null;
    if (isZalo) {
      manualMode();
    } else {
      document.addEventListener("touchend", tryPlay, { passive: true });
      document.addEventListener("click", tryPlay);
      if ("IntersectionObserver" in window) {
        io = new IntersectionObserver((entries) => { if (entries[0].isIntersecting) tryPlay(); }, { rootMargin: "200px" });
        io.observe(video);
      }
      tryPlay();
    }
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
