/**
 * Đổ nội dung từ WEDDING_CONFIG vào trang.
 *  - [data-bind="key"]   -> textContent = view[key]
 *  - [data-lines="key"]  -> các dòng của config.texts[key], xuống dòng bằng <br>
 *  - [data-src="key"]    -> src = config.photos[key] (hỗ trợ "pair.0")
 *  - #hero-title, #calendar, #families, bản đồ, #guest-name được dựng từ config.
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const F = window.Format;
  const T = cfg.texts;

  const ceremony = F.parse(cfg.ceremony);
  const reception = F.parse(cfg.reception.date);

  /** Các chuỗi hiển thị đã tính sẵn. */
  const view = {
    coupleShort: `${cfg.groom.shortName} & ${cfg.bride.shortName}`,
    coupleFull: `${cfg.groom.fullName} & ${cfg.bride.fullName}`,
    ceremonyDots: F.dots(ceremony),
    ceremonyTimeWeekday: `${F.hhmm(ceremony)}, ${F.weekdayVi(ceremony)}`,
    ceremonyMonth: `Tháng ${F.pad(ceremony.getMonth() + 1)}`,
    ceremonyDay: F.pad(ceremony.getDate()),
    ceremonyYear: `Năm ${ceremony.getFullYear()}`,
    lunar: cfg.showLunarDate ? F.lunarText(ceremony) : "",
    receptionWeekdayDate: `${F.weekdayVi(reception)}, ${F.dots(reception, "/")}`,
    welcomeTime: cfg.reception.welcomeTime,
    startTime: cfg.reception.startTime,
    venueTitle: cfg.venue.title,
    venueAddress: cfg.venue.address,
    handNote: T.handNote,
    luck: T.luck,
    poemTitle: T.poemTitle,
    guestbookTitle: T.guestbookTitle,
  };

  document.title = `Thiệp cưới ${view.coupleShort}`;

  document.querySelectorAll("[data-bind]").forEach((el) => {
    el.textContent = view[el.dataset.bind] ?? "";
  });

  document.querySelectorAll("[data-lines]").forEach((el) => {
    el.innerHTML = (T[el.dataset.lines] || []).map(escapeHtml).join("<br>");
  });

  document.querySelectorAll("[data-src]").forEach((el) => {
    const src = el.dataset.src.split(".").reduce((o, k) => (o ? o[k] : undefined), cfg.photos);
    if (src) el.src = src;
    else el.remove();
  });

  document.getElementById("hero-title").innerHTML = T.heroTitle.map(escapeHtml).join("<br>");
  document.getElementById("arc-text").textContent = T.welcomeArc;

  // Tên khách mời lấy từ ?to=...
  const guest = new URLSearchParams(location.search).get("to");
  document.getElementById("guest-name").textContent = guest || cfg.defaultGuest;

  /* ---------- Lịch tháng của ngày cưới (tuần bắt đầu từ thứ Hai) ---------- */
  (function renderCalendar() {
    const y = ceremony.getFullYear();
    const m = ceremony.getMonth();
    const lead = (new Date(y, m, 1).getDay() + 6) % 7;
    const days = new Date(y, m + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < lead; i++) cells.push("<span></span>");
    for (let d = 1; d <= days; d++) {
      cells.push(
        d === ceremony.getDate()
          ? `<span class="is-day"><svg><use href="#heart"/></svg><b>${d}</b></span>`
          : `<span>${d}</span>`
      );
    }
    document.getElementById("calendar").innerHTML = `
      <div class="calendar__head"><span>${y}</span><span>Tháng <b>${m + 1}</b></span></div>
      <div class="calendar__week">${["HAI", "BA", "TƯ", "NĂM", "SÁU", "BẢY", "CN"].map((w) => `<span>${w}</span>`).join("")}</div>
      <div class="calendar__grid">${cells.join("")}</div>`;
  })();

  // Nhà trai / nhà gái
  document.getElementById("families").innerHTML = cfg.families
    .map(
      (f, i) => `
      <div class="family" data-anim="${i % 2 ? "right" : "left"}">
        <h3>${escapeHtml(f.label)}</h3>
        <p>${f.address.map(escapeHtml).join("<br>")}</p>
      </div>`
    )
    .join("");

  // Bản đồ Google (nhúng không cần API key)
  const q = encodeURIComponent(cfg.venue.mapQuery || cfg.venue.address);
  document.getElementById("map-frame").src = `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
  document.getElementById("map-link").href = `https://www.google.com/maps/search/?api=1&query=${q}`;

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  window.escapeHtml = escapeHtml;
  window.WEDDING_VIEW = { ceremony };
})();
