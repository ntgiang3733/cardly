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
  const withGuest = (t) => esc(t).replace(/\{guest\}/g, esc(guest));

  /** Ảnh cutout (PNG tách nền) hoặc khung giữ chỗ. */
  const cutout = (src, label = "ảnh cutout") =>
    src ? `<img class="cutout" src="${esc(src)}" alt="" loading="lazy">` : `<div class="ph">${esc(label)}</div>`;

  /* ================= Thiệp mời ================= */
  const bind = (k, html) => $$(`[data-bind="${k}"]`).forEach((el) => (el.innerHTML = html));
  const I = C.invite;
  bind("corner0", esc(I.corner[0]));
  bind("corner1", esc(I.corner[1]));
  bind("introTitle", esc(I.title));
  bind("guest", esc(guest));
  bind("heading", esc(I.heading));
  bind("name", esc(C.name));
  bind("greeting", withGuest(I.greeting));
  bind("message", withGuest(I.message));
  bind("details", I.details.map((d) => `<div><dt>${esc(d.label)}</dt><dd>${esc(d.value)}</dd></div>`).join(""));
  bind("quote", esc(I.quote));
  bind("closing", withGuest(I.closing));
  bind("enter", esc(I.enterButton));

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
    <button class="mail" id="mail" type="button" aria-label="Mở phong thư" aria-expanded="false">
      <span class="mail__back"></span>
      <span class="mail__letter"><i>for you</i><b>♡</b></span>
      <span class="mail__front"></span>
      <span class="mail__flap"><span class="mail__flap-out"></span><span class="mail__flap-in"></span></span>
      <span class="mail__seal">♥</span>
    </button>
    <p class="stage__hint">${esc(st.hint)}</p>
    <div class="popcard" id="popcard" aria-hidden="true">
      <button class="popcard__close" type="button" aria-label="Đóng">×</button>
      <div class="popcard__stage">
        <div class="popcard__photo" data-depth="10">${cutout(st.photo, "ảnh nhân vật chính")}</div>
        <div class="popcard__18" data-depth="26">${esc(st.number)}</div>
        <div class="popcard__cake" data-depth="18">${S.cake()}</div>
        <div class="popcard__s1" data-depth="34">${S.star("#3d2fb3", { outline: false })}</div>
        <div class="popcard__s2" data-depth="40">${S.star("#ff4f8b", { outline: false })}</div>
        <div class="popcard__s3" data-depth="22">${S.star("#5a3fd1", { outline: false })}</div>
        <div class="popcard__tag" data-depth="30">${esc(st.tag)}</div>
        <div class="popcard__ribbon" data-depth="16">${S.ribbon(st.ribbon)}</div>
      </div>
      <p class="popcard__wish">${esc(st.wish)}</p>
    </div>`;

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
      <div class="trow">
        <div class="note" data-reveal>${esc(J.intro)}<span class="note__hint">${esc(J.introHint)} ↘</span><div class="note__cat">${S.orangeCat()}</div></div>
        ${envBox(0)}
      </div>
      <div class="trow trow--rev">${envBox(1)}${tbox(J.texts[0] || "")}</div>
      <div class="trow">${tbox(J.texts[1] || "")}${envBox(2)}</div>
      ${J.texts[2] ? `<div class="trow">${tbox(J.texts[2], "tbox--wide")}</div>` : ""}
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
      : `<video src="${esc(V.src)}" controls playsinline preload="metadata"></video>`;
  }

  let qi = 0;
  const reel = (list) => {
    const items = [];
    list.forEach((src, i) => {
      items.push(`<div class="tile">${src ? `<img src="${esc(src)}" alt="" loading="lazy">` : `<span class="tile__label">Picture</span>`}</div>`);
      if (i % 2 === 1 && C.quotes.length) items.push(`<div class="tile tile--quote"><p>${esc(C.quotes[qi++ % C.quotes.length])}</p></div>`);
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
    <div class="theend"><p>${esc(C.theEnd)}</p></div>`;

  /* ================= Tương tác ================= */

  // --- Mở thiệp ---
  const intro = $("#intro"), env = $("#env"), invite = $("#invite"), fab = $("#fab");
  let entered = false;
  const openInvite = () => {
    if (env.classList.contains("open")) return;
    env.classList.add("open");
    setTimeout(() => (invite.hidden = false), 950);
  };
  $("#bow").addEventListener("click", openInvite);
  env.addEventListener("click", openInvite);

  const closeInvite = () => {
    invite.hidden = true;
    invite.classList.remove("review");
  };
  $(".invite__enter").addEventListener("click", () => {
    entered = true;
    closeInvite();
    intro.classList.add("gone");
    document.body.classList.remove("locked");
    fab.hidden = false;
    $("#trayBtn").hidden = false;
    window.scrollTo(0, 0);
    if (M.autoplayOnOpen) playMusic();
    setTimeout(() => intro.remove(), 1100);
  });
  $(".invite__close").addEventListener("click", closeInvite);
  invite.addEventListener("click", (e) => { if (entered && e.target === invite) closeInvite(); });
  fab.addEventListener("click", () => { invite.classList.add("review"); invite.hidden = false; });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (entered) closeInvite();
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
  function playMusic() { audio.play().catch(() => setPlaying(false)); }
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
  playBtn.addEventListener("click", () => (audio.paused ? playMusic() : audio.pause()));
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
      playMusic();
    }
  });
  playBtn.addEventListener("click", () => (pausedByHide = false));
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

  // --- Phong thư + thẻ bật lên ---
  const stage = $("#stage"), mail = $("#mail"), pop = $("#popcard");
  const depthEls = $$("[data-depth]", pop);
  const togglePop = (show) => {
    mail.classList.toggle("open", show);
    mail.setAttribute("aria-expanded", String(show));
    pop.classList.toggle("show", show);
    pop.setAttribute("aria-hidden", String(!show));
    if (!show) { pop.style.transform = ""; depthEls.forEach((el) => (el.style.transform = "")); }
    if (show) burst(stage, stage.clientWidth / 2, stage.clientHeight * 0.6, 14);
  };
  mail.addEventListener("click", () => togglePop(!pop.classList.contains("show")));
  $(".popcard__close", pop).addEventListener("click", () => togglePop(false));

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

  let lastTrail = 0, raf = 0;
  const onMove = (cx, cy) => {
    if (!pop.classList.contains("show")) return;
    const r = stage.getBoundingClientRect();
    const x = cx - r.left, y = cy - r.top;
    const now = performance.now();
    if (now - lastTrail > 40) { lastTrail = now; spawnStar(stage, x, y); }
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const nx = (x / r.width) * 2 - 1, ny = (y / r.height) * 2 - 1;
      pop.style.animation = "none";
      pop.style.transform = `translate(-50%, -50%) rotate(-5deg) rotateY(${nx * 14}deg) rotateX(${-ny * 12}deg)`;
      depthEls.forEach((el) => { const d = +el.dataset.depth; el.style.transform = `translate(${nx * d * 0.5}px, ${ny * d * 0.5}px)`; });
    });
  };
  stage.addEventListener("pointermove", (e) => onMove(e.clientX, e.clientY));
  stage.addEventListener("touchmove", (e) => onMove(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  pop.addEventListener("pointerdown", (e) => { const r = stage.getBoundingClientRect(); burst(stage, e.clientX - r.left, e.clientY - r.top, 8); });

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
  $$(".tile img").forEach((img) => img.addEventListener("click", () => openLightbox(img.src)));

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
      `<img class="deco" src="${eSrc(d.img)}" alt="" loading="lazy" draggable="false" style="${d.left ? `left:${esc(d.left)}` : `right:${esc(d.right || "3%")}`};--r:${+d.rot || 0}deg;--s:${+d.size || 1};${d.y ? `--y:${esc(d.y)};` : ""}animation-delay:${-i * 1.3}s">`).join("")}</div>`);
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

  // --- Hiện dần khi cuộn ---
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.15 });
  $$("[data-reveal]").forEach((el) => io.observe(el));
})();
