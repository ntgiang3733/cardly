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

  /* ---------- Chữ trên giao diện ---------- */
  const UI = {
    to: "Kính gửi", tapToOpen: "Chạm vào phong bì để mở thiệp",
    cdD: "Ngày", cdH: "Giờ", cdM: "Phút", cdS: "Giây",
    groomSide: "NHÀ TRAI", brideSide: "NHÀ GÁI", map: "Chỉ đường", ceremony: "Lễ thành hôn tổ chức lúc",
    groom: "Chú rể", bride: "Cô dâu",
    namePh: "Tên của bạn", msgPh: "Gửi lời nhắn đến dâu rể", yes: "Có, tôi sẽ tham dự", no: "Không, tôi không thể tham dự",
    guestsPh: "Số người tham dự", guestOf: "Khách mời của", submit: "GỬI LỜI NHẮN VÀ XÁC NHẬN",
    needName: "Bạn vui lòng nhập tên nhé.", sending: "Đang gửi…",
    thanksYes: "Cảm ơn bạn! Hẹn gặp bạn trong ngày vui nhé ♥", thanksNo: "Cảm ơn lời nhắn của bạn ♥",
    failed: "Chưa gửi được, bạn thử lại giúp mình nhé.",
  };
  const ui = (k) => UI[k];

  /* ---------- Ngày giờ (đọc theo múi giờ event.tz) ---------- */
  // Giờ mời riêng theo link (?gio=10:00, lấy từ trang get-links/) thay cho giờ lễ trong config
  const gio = params.get("gio")?.trim().match(/^([01]\d|2[0-3]):[0-5]\d$/)?.[0];
  const time = gio || C.event.time;
  const [hh, mm] = time ? time.split(":").map(Number) : [];
  const when = new Date(`${C.event.date}T${time || "00:00"}:00${C.event.tz}`);
  const tz = C.event.tz.match(/([+-])(\d\d):(\d\d)$/);
  const offset = tz ? (tz[1] === "-" ? -1 : 1) * (+tz[2] * 60 + +tz[3]) : 420;
  const local = new Date(when.getTime() + offset * 60e3);
  const Y = local.getUTCFullYear(), M = local.getUTCMonth(), D = local.getUTCDate();
  const wd = local.getUTCDay();
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const VI_WD = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  const guestParam = params.get("to")?.trim().slice(0, 60) || "";

  // Dòng nhỏ dưới tên: vai vế · tên chữ Hán
  const withSub = (p) => ({ ...p, sub: [p.role, p.altName].filter(Boolean).join(" · ") });
  const data = () => ({
    ...C,
    groom: withSub(C.groom),
    bride: withSub(C.bride),
    guest: guestParam || C.defaultGuest,
    sealText: [C.groom, C.bride].map((p) => p.name.trim().split(/\s+/).pop()[0]).join("&"),
    dateDots: `${pad(D)}.${pad(M + 1)}.${Y}`,
    dateShort: `${pad(D)}.${pad(M + 1)}.${Y}`,
    timeText: time ? `${hh} giờ${mm ? ` ${pad(mm)}` : ""}` : "...",
    dayText: pad(D),
    monthText: `Tháng ${M + 1}`,
    yearText: `Năm ${Y}`,
    weekday: VI_WD[wd],
    lunarText: window.Lunar ? window.Lunar.text(Y, M + 1, D) : "",
    monthName: MONTHS[M],
    routeText: `${C.flight.from} ✈ ${C.flight.to} · Wedding Flight`,
    routeLong: `${C.flight.from} ✈ ${C.flight.to}`,
    flightLine: `FLIGHT ${C.flight.number} · ${C.flight.from} → ${C.flight.to}`,
  });
  const get = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);

  /* ---------- Đổ nội dung ---------- */
  function render() {
    const d = data();
    $$("[data-bind]").forEach((el) => {
      const v = get(d, el.dataset.bind) ?? "";
      if (el.hasAttribute("data-html")) el.innerHTML = v;
      else el.textContent = v;
    });
    $(".invite .guest").classList.toggle("is-long", d.guest.length > 26); // tên dài: chữ nhỏ lại
    $$("[data-i18n]").forEach((el) => { el.textContent = ui(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = ui(el.dataset.i18nPh); });
    $("#guestOf").innerHTML = `<option value="">${esc(ui("guestOf"))}</option>` +
      C.rsvp.guestOf.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join("");
  }

  $$("[data-src]").forEach((el) => { el.src = get(C, el.dataset.src) || ""; });
  $$("[data-href]").forEach((el) => { el.href = get(C, el.dataset.href) || "#"; });
  if (guestParam) document.title = `${guestParam} — ${document.title}`;
  render();

  /* ---------- Khung 380px co giãn theo màn hình ---------- */
  const card = $("#card");
  const fit = () => {
    const z = (Math.min(document.documentElement.clientWidth, 480) / 380).toFixed(4);
    card.style.zoom = z;
    card.style.setProperty("--zoom", z); // CSS dùng để tính chiều cao hero vừa kín màn hình
    card.style.setProperty("--screen-h", matchMedia("(pointer: coarse)").matches ? `${screen.height}px` : "0px");
  };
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

  /* ---------- Album: slide ngang, lặp vòng ---------- */
  // Xếp 3 bộ ảnh giống nhau, khách luôn đứng ở bộ giữa: cuộn sang bộ bên cạnh rồi dừng thì
  // nhảy (không hiệu ứng) về đúng ảnh đó ở bộ giữa, nên vuốt hướng nào cũng không hết ảnh.
  const album = $("#album"), dots = $("#albumDots");
  const total = C.album.length, sets = total > 1 ? 3 : 1, home = sets > 1 ? total : 0;
  album.innerHTML = Array.from({ length: sets * total }, (_, k) => {
    const i = k % total, p = C.album[i], copy = k < home || k >= home + total;
    return `<button class="album__item" type="button" data-i="${i}" ${copy ? 'tabindex="-1" aria-hidden="true"' : `aria-label="Xem ảnh ${i + 1}"`}>` +
      `<img src="${esc(p.src)}" alt="" loading="lazy" style="object-position:${esc(p.pos || "50% 50%")}"></button>`;
  }).join("");
  dots.innerHTML = C.album.map((_, i) => `<button type="button" data-i="${i}" aria-label="Tới ảnh ${i + 1}"></button>`).join("");
  // Các ảnh cách đều nhau nên vị trí tính theo tỉ lệ quãng cuộn, không phụ thuộc `zoom` của khung thiệp
  const lastPos = sets * total - 1;
  const range = () => album.scrollWidth - album.clientWidth;
  const posNow = () => (range() > 0 ? Math.round((album.scrollLeft / range()) * lastPos) : 0);
  const scrollToPos = (k, behavior) => album.scrollTo({ left: (range() * k) / (lastPos || 1), behavior });
  let pos = home, target = null, idle = 0, touching = false;
  const markSlide = () => {
    pos = posNow();
    $$(".album__item", album).forEach((el) => el.classList.toggle("on", +el.dataset.i === pos % total));
    $$("button", dots).forEach((el, i) => el.classList.toggle("on", i === pos % total));
  };
  const settle = () => {
    if (touching) return;
    target = null;
    const mid = home + (pos % total);
    if (mid !== pos) scrollToPos(mid, "instant");
  };
  const goPos = (k) => {
    target = Math.min(lastPos, Math.max(0, k));
    scrollToPos(target, reduced ? "instant" : "smooth");
  };
  // Tới ảnh i theo chiều gần nhất
  const goSlide = (i) => {
    let d = (i - (pos % total) + total) % total;
    if (d > total / 2) d -= total;
    if (d) goPos(pos + d);
  };
  const waitSettle = () => { clearTimeout(idle); idle = setTimeout(settle, 140); };
  album.addEventListener("scroll", () => { markSlide(); waitSettle(); }, { passive: true });
  album.addEventListener("touchstart", () => { touching = true; target = null; }, { passive: true });
  ["touchend", "touchcancel"].forEach((e) => album.addEventListener(e, () => { touching = false; waitSettle(); }, { passive: true }));
  addEventListener("resize", () => scrollToPos(pos, "instant"));
  scrollToPos(home, "instant");
  markSlide();
  $(".album-nav.prev").onclick = () => goPos((target ?? pos) - 1);
  $(".album-nav.next").onclick = () => goPos((target ?? pos) + 1);
  dots.addEventListener("click", (e) => { if (e.target.dataset.i) goSlide(+e.target.dataset.i); });

  /* ---------- Xem ảnh lớn ---------- */
  const lb = $("#lightbox"), lbImg = $("img", lb);
  let cur = 0;
  const show = (i) => { cur = (i + C.album.length) % C.album.length; lbImg.src = C.album[cur].src; };
  const closeLb = () => { lb.hidden = true; document.body.classList.remove("locked"); goSlide(cur); };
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
  const play = () => audio.play().catch(() => {}); // trình duyệt chặn thì khách bấm nút nhạc
  if (C.music) {
    audio.src = C.music;
    musicBtn.hidden = false;
    musicBtn.onclick = () => (audio.paused ? play() : audio.pause());
    audio.onplay = audio.onpause = () => musicBtn.classList.toggle("playing", !audio.paused); // nút luôn đúng trạng thái thật
    // Rời tab / khoá màn hình / sang app khác thì tắt nhạc, quay lại thì phát tiếp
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

  /* ---------- Bản đồ: máy bay bay qua lại Việt Nam ↔ Đài Loan khi phần này trên màn hình ---------- */
  const routeMap = $("#routeMap");
  const route = $(".route-map__line"), routeMask = $(".route-map__mask"), routePlane = $(".route-map__plane");
  const routeLen = route.getTotalLength();
  const FLY = 6000, REST = 900; // ms bay một chiều, ms nghỉ ở mỗi đầu
  let routeT = 0, routeLast = 0, routeRaf = 0;
  routeMask.style.strokeDasharray = routeLen;
  function drawRoute() {
    const leg = Math.floor(routeT / (FLY + REST)), back = leg % 2 === 1;
    const x = Math.min(1, (routeT % (FLY + REST)) / FLY), e = (1 - Math.cos(Math.PI * x)) / 2;
    const at = routeLen * (back ? 1 - e : e);
    const p = route.getPointAtLength(at);
    const a = route.getPointAtLength(Math.max(0, at - 5)), b = route.getPointAtLength(Math.min(routeLen, at + 5));
    const deg = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + (back ? 180 : 0);
    routePlane.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${deg}) scale(${0.95 + 0.45 * Math.sin(Math.PI * e)})`);
    routeMask.style.strokeDashoffset = leg ? 0 : routeLen * (1 - e); // lượt đầu vẽ dần đường bay, sau đó giữ nguyên
  }
  function stepRoute(now) {
    routeT += Math.min(100, now - routeLast);
    routeLast = now;
    drawRoute();
    routeRaf = requestAnimationFrame(stepRoute);
  }
  if (reduced) routeT = FLY; // giảm chuyển động: hiện sẵn đường bay, máy bay đứng yên ở điểm đến
  drawRoute();
  if (!reduced) {
    new IntersectionObserver(([en]) => {
      cancelAnimationFrame(routeRaf);
      if (en.isIntersecting) { routeLast = performance.now(); routeRaf = requestAnimationFrame(stepRoute); }
    }, { threshold: 0.4 }).observe(routeMap);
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
    hero.classList.add("opening");                   // ẩn chữ trên phong bì
    await wait(150);
    hero.classList.add("flap-half");                 // nắp bật lên tới giữa chừng
    await wait(350);
    hero.classList.remove("is-closed", "flap-half"); // nắp ra sau, ảnh trượt ra khỏi phong bì
    await wait(500);
    flyPlane();                                      // máy bay cất cánh
    document.body.classList.remove("locked");
    fallingHearts();
    hintScroll(userTouched());                       // cùng lúc đó màn hình trôi lên
    await wait(2700);
    hero.classList.add("flown");
  }

  /* ---------- Gợi ý cuộn: tự trôi lên một chút để lộ phần tiếp theo; khách chạm vào là dừng ---------- */
  function userTouched() {
    let hit = false;
    ["touchstart", "wheel", "keydown", "mousedown"].forEach((e) => addEventListener(e, () => { hit = true; }, { once: true, passive: true }));
    return () => hit;
  }
  function hintScroll(touched, ms = 1600) {
    if (reduced) return;
    const from = scrollY;
    const dist = hero.getBoundingClientRect().bottom - innerHeight * 0.7; // phần sau hiện khoảng 30% màn hình
    if (dist <= 0) return;
    const t0 = performance.now();
    const step = (now) => {
      if (touched()) return;
      const k = Math.min(1, Math.max(0, (now - t0) / ms));
      scrollTo(0, from + (dist * (1 - Math.cos(Math.PI * k))) / 2);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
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
      gio: gio || "",
    };
    const btn = $("button", form);
    btn.disabled = true;
    toast(ui("sending"), 0);
    try {
      if (!C.rsvp.endpoint) throw new Error("Chưa điền rsvp.endpoint trong js/config.js (xem google-sheet/README.md)");
      // text/plain để không bị CORS preflight với Google Apps Script
      const res = await fetch(C.rsvp.endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      const out = await res.json(); // chỉ báo thành công khi Sheet xác nhận đã ghi
      if (!out.ok) throw new Error(out.error);
      f.message.value = "";
      toast(ui(attend === "yes" ? "thanksYes" : "thanksNo"));
    } catch (err) {
      console.error("RSVP:", err);
      toast(ui("failed"));
    } finally {
      btn.disabled = false;
    }
  });
})();
