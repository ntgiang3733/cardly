/**
 * Tương tác của khách: xác nhận tham dự, lời chúc, bắn tim, mừng cưới, xem ảnh lớn.
 * Xác nhận và lời chúc ghi vào Google Sheet (js/sheet.js); số tim chỉ lưu trên máy của khách.
 */
(function () {
  const SEND_FAILED = "Chưa gửi được, bạn thử lại giúp mình nhé.";

  /** Khoá form trong lúc gửi để tránh gửi trùng. */
  async function submit(form, data) {
    const btn = form.querySelector("[type=submit]");
    btn.disabled = true;
    try {
      await window.Sheet.send(data);
      return true;
    } catch (err) {
      console.error("Gửi Google Sheet lỗi:", err);
      return false;
    } finally {
      btn.disabled = false;
    }
  }

  /* ================= Xác nhận tham dự ================= */
  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpDone = document.getElementById("rsvp-done");

  rsvpForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const { name: nameEl, attend, count } = rsvpForm.elements;
    const r = { type: "rsvp", name: nameEl.value.trim(), attend: attend.value, count: count.value };
    if (!r.name) return;
    rsvpDone.hidden = false;
    rsvpDone.textContent = "Đang gửi…";
    if (!(await submit(rsvpForm, r))) {
      rsvpDone.textContent = SEND_FAILED;
      return;
    }
    rsvpDone.textContent =
      r.attend === "yes"
        ? `Cảm ơn ${r.name}! Hẹn gặp bạn trong ngày vui.`
        : `Cảm ơn ${r.name} đã báo. Rất tiếc vì bạn không thể đến.`;
  });

  /* ================= Lời chúc (luôn hiện ở chân màn hình) ================= */
  const wishBox = document.getElementById("wishes");
  const wishForm = document.getElementById("wish-form");
  const wishStatus = document.getElementById("wish-status");
  let wishes = [];

  /** Danh sách dài hơn khung thì nhân đôi và cuộn lên liên tục (CSS .is-looping), lặp không thấy mối nối. */
  function renderWishes() {
    const items = wishes
      .map((w) => `<li><span><b>${escapeHtml(w.name)}</b>: ${escapeHtml(w.text)}</span></li>`)
      .join("");
    wishBox.classList.remove("is-looping");
    wishBox.innerHTML = `<ul>${items}</ul>`;
    const list = wishBox.firstElementChild;
    if (list.offsetHeight <= wishBox.clientHeight) return;
    wishBox.style.setProperty("--loop", `${Math.round(list.offsetHeight / 18)}s`); // 18px mỗi giây
    list.insertAdjacentHTML("beforeend", items.replaceAll("<li>", '<li aria-hidden="true">'));
    wishBox.classList.add("is-looping");
  }

  window.Sheet.wishes()
    .then((list) => {
      wishes = [...list, ...wishes]; // giữ lời chúc khách vừa gửi trong lúc đang tải
      renderWishes();
    })
    .catch((err) => console.error("Tải lời chúc lỗi:", err));

  let statusTimer;
  function showWishStatus(text) {
    wishStatus.textContent = text;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => (wishStatus.textContent = ""), 4000);
  }

  wishForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const { name: nameEl, text: textEl } = wishForm.elements;
    const wish = { name: nameEl.value.trim(), text: textEl.value.trim() };
    if (!wish.name || !wish.text) return;
    if (!(await submit(wishForm, { type: "wish", ...wish }))) {
      showWishStatus(SEND_FAILED);
      return;
    }
    textEl.value = "";
    wishes.unshift(wish); // đưa lên đầu để khách thấy ngay lời chúc của mình
    renderWishes();
    showWishStatus("Cảm ơn lời chúc của bạn ❤");
  });

  /* ================= Bắn tim ================= */
  const heartBtn = document.getElementById("btn-heart");
  const heartCount = document.getElementById("heart-count");
  const HEART_KEY = "dothanh-minhtam.hearts";
  let hearts = 0;
  try { hearts = Number(localStorage.getItem(HEART_KEY)) || 0; } catch { /* trình duyệt chặn lưu trữ */ }
  heartCount.textContent = hearts;

  heartBtn.addEventListener("click", () => {
    heartCount.textContent = ++hearts;
    try { localStorage.setItem(HEART_KEY, hearts); } catch { /* như trên */ }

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

  /* ================= Mừng cưới: chép số tài khoản ================= */
  document.querySelectorAll("[data-copy]").forEach((btn) =>
    btn.addEventListener("click", async () => {
      const label = btn.textContent;
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = "Đã chép ✓";
      } catch {
        btn.textContent = "Nhấn giữ số để chép";
      }
      btn.disabled = true;
      setTimeout(() => { btn.textContent = label; btn.disabled = false; }, 1800);
    })
  );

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
