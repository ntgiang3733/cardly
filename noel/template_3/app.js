/* Mẫu 3 — Quả cầu tuyết */
Kit.fill();
Kit.music({ song: 'silent' });
Kit.composer();
const invBtn = Kit.invite.button();          // chỉ có khi người gửi điền lời mời
if (invBtn) document.querySelector('.note-inner').appendChild(invBtn);

const app = document.getElementById('app');
const globe = document.getElementById('globe');
const wrap = document.getElementById('globeWrap');
const hint = document.getElementById('hint');

/* ---------------- Bầu trời sao phía sau ---------------- */
(function stars() {
  const cv = document.getElementById('stars');
  const c = cv.getContext('2d');
  let W, H, list = [], shoot = null, nextShoot = performance.now() + 4000;
  function resize() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
    list = Array.from({ length: Math.round(W * H / 4500) }, () => ({
      x: Math.random() * W, y: Math.random() * H * .85, r: Math.random() * 1.3 + .3,
      p: Math.random() * 6.28, s: .6 + Math.random() * 1.6
    }));
  }
  function tick(t) {
    c.clearRect(0, 0, W, H);
    c.fillStyle = '#fff';
    for (const s of list) {
      c.globalAlpha = .35 + .65 * Math.abs(Math.sin(s.p + t / 1000 * s.s));
      c.beginPath(); c.arc(s.x, s.y, s.r, 0, 6.283); c.fill();
    }
    // sao băng thỉnh thoảng bay qua
    if (!shoot && t > nextShoot) shoot = { x: Math.random() * W * .6 + W * .3, y: Math.random() * H * .3, l: 0 };
    if (shoot) {
      shoot.l += 1;
      const k = shoot.l * 9, x = shoot.x - k, y = shoot.y + k * .45;
      const g = c.createLinearGradient(x, y, x + 70, y - 32);
      g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.globalAlpha = Math.max(0, 1 - shoot.l / 50);
      c.strokeStyle = g; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + 70, y - 32); c.stroke();
      if (shoot.l > 50) { shoot = null; nextShoot = t + 5000 + Math.random() * 6000; }
    }
    c.globalAlpha = 1;
    requestAnimationFrame(tick);
  }
  addEventListener('resize', resize);
  resize(); requestAnimationFrame(tick);
})();

/* ---------------- Tuyết trong quả cầu (toạ độ 600×600) ---------------- */
const S = 600, C = 300, R = 297;
const gcv = document.getElementById('globeSnow');
gcv.width = gcv.height = S;
const g = gcv.getContext('2d');
const groundY = x => 462 + Math.sin(x / 95) * 10;

function randomInCircle() {
  const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * (R - 20);
  return { x: C + Math.cos(a) * d, y: C + Math.sin(a) * d };
}
const flakes = Array.from({ length: 260 }, () => {
  const p = randomInCircle();
  return { x: p.x, y: p.y * .8, vx: 0, vy: Math.random() * .4, r: 1.6 + Math.random() * 3.8,
           ph: Math.random() * 6.28, a: .65 + Math.random() * .35, off: Math.random() * 40, rest: false };
});

function shake(strength, dirX) {
  const s = strength || 1;
  const spin = Math.random() < .5 ? -1 : 1;
  for (const p of flakes) {
    p.rest = false;
    const dx = (p.x - C) / R, dy = (p.y - C) / R;
    p.vx += (Math.random() - .5) * 12 * s + (dirX || 0) * 6 * s - dy * 5 * s * spin;
    p.vy -= (2 + Math.random() * 9) * s - dx * 5 * s * spin;
  }
  wrap.classList.remove('wobble'); void wrap.offsetWidth; wrap.classList.add('wobble');
  Kit.chime(['G5', 'C6', 'E6', 'D6'][(Math.random() * 4) | 0], .1);
  onFirstShake();
}

function step(t) {
  g.clearRect(0, 0, S, S);
  g.fillStyle = '#fff';
  for (const p of flakes) {
    if (!p.rest) {
      p.vy += .012;
      p.vx += Math.sin(t * .0015 + p.ph) * .012;   // lượn nhẹ
      p.vx *= .975; p.vy *= .975;
      const term = .45 + p.r * .1;
      if (p.vy > term) p.vy = term;
      p.x += p.vx; p.y += p.vy;
      // giữ trong lòng quả cầu
      const dx = p.x - C, dy = p.y - C, d = Math.hypot(dx, dy), lim = R - p.r - 3;
      if (d > lim) {
        const nx = dx / d, ny = dy / d;
        p.x = C + nx * lim; p.y = C + ny * lim;
        const dot = p.vx * nx + p.vy * ny;
        if (dot > 0) { p.vx -= 1.6 * dot * nx; p.vy -= 1.6 * dot * ny; }
      }
      if (p.vy > 0 && p.y >= groundY(p.x) + p.off) p.rest = true;
    }
    g.globalAlpha = p.rest ? .85 : p.a;
    g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.283); g.fill();
  }
  g.globalAlpha = 1;
  requestAnimationFrame(step);
}
requestAnimationFrame(step);

/* ---------------- Chạm / vuốt quả cầu ---------------- */
let down = null;
globe.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; enableMotion(); });
globe.addEventListener('pointerup', e => {
  if (!down) return;
  const dx = e.clientX - down.x, dy = e.clientY - down.y;
  const dist = Math.hypot(dx, dy);
  down = null;
  if (dist > 30) shake(Math.min(2, .8 + dist / 150), Math.sign(dx));
  else shake(1.1);
});

/* ---------------- Lắc điện thoại ---------------- */
let motionOn = false, prev = null, lastShake = 0;
function onMotion(e) {
  const a = e.accelerationIncludingGravity;
  if (!a || a.x == null) return;
  if (prev) {
    const d = Math.abs(a.x - prev.x) + Math.abs(a.y - prev.y) + Math.abs(a.z - prev.z);
    const now = performance.now();
    if (d > 16 && now - lastShake > 350) { lastShake = now; shake(Math.min(2.2, d / 16), Math.sign(a.x - prev.x)); }
  }
  prev = { x: a.x, y: a.y, z: a.z };
}
function enableMotion() {
  if (motionOn || typeof DeviceMotionEvent === 'undefined') return;
  motionOn = true;
  if (typeof DeviceMotionEvent.requestPermission === 'function') {      // iOS cần xin quyền khi người dùng chạm
    DeviceMotionEvent.requestPermission()
      .then(s => { if (s === 'granted') addEventListener('devicemotion', onMotion); })
      .catch(() => { motionOn = false; });
  } else {
    addEventListener('devicemotion', onMotion);
  }
}
// Android không cần xin quyền → bật luôn
if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission !== 'function') enableMotion();

/* ---------------- Hiện lời chúc sau lần lắc đầu tiên ---------------- */
let revealed = false;
function onFirstShake() {
  if (revealed) return;
  revealed = true;
  Kit.music.start();
  hint.textContent = '❄ Tuyết đang rơi… ❄';
  setTimeout(() => {
    app.classList.add('revealed');
    hint.textContent = 'Lắc thêm lần nữa nhé ✨';
  }, 1600);
}
