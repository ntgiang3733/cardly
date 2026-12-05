/**
 * Đổ nội dung từ WEDDING_CONFIG vào trang.
 *  - [data-bind="key"]  -> textContent = view[key]
 *  - [data-text="key"]  -> config.texts[key] (chuỗi, hoặc mảng dòng -> <br>)
 *  - [data-src="key"]   -> src = config.photos[key]
 *  - #families, #guest-name, bản đồ, nút liên hệ được dựng từ config.
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const F = window.Format;

  const ceremony = F.parse(cfg.ceremony);

  /** Các chuỗi hiển thị đã tính sẵn. */
  const view = {
    groomFull: cfg.groom.fullName,
    brideFull: cfg.bride.fullName,
    groomShort: cfg.groom.shortName,
    brideShort: cfg.bride.shortName,
    coupleShort: `${cfg.groom.shortName} & ${cfg.bride.shortName}`,
    ceremonyLongVi: F.longVi(ceremony),
    ceremonyLunar: F.lunarVi(ceremony),
    ceremonyTime12: F.time12(ceremony),
    ceremonyDayMonth: F.dayMonth(ceremony),
    welcomeTime: F.viTime(cfg.reception.welcomeTime),
    startTime: F.viTime(cfg.reception.startTime),
    venueAddress: cfg.venue.address,
  };

  document.title = `Thiệp cưới ${view.coupleShort}`;

  document.querySelectorAll("[data-bind]").forEach((el) => {
    el.textContent = view[el.dataset.bind] ?? "";
  });

  // Đoạn văn: mảng -> mỗi phần tử một dòng, "" -> dòng trống
  document.querySelectorAll("[data-text]").forEach((el) => {
    const value = cfg.texts[el.dataset.text] ?? "";
    el.innerHTML = Array.isArray(value)
      ? value.map((line) => (line ? escapeHtml(line) : "")).join("<br>")
      : escapeHtml(value);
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
      <div class="family" data-anim="up">
        <h4>${escapeHtml(f.label)}</h4>
        <p>${f.address.map(escapeHtml).join("<br>")}</p>
      </div>`
    )
    .join("");

  // Bản đồ (Google Maps nhúng, không cần API key)
  const q = encodeURIComponent(cfg.venue.mapQuery || cfg.venue.address);
  document.getElementById("map-frame").src = `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
  document.getElementById("map-link").href = `https://www.google.com/maps/search/?api=1&query=${q}`;

  // Nút "Liên hệ": gọi điện, ẩn nếu chưa nhập số
  document.querySelectorAll("[data-phone]").forEach((a) => {
    const phone = (cfg[a.dataset.phone].phone || "").replace(/[^\d+]/g, "");
    if (phone) a.href = `tel:${phone}`;
    else a.hidden = true;
  });

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  window.escapeHtml = escapeHtml;
  window.WEDDING_VIEW = { ceremony };
})();
