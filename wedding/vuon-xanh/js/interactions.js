/**
 * Tương tác của khách: ký tên, xác nhận tham dự, gửi lời chúc, bắn tim,
 * hộp mừng cưới, xem ảnh lớn.
 *
 * Lưu ý: đây là trang tĩnh, không có server — dữ liệu khách nhập chỉ
 * lưu trong localStorage trên máy của chính khách đó. Muốn gom lời
 * chúc / xác nhận về một chỗ cần thêm backend (Google Form, Firebase, ...).
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const KEY = {
    signatures: "wedding.signatures",
    wishes: "wedding.wishes",
    hearts: "wedding.hearts",
    rsvp: "wedding.rsvp",
  };

  const store = {
    get: (k, fallback) => {
      try { return JSON.parse(localStorage.getItem(k)) ?? fallback; }
      catch { return fallback; }
    },
    set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  };

  /* ================= Ký tên ================= */
  const modal = document.getElementById("sign-modal");
  const canvas = document.getElementById("sign-pad");
  const ctx = canvas.getContext("2d");
  const sigBox = document.getElementById("signatures");
  const sigHint = document.getElementById("sign-hint");

  function renderSignatures() {
    const list = store.get(KEY.signatures, []);
    sigBox.innerHTML = "";
    sigHint.hidden = list.length > 0;
    list.forEach((src, i) => {
      const img = document.createElement("img");
      img.src = src;
      // Rải chữ ký quanh khung theo vị trí cố định (theo chỉ số) để không nhảy lung tung
      const spots = [[4, 6], [52, 8], [6, 38], [54, 40], [4, 70], [52, 72]];
      const [x, y] = spots[i % spots.length];
      img.style.left = x + "%";
      img.style.top = y + "%";
      sigBox.appendChild(img);
    });
  }

  function clearPad() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 4;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.strokeStyle = "#111";
  }

  let drawing = false;
  let dirty = false;
  const point = (e) => {
    const r = canvas.getBoundingClientRect();
    return [(e.clientX - r.left) * (canvas.width / r.width), (e.clientY - r.top) * (canvas.height / r.height)];
  };
  canvas.addEventListener("pointerdown", (e) => {
    drawing = dirty = true;
    canvas.setPointerCapture(e.pointerId);
    ctx.beginPath();
    ctx.moveTo(...point(e));
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!drawing) return;
    ctx.lineTo(...point(e));
    ctx.stroke();
  });
  ["pointerup", "pointercancel"].forEach((ev) => canvas.addEventListener(ev, () => (drawing = false)));

  const openSign = () => {
    clearPad();
    dirty = false;
    modal.showModal();
  };
  document.getElementById("btn-sign").addEventListener("click", openSign);
  document.querySelector(".guestbook__frame").addEventListener("click", openSign);

  modal.addEventListener("click", (e) => {
    const action = e.target.dataset.action;
    if (action === "clear") { clearPad(); dirty = false; }
    if (action === "close") modal.close();
    if (action === "save") {
      if (dirty) {
        const list = store.get(KEY.signatures, []);
        list.push(canvas.toDataURL("image/png"));
        store.set(KEY.signatures, list.slice(-6));
        renderSignatures();
      }
      modal.close();
    }
  });

  renderSignatures();

  /* ================= Xác nhận tham dự ================= */
  const rsvpSection = document.getElementById("rsvp-section");
  if (!cfg.rsvp || !cfg.rsvp.enabled) {
    rsvpSection.remove();
  } else {
    const form = document.getElementById("rsvp-form");
    const countSel = document.getElementById("rsvp-count");
    const done = document.getElementById("rsvp-done");
    countSel.innerHTML = Array.from({ length: cfg.rsvp.maxGuests || 5 }, (_, i) => `<option value="${i + 1}">${i + 1} người</option>`).join("");

    const guest = new URLSearchParams(location.search).get("to");
    if (guest) form.name.value = guest;

    const showDone = (r) => {
      done.hidden = false;
      done.textContent = r.attend === "yes"
        ? `Cảm ơn ${r.name}! Hẹn gặp bạn (${r.count} người) tại hôn lễ.`
        : `Cảm ơn ${r.name} đã báo. Hẹn gặp bạn dịp khác nhé!`;
    };

    const saved = store.get(KEY.rsvp, null);
    if (saved) {
      form.name.value = saved.name;
      form.attend.value = saved.attend;
      countSel.value = saved.count;
      showDone(saved);
    }

    form.addEventListener("change", () => (countSel.disabled = form.attend.value === "no"));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const r = { name: form.name.value.trim(), attend: form.attend.value, count: Number(countSel.value), at: Date.now() };
      if (!r.name) return;
      store.set(KEY.rsvp, r);
      showDone(r);
    });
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
      const h = document.createElement("img");
      h.className = "flying-heart";
      h.src = "assets/decor/heart.png";
      h.alt = "";
      h.style.setProperty("--dx", `${(Math.random() - 0.5) * 120}px`);
      h.style.animationDelay = `${i * 80}ms`;
      heartBtn.appendChild(h);
      h.addEventListener("animationend", () => h.remove());
    }
  });

  /* ================= Hộp mừng cưới ================= */
  const accounts = (cfg.gift && cfg.gift.accounts) || [];
  if (accounts.length) {
    const giftBtn = document.getElementById("btn-gift");
    const giftModal = document.getElementById("gift-modal");
    giftBtn.hidden = false;
    document.getElementById("gift-list").innerHTML = accounts
      .map(
        (a) => `
        <div class="gift">
          ${a.qr ? `<img src="${escapeHtml(a.qr)}" alt="QR ${escapeHtml(a.owner || "")}">` : ""}
          <p><b>${escapeHtml(a.owner || "")}</b></p>
          <p>${escapeHtml(a.bank || "")}</p>
          <p class="gift__number">${escapeHtml(a.number || "")}</p>
          <p>${escapeHtml(a.name || "")}</p>
          <button class="btn btn--ghost" type="button" data-copy="${escapeHtml(a.number || "")}">Sao chép số tài khoản</button>
        </div>`
      )
      .join("");
    giftBtn.addEventListener("click", () => giftModal.showModal());
    giftModal.addEventListener("click", (e) => {
      if (e.target.dataset.action === "close") giftModal.close();
      const num = e.target.dataset.copy;
      if (num && navigator.clipboard) {
        navigator.clipboard.writeText(num).then(() => (e.target.textContent = "Đã sao chép ✓")).catch(() => {});
      }
    });
  }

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
