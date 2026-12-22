/**
 * Chủ đề "chuyến bay": đường bay thay các đường chỉ đỏ, màn hình mở thiệp
 * (hộ chiếu + máy bay cất cánh) và tim rơi.
 *
 *  - Đường bay: <div class="route" data-route="tên"> → dựng SVG từ ROUTES bên dưới.
 *    Khi cuộn tới, nét đứt được vẽ dần và máy bay bay theo, hạ cánh ở cuối đường.
 *    Toạ độ tính bằng px trên khung thiệp rộng 430px; sửa "d" để đổi hình đường bay.
 */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cfg = window.WEDDING_CONFIG;
  const from = cfg.flight.from.code;
  const to = cfg.flight.to.code;

  /* ================= 1. Đường bay ================= */
  const ROUTES = {
    // Save the date: bay từ trái sang phải, nhào lộn một vòng quanh trái tim
    heart: {
      w: 430, h: 110, dur: 3.2,
      d: "M4 10C70 84 160 96 196 70C218 54 214 28 197 31C179 35 186 62 214 66C276 74 356 60 414 14",
      hearts: [[199, 48, 0.9]],
      labels: [[6, 34, from, "start"], [424, 40, to, "end"]],
    },
    // Love – You: đường cong sau ảnh
    love: {
      w: 430, h: 447, dur: 3.4,
      d: "M40 0C64 92 150 160 200 232C248 302 262 380 330 418C362 436 392 440 418 436",
    },
    // Wedding: sóng lên phía trên ảnh
    wave: {
      w: 449, h: 271, dur: 3,
      d: "M0 236C58 184 118 246 186 206C252 168 300 70 432 14",
    },
    // Lịch trình: đi qua 3 chấm (toạ độ khớp .timeline__row--N .timeline__dot trong CSS)
    timeline: {
      w: 430, h: 650, dur: 4.5, scale: 0.85,
      d: "M76 -6C66 52 118 84 134.5 136.5C150 190 226 232 229.5 300.5C233 370 246 440 267.5 503.5",
    },
    // Wedding Address: đường cong sau bản đồ
    address: {
      w: 444, h: 460, dur: 3.4,
      d: "M0 410C70 330 120 360 160 270C200 180 300 196 340 100C362 50 396 22 434 14",
    },
    // Cuối thiệp: vòng trái tim rồi về "nhà"
    heart2: {
      w: 441, h: 125, dur: 3.2,
      d: "M6 4C44 62 104 76 150 68C176 64 182 40 166 36C150 32 148 58 176 64C240 80 340 98 420 92",
      hearts: [[167, 51, 0.8]],
      labels: [[436, 118, "HOME ♥", "end"]],
    },
  };

  const HEART = "M0 3C-6-2-5-7-2.5-7C-1-7 0-6 0-5C0-6 1-7 2.5-7C5-7 6-2 0 3Z";
  let uid = 0;

  function buildRoute(el) {
    const r = ROUTES[el.dataset.route];
    if (!r) return;
    const id = `route-${++uid}`;
    const hearts = (r.hearts || [])
      .map(([x, y, s]) => `<path class="route__heart" d="${HEART}" transform="translate(${x} ${y}) scale(${s * 1.6})"/>`)
      .join("");
    const labels = (r.labels || [])
      .map(([x, y, t, a]) => `<text class="route__label" x="${x}" y="${y}" text-anchor="${a}">${escapeHtml(t)}</text>`)
      .join("");
    el.innerHTML = `
      <svg viewBox="0 0 ${r.w} ${r.h}" width="${r.w}" height="${r.h}">
        <defs>
          <mask id="${id}-m" maskUnits="userSpaceOnUse" x="-30" y="-30" width="${r.w + 60}" height="${r.h + 60}">
            <path class="route__reveal" d="${r.d}" pathLength="1" style="transition-duration:${r.dur}s"/>
          </mask>
        </defs>
        <path class="route__path" id="${id}-p" d="${r.d}" mask="url(#${id}-m)"/>
        <circle class="route__start" r="3.2" cx="${r.d.match(/^M\s*(-?[\d.]+)/)[1]}" cy="${r.d.match(/^M\s*-?[\d.]+[\s,]+(-?[\d.]+)/)[1]}"/>
        ${hearts}${labels}
        <g class="route__plane">
          <path d="${window.PLANE_PATH}" transform="scale(${r.scale || 0.75})"/>
          <animateMotion dur="${reduceMotion ? 0.01 : r.dur}s" begin="indefinite" fill="freeze" rotate="auto">
            <mpath href="#${id}-p" xlink:href="#${id}-p"/>
          </animateMotion>
        </g>
      </svg>`;
  }

  function fly(el) {
    el.classList.add("is-flying");
    const anim = el.querySelector("animateMotion");
    if (anim && anim.beginElement) anim.beginElement();
  }

  const routes = document.querySelectorAll("[data-route]");
  routes.forEach(buildRoute);

  function startRoutes() {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { fly(e.target); io.unobserve(e.target); }
      }),
      { threshold: 0.35 }
    );
    routes.forEach((el) => io.observe(el));
  }

  /* ================= 2. Tim rơi ================= */
  const rain = document.getElementById("heart-rain");
  const COLORS = ["#b33638", "#d9566b", "#e88a9a", "#f2b8c2", "#9b1c24"];
  const MAX_HEARTS = 16;

  function dropHeart() {
    if (document.hidden || rain.childElementCount >= MAX_HEARTS) return;
    const h = document.createElement("span");
    const size = 8 + Math.random() * 12;
    const fall = 8 + Math.random() * 6;
    h.className = "drop";
    h.style.cssText = `left:${Math.random() * 100}%;--size:${size}px;--fall:${fall}s;` +
      `--sway:${(Math.random() - 0.5) * 80}px;--spin:${(Math.random() - 0.5) * 120}deg;` +
      `--color:${COLORS[(Math.random() * COLORS.length) | 0]};opacity:${0.45 + Math.random() * 0.45}`;
    h.innerHTML = "<i></i>";
    rain.appendChild(h);
    h.addEventListener("animationend", () => h.remove());
  }

  function startHearts() {
    if (reduceMotion) return;
    for (let i = 0; i < 5; i++) setTimeout(dropHeart, i * 300);
    setInterval(dropHeart, 900);
  }

  /* ================= 3. Mở thiệp: mở hộ chiếu → máy bay cất cánh ================= */
  const opening = document.getElementById("opening");
  const root = document.documentElement;

  function finishOpening() {
    opening.remove();
    root.classList.remove("is-locked");
    document.dispatchEvent(new Event("card:opened"));
    startRoutes();
    startHearts();
  }

  if (!opening) {
    startRoutes();
    startHearts();
    return;
  }

  window.scrollTo(0, 0);
  let opened = false;
  function open() {
    if (opened) return;
    opened = true;
    if (reduceMotion) return finishOpening();
    opening.classList.add("is-open");                                  // lật bìa, đóng dấu thị thực
    setTimeout(() => opening.classList.add("is-takeoff"), 1300);        // máy bay chạy đà rồi cất cánh
    setTimeout(() => opening.classList.add("is-leaving"), 3000);        // màn hình mở thiệp mờ dần
    setTimeout(finishOpening, 3700);
  }

  document.getElementById("btn-open").addEventListener("click", open);
  document.getElementById("passport").addEventListener("click", open);
})();
