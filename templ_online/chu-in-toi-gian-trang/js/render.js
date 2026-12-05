/**
 * Đổ nội dung từ WEDDING_CONFIG vào trang.
 *  - [data-bind="key"]  -> textContent = view[key]
 *  - [data-src="key"]   -> src = config.photos[key]
 *  - #families, #gallery, #guest-name được dựng từ config.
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
    coupleShort: `${cfg.groom.shortName} & ${cfg.bride.shortName}`,
    ceremonyLong: F.long(ceremony),
    ceremonyDots: F.dots(ceremony),
    ceremonyTime: `Vào hồi ${F.hourTag(ceremony)}`,
    ceremonyWeekdayDate: `${F.weekdayVi(ceremony)} | ${F.dots(ceremony, ". ")}`,
    receptionWeekday: F.weekdayVi(reception),
    receptionDate: F.dots(reception),
    welcomeTime: F.viTime(cfg.reception.welcomeTime),
    startTime: F.viTime(cfg.reception.startTime),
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

  // Nhà trai / nhà gái
  document.getElementById("families").innerHTML = cfg.families
    .map(
      (f) => `
      <div class="family" data-anim="right">
        <h3 class="title-serif">${escapeHtml(f.label)}</h3>
        <p class="caps small">${f.address.map(escapeHtml).join("<br>")}</p>
        <span class="h-line"></span>
      </div>`
    )
    .join("");

  // Album 3 cột, cột trái trượt từ trái, cột phải trượt từ phải
  const anims = ["left", "up", "right"];
  document.getElementById("gallery").innerHTML = cfg.photos.gallery
    .map(
      (col, i) => `
      <div class="gallery__col">
        ${col.map((src) => `<img src="${src}" alt="" loading="lazy" data-anim="${anims[i]}">`).join("")}
      </div>`
    )
    .join("");

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  window.escapeHtml = escapeHtml;
  window.WEDDING_VIEW = { ceremony };
})();
