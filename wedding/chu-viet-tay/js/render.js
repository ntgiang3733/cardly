/**
 * Đổ nội dung từ WEDDING_CONFIG vào trang.
 *  - [data-bind="key"]  -> textContent = view[key]  (xuống dòng "\n" giữ nguyên nhờ CSS pre-line)
 *  - [data-src="key"]   -> src = config.photos[key]
 *  - #calendar, #timeline, #families, #guest-name, bản đồ được dựng từ config.
 */
/* Ảnh trang trí gốc của mẫu (assets/decor/) dùng trong phần dựng bằng JS */
var DECOR = "assets/decor/";
var CIRCLE = `<img class="calendar__circle" src="${DECOR}circle-brush.png" alt="" aria-hidden="true">`;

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
    .slice(0, 3) // bố cục đường cong có 3 điểm
    .map((item, i) => {
      const side = i % 2 ? "right" : "left"; // phía đặt icon + tiêu đề
      const other = i % 2 ? "left" : "right";
      return `
      <div class="timeline__row timeline__row--${i + 1}">
        <span class="timeline__dot" data-anim="up"></span>
        ${item.icon ? `<img class="timeline__icon" src="${escapeHtml(item.icon)}" alt="" data-anim="${side}">` : ""}
        <p class="timeline__title" data-anim="${side}">${escapeHtml(item.title)}</p>
        <p class="timeline__clock" data-anim="${other}">${F.ampm(timeRef[item.time] || item.time)}</p>
        <p class="timeline__note" data-anim="${other}">${escapeHtml(item.note)}</p>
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
        <h2 class="person__title"><img src="${DECOR}text-${p.role.toLowerCase()}.png" alt="${p.role}"></h2>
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
