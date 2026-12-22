/* Dựng thiệp từ window.CARD (js/config.js) + tương tác. Không cần build. */
(() => {
  "use strict";
  const C = window.CARD;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const params = new URLSearchParams(location.search);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Ngôn ngữ ---------- */
  let lang = params.get("lang") === "zh" ? "zh" : params.get("lang") === "vi" ? "vi" : C.lang || "vi";
  // Chữ song ngữ { vi, zh } → chuỗi theo ngôn ngữ đang chọn
  const t = (v) => (v && typeof v === "object" && ("vi" in v || "zh" in v) ? v[lang] ?? v.vi : v);

  const UI = {
    vi: {
      to: "Gửi", tapToOpen: "Chạm vào con dấu để mở thiệp",
      cdD: "Ngày", cdH: "Giờ", cdM: "Phút", cdS: "Giây",
      groomSide: "NHÀ TRAI", brideSide: "NHÀ GÁI", map: "Chỉ đường",
      groom: "Chú rể", bride: "Cô dâu",
      namePh: "Tên của bạn", msgPh: "Gửi lời nhắn đến dâu rể", yes: "Có, tôi sẽ tham dự", no: "Không, tôi không thể tham dự",
      guestsPh: "Số người tham dự", guestOf: "Khách mời của", submit: "GỬI LỜI NHẮN VÀ XÁC NHẬN",
      gift: "GỬI QUÀ MỪNG CƯỚI", giftTitle: "Hộp mừng cưới", copy: "Sao chép số tài khoản", copied: "Đã sao chép ✓",
      needName: "Bạn vui lòng nhập tên nhé.", sending: "Đang gửi…",
      thanksYes: "Cảm ơn bạn! Hẹn gặp bạn trong ngày vui nhé ♥", thanksNo: "Cảm ơn lời nhắn của bạn ♥",
      failed: "Chưa gửi được, bạn thử lại giúp mình nhé.", switchTo: "中文",
    },
    zh: {
      to: "致", tapToOpen: "輕觸封蠟 · 開啟喜帖",
      cdD: "天", cdH: "時", cdM: "分", cdS: "秒",
      groomSide: "男方家長", brideSide: "女方家長", map: "導航",
      groom: "新郎", bride: "新娘",
      namePh: "您的姓名", msgPh: "給新人的祝福", yes: "我會出席", no: "很遺憾無法出席",
      guestsPh: "出席人數", guestOf: "您是哪一方的賓客", submit: "送出祝福與回覆",
      gift: "禮金祝福", giftTitle: "禮金", copy: "複製帳號", copied: "已複製 ✓",
      needName: "請輸入您的姓名。", sending: "傳送中…",
      thanksYes: "謝謝您！期待在婚禮上與您相見 ♥", thanksNo: "謝謝您的祝福 ♥",
      failed: "傳送失敗，請再試一次。", switchTo: "Tiếng Việt",
    },
  };
  const ui = (k) => UI[lang][k];

  /* ---------- Ngày giờ (đọc theo múi giờ ghi trong event.date) ---------- */
  const when = new Date(C.event.date);
  const tz = C.event.date.match(/([+-])(\d\d):(\d\d)$/);
  const offset = tz ? (tz[1] === "-" ? -1 : 1) * (+tz[2] * 60 + +tz[3]) : 420;
  const local = new Date(when.getTime() + offset * 60e3);
  const Y = local.getUTCFullYear(), M = local.getUTCMonth(), D = local.getUTCDate();
  const hh = local.getUTCHours(), mm = local.getUTCMinutes(), wd = local.getUTCDay();
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const VI_WD = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  const guestParam = params.get("to")?.trim().slice(0, 60) || "";

  const withZh = (p) => ({ ...p, display: p.zhName ? `${p.name} · ${p.zhName}` : p.name });
  const data = () => ({
    ...C,
    groom: withZh(C.groom),
    bride: withZh(C.bride),
    guest: guestParam || t(C.defaultGuest),
    dateDots: `${pad(D)}.${pad(M + 1)}.${Y}`,
    dateShort: `${pad(D)}.${pad(M + 1)}.${Y}`,
    timeText: lang === "zh" ? `${hh < 12 ? "上午" : "下午"} ${hh % 12 || 12}:${pad(mm)}` : `${pad(hh)} giờ ${pad(mm)}`,
    weekday: lang === "zh" ? `星期${"日一二三四五六"[wd]}` : VI_WD[wd],
    lunarText: window.Lunar ? window.Lunar.text(Y, M + 1, D, lang) : "",
    monthName: MONTHS[M],
    routeText: `${C.flight.from} ✈ ${C.flight.to} · Wedding Flight`,
    routeLong: `${C.flight.from} ✈ ${C.flight.to}`,
    flightLine: `FLIGHT ${C.flight.number} · ${C.flight.from} → ${C.flight.to}`,
  });
  const get = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);

  /* ---------- Đổ nội dung (gọi lại khi đổi ngôn ngữ) ---------- */
  function render() {
    const d = data();
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "vi";
    $$("[data-bind]").forEach((el) => {
      const v = t(get(d, el.dataset.bind)) ?? "";
      if (el.hasAttribute("data-html")) el.innerHTML = v;
      else el.textContent = v;
    });
    $$("[data-i18n]").forEach((el) => { el.textContent = ui(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = ui(el.dataset.i18nPh); });
    $("#langBtn").textContent = ui("switchTo");
    const sel = $("#guestOf"), picked = sel.selectedIndex;
    sel.innerHTML = `<option value="">${esc(ui("guestOf"))}</option>` +
      C.rsvp.guestOf.map((o) => `<option value="${esc(o.vi ?? o)}">${esc(t(o))}</option>`).join("");
    sel.selectedIndex = Math.max(0, picked);
    $("#giftList").innerHTML = C.gifts.map(giftCard).join("");
  }

  const vietQr = (g) =>
    `https://img.vietqr.io/image/${encodeURIComponent(g.bankId)}-${encodeURIComponent(String(g.number).replace(/\s/g, ""))}-compact2.png?accountName=${encodeURIComponent(g.holder || "")}`;
  const giftCard = (g) => {
    // Mã QR VietQR chỉ tạo khi đã điền số tài khoản thật (toàn chữ số)
    const qr = g.qr || (g.bankId && /^\d[\d\s]*$/.test(g.number) ? vietQr(g) : "");
    return `<div class="gift"><h4>${esc(t(g.title))}</h4>` +
      (qr ? `<img src="${esc(qr)}" alt="QR" loading="lazy">` : "") +
      `<div>${esc(g.bank)}</div><div class="gift__num">${esc(g.number)}</div><div>${esc(g.holder)}</div>` +
      `<button type="button" data-copy="${esc(g.number)}">${esc(ui("copy"))}</button></div>`;
  };

  $$("[data-src]").forEach((el) => { el.src = get(C, el.dataset.src) || ""; });
  $$("[data-href]").forEach((el) => { el.href = get(C, el.dataset.href) || "#"; });
  if (guestParam) document.title = `${guestParam} — ${document.title}`;
  render();

  $("#langBtn").onclick = () => {
    lang = lang === "zh" ? "vi" : "zh";
    params.set("lang", lang);
    history.replaceState(null, "", `${location.pathname}?${params}${location.hash}`);
    render();
  };

  /* ---------- Khung 380px co giãn theo màn hình ---------- */
  const card = $("#card");
  const fit = () => { card.style.zoom = (Math.min(document.documentElement.clientWidth, 480) / 380).toFixed(4); };
  fit();
  addEventListener("resize", fit);

  /* ---------- Đếm ngược ---------- */
  const cd = Object.fromEntries($$("[data-cd]").map((el) => [el.dataset.cd, el]));
  const tick = () => {
    let s = Math.max(0, Math.floor((when - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600); s %= 3600;
    cd.d.textContent = pad(d);
    cd.h.textContent = pad(h);
    cd.m.textContent = pad(Math.floor(s / 60));
    cd.s.textContent = pad(s % 60);
  };
  tick();
  setInterval(tick, 1000);

  /* ---------- Tờ lịch tháng cưới (tuần bắt đầu thứ hai) ---------- */
  const first = (new Date(Date.UTC(Y, M, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(Y, M + 1, 0)).getUTCDate();
  $("#calendar").innerHTML =
    ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => `<span class="wd">${d}</span>`).join("") +
    "<span></span>".repeat(first) +
    Array.from({ length: days }, (_, i) => `<span class="day${i + 1 === D ? " on" : ""}">${i + 1}</span>`).join("");

  /* ---------- Dresscode ---------- */
  $("#dresscode").innerHTML = C.dresscode.map((c) => `<span style="background:${esc(c)}"></span>`).join("");

  /* ---------- Album 2 cột (cao/thấp xen kẽ) ---------- */
  const album = $("#album");
  const cols = [[], []];
  C.album.forEach((p, i) => cols[i % 2].push({ ...p, i }));
  album.innerHTML = cols
    .map((col, c) =>
      `<div class="album__col">${col
        .map((p, k) =>
          `<button class="album__item" type="button" data-i="${p.i}" style="--f:${(k + c) % 2 ? 2 : 3}">` +
          `<img src="${esc(p.src)}" alt="" loading="lazy" style="object-position:${esc(p.pos || "50% 50%")}"></button>`)
        .join("")}</div>`)
    .join("");
  album.style.height = `${Math.ceil(C.album.length / 2) * 192 + 1}px`;

  /* ---------- Xem ảnh lớn ---------- */
  const lb = $("#lightbox"), lbImg = $("img", lb);
  let cur = 0;
  const show = (i) => { cur = (i + C.album.length) % C.album.length; lbImg.src = C.album[cur].src; };
  const closeLb = () => { lb.hidden = true; document.body.classList.remove("locked"); };
  album.addEventListener("click", (e) => {
    const b = e.target.closest(".album__item");
    if (!b) return;
    show(+b.dataset.i);
    lb.hidden = false;
    document.body.classList.add("locked");
  });
  $(".prev", lb).onclick = () => show(cur - 1);
  $(".next", lb).onclick = () => show(cur + 1);
  $(".lightbox__close", lb).onclick = closeLb;
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  let x0 = null;
  lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });

  /* ---------- Hiện dần khi cuộn tới ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }),
    { threshold: 0.15 }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- Nhạc nền ---------- */
  const audio = $("#music"), musicBtn = $("#musicBtn");
  const play = () => audio.play().then(() => musicBtn.classList.add("playing")).catch(() => {});
  if (C.music) {
    audio.src = C.music;
    musicBtn.hidden = false;
    musicBtn.onclick = () => (audio.paused ? play() : (audio.pause(), musicBtn.classList.remove("playing")));
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && !audio.paused) { audio.pause(); audio.dataset.resume = "1"; }
      else if (!document.hidden && audio.dataset.resume) { delete audio.dataset.resume; play(); }
    });
  }

  /* ---------- Trái tim ---------- */
  const heartsBox = $("#hearts");
  const HEART_COLORS = ["#e8a1a8", "#d4626f", "#f3c1c6", "#c98b6b", "#b03a2e"];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  function heart(cls, style) {
    const h = document.createElement("span");
    h.className = `heart ${cls}`;
    h.textContent = "♥";
    Object.entries(style).forEach(([k, v]) => h.style.setProperty(k, v));
    h.addEventListener("animationend", () => h.remove());
    heartsBox.appendChild(h);
  }
  function fallingHearts() {
    if (reduced) return;
    setInterval(() => {
      if (document.hidden || heartsBox.childElementCount > 18) return;
      heart("", {
        left: `${rnd(0, 100)}%`, "--s": `${rnd(10, 22)}px`, "--c": pick(HEART_COLORS),
        "--t": `${rnd(7, 12)}s`, "--sx": `${rnd(-40, 40)}px`, "--rot": `${rnd(-200, 200)}deg`,
      });
    }, 900);
  }
  function burstHearts(x, y) {
    if (reduced) return;
    for (let i = 0; i < 18; i++) {
      const a = rnd(-Math.PI, 0), r = rnd(90, 220);
      heart("burst", {
        left: `${x}px`, top: `${y}px`, "--s": `${rnd(12, 24)}px`, "--c": pick(HEART_COLORS),
        "--bx": `${Math.cos(a) * r}px`, "--by": `${Math.sin(a) * r}px`, "--rot": `${rnd(-90, 90)}deg`,
      });
    }
  }

  /* ---------- Máy bay bay dọc đường bay ---------- */
  const trail = $(".flight__line"), trailMask = $(".flight__mask"), plane = $(".flight__plane");
  const trailLen = trail.getTotalLength();
  trailMask.style.strokeDasharray = trailLen;
  trailMask.style.strokeDashoffset = trailLen;
  function flyPlane(ms = 2600) {
    if (reduced) return;
    const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms), e = ease(k), at = trailLen * e;
      const p = trail.getPointAtLength(at), q = trail.getPointAtLength(Math.min(trailLen, at + 1));
      const deg = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
      plane.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${deg}) scale(${0.6 + 0.8 * e})`);
      plane.style.opacity = k < 0.08 ? k / 0.08 : k > 0.85 ? (1 - k) / 0.15 : 1;
      trailMask.style.strokeDashoffset = trailLen * (1 - e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Mở phong bì ---------- */
  const hero = $("#hero");
  let opened = false;
  const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
  async function openEnvelope() {
    if (opened) return;
    opened = true;
    if (C.music) play();
    const s = $("#openBtn").getBoundingClientRect();
    burstHearts(s.left + s.width / 2, s.top + s.height / 2);
    hero.classList.add("seal-broken");               // con dấu bật ra
    await wait(350);
    hero.classList.add("flap-half");                 // nắp bật lên tới giữa chừng
    await wait(350);
    hero.classList.remove("is-closed", "flap-half"); // nắp ra sau, ảnh trượt ra khỏi phong bì
    await wait(500);
    flyPlane();                                      // máy bay cất cánh
    document.body.classList.remove("locked");
    fallingHearts();
    await wait(2700);
    hero.classList.add("flown");
  }
  $("#openBtn").addEventListener("click", (e) => { e.stopPropagation(); openEnvelope(); });
  hero.addEventListener("click", () => { if (!opened) openEnvelope(); });

  /* ---------- Xác nhận tham dự ---------- */
  const form = $("#rsvp"), f = form.elements, toastEl = $("#toast");
  let toastT;
  const toast = (msg, ms = 3500) => {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    if (ms) toastT = setTimeout(() => toastEl.classList.remove("show"), ms);
  };
  if (guestParam) f.name.value = guestParam;
  form.addEventListener("change", () => form.classList.toggle("no-guests", f.attend.value === "no"));
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = f.name.value.trim();
    if (!name) { toast(ui("needName")); f.name.focus(); return; }
    const attend = f.attend.value;
    const payload = {
      name,
      message: f.message.value.trim(),
      attend,
      guests: attend === "yes" ? Math.min(10, Math.max(1, parseInt(f.guests.value, 10) || 1)) : 0,
      guestOf: f.guestOf.value,
      to: guestParam,
      lang,
    };
    const btn = $("button", form);
    btn.disabled = true;
    toast(ui("sending"), 0);
    try {
      if (C.rsvp.endpoint) {
        // text/plain để không bị CORS preflight với Google Apps Script
        const opts = { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) };
        try { await fetch(C.rsvp.endpoint, opts); }
        catch (err) { if (err instanceof TypeError) await fetch(C.rsvp.endpoint, { ...opts, mode: "no-cors" }); else throw err; }
      }
      localStorage.setItem("na04-rsvp", JSON.stringify({ ...payload, at: Date.now() }));
      toast(ui(attend === "yes" ? "thanksYes" : "thanksNo"));
    } catch {
      toast(ui("failed"));
    } finally {
      btn.disabled = false;
    }
  });

  /* ---------- Quà mừng ---------- */
  const modal = $("#giftModal");
  const closeModal = () => { modal.hidden = true; document.body.classList.remove("locked"); };
  $("#giftBtn").onclick = () => { modal.hidden = false; document.body.classList.add("locked"); };
  $(".modal__close", modal).onclick = closeModal;
  modal.addEventListener("click", async (e) => {
    if (e.target === modal) return closeModal();
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = ui("copied"); }
    catch { b.textContent = b.dataset.copy; }
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
})();
