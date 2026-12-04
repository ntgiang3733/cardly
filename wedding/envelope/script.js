(() => {
  const W = window.WEDDING;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Tên khách từ URL (?to=...) ----------
  const guest = new URLSearchParams(location.search).get("to");
  if (guest) $$(".guest-name").forEach((el) => (el.textContent = guest));

  // ---------- Đổ dữ liệu ----------
  const date = new Date(W.weddingDate);
  const pad = (n) => String(n).padStart(2, "0");
  const dateStr = `${pad(date.getDate())} · ${pad(date.getMonth() + 1)} · ${date.getFullYear()}`;

  document.title = `Thiệp cưới ${W.groom.short} & ${W.bride.short}`;
  $(".initials").textContent = `${W.groom.short[0]}${W.bride.short[0]}`;
  $(".names-short").textContent = `${W.groom.short} & ${W.bride.short}`;
  $(".date-short").textContent = dateStr;
  $("#groom-name").textContent = W.groom.short;
  $("#bride-name").textContent = W.bride.short;
  $("#hero-date").textContent = dateStr;
  $("#groom-full").textContent = W.groom.full;
  $("#bride-full").textContent = W.bride.full;
  $("#groom-parents").textContent = W.groom.parents;
  $("#bride-parents").textContent = W.bride.parents;
  $("#groom-photo").style.backgroundImage = `url("${W.groom.photo}")`;
  $("#bride-photo").style.backgroundImage = `url("${W.bride.photo}")`;
  $("#footer-names").textContent = `${W.groom.full} & ${W.bride.full}`;

  $("#timeline").innerHTML = W.story.map((s) => `
    <div class="tl-item reveal">
      <div class="tl-card">
        ${s.img ? `<img src="${esc(s.img)}" alt="${esc(s.title)}" loading="lazy" />` : ""}
        <div>
          <span class="tl-date">${esc(s.date)}</span>
          <h4>${esc(s.title)}</h4>
          <p>${esc(s.text)}</p>
        </div>
      </div>
    </div>`).join("");

  $("#events").innerHTML = W.events.map((e) => `
    <div class="event-card reveal">
      <h3>${esc(e.name)}</h3>
      <p class="time">${esc(e.time)}</p>
      <p class="lunar">${esc(e.lunar || "")}</p>
      <p class="place">${esc(e.place)}</p>
      <p class="addr">${esc(e.address)}</p>
      <a class="btn outline" href="${esc(e.map)}" target="_blank" rel="noopener">📍 Xem bản đồ</a>
    </div>`).join("");

  $("#gallery").innerHTML = W.gallery.map((src, i) =>
    `<img class="reveal" src="${esc(src)}" alt="Ảnh cưới ${i + 1}" loading="lazy" />`).join("");

  $("#gifts").innerHTML = W.gifts.map((g) => `
    <div class="gift-card">
      <h4>${esc(g.side)}</h4>
      ${g.qr ? `<img class="qr" src="${esc(g.qr)}" alt="QR" />` : `<div class="qr" title="Thêm ảnh QR trong config.js"></div>`}
      <p>${esc(g.bank)}</p>
      <p class="acc">${esc(g.account)}</p>
      <p class="muted">${esc(g.holder)}</p>
      <button class="btn copy" data-copy="${esc(g.account)}">Sao chép STK</button>
    </div>`).join("");

  // ---------- Mở phong bì ----------
  const music = $("#bg-music");
  const musicBtn = $("#music-btn");
  if (W.music) music.src = W.music; else musicBtn.style.display = "none";

  const playMusic = () => music.play().then(() => musicBtn.classList.add("playing")).catch(() => {});
  musicBtn.addEventListener("click", () => {
    if (music.paused) playMusic();
    else { music.pause(); musicBtn.classList.remove("playing"); }
  });

  $("#seal").addEventListener("click", () => {
    $("#envelope").classList.add("open");
    if (W.music) playMusic();
    setTimeout(() => {
      $("#envelope-screen").classList.add("gone");
      document.body.classList.remove("locked");
      burstPetals(40);
    }, 1900);
  });

  // ---------- Đếm ngược ----------
  const cd = Object.fromEntries($$("[data-cd]").map((el) => [el.dataset.cd, el]));
  const tick = () => {
    let diff = Math.max(0, date - Date.now()) / 1000;
    const d = Math.floor(diff / 86400); diff %= 86400;
    const h = Math.floor(diff / 3600); diff %= 3600;
    const m = Math.floor(diff / 60);
    const s = Math.floor(diff % 60);
    cd.d.textContent = d; cd.h.textContent = pad(h); cd.m.textContent = pad(m); cd.s.textContent = pad(s);
  };
  tick(); setInterval(tick, 1000);

  // ---------- Hiện dần khi cuộn ----------
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
  }), { threshold: 0.15 });
  $$(".reveal").forEach((el) => io.observe(el));

  // ---------- Cánh hoa ----------
  const petals = $("#petals");
  function spawnPetal() {
    const p = document.createElement("span");
    p.className = "petal";
    const size = 8 + Math.random() * 10;
    p.style.cssText = `left:${Math.random() * 100}vw;width:${size}px;height:${size}px;` +
      `animation-duration:${6 + Math.random() * 6}s;--dx:${(Math.random() - 0.5) * 200}px;` +
      `background:${["#f2b8c0", "#f7d3d8", "#e9a3ad", "#fbe3c6"][Math.floor(Math.random() * 4)]}`;
    petals.appendChild(p);
    p.addEventListener("animationend", () => p.remove());
  }
  function burstPetals(n) { for (let i = 0; i < n; i++) setTimeout(spawnPetal, i * 80); }
  setInterval(() => !document.hidden && spawnPetal(), 900);

  // ---------- Lightbox ----------
  const lb = $("#lightbox");
  $("#gallery").addEventListener("click", (e) => {
    if (e.target.tagName !== "IMG") return;
    $("img", lb).src = e.target.src;
    lb.classList.add("show");
  });
  lb.addEventListener("click", () => lb.classList.remove("show"));
  document.addEventListener("keydown", (e) => e.key === "Escape" && lb.classList.remove("show"));

  // ---------- Toast ----------
  const toast = (msg) => {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  };

  // ---------- Sao chép STK ----------
  $("#gifts").addEventListener("click", (e) => {
    const b = e.target.closest(".copy"); if (!b) return;
    navigator.clipboard?.writeText(b.dataset.copy).then(() => toast("Đã sao chép số tài khoản ✓"));
  });

  // ---------- Lưu trữ (localStorage; thay bằng API/Google Sheet khi deploy) ----------
  const store = {
    get: (k) => JSON.parse(localStorage.getItem(k) || "[]"),
    push: (k, v) => localStorage.setItem(k, JSON.stringify([...store.get(k), v])),
  };

  // ---------- RSVP ----------
  const rsvpForm = $("#rsvp-form");
  if (guest) rsvpForm.name.value = guest;
  rsvpForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(rsvpForm));
    store.push("rsvp", { ...data, at: Date.now() });
    $("#rsvp-msg").textContent = data.attend === "no"
      ? `Cảm ơn ${data.name}, rất tiếc vì bạn không thể đến 💕`
      : `Cảm ơn ${data.name}! Hẹn gặp bạn tại lễ cưới 🎉`;
    if (data.attend !== "no") burstPetals(30);
  });

  // ---------- Sổ lưu bút ----------
  const defaultWishes = [
    { name: "Hương", msg: "Chúc hai bạn trăm năm hạnh phúc, sớm có em bé nhé! 💕", at: Date.now() - 86400000 },
    { name: "Tuấn", msg: "Cuối cùng cũng chốt đơn! Chúc mừng hai bạn 🥂", at: Date.now() - 3600000 },
  ];
  const renderWishes = () => {
    const all = [...defaultWishes, ...store.get("wishes")].sort((a, b) => b.at - a.at);
    $("#wishes").innerHTML = all.map((w) => `
      <div class="wish"><b>${esc(w.name)}</b><small>${new Date(w.at).toLocaleDateString("vi-VN")}</small><p>${esc(w.msg)}</p></div>`).join("");
  };
  renderWishes();
  const wishForm = $("#wish-form");
  if (guest) wishForm.name.value = guest;
  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(wishForm));
    store.push("wishes", { ...data, at: Date.now() });
    wishForm.msg.value = "";
    renderWishes();
    toast("Cảm ơn lời chúc của bạn 💌");
  });
})();
