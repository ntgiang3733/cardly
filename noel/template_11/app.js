/* Mẫu 11 — Captcha chống Grinch */
Kit.fill();
Kit.snow(document.getElementById('snow'), { max: 70, color: '255,255,255', shadow: 'rgba(80,110,150,.5)', minR: 1.2, maxR: 3.6 });
Kit.music({ song: 'silent' });
Kit.composer();

const $ = id => document.getElementById(id);
const app = $('app');
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function screen(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id)); }

/* ============ Bước 1 ============ */
let checked = false;
$('check').addEventListener('click', () => {
  if (checked) return;
  checked = true;
  Kit.music.start();
  const box = $('box');
  box.classList.add('loading');
  setTimeout(() => {
    box.classList.remove('loading'); box.classList.add('warn-ic');
    $('warn').classList.add('show');
    Kit.chime('E5', .1);
  }, 1500);
});
$('toGrid').addEventListener('click', () => { app.classList.add('deep'); screen('s2'); round(0); });

/* ============ Bước 2–3: chọn ô ============ */
const ROUNDS = [
  { target: 'TUẦN LỘC', good: ['🦌', '🦌', '🦌'],
    bad: { '🐄': 'Đó là con bò 🐄 Bò không biết bay đâu!', '🐐': 'Con dê! Dê chỉ biết kêu “be he he” 🐐',
           '🐕': 'Chó nhà hàng xóm, không kéo xe trượt được 🐕', '🦙': 'Lạc đà Alpaca, dễ thương nhưng sai rồi 🦙',
           '🐎': 'Ngựa! Ông già Noel không đi xe ngựa 🐎', '🦒': 'Hươu cao cổ… cổ dài quá, chui ống khói không lọt 🦒' } },
  { target: 'ÔNG GIÀ NOEL', good: ['🎅', '🎅🏻', '🎅🏽'],
    bad: { '🧔': 'Đó là chú bán bánh mì đầu hẻm 🥖', '👴': 'Ông nội bạn đó! Chưa bao giờ đi giao quà 👴',
           '🤶': 'Bà Noel, vợ ổng 😅 (giỏi hơn nhưng không tính)', '🧙': 'Phù thuỷ! Sai lễ hội rồi, Halloween qua lâu rồi 🎃',
           '⛄': 'Người tuyết. Có mũ mà không có râu ⛄', '🧑‍🚒': 'Lính cứu hoả! Cũng mặc đỏ nhưng không phát quà 🚒' } }
];
let r = 0, fails = 0;

function round(i) {
  r = i; fails = 0;
  $('target').textContent = ROUNDS[i].target;
  $('step').textContent = `${i + 1}/3`;
  $('gerr').textContent = ''; $('gerr').classList.remove('ok');
  build();
}
function build() {
  const R = ROUNDS[r];
  const tiles = shuffle([...R.good.map(e => ({ e, good: true })), ...Object.keys(R.bad).map(e => ({ e, good: false }))]);
  const grid = $('grid');
  grid.innerHTML = '';
  tiles.forEach(t => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'tile'; b.textContent = t.e;
    b.dataset.good = t.good ? '1' : '';
    b.addEventListener('click', () => { b.classList.toggle('sel'); Kit.chime(b.classList.contains('sel') ? 'G5' : 'D5', .05); });
    grid.appendChild(b);
  });
}
$('shuffle').addEventListener('click', () => { build(); $('gerr').textContent = 'Đã đổi hình. Mắt sáng lên nào 👀'; });

$('verify').addEventListener('click', () => {
  const tiles = [...document.querySelectorAll('.tile')];
  const wrongSel = tiles.find(t => t.classList.contains('sel') && !t.dataset.good);
  const missed = tiles.filter(t => t.dataset.good && !t.classList.contains('sel')).length;
  const err = $('gerr');
  if (!wrongSel && !missed) {
    err.textContent = r === 0 ? '✔ Chuẩn! Bạn phân biệt được tuần lộc với bò 👏' : '✔ Tuyệt! Không bị chú bán bánh mì đánh lừa 👏';
    err.classList.add('ok');
    ['C6', 'E6', 'G6'].forEach((n, k) => Kit.chime(n, .1, k * .08));
    setTimeout(() => (r === 0 ? round(1) : (screen('s4'), initPad())), 1300);
    return;
  }
  fails++;
  err.classList.remove('ok');
  err.textContent = wrongSel ? ROUNDS[r].bad[wrongSel.textContent] : `Bạn bỏ sót ${missed} ô rồi, nó đang buồn kìa 🥺`;
  if (fails >= 3) {                     // sai nhiều quá thì chỉ giùm
    err.textContent += ' — Thôi, AI chỉ giùm nè 👇';
    tiles.forEach(t => t.classList.toggle('reveal', !!t.dataset.good));
  }
  const w = document.querySelector('#s2 .grid-widget');
  w.classList.remove('shake'); void w.offsetWidth; w.classList.add('shake');
  Kit.chime('C4', .18);
  if (navigator.vibrate) navigator.vibrate(100);
});

