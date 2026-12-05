/**
 * Đổ nội dung từ WEDDING_CONFIG vào trang.
 *  - [data-bind="key"]  -> textContent = view[key]
 *  - [data-src="key"]   -> src = config.photos[key]
 *  - #families, #trio, #album-*, #calendar-grid, bản đồ, #guest-name được dựng từ config.
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const F = window.Format;

  const ceremony = F.parse(cfg.ceremony);
  const reception = F.parse(cfg.reception.date);

  /** Các chuỗi hiển thị đã tính sẵn. */
  const view = {
    groomFull: cfg.groom.fullName,
    brideFull: cfg.bride.fullName,
    groomShort: cfg.groom.shortName,
    brideShort: cfg.bride.shortName,
    coupleShort: `${cfg.groom.shortName} & ${cfg.bride.shortName}`,
    coupleDash: `${cfg.groom.shortName} - ${cfg.bride.shortName}`,
    ceremonyDots: F.dots(ceremony),
    receptionWeekday: F.weekdayTitle(reception),
    receptionDay: F.pad(reception.getDate()),
    receptionMonth: F.monthVi(reception),
    receptionYear: String(reception.getFullYear()),
    receptionMonthYear: F.monthYear(reception),
    startTime: cfg.reception.startTime,
    startTimeVi: F.viTime(cfg.reception.startTime),
    welcomeTime: F.viTime(cfg.reception.welcomeTime),
    venueName: cfg.venue.name,
    venueAddress: cfg.venue.address,
    quoteInterlude: cfg.quotes.interlude,
    quoteStory: cfg.quotes.story,
    chapterTitle: cfg.quotes.chapterTitle,
    quoteChapter: cfg.quotes.chapter,
  };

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

  // Nhà trai (trái) / nhà gái (phải)
  const sides = ["left", "right"];
  document.getElementById("families").innerHTML = cfg.families
    .map(
      (f, i) => `
      <div class="family" data-anim="${sides[i % 2]}">
        <h3>${escapeHtml(f.label)}</h3>
        <p>${(f.parents || []).map(escapeHtml).join("<br>")}</p>
        <p class="family__addr">${(f.address || []).map(escapeHtml).join("<br>")}</p>
      </div>`
    )
    .join("");

  // Ảnh: trả về thẻ <img> có thể phóng to
  const img = (src, anim, cls = "") =>
    `<img class="zoomable ${cls}" src="${src}" alt="" loading="lazy" data-anim="${anim}">`;

  const trioAnims = ["left", "up", "right"];
  document.getElementById("trio").innerHTML = cfg.photos.invite.map((s, i) => img(s, trioAnims[i])).join("");
  document.getElementById("album-pair").innerHTML = cfg.photos.pair.map((s, i) => img(s, sides[i])).join("");
  document.getElementById("album-chapter").innerHTML = cfg.photos.chapter.map((s, i) => img(s, sides[i])).join("");

  // Lịch tháng của ngày tiệc (tuần bắt đầu từ thứ Hai)
  (function renderCalendar() {
    const y = reception.getFullYear();
    const m = reception.getMonth();
    const lead = (new Date(y, m, 1).getDay() + 6) % 7; // số ô trống đầu tháng
    const days = new Date(y, m + 1, 0).getDate();
    const head = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d) => `<b>${d}</b>`).join("");
    let cells = "<span></span>".repeat(lead);
    for (let d = 1; d <= days; d++) {
      cells += d === reception.getDate() ? `<span class="is-day">${d}</span>` : `<span>${d}</span>`;
    }
    document.getElementById("calendar-grid").innerHTML = head + cells;
  })();

  // Bản đồ Google (nhúng không cần API key) + link mở ứng dụng
  const q = encodeURIComponent(cfg.venue.mapQuery || `${cfg.venue.name} ${cfg.venue.address}`);
  document.getElementById("map-frame").src = `https://maps.google.com/maps?q=${q}&z=15&output=embed`;
  document.getElementById("map-link").href = `https://www.google.com/maps/search/?api=1&query=${q}`;

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  window.escapeHtml = escapeHtml;
  window.WEDDING_VIEW = { ceremony };
})();
