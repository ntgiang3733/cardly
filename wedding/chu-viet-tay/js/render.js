/**
 * Đổ nội dung từ WEDDING_CONFIG vào trang.
 *  - [data-bind="key"]  -> textContent = view[key]  (xuống dòng "\n" giữ nguyên nhờ CSS pre-line)
 *  - [data-src="key"]   -> src = config.photos[key]
 *  - #calendar, #timeline, #families, #guest-name, bản đồ được dựng từ config.
 */
/* ---------- Hình vẽ tay (SVG nội tuyến) ---------- */
var CIRCLE = `<svg class="calendar__circle" viewBox="0 0 120 110" aria-hidden="true">
  <path d="M70 8 C 30 2, 6 30, 8 58 C 10 90, 45 106, 78 98 C 108 90, 118 60, 108 34 C 98 12, 70 4, 44 10"/></svg>`;

var ICONS = {
  chandelier: `<svg class="timeline__icon" viewBox="0 0 80 80" aria-hidden="true">
    <path d="M40 4v14M40 18l-4 6h8zM34 24h12M40 24v10"/>
    <path d="M12 36c6 10 22 10 28 0c6 10 22 10 28 0M20 36c4 8 16 8 20 0c4 8 16 8 20 0"/>
    <path d="M12 30v6M28 30v6M40 28v8M52 30v6M68 30v6"/>
    <path d="M18 46c8 8 36 8 44 0M40 46v10M30 56h20M34 56l6 10l6-10"/>
    <circle class="fill" cx="14" cy="48" r="2"/><circle class="fill" cx="26" cy="52" r="2"/><circle class="fill" cx="54" cy="52" r="2"/><circle class="fill" cx="66" cy="48" r="2"/><circle class="fill" cx="40" cy="70" r="2"/></svg>`,
  candles: `<svg class="timeline__icon" viewBox="0 0 80 80" aria-hidden="true">
    <path d="M22 18v42M30 10v50M38 14v46M46 20v40"/>
    <path d="M22 14c-2-3 0-6 0-6s2 3 0 6M30 6c-2-3 0-5 0-5s2 2 0 5M38 10c-2-3 0-5 0-5s2 2 0 5M46 16c-2-3 0-5 0-5s2 2 0 5"/>
    <path d="M58 30h12c0 8-3 12-6 12s-6-4-6-12zM64 42v18M59 60h10"/>
    <path class="accent" d="M14 60h46M18 60c-6-6-10 0-6 4s10 0 14-4c4 4 10 8 14 4s0-10-6-4M26 60l-6 12M30 60l4 12M50 60c4-6 10-4 8 2s-8 2-8-2"/></svg>`,
  glasses: `<svg class="timeline__icon" viewBox="0 0 80 80" aria-hidden="true">
    <path d="M26 6v34M34 4v36M48 6v34M56 8v32"/>
    <path d="M22 40l10 28M36 40l-8 28M44 40l10 28M58 40l-8 28"/>
    <path class="accent" d="M18 30c-6-6-12 2-6 6s12-2 16-6c4 4 10 10 16 6s0-12-6-6M44 30c-6-6-12 2-6 6s12-2 16-6c4 4 10 10 16 6s0-12-6-6M28 34l-8 14M34 34l4 14M54 34l-6 14M60 34l6 14"/>
    <path d="M18 70h20M42 70h20"/></svg>`,
};

(function () {
  const cfg = window.WEDDING_CONFIG;
  const F = window.Format;

  const ceremony = F.parse(cfg.ceremony);

  /** Các chuỗi hiển thị đã tính sẵn. */
  const view = Object.assign({}, cfg.texts, {
    coupleFull: `${cfg.groom.fullName} & ${cfg.bride.fullName}`,
    coupleShort: `${cfg.groom.shortName} & ${cfg.bride.shortName}`,
    ceremonyYmd: F.ymd(ceremony),
    venueName: cfg.venue.name,
    venueAddress: cfg.venue.address,
  });

  document.title = `Thiệp cưới ${view.coupleShort}`;

  document.querySelectorAll("[data-bind]").forEach((el) => {
    el.textContent = view[el.dataset.bind] ?? "";
  });

  document.querySelectorAll("[data-src]").forEach((el) => {
    el.src = cfg.photos[el.dataset.src];
    el.loading = "lazy";
  });

  // Tên khách mời lấy từ ?to=...
  const guest = new URLSearchParams(location.search).get("to");
  document.getElementById("guest-name").textContent = guest || cfg.defaultGuest;

  // Lịch 3 ngày: hôm trước – ngày cưới (khoanh tròn) – hôm sau
  document.getElementById("calendar").innerHTML = [-1, 0, 1]
    .map((offset, i) => {
      const d = F.addDays(ceremony, offset);
      const anim = ["right", "up", "left"][i];
      return `
      <div class="calendar__col${offset === 0 ? " is-day" : ""}">
        <p class="calendar__weekday" data-anim="${anim}">${F.weekdayEn(d)}</p>
        <p class="calendar__day" data-anim="${anim}">${F.pad(d.getDate())}${offset === 0 ? CIRCLE : ""}</p>
      </div>`;
    })
    .join("");

  // Lịch trình: giờ "@ceremony" | "@welcome" | "@start" lấy từ phần ngày giờ ở trên
  const timeRef = {
    "@ceremony": F.hhmm(ceremony),
    "@welcome": cfg.reception.welcomeTime,
    "@start": cfg.reception.startTime,
  };
  document.getElementById("timeline").innerHTML = cfg.timeline
    .map((item, i) => {
      const side = i % 2 ? "right" : "left"; // phía đặt icon + tiêu đề
      const other = i % 2 ? "left" : "right";
      return `
      <div class="timeline__row timeline__row--${side}">
        <div class="timeline__event" data-anim="${side}">
          ${ICONS[item.icon] || ""}
          <p class="timeline__title">${escapeHtml(item.title)}</p>
        </div>
        <span class="timeline__dot"></span>
        <div class="timeline__time" data-anim="${other}">
          <p class="timeline__clock">${F.ampm(timeRef[item.time] || item.time)}</p>
          <p class="timeline__note">${escapeHtml(item.note)}</p>
        </div>
      </div>`;
    })
    .join("");

  // Groom & Bride + địa chỉ nhà trai / nhà gái
  const people = [
    { role: "Groom", name: cfg.groom.fullName, family: cfg.families[0], anim: "right" },
    { role: "Bride", name: cfg.bride.fullName, family: cfg.families[1], anim: "left" },
  ];
  document.getElementById("families").innerHTML = people
    .map(
      (p) => `
      <div class="person" data-anim="${p.anim}">
        <h2 class="script">${p.role}</h2>
        <p class="person__name">${escapeHtml(p.name)}</p>
        ${p.family ? `<p class="person__family">${escapeHtml(p.family.label)}</p>
        <p class="person__address">${p.family.address.map(escapeHtml).join("<br>")}</p>` : ""}
      </div>`
    )
    .join("");

  // Bản đồ Google (nhúng không cần API key)
  const q = encodeURIComponent(cfg.venue.mapQuery || cfg.venue.address);
  document.getElementById("map-frame").src = `https://maps.google.com/maps?q=${q}&z=15&output=embed`;
  document.getElementById("map-link").href = `https://www.google.com/maps/search/?api=1&query=${q}`;

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  window.escapeHtml = escapeHtml;
  window.WEDDING_VIEW = { ceremony };
})();
