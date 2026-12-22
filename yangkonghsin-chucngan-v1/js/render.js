/**
 * Đổ nội dung từ WEDDING_CONFIG vào trang.
 *  - [data-bind="key"]  -> textContent = view[key]  (xuống dòng "\n" giữ nguyên nhờ CSS pre-line)
 *  - [data-src="key"]   -> src = config.photos[key]
 *  - #calendar, #timeline, #families, #guest-name, bản đồ được dựng từ config.
 */
/* Ảnh trang trí gốc của mẫu (assets/decor/) dùng trong phần dựng bằng JS */
var DECOR = "assets/decor/";
var CIRCLE = `<img class="calendar__circle" src="${DECOR}circle-brush.png" alt="" aria-hidden="true">`;
/* Hình máy bay (mũi hướng sang phải, tâm ở 0,0) dùng chung cho mọi icon máy bay */
var PLANE_PATH = "M13 0C13-1.5 11.6-2 10-2H4L-3-11H-6.5L-2.6-2H-8.5L-11.5-6H-14L-12.2 0-14 6H-11.5L-8.5 2H-2.6L-6.5 11H-3L4 2H10C11.6 2 13 1.5 13 0Z";

(function () {
  const cfg = window.WEDDING_CONFIG;
  const F = window.Format;

  const ceremony = F.parse(cfg.ceremony);
  const fl = cfg.flight;
  const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const dots = [F.pad(ceremony.getDate()), F.pad(ceremony.getMonth() + 1), ceremony.getFullYear()].join("·");

  /** Các chuỗi hiển thị đã tính sẵn. */
  const view = Object.assign({}, cfg.texts, {
    coupleFull: `${cfg.groom.fullName} & ${cfg.bride.fullName}`,
    coupleShort: `${cfg.groom.shortName} & ${cfg.bride.shortName}`,
    ceremonyYmd: F.ymd(ceremony),
    venueName: cfg.venue.name,
    venueAddress: cfg.venue.address,
    routeCodes: `${fl.from.code} ✈ ${fl.to.code}`,
    routeLine: `${fl.from.code} ✈ ${fl.to.code} · ${dots}`,
    ceremonyDots: dots,
    ceremonyShort: `${F.pad(ceremony.getDate())} ${MONTHS[ceremony.getMonth()]} ${ceremony.getFullYear()}`,
    ceremonyTime: F.hhmm(ceremony),
    airline: fl.airline,
    flightNumber: fl.number,
    seatClass: fl.seatClass,
    fromCode: fl.from.code,
    fromCity: fl.from.city,
    toCode: fl.to.code,
    toCity: fl.to.city,
  });

  document.querySelectorAll(".plane-shape").forEach((el) => el.setAttribute("d", PLANE_PATH));

  document.title = `Thiệp cưới ${view.coupleShort}`;

  document.querySelectorAll("[data-bind]").forEach((el) => {
    el.textContent = view[el.dataset.bind] ?? "";
  });

  document.querySelectorAll("[data-src]").forEach((el) => {
    const photo = cfg.photos[el.dataset.src];
    el.src = typeof photo === "string" ? photo : photo.src;
    if (photo.pos) el.style.objectPosition = photo.pos;
    el.loading = "lazy";
  });

  // Tên khách mời lấy từ ?to=...
  const guestName = new URLSearchParams(location.search).get("to") || cfg.defaultGuest;
  ["guest-name", "opening-guest", "pass-guest"].forEach((id) => {
    document.getElementById(id).textContent = guestName;
  });

  // Số ghế cố định theo tên khách (cùng tên luôn ra cùng ghế)
  let hash = 0;
  for (const ch of guestName) hash = (hash * 31 + ch.codePointAt(0)) >>> 0;
  document.getElementById("pass-seat").textContent = `${(hash % 28) + 1}${"ABCDEF"[(hash >>> 5) % 6]}`;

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

  // Groom & Bride: trang hộ chiếu + địa chỉ nhà trai / nhà gái
  const people = [
    { role: "Groom", p: cfg.groom, family: cfg.families[0], anim: "right", label: "PASSPORT · 護照" },
    { role: "Bride", p: cfg.bride, family: cfg.families[1], anim: "left", label: "PASSPORT · HỘ CHIẾU" },
  ];
  const mrz = (p) => {
    const name = p.fullName.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "D")
      .toUpperCase().replace(/[^A-Z ]/g, "").trim().split(/\s+/).join("<");
    return `P<${p.countryCode}<<${name}`.padEnd(30, "<").slice(0, 30);
  };
  document.getElementById("families").innerHTML = people
    .map(
      ({ role, p, family, anim, label }) => `
      <div class="person" data-anim="${anim}">
        <h2 class="person__title"><img src="${DECOR}text-${role.toLowerCase()}.png" alt="${role}"></h2>
        <div class="idpage">
          <p class="idpage__head">${label}</p>
          <div class="idpage__body">
            ${p.photo ? `<img class="idpage__photo zoomable" src="${escapeHtml(p.photo)}" alt="${escapeHtml(p.fullName)}" loading="lazy">` : ""}
            <dl>
              <dt>Họ tên · Name</dt><dd class="person__name">${escapeHtml(p.fullName)}</dd>
              <dt>Quốc tịch</dt><dd>${escapeHtml(p.nationality || "")}</dd>
              <dt>Từ · From</dt><dd>${escapeHtml(p.home || "")}</dd>
            </dl>
          </div>
          <p class="idpage__mrz">${escapeHtml(mrz(p))}<br>${"<".repeat(9)}${escapeHtml(view.ceremonyDots.replace(/·/g, ""))}${"<".repeat(13)}</p>
        </div>
        ${family ? `<p class="person__family">${escapeHtml(family.label)}</p>
        <p class="person__address">${family.address.map(escapeHtml).join("<br>")}</p>` : ""}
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
