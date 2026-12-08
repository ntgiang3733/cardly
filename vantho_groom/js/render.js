/**
 * Đổ nội dung từ WEDDING_CONFIG vào trang.
 *  - [data-bind="key"]        -> textContent = view[key]
 *  - [data-bind-lines="key"]  -> mỗi phần tử của mảng config[key] thành 1 dòng
 *  - [data-src="key"]         -> src = config.photos[key]
 *  - #families, #when-*, #calendar, #slideshow, #dresscode, #accounts... được dựng từ config.
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const F = window.Format;

  const ceremony = F.parse(cfg.ceremony);
  const reception = F.parse(cfg.reception.date);
  const receptionStart = F.at(cfg.reception.date, cfg.reception.startTime);

  const guest = new URLSearchParams(location.search).get("to") || cfg.defaultGuest;
  const withGuest = (s) => String(s).split("{guest}").join(guest);

  /** Các chuỗi hiển thị đã tính sẵn. */
  const view = {
    saveTheDate: cfg.saveTheDate,
    groomFull: cfg.groom.fullName,
    brideFull: cfg.bride.fullName,
    brideShort: cfg.bride.shortName,
    groomShort: cfg.groom.shortName,
    coupleShort: `${cfg.groom.shortName} & ${cfg.bride.shortName}`,
    calendarTitle: `Tháng ${reception.getMonth() + 1} / ${reception.getFullYear()}`,
    venueTitle: cfg.venue.title,
    venueAddress: cfg.venue.address,
    giftTitle: cfg.gift.title,
    thanksTitle: cfg.thanks.title,
    thanksText: withGuest(cfg.thanks.text),
    guest,
    openerDate: `${reception.getDate()} tháng ${reception.getMonth() + 1}, ${reception.getFullYear()}`,
  };

  document.title = `Thiệp cưới ${view.coupleShort}`;

  document.querySelectorAll("[data-bind]").forEach((el) => {
    el.textContent = view[el.dataset.bind] ?? "";
  });

  document.querySelectorAll("[data-bind-lines]").forEach((el) => {
    el.innerHTML = (cfg[el.dataset.bindLines] || []).map((l) => `<p>${escapeHtml(l)}</p>`).join("");
  });

  document.querySelectorAll("[data-src]").forEach((el) => {
    el.src = cfg.photos[el.dataset.src];
  });

  /* ---------- Lời mời khách ---------- */
  document.getElementById("invitation").innerHTML = (cfg.invitation || [])
    .map((l) => (l === "{guest}"
      ? `<p class="invitation__guest">${escapeHtml(guest)}</p>`
      : `<p>${escapeHtml(withGuest(l))}</p>`))
    .join("");

  /* ---------- Nhà trai / nhà gái ---------- */
  document.getElementById("families").innerHTML = cfg.families
    .map(
      (f) => `
      <div class="family">
        <p class="family__label">${escapeHtml(f.label)}</p>
        <p class="muted">${escapeHtml(f.honorific || "")}</p>
        ${f.parents.map((p) => `<p class="family__parent">${escapeHtml(p)}</p>`).join("")}
        ${f.address.length ? `<p class="muted family__address">${f.address.map(escapeHtml).join("<br>")}</p>` : ""}
      </div>`
    )
    .join('<span class="families__divider"></span>');

  /* ---------- Khối ngày giờ: VÀO LÚC .. / Thứ | 01 | tháng 1 / năm / âm lịch ---------- */
  function whenBlock(date, timeLine) {
    return `
      <p class="caps">${timeLine}</p>
      <div class="when__row">
        <span class="caps">${F.weekdayVi(date)}</span>
        <span class="when__day">${F.pad(date.getDate())}</span>
        <span class="caps">Tháng ${date.getMonth() + 1}</span>
      </div>
      <p class="caps">Năm ${date.getFullYear()}</p>
      ${cfg.showLunar ? `<p class="when__lunar">${F.lunarText(date)}</p>` : ""}`;
  }
  document.getElementById("when-ceremony").innerHTML = whenBlock(ceremony, `Vào lúc ${F.hhmm(ceremony)}`);
  document.getElementById("when-reception").innerHTML = whenBlock(
    reception,
    cfg.reception.welcomeTime
      ? `Đón khách ${cfg.reception.welcomeTime} <span class="sep">|</span> Khai tiệc ${cfg.reception.startTime}`
      : `Vào lúc ${cfg.reception.startTime}`
  );

  /* ---------- Lịch tháng (bắt đầu từ thứ Hai), tim đánh dấu ngày tiệc ---------- */
  (function calendar() {
    const y = reception.getFullYear(), m = reception.getMonth();
    const lead = (new Date(y, m, 1).getDay() + 6) % 7; // số ô trống đầu tháng
    const days = new Date(y, m + 1, 0).getDate();
    const head = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d) => `<span class="calendar__wd">${d}</span>`);
    const cells = [];
    for (let i = 0; i < lead; i++) cells.push("<span></span>");
    for (let d = 1; d <= days; d++) {
      cells.push(d === reception.getDate()
        ? `<span class="is-day"><img src="assets/decor/calendar-heart.png" alt=""><b>${d}</b></span>`
        : `<span>${d}</span>`);
    }
    document.getElementById("calendar").innerHTML = head.join("") + cells.join("");
  })();

  /* ---------- Trình chiếu ảnh ---------- */
  document.getElementById("slideshow").innerHTML = cfg.photos.slideshow
    .map((src, i) => `<img src="${src}" alt="Ảnh cưới ${i + 1}" ${i ? 'loading="lazy"' : ""} class="${i ? "" : "is-active"}">`)
    .join("");
  document.getElementById("slideshow-dots").innerHTML = cfg.photos.slideshow
    .map((_, i) => `<button aria-label="Ảnh ${i + 1}" class="${i ? "" : "is-active"}"></button>`)
    .join("");

  /* ---------- Bản đồ ---------- */
  const q = encodeURIComponent(cfg.venue.mapQuery || cfg.venue.address);
  document.getElementById("map-frame").src = cfg.venue.mapEmbed || `https://maps.google.com/maps?q=${q}&z=15&output=embed`;
  document.getElementById("map-link").href = `https://www.google.com/maps/search/?api=1&query=${q}`;

  /* ---------- Dress code ---------- */
  if (cfg.dressCode && cfg.dressCode.length) {
    document.getElementById("dresscode").innerHTML = cfg.dressCode
      .map((c) => `<span style="background:${escapeHtml(c)}" title="${escapeHtml(c)}"></span>`)
      .join("");
  } else {
    document.getElementById("dresscode-section").hidden = true;
  }

  /* ---------- RSVP: số người ---------- */
  if (cfg.rsvp && cfg.rsvp.enabled) {
    const sel = document.getElementById("rsvp-count");
    for (let n = 1; n <= (cfg.rsvp.maxGuests || 5); n++) sel.add(new Option(`${n} người`, n));
    document.getElementById("rsvp-name").value = guest === cfg.defaultGuest ? "" : guest;
  } else {
    document.getElementById("rsvp-section").hidden = true;
  }

  /* ---------- Mừng cưới ---------- */
  if (cfg.gift.accounts.length) {
    document.getElementById("accounts").innerHTML = cfg.gift.accounts
      .map(
        (a) => `
        <div class="account">
          <p class="account__label">${escapeHtml(a.label)}</p>
          ${a.qr ? `<img class="account__qr" src="${escapeHtml(a.qr)}" alt="Mã QR mừng cưới ${escapeHtml(a.label)}">` : ""}
          ${a.bank ? `<p>${escapeHtml(a.bank)}</p>` : ""}
          ${a.number ? `<p class="account__number">${escapeHtml(a.number)}
            <button class="copy" data-copy="${escapeHtml(a.number)}">Sao chép</button></p>` : ""}
          ${a.name ? `<p>${escapeHtml(a.name)}</p>` : ""}
        </div>`
      )
      .join("");
  } else {
    document.getElementById("gift-section").hidden = true;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  window.escapeHtml = escapeHtml;
  window.WEDDING_VIEW = { ceremony, reception, receptionStart, guest };
})();
