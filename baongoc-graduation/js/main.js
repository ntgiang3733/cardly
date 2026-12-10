/* =========================================================
   Thiệp mời tốt nghiệp — kịch bản chuyển động (GSAP 3)
   Cảnh 1: mở cổng 3D → zoom xuyên cổng
   Cảnh 2: phong bì bay lên → bóc dấu sáp → mở nắp → rút thiệp
   Cảnh 3: thiệp phóng ra giữa màn hình → logo mờ đi → chữ hiện dần
   ========================================================= */
(() => {
  "use strict";
  const cfg = window.GRAD_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const guest = (new URLSearchParams(location.search).get("to") || "").trim().slice(0, 60) || cfg.defaultGuest;
  const fillGuest = (s) => esc(s).replaceAll("{guest}", `<strong>${esc(guest)}</strong>`);

  /* ---------------- Nội dung từ config ---------------- */
  const binds = {
    monogram: cfg.student.monogram,
    fullName: cfg.student.fullName,
    school: cfg.school,
    place: cfg.place,
    invitationTail: cfg.invitationTail,
    address: cfg.map.address,
    thanks: cfg.thanks,
  };
  $$("[data-bind]").forEach((el) => { el.textContent = binds[el.dataset.bind] ?? ""; });
  $("#cInvite").innerHTML = fillGuest(cfg.invitation);
  if (guest !== cfg.defaultGuest) { // link có ?to= → chào tên khách ngay màn mở đầu
    $("#gateGuest strong").textContent = guest;
    $("#gateGuest").hidden = false;
  }

  // Ngày lễ tính theo giờ Việt Nam, dù máy khách ở múi giờ nào
  const when = new Date(cfg.ceremonyDate + "T00:00:00+07:00");
  const dayEnd = new Date(when.getTime() + 86400e3);
  const WD = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  const vn = new Date(when.getTime() + 7 * 3600e3);
  const pad = (n) => String(n).padStart(2, "0");
  $("#cWeekday").textContent = WD[vn.getUTCDay()];
  $("#cDate").textContent = `${pad(vn.getUTCDate())} · ${pad(vn.getUTCMonth() + 1)} · ${vn.getUTCFullYear()}`;

  if (cfg.showSchedule && cfg.schedule?.length) {
    $("#timeline").innerHTML = cfg.schedule.map((s) =>
      `<li><time>${esc(s.time)}</time><div><h3>${esc(s.title)}</h3><p>${esc(s.note || "")}</p></div></li>`).join("");
  } else $("#schedule").remove();

  // Album
  const rot = [-3, 2.5, -1.5, 3, -2.5, 1.5];
  const album = $("#albumGrid");
  if (cfg.photos?.length) {
    album.innerHTML = cfg.photos.map((src, i) =>
      `<button type="button" class="polaroid reveal" style="--r:${rot[i % rot.length]}deg" data-src="${esc(src)}">
         <img src="${esc(src)}" alt="Ảnh kỷ yếu ${i + 1}" loading="lazy" /></button>`).join("");
  } else {
    const cam = `<svg viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="4"/></svg>`;
    album.innerHTML = ["Thanh xuân ♡", "Hội bạn thân", "Mái trường mến yêu"].map((cap, i) =>
      `<figure class="polaroid polaroid--empty reveal" style="--r:${rot[i]}deg"><div class="ph"><div>${cam}Ảnh xinh<br/>sắp lên sóng nha ✨</div></div><figcaption>${cap}</figcaption></figure>`).join("");
  }
  if (album.children.length < 2) $("#albumSwipe").remove();
  const lb = $("#lightbox");
  album.addEventListener("click", (e) => {
    const b = e.target.closest("[data-src]");
    if (!b) return;
    $("img", lb).src = b.dataset.src;
    lb.hidden = false;
  });
  lb.addEventListener("click", () => { lb.hidden = true; });
  addEventListener("keydown", (e) => { if (e.key === "Escape") lb.hidden = true; });

  // Bản đồ
  if (cfg.showMap) {
    const q = encodeURIComponent(cfg.map.mapQuery || cfg.map.address);
    $("#mapFrame").src = cfg.map.mapEmbed || `https://www.google.com/maps?q=${q}&hl=vi&z=16&output=embed`;
    $("#mapLink").href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  } else $("#map").remove();

  // Đếm ngược
  const cd = $("#countdown");
  const tick = () => {
    const now = Date.now(), ms = when - now;
    if (ms <= 0) {
      cd.classList.add("is-done");
      cd.textContent = now < dayEnd ? "Chính là hôm nay nè — hẹn gặp ở trường nha! 🎓💕" : "Lễ tốt nghiệp đã xong rồi — cảm ơn mọi người nhiều lắm! 💕";
      return false;
    }
    const s = Math.floor(ms / 1000);
    $('[data-cd="d"]', cd).textContent = Math.floor(s / 86400);
    $('[data-cd="h"]', cd).textContent = pad(Math.floor(s / 3600) % 24);
    $('[data-cd="m"]', cd).textContent = pad(Math.floor(s / 60) % 60);
    $('[data-cd="s"]', cd).textContent = pad(s % 60);
    return true;
  };
  if (tick()) { const t = setInterval(() => tick() || clearInterval(t), 1000); }

  // Cánh hoa hồng + vài trái tim, ngôi sao rơi
  const petals = $("#petals");
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("i");
    const kind = i % 6 === 0 ? "heart" : i % 6 === 3 ? "star" : "";
    p.className = kind ? `petal petal--${kind}` : "petal";
    if (kind) p.textContent = kind === "heart" ? "♥" : "✦";
    const size = 8 + Math.random() * 8;
    p.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size * .8}px;font-size:${size + 4}px;` +
      `animation-duration:${9 + Math.random() * 9}s,${2.5 + Math.random() * 2}s;animation-delay:${-Math.random() * 15}s,${-Math.random() * 3}s;`;
    petals.appendChild(p);
  }

  /* ---------------- Nhạc nền ---------------- */
  const audio = $("#bgm");
  const musicBtn = $("#musicBtn");
  const setPlaying = (on) => musicBtn.classList.toggle("is-playing", on);
  function startMusic() {
    if (!cfg.music) return;
    audio.src = cfg.music;
    audio.volume = 0.6;
    audio.addEventListener("error", () => { musicBtn.hidden = true; }, { once: true });
    audio.addEventListener("canplay", () => { musicBtn.hidden = false; }, { once: true }); // chỉ hiện nút khi có file nhạc
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }
  musicBtn.addEventListener("click", () => {
    if (audio.paused) audio.play().then(() => setPlaying(true)).catch(() => {});
    else { audio.pause(); setPlaying(false); }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !audio.paused) { audio.pause(); audio.dataset.resume = "1"; }
    else if (!document.hidden && audio.dataset.resume) { delete audio.dataset.resume; audio.play().catch(() => {}); }
  });

  /* ---------------- Chuyển động ---------------- */
  const card = $("#card");
  const cardIn = $("#cardIn");
  const cardSlot = $("#cardSlot");
  const envelope = $("#envelope");
  const flap = $("#flap");
  const seal = $("#seal");
  const gateStage = $("#gateStage");
  const scene = $("#scene");
  const yardImg = $(".yard-bg__img");
  const lines = $$(".c-line", card);
  const writes = $$(".write", card);
  const mono = $("#cardMono");
  const flora = $$(".flora", card);

  cardIn.appendChild(card); // thiệp nằm sẵn trong phong bì

  if (!window.gsap) { // CDN lỗi → hiện thẳng nội dung, không chặn khách
    gateStage.remove(); cardSlot.appendChild(card); mono.remove();
    document.body.classList.remove("is-locked"); envelope.remove();
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) gsap.globalTimeline.timeScale(2.5);

  gsap.set(lines, { autoAlpha: 0, y: 14 });
  gsap.set(flora, { autoAlpha: 0, scale: .7 });
  gsap.set(writes, { clipPath: "inset(-30% 100% -30% -10%)" });
  gsap.set(".c-name", { autoAlpha: 1 });
  /* Sân trường hiện xuyên qua lòng cổng, nhỏ hơn (ở xa) rồi phóng dần tới khi bước qua cổng.
     Tâm phóng to của sân trùng với tâm lòng cổng trên màn hình → hai lớp khớp nhau khi zoom. */
  // Lòng cổng trong ảnh gate-open.webp (tỉ lệ theo ảnh 1536×1024)
  const HOLE = { x: 0.5, y: 0.61, w: 524 / 1536, h: 426 / 1024 };
  let zoomTo = 5.5;
  function aimYard() {
    const r = scene.getBoundingClientRect();
    const fx = r.left + r.width * HOLE.x, fy = r.top + r.height * HOLE.y;
    // Zoom đủ sâu để lòng cổng phủ kín màn hình (màn hình dọc cần zoom sâu hơn vì cổng nhỏ)
    const hw = r.width * HOLE.w / 2, hh = r.height * HOLE.h / 2;
    zoomTo = Math.max(5.5, 1.15 * Math.max(fx / hw, (innerWidth - fx) / hw, fy / hh, (innerHeight - fy) / hh));
    // Sân trường nhìn qua lòng cổng nhỏ dần cho cảm giác ở xa; màn hình dọc lòng cổng hẹp nên để xa hơn
    const far = innerWidth < innerHeight ? 0.5 : 0.72;
    // .yard-bg__img có inset -6% → góc trên trái của nó lệch -6% khung nhìn
    gsap.set(yardImg, { transformOrigin: `${fx + innerWidth * .06}px ${fy + innerHeight * .06}px`, scale: far });
  }
  aimYard();
  addEventListener("resize", () => { if (!started) aimYard(); });
  gsap.set("#gateHint", { autoAlpha: 0, y: -10 });
  gsap.to("#gateHint", { autoAlpha: 1, y: 0, duration: 1.2, delay: .3, ease: "power2.out" });
  gsap.from("#gateCta", { autoAlpha: 0, y: 16, duration: 1.1, delay: .8, ease: "power2.out" });
  gsap.from("#openBtn", { autoAlpha: 0, scale: .8, duration: 1, delay: .6, ease: "back.out(1.8)" });

  let started = false;
  // Chạm bất kỳ đâu trên màn hình cổng trường đều mở (dễ bấm trên điện thoại)
  gateStage.addEventListener("click", () => {
    if (started) return;
    started = true;
    gsap.killTweensOf("#openBtn, #gateHint, #gateCta"); // khách bấm sớm khi nút còn đang hiện lên
    startMusic();
    play();
  });

  async function play() {
    /* Cảnh 1: mở cổng + zoom xuyên cổng */
    const gate = gsap.timeline({ defaults: { ease: "power2.inOut" } });
    gate
      .to("#openBtn, #gateHint, #gateCta", { autoAlpha: 0, scale: .92, duration: .4 }, 0)
      .to("#closedImg", { autoAlpha: 0, duration: .45, ease: "none" }, 0.05)
      .to("#leafL", { rotateY: 80, duration: 2, ease: "power2.inOut" }, 0.15)
      .to("#leafR", { rotateY: -80, duration: 2, ease: "power2.inOut" }, 0.15)
      // bước qua cổng: khung cổng phóng nhanh (gần), sân trường phóng chậm (xa) → cảm giác chiều sâu
      .to(scene, { scale: zoomTo, duration: 2.8, ease: "power2.in", transformOrigin: `${HOLE.x * 100}% ${HOLE.y * 100}%` }, 1.0)
      .to(yardImg, { scale: 1, duration: 3.1, ease: "power1.inOut" }, 1.0)
      .to("#leafL, #leafR", { autoAlpha: 0, duration: .5, ease: "none" }, 2.3)
      .to(gateStage, { autoAlpha: 0, duration: .35, ease: "none" }, 3.45)
      .to("#petals", { opacity: 1, duration: 2 }, 2.6);
    await gate.then();
    gateStage.remove();

    /* Cảnh 2: phong bì */
    const env = gsap.timeline({ defaults: { ease: "power2.out" } });
    env
      .fromTo(envelope, { autoAlpha: 0, y: "60vh", rotate: -6, scale: .85 },
        { autoAlpha: 1, y: 0, rotate: 0, scale: 1, duration: 1.1, ease: "back.out(1.2)" })
      .to(seal, { scale: 1.15, duration: .25, ease: "power1.out" }, "+=.25")
      .to(seal, { scale: .4, autoAlpha: 0, rotate: 25, duration: .35, ease: "power2.in" })
      .to(flap, { rotateX: 180, duration: .8, ease: "power2.inOut" }, "-=.05")
      .set(flap, { zIndex: 1 }, "-=.4")
      .to(card, { yPercent: -56, duration: 1.2, ease: "power2.inOut" }, "+=.05");
    await env.then();

    /* Cảnh 3: đưa thiệp ra giữa (FLIP) */
    const from = card.getBoundingClientRect();
    gsap.set(card, { yPercent: 0 });
    cardSlot.appendChild(card);
    const to = card.getBoundingClientRect();
    const flip = gsap.timeline();
    flip
      .fromTo(card,
        { x: from.left - to.left, y: from.top - to.top, scale: from.width / to.width, transformOrigin: "0 0" },
        { x: 0, y: 0, scale: 1, duration: 1.1, ease: "power3.inOut" }, 0)
      .to(envelope, { y: "45vh", autoAlpha: 0, duration: .9, ease: "power2.in" }, 0.05)
      // logo trái tim "nảy" một cái rồi bay mất
      .to(mono, { autoAlpha: 0, scale: 1.12, filter: "blur(4px)", duration: .8, ease: "power1.in" }, "+=.35")
      .addLabel("text", "-=.15")
      // 1) Lễ Tốt Nghiệp → Graduation Day → tên viết tay
      .to(lines.slice(0, 2), { autoAlpha: 1, y: 0, duration: .55, stagger: .14, ease: "power2.out" }, "text")
      .to(".c-sub", { clipPath: "inset(-30% -10% -30% -10%)", duration: 1, ease: "power1.inOut" }, "text+=0.3")
      .to(".c-name", { clipPath: "inset(-30% -10% -30% -10%)", duration: 1.6, ease: "power1.inOut" }, "text+=0.9")
      // 2) Thân mời… → ngày → địa điểm → lời nhắn
      .to(lines.slice(2), { autoAlpha: 1, y: 0, duration: .55, stagger: .16, ease: "power2.out" }, "text+=2.2")
      // hoa cỏ ở các góc nở ra lần lượt
      .to(flora, { autoAlpha: 1, scale: 1, duration: 1.1, stagger: .2, ease: "power2.out" }, "text+=0.4");
    await flip.then();
    envelope.remove();
    mono.remove();

    document.body.classList.remove("is-locked");
    gsap.fromTo("#scrollHint", { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: .8 });
    initReveals();
  }

  function initReveals() {
    ScrollTrigger.refresh();
    $$(".reveal").forEach((el) => {
      gsap.from(el, {
        autoAlpha: 0, y: 40, duration: .9, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });
    gsap.to(yardImg, { scale: 1.08, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
  }

  /* ---------------- Xác nhận tham dự & lưu bút → Google Sheet ---------------- */
  const endpoint = cfg.rsvp?.endpoint;
  const LS_WISHES = "grad-ngoc-wishes";
  const LS_ATTEND = "grad-ngoc-attend";
  const invitedAs = new URLSearchParams(location.search).get("to") || "";
  const readLS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

  $$(".relation-sel").forEach((sel) => {
    sel.innerHTML = cfg.rsvp.relations.map((r) => `<option>${esc(r)}</option>`).join("");
  });

  const deviceId = () => {
    let id = localStorage.getItem("grad-device");
    if (!id) {
      id = crypto.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem("grad-device", id);
    }
    return id;
  };

  // Gửi dạng text/plain để tránh preflight CORS (Apps Script không trả lời OPTIONS)
  async function send(payload) {
    if (!endpoint) return; // chưa cấu hình Google Sheet → chỉ lưu trên máy khách
    const opts = { method: "POST", body: JSON.stringify(payload), headers: { "Content-Type": "text/plain;charset=utf-8" } };
    try {
      const res = await fetch(endpoint, opts);
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "rejected");
    } catch (err) {
      // Webview Zalo/Facebook đôi khi không đọc được phản hồi chuyển hướng → gửi no-cors
      if (err instanceof TypeError) await fetch(endpoint, { ...opts, mode: "no-cors" });
      else throw err;
    }
  }

  /** Điền sẵn tên & mối quan hệ (từ link mời hoặc lần gửi trước) cho cả 2 form. */
  function prefill(form) {
    const prev = readLS(LS_ATTEND, null);
    if (!form.name.value) form.name.value = prev?.name || (guest !== cfg.defaultGuest ? guest : "");
    if (prev?.relation) form.relation.value = prev.relation;
  }

  function requireName(form, msg) {
    const name = form.name.value.trim();
    form.name.closest(".field").classList.toggle("is-invalid", !name);
    if (!name) {
      msg.className = "form__msg is-error";
      msg.textContent = "Bạn quên ghi tên rồi nè";
      form.name.focus();
    }
    return name;
  }

  /* ----- Xác nhận tham dự ----- */
  const aForm = $("#attendForm");
  const aMsg = $("#attendMsg");
  const aSubmit = $("#attendSubmit");
  const aDone = $("#attendDone");
  const guestsField = $("#guestsField");
  const guestsOut = $("#guestsOut");
  const MAX_GUESTS = 10;

  function setGuests(n) {
    n = Math.min(MAX_GUESTS, Math.max(1, n | 0));
    aForm.guests.value = n;
    guestsOut.textContent = n;
    $$("[data-step]", guestsField).forEach((b) => { b.disabled = (+b.dataset.step < 0 && n <= 1) || (+b.dataset.step > 0 && n >= MAX_GUESTS); });
  }
  $$("[data-step]", guestsField).forEach((b) =>
    b.addEventListener("click", () => setGuests(+aForm.guests.value + +b.dataset.step)));
  const syncGuests = () => { guestsField.hidden = aForm.attend.value !== "yes"; };
  aForm.addEventListener("change", syncGuests);

  function showAttendDone(r) {
    $("#attendDoneTitle").textContent = `Cảm ơn ${r.name} nha!`;
    $("#attendDoneText").textContent = r.attend === "yes"
      ? `Mình đã ghi nhận: ${r.guests > 1 ? `${r.guests} người` : "bạn"} sẽ đến chung vui. Hẹn gặp ở trường nhé ♡`
      : "Mình đã ghi nhận bạn không đến được. Tiếc ghê, nhưng cảm ơn bạn đã báo nha ♡";
    aForm.hidden = true;
    aDone.hidden = false;
  }

  $("#attendEdit").addEventListener("click", () => {
    aDone.hidden = true;
    aForm.hidden = false;
    aMsg.textContent = "";
    aForm.name.focus();
  });

  (function initAttend() {
    const prev = readLS(LS_ATTEND, null);
    prefill(aForm);
    if (prev) {
      aForm.attend.value = prev.attend;
      setGuests(prev.guests || 1);
      if (prev.confirmed) showAttendDone(prev);
    } else {
      setGuests(1);
    }
    syncGuests();
  })();

  aForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = requireName(aForm, aMsg);
    if (!name) return;
    const attend = aForm.attend.value;
    const r = {
      type: "attend",
      name,
      relation: aForm.relation.value,
      attend,
      guests: attend === "yes" ? +aForm.guests.value : 0,
      invitedAs,
      deviceId: deviceId(),
    };
    aSubmit.disabled = true;
    aMsg.className = "form__msg";
    aMsg.textContent = "Đang gửi…";
    try {
      await send(r);
      localStorage.setItem(LS_ATTEND, JSON.stringify({ ...r, confirmed: true }));
      aMsg.textContent = "";
      showAttendDone(r);
      if (!gForm.name.value) gForm.name.value = name;
    } catch {
      aMsg.className = "form__msg is-error";
      aMsg.textContent = "Gửi chưa được, bạn thử lại sau chút nha";
    } finally {
      aSubmit.disabled = false;
    }
  });

  /* ----- Lưu bút ----- */
  const gForm = $("#rsvpForm");
  const gMsg = $("#rsvpMsg");
  const gSubmit = $("#rsvpSubmit");
  prefill(gForm);

  function renderWishes(list) {
    $("#wishes").innerHTML = list.filter((w) => w.wish).slice(0, 50).map((w) =>
      `<article class="wish"><p>“${esc(w.wish)}”</p><footer><b>${esc(w.name)}</b>${w.relation ? ` · ${esc(w.relation)}` : ""}</footer></article>`).join("");
  }

  async function loadWishes() {
    let list = readLS(LS_WISHES, []);
    if (endpoint) {
      try {
        const res = await fetch(`${endpoint}?action=wishes`);
        const data = await res.json();
        if (data.ok && Array.isArray(data.wishes)) {
          const seen = new Set(data.wishes.map((w) => w.name + "|" + w.wish));
          list = [...list.filter((w) => !seen.has(w.name + "|" + w.wish)), ...data.wishes];
        }
      } catch { /* giữ danh sách trên máy */ }
    }
    renderWishes(list);
  }
  loadWishes();

  gForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = requireName(gForm, gMsg);
    if (!name) return;
    const wish = gForm.wish.value.trim();
    gForm.wish.closest(".field").classList.toggle("is-invalid", !wish);
    if (!wish) { gMsg.className = "form__msg is-error"; gMsg.textContent = "Viết vài dòng cho mình đã nha"; gForm.wish.focus(); return; }

    const r = { type: "wish", name, relation: gForm.relation.value, wish, invitedAs, deviceId: deviceId() };
    gSubmit.disabled = true;
    gMsg.className = "form__msg";
    gMsg.textContent = "Đang gửi…";
    try {
      await send(r);
      const list = readLS(LS_WISHES, []).filter((w) => w.deviceId !== r.deviceId);
      list.unshift(r);
      localStorage.setItem(LS_WISHES, JSON.stringify(list.slice(0, 20)));
      gMsg.textContent = "Cảm ơn lời chúc xinh xắn của bạn nha ♡";
      loadWishes();
    } catch {
      gMsg.className = "form__msg is-error";
      gMsg.textContent = "Gửi chưa được, bạn thử lại sau chút nha";
    } finally {
      gSubmit.disabled = false;
    }
  });
})();
