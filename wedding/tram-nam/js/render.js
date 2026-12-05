/**
 * Đổ nội dung từ WEDDING_CONFIG vào trang.
 *  - [data-bind="key"]        -> textContent = view[key]
 *  - [data-bind-lines="key"]  -> các dòng của view[key] (mảng), ngăn bằng <br>
 *  - [data-bind-paras="key"]  -> mỗi phần tử của view[key] là một <p>
 *  - [data-src="a.b"]         -> src = config.photos.a.b (hỗ trợ chỉ số mảng: heroCorners.0)
 *  - #story-chapters, #families, #gallery, #guest-name, #map-link được dựng từ config.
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
    coupleFull: `${cfg.groom.fullName} & ${cfg.bride.fullName}`,
    ceremonyDots: F.dots(ceremony),
    storyYears: cfg.story.years,
    brideIntro: cfg.bride.intro,
    groomIntro: cfg.groom.intro,
    inviteTop: cfg.texts.inviteTop,
    inviteVenue: cfg.texts.inviteVenue,
    inviteThanks: cfg.texts.inviteThanks,
    closing: cfg.texts.closing,
    venueName: cfg.venue.name,
    venueAddress: cfg.venue.address,
    welcomeTime: cfg.reception.welcomeTime,
    startTime: cfg.reception.startTime,
    receptionDay: `${F.weekdayVi(reception)} | ${F.longVi(reception)}`,
    receptionLunar: cfg.showLunarDate ? F.lunarVi(reception) : "",
  };

  document.title = `Thiệp cưới ${view.coupleShort}`;

  document.querySelectorAll("[data-bind]").forEach((el) => {
    el.textContent = view[el.dataset.bind] ?? "";
  });
  document.querySelectorAll("[data-bind-lines]").forEach((el) => {
    el.innerHTML = (view[el.dataset.bindLines] || []).map(escapeHtml).join("<br>");
  });
  document.querySelectorAll("[data-bind-paras]").forEach((el) => {
    el.innerHTML = (view[el.dataset.bindParas] || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("");
  });

  const photo = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), cfg.photos);
  document.querySelectorAll("[data-src]").forEach((el) => {
    el.src = photo(el.dataset.src) || "";
    el.loading = "lazy";
  });

  // Tên khách mời lấy từ ?to=...
  const guest = new URLSearchParams(location.search).get("to");
  document.getElementById("guest-name").textContent = guest || cfg.defaultGuest;

  // Link bản đồ
  const mapLink = document.getElementById("map-link");
  mapLink.href =
    cfg.venue.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent([cfg.venue.name, ...cfg.venue.address].join(" "));

  // Chuyện tình yêu: ảnh (trong khung viền răng cưa) và chữ so le trái / phải
  document.getElementById("story-chapters").innerHTML = cfg.story.chapters
    .map(
      (c, i) => `
      <div class="chapter ${i % 2 ? "chapter--flip" : ""}">
        <div class="chapter__frame" data-anim="${i % 2 ? "right" : "left"}">
          <img class="chapter__photo" src="${escapeHtml(c.photo)}" alt="" loading="lazy">
        </div>
        <p class="chapter__text" data-anim="${i % 2 ? "left" : "right"}">${escapeHtml(c.text)}</p>
      </div>`
    )
    .join("");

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

  // Dải ảnh nghiêng
  document.getElementById("gallery").innerHTML = cfg.photos.gallery
    .map(
      (src, i) =>
        `<img class="film__photo" src="${escapeHtml(src)}" alt="" loading="lazy" data-anim="${i < cfg.photos.gallery.length / 2 ? "left" : "right"}">`
    )
    .join("");

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  window.escapeHtml = escapeHtml;
  window.WEDDING_VIEW = { ceremony };
})();
