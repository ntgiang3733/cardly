{
// ================== SỬA THÔNG TIN Ở ĐÂY ==================
const CFG = {
  name: 'Nguyễn Minh Anh',                 // tên người mời (in trên con dấu sáp)
  degree: 'Cử nhân Quản trị Kinh doanh',
  school: 'Trường Đại học Bình Minh',
  schoolShort: 'ĐHBM',                     // chữ trên logo minh hoạ
  logo: '',                                // ảnh logo trường, vd 'assets/logo.png'; để trống = logo minh hoạ
  date: '2026-12-27',                      // YYYY-MM-DD
  start: '08:00', end: '11:00',            // giờ Việt Nam
  venue: 'Hội trường A',
  address: 'Số 1 Đường Ánh Dương, TP. Hồ Chí Minh',
  mapQuery: 'Số 1 Đường Ánh Dương, TP. Hồ Chí Minh',
  // Xác nhận tham dự: dán URL ứng dụng web Google Apps Script (xem rsvp/google-apps-script.gs).
  // Để trống thì khách sẽ nhận được đoạn tin nhắn để tự gửi cho bạn qua liên hệ bên dưới.
  rsvpEndpoint: '',
  rsvpBy: '2026-12-20',                    // hạn phản hồi, YYYY-MM-DD
  contact: { label: '', url: '' },         // vd { label: 'Nhắn Zalo cho mình', url: 'https://zalo.me/09xxxxxxxx' }
  guest: 'bạn',                            // tên mặc định khi link không có ?to=Tên
  message: 'Sau những năm tháng miệt mài trên giảng đường, mình rất mong có bạn bên cạnh trong ngày khép lại hành trình này. Sự hiện diện của bạn là niềm vui lớn nhất với mình.',
  schedule: [
    ['07:30', 'Đón khách, chụp ảnh lưu niệm'],
    ['08:00', 'Khai mạc buổi lễ'],
    ['09:00', 'Trao bằng tốt nghiệp'],
    ['10:30', 'Tung mũ và chụp ảnh cùng gia đình, bạn bè'],
  ],
  photos: [                                // thay bằng ảnh thật: 'assets/anh-1.jpg'
    { src: 'assets/photo-1.svg', cap: 'Bốn năm miệt mài' },
    { src: 'assets/photo-2.svg', cap: 'Khoảnh khắc tung mũ' },
    { src: 'assets/photo-3.svg', cap: 'Hoa và lời chúc' },
  ],
};
// =========================================================

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const enc = encodeURIComponent;

let guest = '';
try { guest = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 40); } catch (e) {}
const [Y, M, D] = CFG.date.split('-').map(Number);
const WD = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

const vals = {
  ...CFG,
  guest: guest || CFG.guest,
  guestTitle: guest || 'Quý khách',
  year: 'Năm ' + Y,
};
document.querySelectorAll('[data-k]').forEach(el => { el.textContent = vals[el.dataset.k] ?? ''; });

// ---------- Logo & con dấu sáp ----------
const crest = (col, bg) => CFG.logo
  ? `<image href="${esc(CFG.logo)}" x="-15" y="-17" width="30" height="34" preserveAspectRatio="xMidYMid meet"/>`
  : `<path d="M-14,-16H14V2Q14,13 0,19Q-14,13 -14,2Z" fill="none" stroke="${col}" stroke-width="1.6"/>
     <path d="M-9,-9Q-4.5,-11.5 0,-8Q4.5,-11.5 9,-9V1Q4.5,-1 0,2Q-4.5,-1 -9,1Z" fill="${col}"/>
     <path d="M0,-8V2" stroke="${bg}" stroke-width=".9"/>
     <text y="11" text-anchor="middle" font-size="5.2" font-weight="700" fill="${col}" font-family="Quicksand,sans-serif">${esc(CFG.schoolShort)}</text>`;

