/* Dựng trang từ YB_CONFIG + gắn tương tác. */
(() => {
  const C = window.YB_CONFIG;
  const S = window.STICKERS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rand = (a, b) => a + Math.random() * (b - a);
  const coarse = matchMedia("(pointer: coarse)").matches;

  const guest = (new URLSearchParams(location.search).get("to") || "").trim().slice(0, 60) || C.defaultGuest;
  const hasGuest = guest !== C.defaultGuest; // link có ?to=Tên
  const guestHtml = `<b class="guest-name">${esc(guest)}</b>`;
  const withGuest = (t) => esc(t).replace(/\{guest\}/g, hasGuest ? guestHtml : esc(guest));

  /** Ảnh cutout (PNG tách nền) hoặc khung giữ chỗ. */
  const cutout = (src, label = "ảnh cutout") =>
    src ? `<img class="cutout" src="${esc(src)}" alt="" loading="lazy">` : `<div class="ph">${esc(label)}</div>`;

  /* ================= Thiệp mời ================= */
  const bind = (k, html) => $$(`[data-bind="${k}"]`).forEach((el) => (el.innerHTML = html));
  const I = C.invite;
  bind("heading", esc(I.heading));
  bind("name", esc(C.name));
  bind("greeting", withGuest(I.greeting));
  bind("message", withGuest(I.message));
  bind("details", I.details.map((d) => `<div><dt>${esc(d.label)}</dt><dd>${esc(d.value)}</dd></div>`).join(""));
  bind("quote", esc(I.quote));
  bind("closing", withGuest(I.closing));

  const stickerFill = { key: S.key(), bow: S.bow(), sparkleBlue: S.sparkle("#a9c1d8") };
  $$("[data-sticker]").forEach((el) => (el.innerHTML = stickerFill[el.dataset.sticker] || ""));

  /* ================= 1. Nhạc (player kiểu Spotify) ================= */
  const M = C.music;
  const ic = {
    play: '<path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z"/>',
    pause: '<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>',
    back: '<path d="M12 5V2L7.5 6 12 10V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/><text x="12" y="16.3" font-size="6.4" font-weight="800" text-anchor="middle" font-family="Figtree,sans-serif">10</text>',
    fwd: '<path d="M12 5V2l4.5 4L12 10V7a6 6 0 1 0 6 6h2a8 8 0 1 1-8-8z"/><text x="12" y="16.3" font-size="6.4" font-weight="800" text-anchor="middle" font-family="Figtree,sans-serif">10</text>',
    repeat: '<path d="M6 7h10.2l-2-2L15.6 3.6 20 8l-4.4 4.4-1.4-1.4 2-2H6a1 1 0 0 0-1 1v3H3v-3a3 3 0 0 1 3-3zm12 10H7.8l2 2-1.4 1.4L4 16l4.4-4.4 1.4 1.4-2 2H18a1 1 0 0 0 1-1v-3h2v3a3 3 0 0 1-3 3z"/>',
    heart: '<path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 7 4.5c2 0 3.6 1.1 5 2.9 1.4-1.8 3-2.9 5-2.9 3.6 0 5.6 3.5 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/>',
    vol: '<path d="M4 9h3.5L12 5v14l-4.5-4H4z"/><path d="M15 8.5a5 5 0 0 1 0 7M17.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    mute: '<path d="M4 9h3.5L12 5v14l-4.5-4H4z"/><path d="M15.5 9.5l5 5m0-5l-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ic[k]}</svg>`;
  $("#music").innerHTML = `
    <h2>${esc(M.title)}</h2>
    <div class="s-music__cat"><div class="art wobble">${S.catLollipop()}</div><span class="kawaii">so kawaii~~</span></div>
    <div class="s-music__player">
      <div class="sp" id="sp" style="--sp:${esc(M.color || "#4f8f84")}">
        <div class="sp__head">
          <img class="sp__cover" src="${esc(M.cover)}" alt="${esc(M.song)}" />
          <div class="sp__info">
            <span class="sp__kind"><i class="sp__eq" aria-hidden="true"><b></b><b></b><b></b></i>Song</span>
            <h3 class="sp__title">${esc(M.song)}</h3>
            <p class="sp__meta"><img src="${esc(M.cover)}" alt="" /><b>${esc(M.artist)}</b><span>• ${esc(M.album)}</span><span>• ${esc(M.year)}</span><span class="sp__dur">• --:--</span></p>
          </div>
        </div>
        <div class="sp__bar">
          <div class="sp__ctrls">
            <button class="sp__btn sp__like" type="button" aria-label="Thích" aria-pressed="false">${svg("heart")}</button>
            <button class="sp__btn" type="button" data-skip="-10" aria-label="Lùi 10 giây">${svg("back")}</button>
            <button class="sp__play" type="button" aria-label="Phát">${svg("play")}</button>
            <button class="sp__btn" type="button" data-skip="10" aria-label="Tới 10 giây">${svg("fwd")}</button>
            <button class="sp__btn sp__repeat" type="button" aria-label="Lặp lại" aria-pressed="true">${svg("repeat")}</button>
          </div>
          <div class="sp__prog">
            <span class="sp__cur">0:00</span>
            <input class="sp__range sp__seek" type="range" min="0" max="1000" value="0" step="1" aria-label="Tua bài hát" />
            <span class="sp__total">--:--</span>
          </div>
          <div class="sp__vol">
            <button class="sp__btn sp__mute" type="button" aria-label="Tắt tiếng">${svg("vol")}</button>
            <input class="sp__range sp__volr" type="range" min="0" max="100" value="80" aria-label="Âm lượng" />
          </div>
        </div>
        <audio id="song" preload="metadata" loop src="${esc(encodeURI(M.src))}"></audio>
      </div>
    </div>
    <div class="s-music__bunny float">${S.bunny()}</div>`;

  /* ================= 2. Sân khấu ================= */
  const st = C.stage;
  $("#stage").innerHTML = `
    <div class="stage__burst"></div>
    <div class="stage__floor"></div>
    <div class="stage__floor-edge"></div>
    <div class="valance"></div>
    <div class="curtain-wrap curtain-wrap--l"><div class="curtain"></div><span class="tieback"></span></div>
    <div class="curtain-wrap curtain-wrap--r"><div class="curtain"></div><span class="tieback"></span></div>
    <div class="stage__deco stage__deco--star float">${S.star("#ffe14d", { face: true })}</div>
    <div class="stage__deco stage__deco--wand wobble">${S.star("#f6d36b")}</div>
    <button class="env env--stage" id="mail" type="button" aria-label="Mở phong thư" aria-expanded="false">
      <span class="env__back"></span>
      <span class="env__letter">
        <span class="env__letter-label">for ${hasGuest ? guestHtml : "you"}</span>
        <span class="env__letter-to">from: <b>${esc(C.name)}</b></span>
        <img class="env__letter-key" src="assets/env/key.webp" alt="" draggable="false">
        <span class="env__letter-lines"></span>
      </span>
      <svg class="env__front" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40 Q120 120 170 240 Q200 290 230 240 Q280 120 400 40 L400 300 L0 300Z" fill="#c5d7e8" />
        <path d="M0 40 Q120 120 170 240 Q200 290 230 240 Q280 120 400 40" fill="none" stroke="#a9c1d8" stroke-width="2" />
      </svg>
      <img class="env__bow" src="assets/env/bow.webp" alt="" draggable="false">
    </button>
    <p class="stage__hint">${esc(st.hint)}</p>`;

  /* ================= 3. Scrapbook ================= */
  const sb = C.scrapbook;
  const scatter = (list) =>
    list.map(([l, t, w, c = "#ffd23f"]) => `<span class="mini-star float" style="left:${l}%;top:${t}%;--w:${w}px;animation-delay:${rand(0, 3).toFixed(1)}s">${S.star(c, { outline: false })}</span>`).join("");
  $("#scrap").innerHTML = `
    <div class="scrap__block namewrap">
      <div class="namewrap__star">${S.stripedStar("#ec6f96", "#fff4f1", 8)}</div>
      <div class="namewrap__photo namewrap__photo--l" data-reveal>${cutout(sb.namePhotos[0])}</div>
      <div class="namewrap__photo namewrap__photo--r" data-reveal>${cutout(sb.namePhotos[1])}</div>
      <h2 data-reveal>${sb.nameLines.map((n) => `<span>${esc(n)}</span>`).join("")}</h2>
      ${scatter([[8, 12, 34], [86, 70, 40], [30, 86, 26], [70, 6, 28], [4, 52, 22], [94, 36, 24]])}
    </div>

    <div class="scrap__block confess">
      <div class="confess__photo" data-reveal>${cutout(sb.confessionPhoto)}</div>
      <div class="confess__card" data-reveal>
        <div class="confess__flags">${S.flags()}</div>
        ${esc(sb.confession)}
      </div>
      <div class="confess__mouse wobble" data-reveal>${S.wizardMouse()}</div>
    </div>

    <div class="scrap__block shyla" data-reveal>
      <div class="shyla__burst"></div>
      ${scatter([[4, 6, 50], [40, 4, 40], [30, 70, 30], [2, 80, 40], [60, 86, 26]])}
      <div class="shyla__teal">${S.star("#2bb3a7", { outline: false })}</div>
      <div class="shyla__text">
        <div class="shyla__youre">${esc(sb.shyla.before)}</div>
        <div class="shyla__row"><div class="shyla__frog wobble">${S.frogHeart()}</div><div class="shyla__my">${esc(sb.shyla.mid)}</div></div>
        <div class="shyla__word">${esc(sb.shyla.word)}</div>
      </div>
      <div class="shyla__photo"><div class="shyla__glow"></div>${cutout(sb.shylaPhoto)}</div>
    </div>

    <div class="scrap__block clickhere" id="clickhere">
      <div class="clickhere__photo" data-reveal role="button" tabindex="0" aria-label="${esc(sb.clickText)}"><div class="clickhere__glow"></div>${cutout(sb.clickPhoto)}</div>
      <div class="clickhere__arrow">${S.arrowLeft()}</div>
      <div class="clickhere__text" role="button" tabindex="0">${esc(sb.clickText)}</div>
      <div class="clickhere__wizard">${S.star("#ffd23f", { face: true })}</div>
    </div>

    <div class="pinkband">
      <div class="pinkband__dog wobble">${sb.dogPhoto ? `<img class="cutout" src="${esc(sb.dogPhoto)}" alt="">` : S.partyDog()}</div>
      <div class="pinkband__text">${esc(sb.bandText)}</div>
    </div>`;

  /* ================= 4. Our Journey ================= */
  const J = C.journey;
  const envCount = 3;
  const per = Math.ceil(J.polaroids.length / envCount) || 1;
  const groups = Array.from({ length: envCount }, (_, i) => J.polaroids.slice(i * per, i * per + per));
  const envBox = (i) => `
    <div class="envbox" data-env="${i}" data-reveal>
      <div class="pola-stack"></div>
      <button class="envbox__btn" type="button" aria-label="Mở lá thư">${S.envelope()}</button>
      <div class="envbox__count">0 / ${groups[i].length}</div>
      <div class="envbox__stick"></div>
      <div class="envbox__star">${S.star("#ffe14d", { outline: false })}</div>
    </div>`;
  const tbox = (t, extra = "") => `<div class="tbox ${extra}" data-reveal>${esc(t)}</div>`;

  $("#journey").innerHTML = `
    <div class="sky" id="sky"></div>
    <header class="journey__head">
      <h2 class="journey__title">${esc(J.title)}</h2>
      <div class="journey__girl float">${S.phoneGirl()}</div>
    </header>
    <div class="timeline">
      <div class="note note--center" data-reveal>${esc(J.intro)}<span class="note__hint">${esc(J.introHint)} ↓</span><div class="note__cat">${S.orangeCat()}</div></div>
      ${groups.map((_, i) => (i % 2
        ? `<div class="trow trow--rev">${envBox(i)}${tbox(J.texts[i] || "")}</div>`
        : `<div class="trow">${tbox(J.texts[i] || "")}${envBox(i)}</div>`)).join("")}
      <div class="moonrow">
        <div class="moon" id="moon" role="button" tabindex="0" aria-label="Mặt trăng">
          <div class="moon__sitter">${S.bunny()}</div>
        </div>
        <div class="moon__text">${esc(J.moonText)}</div>
      </div>
    </div>`;

  const sky = $("#sky");
  const starN = coarse ? 45 : 80;
  sky.innerHTML = Array.from({ length: starN }, () => {
    const s = rand(4, 12).toFixed(1);
    return `<i style="left:${rand(0, 100).toFixed(1)}%;top:${rand(0, 100).toFixed(1)}%;--s:${s}px;--d:${rand(2, 5).toFixed(1)}s;--dl:${rand(0, 4).toFixed(1)}s"></i>`;
  }).join("");

  /* ================= 5. Video + phim ================= */
  const V = C.video;
  const ytId = (u) => (u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1];
  let screen = `<div class="vlog__placeholder">Your video</div>`;
  if (V.src) {
    const id = ytId(V.src);
    screen = id
      ? `<iframe src="https://www.youtube.com/embed/${id}?rel=0" title="Video" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`
      /* Video file: KHÔNG tự phát (trình duyệt trong Zalo trên iPhone hễ gọi play() là bật toàn màn hình),
         khách tự bấm nút play. poster: ảnh bìa — thiếu nó WebView iOS/Zalo chỉ hiện khung đen.
         webkit-playsinline: cho WebView iOS cũ phát ngay trong trang. File mp4 nên là H.264 ≤ 720p, moov ở đầu file. */
      : `<video controls playsinline webkit-playsinline preload="metadata"${V.poster ? ` poster="${esc(V.poster)}"` : ""}><source src="${esc(V.src)}" type="video/mp4"></video>`;
  }

  // Dải phim dùng ảnh nhỏ trong photos/thumb/ (cùng tên) cho nhẹ máy; bấm vào mới mở ảnh to
  const thumb = (src) => src.replace(/([^/]+)$/, "thumb/$1");
  const reel = (list) => {
    const items = [];
    list.forEach((src, i) => {
      items.push(`<div class="tile">${src ? `<img src="${esc(thumb(src))}" data-full="${esc(src)}" alt="" decoding="async">` : `<span class="tile__label">Picture</span>`}</div>`);
    });
    const html = items.join("");
    return `<div class="strip__track" style="--dur:${items.length * 6}s">${html}${html}</div>`;
  };

  $("#film").innerHTML = `
    <div class="vlog" data-reveal>
      <div class="vlog__badge"><div>${S.star("#ffd23f", { face: true, outline: false })}</div></div>
      <h2 class="vlog__title">${esc(V.title[0])}</h2>
      <div class="vlog__star">${S.star("#9b0000", { outline: false })}</div>
      <div class="vlog__vlog">${esc(V.title[1])}</div>
      <div class="vlog__frame">
        <div class="vlog__screen">${screen}</div>
        <div class="vlog__cam">${S.camera()}</div>
      </div>
      <div class="vlog__side">${cutout(V.sidePhoto)}</div>
    </div>
    <div class="strip strip--top">${reel(C.filmTop)}</div>
    <div class="strip strip--bottom">${reel(C.filmBottom)}</div>
`;
  // Ô phim rộng theo tỉ lệ thật của ảnh (không bị cắt). Dải chỉ bắt đầu chạy khi ảnh đã tải xong
  // (chờ tối đa 6 giây) để kích thước không đổi giữa lúc đang chạy.
  $$(".strip__track").forEach((track) => {
    const waits = $$(".tile img", track).map((img) => new Promise((ok) => {
      const check = () => {
        if (img.naturalWidth) { img.parentElement.style.setProperty("--ar", img.naturalWidth / img.naturalHeight); ok(); }
        else if (img.getAttribute("src") !== img.dataset.full) img.src = img.dataset.full; // chưa có thumb → dùng ảnh gốc
        else ok();
      };
      img.addEventListener("load", check);
      img.addEventListener("error", check);
      if (img.complete) check();
    }));
    Promise.race([Promise.all(waits), new Promise((ok) => setTimeout(ok, 6000))]).then(() => track.classList.add("run"));
  });

  /* ================= 6. Xác nhận tham dự + lưu bút ================= */
  const R = C.rsvp || {};
  $("#rsvp").innerHTML = `
    <div class="rsvp">
      <header class="rsvp__head" data-reveal>
        <h2 class="rsvp__title">${esc(R.title)}</h2>
        <p class="rsvp__intro">${esc(R.intro)}</p>
      </header>
      <div class="rsvp__card" data-reveal>
        <span class="washi washi--l" aria-hidden="true"></span><span class="washi washi--r" aria-hidden="true"></span>
        <form class="rsvp__form" id="rsvpForm" novalidate>
          <label class="field"><span class="field__label">Tên của bạn</span>
            <input name="name" maxlength="60" autocomplete="name" placeholder="Ví dụ: Lan Anh" required /></label>
          <label class="field"><span class="field__label">Bạn là</span>
            <select name="relation">${(R.relations || []).map((r) => `<option>${esc(r)}</option>`).join("")}</select></label>
          <fieldset class="field field--attend"><legend class="field__label">Bạn có đến được không?</legend>
            <label class="pill"><input type="radio" name="attend" value="yes" checked /><span>Có, mình đến 🎉</span></label>
            <label class="pill"><input type="radio" name="attend" value="no" /><span>Mình bận rồi 🥲</span></label>
          </fieldset>
          <div class="field field--guests" id="guestsField"><span class="field__label">Đi cùng mấy người? <small>(tính cả bạn)</small></span>
            <div class="stepper">
              <button type="button" data-step="-1" aria-label="Bớt 1 người">−</button>
              <output id="guestsOut" aria-live="polite">1</output>
              <button type="button" data-step="1" aria-label="Thêm 1 người">+</button>
            </div>
            <input type="hidden" name="guests" value="1" />
          </div>
          <label class="field"><span class="field__label">Lưu bút <small>(không bắt buộc)</small></span>
            <textarea name="wish" rows="4" maxlength="500" placeholder="${esc(R.wishPlaceholder)}"></textarea>
            <small class="field__count" id="wishCount">0 / 500</small></label>
          <button class="rsvp__submit" type="submit" id="rsvpSubmit">Gửi cho ${esc(C.name)} 💌</button>
          <p class="rsvp__msg" id="rsvpMsg" role="status"></p>
        </form>
        <div class="rsvp__done" id="rsvpDone" hidden>
          ${R.doneSticker ? `<img class="rsvp__done-img" src="${esc(C.emoji.dir + R.doneSticker)}" alt="" />` : ""}
          <p class="rsvp__done-title" id="rsvpDoneTitle"></p>
          <p class="rsvp__done-text" id="rsvpDoneText"></p>
          <button class="rsvp__edit" type="button" id="rsvpEdit">Sửa lại xác nhận</button>
        </div>
      </div>
      <div class="guestbook">
        <h2 class="guestbook__title" data-reveal>${esc(R.guestbookTitle)}</h2>
        <p class="guestbook__intro">${esc(R.guestbookIntro)}</p>
        <div class="guestbook__wall" id="wishes" aria-live="polite"></div>
      </div>
    </div>`;

  /* ================= 7. The end ================= */
  $("#end").innerHTML = `<div class="theend"><p>${esc(C.theEnd)}</p></div>`;

  /* ================= Tương tác ================= */

  // --- Thẻ mời: mở bằng cách bấm phong thư trên sân khấu (xem "Phong thư → thẻ mời") ---
  const invite = $("#invite");
  let closeInvite = () => (invite.hidden = true); // gán lại bên dưới để có hiệu ứng thu vào phong thư
  $(".invite__close").addEventListener("click", () => closeInvite());
  invite.addEventListener("click", (e) => e.target === invite && closeInvite());
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!invite.hidden) closeInvite();
    $("#lightbox").hidden = true;
  });

  // --- Player nhạc ---
  const sp = $("#sp"), audio = $("#song");
  const playBtn = $(".sp__play", sp), seek = $(".sp__seek", sp), volR = $(".sp__volr", sp);
  const fmt = (t) => (isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "--:--");
  const fill = (r) => r.style.setProperty("--p", ((r.value - r.min) / (r.max - r.min)) * 100 + "%");
  let seeking = false;
  audio.volume = 0.8;
  fill(volR);
  const setPlaying = (on) => {
    sp.classList.toggle("playing", on);
    playBtn.innerHTML = svg(on ? "pause" : "play");
    playBtn.setAttribute("aria-label", on ? "Tạm dừng" : "Phát");
  };
  function playMusic() { return audio.play().catch(() => { setPlaying(false); throw 0; }); }
  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(false));
  const showDur = () => {
    $(".sp__total", sp).textContent = fmt(audio.duration);
    $(".sp__dur", sp).textContent = "• " + fmt(audio.duration);
  };
  audio.addEventListener("loadedmetadata", showDur);
  if (audio.readyState >= 1) showDur();
  audio.addEventListener("timeupdate", () => {
    $(".sp__cur", sp).textContent = fmt(audio.currentTime);
    if (!seeking && audio.duration) { seek.value = (audio.currentTime / audio.duration) * 1000; fill(seek); }
  });
  playBtn.addEventListener("click", () => (audio.paused ? playMusic().catch(() => {}) : audio.pause()));
  $$("[data-skip]", sp).forEach((b) => b.addEventListener("click", () => {
    if (!audio.duration) return;
    audio.currentTime = Math.min(Math.max(audio.currentTime + +b.dataset.skip, 0), audio.duration - 0.5);
  }));
  seek.addEventListener("input", () => {
    seeking = true; fill(seek);
    if (audio.duration) $(".sp__cur", sp).textContent = fmt((seek.value / 1000) * audio.duration);
  });
  seek.addEventListener("change", () => {
    if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration;
    seeking = false;
  });
  const toggleBtn = (b, on) => { b.setAttribute("aria-pressed", on); b.classList.toggle("on", on); };
  toggleBtn($(".sp__repeat", sp), true);
  $(".sp__repeat", sp).addEventListener("click", (e) => { audio.loop = !audio.loop; toggleBtn(e.currentTarget, audio.loop); });

  // Xem vlog thì tạm dừng nhạc nền, dừng/xem xong vlog thì phát nhạc lại (nếu trước đó đang phát)
  const vlogVideo = $(".vlog__screen video");
  if (vlogVideo) {
    let resumeMusic = false;
    vlogVideo.addEventListener("play", () => { resumeMusic = !audio.paused; audio.pause(); });
    const resume = () => { if (resumeMusic) { resumeMusic = false; playMusic().catch(() => {}); } };
    vlogVideo.addEventListener("pause", resume);
    vlogVideo.addEventListener("ended", resume);
    audio.addEventListener("play", () => { if (!vlogVideo.paused) { resumeMusic = false; vlogVideo.pause(); } });
  }
  $(".sp__like", sp).addEventListener("click", (e) => {
    const b = e.currentTarget, on = b.getAttribute("aria-pressed") !== "true";
    toggleBtn(b, on);
    if (on) { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }
  });
  const muteBtn = $(".sp__mute", sp);
  const syncVol = () => {
    const off = audio.muted || audio.volume === 0;
    muteBtn.innerHTML = svg(off ? "mute" : "vol");
    muteBtn.setAttribute("aria-label", off ? "Bật tiếng" : "Tắt tiếng");
  };
  volR.addEventListener("input", () => { audio.volume = volR.value / 100; audio.muted = false; fill(volR); syncVol(); });
  muteBtn.addEventListener("click", () => { audio.muted = !audio.muted; syncVol(); });
  // rời tab (chuyển tab, thu nhỏ, khoá màn hình) → dừng nhạc; quay lại → phát tiếp nếu trước đó đang phát
  let pausedByHide = false;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (!audio.paused) { pausedByHide = true; audio.pause(); }
    } else if (pausedByHide) {
      pausedByHide = false;
      playMusic().catch(() => {});
    }
  });
  playBtn.addEventListener("click", () => (pausedByHide = false));
  // tự phát khi vào trang; nếu trình duyệt chặn (chưa có thao tác) thì phát ở lần chạm/cuộn/bấm phím đầu tiên
  if (M.autoplayOnOpen) {
    const evs = ["pointerdown", "pointerup", "touchend", "click", "keydown"];
    const stop = () => evs.forEach((t) => removeEventListener(t, kick, true));
    const kick = (e) => {
      if (e.target.closest && e.target.closest(".sp")) return stop(); // khách bấm chính player thì để player tự xử lý
      if (!audio.paused) return stop();
      playMusic().then(stop, () => {}); // bị chặn thì chờ thao tác tiếp theo
    };
    playMusic().catch(() => evs.forEach((t) => addEventListener(t, kick, { capture: true, passive: true })));
  }
  // màu nền tự lấy từ ảnh bìa khi config.color để trống
  if (!M.color) {
    const im = new Image();
    im.onload = () => {
      try {
        const c = document.createElement("canvas"); c.width = c.height = 8;
        const x = c.getContext("2d"); x.drawImage(im, 0, 0, 8, 8);
        const d = x.getImageData(0, 0, 8, 8).data; let r = 0, g = 0, bl = 0;
        for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; bl += d[i + 2]; }
        const n = d.length / 4;
        sp.style.setProperty("--sp", `rgb(${(r / n) * 0.8 | 0},${(g / n) * 0.8 | 0},${(bl / n) * 0.8 | 0})`);
      } catch (_) {}
    };
    im.src = M.cover;
  }

  // --- Phong thư → thẻ mời YEARBOOK DAY ---
  // mở: thẻ mời phóng to từ đúng vị trí lá thư trong phong bì ra giữa màn hình; đóng: thu nhỏ ngược vào
  const stage = $("#stage"), mail = $("#mail"), card = $(".invite__card");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cardAnim = null;
  const fromEnvelope = () => {
    const L = $(".env__letter", mail).getBoundingClientRect(), R0 = card.getBoundingClientRect();
    // bỏ ảnh hưởng của transform đang chạy: đo theo vị trí bố cục của thẻ
    const cx = R0.left + R0.width / 2, cy = R0.top + R0.height / 2;
    const dx = L.left + L.width / 2 - cx, dy = L.top + L.height / 2 - cy;
    const sc = Math.max(0.08, Math.min(L.width / card.offsetWidth, L.height / card.offsetHeight));
    return `translate(${dx}px, ${dy}px) scale(${sc})`;
  };
  const envOnScreen = () => { const r = mail.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
  const openInvite = () => {
    if (cardAnim) cardAnim.cancel();
    invite.hidden = false;
    invite.scrollTop = 0;
    mail.setAttribute("aria-expanded", "true");
    mail.classList.add("sent"); // ẩn lá thư nhỏ trong phong bì: như thể nó được rút ra
    $(".invite__close").focus({ preventScroll: true });
    if (reduceMotion) return;
    card.style.transform = "none";
    const start = fromEnvelope();
    card.style.transform = "";
    cardAnim = card.animate(
      [{ transform: start, opacity: 0.35, offset: 0 }, { opacity: 1, offset: 0.25 }, { transform: "none", opacity: 1 }],
      { duration: 700, easing: "cubic-bezier(.2, .85, .25, 1.06)" }
    );
    cardAnim.onfinish = () => (cardAnim = null);
  };
  closeInvite = (instant = false) => {
    if (invite.hidden) return;
    if (cardAnim) cardAnim.cancel();
    const done = () => { cardAnim = null; invite.hidden = true; mail.classList.remove("sent"); mail.setAttribute("aria-expanded", "false"); };
    if (instant || reduceMotion || !envOnScreen()) return done();
    invite.classList.add("closing");
    cardAnim = card.animate(
      [{ transform: "none", opacity: 1 }, { opacity: 1, offset: 0.7 }, { transform: fromEnvelope(), opacity: 0.2 }],
      { duration: 450, easing: "cubic-bezier(.5, 0, .75, .4)" }
    );
    cardAnim.onfinish = () => { invite.classList.remove("closing"); done(); };
  };
  mail.addEventListener("click", openInvite);

  const trailColors = ["#ffe14d", "#ff4f8b", "#7fd3ff", "#b07cff", "#5ed07a", "#fff"];
  const spawnStar = (host, x, y, spread = 60) => {
    const el = document.createElement("span");
    el.className = "trail";
    el.style.left = x - 11 + "px";
    el.style.top = y - 11 + "px";
    el.style.setProperty("--dx", rand(-spread, spread) + "px");
    el.style.setProperty("--dy", rand(-spread, spread * 0.6) + spread * 0.5 + "px");
    el.style.width = rand(14, 28) + "px";
    el.innerHTML = Math.random() < 0.5 ? S.star(trailColors[(Math.random() * trailColors.length) | 0], { outline: false }) : S.sparkle(trailColors[(Math.random() * trailColors.length) | 0]);
    host.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  };
  function burst(host, x, y, n) { for (let i = 0; i < n; i++) spawnStar(host, x, y, 120); }

  // di chuột / vuốt trên sân khấu → sao bay theo
  let lastTrail = 0;
  const onMove = (cx, cy) => {
    const now = performance.now();
    if (now - lastTrail < 40) return;
    lastTrail = now;
    const r = stage.getBoundingClientRect();
    spawnStar(stage, cx - r.left, cy - r.top);
  };
  stage.addEventListener("pointermove", (e) => onMove(e.clientX, e.clientY));
  stage.addEventListener("touchmove", (e) => onMove(e.touches[0].clientX, e.touches[0].clientY), { passive: true });

  // --- Click here ---
  const ch = $("#clickhere");
  const surprise = () => {
    confetti(70);
    const old = $(".bubble", ch);
    if (old) return old.remove();
    ch.insertAdjacentHTML("beforeend", `<div class="bubble">${withGuest(C.scrapbook.clickSurprise)}</div>`);
  };
  $$(".clickhere__photo, .clickhere__text", ch).forEach((el) => {
    el.addEventListener("click", surprise);
    el.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), surprise()));
  });

  function confetti(n) {
    const colors = ["#ff4f8b", "#ffd23f", "#4aa3ff", "#5ed07a", "#b07cff", "#ff9a3c"];
    for (let i = 0; i < n; i++) {
      const c = document.createElement("i");
      c.className = "confetti";
      c.style.left = rand(0, 100) + "vw";
      c.style.background = colors[i % colors.length];
      c.style.borderRadius = Math.random() < 0.4 ? "50%" : "2px";
      c.style.setProperty("--t", rand(1.8, 3.4) + "s");
      c.style.setProperty("--x", rand(-80, 80) + "px");
      c.style.setProperty("--rot", rand(200, 900) + "deg");
      c.style.animationDelay = rand(0, 0.5) + "s";
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 4200);
    }
  }

  // --- Phong bì → polaroid ---
  $$("[data-env]").forEach((box) => {
    const i = +box.dataset.env, list = groups[i];
    const stack = $(".pola-stack", box), btn = $(".envbox__btn", box), count = $(".envbox__count", box);
    let shown = 0;
    btn.addEventListener("click", () => {
      btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake");
      if (shown >= list.length) {
        $$(".polaroid", stack).forEach((p) => { p.classList.add("leave"); setTimeout(() => p.remove(), 400); });
        shown = 0;
      } else {
        const p = list[shown];
        const el = document.createElement("figure");
        el.className = "polaroid";
        el.style.setProperty("--r", `${rand(-9, 9).toFixed(1)}deg`);
        el.style.marginLeft = `${(shown - (list.length - 1) / 2) * 26}px`;
        el.innerHTML = `<div class="polaroid__img">${p.src ? `<img src="${esc(p.src)}" alt="">` : `<div class="ph ph--rect">ảnh kỷ niệm</div>`}</div><figcaption class="polaroid__note">note: ${esc(p.note)}</figcaption>`;
        if (p.src) el.addEventListener("click", () => openLightbox(p.src));
        else el.addEventListener("click", () => btn.click());
        stack.appendChild(el);
        shown++;
      }
      count.textContent = `${shown} / ${list.length}`;
    });
  });

  // --- Mặt trăng ---
  const moon = $("#moon");
  const toggleMoon = () => {
    const f = $(".moon__frame", moon);
    if (f) return f.remove();
    moon.insertAdjacentHTML("beforeend", `<div class="moon__frame"><div class="frame-img">${J.moonPhoto ? `<img src="${esc(J.moonPhoto)}" alt="">` : `<div class="ph ph--rect">ảnh bí mật</div>`}</div><p>${esc(J.moonCaption)}</p></div>`);
    burst(moon, moon.clientWidth / 2, moon.clientHeight / 2, 12);
  };
  moon.addEventListener("click", toggleMoon);
  moon.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggleMoon()));

  // --- Phóng to ảnh dải phim ---
  const lb = $("#lightbox");
  function openLightbox(src) { $("img", lb).src = src; lb.hidden = false; }
  lb.addEventListener("click", () => (lb.hidden = true));
  $$(".tile img").forEach((img) => img.addEventListener("click", () => openLightbox(img.dataset.full)));

  /* ================= Sticker (emoji) ================= */
  const E = C.emoji || { tray: [], deco: [] };
  const eSrc = (n) => esc(E.dir + n);
  const book = $("#book");

  // sticker trang trí vắt ngang ranh giới giữa các phần
  const decoBy = {};
  (E.deco || []).forEach((d) => (decoBy[d.after] = decoBy[d.after] || []).push(d));
  Object.entries(decoBy).forEach(([id, list]) => {
    const sec = document.getElementById(id);
    if (!sec) return;
    sec.insertAdjacentHTML("afterend", `<div class="deco-row" aria-hidden="true">${list.map((d, i) =>
      `<span class="deco${d.rot < 0 ? " deco--l" : ""}" style="${d.left ? `left:${esc(d.left)}` : `right:${esc(d.right || "3%")}`};--r:${+d.rot || 0}deg;--s:${+d.size || 1};${d.y ? `--y:${esc(d.y)};` : ""}"><img src="${eSrc(d.img)}" alt="" draggable="false" style="animation-delay:${-i * 1.3}s"></span>`).join("")}</div>`);
  });
  $$(".deco").forEach((el) => el.addEventListener("click", () => {
    el.classList.remove("boing"); void el.offsetWidth; el.classList.add("boing");
  }));
  if (E.invite) $(".invite__card").insertAdjacentHTML("beforeend", `<img class="invite__peek" src="${eSrc(E.invite)}" alt="" draggable="false">`);

  // kho sticker: chạm để dán, kéo để di chuyển, chạm 1 lần hiện nút × để gỡ
  const tray = $("#tray"), trayBtn = $("#trayBtn"), toast = $("#toast");
  const layer = document.createElement("div");
  layer.className = "stick-layer";
  book.appendChild(layer);
  const KEY = "mn-stickers";
  let stuck = [], zTop = 1;
  try { stuck = JSON.parse(localStorage.getItem(KEY)) || []; } catch (_) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(stuck)); } catch (_) {} };
  let toastT;
  const say = (t) => { toast.textContent = t; toast.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (toast.hidden = true), 2600); };

  $("#trayGrid").innerHTML = (E.tray || []).map((n) =>
    `<button class="tray__item" type="button" data-e="${esc(n)}" aria-label="Dán sticker"><img src="${eSrc(n)}" alt="" loading="lazy" draggable="false"></button>`).join("");
  const setTray = (open) => {
    tray.hidden = !open;
    trayBtn.setAttribute("aria-expanded", open);
    if (open) $(".tray__x", tray).focus();
  };
  trayBtn.addEventListener("click", () => setTray(tray.hidden));
  $(".tray__x", tray).addEventListener("click", () => setTray(false));
  tray.addEventListener("click", (e) => e.target === tray && setTray(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && !tray.hidden && setTray(false));

  const place = (s, fresh) => {
    const el = document.createElement("div");
    el.className = "stuck" + (fresh ? " fresh" : "");
    el.style.cssText = `left:${s.x * 100}%;top:${s.y}px;--r:${s.r}deg`;
    el.innerHTML = `<img src="${eSrc(s.e)}" alt="" draggable="false"><button class="stuck__x" type="button" aria-label="Gỡ sticker">×</button>`;
    layer.appendChild(el);
    let sx, sy, ox, oy, moved = false;
    el.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".stuck__x")) return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      sx = e.clientX; sy = e.clientY; ox = s.x * layer.clientWidth; oy = s.y; moved = false;
      el.style.zIndex = ++zTop; // đưa lên trên cùng (không di chuyển node để giữ pointer capture)
      el.classList.add("drag");
    });
    el.addEventListener("pointermove", (e) => {
      if (!el.classList.contains("drag")) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = true;
      s.x = Math.min(Math.max((ox + dx) / layer.clientWidth, 0.03), 0.97);
      s.y = Math.min(Math.max(oy + dy, 20), layer.clientHeight - 20);
      el.style.left = s.x * 100 + "%"; el.style.top = s.y + "px";
    });
    const up = () => {
      if (!el.classList.contains("drag")) return;
      el.classList.remove("drag");
      if (moved) save();
      else {
        const on = !el.classList.contains("sel");
        $$(".stuck.sel", layer).forEach((o) => o.classList.remove("sel"));
        el.classList.toggle("sel", on);
      }
    };
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    $(".stuck__x", el).addEventListener("click", () => {
      stuck = stuck.filter((o) => o !== s); save();
      el.classList.add("bye");
      setTimeout(() => el.remove(), 250);
    });
  };
  stuck.forEach((s) => place(s, false));
  document.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".stuck")) $$(".stuck.sel", layer).forEach((o) => o.classList.remove("sel"));
  });

  $("#trayGrid").addEventListener("click", (e) => {
    const b = e.target.closest(".tray__item");
    if (!b) return;
    const top = book.getBoundingClientRect().top + scrollY;
    const s = { e: b.dataset.e, x: 0.5 + rand(-0.22, 0.22), y: scrollY - top + innerHeight * rand(0.3, 0.55), r: Math.round(rand(-14, 14)) };
    stuck.push(s); save();
    place(s, true);
    setTray(false);
    if (!localStorage.getItem(KEY + "-tip")) {
      say("Kéo để di chuyển · chạm vào sticker rồi bấm × để gỡ");
      try { localStorage.setItem(KEY + "-tip", "1"); } catch (_) {}
    }
  });
  $(".tray__clear", tray).addEventListener("click", () => {
    if (!stuck.length) return say("Chưa dán sticker nào cả ~");
    stuck = []; save();
    layer.innerHTML = "";
    setTray(false);
    say("Đã gỡ hết sticker");
  });

  /* ================= Xác nhận tham dự & lưu bút → Google Sheet ================= */
  // (cùng cách làm với baongoc-graduation; backend: google-sheet/Code.gs)
  const endpoint = R.endpoint;
  const LS_ATTEND = "mn-rsvp", LS_WISHES = "mn-wishes", LS_DEVICE = "mn-device";
  const readLS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (_) { return d; } };
  const writeLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
  const deviceId = () => {
    let id = readLS(LS_DEVICE, "");
    if (!id) { id = crypto.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`; writeLS(LS_DEVICE, id); }
    return id;
  };
  if (!endpoint) console.warn("[rsvp] Chưa cấu hình rsvp.endpoint trong js/config.js: xác nhận & lưu bút chỉ lưu trên máy khách.");

  // gửi dạng text/plain để tránh preflight CORS (Apps Script không trả lời OPTIONS)
  async function send(payload) {
    if (!endpoint) return;
    const opts = { method: "POST", body: JSON.stringify(payload), headers: { "Content-Type": "text/plain;charset=utf-8" } };
    try {
      const res = await fetch(endpoint, opts);
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "rejected");
    } catch (err) {
      // webview Zalo/Facebook đôi khi không đọc được phản hồi chuyển hướng → gửi no-cors
      if (err instanceof TypeError) await fetch(endpoint, { ...opts, mode: "no-cors" });
      else throw err;
    }
  }

  const form = $("#rsvpForm"), msg = $("#rsvpMsg"), submit = $("#rsvpSubmit"), done = $("#rsvpDone");
  const guestsField = $("#guestsField"), guestsOut = $("#guestsOut"), wishCount = $("#wishCount");
  const MAX_GUESTS = R.maxGuests || 10;
  const setGuests = (n) => {
    n = Math.min(MAX_GUESTS, Math.max(1, n | 0));
    form.guests.value = n;
    guestsOut.textContent = n;
    $$("[data-step]", guestsField).forEach((b) => { b.disabled = (+b.dataset.step < 0 && n <= 1) || (+b.dataset.step > 0 && n >= MAX_GUESTS); });
  };
  $$("[data-step]", guestsField).forEach((b) => b.addEventListener("click", () => setGuests(+form.guests.value + +b.dataset.step)));
  const syncGuests = () => (guestsField.hidden = form.attend.value !== "yes");
  form.addEventListener("change", syncGuests);
  const syncCount = () => (wishCount.textContent = `${form.wish.value.length} / 500`);
  form.wish.addEventListener("input", syncCount);

  const showDone = (r) => {
    $("#rsvpDoneTitle").textContent = `Cảm ơn ${r.name} nha!`;
    $("#rsvpDoneText").textContent = (r.attend === "yes"
      ? `${C.name} đã ghi nhận: ${r.guests > 1 ? `${r.guests} người` : "bạn"} sẽ đến chung vui. Hẹn gặp ở Yearbook Day nhé ♡`
      : `${C.name} đã ghi nhận bạn không đến được. Tiếc ghê, nhưng cảm ơn bạn đã báo nha ♡`)
      + (r.wish ? " Lưu bút của bạn ở ngay bên dưới đó." : "");
    form.hidden = true;
    done.hidden = false;
  };
  $("#rsvpEdit").addEventListener("click", () => {
    done.hidden = true;
    form.hidden = false;
    msg.textContent = "";
    form.name.focus();
  });

  // điền lại lần gửi trước (sửa không mất lưu bút), hoặc tên trong link mời
  (() => {
    const prev = readLS(LS_ATTEND, null);
    form.name.value = prev?.name || (hasGuest ? guest : "");
    if (prev) {
      if (prev.relation) form.relation.value = prev.relation;
      if (prev.attend) form.attend.value = prev.attend;
      form.wish.value = prev.wish || "";
      setGuests(prev.guests || 1);
      if (prev.confirmed) showDone(prev);
    } else setGuests(1);
    syncGuests();
    syncCount();
  })();

  // bảng lưu bút: giấy note nhiều màu dán nghiêng (độ nghiêng cố định theo tên, không nhảy mỗi lần tải)
  const noteColors = ["#fff4a8", "#ffd6e4", "#d6ecff", "#dcf5d2", "#ffe2c2", "#e9ddff"];
  const hash = (t) => [...t].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) | 0, 7);
  const renderWishes = (list) => {
    const items = list.filter((w) => w.wish).slice(0, 50);
    $("#wishes").innerHTML = items.length
      ? items.map((w, i) => {
          const h = Math.abs(hash(w.name + w.wish));
          return `<article class="gb-note" style="--c:${noteColors[i % noteColors.length]};--r:${(h % 9) - 4}deg">
            <span class="gb-note__tape" aria-hidden="true"></span>
            <p>${esc(w.wish)}</p>
            <footer>— <b>${esc(w.name)}</b>${w.relation ? ` · ${esc(w.relation)}` : ""}</footer></article>`;
        }).join("")
      : `<p class="guestbook__empty">${esc(R.guestbookEmpty)}</p>`;
  };
  async function loadWishes() {
    let list = readLS(LS_WISHES, []);
    if (endpoint) {
      try {
        const res = await fetch(`${endpoint}?action=wishes`);
        const data = await res.json();
        if (data.ok && Array.isArray(data.wishes)) {
          const seen = new Set(data.wishes.map((w) => w.name + "|" + w.wish));
          list = [...list.filter((w) => !seen.has(w.name + "|" + w.wish)), ...data.wishes];
        }
      } catch (_) { /* giữ danh sách trên máy */ }
    }
    renderWishes(list);
  }
  loadWishes();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    form.name.closest(".field").classList.toggle("is-invalid", !name);
    if (!name) {
      msg.className = "rsvp__msg is-error";
      msg.textContent = "Bạn quên ghi tên rồi nè";
      form.name.focus();
      return;
    }
    const attend = form.attend.value;
    const r = {
      type: "both", name, relation: form.relation.value, attend,
      guests: attend === "yes" ? +form.guests.value : 0,
      wish: form.wish.value.trim(), deviceId: deviceId(),
    };
    submit.disabled = true;
    msg.className = "rsvp__msg";
    msg.textContent = "Đang gửi…";
    try {
      await send(r);
      writeLS(LS_ATTEND, { ...r, confirmed: true });
      const list = readLS(LS_WISHES, []).filter((w) => w.deviceId !== r.deviceId);
      if (r.wish) list.unshift(r);
      writeLS(LS_WISHES, list.slice(0, 20));
      msg.textContent = "";
      showDone(r);
      loadWishes();
      if (attend === "yes") confetti(60);
    } catch (_) {
      msg.className = "rsvp__msg is-error";
      msg.textContent = "Gửi chưa được, bạn thử lại sau chút nha";
    } finally {
      submit.disabled = false;
    }
  });

  // nút "Xác nhận tham dự" trong thẻ mời: đóng thẻ rồi cuộn xuống form
  $(".invite__rsvp").addEventListener("click", () => closeInvite(true));

  // --- Hiện dần khi cuộn ---
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.15 });
  $$("[data-reveal]").forEach((el) => io.observe(el));
})();
