/**
 * Dựng HTML cho từng phần của thiệp từ config.
 * Mỗi hàm nhận (cfg, ctx) và trả về chuỗi HTML; render.js gắn vào <section data-section="...">.
 * Thêm một phần mới: viết hàm ở đây + thêm <section data-section="tên"> vào index.html.
 */
window.Sections = (function () {
  const { esc, withGuest } = window.Utils;
  const F = window.Format;

  const ICON = {
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5M14 10a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3z"/><path d="M3 6l9 7 9-7"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  };

  const STAR = '<img class="star" src="assets/images/decor/star.svg" alt="" width="12" height="12">';
  const heading = (text) => `<h2 class="heading" data-reveal="down">${esc(text)}</h2>`;
  const couple = (cfg) => `${esc(cfg.groom.shortName)} ${STAR} ${esc(cfg.bride.shortName)}`;

  /* ---------------- Bìa ---------------- */
  function cover(cfg, { date }) {
    const c = cfg.cover;
    return `
      <img class="cover__pond" src="assets/images/decor/pond.webp" alt="" fetchpriority="high">
      <img class="cover__ornament" src="assets/images/decor/ornament.webp" alt="" fetchpriority="high">
      <h1 class="cover__title">${esc(c.title)}</h1>
      <img class="cover__hero" src="${esc(c.photo)}" alt="${esc(cfg.groom.shortName)} &amp; ${esc(cfg.bride.shortName)}" fetchpriority="high">
      <p class="cover__names">${couple(cfg)}</p>
      <div class="cover__lines">${c.lines.map((l) => `<p>${esc(l)}</p>`).join("")}</div>
      <div class="cover__date">
        <p>${F.dots(date, " . ")}</p>
        <p>${esc(F.weekdayVi(date).toUpperCase())} · ${F.hhmm(date)}</p>
      </div>`;
  }

  /* ---------------- Lời mời + gia đình ---------------- */
  function greeting(cfg) {
    const g = cfg.greeting;
    const child = (side) => cfg[side].fullName;
    const families = cfg.families.map((f) => `
      <div class="family__row">
        <p class="family__label">${esc(f.label)}</p>
        <p class="family__parents">${f.parents.map(esc).join(" · ")}</p>
        <p class="family__child"><span>${esc(f.relation)}</span><strong>${esc(child(f.side))}</strong></p>
      </div>`).join("");
    const contact = cfg.contacts.enabled
      ? `<button class="link-action" type="button" data-action="contacts">${ICON.phone}Liên hệ</button>`
      : "";
    return `
      <h2 class="heading" data-reveal="down">${withGuest(g.heading, cfg.defaultGuest)}</h2>
      <img class="greeting__doves" src="assets/images/decor/doves.webp" alt="">
      <div data-reveal>
        <p>${esc(g.message)}</p>
        <div class="family">${families}</div>
        <p class="script-signature">${esc(g.signature)}</p>
      </div>
      ${contact}`;
  }

  /* ---------------- Cô dâu chú rể ---------------- */
  function people(cfg) {
    const c = cfg.couple;
    const person = (p, role, dir) => `
      <article class="person" data-reveal="${dir}">
        <p class="person__role">${esc(role)}</p>
        <div class="person__frame"><img src="${esc(p.photo)}" alt="${esc(p.fullName)}" loading="lazy"></div>
        <h3>${esc(p.fullName)}</h3>
        <p>${esc(p.intro)}</p>
      </article>`;
    return `
      ${heading(c.heading)}
      <div class="people">
        ${person(cfg.groom, c.groomRole, "left")}
        ${person(cfg.bride, c.brideRole, "right")}
      </div>`;
  }

  /* ---------------- Phỏng vấn (lật từng câu) ---------------- */
  function interview(cfg) {
    const it = cfg.interview;
    const answer = (who, text) => (text ? `<div class="answer"><small>${esc(who)}</small><p>${esc(text)}</p></div>` : "");
    const slides = it.items.map((q, i) => `
      <div class="interview__slide" ${i ? "hidden" : ""}>
        <h3 class="interview__question">${esc(q.question)}</h3>
        ${answer(cfg.groom.fullName, q.groom)}
        ${answer(cfg.bride.fullName, q.bride)}
      </div>`).join("");
    const pager = it.items.length > 1 ? `
      <nav class="pager" aria-label="Câu hỏi">
        <button type="button" data-step="-1" aria-label="Câu trước">‹</button>
        <span><b data-current>1</b> / ${it.items.length}</span>
        <button type="button" data-step="1" aria-label="Câu sau">›</button>
      </nav>` : "";
    return `${heading(it.heading)}<div class="interview__slides" data-reveal aria-live="polite">${slides}</div>${pager}`;
  }

  /* ---------------- Lịch + đếm ngược ---------------- */
  function schedule(cfg, { date }) {
    const s = cfg.schedule;
    const y = date.getFullYear(), m = date.getMonth();
    const days = new Date(y, m + 1, 0).getDate();
    const labels = s.weekStartsMonday ? ["T2", "T3", "T4", "T5", "T6", "T7", "CN"] : ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
    const firstCol = (new Date(y, m, 1).getDay() + (s.weekStartsMonday ? 6 : 0)) % 7;
    const cells = [
      ...labels.map((d) => `<small>${d}</small>`),
      ...Array.from({ length: firstCol }, () => "<span></span>"),
      ...Array.from({ length: days }, (_, i) =>
        `<span${i + 1 === date.getDate() ? ' aria-current="date"' : ""}>${i + 1}</span>`),
    ].join("");

    const lunar = cfg.showLunar ? `<br>${F.lunarText(date)}` : "";
    const countdown = s.countdown ? `
      <div class="countdown" data-reveal>
        <div class="countdown__units" role="timer" aria-label="Thời gian còn lại đến ngày cưới">
          <div><strong data-unit="days">0</strong><small>NGÀY</small></div>
          <div><strong data-unit="hours">0</strong><small>GIỜ</small></div>
          <div><strong data-unit="minutes">0</strong><small>PHÚT</small></div>
          <div><strong data-unit="seconds">0</strong><small>GIÂY</small></div>
        </div>
        <p class="countdown__summary" data-summary></p>
      </div>` : "";

    return `
      <h2 class="schedule__month" data-reveal="down">THÁNG ${m + 1}</h2>
      <div class="calendar" data-reveal>${cells}</div>
      <div class="date-copy" data-reveal>
        <p>${esc(F.weekdayVi(date))}, ngày ${date.getDate()} tháng ${m + 1} năm ${y}</p>
        <p>${F.hhmm(date)} ${F.dayPeriod(date)}${lunar}</p>
        <p>${esc(cfg.venue.name)}</p>
      </div>
      ${countdown}`;
  }

  /* ---------------- Album ảnh ---------------- */
  function gallery(cfg) {
    const g = cfg.gallery;
    const tiles = g.photos.map((src, i) => `
      <button type="button" class="gallery__tile" data-index="${i}" aria-label="Xem ảnh ${i + 1}">
        <img src="${esc(src)}" alt="" loading="lazy" draggable="false">
      </button>`).join("");
    return `${heading(g.heading)}<div class="gallery__grid" data-reveal>${tiles}</div><p class="script-signature">${esc(g.signature)}</p>`;
  }

  /* ---------------- Video ---------------- */
  function video(cfg) {
    const v = cfg.video;
    return `
      ${heading(v.heading)}
      <button type="button" class="video__poster" data-action="video" aria-label="Phát video cưới" data-reveal>
        <img src="${esc(v.poster)}" alt="" loading="lazy">
        <span class="video__title">${esc(v.title)}</span>
        <span class="video__play">${ICON.play}</span>
      </button>`;
  }

  /* ---------------- Thông tin cho khách (tab) ---------------- */
  function notices(cfg) {
    const n = cfg.notices;
    const tabs = n.tabs.map((t, i) =>
      `<button type="button" role="tab" id="notice-tab-${i}" aria-controls="notice-panel" aria-selected="${i === 0}" data-index="${i}">${esc(t.title)}</button>`).join("");
    return `
      ${heading(n.heading)}
      <div class="notices__tabs" role="tablist" aria-label="Thông tin">${tabs}</div>
      <div class="notices__photo"></div>
      <article class="notices__panel" id="notice-panel" role="tabpanel" aria-live="polite"><h3></h3><p></p></article>`;
  }

  /* ---------------- Địa điểm ---------------- */
  function location(cfg) {
    const v = cfg.venue;
    const q = encodeURIComponent(v.address);
    const guides = v.guides.map((g, i) => `
      <details${i === 0 ? " open" : ""}>
        <summary><strong>${esc(g.title)}</strong>${ICON.chevron}</summary>
        <p>${esc(g.text)}</p>
      </details>`).join("");
    return `
      ${heading("Địa điểm")}
      <div class="venue" data-reveal>
        <h3>${esc(v.name)}</h3>
        <p>${esc(v.address)}</p>
      </div>
      <div class="map">
        <iframe title="Bản đồ ${esc(v.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?q=${q}&z=16&output=embed"></iframe>
      </div>
      <div class="map-actions">
        <a class="link-action" href="${esc(v.mapUrl || `https://www.google.com/maps/search/?api=1&query=${q}`)}" target="_blank" rel="noopener">Google Maps</a>
        <a class="link-action" href="https://www.google.com/maps/dir/?api=1&destination=${q}" target="_blank" rel="noopener">Chỉ đường</a>
        <button class="link-action" type="button" data-copy="${esc(v.address)}" data-copy-done="Đã sao chép địa chỉ">Sao chép</button>
      </div>
      <div class="accordion">${guides}</div>`;
  }

  /* ---------------- Hộp mừng cưới ---------------- */
  function gift(cfg) {
    const g = cfg.gift;
    const row = (a) => `
      <div class="account">
        <div class="account__info">
          <p>${esc(a.role)} | ${esc(a.holder)}</p>
          <p><span>${esc(a.bank)}</span> ${esc(a.number)}</p>
        </div>
        ${g.showQr && a.bankId ? `<button class="link-action" type="button" data-qr='${esc(JSON.stringify(a))}'>Mã QR</button>` : ""}
        <button class="link-action" type="button" data-copy="${esc(a.number)}" data-copy-done="Đã sao chép số tài khoản">Sao chép</button>
      </div>`;
    const groups = g.groups.map((grp) => `
      <details class="accordion-plus">
        <summary>${esc(grp.title)}</summary>
        <div class="accounts">${grp.accounts.map(row).join("")}</div>
      </details>`).join("");
    return `${heading(g.heading)}<p data-reveal>${esc(g.message)}</p><div class="gift__groups">${groups}</div>`;
  }

  /* ---------------- Sổ lưu bút ---------------- */
  function guestbook(cfg) {
    const g = cfg.guestbook;
    return `
      ${heading(g.heading)}
      <button class="guestbook__envelope" type="button" data-action="guestbook" aria-haspopup="dialog" aria-label="Đọc lời chúc">
        <img src="assets/images/decor/guestbook-envelope.webp" alt="" loading="lazy" width="900" height="600">
      </button>
      <p class="hint">${esc(g.hint)}</p>`;
  }

  /* ---------------- Xác nhận tham dự ---------------- */
  function rsvp(cfg) {
    const r = cfg.rsvp;
    return `
      ${heading(r.heading)}
      <p data-reveal>${esc(r.message)}</p>
      <p class="rsvp__status" data-rsvp-status hidden></p>
      <button class="btn-solid" type="button" data-action="rsvp">Gửi xác nhận tham dự</button>`;
  }

  /* ---------------- Khách gửi ảnh ---------------- */
  function guestPhotos(cfg) {
    const g = cfg.guestPhotos;
    return `
      ${heading(g.heading)}
      <img class="guest-photos__photo" src="${esc(g.photo)}" alt="" loading="lazy" data-reveal>
      <p>${esc(g.message)}</p>
      <button class="link-action" type="button" data-action="upload">${ICON.camera}Gửi ảnh cho chúng mình</button>`;
  }

  /* ---------------- Lời cảm ơn ---------------- */
  function closing(cfg) {
    const c = cfg.closing;
    return `
      ${heading(c.heading)}
      <div class="closing__art">
        <span aria-hidden="true">${c.poem.map(esc).join("<br>")}</span>
        <img src="${esc(c.photo)}" alt="Lời cảm ơn" loading="lazy" data-reveal>
      </div>
      <p data-reveal>${esc(c.message)}</p>
      <p class="closing__names">${couple(cfg)}</p>`;
  }

  /* ---------------- Chân trang: chia sẻ ---------------- */
  function footer(cfg) {
    const share = cfg.share.enabled ? `
      <div class="share">
        <button type="button" data-action="copy-link"><span>${ICON.link}</span><small>Sao chép link</small></button>
        <button type="button" data-action="share"><span>${ICON.share}</span><small>Chia sẻ</small></button>
      </div>` : "";
    return `
      ${share}
      <img class="footer__ornament" src="assets/images/decor/ornament.webp" alt="" loading="lazy">
      <img class="footer__swans" src="assets/images/decor/swans.webp" alt="" loading="lazy">`;
  }

  return { ICON, cover, greeting, people, interview, schedule, gallery, video, notices, location, gift, guestbook, rsvp, guestPhotos, closing, footer };
})();
