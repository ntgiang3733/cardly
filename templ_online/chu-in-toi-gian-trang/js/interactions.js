/**
 * Tương tác của khách: ký tên, gửi lời chúc, bắn tim, xem ảnh lớn.
 *
 * Lưu ý: đây là trang tĩnh, không có server — dữ liệu khách nhập chỉ
 * lưu trong localStorage trên máy của chính khách đó. Muốn gom lời
 * chúc về một chỗ cần thêm backend (Google Form, Firebase, ...).
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const KEY = {
    signatures: "wedding.signatures",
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

  /* ================= Ký tên ================= */
  const modal = document.getElementById("sign-modal");
  const canvas = document.getElementById("sign-pad");
  const ctx = canvas.getContext("2d");
  const sigBox = document.getElementById("signatures");

  function renderSignatures() {
    const list = store.get(KEY.signatures, []);
    sigBox.innerHTML = "";
    list.forEach((src, i) => {
      const img = document.createElement("img");
      img.src = src;
      // Rải chữ ký quanh khung theo vị trí cố định (theo chỉ số) để không nhảy lung tung
      const spots = [[4, 4], [52, 6], [6, 70], [54, 72], [28, 82], [30, 2]];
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

  document.getElementById("btn-sign").addEventListener("click", () => {
    clearPad();
    dirty = false;
    modal.showModal();
  });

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
  document.querySelectorAll(".gallery img, .cover__photo, .ceremony__photo").forEach((img) =>
    img.addEventListener("click", () => {
      lightbox.querySelector("img").src = img.src;
      lightbox.hidden = false;
    })
  );
  lightbox.addEventListener("click", () => (lightbox.hidden = true));
})();
