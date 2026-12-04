/* Mẫu 4 — Thắp sáng cây thông */
Kit.fill();
Kit.snow(document.getElementById('snow'), { max: 90, maxR: 2.6 });
Kit.music({ song: 'deck' });
Kit.composer();
const invBtn = Kit.invite.button();          // chỉ có khi người gửi điền lời mời
if (invBtn) document.querySelector('.note-inner').appendChild(invBtn);

const NS = 'http://www.w3.org/2000/svg';
const app = document.getElementById('app');
const area = document.getElementById('treeArea');
const lightsG = document.getElementById('lights');
const countEl = document.getElementById('count');
const hint = document.getElementById('hint');
const svg = document.getElementById('tree');

const COLORS = ['#ff4d4d', '#ffd54a', '#4dd2ff', '#7cfc8a', '#ff7ad9', '#ffa94d'];
// mỗi dây đèn: điểm đầu, điểm cuối, số bóng (toạ độ theo viewBox 300×370)
const STRANDS = [
  { a: [124, 96],  b: [176, 104], n: 4 },
  { a: [108, 140], b: [192, 128], n: 6 },
  { a: [92, 192],  b: [208, 206], n: 7 },
  { a: [94, 262],  b: [214, 248], n: 8 },
  { a: [64, 294],  b: [236, 306], n: 10 }
];
const SCALE = ['C5', 'D5', 'E5', 'G5', 'A5', 'C6', 'D6', 'E6', 'G6', 'A6'];

const el = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };

// vẽ dây và bóng đèn (đang tắt)
const strandBulbs = STRANDS.map((s, si) => {
  const [x0, y0] = s.a, [x2, y2] = s.b;
  const x1 = (x0 + x2) / 2, y1 = (y0 + y2) / 2 + 22;         // điểm uốn để dây võng xuống
  lightsG.appendChild(el('path', { class: 'wire', d: `M${x0} ${y0} Q${x1} ${y1} ${x2} ${y2}` }));
  const bulbs = [];
  for (let i = 0; i < s.n; i++) {
    const t = (i + .5) / s.n, u = 1 - t;
    const x = u * u * x0 + 2 * u * t * x1 + t * t * x2;
    const y = u * u * y0 + 2 * u * t * y1 + t * t * y2 + 3;
    const b = el('circle', { class: 'bulb', cx: x.toFixed(1), cy: y.toFixed(1), r: 4.2 });
    b.style.setProperty('--c', COLORS[(i + si * 2) % COLORS.length]);
    b.style.setProperty('--d', (-Math.random() * 1.8).toFixed(2) + 's');
    lightsG.appendChild(b);
    bulbs.push(b);
  }
  return bulbs;
});

// tia sáng quanh ngôi sao
const rays = document.getElementById('rays');
for (let i = 0; i < 12; i++) {
  const a = i / 12 * Math.PI * 2, r1 = 22, r2 = i % 2 ? 34 : 42;
  rays.appendChild(el('line', { x1: Math.cos(a) * r1, y1: Math.sin(a) * r1, x2: Math.cos(a) * r2, y2: Math.sin(a) * r2 }));
}

let lit = 0, busy = false, finished = false;

function lightNext() {
  if (busy || finished) return;
  Kit.music.start();
  area.classList.remove('bump'); void area.offsetWidth; area.classList.add('bump');
  if (lit >= STRANDS.length) return lightStar();
  busy = true;
  const bulbs = strandBulbs[lit];
  bulbs.forEach((b, i) => setTimeout(() => {
    b.classList.add('on');
    Kit.chime(SCALE[i % SCALE.length], .07);
  }, i * 80));
  lit++;
  countEl.textContent = `${lit}/${STRANDS.length}`;
  setTimeout(() => {
    busy = false;
    if (lit === STRANDS.length) {
      hint.innerHTML = 'Chạm thêm lần nữa để thắp <b>ngôi sao ⭐</b>';
    }
  }, bulbs.length * 80 + 150);
}

function lightStar() {
  finished = true;
  app.classList.add('lit');
  ['C6', 'E6', 'G6', 'C7'].forEach((n, i) => Kit.chime(n, .12, i * .12));
  hint.textContent = '✨ Giáng sinh an lành ✨';
  // pháo sáng từ ngôi sao
  const r = svg.getBoundingClientRect();
  const k = Math.min(r.width / 300, r.height / 370);
  const x = r.left + r.width / 2;
  const y = r.top + (r.height - 370 * k) / 2 + 34 * k;
  Kit.confetti({ x, y, count: 90, power: 9, gravity: .12, size: .7, colors: ['#ffd54a', '#fff6c8', '#ffffff', '#ffb347'] });
  setTimeout(() => app.classList.add('revealed'), 900);
}

area.addEventListener('click', lightNext);
