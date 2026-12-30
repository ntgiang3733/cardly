/**
 * Mỗi phần của thiệp là một hàm trả về HTML; tên hàm = giá trị data-section trong index.html.
 * reveal(kiểu, trễ): phần tử trượt vào khi cuộn tới (css/base.css, js/effects.js).
 * Kiểu: fade | up | from-left | from-right | zoom.
 */
window.Sections = (function () {
  const cfg = window.CARD_CONFIG;
  const { $$, esc, lines } = window.Utils;
  const IMG = "assets/images";

  // Ngày giờ của buổi lễ, luôn theo giờ Việt Nam dù khách mở thiệp ở múi giờ nào
  const vnTime = (iso) => {
    const d = new Date(new Date(iso).getTime() + 7 * 3600e3);
    return {
      year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), weekday: d.getUTCDay(),
      clock: `${d.getUTCHours()}h${String(d.getUTCMinutes()).padStart(2, "0")}`,
    };
  };
  const start = vnTime(cfg.event.start);
  const end = vnTime(cfg.event.end);
  const weekday = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"][start.weekday];
  const shortDate = [start.day, start.month, start.year].map((n) => String(n).padStart(2, "0")).join(".");

  const reveal = (kind, delay = 0) => `data-reveal="${kind}"${delay ? ` style="--delay: ${delay}ms"` : ""}`;
  const side = (i) => (i % 2 ? "from-right" : "from-left");
  const paragraphs = (list, className) =>
    list.map((p, i) => `<p class="${className} text" ${reveal(side(i))}>${lines(p)}</p>`).join("");

  const decor = (file, className, attrs = "") =>
    `<img class="${className}" src="${IMG}/${file}" alt="" loading="lazy" ${attrs}>`;

  const chevron = (className = "") => `
    <svg class="chevron ${className}" viewBox="0 0 25 16" aria-hidden="true"><path d="M1 1l11.5 13L24 1"/></svg>`;

  const cap = (className) => `
    <svg class="${className}" viewBox="0 0 120 84" aria-hidden="true">
      <path d="M60 6 114 29 60 52 6 29Z"/><path d="M29 40v20c0 7 14 13 31 13s31-6 31-13V40"/>
      <path d="M60 29 102 36v24"/><path d="M102 60l-5 17h10Z"/><circle cx="60" cy="29" r="2.5"/>
    </svg>`;

  const hero = () => `
    <div class="hero__curtain"></div>
    <div class="medallion">
      <img class="medallion__cap" src="${IMG}/hero-cap.webp" alt="" ${reveal("zoom", 500)}>
      <p class="medallion__title" ${reveal("up", 700)}>${esc(cfg.hero.title)}</p>
      <h1 class="medallion__name" ${reveal("up", 850)}>${esc(cfg.name)}</h1>
      <p class="medallion__date" ${reveal("up", 1000)}>${shortDate}</p>
      <p class="medallion__time" ${reveal("up", 1100)}>${weekday}, ${start.clock} – ${end.clock}</p>
      <p class="medallion__place" ${reveal("up", 1200)}>${lines(cfg.hero.place)}</p>
      ${cfg.hero.phone ? `<a class="medallion__phone" href="tel:${esc(cfg.hero.phone)}" ${reveal("up", 1300)}>Tel: ${esc(cfg.hero.phone)}</a>` : ""}
      <img class="medallion__flower medallion__flower--top" src="${IMG}/hero-butterfly.webp" alt="" ${reveal("from-left", 600)}>
      <img class="medallion__flower medallion__flower--bottom" src="${IMG}/hero-butterfly.webp" alt="" ${reveal("from-right", 600)}>
    </div>`;

  const invitation = () => `
    ${decor("paper-invitation.webp", "paper")}
    <div class="banner banner--left" ${reveal("from-left")}>${decor("banner-left.webp", "")}</div>
    <div class="banner banner--right" ${reveal("from-right")}>${decor("banner-right.webp", "")}</div>
    <div ${reveal("zoom", 150)}>${cap("invitation__cap")}</div>
    <p class="invitation__verse" ${reveal("up", 300)}>${lines(cfg.invitation.verse)}</p>
    ${paragraphs(cfg.invitation.message, "invitation__message")}`;

  const countdown = () => `
    <h2 class="heading" ${reveal("up")}>${esc(cfg.countdown.heading)}</h2>
    <div class="timer" id="timer" role="timer">
      ${Object.entries(cfg.countdown.units).map(([unit, label], i) => `
        <div class="timer__unit" ${reveal("up", i * 120)}>
          <div class="timer__window"><span class="timer__number" data-unit="${unit}"></span></div>
          <div class="timer__label">${esc(label)}</div>
        </div>`).join('<span class="timer__colon">:</span>')}
    </div>`;

  /** Lịch tháng của buổi lễ, tuần bắt đầu từ thứ Hai; ngày lễ nằm trên bông hoa. */
  function calendar() {
    const offset = (new Date(Date.UTC(start.year, start.month - 1, 1)).getUTCDay() + 6) % 7;
    const total = new Date(Date.UTC(start.year, start.month, 0)).getUTCDate();
    const days = Array.from({ length: total }, (_, i) => i + 1);
    return `
    <div class="calendar" aria-hidden="true" ${reveal("from-left")}>
      ${["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d) => `<span class="calendar__head">${d}</span>`).join("")}
      ${days.map((day) => `
        <span class="calendar__day ${day === start.day ? "calendar__day--event" : ""}"
          ${day === 1 ? `style="grid-column-start: ${offset + 1}"` : ""}>${day}</span>`).join("")}
    </div>`;
  }

  const schedule = () => `
    ${decor("paper-schedule-top.webp", "schedule__paper schedule__paper--top")}
    ${decor("paper-schedule-bottom.webp", "schedule__paper schedule__paper--bottom")}
    <div class="schedule__title">
      ${decor("ornament-left.webp", "schedule__ornament schedule__ornament--left", reveal("from-left"))}
      <h2 class="heading" ${reveal("up")}>${esc(cfg.schedule.heading)}</h2>
      ${decor("ornament-right.webp", "schedule__ornament schedule__ornament--right", reveal("from-right"))}
    </div>
    <p class="schedule__month" ${reveal("up")}>Tháng ${start.month} · ${start.year}</p>
    ${calendar()}
    <p class="schedule__day" ${reveal("from-right")}>${weekday}, ngày ${start.day} tháng ${start.month}</p>
    <p class="schedule__time" ${reveal("from-left", 120)}>${start.clock} – ${end.clock}</p>`;

  const location = () => `
    <h2 class="heading" ${reveal("up")}>${esc(cfg.location.heading)}</h2>
    ${decor("ornament-location.webp", "location__ornament", reveal("zoom"))}
    <p class="location__name" ${reveal("from-left")}>${esc(cfg.location.name)}</p>
    ${cfg.location.address ? `<p class="location__address" ${reveal("from-right")}>${esc(cfg.location.address)}</p>` : ""}
    ${cfg.location.image ? `<img class="location__image" src="${esc(cfg.location.image)}" alt="${esc(cfg.name)}" loading="lazy" ${reveal("zoom")}>` : ""}
    ${[1, 2, 3, 4, 5, 6].map((n) => decor(`petal-${n}.webp`, `petal petal--${n}`)).join("")}
    ${cfg.location.mapEmbed ? `
    <div class="map" ${reveal("up")}>
      <iframe src="${esc(cfg.location.mapEmbed)}" title="${esc(cfg.location.name)}" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
      ${decor("map-ornament-top.webp", "map__ornament map__ornament--top")}
      ${decor("map-ornament-bottom.webp", "map__ornament map__ornament--bottom")}
    </div>` : ""}`;

  const dresscode = () => `
    ${decor("paper-details.webp", "paper")}
    <h2 class="heading" ${reveal("up")}>${esc(cfg.dresscode.heading)}</h2>
    <p class="text" ${reveal("from-left")}>${lines(cfg.dresscode.text)}</p>
    <ul class="swatches">
      ${cfg.dresscode.colors.map((color, i) => `
        <li class="swatches__item" ${reveal("from-right", i * 130)}><span class="swatches__color" style="background-color: ${esc(color.hex)}"></span>${esc(color.name)}</li>`).join("")}
    </ul>
    ${decor("flowers-details-right.webp", "dresscode__flowers dresscode__flowers--right", reveal("from-right"))}
    ${decor("flowers-details-left.webp", "dresscode__flowers dresscode__flowers--left", reveal("from-left"))}`;

  const print = (photo, kind) => `
    <div class="print ${photo.full ? "print--full" : ""}" ${reveal(kind)}>
      <img src="${esc(photo.src)}" alt="${esc(cfg.name)}" loading="lazy" ${photo.focus ? `style="object-position: ${esc(photo.focus)}"` : ""}>
    </div>`;

  const album = () => `
    <h2 class="heading" ${reveal("up")}>${esc(cfg.album.heading)}</h2>
    <div class="album__lead">
      ${print(cfg.album.lead, "zoom")}
      ${decor("hero-flower-bottom.webp", "album__flower", reveal("from-right", 300))}
    </div>
    <div class="album__grid">
      ${cfg.album.photos.map((photo, i) => `<div class="album__item">${print(photo, ["from-left", "from-right", "up"][i % 3])}</div>`).join("")}
    </div>`;

  const attendance = () => `
    <h2 class="heading" ${reveal("up")}>${esc(cfg.attendance.heading)}</h2>
    <p class="attendance__text text" ${reveal("from-left")}>${lines(cfg.attendance.text)}</p>
    <button class="attendance__open" type="button" data-open-rsvp>
      <img src="${IMG}/seal.webp" alt="" loading="lazy" ${reveal("zoom")}>
      <span class="bob">${chevron("chevron--up")}${esc(cfg.attendance.hint)}</span>
    </button>`;

  const thanks = () => `
    <h2 class="heading" ${reveal("up")}>${esc(cfg.thanks.heading)}</h2>
    ${paragraphs(cfg.thanks.message, "thanks__message")}`;

  const closing = () => `
    <img class="closing__photo" src="${esc(cfg.closing.photo)}" alt="${esc(cfg.name)}" loading="lazy">
    <p class="closing__name" ${reveal("up")}>${esc(cfg.name)}</p>
    ${decor("flowers-closing.webp", "closing__flowers", reveal("up"))}`;

  const builders = { hero, invitation, countdown, schedule, location, dresscode, album, attendance, thanks, closing };

  function render() {
    $$("[data-section]").forEach((el) => { el.innerHTML = builders[el.dataset.section](); });
  }

  return { render };
})();
