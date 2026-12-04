/* Mẫu 9 — Hứng quà (mini game) */
Kit.fill();
Kit.snow(document.getElementById('snow'), { max: 70 });
Kit.music({ song: 'jingle' });
Kit.composer();

const GOAL = 15;
const ITEMS = [                     // w = tỉ lệ xuất hiện
  { e: '🎁', v: 1, w: 30 },
  { e: '🧦', v: 1, w: 14 },
  { e: '🍬', v: 1, w: 14 },
  { e: '⭐', v: 2, w: 7 },
  { e: '🪨', v: -2, w: 24 }
];
const BAD_LINES = ['Than đá! Năm nay hư rồi 😈', 'Đã bảo né cục than mà! 🙄', 'Ông già Noel cố tình đó 😏', 'Than đá này để nướng khoai à? 🍠'];
const MISS_LINES = ['Rơi quà kìa! 😭', 'Ơ kìa, hứng đi chứ! 😩', 'Quà rơi xuống tuyết mất rồi 🥶'];
const MILESTONES = { 5: 'Tay nhanh đấy! 👏', 10: 'Sắp có thiệp rồi! 🔥', 13: 'Còn chút xíu nữa thôi! 😤' };

const app = document.getElementById('app');
const cv = document.getElementById('game');
const ctx = cv.getContext('2d');
const msgEl = document.getElementById('msg');
const panel = document.getElementById('panel');
let W = 0, H = 0;

function resize() {
  const d = Math.min(devicePixelRatio || 1, 2);
  const r = app.getBoundingClientRect();
  W = r.width; H = r.height;
  cv.width = W * d; cv.height = H * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
}
addEventListener('resize', resize);
resize();

let state = 'intro';          // intro → play → win
let items = [], floats = [], score = 0, caught = 0, coal = 0, misses = 0;
let player = { x: W / 2, tx: W / 2 }, santa = { x: W / 2, t: 0 };
let lastSpawn = 0, last = 0, shown = {};
const pick = () => { let r = Math.random() * ITEMS.reduce((s, i) => s + i.w, 0); for (const it of ITEMS) { if ((r -= it.w) < 0) return it; } return ITEMS[0]; };
const playerY = () => H - 96;

function say(text, bad) {
  msgEl.textContent = text;
  msgEl.classList.toggle('bad', !!bad);
  msgEl.classList.remove('show'); void msgEl.offsetWidth; msgEl.classList.add('show');
}
function hud() {
  const s = Math.max(0, Math.min(score, GOAL));
  document.getElementById('score').textContent = `🎁 ${s}/${GOAL}`;
  document.getElementById('fill').style.width = s / GOAL * 100 + '%';
}

/* ---------- điều khiển: kéo ngón tay ---------- */
app.addEventListener('pointermove', e => { const r = app.getBoundingClientRect(); player.tx = e.clientX - r.left; });
app.addEventListener('pointerdown', e => { const r = app.getBoundingClientRect(); player.tx = e.clientX - r.left; });

document.getElementById('play').addEventListener('click', start);
function start() {
  items = []; floats = []; score = 0; caught = 0; coal = 0; misses = 0; shown = {};
  player.x = player.tx = W / 2;
  hud();
  panel.classList.remove('show');
  Kit.music.start();
  state = 'play';
  say('Bắt đầu! 🎅');
}

