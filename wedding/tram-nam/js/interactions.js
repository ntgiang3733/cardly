/**
 * Tương tác của khách: xác nhận tham dự, gửi lời chúc, bắn tim, hộp mừng cưới, xem ảnh lớn.
 *
 * Lưu ý: đây là trang tĩnh, không có server — dữ liệu khách nhập chỉ
 * lưu trong localStorage trên máy của chính khách đó. Muốn gom lời
 * chúc / xác nhận về một chỗ cần thêm backend (Google Form, Firebase, ...).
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
        ? `Cảm ơn ${r.name}! Hẹn gặp bạn (${r.guests} người) trong ngày vui nhé.`
        : `Cảm ơn ${r.name} đã báo tin. Mong sớm gặp lại bạn!`;
  }

  const savedRsvp = store.get(KEY.rsvp, null);
  if (savedRsvp) {
    rsvpForm.name.value = savedRsvp.name;
    rsvpForm.attend.value = savedRsvp.attend;
    rsvpForm.guests.value = savedRsvp.guests;
    showRsvp(savedRsvp);
  } else {
    const guest = new URLSearchParams(location.search).get("to");
    if (guest) rsvpForm.name.value = guest;
  }

  // Không tham dự thì khoá ô số người
  const syncGuests = () => (rsvpForm.guests.disabled = rsvpForm.attend.value === "no");
  rsvpForm.querySelectorAll('[name="attend"]').forEach((r) => r.addEventListener("change", syncGuests));
  syncGuests();

  rsvpForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const r = {
      name: rsvpForm.name.value.trim(),
      attend: rsvpForm.attend.value,
      guests: rsvpForm.guests.value,
    };
    if (!r.name) return;
    store.set(KEY.rsvp, r);
    showRsvp(r);
  });

  /* ================= Lời chúc (bong bóng nổi, xoay vòng) ================= */
  const wishList = document.getElementById("wishes");
  const VISIBLE = 3;
  let offset = 0;

  const allWishes = () => [...cfg.sampleWishes, ...store.get(KEY.wishes, [])];

  function renderWishes() {
    const all = allWishes();
    if (!all.length) return (wishList.innerHTML = "");
    const shown = [];
    for (let i = 0; i < Math.min(VISIBLE, all.length); i++) shown.push(all[(offset + i) % all.length]);
    wishList.innerHTML = shown
      .map((w) => `<li><b>${escapeHtml(w.name)}</b>: ${escapeHtml(w.text)}</li>`)
      .join("");
  }

  setInterval(() => {
    offset = (offset + 1) % Math.max(1, allWishes().length);
    renderWishes();
  }, 3500);

  document.getElementById("wish-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    const wish = { name: form.name.value.trim(), text: form.text.value.trim() };
    if (!wish.name || !wish.text) return;
    const list = store.get(KEY.wishes, []);
    list.push(wish);
    store.set(KEY.wishes, list.slice(-20));
    form.text.value = "";
    // Hiện lời chúc vừa gửi ở cuối danh sách đang hiển thị
    offset = (allWishes().length - VISIBLE + allWishes().length) % allWishes().length;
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

  /* ================= Hộp mừng cưới ================= */
  const giftBtn = document.getElementById("btn-gift");
  const giftModal = document.getElementById("gift-modal");

  if (cfg.gift && cfg.gift.accounts && cfg.gift.accounts.length) {
    giftBtn.hidden = false;
    document.getElementById("gift-list").innerHTML = cfg.gift.accounts
      .map(
        (a) => `
        <div class="gift">
          <p class="gift__label">${escapeHtml(a.label)}</p>
          <p>${escapeHtml(a.bank)}</p>
          <p class="gift__number">${escapeHtml(a.number)}</p>
          <p>${escapeHtml(a.holder)}</p>
          <button class="btn btn--ghost" type="button" data-copy="${escapeHtml(a.number)}">Sao chép số tài khoản</button>
        </div>`
      )
      .join("");
    giftBtn.addEventListener("click", () => giftModal.showModal());
    giftModal.addEventListener("click", (e) => {
      if (e.target === giftModal || e.target.dataset.action === "close") giftModal.close();
      const num = e.target.dataset.copy;
      if (num) {
        (navigator.clipboard ? navigator.clipboard.writeText(num) : Promise.reject())
          .then(() => (e.target.textContent = "Đã sao chép ✓"))
          .catch(() => (e.target.textContent = num));
      }
    });
  }

  /* ================= Xem ảnh lớn ================= */
  const lightbox = document.getElementById("lightbox");
  document
    .querySelectorAll(".film__photo, .chapter__photo, .profile__large, .profile__small, .hero__pic, .story__pin, .rsvp__side")
    .forEach((img) =>
      img.addEventListener("click", () => {
        lightbox.querySelector("img").src = img.src;
        lightbox.hidden = false;
      })
    );
  lightbox.addEventListener("click", () => (lightbox.hidden = true));
})();
