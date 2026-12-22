/**
 * Tương tác của khách: xác nhận tham dự (RSVP), gửi lời chúc, bắn tim, xem ảnh lớn.
 *
 * Lưu ý: đây là trang tĩnh, không có server — dữ liệu khách nhập chỉ
 * lưu trong localStorage trên máy của chính khách đó. Muốn gom RSVP /
 * lời chúc về một chỗ cần thêm backend (Google Form, Firebase, ...).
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

  const guest = new URLSearchParams(location.search).get("to") || "";

  /* ================= Xác nhận tham dự ================= */
  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpDone = document.getElementById("rsvp-done");

  function showRsvp(r) {
    if (!r) return;
    rsvpDone.hidden = false;
    rsvpDone.textContent = r.attend === "yes"
      ? `Cảm ơn ${r.name}! Hẹn gặp bạn${r.count ? ` (${r.count} người)` : ""} trong ngày vui.`
      : `Cảm ơn ${r.name} đã báo tin. Hẹn gặp bạn dịp khác nhé!`;
  }

  const savedRsvp = store.get(KEY.rsvp, null);
  if (savedRsvp) {
    rsvpForm.name.value = savedRsvp.name;
    rsvpForm.attend.value = savedRsvp.attend;
    rsvpForm.count.value = savedRsvp.count;
    showRsvp(savedRsvp);
  } else if (guest) {
    rsvpForm.name.value = guest;
  }

  rsvpForm.addEventListener("change", () => {
    rsvpForm.count.disabled = rsvpForm.attend.value === "no";
  });

  rsvpForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const r = {
      name: rsvpForm.name.value.trim(),
      attend: rsvpForm.attend.value,
      count: rsvpForm.attend.value === "yes" ? rsvpForm.count.value : "",
    };
    if (!r.name) return;
    store.set(KEY.rsvp, r);
    showRsvp(r);
  });

  /* ================= Lời chúc ================= */
  const wishList = document.getElementById("wishes");
  const wishForm = document.getElementById("wish-form");
  if (guest) wishForm.name.value = guest;

  // Hiện lần lượt từng lời chúc, giữ tối đa 4 bong bóng trên màn hình
  let queue = [];
  let cursor = 0;

  function allWishes() {
    return [...cfg.sampleWishes, ...store.get(KEY.wishes, [])];
  }

  function pushBubble(w) {
    const li = document.createElement("li");
    li.innerHTML = `<b>${escapeHtml(w.name)}</b>: ${escapeHtml(w.text)}`;
    wishList.appendChild(li);
    while (wishList.children.length > 4) wishList.firstElementChild.remove();
  }

  function cycle() {
    if (!queue.length) return;
    pushBubble(queue[cursor % queue.length]);
    cursor++;
  }

  queue = allWishes();
  queue.slice(-4).forEach(pushBubble);
  cursor = 0;
  setInterval(cycle, 3500);

  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const wish = { name: wishForm.name.value.trim(), text: wishForm.text.value.trim() };
    if (!wish.name || !wish.text) return;
    const list = store.get(KEY.wishes, []);
    list.push(wish);
    store.set(KEY.wishes, list.slice(-20));
    wishForm.text.value = "";
    queue = allWishes();
    pushBubble(wish);
  });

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
  document.querySelectorAll(".zoomable").forEach((img) =>
    img.addEventListener("click", () => {
      lightbox.querySelector("img").src = img.src;
      lightbox.hidden = false;
    })
  );
  lightbox.addEventListener("click", () => (lightbox.hidden = true));
})();
