/**
 * Tương tác của khách: xác nhận tham dự, gửi lời chúc, bắn tim, xem ảnh lớn.
 *
 * Lưu ý: đây là trang tĩnh, không có server — dữ liệu khách nhập chỉ
 * lưu trong localStorage trên máy của chính khách đó. Muốn gom xác nhận
 * và lời chúc về một chỗ cần thêm backend (Google Form, Firebase, ...).
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const KEY = {
    rsvp: "wedding.rsvp",
    wishes: "wedding.wishes",
    hearts: "wedding.hearts",
  };

  const store = {
    get: (k, fallback) => {
      try { return JSON.parse(localStorage.getItem(k)) ?? fallback; }
      catch { return fallback; }
    },
    set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  };

  /* ================= Xác nhận tham dự ================= */
  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpDone = document.getElementById("rsvp-done");

  function showRsvp(r) {
    if (!r) return;
    rsvpDone.hidden = false;
    rsvpDone.textContent =
      r.attend === "yes"
        ? `Cảm ơn ${r.name}! Hẹn gặp bạn${r.count ? ` (${r.count} người)` : ""} trong ngày vui.`
        : `Cảm ơn ${r.name} đã báo. Rất tiếc vì bạn không thể đến.`;
  }

  rsvpForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const r = {
      name: rsvpForm.name.value.trim(),
      attend: rsvpForm.attend.value,
      count: rsvpForm.count.value,
      at: new Date().toISOString(),
    };
    if (!r.name) return;
    store.set(KEY.rsvp, r);
    showRsvp(r);
  });

  const savedRsvp = store.get(KEY.rsvp, null);
  if (savedRsvp) {
    rsvpForm.name.value = savedRsvp.name;
    rsvpForm.attend.value = savedRsvp.attend;
    rsvpForm.count.value = savedRsvp.count;
    showRsvp(savedRsvp);
  }

  /* ================= Lời chúc ================= */
  const wishList = document.getElementById("wishes");

  function renderWishes() {
    const all = [...cfg.sampleWishes, ...store.get(KEY.wishes, [])].slice(-5);
    wishList.innerHTML = all
      .map((w) => `<li><b>${escapeHtml(w.name)}</b>: ${escapeHtml(w.text)}</li>`)
      .join("");
  }

  document.getElementById("wish-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    const wish = { name: form.name.value.trim(), text: form.text.value.trim() };
    if (!wish.name || !wish.text) return;
    const list = store.get(KEY.wishes, []);
    list.push(wish);
    store.set(KEY.wishes, list.slice(-20));
    form.text.value = "";
    renderWishes();
  });

  renderWishes();

  /* ================= Bắn tim ================= */
  const heartBtn = document.getElementById("btn-heart");
  const heartCount = document.getElementById("heart-count");
  heartCount.textContent = store.get(KEY.hearts, 0);

  heartBtn.addEventListener("click", () => {
    const n = store.get(KEY.hearts, 0) + 1;
    store.set(KEY.hearts, n);
    heartCount.textContent = n;

    for (let i = 0; i < 6; i++) {
      const h = document.createElement("span");
      h.className = "flying-heart";
      h.textContent = "❤";
      h.style.setProperty("--dx", `${(Math.random() - 0.5) * 120}px`);
      h.style.animationDelay = `${i * 80}ms`;
      heartBtn.appendChild(h);
      h.addEventListener("animationend", () => h.remove());
    }
  });

  /* ================= Xem ảnh lớn ================= */
  const lightbox = document.getElementById("lightbox");
  document.querySelectorAll("img.zoomable").forEach((img) =>
    img.addEventListener("click", () => {
      lightbox.querySelector("img").src = img.src;
      lightbox.hidden = false;
    })
  );
  lightbox.addEventListener("click", () => (lightbox.hidden = true));
})();
