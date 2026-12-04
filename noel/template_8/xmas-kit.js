/* ==========================================================================
   xmas-kit.js — bộ tiện ích dùng chung cho các mẫu thiệp Giáng sinh
   --------------------------------------------------------------------------
   Kit.data          lời chúc đọc từ URL:  ?to=...&from=...&msg=...
   Kit.setDefaults() thêm/đổi giá trị mặc định (vd: { gift: '...' })
   Kit.fill()        đổ dữ liệu vào mọi phần tử có [data-k="to|from|msg|..."]
   Kit.snow()        tuyết rơi trên 1 canvas toàn màn hình
   Kit.confetti()    bắn pháo giấy
   Kit.music()       nhạc Noel tự tổng hợp bằng Web Audio (không cần file mp3)
   Kit.chime()       1 tiếng chuông ngắn
   Kit.composer()    nút "Tạo thiệp" + form tạo link để gửi cho bạn bè
   Kit.toast()       thông báo nhỏ
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* 1. Dữ liệu thiệp                                                   */
  /* ------------------------------------------------------------------ */
  const LIMITS = { to: 40, from: 40, msg: 400, gift: 60, q: 120, a: 60, pin: 8, hint: 100, act: 60, when: 30, where: 80, note: 120, style: 10 };
  // giá trị "bí mật" (đáp án, mật mã) được mã hoá base64 với tiền tố "~" để không lộ ngay trên link
  const encode = v => '~' + btoa(unescape(encodeURIComponent(v)));
  const decode = v => { try { return v[0] === '~' ? decodeURIComponent(escape(atob(v.slice(1)))) : v; } catch (e) { return v; } };
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const defaults = {
    to: 'Bạn thân mến',
    from: 'Người luôn nhớ bạn',
    msg: 'Chúc bạn một mùa Giáng sinh an lành, ấm áp bên gia đình và những người thân yêu. Năm mới thật nhiều sức khỏe, niềm vui và may mắn nhé!',
    act: '', when: '', where: '', note: '',         // lời mời đi chơi (để trống = không mời)
    style: ''                                        // kiểu vé: '' = bạn bè, 'love' = hẹn hò cặp đôi
  };
  // mở trang không kèm tham số nào (xem thử) → hiện lời mời mẫu để thấy tính năng
  if (!location.search) Object.assign(defaults, {
    act: '🍲 Đi ăn lẩu', when: new Date().getFullYear() + '-12-24T19:00',
    where: 'Quán lẩu quen thuộc', note: 'Mặc ấm vào nha, bữa này mình bao! 😎'
  });
  const qs = new URLSearchParams(location.search);
  const data = {};
  const fromUrl = {};

  function load() {
    for (const k in defaults) {
      const v = decode((qs.get(k) || '').trim()).slice(0, LIMITS[k] || 80);
      if (v) fromUrl[k] = v;
      data[k] = v || defaults[k];
    }
  }
  function setDefaults(obj) { Object.assign(defaults, obj); load(); return data; }
  load();

  function fill(root) {
    (root || document).querySelectorAll('[data-k]').forEach(el => {
      const v = data[el.dataset.k];
      if (v != null) el.textContent = v;
    });
  }

  /* ------------------------------------------------------------------ */
  /* 2. CSS cho các thành phần của kit                                  */
  /* ------------------------------------------------------------------ */
  const CSS = `
  .xk-btn{position:fixed;z-index:60;top:calc(env(safe-area-inset-top,0px) + 14px);height:42px;border-radius:21px;
    border:1px solid var(--xk-bd,rgba(255,255,255,.35));background:var(--xk-bg,rgba(255,255,255,.14));color:var(--xk-fg,#fff);
    -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font:600 14px/1 'Be Vietnam Pro',system-ui,sans-serif;
    display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.15);
    -webkit-tap-highlight-color:transparent;transition:transform .15s}
  .xk-btn:active{transform:scale(.94)}
  .xk-music{right:max(14px,calc(50vw - 226px));width:42px;font-size:18px;padding:0}
  .xk-music.on span{display:inline-block;animation:xk-spin 4s linear infinite}
  .xk-fab{left:max(14px,calc(50vw - 226px));padding:0 15px}
  .xk-backdrop{position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.45);opacity:0;pointer-events:none;transition:opacity .3s}
  .xk-backdrop.show{opacity:1;pointer-events:auto}
  .xk-sheet{position:fixed;left:50%;bottom:0;z-index:71;width:min(100%,480px);transform:translate(-50%,105%);
    transition:transform .35s cubic-bezier(.2,.8,.2,1);background:#fff;color:#222;border-radius:22px 22px 0 0;
    padding:10px 20px calc(env(safe-area-inset-bottom,0px) + 18px);font-family:'Be Vietnam Pro',system-ui,sans-serif;
    box-shadow:0 -10px 40px rgba(0,0,0,.25);max-height:92dvh;overflow:auto;box-sizing:border-box;text-align:left;user-select:text;-webkit-user-select:text}
  .xk-sheet.show{transform:translate(-50%,0)}
  .xk-grip{width:40px;height:5px;border-radius:3px;background:#ddd;margin:0 auto 14px}
  .xk-sheet h3{margin:0 0 4px;font-size:19px;color:#111}
  .xk-sub{margin:0 0 16px;color:#777;font-size:13px;line-height:1.45}
  .xk-sheet label{display:block;font-size:13px;font-weight:600;color:#555;margin:0 0 12px}
  .xk-sheet input,.xk-sheet textarea{display:block;width:100%;margin-top:6px;padding:11px 12px;border:1.5px solid #e4e4e4;
    border-radius:12px;font-size:16px;line-height:1.4;font-family:inherit;color:#222;background:#fafafa;outline:none;resize:none;box-sizing:border-box}
  .xk-sheet input:focus,.xk-sheet textarea:focus{border-color:var(--xk-accent,#c8102e);background:#fff}
  .xk-count{float:right;font-weight:400;color:#aaa}
  .xk-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px}
  .xk-row button{height:48px;border-radius:14px;border:0;font:600 15px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer}
  .xk-ghost{background:#f1f1f1;color:#333}
  .xk-primary{background:var(--xk-accent,#c8102e);color:#fff;grid-column:1/-1}
  .xk-toast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 90px);transform:translate(-50%,20px);z-index:90;
    background:rgba(20,20,20,.9);color:#fff;padding:10px 16px;border-radius:20px;font:14px 'Be Vietnam Pro',system-ui,sans-serif;
    opacity:0;transition:.3s;pointer-events:none;white-space:nowrap}
  .xk-toast.show{opacity:1;transform:translate(-50%,0)}
  @keyframes xk-spin{to{transform:rotate(360deg)}}
  .xk-sec{margin:20px 0 10px;padding-top:16px;border-top:1px dashed #ddd}
  .xk-sec b{display:block;font-size:16px;color:#111}
  .xk-sec small{font-size:12.5px;color:#888}
  .xk-chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
  .xk-chip{height:34px;padding:0 12px;border-radius:17px;border:1.5px solid #e4e4e4;background:#fafafa;font:600 13px 'Be Vietnam Pro',system-ui,sans-serif;color:#333;cursor:pointer}
  .xk-chip:active{background:#ffe9a8}
  .xk-seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;margin-bottom:10px;border-radius:14px;background:#f1f1f1}
  .xk-seg button{height:40px;border:0;border-radius:11px;background:none;font:700 14px 'Be Vietnam Pro',system-ui,sans-serif;color:#666;cursor:pointer}
  .xk-seg button.on{background:#fff;color:#111;box-shadow:0 2px 6px rgba(0,0,0,.12)}
  .xk-sheet.love .xk-seg button.on{color:#c9184a}
  .xk-chips-love,.xk-sheet.love .xk-chips-fr{display:none}
  .xk-sheet.love .xk-chips-love{display:flex}
  .xk-sheet.love .xk-chip{border-color:#ffc2d1;background:#fff0f4}
  .xk-inv-btn.xk-inv-love{background:linear-gradient(135deg,#ff8fab,#ff4d7d 60%,#c9184a);color:#fff;box-shadow:0 6px 20px rgba(255,77,125,.45);text-shadow:0 1px 2px rgba(0,0,0,.15)}
  .xk-inv-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;margin:16px auto 0;height:48px;padding:0 20px;max-width:100%;
    border:2px dashed rgba(255,255,255,.75);border-radius:14px;background:linear-gradient(135deg,#ffd25a,#f0a21a);color:#3a1d00;
    font:800 15px 'Be Vietnam Pro',system-ui,sans-serif;box-shadow:0 6px 18px rgba(240,162,26,.35);cursor:pointer;white-space:nowrap;
    animation:xk-wiggle 2.6s 1s ease-in-out infinite}
  @keyframes xk-wiggle{0%,78%,100%{transform:rotate(0)}82%{transform:rotate(-4deg)}86%{transform:rotate(4deg)}90%{transform:rotate(-3deg)}94%{transform:rotate(2deg)}}
  .xk-inv{position:fixed;inset:0;z-index:67;display:flex;align-items:center;justify-content:center;
    padding:calc(env(safe-area-inset-top,0px) + 16px) 16px calc(env(safe-area-inset-bottom,0px) + 16px);
    background:rgba(10,10,20,.6);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;pointer-events:none;transition:opacity .35s;
    font-family:'Be Vietnam Pro',system-ui,sans-serif;text-align:center}
  .xk-inv.show{opacity:1;pointer-events:auto}
  .xk-tk{position:relative;width:min(100%,380px);max-height:100%;overflow:auto;background:#fffaf0;color:#3a2410;border-radius:20px;
    box-shadow:0 30px 60px rgba(0,0,0,.45);transform:translateY(40px) rotate(-3deg) scale(.9);transition:transform .55s cubic-bezier(.3,1.4,.4,1);
    user-select:text;-webkit-user-select:text}
  .xk-inv.show .xk-tk{transform:none}
  .xk-tk-x{position:absolute;top:10px;right:10px;z-index:1;width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.22);color:#fff;font-size:15px;cursor:pointer}
  .xk-tk-head{display:flex;justify-content:space-between;align-items:center;padding:16px 54px 16px 20px;background:linear-gradient(135deg,#c8102e,#8e0b20);color:#fff}
  .xk-tk-head span{font-weight:900;letter-spacing:.18em;font-size:15px}
  .xk-tk-head small{font:600 11px monospace;opacity:.8}
  .xk-tk-main{padding:16px 20px 8px}
  .xk-tk-from{font-size:14px;color:#8a6a50}
  .xk-tk-act{font-family:'Dancing Script',cursive;font-size:38px;line-height:1.15;color:#c8102e;margin:2px 0 12px}
  .xk-tk-info{list-style:none;padding:0;margin:0;text-align:left;display:grid;gap:8px}
  .xk-tk-info li{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:12px;background:#f6ecdc;font-size:15px;line-height:1.4}
  .xk-tk-info a{color:#2a6fdb}
  .xk-tk-cd{margin-top:10px;font-weight:800;color:#1f6b3d;font-size:14px}
  .xk-tk-cut{position:relative;margin:10px 20px 0;border-top:2px dashed #e0cdb0}
  .xk-tk-cut::before{content:'✂';position:absolute;left:-4px;top:-13px;padding:0 4px;background:#fffaf0;color:#c0a888;font-size:16px}
  .xk-tk-bottom{padding:14px 20px 20px}
  .xk-tk-q{font-weight:800;font-size:17px;margin:0 0 10px}
  .xk-tk-rsvp{display:grid;gap:8px}
  .xk-tk button.b{height:48px;border-radius:14px;border:0;font:800 15px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer;transition:transform .25s cubic-bezier(.3,1.5,.5,1)}
  .xk-tk [data-r=yes]{background:#1f9d55;color:#fff}
  .xk-tk [data-r=maybe]{background:#f2b705;color:#3a2410}
  .xk-tk [data-r=no]{background:#ececec;color:#666}
  .xk-tk-taunt{min-height:20px;margin:8px 0 0;font-size:14px;font-weight:700;color:#c8102e}
  .xk-tk-reply{display:none;gap:8px}
  .xk-tk.answered .xk-tk-rsvp,.xk-tk.answered .xk-tk-q,.xk-tk.answered .xk-tk-taunt{display:none}
  .xk-tk.answered .xk-tk-reply{display:grid}
  .xk-tk-res{margin:0;font-weight:800;font-size:16px;color:#1f6b3d}
  .xk-tk-reply textarea{width:100%;padding:10px 12px;border:1.5px solid #e4d5bd;border-radius:12px;font:16px/1.4 'Be Vietnam Pro',system-ui,sans-serif;resize:none;background:#fff;color:#333;box-sizing:border-box}
  .xk-tk .xk-tk-send{background:#2a6fdb;color:#fff}
  .xk-tk .xk-tk-cal{background:#fff;color:#2a6fdb;box-shadow:inset 0 0 0 1.5px #2a6fdb}
  .xk-tk .xk-tk-change{background:none;color:#8a6a50;height:36px;font-weight:600}
  /* --- vé hẹn hò --- */
  .xk-love{background:linear-gradient(180deg,#fff5f8,#ffe4ec);color:#5a1030}
  .xk-lv-top{position:relative;overflow:hidden;padding:26px 22px 22px;background:linear-gradient(150deg,#ff8fab,#ff4d7d 55%,#c9184a);color:#fff}
  .xk-lv-float{position:absolute;inset:0;pointer-events:none}
  .xk-lv-float span{position:absolute;bottom:-30px;animation:xk-rise linear infinite;opacity:0}
  @keyframes xk-rise{0%{transform:translateY(0) rotate(0);opacity:0}15%{opacity:.9}100%{transform:translateY(-260px) rotate(25deg);opacity:0}}
  .xk-lv-seal{position:relative;width:64px;height:64px;margin:0 auto 8px;border-radius:50%;display:grid;place-items:center;font-size:34px;
    background:radial-gradient(circle at 35% 30%,#fff,#ffe0e8);box-shadow:0 6px 16px rgba(120,0,40,.35);animation:xk-beat 1.4s ease-in-out infinite}
  @keyframes xk-beat{0%,100%{transform:scale(1)}15%{transform:scale(1.12)}30%{transform:scale(1)}45%{transform:scale(1.08)}}
  .xk-lv-kick{position:relative;font-size:13px;font-weight:600;letter-spacing:.04em;opacity:.95;margin:0}
  .xk-lv-q{position:relative;font-family:'Dancing Script',cursive;font-size:33px;line-height:1.15;margin:4px 0 0;text-shadow:0 2px 8px rgba(120,0,40,.3)}
  .xk-love .xk-tk-x{background:rgba(255,255,255,.3)}
  .xk-love .xk-tk-act{color:#c9184a;margin-top:0}
  .xk-love .xk-tk-plan{margin:0;font-size:12px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#e05780}
  .xk-love .xk-tk-info li{background:rgba(255,255,255,.75);box-shadow:inset 0 0 0 1px #ffc2d1}
  .xk-love .xk-tk-info a{color:#c9184a}
  .xk-love .xk-tk-cd{color:#c9184a}
  .xk-love .xk-tk-cut{border-top-color:#ffb3c6}
  .xk-love .xk-tk-cut::before{content:'💗';background:#ffeaf0}
  .xk-lv-rsvp{display:flex;align-items:center;justify-content:center;gap:12px;min-height:76px}
  .xk-lv-rsvp [data-r=yes]{flex:1;max-width:220px;background:linear-gradient(135deg,#ff6b95,#e0245e);color:#fff;box-shadow:0 6px 18px rgba(224,36,94,.4);transform-origin:center}
  .xk-lv-rsvp [data-r=no]{flex:none;width:110px;background:#fff;color:#999;box-shadow:inset 0 0 0 1.5px #eee}
  .xk-love .xk-tk-taunt{color:#c9184a}
  .xk-love .xk-tk-res{color:#c9184a}
  .xk-love .xk-tk-reply textarea{border-color:#ffc2d1}
  .xk-love .xk-tk-send{background:linear-gradient(135deg,#ff6b95,#e0245e)}
  .xk-love .xk-tk-cal{color:#c9184a;box-shadow:inset 0 0 0 1.5px #ff8fab}
  .xk-love .xk-tk-change{color:#b06a85}
  .xk-love.answered .xk-lv-rsvp{display:none}
  .xk-cardwrap{position:fixed;inset:0;z-index:65;display:flex;align-items:center;justify-content:center;
    padding:calc(env(safe-area-inset-top,0px) + 70px) 18px calc(env(safe-area-inset-bottom,0px) + 20px);
    background:rgba(10,10,20,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;pointer-events:none;transition:opacity .4s}
  .xk-cardwrap.show{opacity:1;pointer-events:auto}
  .xk-card{position:relative;width:min(100%,400px);max-height:100%;overflow:auto;background:#fffaf3;color:#4a1c22;border-radius:22px;
    box-shadow:0 30px 60px rgba(0,0,0,.4);text-align:center;transform:scale(.7) translateY(30px);transition:transform .6s cubic-bezier(.3,1.4,.4,1);
    font-family:'Be Vietnam Pro',system-ui,sans-serif;user-select:text;-webkit-user-select:text}
  .xk-cardwrap.show .xk-card{transform:none}
  .xk-card-top{height:64px;background:repeating-linear-gradient(-45deg,var(--xk-accent,#c8102e) 0 12px,#fff 12px 24px)}
  .xk-card-ic{position:relative;width:62px;height:62px;margin:-31px auto 0;border-radius:50%;background:#fffaf3;display:grid;place-items:center;font-size:32px;box-shadow:0 4px 12px rgba(0,0,0,.15)}
  .xk-card-body{padding:8px 22px 22px}
  .xk-card h2{font-family:'Dancing Script',cursive;font-size:34px;line-height:1.15;color:var(--xk-accent,#c8102e);margin:6px 0 10px}
  .xk-card .xk-msg{font-size:16px;line-height:1.7;white-space:pre-line}
  .xk-card .xk-note{margin-top:14px;font-size:13px;line-height:1.5;color:#7a5a5e;background:#f6ece4;border-radius:12px;padding:8px 12px}
  .xk-card .xk-img{display:block;width:150px;height:150px;margin:14px auto 0;border-radius:12px;border:3px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,.15);transform:rotate(-3deg);background:#fff}
  .xk-card .xk-sign{margin-top:12px;font-family:'Dancing Script',cursive;font-size:27px;color:#1f6b3d}
  .xk-stamp{position:absolute;top:74px;right:12px;transform:rotate(14deg);border:3px solid #1f9d55;color:#1f9d55;border-radius:8px;padding:2px 8px;
    font:800 13px/1.3 'Be Vietnam Pro',sans-serif;letter-spacing:.06em;opacity:.9;animation:xk-stamp .5s .5s both cubic-bezier(.3,1.6,.5,1)}
  @keyframes xk-stamp{from{transform:rotate(14deg) scale(2.6);opacity:0}}
  .xk-again{margin-top:16px;height:42px;padding:0 20px;border-radius:21px;border:1.5px solid rgba(0,0,0,.12);background:#fff;color:#555;font:600 14px 'Be Vietnam Pro',sans-serif;cursor:pointer}`;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const isolate = el => ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend'].forEach(ev =>
    el.addEventListener(ev, e => e.stopPropagation()));

  /* ------------------------------------------------------------------ */
  /* 3. Toast                                                           */
  /* ------------------------------------------------------------------ */
  let toastEl = null, toastTimer = 0;
  function toast(text) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'xk-toast'; document.body.appendChild(toastEl); }
    toastEl.textContent = text;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  /* ------------------------------------------------------------------ */
  /* 4. Tuyết rơi                                                       */
  /* ------------------------------------------------------------------ */
  function snow(canvas, opt) {
    const o = Object.assign({ max: 160, density: 6000, color: '255,255,255', minR: .8, maxR: 3.2,
                              speed: 1, wind: .15, shadow: '' }, opt);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) o.max = Math.min(o.max, 40);
    canvas.style.position = 'fixed'; canvas.style.inset = '0'; canvas.style.pointerEvents = 'none';
    const c = canvas.getContext('2d');
    let W = 0, H = 0;
    const fl = [];
    const make = any => {
      const r = o.minR + Math.random() * (o.maxR - o.minR);
      return { x: Math.random() * W, y: any ? Math.random() * H : -8, r,
               vy: (r * .3 + Math.random() * .5), s: Math.random() * 6.28,
               ss: .005 + Math.random() * .015, a: .45 + Math.random() * .55 };
    };
    function resize() {
      const d = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      canvas.width = W * d; canvas.height = H * d;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      c.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.round(Math.min(o.max, W * H / o.density));
      while (fl.length < n) fl.push(make(true));
      fl.length = n;
    }
    function tick() {
      c.clearRect(0, 0, W, H);
      c.fillStyle = `rgb(${o.color})`;
      if (o.shadow) { c.shadowColor = o.shadow; c.shadowBlur = 3; }
      for (const f of fl) {
        f.s += f.ss;
        f.y += f.vy * o.speed;
        f.x += Math.sin(f.s) * .5 + o.wind;
        if (f.y > H + 8 || f.x > W + 8 || f.x < -8) Object.assign(f, make(false));
        c.globalAlpha = f.a;
        c.beginPath(); c.arc(f.x, f.y, f.r, 0, 6.283); c.fill();
      }
      c.globalAlpha = 1;
      requestAnimationFrame(tick);
    }
    addEventListener('resize', resize);
    resize(); tick();
    return o; // đổi o.speed / o.wind lúc chạy để tạo hiệu ứng
  }

  /* ------------------------------------------------------------------ */
  /* 5. Pháo giấy                                                       */
  /* ------------------------------------------------------------------ */
  let cf = null;
  function confetti(opt) {
    const o = Object.assign({ x: innerWidth / 2, y: innerHeight / 2, count: 120, angle: -Math.PI / 2,
                              spread: Math.PI * 2, power: 12, size: 1, gravity: .25,
                              colors: ['#e63946', '#f1c40f', '#2ecc71', '#ffffff', '#ff7eb6', '#4cc9f0'] }, opt);
    if (!cf) {
      const cv = document.createElement('canvas');
      cv.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:55';
      document.body.appendChild(cv);
      cf = { cv, ctx: cv.getContext('2d'), parts: [], running: false, W: 0, H: 0 };
      const rs = () => {
        const d = Math.min(devicePixelRatio || 1, 2);
        cf.W = innerWidth; cf.H = innerHeight;
        cv.width = cf.W * d; cv.height = cf.H * d;
        cv.style.width = cf.W + 'px'; cv.style.height = cf.H + 'px';
        cf.ctx.setTransform(d, 0, 0, d, 0, 0);
      };
      addEventListener('resize', rs); rs();
    }
    for (let i = 0; i < o.count; i++) {
      const a = o.angle + (Math.random() - .5) * o.spread;
      const sp = o.power * (.35 + Math.random() * .8);
      cf.parts.push({ x: o.x, y: o.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: o.gravity,
                      w: (5 + Math.random() * 6) * o.size, h: (3 + Math.random() * 6) * o.size,
                      r: Math.random() * 6.28, vr: (Math.random() - .5) * .3,
                      c: o.colors[(Math.random() * o.colors.length) | 0], round: Math.random() < .3, heart: o.shape === 'heart' });
    }
    if (!cf.running) { cf.running = true; requestAnimationFrame(cfTick); }
  }
  function cfTick() {
    const { ctx, W, H } = cf;
    ctx.clearRect(0, 0, W, H);
    cf.parts = cf.parts.filter(p => p.y < H + 30 && p.x > -40 && p.x < W + 40);
    for (const p of cf.parts) {
      p.vy += p.g; p.vx *= .985; p.vy *= .985;
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, Math.cos(p.r * 2));
      ctx.fillStyle = p.c;
      if (p.heart) {
        const h = p.w * .9;
        ctx.beginPath(); ctx.moveTo(0, h * .6);
        ctx.bezierCurveTo(-h * 1.2, -h * .2, -h * .5, -h * 1.1, 0, -h * .4);
        ctx.bezierCurveTo(h * .5, -h * 1.1, h * 1.2, -h * .2, 0, h * .6);
        ctx.fill();
      } else if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2.4, 0, 6.283); ctx.fill(); }
      else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (cf.parts.length) requestAnimationFrame(cfTick);
    else { cf.running = false; ctx.clearRect(0, 0, W, H); }
  }

  /* ------------------------------------------------------------------ */
  /* 6. Nhạc (giai điệu "hộp nhạc" tổng hợp bằng Web Audio)             */
  /*    cú pháp: "NỐT:SỐ_PHÁCH", R = nghỉ                               */
  /* ------------------------------------------------------------------ */
  const SONGS = {
    jingle: { beat: .3, notes: `
      E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4
      F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2
      E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4
      F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 G5:1 G5:1 F5:1 D5:1 C5:4 R:2` },
    wewish: { beat: .38, notes: `
      G4:1 C5:1 C5:.5 D5:.5 C5:.5 B4:.5 A4:1 A4:1 A4:1 D5:1 D5:.5 E5:.5 D5:.5 C5:.5 B4:1 G4:1
      G4:1 E5:1 E5:.5 F5:.5 E5:.5 D5:.5 C5:1 A4:1 G4:.5 G4:.5 A4:1 D5:1 B4:1 C5:3 R:2` },
    silent: { beat: .36, notes: `
      G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3
      A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3
      A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3
      D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:6 R:3` },
    deck: { beat: .3, notes: `
      G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5:1 B4:1 C5:2
      G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5:1 B4:1 C5:2
      D5:1.5 E5:.5 F5:1 D5:1 E5:1.5 F5:.5 G5:1 D5:1 E5:.5 F#5:.5 G5:1 A5:.5 B5:.5 C6:1 B5:1 A5:1 G5:2
      G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 A5:.5 A5:.5 A5:.5 A5:.5 G5:1.5 F5:.5 E5:1 D5:1 C5:2 R:2` },
    joy: { beat: .36, notes: `
      C5:1 B4:.75 A4:.25 G4:1.5 F4:.5 E4:1 D4:1 C4:1.5 G4:.5 A4:1.5 A4:.5 B4:1.5 B4:.5 C5:3
      C5:.5 C5:.5 B4:.5 A4:.5 G4:.5 G4:.75 F4:.25 E4:1 C5:.5 C5:.5 B4:.5 A4:.5 G4:.5 G4:.75 F4:.25 E4:1
      E4:.5 E4:.5 E4:.5 E4:.5 E4:.25 F4:.25 G4:1.5 F4:.25 E4:.25 D4:.5 D4:.5 D4:.5 D4:.25 E4:.25 F4:1.5 E4:.25 D4:.25
      C4:.5 C5:1 A4:.5 G4:.75 F4:.25 E4:.5 F4:.5 E4:1 D4:1 C4:2 R:2` }
  };
  const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function hz(n) {
    if (typeof n === 'number') return n;
    const m = /^([A-G])(#|b)?(\d)$/.exec(n);
    if (!m) return 0;
    const midi = (+m[3] + 1) * 12 + SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
    return 440 * Math.pow(2, (midi - 69) / 12);
  }
  const parse = s => s.trim().split(/\s+/).map(t => { const [n, b] = t.split(':'); return [n === 'R' ? 0 : hz(n), parseFloat(b)]; });

  const A = { ctx: null, master: null, bus: null, song: null, playing: false, muted: false, timer: 0, next: 0, btn: null };
  function audio() {
    if (A.ctx) return A.ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    // iOS 17+: phát như "media" để không bị công tắc im lặng (gạt rung) tắt tiếng
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    const c = A.ctx = new AC();
    A.master = c.createGain(); A.master.gain.value = .55;
    // tiếng vọng nhẹ cho ấm
    const delay = c.createDelay(1); delay.delayTime.value = .27;
    const fb = c.createGain(); fb.gain.value = .3;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
    const wet = c.createGain(); wet.gain.value = .35;
    A.master.connect(c.destination);
    A.master.connect(delay); delay.connect(lp); lp.connect(fb); fb.connect(delay); lp.connect(wet); wet.connect(c.destination);
    return c;
  }
  function tone(f, t, dur, vol, dest) {
    const c = A.ctx;
    const g = c.createGain(); g.connect(dest || A.master);
    const o1 = c.createOscillator(); o1.type = 'sine'; o1.frequency.value = f;
    const o2 = c.createOscillator(); o2.type = 'triangle'; o2.frequency.value = f * 2;
    const o3 = c.createOscillator(); o3.type = 'sine'; o3.frequency.value = f * 4.2;
    const g2 = c.createGain(); g2.gain.value = .22;
    const g3 = c.createGain();
    g3.gain.setValueAtTime(.08, t); g3.gain.exponentialRampToValueAtTime(.0001, t + .15);
    o1.connect(g); o2.connect(g2); g2.connect(g); o3.connect(g3); g3.connect(g);
    const end = t + Math.max(dur, .3) * 1.5 + .2;
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + .012);
    g.gain.exponentialRampToValueAtTime(.0001, end);
    [o1, o2, o3].forEach(o => { o.start(t); o.stop(end + .05); });
  }
  function scheduleSong(start) {
    let t = start;
    for (const [f, b] of A.song.seq) { const d = b * A.song.beat; if (f) tone(f, t, d, .2, A.bus); t += d; }
    return t - start;
  }
  function loop() {
    A.next += scheduleSong(A.next);
    A.timer = setTimeout(loop, Math.max(0, (A.next - A.ctx.currentTime - 1.5) * 1000));
  }
  function ui() {
    if (!A.btn) return;
    A.btn.innerHTML = `<span>${A.playing ? '🎵' : '🔇'}</span>`;
    A.btn.classList.toggle('on', A.playing);
  }
  function start(force) {
    if (!A.song || A.playing || (A.muted && !force)) return;
    const c = audio();
    if (!c) return;
    A.muted = false;
    c.resume().then(() => {
      if (c.state !== 'running' || A.playing) return;
      A.playing = true; ui();
      A.bus = c.createGain(); A.bus.connect(A.master);
      A.next = c.currentTime + .15;
      loop();
    }).catch(() => {});
  }
  // Mở khoá âm thanh trên iOS/Android: phải phát một âm (dù rỗng) ngay trong sự kiện chạm
  function unlock() {
    const c = audio();
    if (!c) return;
    if (c.state !== 'running') {
      const b = c.createBufferSource();
      b.buffer = c.createBuffer(1, 1, 22050);
      b.connect(c.destination); b.start(0);
      c.resume().catch(() => {});
    }
    start();
  }
  function stop() {
    A.playing = false; clearTimeout(A.timer);
    if (A.bus) {
      const b = A.bus;
      b.gain.setTargetAtTime(0, A.ctx.currentTime, .04);
      setTimeout(() => b.disconnect(), 400);
      A.bus = null;
    }
    ui();
  }
  function music(opt) {
    const o = Object.assign({ song: 'jingle' }, opt);
    const s = SONGS[o.song] || SONGS.jingle;
    A.song = { seq: parse(s.notes), beat: o.beat || s.beat };
    A.btn = document.createElement('button');
    A.btn.className = 'xk-btn xk-music';
    A.btn.setAttribute('aria-label', 'Bật/tắt nhạc');
    document.body.appendChild(A.btn);
    isolate(A.btn);
    A.btn.addEventListener('click', () => { if (A.playing) { A.muted = true; stop(); } else start(true); });
    ui();
    // trình duyệt chỉ cho phát âm thanh sau lần chạm đầu tiên
    // Trên điện thoại chỉ pointerup/touchend/click mới tính là "người dùng chạm" (pointerdown thì không)
    ['pointerup', 'touchend', 'click', 'keydown'].forEach(ev => addEventListener(ev, unlock, { passive: true, capture: true }));
    document.addEventListener('visibilitychange', () => {
      if (!A.ctx) return;
      if (document.hidden) A.ctx.suspend(); else if (A.playing) A.ctx.resume();
    });
  }
  music.start = start;
  music.stop = stop;

  function chime(note, vol, delay) {
    const c = audio();
    if (!c) return;
    if (c.state !== 'running') c.resume().catch(() => {});
    tone(hz(note), c.currentTime + .02 + (delay || 0), .5, vol || .15, A.master);
  }

  /* ------------------------------------------------------------------ */
  /* 7. Form tạo & gửi thiệp                                            */
  /* ------------------------------------------------------------------ */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((res, rej) => {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? res() : rej(); } catch (e) { rej(e); }
      ta.remove();
    });
  }
  const DEFAULT_PH = { to: defaults.to, from: defaults.from, msg: defaults.msg };
  const INVITE_CHIPS = ['🍲 Đi ăn lẩu', '🧋 Đi trà sữa', '☕ Đi cà phê', '🎬 Đi xem phim', '🎄 Đi chơi Noel', '🍢 Đi ăn vặt', '🎤 Đi hát karaoke'];
  const LOVE_CHIPS = ['🕯️ Ăn tối lãng mạn', '🎄 Ngắm đèn Giáng sinh', '🌃 Dạo phố đêm Noel', '🎬 Xem phim đôi', '☕ Cà phê hẹn hò', '⛸️ Đi trượt băng', '🎡 Đi khu vui chơi'];
  const PH = {
    '':   { act: 'Vd: 🍲 Đi ăn lẩu', note: 'Vd: Mặc ấm vào nha, mình bao! 😎' },
    love: { act: 'Vd: 🕯️ Ăn tối lãng mạn', note: 'Vd: Mặc thật xinh nha, có bất ngờ đó 🎁' }
  };
  function composer(opt) {
    const o = Object.assign({ label: '✉️ Tạo thiệp', title: 'Thiệp Giáng sinh 🎄', extra: [], basic: true }, opt);
    const all = [
      ...(o.basic ? [
        { name: 'to', label: 'Gửi đến', placeholder: DEFAULT_PH.to },
        { name: 'msg', label: 'Lời chúc', placeholder: DEFAULT_PH.msg, area: true },
        ...o.extra,
        { name: 'from', label: 'Người gửi', placeholder: DEFAULT_PH.from }
      ] : o.extra),
      { sep: true },
      { name: 'style', hidden: true },
      { name: 'act', label: 'Rủ đi đâu', placeholder: PH[''].act },
      { name: 'when', label: 'Khi nào', type: 'datetime-local' },
      { name: 'where', label: 'Ở đâu', placeholder: 'Vd: Lẩu Phan, 123 Lê Lợi' },
      { name: 'note', label: 'Nhắn thêm', placeholder: PH[''].note }
    ];
    const fields = all.filter(f => !f.sep);

    const fab = document.createElement('button');
    fab.className = 'xk-btn xk-fab';
    fab.textContent = o.label;
    const back = document.createElement('div');
    back.className = 'xk-backdrop';
    const sheet = document.createElement('form');
    sheet.className = 'xk-sheet';
    sheet.innerHTML = `
      <div class="xk-grip"></div>
      <h3>Tạo thiệp của bạn</h3>
      <p class="xk-sub">${o.basic ? 'Điền lời chúc (và lời mời nếu muốn) rồi chia sẻ link.' : 'Điền lời mời đi chơi rồi chia sẻ link.'} Người nhận mở link sẽ thấy thiệp có tên và lời chúc của bạn. Ô nào để trống sẽ dùng nội dung mẫu.</p>
      ${all.map(f => f.sep ? `
        <div class="xk-sec"><b>🎟️ Rủ đi chơi / hẹn hò</b><small>Tuỳ chọn. Để trống nếu chỉ gửi lời chúc.</small></div>
        <div class="xk-seg" role="radiogroup" aria-label="Kiểu vé mời">
          <button type="button" data-style="" class="on">🎟️ Bạn bè</button>
          <button type="button" data-style="love">💕 Hẹn hò (cặp đôi)</button>
        </div>
        <div class="xk-chips xk-chips-fr">${INVITE_CHIPS.map(c => `<button type="button" class="xk-chip">${esc(c)}</button>`).join('')}</div>
        <div class="xk-chips xk-chips-love">${LOVE_CHIPS.map(c => `<button type="button" class="xk-chip">${esc(c)}</button>`).join('')}</div>` : f.hidden ? `
        <input type="hidden" name="${f.name}">` : `
        <label>${esc(f.label)}${f.area ? `<span class="xk-count"><b>0</b>/${LIMITS[f.name] || 80}</span>` : ''}
          ${f.area
            ? `<textarea name="${f.name}" rows="4" maxlength="${LIMITS[f.name] || 80}" placeholder="${esc(f.placeholder || '')}"></textarea>`
            : `<input name="${f.name}" type="${f.type || 'text'}" maxlength="${LIMITS[f.name] || 80}" placeholder="${esc(f.placeholder || '')}" autocomplete="off">`}
        </label>`).join('')}
      <div class="xk-row">
        <button type="button" class="xk-ghost" data-act="preview">👀 Xem trước</button>
        <button type="button" class="xk-ghost" data-act="copy">🔗 Sao chép link</button>
        <button type="submit" class="xk-primary">💌 Gửi thiệp</button>
      </div>`;
    document.body.append(fab, back, sheet);
    [fab, back, sheet].forEach(isolate);

    fields.forEach(f => { sheet.elements[f.name].value = f.secret ? '' : (fromUrl[f.name] || ''); }); // không điền sẵn đáp án bí mật
    sheet.querySelectorAll('.xk-chip').forEach(c => c.addEventListener('click', () => { sheet.elements.act.value = c.textContent; }));
    const setStyle = st => {                  // đổi kiểu vé: bạn bè ↔ hẹn hò
      sheet.elements.style.value = st;
      sheet.classList.toggle('love', st === 'love');
      sheet.querySelectorAll('.xk-seg button').forEach(b => b.classList.toggle('on', b.dataset.style === st));
      sheet.elements.act.placeholder = PH[st].act;
      sheet.elements.note.placeholder = PH[st].note;
    };
    sheet.querySelectorAll('.xk-seg button').forEach(b => b.addEventListener('click', () => setStyle(b.dataset.style)));
    setStyle(fromUrl.style === 'love' ? 'love' : '');
    const area = sheet.querySelector('textarea');
    const count = sheet.querySelector('.xk-count b');
    const upd = () => { if (count) count.textContent = area.value.length; };
    if (area) area.addEventListener('input', upd);
    upd();

    const buildUrl = () => {
      const p = new URLSearchParams();
      fields.forEach(f => { const v = sheet.elements[f.name].value.trim(); if (v) p.set(f.name, f.secret ? encode(v) : v); });
      const base = location.href.split(/[?#]/)[0];
      const s = p.toString();
      return s ? base + '?' + s : base;
    };
    const show = v => { back.classList.toggle('show', v); sheet.classList.toggle('show', v); };
    fab.addEventListener('click', () => show(true));
    back.addEventListener('click', () => show(false));
    sheet.querySelector('[data-act="preview"]').addEventListener('click', () => { location.href = buildUrl(); });
    sheet.querySelector('[data-act="copy"]').addEventListener('click', () => {
      copyText(buildUrl()).then(() => toast('✅ Đã sao chép link thiệp')).catch(() => toast('Không sao chép được, hãy thử lại'));
    });
    sheet.addEventListener('submit', e => {
      e.preventDefault();
      const url = buildUrl();
      const who = sheet.elements.from.value.trim() || defaults.from;
      if (navigator.share) {
        navigator.share({ title: o.title, text: `${who} gửi bạn một tấm thiệp Giáng sinh 🎄`, url }).catch(() => {});
      } else {
        copyText(url).then(() => toast('✅ Đã sao chép link, dán vào tin nhắn để gửi nhé')).catch(() => {});
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* 8. Tấm thiệp cuối (dùng cho các mẫu thử thách)                     */
  /* ------------------------------------------------------------------ */
  let cardWrap = null;
  function showCard(opt) {
    const o = Object.assign({ emoji: '🎄', title: 'Merry Christmas', stamp: '', note: '', again: '↺ Chơi lại', onAgain: null }, opt);
    if (cardWrap) cardWrap.remove();
    cardWrap = document.createElement('div');
    cardWrap.className = 'xk-cardwrap';
    cardWrap.innerHTML = `
      <article class="xk-card" role="dialog" aria-label="Thiệp Giáng sinh">
        <div class="xk-card-top"></div>
        <div class="xk-card-ic">${esc(o.emoji)}</div>
        ${o.stamp ? `<div class="xk-stamp">${esc(o.stamp)}</div>` : ''}
        <div class="xk-card-body">
          <h2>${esc(o.title)},<br>${esc(data.to)}!</h2>
          <p class="xk-msg">${esc(data.msg)}</p>
          ${o.image ? `<img class="xk-img" src="${esc(o.image)}" alt="">` : ''}
          ${o.note ? `<p class="xk-note">${esc(o.note)}</p>` : ''}
          <p class="xk-sign">— ${esc(data.from)} —</p>
          <div class="xk-inv-slot"></div>
          ${o.onAgain ? `<button class="xk-again" type="button">${esc(o.again)}</button>` : ''}
        </div>
      </article>`;
    document.body.appendChild(cardWrap);
    isolate(cardWrap);
    const slot = cardWrap.querySelector('.xk-inv-slot');
    const ib = inviteButton();
    if (ib) slot.appendChild(ib);
    const again = cardWrap.querySelector('.xk-again');
    if (again) again.addEventListener('click', () => { hideCard(); o.onAgain(); });
    requestAnimationFrame(() => requestAnimationFrame(() => cardWrap.classList.add('show')));
    start();
    setTimeout(() => confetti({ y: innerHeight * .35, count: 150, power: 14 }), 250);
  }
  function hideCard() {
    if (!cardWrap) return;
    const w = cardWrap; cardWrap = null;
    w.classList.remove('show');
    setTimeout(() => w.remove(), 400);
  }

  /* ------------------------------------------------------------------ */
  /* 9. Lời mời đi chơi (vé mời + trả lời + thêm vào lịch)              */
  /* ------------------------------------------------------------------ */
  const WD = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const p2 = n => String(n).padStart(2, '0');
  function parseWhen(v) {
    const m = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(v || '');
    return m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) : null;
  }
  function whenText() {
    const d = parseWhen(data.when);
    if (!d) return data.when;           // người gửi gõ chữ tự do
    return `${p2(d.getHours())}:${p2(d.getMinutes())} · ${WD[d.getDay()]}, ${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${d.getFullYear()}`;
  }
  function countdown() {
    const d = parseWhen(data.when);
    if (!d) return '';
    const a = new Date(); a.setHours(0, 0, 0, 0);
    const b = new Date(d); b.setHours(0, 0, 0, 0);
    const n = Math.round((b - a) / 864e5);
    if (n > 1) return `⏳ Còn ${n} ngày nữa`;
    if (n === 1) return '⏳ Ngày mai rồi đó!';
    if (n === 0) return '🔥 Hôm nay luôn!';
    return '⌛ Hẹn này qua rồi… hẹn lần sau nha';
  }
  const icsEsc = v => String(v).replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');
  function addToCalendar() {
    const d = parseWhen(data.when);
    if (!d) return;
    const e = new Date(d.getTime() + 2 * 3600e3);            // mặc định kéo dài 2 tiếng
    const f = x => `${x.getFullYear()}${p2(x.getMonth() + 1)}${p2(x.getDate())}T${p2(x.getHours())}${p2(x.getMinutes())}00`;
    const title = `${data.act} với ${data.from}`;
    if (/iPhone|iPad|Macintosh/.test(navigator.userAgent)) {  // iOS/Mac: file .ics mở thẳng app Lịch
      const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//xmas-card//VI', 'BEGIN:VEVENT',
        `UID:${Date.now()}@xmas-card`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(d)}`, `DTEND:${f(e)}`,
        `SUMMARY:${icsEsc(title)}`, `LOCATION:${icsEsc(data.where || '')}`, `DESCRIPTION:${icsEsc(data.note || '')}`,
        'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      const a = document.createElement('a');
      a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
      a.download = 'loi-moi.ics';
      document.body.appendChild(a); a.click(); a.remove();
    } else {                                                   // Android/khác: Google Calendar
      window.open('https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) +
        '&dates=' + f(d) + '/' + f(e) + '&location=' + encodeURIComponent(data.where || '') +
        '&details=' + encodeURIComponent(data.note || ''), '_blank');
    }
  }

  const hasInvite = () => !!data.act;
  const isLove = () => data.style === 'love';
  function inviteButton(label) {
    if (!hasInvite()) return null;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'xk-inv-btn' + (isLove() ? ' xk-inv-love' : '');
    b.textContent = isLove() ? '💌 Có một lời hẹn dành cho bạn…' : (label || '🎟️ Có lời mời cho bạn!');
    isolate(b);
    b.addEventListener('click', openInvite);
    return b;
  }

  let inv = null;
  function openInvite() {
    if (!hasInvite()) return;
    if (!inv) buildInvite();
    requestAnimationFrame(() => requestAnimationFrame(() => inv.classList.add('show')));
    if (isLove()) { chime('A5', .1); chime('C#6', .1, .15); chime('E6', .1, .3); }
    else { chime('E6', .1); chime('A6', .1, .1); }
  }

  function buildInvite() {
    const love = isLove();
    const wt = whenText(), from = data.from, act = data.act;
    let cd = countdown();
    if (love) cd = cd.replace('⏳ Còn', '💗 Còn').replace(' ngày nữa', ' ngày nữa là gặp nhau rồi').replace('⏳ Ngày mai', '💗 Ngày mai');
    const info = `
          <ul class="xk-tk-info">
            ${wt ? `<li><span>📅</span><b>${esc(wt)}</b></li>` : ''}
            ${data.where ? `<li><span>📍</span><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.where)}" target="_blank" rel="noopener">${esc(data.where)}</a></li>` : ''}
            ${data.note ? `<li><span>${love ? '💌' : '💬'}</span><i>${esc(data.note)}</i></li>` : ''}
          </ul>
          ${cd ? `<p class="xk-tk-cd">${cd}</p>` : ''}`;
    const reply = `
          <div class="xk-tk-reply">
            <p class="xk-tk-res"></p>
            <textarea rows="3" maxlength="300" aria-label="Lời trả lời"></textarea>
            <button class="b xk-tk-send" type="button">${love ? '💌' : '💬'} Gửi trả lời cho ${esc(from)}</button>
            ${parseWhen(data.when) ? '<button class="b xk-tk-cal" type="button">📅 Thêm vào lịch</button>' : ''}
            <button class="b xk-tk-change" type="button">${love ? '↺ Xem lại câu hỏi' : '↺ Đổi ý'}</button>
          </div>`;

    inv = document.createElement('div');
    inv.className = 'xk-inv';
    inv.innerHTML = love ? `
      <article class="xk-tk xk-love" role="dialog" aria-label="Lời hẹn">
        <button class="xk-tk-x" type="button" aria-label="Đóng">✕</button>
        <div class="xk-lv-top">
          <div class="xk-lv-float">${Array.from({ length: 12 }, () =>
            `<span style="left:${(Math.random() * 95).toFixed(0)}%;font-size:${12 + Math.random() * 16 | 0}px;animation-duration:${(4 + Math.random() * 4).toFixed(1)}s;animation-delay:-${(Math.random() * 6).toFixed(1)}s">${['💗', '💕', '❤️', '✨', '💖'][Math.random() * 5 | 0]}</span>`).join('')}</div>
          <div class="xk-lv-seal">💌</div>
          <p class="xk-lv-kick">Gửi ${esc(data.to)}, từ ${esc(from)}</p>
          <h3 class="xk-lv-q">Đi hẹn hò Giáng sinh<br>với mình nhé?</h3>
        </div>
        <div class="xk-tk-main">
          <p class="xk-tk-plan">Kế hoạch</p>
          <h3 class="xk-tk-act">${esc(act)}</h3>
          ${info}
        </div>
        <div class="xk-tk-cut"></div>
        <div class="xk-tk-bottom">
          <div class="xk-lv-rsvp">
            <button class="b" type="button" data-r="yes">💖 Đồng ý</button>
            <button class="b" type="button" data-r="no">💔 Không</button>
          </div>
          <p class="xk-tk-taunt"></p>
          ${reply}
        </div>
      </article>` : `
      <article class="xk-tk" role="dialog" aria-label="Lời mời">
        <button class="xk-tk-x" type="button" aria-label="Đóng">✕</button>
        <div class="xk-tk-head"><span>🎟️ VÉ MỜI</span><small>No.${1000 + ((Math.random() * 9000) | 0)}</small></div>
        <div class="xk-tk-main">
          <p class="xk-tk-from">${esc(from)} rủ ${esc(data.to)} đi…</p>
          <h3 class="xk-tk-act">${esc(act)}</h3>
          ${info}
        </div>
        <div class="xk-tk-cut"></div>
        <div class="xk-tk-bottom">
          <p class="xk-tk-q">Bạn đi không?</p>
          <div class="xk-tk-rsvp">
            <button class="b" type="button" data-r="yes">🙋 Đi luôn!</button>
            <button class="b" type="button" data-r="maybe">🤔 Để xem lịch đã</button>
            <button class="b" type="button" data-r="no">🙅 Không đi</button>
          </div>
          <p class="xk-tk-taunt"></p>
          ${reply}
        </div>
      </article>`;
    document.body.appendChild(inv);
    isolate(inv);
    const tk = inv.querySelector('.xk-tk');
    const q = sel => inv.querySelector(sel);
    const close = () => inv.classList.remove('show');
    q('.xk-tk-x').addEventListener('click', close);
    inv.addEventListener('click', e => { if (e.target === inv) close(); });

    // nút "Không" chạy trốn. Vé hẹn hò: nút "Đồng ý" to dần, chạy đủ lần thì nút "Không" biến mất luôn
    const TAUNTS = love
      ? ['Bấm nhầm đúng không? 🥺', 'Nghĩ kỹ lại đi mà…', 'Trái tim mình vỡ mất 💔', 'Có quà bất ngờ nữa đó 🎁', 'Năn nỉ đó 🥹', 'Nút “Không” bỏ trốn rồi. Chỉ còn một lựa chọn thôi 😌']
      : ['Chắc chưa? 🥺', 'Có đồ ngon lắm đó… 🤤', `${from} khóc bây giờ 😭`, 'Thôi mà, nghĩ lại đi 🙏'];
    const no = q('[data-r=no]'), yes = q('[data-r=yes]');
    let dodges = 0;
    // chạy tới chỗ ngẫu nhiên nhưng luôn nằm trong phần đang thấy của vé (ra ngoài sẽ bị che, bấm trúng nền là đóng vé).
    // Vị trí gốc của nút được ghi lại 1 lần lúc chưa di chuyển (đo lúc đang có transition sẽ ra vị trí cũ, sai).
    let base0 = null, lastDodge = 0;
    const dodgeTo = (scale, rot) => {
      const box = tk.getBoundingClientRect();
      if (!base0) { const r = no.getBoundingClientRect(); base0 = { x: r.left - box.left, y: r.top - box.top + tk.scrollTop, w: r.width, h: r.height }; }
      const bx = box.left + base0.x, by = box.top + base0.y - tk.scrollTop;    // chỗ gốc trên màn hình lúc này
      const w = base0.w * scale, h = base0.h * scale;
      const top = Math.max(box.top, 0) + 70, bottom = Math.min(box.bottom, innerHeight) - h - 12;
      const cur = no.getBoundingClientRect();
      let x, y, n = 0;
      do {                                       // (x, y) = góc trên trái mong muốn của nút sau khi thu nhỏ
        x = box.left + 12 + Math.random() * Math.max(0, box.width - w - 24);
        y = top + Math.random() * Math.max(0, bottom - top);
      } while (++n < 20 && Math.hypot(x - cur.left, y - cur.top) < 80);
      const tx = x - bx - (base0.w - w) / 2, ty = y - by - (base0.h - h) / 2;  // scale quanh tâm
      no.style.transform = `translate(${tx}px,${ty}px) rotate(${rot}deg) scale(${scale})`;
    };
    no.addEventListener('pointerdown', e => {
      if (dodges >= TAUNTS.length) return;
      e.preventDefault();
      lastDodge = performance.now();
      q('.xk-tk-taunt').textContent = TAUNTS[dodges++];
      chime(love ? 'E5' : 'C6', .08);
      if (love) {
        yes.style.transform = `scale(${1 + dodges * .04})`;   // to dần nhưng không tràn khỏi vé
        if (dodges >= TAUNTS.length) { no.style.display = 'none'; yes.style.transform = 'scale(1.15)'; return; }
        dodgeTo(1 - dodges * .13, (Math.random() - .5) * 30);
        return;
      }
      dodgeTo(1 - dodges * .12, (Math.random() - .5) * 20);
      if (dodges >= TAUNTS.length) { no.textContent = '🙅 Không đi (thật hả?)'; no.style.transform = ''; }
    });

    const when = wt ? ' lúc ' + wt : '';
    const REPLY = love ? {
      yes: [`Yayyy! ${from} đang cười tủm tỉm đó 🥰`, `Đồng ý! ${act}${when} nha ${from} 💕 Hẹn gặp nhé!`]
    } : {
      yes:   [`Yay! ${from} sẽ vui lắm đây 🎉`, `Đi luôn! ${act}${when} nha ${from} 🎉`],
      maybe: [`Ok, xem lịch rồi báo ${from} sớm nha 📅`, `Để mình xem lịch rồi báo lại nha ${from} 🤔`],
      no:    ['Buồn ghê 🥲 Hẹn dịp khác vậy', `Lần này mình bận mất rồi 🥲 Hẹn dịp khác nha ${from}!`]
    };
    inv.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => {
      const r = b.dataset.r;
      // cú click của chính lần chạm vừa né không được tính là "Không"
      if (r === 'no' && (love || dodges < TAUNTS.length || performance.now() - lastDodge < 350)) return;
      q('.xk-tk-res').textContent = REPLY[r][0];
      q('.xk-tk-reply textarea').value = REPLY[r][1];
      tk.classList.add('answered');
      if (r === 'yes') {
        const rc = b.getBoundingClientRect();
        if (love) {
          const hearts = { shape: 'heart', colors: ['#ff4d7d', '#ff8fab', '#ffb3c6', '#c9184a', '#ffffff'] };
          confetti({ ...hearts, x: rc.left + rc.width / 2, y: rc.top, count: 140, power: 14, size: 1.3 });
          setTimeout(() => confetti({ ...hearts, x: innerWidth / 2, y: -20, angle: Math.PI / 2, spread: 1.6, count: 80, power: 4, gravity: .08, size: 1.6 }), 400);
          ['A5', 'C#6', 'E6', 'A6'].forEach((n, i) => chime(n, .1, i * .12));
        } else {
          confetti({ x: rc.left + rc.width / 2, y: rc.top, count: 120, power: 13 });
          ['C6', 'E6', 'G6', 'C7'].forEach((n, i) => chime(n, .1, i * .08));
        }
      } else chime(r === 'no' ? 'C4' : 'G5', .12);
    }));
    q('.xk-tk-change').addEventListener('click', () => { tk.classList.remove('answered'); q('.xk-tk-taunt').textContent = ''; });
    const cal = q('.xk-tk-cal');
    if (cal) cal.addEventListener('click', addToCalendar);
    q('.xk-tk-send').addEventListener('click', () => {
      const text = q('.xk-tk-reply textarea').value.trim();
      if (navigator.share) navigator.share({ text }).catch(() => {});
      else copyText(text).then(() => toast(`✅ Đã chép, dán vào tin nhắn gửi ${from} nhé`)).catch(() => {});
    });
  }
  const invite = { has: hasInvite, button: inviteButton, open: openInvite };

  // so sánh câu trả lời: bỏ dấu, chữ hoa/thường, khoảng trắng thừa
  const normalize = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

  window.Kit = { data, fromUrl, setDefaults, fill, snow, confetti, music, chime, composer, toast, hz, showCard, hideCard, normalize, esc, invite };
})();
