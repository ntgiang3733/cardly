/* Mẫu 6 — Thẻ cào may mắn */
const GIFTS = [
  'Một cái ôm thật chặt 🤗',
  'Một ly trà sữa full topping 🧋',
  'Một buổi đi chơi Noel 🎄',
  'Vô số may mắn năm mới 🍀',
  'Một bữa lẩu nóng hổi 🍲',
  'Một điều ước bất kỳ ✨'
];
Kit.setDefaults({ gift: GIFTS[(Math.random() * GIFTS.length) | 0] });
Kit.fill();
Kit.snow(document.getElementById('snow'), { max: 90, maxR: 2.6 });
Kit.music({ song: 'joy' });
Kit.composer({ extra: [{ name: 'gift', label: 'Phần quà (tuỳ chọn)', placeholder: 'Vd: Một ly trà sữa 🧋' }] });
const invBtn = Kit.invite.button('🎟️ Còn một phần quà nữa: lời mời!');
if (invBtn) document.querySelector('.progress').after(invBtn);

const app = document.getElementById('app');
const ticket = document.getElementById('ticket');
const cv = document.getElementById('scratch');
const ctx = cv.getContext('2d', { willReadFrequently: true });
const bar = document.getElementById('bar');
const hint = document.getElementById('hint');
const again = document.getElementById('again');

if (Kit.data.msg.length > 180) app.classList.add('long');

const BRUSH = 40;        // độ to nét cào (px)
const DONE_AT = .55;     // cào được 55% là mở hết
let W = 0, H = 0, dpr = 1, done = false, drawing = false, last = null, moves = 0;

/* ---------------- Vẽ lớp nhũ vàng ---------------- */
function paint() {
  const r = ticket.getBoundingClientRect();
  W = r.width; H = r.height; dpr = Math.min(devicePixelRatio || 1, 2);
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = 'source-over';

  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#b8862b'); g.addColorStop(.25, '#f6d77a'); g.addColorStop(.5, '#c9962f');
  g.addColorStop(.75, '#f8e08e'); g.addColorStop(1, '#a87420');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < W * H / 70; i++) {                       // kim tuyến lấp lánh
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * .55})`;
    ctx.fillRect(Math.random() * W, Math.random() * H, 1.3, 1.3);
  }

  ctx.save();                                                    // chữ chìm chéo
  ctx.translate(W / 2, H / 2); ctx.rotate(-.35);
  ctx.fillStyle = 'rgba(110,70,0,.18)';
  ctx.font = '600 13px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
  for (let y = -H, row = 0; y < H; y += 34, row++)
    for (let x = -W; x < W; x += 130) ctx.fillText('❄  CÀO TẠI ĐÂY', x + (row % 2) * 65, y);
  ctx.restore();

  const bw = Math.min(W * .74, 270), bh = 86, bx = (W - bw) / 2, by = (H - bh) / 2;   // nhãn giữa
  ctx.fillStyle = 'rgba(255,250,235,.92)';
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(bx, by, bw, bh, 16) : ctx.rect(bx, by, bw, bh);
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,110,20,.6)'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5; ctx.stroke(); ctx.setLineDash([]);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '28px sans-serif'; ctx.fillText('🎁', W / 2, by + 26);
  ctx.fillStyle = '#8a5a00'; ctx.font = '700 17px "Be Vietnam Pro", sans-serif';
  ctx.fillText('CÀO ĐỂ MỞ QUÀ', W / 2, by + 62);
  cv.classList.add('ready');
}

/* ---------------- Cào ---------------- */
const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };

function scratch(a, b) {
  ctx.globalCompositeOperation = 'destination-out';
  ctx.lineWidth = BRUSH; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x + .01, b.y); ctx.stroke();
}

function check() {
  const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
  let clear = 0, total = 0;
  for (let i = 3; i < d.length; i += 4 * 9) { total++; if (d[i] < 128) clear++; }
  const p = clear / total;
  bar.style.width = Math.min(100, p / DONE_AT * 100) + '%';
  if (p >= DONE_AT) reveal();
}

cv.addEventListener('pointerdown', e => {
  if (done) return;
  drawing = true;
  cv.setPointerCapture(e.pointerId);
  last = pos(e);
  scratch(last, last);
  Kit.music.start();
});
cv.addEventListener('pointermove', e => {
  if (!drawing || done) return;
  const p = pos(e);
  scratch(last, p);
  last = p;
  if (++moves % 4 === 0) Kit.confetti({ x: e.clientX, y: e.clientY, count: 2, power: 3, size: .5, colors: ['#f6d77a', '#c9962f', '#fff1b8'] });
  if (moves % 10 === 0) check();
});
['pointerup', 'pointercancel'].forEach(ev => cv.addEventListener(ev, () => {
  if (!drawing) return;
  drawing = false;
  check();
}));

function reveal() {
  if (done) return;
  done = true; drawing = false;
  cv.classList.add('gone');
  app.classList.add('revealed');
  bar.style.width = '100%';
  hint.textContent = '🎉 Bạn đã nhận được quà!';
  ['C6', 'E6', 'G6', 'C7'].forEach((n, i) => Kit.chime(n, .12, i * .1));
  const r = ticket.getBoundingClientRect();
  Kit.confetti({ x: r.left + r.width / 2, y: r.top + r.height / 2, count: 160, power: 14 });
}

again.addEventListener('click', () => {
  done = false; moves = 0;
  app.classList.remove('revealed');
  cv.classList.remove('gone');
  bar.style.width = '0';
  hint.textContent = 'Dùng ngón tay cào lớp nhũ vàng ✨';
  paint();
});

/* vẽ lớp phủ sau khi font tải xong (để kích thước thẻ đúng) */
(document.fonts ? document.fonts.ready : Promise.resolve()).then(paint);
let rt = 0;
addEventListener('resize', () => {            // chỉ vẽ lại khi đổi chiều rộng (không phải lúc bật bàn phím)
  clearTimeout(rt);
  rt = setTimeout(() => {
    if (!done && Math.abs(ticket.getBoundingClientRect().width - W) > 1) paint();
  }, 200);
});