const seal = () => {
  const pts = [];
  for (let i = 0; i < 40; i++) {
    const a = i / 40 * Math.PI * 2, r = 46 + [2.6, -1, .8, -.4, 1.6][i % 5];
    pts.push(`${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`);
  }
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>
    <radialGradient id="wx" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#4f9466"/><stop offset=".55" stop-color="#2f6b45"/><stop offset="1" stop-color="#173d26"/></radialGradient>
    <path id="ring" d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0"/></defs>
    <polygon points="${pts.join(' ')}" fill="url(#wx)" stroke="#22513a" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="50" cy="50" r="40" fill="none" stroke="#173d26" stroke-opacity=".5" stroke-width="1.2"/>
    <circle cx="50" cy="50" r="28" fill="none" stroke="#cfe5b4" stroke-opacity=".6" stroke-width=".8"/>
    <text font-size="7.4" letter-spacing="1" font-weight="700" fill="#f1dc9c" font-family="Baloo 2,sans-serif">
      <textPath href="#ring" startOffset="25%" text-anchor="middle">${esc(CFG.name.toUpperCase())}</textPath></text>
    <text x="50" y="88" text-anchor="middle" font-size="6" fill="#f1dc9c" font-family="Baloo 2,sans-serif">✦ ${Y} ✦</text>
    <g transform="translate(50 50)">${crest('#f1dc9c', '#2f6b45')}</g></svg>`;
};
$('#seal').innerHTML = seal();
$('#crest').innerHTML = `<svg viewBox="-20 -22 40 44" aria-label="${esc(CFG.school)}">${crest('#1f3a2a', '#c9e4b5')}</svg>`;

// ---------- Nội dung ----------
$('#gallery').innerHTML = CFG.photos.map(p =>
  `<figure class="pol rv"><img src="${esc(p.src)}" alt="${esc(p.cap)}" loading="lazy"><figcaption>${esc(p.cap)}</figcaption></figure>`).join('');
$('#sched').innerHTML = CFG.schedule.map(([t, s]) =>
  `<li class="rv"><time>${esc(t)}</time><span>${esc(s)}</span></li>`).join('');

$('#wd').textContent = WD[new Date(Y, M - 1, D).getDay()];
$('#dd').textContent = String(D).padStart(2, '0');
$('#my').innerHTML = `Tháng ${M}<br>${Y}`;

const hhmm = t => t.replace(':', '') + '00';
const ymd = CFG.date.replace(/-/g, '');
$('#map').href = 'https://www.google.com/maps/search/?api=1&query=' + enc(CFG.mapQuery);
$('#cal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
  + '&text=' + enc('Lễ tốt nghiệp của ' + CFG.name)
  + `&dates=${ymd}T${hhmm(CFG.start)}/${ymd}T${hhmm(CFG.end)}&ctz=Asia/Ho_Chi_Minh`
  + '&location=' + enc(`${CFG.venue}, ${CFG.school}, ${CFG.address}`)
  + '&details=' + enc(CFG.degree + ' – ' + CFG.school);

// ---------- Xác nhận tham dự ----------
const form = $('#rsvp-form'), done = $('#rsvp-done'), out = $('#r-guests'), sub = $('#r-submit'), errEl = $('#r-err');
const KEY = 'rsvp:' + CFG.date;
const [rY, rM, rD] = CFG.rsvpBy.split('-').map(Number);
$('#rsvp-by').textContent = `${rD}/${rM}/${rY}`;
$('#r-name').value = guest;
let guests = 0;
const setGuests = n => {
  guests = Math.max(0, Math.min(10, n));
  out.textContent = guests;
  form.querySelector('[data-step="-1"]').disabled = guests === 0;
  form.querySelector('[data-step="1"]').disabled = guests === 10;
};
setGuests(0);
form.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => setGuests(guests + Number(b.dataset.step))));
const syncAttend = () => { $('#r-guests-box').hidden = form.attend.value !== 'yes'; };
form.querySelectorAll('[name=attend]').forEach(r => r.addEventListener('change', syncAttend));
const store = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } },
  set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} },
};
const summary = d => `Xác nhận dự lễ tốt nghiệp của ${CFG.name}\n- Tên: ${d.name}\n- Tham dự: ${d.attend === 'yes' ? 'Có, ' + (1 + d.guests) + ' người' : 'Không'}` + (d.note ? `\n- Lời nhắn: ${d.note}` : '');
const showDone = d => {
  const yes = d.attend === 'yes';
  $('#done-title').textContent = yes ? `Cảm ơn ${d.name}!` : `Cảm ơn ${d.name} đã báo nhé`;
  const extra = $('#done-extra');
  extra.innerHTML = '';
  if (d.sent) {
    $('#done-text').textContent = yes
      ? `Mình đã ghi nhận ${1 + d.guests} người. Hẹn gặp bạn ngày ${D}/${M}!`
      : 'Tiếc quá, mình sẽ nhớ bạn trong ngày đó. Cảm ơn lời chúc của bạn!';
  } else {
    $('#done-text').textContent = 'Bạn gửi giúp mình đoạn tin nhắn này nhé, để mình chuẩn bị chu đáo:';
    const box = document.createElement('p'); box.className = 'copybox'; box.textContent = summary(d);
    const row = document.createElement('div'); row.className = 'actions';
    const cp = document.createElement('button'); cp.type = 'button'; cp.className = 'btn'; cp.textContent = 'Sao chép tin nhắn';
    cp.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(summary(d)); cp.textContent = 'Đã sao chép'; }
      catch (e) { cp.textContent = 'Hãy bôi đen để sao chép'; }
    });
    row.append(cp);
    if (CFG.contact.url) {
      const a = document.createElement('a'); a.className = 'btn ghost'; a.href = CFG.contact.url; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = CFG.contact.label || 'Gửi cho mình'; row.append(a);
    }
    extra.append(box, row);
  }
  form.hidden = true; done.hidden = false;
};
const saved = store.get();
if (saved) showDone(saved);
$('#r-edit').addEventListener('click', () => {
  const d = store.get() || {};
  $('#r-name').value = d.name || guest;
  form.querySelector(`[name=attend][value=${d.attend === 'no' ? 'no' : 'yes'}]`).checked = true;
  $('#r-note').value = d.note || '';
  setGuests(d.guests || 0); syncAttend();
  done.hidden = true; form.hidden = false; form.classList.add('on');
  $('#r-name').focus();
});
form.addEventListener('submit', async e => {
  e.preventDefault();
  errEl.textContent = '';
  const name = $('#r-name').value.trim();
  if (!name) { errEl.textContent = 'Bạn nhập tên giúp mình nhé.'; $('#r-name').focus(); return; }
  const attend = form.attend.value;
  const d = { name, attend, guests: attend === 'yes' ? guests : 0, note: $('#r-note').value.trim(), invitee: guest, sent: false };
  if (CFG.rsvpEndpoint) {
    sub.disabled = true; sub.textContent = 'Đang gửi…';
    try {
      await fetch(CFG.rsvpEndpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) });
      d.sent = true;
    } catch (x) {
      errEl.textContent = 'Chưa gửi được, bạn kiểm tra mạng rồi thử lại nhé.';
      sub.disabled = false; sub.textContent = 'Gửi xác nhận';
      return;
    }
    sub.disabled = false; sub.textContent = 'Gửi xác nhận';
  }
  store.set(d);
  showDone(d);
  done.scrollIntoView({ behavior: 'smooth', block: 'center' });
  if (attend === 'yes' && !matchMedia('(prefers-reduced-motion: reduce)').matches) confetti();
});

// ---------- Đồng hồ đếm ngược ----------
const target = new Date(`${CFG.date}T${CFG.start}:00+07:00`).getTime();
const tick = () => {
  const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
  if (!s) { $('#count').hidden = true; $('.count-title').hidden = true; $('#after').hidden = false; clearInterval(timer); return; }
  [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60]
    .forEach((v, i) => { $('#c-' + 'dhms'[i]).textContent = String(v).padStart(2, '0'); });
};
const timer = setInterval(tick, 1000);
tick();

// ---------- Hiện dần khi cuộn ----------
const showAll = () => document.querySelectorAll('.rv').forEach(el => el.classList.add('on'));
let revealer = null;
if ('IntersectionObserver' in window) {
  revealer = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('on'); revealer.unobserve(e.target); }
  }), { threshold: .15 });
}

// ---------- Hiệu ứng: mũ tung lên ----------
const tossCaps = () => {
  const box = $('#caps'), n = innerWidth < 500 ? 6 : 8;
  for (let i = 0; i < n; i++) {
    const el = document.createElement('img');
    el.src = 'assets/cap.svg'; el.alt = ''; el.className = 'cap';
    el.style.left = ((i + .5) / n * innerWidth - 32) + 'px';
    box.append(el);
    const dx = (Math.random() - .5) * 140, up = innerHeight * (.6 + Math.random() * .3), r = (Math.random() - .5) * 900;
    el.animate([
      { transform: 'translate(0,0) rotate(0deg)', easing: 'cubic-bezier(.15,.7,.35,1)' },
      { transform: `translate(${dx / 2}px,${-up}px) rotate(${r / 2}deg)`, offset: .48, easing: 'cubic-bezier(.55,0,.85,.4)' },
      { transform: `translate(${dx}px,40px) rotate(${r}deg)` },
    ], { duration: 2600 + Math.random() * 700, delay: i * 90, fill: 'both' }).onfinish = () => el.remove();
  }
};

// ---------- Hiệu ứng: confetti ----------
const confetti = () => {
  const c = $('#fx'), x = c.getContext('2d');
  if (!x) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = () => { c.width = innerWidth * dpr; c.height = innerHeight * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);
  const cols = ['#8fcf7a', '#4f9466', '#e1f2d3', '#2f6b45', '#ffffff', '#f1d27a', '#b9e3a0'];
  const ps = [];
  const burst = (ox, oy, k, spread, tilt = 0) => {
    for (let i = 0; i < k; i++) {
      const a = -Math.PI / 2 + tilt + (Math.random() - .5) * spread, sp = 5 + Math.random() * 10;
      ps.push({ x: ox, y: oy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, w: 6 + Math.random() * 6, h: 3 + Math.random() * 4,
        r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[i % cols.length], o: Math.random() < .3, sw: Math.random() * 6 });
    }
  };
  burst(innerWidth / 2, innerHeight * .42, 170, Math.PI * 1.2);
  setTimeout(() => { burst(0, innerHeight * .75, 60, .7, .45); burst(innerWidth, innerHeight * .75, 60, .7, -.45); }, 350);
  const t0 = performance.now();
  const frame = t => {
    x.clearRect(0, 0, innerWidth, innerHeight);
    let alive = 0;
    for (const p of ps) {
      p.vy = Math.min(p.vy + .22, 3.2); p.vx *= .985; p.sw += .08;
      p.x += p.vx + Math.sin(p.sw) * .6; p.y += p.vy; p.r += p.vr;
      if (p.y > innerHeight + 20) continue;
      alive++;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c;
      if (p.o) { x.beginPath(); x.arc(0, 0, p.h * .8, 0, 7); x.fill(); }
      else { x.scale(1, Math.cos(p.sw)); x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
      x.restore();
    }
    if (alive && t - t0 < 9000) requestAnimationFrame(frame);
    else { x.clearRect(0, 0, innerWidth, innerHeight); removeEventListener('resize', size); }
  };
  requestAnimationFrame(frame);
};

// ---------- Mở phong bì ----------
const env = $('#env'), intro = $('#intro'), card = $('#card');
let opened = false;
env.addEventListener('click', () => {
  if (opened) return;
  opened = true;
  env.classList.add('open');
  env.setAttribute('aria-label', 'Thiệp đã mở');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm) setTimeout(() => { tossCaps(); confetti(); }, 1100);
  setTimeout(() => {
    card.hidden = false;
    document.body.classList.remove('locked');
    scrollTo(0, 0);
    intro.classList.add('gone');
    requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('in')));
    if (revealer && !calm) document.querySelectorAll('.rv').forEach(el => revealer.observe(el));
    else showAll();
  }, calm ? 150 : 1900);
  setTimeout(() => intro.remove(), calm ? 400 : 2800);
});
}
