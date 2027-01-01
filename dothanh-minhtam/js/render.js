/**
 * Đổ nội dung từ WEDDING_CONFIG vào trang.
 *  - [data-bind="key"]  -> textContent = view[key]
 *  - [data-src="key"]   -> src = config.photos[key]
 *  - #families, #trio, #album-*, #calendar-grid, #parties, #guest-name được dựng từ config.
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
    coupleFull: `${cfg.groom.fullName} & ${cfg.bride.fullName}`,
    ceremonyDots: F.dots(ceremony),
    ceremonySlashes: F.dots(ceremony, "/"),
    ceremonyLunar: `(Tức ngày ${cfg.ceremonyLunar} âm lịch)`,
    ceremonyYear: String(ceremony.getFullYear()),
    ceremonyMonthYear: F.monthYear(ceremony),
    quoteInterlude: cfg.quotes.interlude,
    quoteStory: cfg.quotes.story,
    chapterTitle: cfg.quotes.chapterTitle,
    quoteChapter: cfg.quotes.chapter,
  };

  document.title = `Thiệp cưới ${view.coupleFull}`;

  document.querySelectorAll("[data-bind]").forEach((el) => {
    el.textContent = view[el.dataset.bind] ?? "";
  });

  document.querySelectorAll("[data-src]").forEach((el) => {
    const isHero = el.dataset.src === "hero"; // ảnh đầu thiệp tải trước, ảnh khác đợi cuộn tới
    el.loading = isHero ? "eager" : "lazy";
    if (isHero) el.fetchPriority = "high";
    el.src = cfg.photos[el.dataset.src];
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
        ${(f.parents || []).map((p) => `<p class="family__parent">${escapeHtml(p)}</p>`).join("")}
        <p class="family__addr">${(f.address || []).map(escapeHtml).join("<br>")}</p>
      </div>`
    )
    .join("");

  // Ảnh trong config: "đường dẫn" hoặc { src, pos } -> thẻ <img> có thể phóng to
  const img = (photo, anim) => {
    const { src, pos } = typeof photo === "string" ? { src: photo } : photo;
    const style = pos ? ` style="object-position:${pos}"` : "";
    return `<img class="zoomable" src="${src}" alt="Ảnh cưới" loading="lazy" data-anim="${anim}"${style}>`;
  };

  const trioAnims = ["left", "up", "right"];
  document.getElementById("trio").innerHTML = cfg.photos.invite.map((s, i) => img(s, trioAnims[i])).join("");
  document.getElementById("album-pair").innerHTML = cfg.photos.album.map((s, i) => img(s, sides[i])).join("");
  document.getElementById("album-chapter").innerHTML = cfg.photos.chapter
    .map((s, i) => img(s, ["up", "left", "right"][i]))
    .join("");

  // Mừng cưới
  document.getElementById("gift").hidden = !cfg.gifts.length;
  document.getElementById("gifts").innerHTML = cfg.gifts
    .map(
      (g, i) => `
      <div class="gift" data-anim="${sides[i % 2]}">
        <h3 class="gift__label">${escapeHtml(g.label)}</h3>
        <img class="gift__qr zoomable" src="${escapeHtml(g.qr)}" alt="Mã QR chuyển khoản ${escapeHtml(g.label)}" loading="lazy">
        <p class="gift__owner">${escapeHtml(g.owner)}</p>
        <p>${escapeHtml(g.bank)}</p>
        <p class="gift__account">${escapeHtml(g.account)}</p>
        <button type="button" class="btn" data-copy="${escapeHtml(g.account.replace(/\s/g, ""))}">Chép số TK</button>
        <a class="gift__save" href="${escapeHtml(g.qr)}" download>Lưu mã QR</a>
      </div>`
    )
    .join("");

  // Lịch tháng cưới, đánh dấu các ngày có tiệc (tuần bắt đầu từ thứ Hai)
  (function renderCalendar() {
    const y = ceremony.getFullYear();
    const m = ceremony.getMonth();
    const lead = (new Date(y, m, 1).getDay() + 6) % 7; // số ô trống đầu tháng
    const days = new Date(y, m + 1, 0).getDate();
    const head = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d) => `<b>${d}</b>`).join("");
    const partyDays = cfg.parties
      .map((p) => F.parse(p.date))
      .filter((d) => d.getFullYear() === y && d.getMonth() === m)
      .map((d) => d.getDate());
    let cells = "<span></span>".repeat(lead);
    for (let d = 1; d <= days; d++) {
      cells += partyDays.includes(d) ? `<span class="is-day">${d}</span>` : `<span>${d}</span>`;
    }
    document.getElementById("calendar-grid").innerHTML = head + cells;
  })();

  const lines = (arr) => (arr || []).map(escapeHtml).join("<br>");

  // Mỗi buổi tiệc một phần riêng: giờ, địa chỉ, bản đồ
  document.getElementById("parties").innerHTML = cfg.parties
    .map((p) => {
      const d = F.parse(p.date);
      const label = escapeHtml(p.label);
      return `
      <div class="notch" data-anim="up"></div>
      <section class="party">
        <h2 class="title party__title" data-anim="up">${label}</h2>
        <p class="invite-at" data-anim="up">Vào lúc</p>
        <div class="when" data-anim="up">
          <span class="when__side">${escapeHtml(p.time)}</span>
          <div class="when__mid">
            <span>${F.weekdayTitle(d)}</span>
            <b>${F.pad(d.getDate())}</b>
            <span>${F.monthVi(d)}</span>
          </div>
          <span class="when__side">${d.getFullYear()}</span>
        </div>
        <p class="party__lunar" data-anim="up">(Tức ngày ${escapeHtml(p.lunar)} âm lịch)</p>
        <h3 class="party__place" data-anim="up">Địa điểm tổ chức <img class="pin" src="assets/decor/icon-map.png" alt=""></h3>
        <p class="party__address" data-anim="up">${lines(p.address)}</p>
        <div class="map" data-anim="up">
          <iframe src="${escapeHtml(p.mapEmbed)}" title="Bản đồ ${label}" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
          <a class="map__open" href="${escapeHtml(p.mapLink)}" target="_blank" rel="noopener">Mở trong Google Map</a>
        </div>
      </section>`;
    })
    .join("");

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  window.escapeHtml = escapeHtml;
  window.WEDDING_VIEW = { ceremony };
})();
