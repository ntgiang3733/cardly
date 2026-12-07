/**
 * Đổ nội dung từ WEDDING_CONFIG vào trang.
 *  - [data-bind="key"] -> textContent = view[key]
 *  - [data-src="key"]  -> src = config.photos[key]
 *  - #families, #invitation, #when-*, #lunar-*, #map-link, ô chọn số người được dựng từ config.
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const F = window.Format;

  const params = new URLSearchParams(location.search);

  // Giờ tiệc riêng theo link (?gio=16:30, lấy từ trang gen-links), ghi đè reception.time trong config.
  const gioMatch = (params.get("gio") || "").trim().match(/^([01]?\d|2[0-3])[:hH.]([0-5]\d)$/);
  if (gioMatch) cfg.reception.time = `${F.pad(+gioMatch[1])}:${gioMatch[2]}`;

  const ceremony = F.parse(cfg.ceremony.at);
  const receptionDay = F.parse(cfg.reception.date);
  const reception = cfg.reception.time ? F.at(cfg.reception.date, cfg.reception.time) : receptionDay;

  const guest = params.get("to") || cfg.defaultGuest;
  const withGuest = (s) => String(s).split("{guest}").join(guest);

  const view = {
    cardHeading: cfg.cardHeading,
    brideShort: cfg.bride.shortName,
    coupleShort: `${cfg.bride.shortName} & ${cfg.groom.shortName}`,
    groomShort: cfg.groom.shortName,
    ceremonyTitle: cfg.ceremony.title,
    ceremonyTime: F.hhmm(ceremony),
    ceremonyDate: F.dots(ceremony),
    receptionTitle: cfg.reception.title,
    cardReceptionTitle: "Tiệc chung vui tại",
    receptionPlace: cfg.reception.place,
    receptionAddress: cfg.reception.address,
    cardAddress: cfg.reception.cardAddress || cfg.reception.address,
    calendarTitle: `Tháng ${ceremony.getMonth() + 1} / ${ceremony.getFullYear()}`,
    thanksTitle: cfg.thanks.title,
    thanksText: withGuest(cfg.thanks.text),
  };

  document.title = `Thiệp cưới ${view.brideShort} & ${view.groomShort}`;

  document.querySelectorAll("[data-bind]").forEach((el) => {
    el.textContent = view[el.dataset.bind] ?? "";
  });
  document.querySelectorAll("[data-src]").forEach((el) => {
    el.src = cfg.photos[el.dataset.src];
  });

  /* ---------- Lời mời ---------- */
  document.getElementById("invitation").innerHTML = (cfg.invitation || [])
    .map((l) => (l === "{guest}"
      ? `<p class="info__guest">${escapeHtml(guest)}</p>`
      : `<p class="caps">${escapeHtml(withGuest(l))}</p>`))
    .join("");

  /* ---------- Nhà trai / nhà gái ---------- */
  document.getElementById("families").innerHTML = cfg.families
    .map(
      (f) => `
      <div class="family">
        <p class="family__label">${escapeHtml(f.label)}:</p>
        ${f.parents.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
        ${f.address ? `<p class="family__address">${escapeHtml(f.address)}</p>` : ""}
      </div>`
    )
    .join("");

  /* ---------- Ngày giờ: 10:00 | Thứ Bảy | 23.01.2027 ---------- */
  const weekday = (d) => F.weekdayVi(d).replace(/^(\S+ )(\S)/, (_, a, b) => a + b.toUpperCase());
  const line = (parts) => parts.filter(Boolean).map(escapeHtml).join(' <span class="sep">|</span> ');

  document.getElementById("when-ceremony").innerHTML = line([F.hhmm(ceremony), weekday(ceremony), F.dots(ceremony)]);
  document.getElementById("when-reception").innerHTML = line([
    cfg.reception.time && F.hhmm(reception), weekday(receptionDay), F.dots(receptionDay),
  ]);
  if (cfg.showLunar) {
    document.getElementById("lunar-ceremony").textContent = F.lunarText(ceremony);
    document.getElementById("lunar-reception").textContent = F.lunarText(receptionDay);
  }

  /* ---------- Lịch tháng (bắt đầu từ thứ Hai), tim đánh dấu ngày hôn lễ ---------- */
  (function calendar() {
    const y = ceremony.getFullYear(), m = ceremony.getMonth();
    const lead = (new Date(y, m, 1).getDay() + 6) % 7; // số ô trống đầu tháng
    const days = new Date(y, m + 1, 0).getDate();
    const head = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d) => `<span class="calendar__wd">${d}</span>`);
    const cells = [];
    for (let i = 0; i < lead; i++) cells.push("<span></span>");
    for (let d = 1; d <= days; d++) {
      cells.push(d === ceremony.getDate()
        ? `<span class="is-day"><img src="assets/decor/calendar-heart.png" alt=""><b>${d}</b></span>`
        : `<span>${d}</span>`);
    }
    document.getElementById("calendar").innerHTML = head.join("") + cells.join("");
  })();

  /* ---------- Bản đồ ---------- */
  const q = cfg.reception.mapQuery || `${cfg.reception.place}, ${cfg.reception.address}`;
  document.getElementById("map-link").href =
    cfg.reception.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

  /* ---------- RSVP: số người ---------- */
  if (cfg.rsvp && cfg.rsvp.enabled) {
    const sel = document.getElementById("rsvp-count");
    for (let n = 1; n <= (cfg.rsvp.maxGuests || 5); n++) sel.add(new Option(`${n} người`, n));
    document.getElementById("rsvp-name").value = guest === cfg.defaultGuest ? "" : guest;
  } else {
    document.getElementById("rsvp-section").hidden = true;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  window.WEDDING_VIEW = { ceremony, reception, guest };
})();