/* ============ Bước 4: vẽ cây thông ============ */
const pad = $('pad');
const pctx = pad.getContext('2d');
const COLORS = ['#1f9d55', '#c8102e', '#f2b705', '#7a4a1f', '#2b6fd6'];
let color = COLORS[0], ink = 0, drawing = false, lastP = null, padReady = false;

function initPad() {
  if (padReady) return;
  padReady = true;
  const d = Math.min(devicePixelRatio || 1, 2);
  const rect = pad.getBoundingClientRect();
  pad.width = rect.width * d; pad.height = rect.height * d;
  pctx.setTransform(d, 0, 0, d, 0, 0);
  clearPad();
  COLORS.forEach((c, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.style.background = c; b.className = i ? '' : 'on';
    b.setAttribute('aria-label', 'Màu ' + (i + 1));
    b.addEventListener('click', () => { color = c; document.querySelectorAll('.colors button').forEach(x => x.classList.toggle('on', x === b)); });
    $('colors').appendChild(b);
  });
}
function clearPad() {
  const rect = pad.getBoundingClientRect();
  pctx.fillStyle = '#fff'; pctx.fillRect(0, 0, rect.width, rect.height);
  ink = 0;
}
const ppos = e => { const b = pad.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
pad.addEventListener('pointerdown', e => { drawing = true; pad.setPointerCapture(e.pointerId); lastP = ppos(e); dot(lastP, lastP); });
pad.addEventListener('pointermove', e => { if (!drawing) return; const p = ppos(e); dot(lastP, p); lastP = p; });
['pointerup', 'pointercancel'].forEach(ev => pad.addEventListener(ev, () => { drawing = false; }));
function dot(a, b) {
  pctx.strokeStyle = color; pctx.lineWidth = 7; pctx.lineCap = 'round'; pctx.lineJoin = 'round';
  pctx.beginPath(); pctx.moveTo(a.x, a.y); pctx.lineTo(b.x + .01, b.y); pctx.stroke();
  ink += Math.hypot(b.x - a.x, b.y - a.y);
}
$('clear').addEventListener('click', () => { clearPad(); $('derr').textContent = ''; });

const VERDICTS = [
  '9.7/10 — Picasso cũng phải gật gù 👨‍🎨',
  '11/10 — Đẹp tới mức làm hỏng thang điểm 💥',
  '8.5/10 — Hơi giống bông cải xanh nhưng vẫn được 🥦',
  '10/10 — Cây thông này đáng treo bảo tàng 🖼️',
  '9.9/10 — AI xúc động quá, xin nghỉ 5 phút 😭'
];
let verdict = '';
$('submit').addEventListener('click', () => {
  if (ink < 250) { $('derr').textContent = ink ? 'Vẽ thêm chút nữa đi, cây thông gì mà ốm nhom vậy 😅' : 'Chưa vẽ gì hết mà! Grinch phải không? 🤨'; Kit.chime('C4', .15); return; }
  $('derr').textContent = '';
  $('submit').disabled = true;
  const ai = $('ai'), t = $('aiText');
  const img = new Image(); img.src = pad.toDataURL('image/png'); img.alt = 'Cây thông bạn vẽ';
  ai.prepend(img);
  $('s4').classList.add('judging');      // ẩn bảng vẽ, chỉ còn tranh + kết quả
  ai.classList.add('show');
  const steps = ['🤖 AI đang chấm điểm…', '🔍 Đang đếm số nhánh lá…', '🎨 Đang so sánh với tranh Van Gogh…'];
  steps.forEach((s, i) => setTimeout(() => { t.textContent = s; }, i * 900));
  setTimeout(() => {
    verdict = VERDICTS[(Math.random() * VERDICTS.length) | 0];
    ai.classList.add('done');
    t.innerHTML = '';
    const res = document.createElement('p');
    res.className = 'result';
    res.textContent = `Điểm: ${verdict}`;
    const ok = document.createElement('p');
    ok.textContent = '✅ Xác minh thành công: Bạn KHÔNG phải Grinch!';
    const btn = document.createElement('button');
    btn.className = 'primary'; btn.type = 'button'; btn.textContent = 'Nhận thiệp 🎁';
    btn.addEventListener('click', finish);
    t.append(res, ok, btn);
    ['C6', 'E6', 'G6', 'C7'].forEach((n, k) => Kit.chime(n, .1, k * .1));
  }, steps.length * 900 + 300);
});

function finish() {
  Kit.showCard({
    emoji: '💚', stamp: 'ĐÃ XÁC MINH',
    image: pad.toDataURL('image/png'),
    note: `🎨 Điểm vẽ cây thông: ${verdict}`,
    onAgain: () => location.reload()
  });
}
