/* Mẫu 7 — Sổ Ngoan – Hư của Ông già Noel */
Kit.fill();
Kit.snow(document.getElementById('snow'), { max: 80 });
Kit.music({ song: 'jingle' });
Kit.composer();

const $ = id => document.getElementById(id);
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
$('fileNo').textContent = '#' + rand(100, 999) + '-NOEL';

function go(step) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === step));
}
function say(text) {
  const t = $('taunt');
  t.textContent = text;
  t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop');
}

/* ============ Bước 1: nút "Có" chạy trốn ============ */
const TAUNTS = [
  'Ủa chắc chưa? 🤨',
  'Ông già Noel thấy hết đó nha 👀',
  'Bấm hụt rồi kìa 😝',
  'Nút này không tin bạn lắm…',
  'Nhớ vụ ăn vụng bánh không? 🍪',
  'Thôi khai thật đi 😏',
  'Lần cuối nha, mệt quá rồi…'
];
const MAX_DODGE = TAUNTS.length;
let dodges = 0, answer = null;
const arena = $('arena'), yes = $('yes'), no = $('no');

function dodge() {
  const a = arena.getBoundingClientRect();
  const w = yes.offsetWidth, h = yes.offsetHeight;
  const cur = { x: yes.offsetLeft, y: yes.offsetTop };
  let x, y, tries = 0;
  do {                                  // chạy tới chỗ đủ xa vị trí cũ và không đè nút "Không"
    x = Math.random() * (a.width - w);
    y = Math.random() * (a.height - h);
    tries++;
  } while (tries < 30 && (Math.hypot(x - cur.x, y - cur.y) < 90 ||
           (Math.abs(x - no.offsetLeft) < w + 6 && Math.abs(y - no.offsetTop) < h + 6)));
  yes.style.left = x + 'px';
  yes.style.top = y + 'px';
  yes.style.right = 'auto';
  yes.style.transform = `rotate(${rand(-15, 15)}deg)`;
}

yes.addEventListener('pointerdown', e => {
  if (dodges >= MAX_DODGE) return;
  e.preventDefault();
  Kit.music.start();
  dodge();
  say(TAUNTS[dodges]);
  Kit.chime(['C6', 'E6', 'G5'][dodges % 3], .08);
  dodges++;
  if (dodges >= MAX_DODGE) {
    yes.textContent = '😮‍💨 Có (mệt rồi, bấm đi)';
    yes.classList.add('tired');
  }
});
yes.addEventListener('click', () => {
  if (dodges < MAX_DODGE) return;       // còn sức thì không cho bấm
  answer = 'nice';
  say('Rồi rồi, tin tạm… nhưng phải kiểm tra vân tay 🧐');
  setTimeout(() => go('s2'), 1200);
});
no.addEventListener('click', () => {
  answer = 'naughty';
  Kit.music.start();
  say('Thành thật đáng khen! +100 điểm 👏 Nhưng vẫn phải kiểm tra…');
  setTimeout(() => go('s2'), 1400);
});

/* ============ Bước 2: giữ vân tay 3 giây ============ */
const HOLD = 3000;
const scanner = $('scanner'), ring = $('ring'), status = $('status');
const STEPS = ['Đang đếm số lần ngủ nướng…', 'Đang kiểm tra lịch sử ăn vụng…', 'Đang tính số deadline bị trễ…'];
const FAILS = [
  'Run tay vậy? Có tật giật mình à 😏',
  'Buông sớm thế! Giấu gì đúng không? 🕵️',
  'Giữ yên 3 giây thôi mà 😤',
  'Ngón tay này hơi đáng ngờ…'
];
let holdStart = 0, raf = 0, fails = 0, scanned = false;

function setRing(p) { ring.style.strokeDashoffset = 339.3 * (1 - p); }
function holdTick(t) {
  const p = Math.min(1, (t - holdStart) / HOLD);
  setRing(p);
  status.textContent = STEPS[Math.min(STEPS.length - 1, Math.floor(p * STEPS.length))];
  if (p >= 1) return scanDone();
  raf = requestAnimationFrame(holdTick);
}
scanner.addEventListener('pointerdown', e => {
  if (scanned) return;
  scanner.setPointerCapture(e.pointerId);
  scanner.classList.add('on');
  holdStart = performance.now();
  raf = requestAnimationFrame(holdTick);
});
function release() {
  if (scanned || !scanner.classList.contains('on')) return;
  cancelAnimationFrame(raf);
  scanner.classList.remove('on');
  setRing(0);
  status.textContent = FAILS[fails++ % FAILS.length];
  scanner.classList.remove('fail'); void scanner.offsetWidth; scanner.classList.add('fail');
  if (navigator.vibrate) navigator.vibrate(80);
}
['pointerup', 'pointercancel'].forEach(ev => scanner.addEventListener(ev, release));
scanner.addEventListener('contextmenu', e => e.preventDefault());

function scanDone() {
  scanned = true;
  scanner.classList.remove('on');
  status.textContent = '✅ Đã quét xong! Đang in báo cáo…';
  if (navigator.vibrate) navigator.vibrate([40, 60, 40]);
  Kit.chime('C6', .12); Kit.chime('G6', .12, .12);
  setTimeout(() => { go('s3'); showReport(); }, 1200);
}

/* ============ Bước 3: báo cáo hài hước ============ */
function showReport() {
  const rows = [
    ['😴 Ngủ nướng', rand(120, 300) + ' lần'],
    ['📱 Lướt điện thoại tới 2h sáng', rand(60, 200) + ' đêm'],
    ['🧋 Trà sữa đã uống', rand(80, 220) + ' ly'],
    ['🏃 Câu "mai bắt đầu tập"', rand(30, 99) + ' lần'],
    ['🍪 Ăn vụng bánh quy', rand(5, 40) + ' cái'],
    ['💖 Làm người khác vui', 'Vô số ✅']
  ];
  const ul = $('report');
  ul.innerHTML = '';
  rows.forEach(([k, v], i) => setTimeout(() => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${k}</span><b>${v}</b>`;
    ul.appendChild(li);
    Kit.chime(i === rows.length - 1 ? 'C6' : 'E5', .06);
  }, 450 * i));

  setTimeout(() => {
    $('verdict').textContent = answer === 'nice'
      ? 'Kết luận: Hơi hư một xíu… nhưng dễ thương nên được tha.'
      : 'Kết luận: Hư thật, nhưng thật thà quá nên được tha.';
    $('stamp').classList.add('slam');
    Kit.chime('C5', .2);
    if (navigator.vibrate) navigator.vibrate(60);
  }, 450 * rows.length + 300);
  setTimeout(() => $('go').classList.add('show'), 450 * rows.length + 1100);
}

$('go').addEventListener('click', () => {
  Kit.showCard({
    emoji: answer === 'nice' ? '😇' : '😈',
    stamp: answer === 'nice' ? 'NGOAN (TẠM)' : 'THẬT THÀ',
    note: '📝 Ghi chú của Ông già Noel: năm sau bớt ngủ nướng nha!',
    onAgain: reset
  });
});

function reset() {
  dodges = 0; answer = null; scanned = false; fails = 0;
  yes.textContent = '😇 Có'; yes.classList.remove('tired'); yes.removeAttribute('style');
  setRing(0); status.textContent = 'Đang chờ ngón tay…';
  $('stamp').classList.remove('slam'); $('go').classList.remove('show'); $('verdict').textContent = '';
  say('Trả lời thật lòng nha, Ông già Noel đang xem đó 👀');
  go('s1');
}