/* ---------- vòng lặp ---------- */
function loop(t) {
  const dt = Math.min(3, (t - last) / 16.67 || 1);
  last = t;
  ctx.clearRect(0, 0, W, H);

  // Ông già Noel bay qua lại phía trên
  santa.t += dt;
  const sx = W / 2 + Math.sin(santa.t * .018) * (W / 2 - 100) + Math.sin(santa.t * .047) * 25;  // chừa chỗ cho tuần lộc
  const dir = sx > santa.x ? 1 : -1;
  santa.x = sx;
  const sy = 150 + Math.sin(santa.t * .05) * 8;
  ctx.save(); ctx.translate(santa.x, sy); ctx.scale(dir, 1);   // tuần lộc luôn chạy phía trước
  ctx.font = '44px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('🛷', 0, 10); ctx.font = '32px serif'; ctx.fillText('🎅', -4, -14);
  ctx.fillText('🦌', 52, 4);
  ctx.restore();

  if (state === 'play') {
    const every = Math.max(380, 950 - score * 35);
    if (t - lastSpawn > every) {
      lastSpawn = t;
      const it = pick();
      items.push({ ...it, x: santa.x, y: sy + 20, vy: 2.3 + Math.max(0, score) * .13 + Math.random() * 1.2,
                   vx: (Math.random() - .5) * 1.2, r: (Math.random() - .5) * .1, a: 0 });
    }
  }

  // giỏ
  player.x += (player.tx - player.x) * Math.min(1, .3 * dt);
  player.x = Math.max(30, Math.min(W - 30, player.x));
  const py = playerY();
  ctx.font = '58px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('🧺', player.x, py);

  // vật phẩm rơi
  ctx.font = '36px serif';
  for (const it of items) {
    it.y += it.vy * dt; it.x += it.vx * dt; it.a += it.r * dt;
    if (it.x < 20 || it.x > W - 20) it.vx *= -1;
    if (state === 'play' && !it.done && Math.abs(it.x - player.x) < 44 && Math.abs(it.y - (py - 6)) < 30) {
      it.done = true;
      catchItem(it);
      continue;
    }
    if (!it.done && it.y > H - 40) {
      it.done = true;
      if (it.v > 0 && state === 'play') { misses++; if (misses % 5 === 0) say(MISS_LINES[(misses / 5 - 1) % MISS_LINES.length], true); }
    }
    ctx.save(); ctx.translate(it.x, it.y); ctx.rotate(it.a); ctx.fillText(it.e, 0, 0); ctx.restore();
  }
  items = items.filter(i => !i.done);

  // chữ +1 / -2 bay lên
  ctx.font = '900 22px "Be Vietnam Pro", sans-serif';
  for (const f of floats) {
    f.y -= 1.2 * dt; f.life -= dt;
    ctx.globalAlpha = Math.max(0, f.life / 50);
    ctx.fillStyle = f.c; ctx.fillText(f.text, f.x, f.y);
  }
  ctx.globalAlpha = 1;
  floats = floats.filter(f => f.life > 0);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

function catchItem(it) {
  const py = playerY();
  if (it.v > 0) {
    score += it.v; caught++;
    floats.push({ text: '+' + it.v, x: player.x, y: py - 40, life: 50, c: '#ffe36b' });
    Kit.chime(['C5', 'D5', 'E5', 'G5', 'A5', 'C6', 'D6', 'E6'][caught % 8], .1);
    const m = Object.keys(MILESTONES).find(k => score >= +k && !shown[k]);
    if (m) { shown[m] = true; say(MILESTONES[m]); }
  } else {
    score = Math.max(0, score + it.v); coal++;
    floats.push({ text: String(it.v), x: player.x, y: py - 40, life: 50, c: '#ff7373' });
    say(BAD_LINES[(coal - 1) % BAD_LINES.length], true);
    Kit.chime('C3', .25);
    app.classList.remove('hurt'); void app.offsetWidth; app.classList.add('hurt');
    if (navigator.vibrate) navigator.vibrate(150);
  }
  hud();
  if (score >= GOAL) win();
}

function win() {
  state = 'win';
  items.forEach(i => { i.vy = -8; });
  say('🎉 Xuất sắc! 🎉');
  setTimeout(() => Kit.showCard({
    emoji: '🛷', stamp: 'TAY NHANH',
    note: `🧺 Hứng được ${caught} món quà · dính ${coal} cục than${coal === 0 ? ' (ngoan dữ vậy 😇)' : coal > 4 ? ' (hơi hư nha 😈)' : ''}`,
    onAgain: () => { panel.classList.add('show'); state = 'intro'; }
  }), 1200);
}
