/**
 * Các phần tương tác: hiện dần khi cuộn, đếm ngược, lật câu hỏi, tab thông tin, xem ảnh lớn,
 * video, liên hệ, mã QR, sao chép, chia sẻ, nhạc nền.
 * Nút bấm dùng data-action="..." và được xử lý chung ở ACTIONS (cuối file).
 */
window.Widgets = (function () {
  const cfg = window.WEDDING_CONFIG;
  const { $, $$, esc, toast, copyText, modal } = window.Utils;

  /* ---------- Hiện dần khi cuộn tới ---------- */
  function reveal() {
    const items = $$("[data-reveal]");
    if (!("IntersectionObserver" in window)) return items.forEach((el) => el.classList.add("is-visible"));
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-visible");
      io.unobserve(e.target);
    }), { rootMargin: "0px 0px -8% 0px" });
    items.forEach((el) => io.observe(el));
  }

  /* ---------- Đếm ngược ---------- */
  function countdown(date) {
    const box = $(".countdown");
    if (!box) return;
    const unit = (name) => $(`[data-unit="${name}"]`, box);
    const summary = $("[data-summary]", box);
    const names = `${esc(cfg.groom.shortName)} &amp; ${esc(cfg.bride.shortName)}`;
    const DAY = 864e5;

    function tick() {
      const diff = Math.max(0, date - Date.now());
      unit("days").textContent = Math.floor(diff / DAY);
      unit("hours").textContent = Math.floor((diff % DAY) / 36e5);
      unit("minutes").textContent = Math.floor((diff % 36e5) / 6e4);
      unit("seconds").textContent = Math.floor((diff % 6e4) / 1e3);

      const today = new Date(); today.setHours(0, 0, 0, 0);
      const day = new Date(date); day.setHours(0, 0, 0, 0);
      const days = Math.round((day - today) / DAY);
      summary.innerHTML = days > 0
        ? `Còn <strong>${days} ngày</strong> nữa là đến đám cưới của ${names}`
        : days === 0 ? `<strong>Hôm nay</strong> là ngày cưới của ${names}!`
          : `Cảm ơn bạn đã đến chung vui cùng ${names}`;
      if (diff === 0) clearInterval(timer);
    }
    const timer = setInterval(tick, 1000);
    tick();
  }

  /* ---------- Lật câu hỏi phỏng vấn ---------- */
  function interview() {
    const section = $('[data-section="interview"]');
    if (!section) return;
    const slides = $$(".interview__slide", section);
    const current = $("[data-current]", section);
    let index = 0;
    $$("[data-step]", section).forEach((btn) => btn.addEventListener("click", () => {
      slides[index].hidden = true;
      index = (index + Number(btn.dataset.step) + slides.length) % slides.length;
      slides[index].hidden = false;
      current.textContent = index + 1;
    }));
  }

  /* ---------- Tab thông tin cho khách ---------- */
  function notices() {
    const section = $('[data-section="notices"]');
    if (!section) return;
    const tabs = $$("[role=tab]", section);
    const photo = $(".notices__photo", section);
    const panel = $(".notices__panel", section);

    function select(i) {
      const t = cfg.notices.tabs[i];
      tabs.forEach((b, j) => b.setAttribute("aria-selected", String(i === j)));
      panel.setAttribute("aria-labelledby", tabs[i].id);
      photo.innerHTML = t.photo ? `<img src="${esc(t.photo)}" alt="${esc(t.title)}" loading="lazy" draggable="false">` : "";
      $("h3", panel).textContent = t.title;
      $("p", panel).textContent = t.text;
    }
    tabs.forEach((b, i) => b.addEventListener("click", () => select(i)));
    select(0);
  }

  /* ---------- Xem ảnh lớn (vuốt / phím mũi tên) ---------- */
  function lightbox(start) {
    const photos = cfg.gallery.photos;
    let i = start;
    const body = modal.open(`
      <figure class="lightbox">
        <img alt="">
        <figcaption><span data-count></span></figcaption>
        <button type="button" class="lightbox__nav lightbox__nav--prev" data-step="-1" aria-label="Ảnh trước">‹</button>
        <button type="button" class="lightbox__nav lightbox__nav--next" data-step="1" aria-label="Ảnh sau">›</button>
      </figure>`, { className: "modal--lightbox", onClose: () => document.removeEventListener("keydown", onKey) });

    const img = $("img", body);
    const show = (step) => {
      i = (i + step + photos.length) % photos.length;
      img.src = photos[i];
      $("[data-count]", body).textContent = `${i + 1} / ${photos.length}`;
    };
    const onKey = (e) => {
      if (e.key === "ArrowLeft") show(-1);
      if (e.key === "ArrowRight") show(1);
    };
    $$("[data-step]", body).forEach((b) => b.addEventListener("click", () => show(Number(b.dataset.step))));
    document.addEventListener("keydown", onKey);

    let x0 = null;
    img.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    img.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(dx < 0 ? 1 : -1);
    });
    show(0);
  }

  /* ---------- Các hộp thoại nhỏ ---------- */
  function openVideo() {
    const v = cfg.video;
    if (!v.youtubeId) return toast("Thước phim cưới sắp ra mắt, bạn đợi nhé!");
    modal.open(`
      <div class="video-frame">
        <iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtubeId)}?autoplay=1&rel=0"
          title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
      </div>`, { className: "modal--video" });
  }

  function openContacts() {
    const groups = [["groom", "Nhà trai"], ["bride", "Nhà gái"]].map(([side, title]) => {
      const rows = cfg.contacts.list.filter((c) => c.side === side).map((c) => `
        <li>
          <span><small>${esc(c.role)}</small>${esc(c.name)}</span>
          <a href="tel:${esc(c.phone)}" aria-label="Gọi ${esc(c.name)}">${window.Sections.ICON.phone}</a>
          <a href="sms:${esc(c.phone)}" aria-label="Nhắn tin ${esc(c.name)}">${window.Sections.ICON.mail}</a>
        </li>`).join("");
      return rows ? `<h3>${title}</h3><ul class="contact-list">${rows}</ul>` : "";
    }).join("");
    modal.open(`<h2 class="modal__title">Liên hệ</h2>${groups}`);
  }

  function openQr(account) {
    const src = `https://img.vietqr.io/image/${encodeURIComponent(account.bankId)}-${encodeURIComponent(account.number)}-compact2.png`
      + `?accountName=${encodeURIComponent(account.holder)}`;
    modal.open(`
      <h2 class="modal__title">Mừng cưới</h2>
      <img class="qr" src="${esc(src)}" alt="Mã QR chuyển khoản ${esc(account.bank)}">
      <p class="modal__note">${esc(account.bank)} · ${esc(account.number)}<br>${esc(account.holder)}</p>`);
  }

  function openUpload() {
    const url = cfg.guestPhotos.uploadUrl;
    if (!url) return toast("Link gửi ảnh sẽ được mở sau ngày cưới nhé!");
    window.open(url, "_blank", "noopener");
  }

  async function share() {
    const data = { title: cfg.share.title, text: cfg.share.text, url: location.href.split("#")[0] };
    if (navigator.share) {
      try { await navigator.share(data); } catch { /* khách bấm huỷ */ }
    } else {
      copyText(data.url, "Đã sao chép link thiệp");
    }
  }

  /* ---------- Nhạc nền ---------- */
  const music = {
    audio: null,
    init() {
      if (!cfg.music) return;
      this.audio = Object.assign(new Audio(cfg.music), { loop: true, preload: "auto" });
      const btn = $("#music-toggle");
      btn.hidden = false;
      btn.addEventListener("click", () => (this.audio.paused ? this.play() : this.pause()));
    },
    play() {
      if (!this.audio) return;
      this.audio.play().then(() => $("#music-toggle").classList.add("is-playing")).catch(() => {});
    },
    pause() {
      this.audio.pause();
      $("#music-toggle").classList.remove("is-playing");
    },
  };

  /* ---------- Bấm nút: xử lý chung ---------- */
  const ACTIONS = {
    contacts: openContacts,
    video: openVideo,
    upload: openUpload,
    share,
    "copy-link": () => copyText(location.href.split("#")[0], "Đã sao chép link thiệp"),
  };

  function delegate() {
    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-action], [data-copy], [data-qr], .gallery__tile");
      if (!el) return;
      if (el.dataset.copy) return copyText(el.dataset.copy, el.dataset.copyDone);
      if (el.dataset.qr) return openQr(JSON.parse(el.dataset.qr));
      if (el.classList.contains("gallery__tile")) return lightbox(Number(el.dataset.index));
      ACTIONS[el.dataset.action]?.(el);
    });
  }

  function init(date) {
    delegate();
    reveal();
    countdown(date);
    interview();
    notices();
    music.init();
  }

  /** forms.js thêm hành động của nó (rsvp, guestbook) vào đây. */
  const register = (name, fn) => { ACTIONS[name] = fn; };

  return { init, register, music };
})();
